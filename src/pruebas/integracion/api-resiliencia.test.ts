import { afterEach, describe, expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { adaptadorOpenCode } from "../../paquetes/rige/opencode/adaptador";
import { versionSoportada } from "../../paquetes/rige/opencode/descriptor";
import { AlmacenSqlite } from "../../paquetes/rige/infraestructura/sqlite/esquema";
import { crearPersistenciaSqlite } from "../../paquetes/rige/infraestructura/sqlite/resoluciones";
import { EntornoLecturaSistema, existenciaSistema } from "../../paquetes/rige/infraestructura/sistema/entorno-lectura";
import { versionRige } from "../../paquetes/rige/aplicacion/respuestas";
import { ServicioRige } from "../../paquetes/rige/aplicacion/servicio";
import { rutasApi } from "../../paquetes/rige/web/api";
import { crearGestorEventos } from "../../paquetes/rige/web/eventos";
import { crearManejador, type CasosWeb } from "../../paquetes/rige/web/servidor";
import { borrarTemporal } from "../utilidades/borrar-temporal";

const temporales: string[] = [];
afterEach(() => {
  for (const ruta of temporales.splice(0)) borrarTemporal(ruta);
});

const rutasEsperadasApi = [...new Set(rutasApi.map((ruta) => ruta.plantilla))];

function prepararEntornoWeb() {
  const temporal = mkdtempSync(join(tmpdir(), "rige-api-res-"));
  temporales.push(temporal);
  const almacenDir = join(temporal, "almacen");
  const hogar = join(temporal, "hogar");
  const proyecto = join(temporal, "proyecto");
  mkdirSync(almacenDir, { recursive: true });
  mkdirSync(hogar, { recursive: true });
  mkdirSync(proyecto, { recursive: true });
  writeFileSync(
    join(proyecto, "opencode.json"),
    JSON.stringify({ agent: { build: { temperature: 0.25 } } }),
    "utf8",
  );

  const entorno = new EntornoLecturaSistema({
    entorno: { HOME: hogar, USERPROFILE: hogar, LOCALAPPDATA: almacenDir },
    plataforma: process.platform,
  });
  let paso = 0;
  const reloj = { ahora: () => new Date(Date.UTC(2026, 11, 7, 10, paso++, 0)).toISOString() };
  new AlmacenSqlite(almacenDir, existenciaSistema).preparar();

  const servicio = new ServicioRige({
    adaptador: adaptadorOpenCode,
    entorno,
    configuracion: { leer: () => ({ exito: true, valor: { puerto: 4747, directorioAlmacen: almacenDir } }) },
    existencia: existenciaSistema,
    reloj,
    crearPersistencia: (dir, lectura, lim) => crearPersistenciaSqlite(dir, lectura, versionRige, lim),
  });

  const web = servicio.casosWeb();
  if (!web.exito) throw new Error(web.error.mensaje);

  const gestorEventos = crearGestorEventos(50);
  const puerto = web.valor.puerto;
  const construirManejador = (casos: CasosWeb) =>
    crearManejador(puerto, casos, {
      versionHerramienta: versionSoportada,
      gestorEventos,
    });

  const manejar = construirManejador(web.valor.casos);
  const pedir = (ruta: string, init: RequestInit = {}, manejador = manejar) =>
    manejador(
      new Request(`http://127.0.0.1:${puerto}${ruta}`, {
        ...init,
        headers: { Host: `127.0.0.1:${puerto}`, ...(init.headers as Record<string, string> | undefined) },
      }),
    );

  return { proyecto, casos: web.valor.casos, construirManejador, pedir, gestorEventos };
}

describe("API HTTP local · consistencia OpenAPI y casos borde", () => {
  test("GET /api/v1/openapi.json publica exactamente las rutas reales de api.ts", async () => {
    const { pedir } = prepararEntornoWeb();
    const res = await pedir("/api/v1/openapi.json");
    expect(res.status).toBe(200);
    const spec = (await res.json()) as { openapi: string; paths: Record<string, unknown> };
    expect(spec.openapi).toBe("3.1.0");
    expect(Object.keys(spec.paths).sort()).toEqual([...rutasEsperadasApi].sort());
    expect(rutasEsperadasApi).toHaveLength(15);
  });

  test("devuelve 503 servicio-no-disponible cuando faltan consultarCredenciales u observarProyecto", async () => {
    const { proyecto, casos, construirManejador, pedir } = prepararEntornoWeb();
    const { consultarCredenciales: _omitCred, observarProyecto: _omitObs, ...casosMinimos } = casos;
    const manejadorSinOpcionales = construirManejador(casosMinimos);

    const resCred = await pedir(
      `/api/v1/credenciales?proyecto=${encodeURIComponent(proyecto)}`,
      {},
      manejadorSinOpcionales,
    );
    expect(resCred.status).toBe(503);
    expect(await resCred.json()).toMatchObject({
      esquema: 2,
      error: { codigo: "servicio-no-disponible" },
    });

    const resEvt = await pedir(
      `/api/v1/eventos?proyecto=${encodeURIComponent(proyecto)}`,
      {},
      manejadorSinOpcionales,
    );
    expect(resEvt.status).toBe(503);
    expect(await resEvt.json()).toMatchObject({
      esquema: 2,
      error: { codigo: "servicio-no-disponible" },
    });
  });

  test("soporta If-None-Match con lista de ETags, ETag débil W/ y comodín *", async () => {
    const { proyecto, pedir } = prepararEntornoWeb();
    const alta = await pedir("/api/v1/resoluciones", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ proyecto }),
    });
    expect(alta.status).toBe(201);

    const inicial = await pedir("/api/v1/resoluciones/1");
    expect(inicial.status).toBe(200);
    const etag = inicial.headers.get("etag");
    expect(etag).toBeTruthy();

    const lista = await pedir("/api/v1/resoluciones/1", {
      headers: { "If-None-Match": `"otro-etag", ${etag!}, "tercero"` },
    });
    expect(lista.status).toBe(304);

    const debil = await pedir("/api/v1/resoluciones/1", {
      headers: { "If-None-Match": `W/${etag!}` },
    });
    expect(debil.status).toBe(304);

    const comodin = await pedir("/api/v1/resoluciones/1", {
      headers: { "If-None-Match": "*" },
    });
    expect(comodin.status).toBe(304);

    const distinto = await pedir("/api/v1/resoluciones/1", {
      headers: { "If-None-Match": '"no-coincide"' },
    });
    expect(distinto.status).toBe(200);
  });

  test("rechaza Content-Length > 64 KB en POST /api/v1/resoluciones y segmento de agente %ZZ con 400", async () => {
    const { proyecto, pedir } = prepararEntornoWeb();

    const excesoCabecera = await pedir("/api/v1/resoluciones", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Content-Length": String(64 * 1024 + 1),
      },
      body: JSON.stringify({ proyecto }),
    });
    expect(excesoCabecera.status).toBe(400);
    expect(await excesoCabecera.json()).toMatchObject({
      esquema: 2,
      error: { codigo: "solicitud-invalida" },
    });

    const alta = await pedir("/api/v1/resoluciones", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ proyecto }),
    });
    expect(alta.status).toBe(201);

    const agenteMalformado = await pedir("/api/v1/resoluciones/1/agentes/%ZZ");
    expect(agenteMalformado.status).toBe(400);
    expect(await agenteMalformado.json()).toMatchObject({
      esquema: 2,
      error: { codigo: "solicitud-invalida" },
    });
  });

  test("AbortSignal ya abortada al invocar /api/v1/eventos cierra suscripción y stream sin dejar timers", async () => {
    const { proyecto, casos, construirManejador, pedir, gestorEventos } = prepararEntornoWeb();
    let cierresObservador = 0;

    const manejadorConEspia = construirManejador({
      ...casos,
      observarProyecto: () => ({
        exito: true,
        valor: {
          cerrar: () => {
            cierresObservador++;
          },
        },
      }),
    });

    const controlador = new AbortController();
    controlador.abort();

    const res = await pedir(
      `/api/v1/eventos?proyecto=${encodeURIComponent(proyecto)}`,
      { signal: controlador.signal },
      manejadorConEspia,
    );
    expect(res.status).toBe(200);
    expect(cierresObservador).toBe(1);

    const lectura = await res.body!.getReader().read();
    expect(lectura.done).toBe(true);
    gestorEventos.cerrarTodos();
  });
});

