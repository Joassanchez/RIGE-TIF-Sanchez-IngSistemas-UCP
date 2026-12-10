import { borrarTemporal } from "../utilidades/borrar-temporal";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, test } from "bun:test";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { copiarEscenario } from "../utilidades/escenario";
import { lanzar, lanzarServidor } from "../utilidades/subproceso";
import { analizarPorApi, solicitarJsonLocal, solicitarPaginaLocal as solicitarLocal } from "./seguir-redireccion";
import { type SolicitudLocal } from "../utilidades/cliente-http-local";

const rutaReadme = "pruebas/escenarios/v1-precedencia/proyecto";
const tieneGit = existsSync(resolve(import.meta.dir, "../../..", ".git"));

function prepararRecorrido(usarReadme = false) {
  let temporal: string;
  let escenario: ReturnType<typeof copiarEscenario> | undefined;
  let servidor: Awaited<ReturnType<typeof lanzarServidor>> | undefined;
  let variables: Record<string, string>;
  beforeAll(async () => {
    temporal = mkdtempSync(join(tmpdir(), "rige-recorrido-v1-"));
    variables = { RIGE_ALMACEN: join(temporal, "almacen"), ProgramData: join(temporal, "administrada-vacia") };
    mkdirSync(variables.ProgramData!);
    const esquema = lanzar(temporal, ["esquema"], variables);
    expect(esquema.codigo).toBe(0);
    expect(esquema.error).toBe("");
    servidor = await lanzarServidor(temporal, variables);
  });
  beforeEach(() => { if (!usarReadme) escenario = copiarEscenario("v1-precedencia"); });
  afterEach(() => { escenario?.borrar(); escenario = undefined; });
  afterAll(async () => {
    try { await servidor?.detener(); }
    finally { borrarTemporal(temporal); }
  });
  return () => {
    if (!servidor || (!usarReadme && !escenario)) throw new Error("Recorrido no preparado.");
    const raiz = usarReadme ? realpathSync.native(resolve(import.meta.dir, "../escenarios/v1-precedencia")) : realpathSync.native(escenario!.raiz);
    const proyecto = usarReadme ? rutaReadme : escenario!.proyecto;
    const solicitar = (ruta: string, opciones: Omit<SolicitudLocal, "host" | "puerto" | "ruta"> = {}) => {
      if (!servidor) throw new Error("Servidor detenido.");
      return solicitarLocal({ host: "127.0.0.1", puerto: servidor.puerto, ruta, ...opciones });
    };
    return {
      proyecto, raiz, solicitar,
      puerto: () => {
        if (!servidor) throw new Error("Servidor detenido.");
        return servidor.puerto;
      },
      solicitarJson: <T = unknown>(ruta: string, cabeceras?: Record<string, string>) => {
        if (!servidor) throw new Error("Servidor detenido.");
        return solicitarJsonLocal<T>(servidor.puerto, ruta, cabeceras);
      },
      consultar: (...argumentos: string[]) => lanzar(temporal, argumentos, variables),
      resolver: (agente = "build") => {
        if (!servidor) throw new Error("Servidor detenido.");
        return analizarPorApi(servidor.puerto, proyecto, agente);
      },
      async reiniciar() {
        if (!servidor) throw new Error("Servidor no preparado.");
        const puerto = servidor.puerto;
        await servidor.detener();
        servidor = undefined;
        servidor = await lanzarServidor(temporal, { ...variables, RIGE_PUERTO: String(puerto) });
      },
    };
  };
}

function comprobarTemperatura(respuesta: any, raiz: string, temperatura = 0.3) {
  const ruta = raiz.replaceAll("\\", "/");
  const entry = respuesta.valores.find((v: { clave: string }) => v.clave === "temperature");
  expect(entry).toBeDefined();
  expect(entry.rastro.valor).toBe(temperatura);
  expect(entry.rastro.determinante.via).toBe("proyecto");
  expect(entry.rastro.determinante.referencia).toBe(`${ruta}/proyecto/opencode.jsonc`);
  expect(entry.rastro.determinante.origen.posicion).toEqual({ linea: 6, columna: 7 });
  expect(entry.rastro.desplazadas.map((d: any) => [d.valor, d.via, d.referencia])).toEqual([
    [0.1, "proyecto", `${ruta}/opencode.json`],
    [0.2, "proyecto", `${ruta}/proyecto/opencode.json`],
  ]);
  expect(respuesta.reglas["orden-de-aplicacion"]).toContain("RD-01");
}

