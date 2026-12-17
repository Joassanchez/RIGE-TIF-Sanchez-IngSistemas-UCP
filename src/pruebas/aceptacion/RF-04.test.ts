import { afterEach, describe, expect, test } from "bun:test";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { copiarEscenario } from "../utilidades/escenario";
import { entornoDeReferencia } from "../utilidades/entorno-referencia";
import { consultarCadenas } from "../utilidades/cadenas";
import { lanzar, lanzarServidor } from "../utilidades/subproceso";
import { analizarPorApi, solicitarJsonLocal } from "../utilidades/api-local";
import { solicitarLocal } from "../utilidades/cliente-http-local";
import { validarEsquema } from "../utilidades/validar-esquema";
import { adaptadorOpenCode } from "../../paquetes/rige/opencode/adaptador";
import { EntornoLecturaSistema } from "../../paquetes/rige/infraestructura/sistema/entorno-lectura";
import { resolver } from "../../paquetes/rige/dominio/resolucion/resolver";
import { crearResolucionGuardadaAnterior } from "../utilidades/resolucion-guardada";
import { crearInstalacionOpenCode } from "../utilidades/instalacion-opencode";
import { consultarEntradas } from "../../paquetes/rige/aplicacion/diagnostico";
import { consultarValores } from "../../paquetes/rige/aplicacion/consultas";
import { consultarAgentes } from "../../paquetes/rige/aplicacion/consultas";
import { consultarPermiso } from "../../paquetes/rige/aplicacion/consultas";

function dependencias(escenario: ReturnType<typeof preparar>) {
  return { adaptador: adaptadorOpenCode, entorno: new EntornoLecturaSistema({ plataforma: process.platform, entorno: escenario.env }),
    rutas: { canonica: (ruta: string) => ruta === escenario.proyecto ? ruta : null } };
}

describe("T5-12 M-3 M-5 RF-04 CA-1 CA-2", () => {
  test("CLI informa las once vias y presencia contrastada con archivos de v1, no con entradas", () => {
    for (const nombre of ["v1-vias", "v1-precedencia"]) {
      const escenario = preparar(nombre);
      const archivos = [...new Bun.Glob("**/*").scanSync({ cwd: escenario.raiz, dot: true, onlyFiles: true })].map(r => r.replaceAll("\\", "/"));
      const presentes = new Set(["proyecto", ...(nombre === "v1-vias" ? ["global", "variable-config", "directorio-opencode"] : [])]);
      expect(archivos.some(r => /^proyecto\/opencode\.jsonc?$/.test(r))).toBe(true);
      expect(archivos.some(r => r.startsWith("hogar/.config/opencode/"))).toBe(presentes.has("global"));
      expect(archivos.some(r => r.includes("/.opencode/"))).toBe(presentes.has("directorio-opencode"));
      expect(archivos.includes("externa/config.json")).toBe(presentes.has("variable-config"));
      const respuesta = JSON.parse(cli(escenario).salida);
      expect(respuesta.vias).toHaveLength(11);
      expect(new Set(respuesta.vias.map((v: any) => v.via)).size).toBe(11);
      for (const via of ["global", "variable-config", "proyecto", "directorio-opencode", "markdown", "variable-contenido", "administrada", "variable-permiso"]) {
        expect(respuesta.vias.find((v: any) => v.via === via)?.estado).toBe(presentes.has(via) ? "presente" : "ausente");
      }
      for (const via of ["remota-wellknown", "remota-organizacion", "preferencias-macos"]) {
        expect(respuesta.vias.find((v: any) => v.via === via)).toEqual({ via, estado: "no_observada", cantidad: 0, revisados: [] });
      }
      expect(existsSync(escenario.env.RIGE_ALMACEN!)).toBe(false);
    }
  });
  test("cuenta Markdown, variables ilegibles, descartadas o sin declaraciones y vacias sin filtrar texto", () => {
    for (const nombre of ["v3-entradas", "v3-entradas-ilegible", "v3-permiso-invalido"]) {
      const escenario = preparar(nombre);
      const respuesta = consultarEntradas(dependencias(escenario), escenario.proyecto);
      if (!respuesta.exito) throw new Error(respuesta.error.mensaje);
      expect(respuesta.valor.vias).toBeDefined();
      const textoMapa = JSON.stringify(respuesta.valor.vias);
      for (const nombre of ["OPENCODE_CONFIG_CONTENT", "OPENCODE_PERMISSION"]) {
        if (escenario.env[nombre]) expect(textoMapa).not.toContain(escenario.env[nombre]!);
      }
      const permiso = respuesta.valor.vias!.find(v => v.via === "variable-permiso");
      expect(permiso).toMatchObject({ estado: "presente", cantidad: 1, revisados: ["OPENCODE_PERMISSION"] });
      if (nombre.startsWith("v3-entradas")) expect(respuesta.valor.vias!.find(v => v.via === "markdown")).toMatchObject({ estado: "presente", cantidad: 5 });
      for (const valor of ["null", "[]", "", "{"]) {
        escenario.env.OPENCODE_PERMISSION = valor;
        const r = consultarEntradas(dependencias(escenario), escenario.proyecto);
        if (!r.exito) throw new Error(r.error.mensaje);
        expect(r.valor.vias!.find(v => v.via === "variable-permiso")).toMatchObject({ estado: valor ? "presente" : "ausente", cantidad: valor ? 1 : 0 });
      }
      escenario.env.OPENCODE_CONFIG = "";
      escenario.env.OPENCODE_CONFIG_CONTENT = "";
      escenario.env.OPENCODE_PERMISSION = "";
      const vacias = consultarEntradas(dependencias(escenario), escenario.proyecto);
      if (!vacias.exito) throw new Error(vacias.error.mensaje);
      for (const v of vacias.valor.vias!.filter(v => v.via.startsWith("variable-"))) expect(v).toMatchObject({ estado: "ausente", cantidad: 0 });
      escenario.env.OPENCODE_CONFIG_CONTENT = " ";
      const ilegible = consultarEntradas(dependencias(escenario), escenario.proyecto);
      expect(ilegible).toMatchObject({ exito: true, valor: { vias: expect.arrayContaining([
        expect.objectContaining({ via: "variable-contenido", estado: "presente", cantidad: 1, revisados: ["OPENCODE_CONFIG_CONTENT"] }),
      ]) } });
      expect(existsSync(escenario.env.RIGE_ALMACEN!)).toBe(false);
    }
  });
});

