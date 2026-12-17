import { borrarTemporal } from "../utilidades/borrar-temporal";
import { afterAll, afterEach, beforeAll, describe, expect, test } from "bun:test";
import { Database } from "bun:sqlite";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { isAbsolute, join, resolve } from "node:path";
import { copiarEscenario } from "../utilidades/escenario";
import { crearEntornoAislado } from "../utilidades/entorno-aislado";
import { lanzar, lanzarServidor, puertoLibre } from "../utilidades/subproceso";
import { analizarPorApi, solicitarJsonLocal } from "../utilidades/api-local";
import type { RespuestaValores } from "../../paquetes/rige/aplicacion/respuestas";
import { prepararConsultas } from "../utilidades/consultas-cli";
import { validarEsquema } from "../utilidades/validar-esquema";

const limpiezas: (() => void)[] = [];
afterEach(() => { for (const limpiar of limpiezas.splice(0).reverse()) limpiar(); });

const consultas = [
  ["valores", ["--agente", "revisor"]],
  ["agentes", []], ["agentes", ["--explicar"]],
  ...["ls", "ls && rm x"].flatMap(objetivo => [[], ["--explicar"]].map(opciones =>
    ["permiso", ["--agente", "build", "--herramienta", "bash", "--objetivo", objetivo, ...opciones]])),
] as [string, string[]][];
function prepararCli(nombre?: string) {
  const escenario = prepararConsultas(nombre);
  limpiezas.push(escenario.borrar);
  return escenario;
}

const capturadas = new Map<string, ReturnType<ReturnType<typeof prepararConsultas>["consultar"]>[]>();
const claveCaptura = (comando: string, opciones: readonly string[]) => JSON.stringify([comando, opciones]);
beforeAll(() => {
  const escenario = prepararConsultas();
  afterAll(escenario.borrar);
  for (const [comando, opciones] of [...consultas, ["permiso", []]] as [string, string[]][]) {
    capturadas.set(claveCaptura(comando, opciones), [escenario.consultar(comando, opciones), escenario.consultar(comando, opciones)]);
  }
});
const captura = (comando: string, opciones: readonly string[] = [], indice = 0) => capturadas.get(claveCaptura(comando, opciones))![indice]!;

async function validarRespuesta(nombre: string, valor: unknown) {
  const esquema = await Bun.file(new URL(`../../esquemas/salida/${nombre}.json`, import.meta.url)).json();
  expect(validarEsquema(esquema, valor)).toEqual([]);
}

describe("RF-03 CA-2", () => {
  test.each(consultas)("%s %j valida contra el esquema publicado", async (comando, opciones) => {
    const resultado = captura(comando, opciones);
    expect(resultado.codigo).toBe(0);
    const respuesta = JSON.parse(resultado.salida);
    expect(respuesta.esquema).toBe(2);
    await validarRespuesta(comando, respuesta);
  });
  test("errores de uso y argumentos validan contra error.json", async () => {
    const escenario = prepararCli();
    for (const resultado of [lanzar(escenario.raiz, ["agentes", "--proyecto", join(escenario.raiz, "ausente")], escenario.variables),
      escenario.consultar("permiso", []), escenario.consultar("valores", [])]) {
      expect(resultado.salida).toBe("");
      await validarRespuesta("error", JSON.parse(resultado.error));
    }
  });
  for (const mutacion of ["extra", "ausente", "tipo", "version"] as const) {
    test(`sensibilidad: rechaza campo ${mutacion}`, async () => {
      for (const [comando, opciones] of [...consultas.slice(0, 2), consultas[3]!, ["error", []]] as [string, string[]][]) {
        const valor = structuredClone(JSON.parse(comando === "error" ? captura("permiso").error : captura(comando, opciones).salida));
        const esquema = await Bun.file(new URL(`../../esquemas/salida/${comando}.json`, import.meta.url)).json();
        expect(validarEsquema(esquema, valor)).toEqual([]);
        if (mutacion === "extra") valor.extra = true;
        if (mutacion === "ausente") delete valor[comando === "error" ? "error" : "proyecto"];
        if (mutacion === "tipo") valor[comando === "error" ? "error" : "entradas"] = "incorrecto";
        if (mutacion === "version") valor.esquema = 1;
        expect(validarEsquema(esquema, valor).length).toBeGreaterThan(0);
      }
    });
  }
});