describe("RF-01 / RF-17 resumen del proyecto, foto de agente y entradas actuales", () => {
  const preparar = prepararRecorrido();
  test("Analizar sin agente guarda la foto; editar entradas solo cambia las vistas actuales", async () => {
    const recorrido = preparar();
    const redireccion = await analizarPorApi(recorrido.puerto(), recorrido.proyecto);
    expect(redireccion.estado).toBe(201);
    const id = redireccion.datos.id!;
    expect(redireccion.cabeceras.location).toBe(`/api/v1/resoluciones/${id}`);
    const foto = await recorrido.solicitarJson<any>(String(redireccion.cabeceras.location));
    expect(foto.estado).toBe(200);
    expect(foto.datos.agentes).toEqual(JSON.parse(recorrido.consultar("agentes", "--proyecto", recorrido.proyecto).salida));

    const fotoAgente = await recorrido.solicitarJson<any>(`/api/v1/resoluciones/${id}/agentes/build`);
    expect(fotoAgente.estado).toBe(200);
    expect(fotoAgente.datos.respuesta).toEqual(JSON.parse(recorrido.consultar("valores", "--proyecto", recorrido.proyecto, "--agente", "build").salida));
    comprobarTemperatura(fotoAgente.datos.respuesta, recorrido.raiz);

    const entradasAntes = await recorrido.solicitarJson(`/api/v1/entradas?proyecto=${encodeURIComponent(recorrido.proyecto)}`);
    const hallazgosAntes = await recorrido.solicitarJson(`/api/v1/hallazgos?proyecto=${encodeURIComponent(recorrido.proyecto)}`);
    for (const actual of [entradasAntes, hallazgosAntes]) expect(actual.estado).toBe(200);

    writeFileSync(join(recorrido.proyecto, "opencode.jsonc"), "{ archivo roto");
    const recuperada = await recorrido.solicitarJson<any>(`/api/v1/resoluciones/${id}`);
    expect(recuperada.estado).toBe(200);
    expect(recuperada.datos.agentes).toEqual(foto.datos.agentes);
    expect((await recorrido.solicitarJson(`/api/v1/resoluciones/${id}/agentes/build`)).cuerpo).toBe(fotoAgente.cuerpo);

    const entradasDespues = await recorrido.solicitarJson(`/api/v1/entradas?proyecto=${encodeURIComponent(recorrido.proyecto)}`);
    const hallazgosDespues = await recorrido.solicitarJson(`/api/v1/hallazgos?proyecto=${encodeURIComponent(recorrido.proyecto)}`);
    expect(entradasDespues.estado).toBe(200);
    expect(hallazgosDespues.estado).toBe(200);
    expect(entradasDespues.datos).not.toEqual(entradasAntes.datos);
    expect(hallazgosDespues.datos).not.toEqual(hallazgosAntes.datos);
    expect((await recorrido.solicitar(`/analisis/${id}/entradas`)).estado).toBe(200);
    expect((await recorrido.solicitar(`/analisis/${id}/hallazgos`)).estado).toBe(200);

    await recorrido.reiniciar();
    expect((await recorrido.solicitarJson(`/api/v1/resoluciones/${id}/agentes/build`)).cuerpo).toBe(fotoAgente.cuerpo);
  });
});

describe("RF-01 CA-1 · recorrido del README (guía, paso 8)", () => {
  const preparar = prepararRecorrido(true);
  test.skipIf(!tieneGit)("lee la ruta relativa sin copiar, guarda y presenta la procedencia completa", async () => {
    const recorrido = preparar();
    const alta = await recorrido.resolver();
    expect(alta.estado).toBe(201);
    const id = alta.datos.id!;
    expect(alta.cabeceras.location).toBe(`/api/v1/resoluciones/${id}`);
    const resumen = await recorrido.solicitarJson<any>(`/api/v1/resoluciones/${id}`);
    expect(resumen.estado).toBe(200);
    expect(resumen.datos.sobre).toMatchObject({ id, instante: expect.any(String) });
    const pagina = await recorrido.solicitarJson<any>(`/api/v1/resoluciones/${id}/agentes/build?clave=temperature`);
    expect(pagina.estado).toBe(200);
    comprobarTemperatura(pagina.datos.respuesta, recorrido.raiz);
    expect(pagina.datos.respuesta.resumenEntradas).toMatch(/^[a-f0-9]{64}$/);
  });
});