describe("T3-03-c1 R-2", () => {
  test("build coincide completo con la referencia sin t7 de la variable invalida", () => {
    cadena("v3-permiso-invalido");
    const { cadenas } = consultarCadenas("v3-permiso-invalido");
    expect(cadenas.build!.reglas.some(r => r.sujeto === "bash" && r.patron === "t7 *")).toBe(false);
  });
});

describe("T3-03-c1 R-4", () => {
  test("las cuatro consultas comparten resumen con variables y sustituciones", () => {
    for (const nombre of ["v3-entradas", "v3-permiso-invalido", "v3-sustituciones"]) {
      const escenario = preparar(nombre);
      const d = dependencias(escenario);
      const resultados = [consultarEntradas(d, escenario.proyecto), consultarValores(d, escenario.proyecto, "build", undefined),
        consultarAgentes(d, escenario.proyecto), consultarPermiso(d, { proyecto: escenario.proyecto, agente: "build", sujeto: "bash", objetivo: "ls" })];
      const resumenes = resultados.map(r => { if (!r.exito) throw new Error(r.error.mensaje); return r.valor.resumenEntradas; });
      expect(new Set(resumenes).size).toBe(1);
    }
  });
});

describe("T3-03-c1 R-6", () => {
  test("conserva los rechazos de contenido no soportado y espacio ilegible", () => {
    const escenario = preparar();
    for (const valor of ["null", "[]"]) {
      escenario.env.OPENCODE_PERMISSION = valor;
      expect(consultarEntradas(dependencias(escenario), escenario.proyecto)).toMatchObject({ exito: true,
        valor: { entradas: expect.arrayContaining([expect.objectContaining({ via: "variable-permiso", legibilidad: "legible" })]) } });
    }
    for (const valor of ['"deny"']) {
      escenario.env.OPENCODE_PERMISSION = valor;
      const r = consultarEntradas(dependencias(escenario), escenario.proyecto);
      expect(r).toMatchObject({ exito: false, error: { codigo: "contenido-no-soportado" } });
    }
    delete escenario.env.OPENCODE_PERMISSION;
    escenario.env.OPENCODE_CONFIG_CONTENT = " ";
    expect(consultarEntradas(dependencias(escenario), escenario.proyecto)).toMatchObject({ exito: true,
      valor: { entradas: expect.arrayContaining([expect.objectContaining({ via: "variable-contenido", legibilidad: "ilegible", error: expect.objectContaining({ consecuencia: "falla" }) })]) } });
  });
});