async function primeraLineaDe(salida: ReadableStream<Uint8Array>): Promise<string> {
  const lector = salida.getReader();
  const decodificador = new TextDecoder();
  let texto = "";
  try {
    while (!texto.includes("\n")) {
      const fragmento = await lector.read();
      if (fragmento.done) throw new Error("servir termino sin mensaje inicial.");
      texto += decodificador.decode(fragmento.value, { stream: true });
    }
    return texto.slice(0, texto.indexOf("\n"));
  } finally { lector.releaseLock(); }
}

describe("K-1 RF-03 CA-2 todas las salidas --json validan contra su esquema publicado", () => {
  const salidas = new Map<string, { codigo: number | null; salida: string }>();
  let escenario: ReturnType<typeof prepararConsultas>;
  const fuera = (argumentos: readonly string[]) => lanzar(escenario.raiz, argumentos, escenario.variables);
  beforeAll(async () => {
    escenario = prepararConsultas();
    salidas.set("esquema", fuera(["esquema", "--json"]));
    const puerto = puertoLibre();
    const proceso = Bun.spawn([process.execPath, resolve(import.meta.dir, "../../paquetes/rige/arranque.ts"), "servir", "--json"], {
      cwd: resolve(import.meta.dir, "../.."),
      env: { ...crearEntornoAislado(escenario.raiz, process.env), BUN_RUNTIME_TRANSPILER_CACHE_PATH: "0",
        ...escenario.variables, RIGE_PUERTO: String(puerto) },
      stdout: "pipe", stderr: "pipe",
    });
    try {
      salidas.set("servir", { codigo: 0, salida: await primeraLineaDe(proceso.stdout) + "\n" });
      const entrada = join(escenario.proyecto, "opencode.json");
      const original = readFileSync(entrada, "utf8");
      expect((await analizarPorApi(puerto, escenario.proyecto)).estado).toBe(201);
      writeFileSync(entrada, original.replace('"Revisa el proyecto"', '"Revisa el proyecto con cambios"'));
      expect((await analizarPorApi(puerto, escenario.proyecto)).estado).toBe(201);
    } finally {
      proceso.kill();
      await proceso.exited;
    }
    salidas.set("--version", fuera(["--version", "--json"]));
    salidas.set("estado", fuera(["estado", "--json"]));
    salidas.set("recientes", fuera(["recientes", "--json"]));
    salidas.set("recientes --proyecto", fuera(["recientes", "--proyecto", escenario.proyecto, "--json"]));
    salidas.set("comparar", fuera(["comparar", "--proyecto", escenario.proyecto, "--json"]));
    for (const [comando, opciones] of [
      ["valores", ["--agente", "revisor"]], ["permiso", ["--agente", "build", "--sujeto", "read", "--objetivo", "a"]],
      ["reglas", ["--agente", "build"]], ["agentes", []], ["entradas", []], ["hallazgos", []],
    ] as [string, string[]][]) salidas.set(comando, escenario.consultar(comando, [...opciones, "--json"]));
  }, 60000);
  afterAll(() => escenario?.borrar());
  test.each([
    ["valores", "valores"], ["permiso", "permiso"], ["reglas", "reglas"], ["agentes", "agentes"],
    ["entradas", "entradas"], ["hallazgos", "hallazgos"], ["recientes", "proyectos-recientes"],
    ["recientes --proyecto", "historial-proyecto"], ["comparar", "comparacion"], ["esquema", "estado-esquema"],
    ["estado", "estado"], ["servir", "servidor"], ["--version", "version"],
  ])("%s --json valida contra %s.json", async (etiqueta, nombre) => {
    const resultado = salidas.get(etiqueta)!;
    expect(resultado.codigo).toBe(0);
    expect(resultado.salida.endsWith("\n")).toBe(true);
    expect(resultado.salida.trim().split("\n")).toHaveLength(1);
    await validarRespuesta(nombre, JSON.parse(resultado.salida));
  });
});