describe("RF-01 CA-2; RNF-01 CA-1 CA-2", () => {
  const preparar = prepararRecorrido(true);
  test.skipIf(!tieneGit)("sin clave presenta todas las claves con valores del oraculo y el mismo rastro", async () => {
    const recorrido = preparar();
    const archivos = ["opencode.json", "proyecto/opencode.json", "proyecto/opencode.jsonc"];
    const resumir = () => archivos.map(archivo => {
      const ruta = join(recorrido.raiz, archivo);
      return { archivo, sha256: createHash("sha256").update(readFileSync(ruta)).digest("hex"), mtime: statSync(ruta).mtimeMs };
    });
    const antes = resumir();
    const listado = arbol(recorrido.raiz);
    const alta = await recorrido.resolver("build");
    expect(alta.estado).toBe(201);
    const id = alta.datos.id!;
    const pagina = await recorrido.solicitarJson<any>(`/api/v1/resoluciones/${id}/agentes/build`);
    expect(pagina.estado).toBe(200);
    const referencia = await Bun.file(new URL("../escenarios/v1-precedencia/REFERENCIA.json", import.meta.url)).json() as {
      valores: Record<string, string | number>;
    };
    const respuesta = pagina.datos.respuesta;
    const claves = respuesta.valores.map((v: { clave: string }) => v.clave);
    expect(claves.filter((clave: string) => Object.hasOwn(referencia.valores, clave)).sort()).toEqual(["description", "steps", "temperature"]);
    expect(claves.filter((clave: string) => !Object.hasOwn(referencia.valores, clave)).sort()).toEqual(["mode", "name", "native", "options"]);
    for (const [clave, valor] of Object.entries(referencia.valores)) {
      expect(respuesta.valores.find((v: any) => v.clave === clave)?.rastro.valor).toEqual(valor);
    }
    const steps = respuesta.valores.find((v: any) => v.clave === "steps");
    expect(steps.rastro.desplazadas).toEqual([]);
    for (const clave of ["mode", "name", "native", "options"]) {
      const item = respuesta.valores.find((v: any) => v.clave === clave);
      expect(item.rastro.determinante.origen.tipo).toBe("implicito");
    }
    const desc = respuesta.valores.find((v: any) => v.clave === "description");
    expect(desc.rastro.determinante.origen.tipo).toBe("declarado");
    expect(respuesta.reglas["valor-implicito-del-agente"]).toContain("OpenCode 1.18.25");
    comprobarTemperatura(respuesta, recorrido.raiz);
    const puntual = await recorrido.solicitarJson<any>(`/api/v1/resoluciones/${id}/agentes/build?clave=temperature`);
    expect(puntual.estado).toBe(200);
    expect(puntual.datos.respuesta.valores.find((v: any) => v.clave === "temperature"))
      .toEqual(respuesta.valores.find((v: any) => v.clave === "temperature"));
    expect(resumir()).toEqual(antes);
    expect(arbol(recorrido.raiz)).toEqual(listado);
  });
});