describe("H-8 (K-05) OpenAPI coincide con el enrutador", () => {
  test("rutas y métodos iguales a la tabla de api.ts; 403 y 405 documentados; descripción de solo lectura", async () => {
    const { pedir } = prepararEntornoWeb();
    const spec = (await (await pedir("/api/v1/openapi.json")).json()) as {
      info: { description: string };
      paths: Record<string, Record<string, { responses: Record<string, unknown> }>>;
    };
    expect(spec.info.description).toContain("solo lectura sobre la configuración de OpenCode; escribe solo en el almacén propio");
    const operaciones = Object.entries(spec.paths)
      .flatMap(([ruta, metodos]) => Object.keys(metodos).map((metodo) => `${metodo.toUpperCase()} ${ruta}`))
      .sort();
    expect(operaciones).toEqual(rutasApi.map((ruta) => `${ruta.metodo} ${ruta.plantilla}`).sort());
    for (const metodos of Object.values(spec.paths)) {
      for (const operacion of Object.values(metodos)) {
        expect(Object.keys(operacion.responses)).toEqual(expect.arrayContaining(["403", "405"]));
      }
    }
  });

  test("F-5 cada GET 200 con contrato referencia por $ref un esquema resoluble en components", async () => {
    const { pedir } = prepararEntornoWeb();
    type Esquema = Record<string, unknown>;
    const spec = (await (await pedir("/api/v1/openapi.json")).json()) as {
      components: { schemas: Record<string, Esquema> };
      paths: Record<string, Record<string, { responses: Record<string, { content?: Record<string, { schema?: Esquema }> }> }>>;
    };
    const refs = (valor: unknown): string[] => {
      if (Array.isArray(valor)) return valor.flatMap(refs);
      if (valor === null || typeof valor !== "object") return [];
      return Object.entries(valor).flatMap(([clave, hijo]) => (clave === "$ref" && typeof hijo === "string" ? [hijo] : refs(hijo)));
    };
    // Sin contrato de datos propio: el índice de esquemas y el propio documento OpenAPI.
    const sinContrato = new Set(["/api/v1/esquemas", "/api/v1/openapi.json"]);
    const conRef = new Map<string, string[]>();
    for (const [ruta, metodos] of Object.entries(spec.paths)) {
      const get = metodos.get;
      if (!get || sinContrato.has(ruta)) continue;
      const contenido = Object.values(get.responses["200"]?.content ?? {});
      const encontrados = contenido.flatMap((c) => refs(c.schema));
      expect({ ruta, encontrados: encontrados.length > 0 }).toEqual({ ruta, encontrados: true });
      for (const ref of encontrados) {
        expect(ref.startsWith("#/components/schemas/")).toBe(true);
        expect(Object.keys(spec.components.schemas)).toContain(ref.slice("#/components/schemas/".length));
      }
      conRef.set(ruta, encontrados.map((ref) => ref.slice("#/components/schemas/".length)));
    }
    const esperados: Record<string, string> = {
      "/api/v1/resoluciones/{id}/agentes": "RespuestaAgentes",
      "/api/v1/resoluciones/{id}/agentes/{nombre}": "RespuestaValores",
      "/api/v1/resoluciones/{id}/permiso": "RespuestaPermiso",
      "/api/v1/resoluciones/{id}/reglas": "RespuestaReglas",
      "/api/v1/entradas": "RespuestaEntradas",
      "/api/v1/hallazgos": "RespuestaHallazgos",
      "/api/v1/comparar": "RespuestaComparacion",
      "/api/v1/recientes": "RespuestaProyectosRecientes",
      "/api/v1/resoluciones/{id}": "RespuestaAgentes",
    };
    for (const [ruta, esquema] of Object.entries(esperados)) expect(conRef.get(ruta)).toContain(esquema);
    expect(conRef.get("/api/v1/recientes")).toContain("RespuestaHistorialProyecto");

    // Las referencias internas de cada esquema de salida se resuelven dentro de él gracias a su $id.
    for (const [nombre, esquema] of Object.entries(spec.components.schemas)) {
      if (!nombre.startsWith("Respuesta")) continue;
      expect(typeof esquema.$id).toBe("string");
      for (const ref of refs(esquema)) {
        expect(ref.startsWith("#/$defs/")).toBe(true);
        expect(Object.keys((esquema.$defs ?? {}) as Esquema)).toContain(ref.slice("#/$defs/".length));
      }
    }
  });
});

describe("H-11 (K-13) eventos sin observador en el servicio", () => {
  test("GET /api/v1/eventos responde 503 en lugar de emitir conectado", async () => {
    const { proyecto, pedir, gestorEventos } = prepararEntornoWeb();
    try {
      const res = await pedir(`/api/v1/eventos?proyecto=${encodeURIComponent(proyecto)}`);
      expect(res.status).toBe(503);
      expect(res.headers.get("content-type")).toBe("application/json; charset=utf-8");
      expect(await res.json()).toMatchObject({ esquema: 2, error: { codigo: "servicio-no-disponible" } });
    } finally {
      gestorEventos.cerrarTodos();
    }
  });
});