describe("RF-03 CA-5 --estricto", () => {
  test("K-7 hallazgos --estricto sale con 3 si hay hallazgos y con 0 si no los hay, con la misma salida", () => {
    const conHallazgos = prepararCli("v5-ruta-relativa-no-confirma");
    const normal = conHallazgos.consultar("hallazgos", []);
    const estricto = conHallazgos.consultar("hallazgos", ["--estricto"]);
    expect(normal.codigo).toBe(0);
    expect(JSON.parse(normal.salida).hallazgos.length).toBeGreaterThan(0);
    expect(estricto).toEqual({ ...normal, codigo: 3 });
    const sinHallazgos = prepararCli();
    writeFileSync(join(sinHallazgos.proyecto, "opencode.json"), '{"agent":{"revisor":{"description":"Revisor"}}}');
    const limpio = sinHallazgos.consultar("hallazgos", ["--estricto"]);
    expect(limpio.codigo).toBe(0);
    expect(JSON.parse(limpio.salida).hallazgos).toEqual([]);
  });
});

describe("K-6 RF-03 CA-1 (CLI v2)", () => {
  test.each(consultas)("%s %j es identica byte a byte", (comando, opciones) => {
    const primera = captura(comando, opciones);
    expect(primera.codigo).toBe(0);
    expect(primera.error).toBe("");
    expect(captura(comando, opciones, 1)).toEqual(primera);
    const respuesta = JSON.parse(primera.salida);
    expect(respuesta).not.toHaveProperty("instante");
    expect(respuesta).not.toHaveProperty("id");
    if (comando === "permiso") expect(respuesta.explicacion === null).toBe(!opciones.includes("--explicar"));
  });
});

describe("RF-03 CA-3 (permiso CLI)", () => {
  test.each(["edit", "question"])("%s ubica la regla determinante declarada o nativa", sujeto => {
    const escenario = prepararCli();
    const resultado = escenario.consultar("permiso", ["--agente", "build", "--sujeto", sujeto, "--objetivo", "a"]);
    expect(resultado.codigo).toBe(0);
    const respuesta = JSON.parse(resultado.salida);
    const regla = respuesta.cadena.find((r: { indice: number }) => r.indice === respuesta.determinante);
    if (sujeto === "edit") {
      expect(isAbsolute(regla.declaracion.referencia)).toBe(true);
      expect(regla.origen.posicion.linea).toBe(5);
    } else expect(regla.origen.tipo).toBe("nativo");
  });
});

