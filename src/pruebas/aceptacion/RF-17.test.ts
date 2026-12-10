import { borrarTemporal } from "../utilidades/borrar-temporal";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, test } from "bun:test";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { copiarEscenario } from "../utilidades/escenario";
import { lanzar, lanzarServidor } from "../utilidades/subproceso";
import { analizarPorApi, solicitarJsonLocal, solicitarPaginaLocal as solicitarLocal } from "./seguir-redireccion";
import { type SolicitudLocal } from "../utilidades/cliente-http-local";

const regla = "OpenCode 1.18.25 aplica las entradas en orden de precedencia; prevalece la declaración de la última entrada que declara la clave (RD-01).";

function prepararRecorrido() {
  let temporal: string;
  let escenario: ReturnType<typeof copiarEscenario> | undefined;
  let servidor: Awaited<ReturnType<typeof lanzarServidor>> | undefined;
  let variables: Record<string, string>;
  beforeAll(async () => {
    temporal = mkdtempSync(join(tmpdir(), "rige-rf17-"));
    variables = { RIGE_ALMACEN: join(temporal, "almacen"), ProgramData: join(temporal, "administrada-vacia") };
    mkdirSync(variables.ProgramData!);
    const esquema = lanzar(temporal, ["esquema"], variables);
    expect(esquema.codigo).toBe(0);
    expect(esquema.error).toBe("");
    servidor = await lanzarServidor(temporal, variables);
  });
  beforeEach(() => { escenario = copiarEscenario("v1-precedencia"); });
  afterEach(() => { escenario?.borrar(); escenario = undefined; });
  afterAll(async () => {
    try { await servidor?.detener(); }
    finally { borrarTemporal(temporal); }
  });
  return () => {
    if (!servidor || !escenario) throw new Error("Recorrido no preparado.");
    const raiz = realpathSync.native(escenario.raiz);
    const proyecto = escenario.proyecto;
    const solicitar = (ruta: string, opciones: Omit<SolicitudLocal, "host" | "puerto" | "ruta"> = {}) => {
      if (!servidor) throw new Error("Servidor detenido.");
      return solicitarLocal({ host: "127.0.0.1", puerto: servidor.puerto, ruta, ...opciones });
    };
    return {
      proyecto, raiz, solicitar,
      solicitarJson: <T = unknown>(ruta: string, cabeceras?: Record<string, string>) => {
        if (!servidor) throw new Error("Servidor detenido.");
        return solicitarJsonLocal<T>(servidor.puerto, ruta, cabeceras);
      },
      consultar: (...argumentos: string[]) => lanzar(temporal, argumentos, variables),
      resolver: (agente = "build", rutaProyecto = proyecto) => {
        if (!servidor) throw new Error("Servidor detenido.");
        return analizarPorApi(servidor.puerto, rutaProyecto, agente);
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

describe("RF-17", () => {
  const preparar = prepararRecorrido();
  describe("RF-17 CA-1", () => {
    test("recupera el mismo cuerpo despues de detener y relanzar el servidor", async () => {
      const recorrido = preparar();
      const guardada = await recorrido.resolver();
      expect(guardada.estado).toBe(201);
      const id = guardada.datos.id!;
      const ruta = `/api/v1/resoluciones/${id}/agentes/build?clave=temperature`;
      const antes = await recorrido.solicitarJson(ruta);
      expect(antes.estado).toBe(200);
      await recorrido.reiniciar();
      const despues = await recorrido.solicitarJson(ruta);
      expect(despues.estado).toBe(200);
      expect(despues.cuerpo).toBe(antes.cuerpo);
    });
  });

  describe("RF-17 CA-2", () => {
    test("una entrada modificada produce otra resolucion y otro resumen sin alterar la anterior", async () => {
      const recorrido = preparar();
      const guardada = await recorrido.resolver();
      expect(guardada.estado).toBe(201);
      const idPrimera = guardada.datos.id!;
      const rutaPrimera = `/api/v1/resoluciones/${idPrimera}/agentes/build?clave=temperature`;
      const primera = await recorrido.solicitarJson<any>(rutaPrimera);
      expect(primera.estado).toBe(200);
      const entrada = join(recorrido.proyecto, "opencode.jsonc");
      const original = readFileSync(entrada, "utf8");
      expect(original).toContain('"temperature": 0.3');
      writeFileSync(entrada, original.replace('"temperature": 0.3', '"temperature": 0.4'));
      const segundaAlta = await recorrido.resolver();
      expect(segundaAlta.estado).toBe(201);
      const idSegunda = segundaAlta.datos.id!;
      expect(idSegunda).not.toBe(idPrimera);
      const rutaSegunda = `/api/v1/resoluciones/${idSegunda}/agentes/build?clave=temperature`;
      const segunda = await recorrido.solicitarJson<any>(rutaSegunda);
      expect(segunda.estado).toBe(200);
      expect(segunda.datos.respuesta.valores[0].rastro.valor).toBe(0.4);
      expect(segunda.datos.respuesta.resumenEntradas).not.toBe(primera.datos.respuesta.resumenEntradas);
      const recuperada = await recorrido.solicitarJson<any>(rutaPrimera);
      expect(recuperada.estado).toBe(200);
      expect(recuperada.datos.respuesta.valores[0].rastro.valor).toBe(0.3);
      expect(recuperada.datos.respuesta.resumenEntradas).toBe(primera.datos.respuesta.resumenEntradas);
      const historial = await recorrido.solicitarJson<any>(`/api/v1/recientes?proyecto=${encodeURIComponent(recorrido.proyecto)}`);
      expect(historial.estado).toBe(200);
      expect(historial.datos.analisis.map((r: { id: number }) => r.id)).toEqual([idSegunda, idPrimera]);
    });
  });

  describe("RF-17 CA-3", () => {
    test("retiene las ultimas veinte y deja de recuperar la primera", async () => {
      const recorrido = preparar();
      const entrada = join(recorrido.proyecto, "opencode.jsonc");
      const original = readFileSync(entrada, "utf8");
      const guardadas: number[] = [];
      for (let indice = 0; indice < 21; indice++) {
        writeFileSync(entrada, original.replace('"temperature": 0.3', `"temperature": ${(0.01 * (indice + 1)).toFixed(2)}`));
        const redireccion = await recorrido.resolver();
        expect(redireccion.estado).toBe(201);
        guardadas.push(redireccion.datos.id!);
      }
      const ultima = await recorrido.solicitarJson<any>(`/api/v1/resoluciones/${guardadas.at(-1)!}`);
      expect(ultima.estado).toBe(200);
      const historial = await recorrido.solicitarJson<any>(`/api/v1/recientes?proyecto=${encodeURIComponent(recorrido.proyecto)}`);
      expect(historial.estado).toBe(200);
      const ids = historial.datos.analisis.map((r: { id: number }) => r.id);
      expect(ids).toEqual(guardadas.slice(1).reverse());
      expect(ids).toHaveLength(20);
      expect(ids).not.toContain(guardadas[0]!);

      const retirada = await recorrido.solicitarJson<any>(`/api/v1/resoluciones/${guardadas[0]!}`);
      expect(retirada.estado).toBe(404);
      expect(retirada.datos.error?.codigo).toBe("resolucion-inexistente");
      expect((await recorrido.solicitar(`/api/v1/resoluciones/${guardadas[1]!}`)).estado).toBe(200);
      expect((await recorrido.solicitar(`/analisis/${guardadas.at(-1)!}`)).estado).toBe(200);
    });
  });

  describe("T6-16 Y-1 y Y-2", () => {
    test("dos GET /resolver seguidos sin cambios redirigen al mismo analisis y las paginas exponen Ver JSON", async () => {
      const recorrido = preparar();
      const primera = await recorrido.resolver();
      const segunda = await recorrido.resolver();
      expect(primera.estado).toBe(201);
      expect(segunda.estado).toBe(201);
      expect(segunda.datos.id).toBe(primera.datos.id);
      const entrada = join(recorrido.proyecto, "opencode.jsonc");
      const original = readFileSync(entrada, "utf8");
      writeFileSync(entrada, original.replace('"temperature": 0.3', '"temperature": 0.4'));
      const tercera = await recorrido.resolver();
      expect(tercera.estado).toBe(201);
      expect(tercera.datos.id).not.toBe(primera.datos.id);

      const api = await recorrido.solicitarJson<any>(`/api/v1/resoluciones/${primera.datos.id}/agentes/build?clave=temperature`);
      expect(api.estado).toBe(200);
      expect(api.cabeceras["content-type"]).toContain("application/json");
      expect(api.datos.respuesta.valores[0].clave).toBe("temperature");
      expect((await recorrido.solicitar(`/analisis/${primera.datos.id}/agentes/build`)).estado).toBe(200);
    });
  });

  describe("T6-14 N-2 error 422 con salida", () => {
    test("resolver v3-entradas-ilegible devuelve 422 con enlaces funcionales a /hallazgos y /entradas", async () => {
      const recorrido = preparar();
      const ilegible = copiarEscenario("v3-entradas-ilegible");
      try {
        const error = await recorrido.resolver(undefined, ilegible.proyecto);
        expect(error.estado).toBe(422);
        expect(error.datos.error?.codigo).toBe("entrada-ilegible");
        expect((await recorrido.solicitarJson(`/api/v1/hallazgos?proyecto=${encodeURIComponent(ilegible.proyecto)}`)).estado).toBe(200);
        expect((await recorrido.solicitarJson(`/api/v1/entradas?proyecto=${encodeURIComponent(ilegible.proyecto)}`)).estado).toBe(200);
      } finally {
        ilegible.borrar();
      }
    });
  });
});