const limpiezas: (() => void)[] = [];
afterEach(() => { for (const limpiar of limpiezas.splice(0).reverse()) limpiar(); });
function preparar(nombre = "v3-entradas") {
  const referencia = JSON.parse(readFileSync(join(import.meta.dir, "../escenarios", nombre, "REFERENCIA.json"), "utf8"));
  const copia = copiarEscenario(nombre, { git: referencia.procedencia.git ?? "raiz" });
  limpiezas.push(copia.borrar);
  return { ...copia, referencia, env: entornoDeReferencia(referencia, copia) };
}
function cli(escenario: ReturnType<typeof preparar>, comando = "entradas", opciones: string[] = []) {
  return lanzar(escenario.raiz, [comando, "--proyecto", escenario.proyecto, ...opciones], escenario.env);
}
function analizar(escenario: ReturnType<typeof preparar>) {
  const entorno = new EntornoLecturaSistema({ plataforma: process.platform, entorno: escenario.env });
  const contexto = adaptadorOpenCode.contexto(escenario.proyecto, entorno);
  if (!contexto.exito) throw new Error(contexto.error.mensaje);
  const resultado = resolver(adaptadorOpenCode, escenario.proyecto, entorno, contexto.valor);
  if (!resultado.exito) throw new Error(resultado.error.mensaje);
  return resultado.valor;
}
function datos(cuerpo: string) {
  const bloque = cuerpo.match(/<script type="application\/json" id="respuesta">([^]*?)<\/script>/);
  expect(bloque).not.toBeNull();
  return JSON.parse(bloque![1]!);
}
async function validar(nombre: string, valor: unknown) {
  const esquema = await Bun.file(join(import.meta.dir, `../../esquemas/salida/${nombre}.json`)).json();
  expect(validarEsquema(esquema, valor)).toEqual([]);
}
function cadena(nombre: string) {
  const { cadenas, referencia, normalizar } = consultarCadenas(nombre);
  expect(normalizar(cadenas.build!.reglas.map(r => ({ permission: r.sujeto, pattern: r.patron, action: r.efecto }))))
    .toEqual(referencia.cadenas.build);
}

describe("T3-03 R-5", () => {
  test("CLI determinista, opciones, contexto, advertencias y sin crear almacen", async () => {
    const escenario = preparar();
    const primera = cli(escenario);
    expect(primera.codigo).toBe(0);
    expect(primera.error).toBe("");
    expect(cli(escenario)).toEqual(primera);
    await validar("entradas", JSON.parse(primera.salida));
    expect(existsSync(escenario.env.RIGE_ALMACEN!)).toBe(false);
    for (const opciones of [["--agente", "build"], ["--explicar"], ["--clave", "x"]]) expect(cli(escenario, "entradas", opciones).codigo).toBe(2);
    expect(lanzar(escenario.raiz, ["entradas"], escenario.env, escenario.proyecto)).toEqual(primera);
    expect(lanzar(escenario.raiz, ["entradas", "--proyecto", ""], escenario.env).codigo).toBe(2);
    escenario.env.OPENCODE_DISABLE_PROJECT_CONFIG = "true";
    expect(JSON.parse(cli(escenario).error).error.codigo).toBe("via-no-soportada");
    delete escenario.env.OPENCODE_DISABLE_PROJECT_CONFIG;
    const sinProyecto = lanzar(escenario.raiz, ["entradas", "--proyecto", join(escenario.raiz, "ausente")], escenario.env);
    expect(sinProyecto.codigo).toBe(1);
    expect(JSON.parse(sinProyecto.error).error.codigo).toBe("proyecto-inexistente");
    const instalacion = join(escenario.raiz, "version-no-soportada");
    crearInstalacionOpenCode(instalacion, "1.18.24");
    escenario.env.PATH = instalacion;
    const version = cli(escenario);
    expect(version.codigo).toBe(1);
    expect(JSON.parse(version.error).error.codigo).toBe("version-no-soportada");
    escenario.env.PATH = join(escenario.raiz, "sin-ejecutable");
    const advertida = cli(escenario);
    expect(advertida.codigo).toBe(0);
    expect(JSON.parse(advertida.salida).declaraciones).toContain("version-no-determinada");
    expect(advertida.error).toContain('"codigo":"version-no-determinada"');
    escenario.env.OPENCODE_CONFIG_CONTENT = '{"agent":{env:X}}';
    expect(JSON.parse(cli(escenario).error).error.codigo).toBe("contenido-no-soportado");
    escenario.env.OPENCODE_CONFIG_CONTENT = '{}';
    writeFileSync(join(escenario.raiz, "dir-variable/command/hola.md"), '---\nname: otro\n---\nHola');
    expect(JSON.parse(cli(escenario).error).error.codigo).toBe("via-no-soportada");
  });
});