describe("C-2 RF-03 CA-5 (CLI v2)", () => {
  const casos: [string, string[]][] = [
    ["valores", ["--agente", "revisor"]],
    ["permiso", ["--agente", "build", "--herramienta", "bash", "--objetivo", "ls"]],
    ["agentes", []], ["hallazgos", []],
  ];
  async function errorUnico(resultado: { codigo: number | null; salida: string; error: string }, codigo: number, error: string) {
    expect(resultado.codigo).toBe(codigo);
    expect(resultado.salida).toBe("");
    expect(resultado.error.trim().split(/\r?\n/)).toHaveLength(1);
    expect(JSON.parse(resultado.error).error.codigo).toBe(error);
    await validarRespuesta("error", JSON.parse(resultado.error));
  }
  test.each(casos)("%s codigo 0 con resultado", (comando, opciones) => {
    const escenario = prepararCli(comando === "hallazgos" ? "v5-ruta-relativa-no-confirma" : undefined);
    const resultado = escenario.consultar(comando, opciones);
    expect(resultado.codigo).toBe(0);
    expect(resultado.error).toBe("");
    const respuesta = JSON.parse(resultado.salida);
    if (comando === "valores") expect(respuesta.valores.length).toBeGreaterThan(0);
    if (comando === "permiso") expect(respuesta.decision).not.toBeNull();
    if (comando === "agentes") expect(respuesta.agentes.length).toBeGreaterThan(0);
    if (comando === "hallazgos") expect(respuesta.hallazgos.length).toBeGreaterThan(0);
  });
  test.each([
    ["valores", ["--agente", "revisor", "--clave", "inexistente"], { valores: [], motivo: "clave-inexistente" }],
    ["permiso", ["--agente", "build", "--herramienta", "bash", "--objetivo", "ls && rm x"], { decision: null, motivoSinDecision: "comando-compuesto" }],
    ["hallazgos", [], { hallazgos: [] }],
  ] as [string, string[], object][])("%s codigo 0 sin resultado", (comando, opciones, esperado) => {
    const escenario = prepararCli();
    writeFileSync(join(escenario.proyecto, "opencode.json"), '{"agent":{"revisor":{"description":"Revisor"}}}');
    const resultado = escenario.consultar(comando, opciones);
    expect(resultado.codigo).toBe(0);
    expect(resultado.error).toBe("");
    expect(JSON.parse(resultado.salida)).toMatchObject(esperado);
  });
  test.each(casos)("%s codigo 1: proyecto", async (comando, opciones) => {
    const escenario = prepararCli();
    await errorUnico(lanzar(escenario.raiz, [comando, "--proyecto", join(escenario.raiz, "ausente"), ...opciones], escenario.variables), 1, "proyecto-inexistente");
  });
  test.each(casos)("%s codigo 2: argumentos", async (comando, opciones) => {
    const escenario = prepararCli();
    await errorUnico(escenario.consultar(comando, [...opciones, "--desconocido"]), 2, "argumentos-invalidos");
  });
  test.each(casos)("%s codigo 70: falla interna", async (comando, opciones) => {
    const escenario = prepararCli();
    const precarga = join(escenario.raiz, "falla.ts");
    writeFileSync(precarga, `import { mock } from "bun:test";
      const fs = await import("node:fs");
      mock.module("node:fs", () => ({ ...fs, readFileSync: (...args) => {
        if (String(args[0]).endsWith("opencode.json")) throw new Error("Falla de lectura simulada");
        return fs.readFileSync(...args);
      } }));`);
    const proceso = Bun.spawnSync([process.execPath, "--preload", precarga, "paquetes/rige/arranque.ts",
      comando, "--proyecto", escenario.proyecto, ...opciones], { env: { ...crearEntornoAislado(escenario.raiz, process.env),
        ...escenario.variables }, stdout: "pipe", stderr: "pipe" });
    await errorUnico({ codigo: proceso.exitCode, salida: proceso.stdout.toString(), error: proceso.stderr.toString() }, 70, "interno");
  });
  test.each(casos)("%s codigo 1: configuracion-invalida", async (comando) => {
    const escenario = prepararCli();
    writeFileSync(join(escenario.proyecto, "opencode.json"), JSON.stringify({ agent: { x: { mode: "foo" } } }, null, 2));
    const opciones = ["agentes", "hallazgos"].includes(comando) ? [] : ["--agente", "x", ...(comando === "permiso" ? ["--sujeto", "read", "--objetivo", "a"] : [])];
    await errorUnico(escenario.consultar(comando, opciones), 1, "configuracion-invalida");
  });
  test.each([
    ["valores", ["--agente", "revisor", "--explicar"]],
    ["permiso", ["--agente", "build", "--objetivo", "a"]],
    ["permiso", ["--agente", "build", "--objetivo", "a", "--sujeto", "read", "--herramienta", "read"]],
  ] as [string, string[]][])("%s rechaza opciones incompatibles %j", async (comando, opciones) => {
    await errorUnico(prepararCli().consultar(comando, opciones), 2, "argumentos-invalidos");
  });
  test("permiso informa fuera-del-arbol y agente inexistente", () => {
    const escenario = prepararCli();
    const opciones = ["--agente", "build", "--herramienta", "read", "--objetivo", join(escenario.raiz, "../fuera.txt")];
    const respuesta = escenario.consultar("permiso", opciones);
    expect(respuesta.codigo).toBe(0);
    expect(JSON.parse(respuesta.salida)).toMatchObject({ decision: null, motivoSinDecision: "fuera-del-arbol" });
    const ausente = escenario.consultar("permiso", ["--agente", "ausente", "--sujeto", "read", "--objetivo", "a"]);
    expect(ausente.codigo).toBe(1);
    expect(JSON.parse(ausente.error).error.codigo).toBe("agente-inexistente");
  });
});

