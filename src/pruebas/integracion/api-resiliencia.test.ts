import { afterEach, describe, expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { adaptadorOpenCode } from "../../paquetes/opencode/adaptador";
import { versionSoportada } from "../../paquetes/opencode/descriptor";
import { advertidas, limitesGenerales } from "../../paquetes/opencode/reglas";
import { AlmacenSqlite } from "../../paquetes/rige/adaptadores/almacen-sqlite/esquema";
import { RepositorioResolucionesSqlite } from "../../paquetes/rige/adaptadores/almacen-sqlite/resoluciones";
import { EntornoLecturaSistema } from "../../paquetes/rige/adaptadores/sistema/entorno-lectura";
import { ExistenciaSistema } from "../../paquetes/rige/adaptadores/sistema/existencia";
import { RegistroAdaptadores } from "../../paquetes/rige/aplicacion/registro-adaptadores";
import { versionRige } from "../../paquetes/rige/aplicacion/respuestas/estado";
import { ServicioRige } from "../../paquetes/rige/aplicacion/servicio";
import { crearGestorEventos } from "../../paquetes/rige/interfaces/web/eventos";
import { crearManejador, type CasosWeb } from "../../paquetes/rige/interfaces/web/servidor";
import { borrarTemporal } from "../utilidades/borrar-temporal";

const temporales: string[] = [];
afterEach(() => {
  for (const ruta of temporales.splice(0)) borrarTemporal(ruta);
});

const rutasEsperadasApi = [
  "/api/v1/estado",
  "/api/v1/esquemas",
  "/api/v1/openapi.json",
  "/api/v1/recientes",
  "/api/v1/resoluciones",
  "/api/v1/resoluciones/{id}",
  "/api/v1/resoluciones/{id}/agentes",
  "/api/v1/resoluciones/{id}/agentes/{nombre}",
  "/api/v1/resoluciones/{id}/permiso",
  "/api/v1/resoluciones/{id}/reglas",
  "/api/v1/entradas",
  "/api/v1/hallazgos",
  "/api/v1/credenciales",
  "/api/v1/eventos",
  "/api/v1/comparar",
] as const;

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

  const adaptadores = new RegistroAdaptadores().registrar(
    adaptadorOpenCode,
    { advertidas, limitesGenerales, agentePorDefecto: "build", etiquetaHerramienta: `OpenCode ${versionSoportada}` },
    true,
  );
  const entorno = new EntornoLecturaSistema({
    entorno: { HOME: hogar, USERPROFILE: hogar, LOCALAPPDATA: almacenDir },
    plataforma: process.platform,
  });
  const existencia = new ExistenciaSistema();
  let paso = 0;
  const reloj = { ahora: () => new Date(Date.UTC(2026, 11, 7, 10, paso++, 0)).toISOString() };
  new AlmacenSqlite(almacenDir, existencia).preparar();

  const servicio = new ServicioRige({
    adaptadores,
    entorno,
    configuracion: { leer: () => ({ exito: true, valor: { puerto: 4747, directorioAlmacen: almacenDir } }) },
    existencia,
    reloj,
    crearAlmacen: (dir, lectura) => new AlmacenSqlite(dir, lectura),
    crearRepositorio: (dir, lectura, alm, lim) =>
      new RepositorioResolucionesSqlite(dir, lectura, versionRige, alm instanceof AlmacenSqlite ? alm : undefined, lim),
  });

  const web = servicio.casosWeb();
  if (!web.exito) throw new Error(web.error.mensaje);

  const gestorEventos = crearGestorEventos(50);
  const puerto = web.valor.puerto;
  const construirManejador = (casos: CasosWeb) =>
    crearManejador(puerto, casos, {
      versionHerramienta: versionSoportada,
      reloj,
      hogar,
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
  test("GET /api/v1/openapi.json publica exactamente las 15 rutas reales de api.ts", async () => {
    const { pedir } = prepararEntornoWeb();
    const res = await pedir("/api/v1/openapi.json");
    expect(res.status).toBe(200);
    const spec = (await res.json()) as { openapi: string; paths: Record<string, unknown> };
    expect(spec.openapi).toBe("3.1.0");
    expect(Object.keys(spec.paths).sort()).toEqual([...rutasEsperadasApi].sort());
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