describe("T3-03 R-6", () => {
  test("GET /api/v1/entradas devuelve el mismo objeto que la CLI como JSON con nosniff, informa la ruta <script> como dato y rechaza sitio cruzado, POST y Host ajeno", async () => {
    const escenario = preparar();
    expect(lanzar(escenario.raiz, ["esquema"], escenario.env).codigo).toBe(0);
    const rutaMaliciosa = join(escenario.raiz, "dir-variable/command/<script>.md");
    // Windows no admite < en nombres. La API JSON informa la ruta como dato; el escape al mostrarla lo hace React (e2e, flujo 8).
    if (process.platform !== "win32") writeFileSync(rutaMaliciosa, "Comando");
    const servidor = await lanzarServidor(escenario.raiz, escenario.env);
    try {
      const ruta = `/api/v1/entradas?proyecto=${encodeURIComponent(escenario.proyecto)}`;
      const pagina = await solicitarJsonLocal(servidor.puerto, ruta);
      expect(pagina.estado).toBe(200);
      expect(pagina.cabeceras["content-type"]).toContain("application/json");
      expect(pagina.datos).toEqual(JSON.parse(cli(escenario).salida));
      expect(pagina.cabeceras["x-content-type-options"]).toBe("nosniff");
      if (process.platform !== "win32") {
        const referencias = (pagina.datos as { entradas: { referencia: unknown }[] }).entradas.map(e => e.referencia);
        expect(referencias.some(r => typeof r === "string" && r.endsWith("<script>.md"))).toBe(true);
      }
      for (const sitio of ["cross-site", "same-site"]) {
        expect((await solicitarLocal({ host: "127.0.0.1", puerto: servidor.puerto, ruta, cabeceras: { "Sec-Fetch-Site": sitio } })).estado).toBe(403);
      }
      expect((await solicitarLocal({ host: "127.0.0.1", puerto: servidor.puerto, ruta, metodo: "POST" })).estado).toBe(405);
      expect((await solicitarLocal({ host: "127.0.0.1", puerto: servidor.puerto, ruta, cabeceras: { Host: "ajeno.example" } })).estado).toBe(403);
    } finally { await servidor.detener(); }
  });
});

describe("RF-04 CA-1 T3-03 R-7", () => {
  test("siete tipos con precedencia, variables sin resumen individual y oraculos nativos", async () => {
    const escenario = preparar();
    const recibida = cli(escenario);
    expect(recibida.codigo).toBe(0);
    const respuesta = JSON.parse(recibida.salida);
    await validar("entradas", respuesta);
    expect(respuesta.entradas.map((e: any) => e.orden)).toEqual(respuesta.entradas.map((_: any, i: number) => i));
    const entradas = respuesta.entradas.filter((e: any) => e.condicion !== "no_observada");
    expect(entradas.map((e: any) => e.via)).toEqual(["global", "variable-config", "proyecto", "directorio-opencode", "markdown", "markdown", "markdown",
      "directorio-opencode", "markdown", "markdown", "variable-contenido", "variable-permiso"]);
    for (const entrada of entradas) {
      expect(entrada.legibilidad).toBe("legible");
      expect(entrada.condicion).toBe(entrada.via.startsWith("variable-") && entrada.via !== "variable-config" ? "definida" : "observada");
      if (entrada.condicion === "definida") expect(entrada.resumen).toBeNull();
      else expect(entrada.resumen).toMatch(/^[a-f0-9]{64}$/);
    }
    const resolucion = analizar(escenario);
    expect(resolucion.noResueltas.filter(r => r.ruta[0] === "command" && r.regla === "markdown-no-observado").map(r => r.ruta[1]).sort())
      .toEqual(escenario.referencia.comandos);
    expect(resolucion.valores.find(v => v.ruta.join("/") === "agent/build/description")?.valor).toBe("d-contenido");
    expect(resolucion.valores.find(v => v.ruta.join("/") === "agent/build/description")?.valor).toBe(escenario.referencia.valoresAgentes.build.description);
    cadena("v3-entradas");
  });
});