function preparar(nombre = "v1-precedencia") {
  const escenario = copiarEscenario(nombre);
  limpiezas.push(escenario.borrar);
  const temporal = mkdtempSync(join(tmpdir(), "rige-rf03-"));
  limpiezas.push(() => borrarTemporal(temporal));
  const hogar = nombre === "v1-vias" ? join(escenario.raiz, "hogar") : join(temporal, "hogar");
  const variables = {
    ...crearEntornoAislado(hogar, {}), RIGE_ALMACEN: join(temporal, "almacen"),
    XDG_CONFIG_HOME: join(hogar, ".config"), ProgramData: join(temporal, "administrada"),
    ...(nombre === "v1-vias" ? { OPENCODE_CONFIG: join(escenario.raiz, "externa/config.json") } : {}),
  };
  const consultar = (...opciones: string[]) => lanzar(temporal,
    ["valores", "--proyecto", escenario.proyecto, "--agente", "build", ...opciones], variables);
  return { ...escenario, temporal, variables, consultar, base: join(variables.RIGE_ALMACEN, "rige.db") };
}

describe("RF-03 CA-1 (valores)", () => {
  test.each(["v1-precedencia", "v1-vias"])("%s produce JSON identico byte a byte sin datos del almacen", (nombre) => {
    const escenario = preparar(nombre);
    for (const opciones of [[], ["--clave", "temperature"]]) {
      const primera = escenario.consultar(...opciones);
      expect(primera.codigo).toBe(0);
      expect(primera.error).toBe("");
      expect(escenario.consultar(...opciones)).toEqual(primera);
      const respuesta = JSON.parse(primera.salida);
      expect(respuesta.esquema).toBe(2);
      expect(respuesta.proyecto).toBe(escenario.proyecto.replaceAll("\\", "/"));
      for (const campo of ["id", "instante", "anteriores", "sobre", "resolucion"]) expect(respuesta).not.toHaveProperty(campo);
    }
  });
});

describe("RF-03 CA-3 (valores)", () => {
  test.each(["v1-precedencia", "v1-vias"])("cada valor de %s conserva ruta absoluta y linea original", (nombre) => {
    const escenario = preparar(nombre);
    const resultado = escenario.consultar();
    expect(resultado.codigo).toBe(0);
    const respuesta = JSON.parse(resultado.salida) as RespuestaValores;
    expect(respuesta.valores.length).toBeGreaterThan(0);
    for (const { rastro } of respuesta.valores) {
      for (const declaracion of [rastro.determinante, ...rastro.desplazadas]) {
        if (declaracion.origen.tipo === "implicito") {
          expect(declaracion.via).toBeNull();
          expect(declaracion.referencia).toBeNull();
          continue;
        }
        expect(isAbsolute(declaracion.referencia!)).toBe(true);
        expect(declaracion.origen.tipo).toBe("declarado");
        if (declaracion.origen.tipo !== "declarado") throw new Error("Se esperaba una declaracion local");
        const { linea, columna } = declaracion.origen.posicion;
        expect(linea).toBeGreaterThan(0);
        expect(columna).toBeGreaterThan(0);
        const original = readFileSync(declaracion.referencia!, "utf8").split(/\r?\n/)[linea - 1]!;
        // Limite conocido (A4-2 omitido): el rastro conserva la posicion, pero no
        // la ruta original de cada desplazada. "b" acredita solo este escenario.
        const claveOriginal = nombre === "v1-vias" && rastro.ruta.slice(2).join(".") === "options.a"
          && declaracion !== rastro.determinante ? "b" : rastro.ruta.at(-1);
        expect(original.slice(columna - 1)).toStartWith(JSON.stringify(claveOriginal));
      }
    }
  });
});