function arbol(raiz: string, relativo = ""): string[] {
  return readdirSync(join(raiz, relativo), { withFileTypes: true }).sort((a, b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0)
    .flatMap(entrada => {
      const ruta = relativo ? `${relativo}/${entrada.name}` : entrada.name;
      return entrada.isDirectory() ? [ruta + "/", ...arbol(raiz, ruta)] : [ruta];
    });
}

describe("V-7 RNF-09 ADR-062 C7", () => {
  const preparar = prepararRecorrido();
  test("rechaza origen ajeno antes de guardar y conserva las defensas en las rutas nuevas", async () => {
    const recorrido = preparar();
    const rutaGet = "/api/v1/resoluciones/1/agentes/build?clave=temperature";
    for (const destino of [rutaGet, "/"]) {
      for (const sitio of ["cross-site", "same-site"]) {
        const rechazo = await recorrido.solicitar(destino, { cabeceras: { "Sec-Fetch-Site": sitio } });
        expect(rechazo.estado).toBe(403);
        expect(rechazo.cuerpo).not.toContain(recorrido.proyecto.replaceAll("\\", "/"));
        expect(Object.keys(rechazo.cabeceras).filter(nombre => nombre.startsWith("access-control-"))).toEqual([]);
      }
      expect((await recorrido.solicitar(destino, { cabeceras: { Host: "ajeno.example" } })).estado).toBe(403);
      expect((await recorrido.solicitar(destino, { metodo: "POST" })).estado).toBe(405);
    }
    expect((await analizarPorApi(recorrido.puerto(), recorrido.proyecto, "build", { origin: "https://ajeno.example" })).estado).toBe(403);
    expect((await analizarPorApi(recorrido.puerto(), recorrido.proyecto, "build", { "Sec-Fetch-Site": "cross-site" })).estado).toBe(403);
    expect((await recorrido.solicitar("/api/v1/resoluciones", { metodo: "PUT" })).estado).toBe(405);

    const alta = await recorrido.resolver();
    expect(alta.estado).toBe(201);
    const id = alta.datos.id!;
    const paginaApi = await recorrido.solicitarJson(`/api/v1/resoluciones/${id}/agentes/build?clave=temperature`);
    const paginaSpa = await recorrido.solicitar(`/analisis/${id}/agentes/build`);
    expect(paginaApi.estado).toBe(200);
    expect(paginaSpa.estado).toBe(200);
    for (const respuesta of [alta, paginaApi, paginaSpa]) {
      expect(respuesta.cabeceras["content-security-policy"]).toBe(
        "default-src 'self'; script-src 'self'; style-src 'self'; connect-src 'self'; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'",
      );
      expect(respuesta.cabeceras["x-content-type-options"]).toBe("nosniff");
      expect(Object.keys(respuesta.cabeceras).filter(nombre => nombre.startsWith("access-control-"))).toEqual([]);
    }
  });
});

describe("RF-03 / RF-05 errores de uso por la web", () => {
  describe("RF-05 proyecto inexistente y contenido no soportado", () => {
    const preparar = prepararRecorrido();
    test("informa proyecto inexistente y contenido no soportado sin guardar", async () => {
      const recorrido = preparar();
      const inexistente = await analizarPorApi(recorrido.puerto(), join(recorrido.raiz, "ausente"), "build");
      expect(inexistente.estado).toBe(404);
      expect(inexistente.cuerpo).toContain("no existe");
      const entrada = join(recorrido.proyecto, "opencode.jsonc");
      const original = readFileSync(entrada, "utf8");
      writeFileSync(entrada, original.replace('"temperature": 0.3', '"temperature": {env:X}'));
      const noSoportado = await recorrido.resolver();
      expect(noSoportado.estado).toBe(422);
      expect(noSoportado.cuerpo).toContain("RIGE no incorpora {env:X}");
      expect(noSoportado.cabeceras.location).toBeUndefined();
      expect((await recorrido.solicitar("/api/v1/resoluciones/1")).estado).toBe(404);
      writeFileSync(entrada, original);
      const valida = await recorrido.resolver();
      expect(valida.estado).toBe(201);
      expect(valida.cabeceras.location).toBe("/api/v1/resoluciones/1");
    });
  });

  describe("RF-03 CA-5 / RF-05 Clave o agente inexistentes", () => {
    const preparar = prepararRecorrido();
    test("guarda el proyecto y consulta una clave ausente con exito o un agente ausente con error", async () => {
      const recorrido = preparar();
      const clave = await recorrido.resolver("build");
      expect(clave.estado).toBe(201);
      const sinClave = await recorrido.solicitarJson(`/api/v1/resoluciones/${clave.datos.id}/agentes/build?clave=temperaturre`);
      expect(sinClave.estado).toBe(200);
      expect(sinClave.cuerpo).toContain("clave-inexistente");
      const agente = await analizarPorApi(recorrido.puerto(), recorrido.proyecto, "ausente");
      expect(agente.estado).toBe(404);
      expect(agente.cabeceras.location).toBeUndefined();
      expect(agente.cuerpo).toContain("El agente ausente no tiene declaraciones.");
      const valida = await recorrido.resolver();
      expect(valida.estado).toBe(201);
      const pagina = await recorrido.solicitarJson<any>(`/api/v1/resoluciones/${valida.datos.id}/agentes/build?clave=temperature`);
      expect(pagina.estado).toBe(200);
      comprobarTemperatura(pagina.datos.respuesta, recorrido.raiz);
    });
  });

  describe("RF-05 Claves no resueltas", () => {
    const preparar = prepararRecorrido();
    test("guarda sin consultar claves y presenta el error de la clave no resuelta al recuperar", async () => {
      const recorrido = preparar();
      const entrada = join(recorrido.proyecto, "opencode.jsonc");
      const original = readFileSync(entrada, "utf8");
      // La copia temporal conserva la linea y columna de temperature.
      writeFileSync(entrada, original.replace('"temperature": 0.3', '"temperature": 0.3, "tools": {}, "permission": {"edit":"deny"}')
        .replace('"build": {', '"otro": {"permission":{"bash":"deny"}}, "build": {'));
      const guardada = await recorrido.resolver("build");
      expect(guardada.estado).toBe(201);
      const id = guardada.datos.id!;
      const rechazo = await recorrido.solicitarJson(`/api/v1/resoluciones/${id}/agentes/build?clave=permission.edit`);
      expect(rechazo.estado).toBe(422);
      expect(rechazo.cuerpo).toContain("permission.edit");
      expect(rechazo.cuerpo).toContain("tools");
      const pagina = await recorrido.solicitarJson<any>(`/api/v1/resoluciones/${id}/agentes/build`);
      expect(pagina.estado).toBe(200);
      expect(pagina.datos.respuesta.valores.find((v: any) => v.clave === "temperature").rastro.valor).toBe(0.3);
      expect(pagina.datos.respuesta.noResueltas.map((n: any) => n.ruta.join(".")).sort()).toEqual(["permission", "tools"]);
      expect(pagina.cuerpo).not.toContain("otro.permission");
      const recuperada = await recorrido.solicitarJson(`/api/v1/resoluciones/${id}/agentes/build?clave=permission`);
      expect(recuperada.estado).toBe(422);
      expect(recuperada.cuerpo).toContain("permission");
    });
  });
});

describe("T6-08 R-1 R-3 R-4 R-5 R-6 presentacion y procedencia", () => {
  const preparar = prepararRecorrido();

  test("R-1, R-3, R-5 y R-6 en v1-precedencia por CLI y Web", async () => {
    const recorrido = preparar();
    const alta = await recorrido.resolver("build");
    expect(alta.estado).toBe(201);
    const pagina = await recorrido.solicitarJson<any>(`/api/v1/resoluciones/${alta.datos.id}/agentes/build`);
    expect(pagina.estado).toBe(200);
    comprobarTemperatura(pagina.datos.respuesta, recorrido.raiz);

    const jsonPorTuberia = recorrido.consultar("valores", "--proyecto", recorrido.proyecto, "--agente", "build");
    const jsonExplicito = recorrido.consultar("valores", "--proyecto", recorrido.proyecto, "--agente", "build", "--json");
    expect(jsonPorTuberia.codigo).toBe(0);
    expect(jsonExplicito.codigo).toBe(0);
    expect(jsonPorTuberia.salida).toBe(jsonExplicito.salida);
    expect(pagina.datos.respuesta).toEqual(JSON.parse(jsonPorTuberia.salida));

    const textoPorTuberia = recorrido.consultar("valores", "--proyecto", recorrido.proyecto, "--agente", "build", "--todo", "--texto");
    expect(textoPorTuberia.codigo).toBe(0);
    expect(textoPorTuberia.salida).toContain("./opencode.jsonc:6:7 (proyecto)");
    expect(textoPorTuberia.salida).toContain("./opencode.json:5:7 (proyecto)");
    expect(textoPorTuberia.salida).toContain("../opencode.json:5:7 (proyecto)");
    expect(textoPorTuberia.salida).not.toContain("…");
  });

  test("R-4 inicio distingue tres proyectos homonimos con dos segmentos", async () => {
    const recorrido = preparar();
    const baseHomonimos = mkdtempSync(join(tmpdir(), "rige-homonimos-"));
    try {
      for (const padre of ["uno", "dos", "tres"]) {
        const carpeta = join(baseHomonimos, padre, "proyecto");
        mkdirSync(carpeta, { recursive: true });
        writeFileSync(join(carpeta, "opencode.json"), '{"agent":{"build":{"temperature":0.5}}}');
        const res = await analizarPorApi(recorrido.puerto(), carpeta);
        expect(res.estado).toBe(201);
      }
      expect((await recorrido.solicitar("/")).estado).toBe(200);
      const recientes = await recorrido.solicitarJson<any>("/api/v1/recientes");
      expect(recientes.estado).toBe(200);
      const nombres = recientes.datos.proyectos
        .slice(0, 3)
        .map((p: { proyecto: string }) => p.proyecto.split("/").filter(Boolean).slice(-2).join("/"));
      expect(nombres.sort()).toEqual(["dos/proyecto", "tres/proyecto", "uno/proyecto"]);
      expect(new Set(nombres).size).toBe(3);
    } finally {
      borrarTemporal(baseHomonimos);
    }
  });
});