describe("RF-04 CA-2 T3-03 R-8 T3-03-c1 R-8", () => {
  test("solo el JSON sembrado es ilegible y el analisis falla en el archivo del binario", () => {
    const escenario = preparar("v3-entradas-ilegible");
    const recibida = cli(escenario);
    expect(recibida.codigo).toBe(0);
    const entradas = JSON.parse(recibida.salida).entradas;
    const ilegibles = entradas.filter((e: any) => e.legibilidad === "ilegible");
    expect(ilegibles).toHaveLength(1);
    expect(ilegibles[0].referencia).toBe(join(escenario.raiz, escenario.referencia.falla.archivo).replaceAll("\\", "/"));
    expect(ilegibles[0].error).toEqual({ linea: 7, columna: 3, consecuencia: "falla" });
    expect(ilegibles[0].error.linea).toBe(escenario.referencia.falla.linea);
    expect(ilegibles[0].error.columna).toBe(escenario.referencia.falla.columna);
    expect(entradas.filter((e: any) => e.condicion !== "no_observada" && e !== ilegibles[0]).every((e: any) => e.legibilidad === "legible")).toBe(true);
    const analisis = cli(escenario, "agentes");
    expect(analisis.codigo).toBe(1);
    expect(JSON.parse(analisis.error).error.codigo).toBe("entrada-ilegible");
    expect(analisis.error).toContain(ilegibles[0].referencia);
  });
});

describe("T3-03 R-9", () => {
  test("permiso invalido descartado por RIGE y el binario, visible tambien en analisis", () => {
    const escenario = preparar("v3-permiso-invalido");
    for (const comando of ["entradas", "agentes"]) {
      const recibida = cli(escenario, comando);
      expect(recibida.codigo).toBe(0);
      expect(JSON.parse(recibida.salida).entradas.at(-1)).toMatchObject({ via: "variable-permiso", legibilidad: "ilegible", error: { consecuencia: "descartada" } });
    }
    cadena("v3-permiso-invalido");
  });
});