describe("RF-03 CA-5", () => {
  test("clave ausente es exito; agente, proyecto y argumentos invalidos conservan sus codigos", () => {
    const escenario = preparar();
    const ausente = escenario.consultar("--clave", "inexistente");
    expect(ausente.codigo).toBe(0);
    expect(ausente.error).toBe("");
    expect(JSON.parse(ausente.salida)).toMatchObject({ valores: [], motivo: "clave-inexistente", ruta: ["inexistente"] });
    for (const [argumentos, codigo, error] of [
      [["--proyecto", escenario.proyecto, "--agente", "ausente"], 1, "agente-sin-declaraciones"],
      [["--proyecto", join(escenario.raiz, "ausente"), "--agente", "build"], 1, "proyecto-inexistente"],
      [["--proyecto", escenario.proyecto], 2, "argumentos-invalidos"],
    ] as const) {
      const resultado = lanzar(escenario.temporal, ["valores", ...argumentos], escenario.variables);
      expect(resultado.codigo).toBe(codigo);
      expect(resultado.salida).toBe("");
      expect(JSON.parse(resultado.error)).toMatchObject({ esquema: 2, error: { codigo: error } });
    }
  });
});

describe("S-5", () => {
  test("valores no crea el almacen y tampoco modifica uno existente", () => {
    const escenario = preparar();
    expect(existsSync(escenario.variables.RIGE_ALMACEN)).toBe(false);
    expect(escenario.consultar().codigo).toBe(0);
    expect(existsSync(escenario.variables.RIGE_ALMACEN)).toBe(false);
    expect(lanzar(escenario.temporal, ["esquema"], escenario.variables).codigo).toBe(0);
    const bytes = readFileSync(escenario.base);
    expect(escenario.consultar().codigo).toBe(0);
    expect(readFileSync(escenario.base)).toEqual(bytes);
  });
});

describe("S-2 ADR-061", () => {
  test("servir rechaza user_version 1 con codigo 1 sin modificar el archivo", () => {
    const escenario = preparar();
    mkdirSync(escenario.variables.RIGE_ALMACEN);
    const base = new Database(escenario.base, { create: true });
    base.exec(readFileSync(new URL("../../paquetes/rige/infraestructura/sqlite/001_inicial.sql", import.meta.url), "utf8"));
    base.close();
    const bytes = readFileSync(escenario.base);
    const resultado = lanzar(escenario.temporal, ["servir"], escenario.variables);
    expect(resultado.codigo).toBe(1);
    expect(resultado.salida).toBe("");
    expect(JSON.parse(resultado.error).error.codigo).toBe("almacen-sin-esquema");
    expect(readFileSync(escenario.base)).toEqual(bytes);
  });
});