describe("T3-03 R-10 T3-03-c1 R-7", () => {
  test("todas las salidas v2 conservan la formula anterior del resumen y validan los esquemas ampliados", async () => {
    const raiz = join(import.meta.dir, "../escenarios");
    for (const nombre of readdirSync(raiz).filter(n => n.startsWith("v2-") && existsSync(join(raiz, n, "REFERENCIA.json")))) {
      const escenario = preparar(nombre);
      const resolucion = analizar(escenario);
      const texto = JSON.stringify(resolucion.entradas.map(e => [e.via, e.referencia, e.condicion, e.resumen]));
      expect(resolucion.resumenEntradas).toBe(createHash("sha256").update(texto).digest("hex"));
      const d = dependencias(escenario);
      const respuestas = { agentes: consultarAgentes(d, escenario.proyecto), valores: consultarValores(d, escenario.proyecto, "build", undefined),
        permiso: consultarPermiso(d, { proyecto: escenario.proyecto, agente: "build", sujeto: "bash", objetivo: "ls" }) };
      for (const [comando, respuesta] of Object.entries(respuestas)) {
        expect(respuesta.exito).toBe(true);
        if (!respuesta.exito) throw new Error(respuesta.error.mensaje);
        await validar(comando, respuesta.valor);
        expect(respuesta.valor.resumenEntradas).toBe(resolucion.resumenEntradas);
      }
    }
  }, 30000);
  test("solo lectura, huella sensible a comentarios y sin texto crudo en salidas ni almacen", async () => {
    const escenario = preparar();
    const capturar = () => Object.fromEntries([...new Bun.Glob("**/*").scanSync({ cwd: escenario.raiz, dot: true, onlyFiles: true })]
      .sort().map(ruta => [ruta, createHash("sha256").update(readFileSync(join(escenario.raiz, ruta))).digest("hex")]));
    const antes = capturar();
    const primera = cli(escenario);
    expect(primera.codigo).toBe(0);
    expect(capturar()).toEqual(antes);
    const resumen = JSON.parse(primera.salida).resumenEntradas;
    const marca = "MARCA-T303-COMENTARIO-7f3c19a4";
    for (const [comando, opciones] of [["entradas", []], ["agentes", []], ["valores", ["--agente", "build"]], ["permiso", ["--agente", "build", "--sujeto", "bash", "--objetivo", "ls"]]] as const) {
      const resultado = cli(escenario, comando, [...opciones, "--depurar"]);
      expect(resultado.codigo).toBe(0);
      expect(resultado.salida + resultado.error).not.toContain(marca);
    }
    escenario.env.OPENCODE_CONFIG_CONTENT += "\n// otro comentario";
    expect(JSON.parse(cli(escenario).salida).resumenEntradas).not.toBe(resumen);
    expect(lanzar(escenario.raiz, ["esquema"], escenario.env).codigo).toBe(0);
    const servidor = await lanzarServidor(escenario.raiz, escenario.env);
    try {
      const alta = await analizarPorApi(servidor.puerto, escenario.proyecto, "build");
      expect(alta.cuerpo).not.toContain(marca);
      expect(alta.estado).toBe(201);
      for (const ruta of [`/api/v1/entradas?proyecto=${encodeURIComponent(escenario.proyecto)}`, `/api/v1/resoluciones/${alta.datos.id}/agentes/build`]) {
        const pagina = await solicitarJsonLocal(servidor.puerto, ruta);
        expect(pagina.cuerpo).not.toContain(marca);
        expect(pagina.estado).toBe(200);
      }
    } finally { await servidor.detener(); }
    for (const ruta of new Bun.Glob("**/*").scanSync({ cwd: escenario.env.RIGE_ALMACEN!, onlyFiles: true }))
      expect(readFileSync(join(escenario.env.RIGE_ALMACEN!, ruta)).includes(Buffer.from(marca))).toBe(false);
    escenario.env.OPENCODE_CONFIG_CONTENT += '\n "invalido":';
    const error = cli(escenario, "agentes", ["--depurar"]);
    expect(error.codigo).toBe(1);
    expect(error.error + error.salida).not.toContain(marca);
  });
  test("documento v2 sin campos nuevos se recupera sin leer el entorno actual y conserva la huella", async () => {
    const escenario = preparar("v2-decision");
    const original = cli(escenario, "agentes");
    expect(original.codigo).toBe(0);
    const respuesta = JSON.parse(original.salida);
    expect(respuesta.entradas.every((e: object) => !('legibilidad' in e) && !('error' in e))).toBe(true);
    const texto = JSON.stringify(respuesta.entradas.map((e: any) => [e.via, e.referencia, e.condicion, e.resumen]));
    expect(respuesta.resumenEntradas).toBe(createHash("sha256").update(texto).digest("hex"));
    await validar("agentes", respuesta);
    expect(lanzar(escenario.raiz, ["esquema"], escenario.env).codigo).toBe(0);
    let servidor = await lanzarServidor(escenario.raiz, escenario.env);
    try {
      const alta = await analizarPorApi(servidor.puerto, escenario.proyecto, "build");
      expect(alta.estado).toBe(201);
    } finally { await servidor.detener(); }
    const id = crearResolucionGuardadaAnterior(escenario.env.RIGE_ALMACEN!, 1);
    escenario.env.OPENCODE_CONFIG_CONTENT = 'INVALIDO';
    servidor = await lanzarServidor(escenario.raiz, escenario.env);
    try {
      const pagina = await solicitarJsonLocal(servidor.puerto, `/api/v1/resoluciones/${id}/agentes`);
      expect(pagina.estado).toBe(200);
      expect(pagina.datos).toEqual(respuesta);
    } finally { await servidor.detener(); }
  });
});