describe("S-1", () => {
  describe("A2-2 A2-8", () => { test.each(["v1-precedencia", "v1-vias"])("la respuesta consultada por la web de %s es igual a la CLI", async (nombre) => {
    const escenario = preparar(nombre);
    expect(lanzar(escenario.temporal, ["esquema"], escenario.variables).codigo).toBe(0);
    const servidor = await lanzarServidor(escenario.temporal, escenario.variables);
    try {
      const url = new URL(servidor.direccion);
      const puerto = Number(url.port);
      const guardada = await analizarPorApi(puerto, escenario.proyecto, "build");
      expect(guardada.estado).toBe(201);
      const id = guardada.datos.id!;
      expect(guardada.cabeceras.location).toBe(`/api/v1/resoluciones/${id}`);
      const pagina = await solicitarJsonLocal(puerto, String(guardada.cabeceras.location));
      expect(pagina.estado).toBe(200);
      for (const clave of ["", "temperature", "inexistente"]) {
      const puntual = await solicitarJsonLocal<{ respuesta: RespuestaValores; sobre: unknown }>(
        puerto,
        `/api/v1/resoluciones/${id}/agentes/build${clave ? `?clave=${clave}` : ""}`,
      );
      expect(puntual.estado).toBe(200);
      const codigo = `
        import { consultarResolucion } from ${JSON.stringify(new URL("../../paquetes/rige/aplicacion/consultas.ts", import.meta.url).href)};
        import { RepositorioResolucionesSqlite } from ${JSON.stringify(new URL("../../paquetes/rige/infraestructura/sqlite/resoluciones.ts", import.meta.url).href)};
        import { versionRige } from ${JSON.stringify(new URL("../../paquetes/rige/aplicacion/respuestas.ts", import.meta.url).href)};
        import { existsSync } from "node:fs";
        const repositorio = new RepositorioResolucionesSqlite(process.env.RIGE_ALMACEN, { existe: existsSync }, versionRige);
        console.log(JSON.stringify(consultarResolucion(repositorio, "1", "build", ${JSON.stringify(clave)})));
      `;
      const proceso = Bun.spawnSync([process.execPath, "-e", codigo], {
        env: { ...crearEntornoAislado(escenario.temporal, process.env), ...escenario.variables }, stdout: "pipe", stderr: "pipe",
      });
      expect(proceso.exitCode).toBe(0);
      expect(proceso.stderr.toString()).toBe("");
      const web = JSON.parse(proceso.stdout.toString());
      expect(web.exito).toBe(true);
      expect(puntual.datos.respuesta).toEqual(JSON.parse(escenario.consultar(...(clave ? ["--clave", clave] : [])).salida));
      expect(web.valor.respuesta).toEqual(puntual.datos.respuesta);
      if (clave === "temperature") expect(puntual.datos.respuesta.valores[0]?.rastro.valor).toBe(web.valor.respuesta.valores[0].rastro.valor);
      if (clave === "inexistente") expect(puntual.cuerpo).toContain("clave-inexistente");
      expect(web.valor.sobre).toMatchObject({ id: 1, instante: expect.any(String), anteriores: [expect.objectContaining({ id: 1 })] });
      }
    } finally { await servidor.detener(); }
  }); });
});

describe("A2-6", () => {
  test("agente inexistente en resolver no guarda ninguna fila", async () => {
    const escenario = preparar();
    expect(lanzar(escenario.temporal, ["esquema"], escenario.variables).codigo).toBe(0);
    const servidor = await lanzarServidor(escenario.temporal, escenario.variables);
    try {
      const url = new URL(servidor.direccion);
      const resultado = await analizarPorApi(Number(url.port), escenario.proyecto, "ausente");
      expect(resultado.estado).toBe(404);
      const base = new Database(escenario.base, { readonly: true });
      try { expect(base.query("SELECT count(*) AS n FROM resolucion").get()).toEqual({ n: 0 }); }
      finally { base.close(); }
    } finally { await servidor.detener(); }
  });
});

describe("A2-5", () => {
  test.each(["valores", "permiso", "agentes"])("%s ignora configuracion propia que no utiliza", comando => {
    const escenario = prepararCli();
    const opciones = comando === "valores" ? ["--agente", "build"] : comando === "permiso"
      ? ["--agente", "build", "--sujeto", "read", "--objetivo", "a"] : [];
    expect(escenario.consultar(comando, opciones, { RIGE_PUERTO: "abc", RIGE_ALMACEN: import.meta.path }).codigo).toBe(0);
  });
});
