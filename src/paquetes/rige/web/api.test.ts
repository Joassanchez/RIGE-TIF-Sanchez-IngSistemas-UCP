import { afterEach, describe, expect, test } from "bun:test";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { esquemasHttp } from "@rige/contratos/http";
import { esquemasSalida } from "@rige/contratos/esquemas-salida";
import { adaptadorOpenCode } from "../opencode/adaptador";
import { versionSoportada } from "../opencode/descriptor";
import { borrarTemporal } from "../../../pruebas/utilidades/borrar-temporal";
import { validarEsquema } from "../../../pruebas/utilidades/validar-esquema";
import { AlmacenSqlite } from "../infraestructura/sqlite/esquema";
import { crearPersistenciaSqlite } from "../infraestructura/sqlite/resoluciones";
import { EntornoLecturaSistema, existenciaSistema } from "../infraestructura/sistema/entorno-lectura";
import { versionRige } from "../aplicacion/respuestas";
import { ServicioRige } from "../aplicacion/servicio";
import { crearGestorEventos } from "./eventos";
import { crearManejador } from "./servidor";

const temporales: string[] = [];
afterEach(() => {
  for (const t of temporales.splice(0)) borrarTemporal(t);
});

const esquemaJson = (nombre: string): unknown =>
  JSON.parse(readFileSync(new URL(`../../../esquemas/salida/${nombre}.json`, import.meta.url), "utf8"));

function prepararApi(versionPresentacion: string = versionSoportada) {
  const temporal = mkdtempSync(join(tmpdir(), "rige-api-v1-"));
  temporales.push(temporal);
  const almacenDir = join(temporal, "almacen");
  const hogar = join(temporal, "hogar");
  const proyecto = join(temporal, "proyecto");
  mkdirSync(almacenDir, { recursive: true });
  mkdirSync(hogar, { recursive: true });
  mkdirSync(proyecto, { recursive: true });
  writeFileSync(
    join(proyecto, "opencode.json"),
    JSON.stringify({
      agent: { build: { temperature: 0.2 } },
      permission: { read: { "*.env": "deny" } },
    }),
  );
  writeFileSync(
    join(proyecto, "opencode.jsonc"),
    JSON.stringify({
      agent: { build: { temperature: 0.35 } },
      permission: { read: { "*.env": "allow" } },
    }),
  );

  const entornoVars = { HOME: hogar, USERPROFILE: hogar, LOCALAPPDATA: almacenDir };
  const entorno = new EntornoLecturaSistema({ entorno: entornoVars, plataforma: process.platform });
  let paso = 0;
  const reloj = { ahora: () => new Date(Date.UTC(2026, 10, 12, 10, paso++, 0)).toISOString() };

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
  const puerto = web.valor.puerto;
  const manejar = crearManejador(puerto, web.valor.casos, {
    versionHerramienta: versionPresentacion,
    gestorEventos: crearGestorEventos(0),
  });

  const pedir = (ruta: string, init: RequestInit = {}) =>
    manejar(
      new Request(`http://127.0.0.1:${puerto}${ruta}`, {
        ...init,
        headers: { Host: `127.0.0.1:${puerto}`, ...(init.headers as Record<string, string> | undefined) },
      }),
    );

  return { proyecto, almacenDir, pedir, existDb: () => existsSync(join(almacenDir, "rige.db")) };
}

describe("API REST /api/v1/* y activos SPA", () => {
  test("estado, esquemas, openapi.json y activos estáticos cumplen contrato", async () => {
    const { pedir, almacenDir } = prepararApi();

    const estado = await pedir("/api/v1/estado");
    expect(estado.status).toBe(200);
    expect(estado.headers.get("cache-control")).toBe("no-store");
    const estadoJson = (await estado.json()) as {
      esquema: number;
      versionRige: string;
      versionHerramienta: string;
      almacen: Record<string, unknown>;
    };
    expect(estadoJson).toEqual({
      esquema: 2,
      versionRige,
      versionHerramienta: versionSoportada,
      almacen: { versionEsquema: 2, disponible: true },
    });
    expect(validarEsquema(esquemasHttp.EstadoHttp, estadoJson)).toEqual([]);
    expect("ruta" in estadoJson.almacen).toBe(false);
    expect(JSON.stringify(estadoJson)).not.toContain(almacenDir);

    const esquemas = await pedir("/api/v1/esquemas");
    expect(esquemas.status).toBe(200);
    expect(((await esquemas.json()) as { esquemas: string[] }).esquemas).toContain("permiso");

    const openapi = await pedir("/api/v1/openapi.json");
    expect(openapi.status).toBe(200);
    const spec = (await openapi.json()) as {
      openapi: string;
      components: { schemas: Record<string, unknown> };
      paths: Record<string, unknown>;
    };
    expect(spec.openapi).toBe("3.1.0");
    expect(Object.keys(spec.components.schemas).sort()).toEqual([
      "AltaResolucion",
      "Credenciales",
      "ErrorHttp",
      "EstadoHttp",
      "EventoCambioDisco",
      "ResumenResolucion",
      "ValoresAgente",
      ...Object.keys(esquemasSalida),
    ].sort());
    expect(spec.components.schemas).toEqual({ ...esquemasHttp, ...esquemasSalida });
    expect(Object.keys(spec.paths)).toContain("/api/v1/resoluciones");
    expect(Object.keys(spec.paths)).toContain("/api/v1/resoluciones/{id}/permiso");

    for (const [ruta, tipo] of [
      ["/activos/app.js", "application/javascript; charset=utf-8"],
      ["/activos/tema-inicial.js", "application/javascript; charset=utf-8"],
      ["/activos/tokens.css", "text/css; charset=utf-8"],
      ["/activos/estilos.css", "text/css; charset=utf-8"],
    ] as const) {
      const res = await pedir(ruta);
      expect(res.status).toBe(200);
      expect(res.headers.get("content-type")).toBe(tipo);
    }

    const noExiste = await pedir("/api/v1/no-existe");
    expect(noExiste.status).toBe(404);
    const noExisteJson = await noExiste.json();
    expect(noExisteJson).toMatchObject({ esquema: 2, error: { codigo: "ruta-inexistente" } });
    expect(validarEsquema(esquemasHttp.ErrorHttp, noExisteJson)).toEqual([]);
  });

  test("POST /api/v1/resoluciones valida cuerpo/límites y todos los GET cumplen esquemas + ETag 304", async () => {
    const { pedir, proyecto } = prepararApi();
    const post = (body: string, extraHeaders: Record<string, string> = {}) =>
      pedir("/api/v1/resoluciones", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...extraHeaders },
        body,
      });

    expect((await post("no-json")).status).toBe(400);
    expect((await post("[]")).status).toBe(400);
    expect((await post(JSON.stringify({ proyecto: " " }))).status).toBe(400);
    expect((await post(JSON.stringify({ proyecto: "x".repeat(70_000) }))).status).toBe(400);

    const alta1 = await post(JSON.stringify({ proyecto }));
    expect(alta1.status).toBe(201);
    expect(alta1.headers.get("location")).toBe("/api/v1/resoluciones/1");
    const alta1Json = await alta1.json();
    expect(alta1Json).toEqual({ esquema: 2, id: 1 });
    expect(validarEsquema(esquemasHttp.AltaResolucion, alta1Json)).toEqual([]);

    // Reutiliza análisis idéntico sin duplicar.
    const altaDup = await post(JSON.stringify({ proyecto }));
    expect(altaDup.status).toBe(201);
    expect(await altaDup.json()).toEqual({ esquema: 2, id: 1 });

    // Modifica archivo y crea #2.
    writeFileSync(
      join(proyecto, "opencode.jsonc"),
      JSON.stringify({ agent: { build: { temperature: 0.7 } }, permission: { read: { "*.env": "allow" } } }),
    );
    const alta2 = await post(JSON.stringify({ proyecto }));
    expect(alta2.status).toBe(201);
    expect(await alta2.json()).toEqual({ esquema: 2, id: 2 });

    // Recientes general y por proyecto.
    const rec = await (await pedir("/api/v1/recientes")).json();
    expect(validarEsquema(esquemaJson("proyectos-recientes"), rec)).toEqual([]);
    const hist = await (await pedir(`/api/v1/recientes?${new URLSearchParams({ proyecto })}`)).json();
    expect(validarEsquema(esquemaJson("historial-proyecto"), hist)).toEqual([]);

    // Resumen + ETag -> 304.
    const resumen = await pedir("/api/v1/resoluciones/1");
    expect(resumen.status).toBe(200);
    expect(resumen.headers.get("cache-control")).toBe("no-cache");
    const resumenJson = await resumen.json();
    expect(validarEsquema(esquemasHttp.ResumenResolucion, resumenJson)).toEqual([]);
    const etagResumen = resumen.headers.get("etag")!;
    expect(etagResumen).toBeTruthy();
    expect((await pedir("/api/v1/resoluciones/1", { headers: { "If-None-Match": etagResumen } })).status).toBe(304);

    // Agentes.
    const ag = await pedir("/api/v1/resoluciones/1/agentes");
    expect(ag.status).toBe(200);
    expect(validarEsquema(esquemaJson("agentes"), await ag.json())).toEqual([]);
    expect((await pedir("/api/v1/resoluciones/1/agentes", { headers: { "If-None-Match": ag.headers.get("etag")! } })).status).toBe(304);

    // Valores del agente.
    const val = await pedir("/api/v1/resoluciones/1/agentes/build?clave=temperature");
    expect(val.status).toBe(200);
    const valBody = (await val.json()) as { respuesta: unknown; sobre: unknown };
    expect(validarEsquema(esquemasHttp.ValoresAgente, valBody)).toEqual([]);
    expect(validarEsquema(esquemaJson("valores"), valBody.respuesta)).toEqual([]);
    expect((await pedir("/api/v1/resoluciones/1/agentes/build?clave=temperature", { headers: { "If-None-Match": val.headers.get("etag")! } })).status).toBe(304);

    // Permiso (sujeto, herramienta, validación excluyente).
    expect((await pedir("/api/v1/resoluciones/1/permiso?agente=build&sujeto=read&herramienta=read&objetivo=.env")).status).toBe(400);
    const permSujeto = await pedir("/api/v1/resoluciones/1/permiso?agente=build&sujeto=read&objetivo=.env");
    expect(permSujeto.status).toBe(200);
    const permJson = (await permSujeto.json()) as { decision: string; nativaAnulada: unknown };
    expect(validarEsquema(esquemaJson("permiso"), permJson)).toEqual([]);
    expect(permJson.decision).toBe("allow");
    expect(permJson.nativaAnulada).not.toBeNull();

    const permHerr = await pedir("/api/v1/resoluciones/1/permiso?agente=general&herramienta=read&objetivo=.env&lanzadoPor=build");
    expect(permHerr.status).toBe(200);
    expect(validarEsquema(esquemaJson("permiso"), await permHerr.json())).toEqual([]);

    // Reglas.
    const reglas = await pedir("/api/v1/resoluciones/1/reglas?agente=build");
    expect(reglas.status).toBe(200);
    expect(validarEsquema(esquemaJson("reglas"), await reglas.json())).toEqual([]);

    // Entradas y hallazgos (no-store).
    const entradas = await pedir(`/api/v1/entradas?${new URLSearchParams({ proyecto })}`);
    expect(entradas.status).toBe(200);
    expect(entradas.headers.get("cache-control")).toBe("no-store");
    expect(validarEsquema(esquemaJson("entradas"), await entradas.json())).toEqual([]);

    const hallazgos = await pedir(`/api/v1/hallazgos?${new URLSearchParams({ proyecto })}`);
    expect(hallazgos.status).toBe(200);
    expect(hallazgos.headers.get("cache-control")).toBe("no-store");
    expect(validarEsquema(esquemaJson("hallazgos"), await hallazgos.json())).toEqual([]);

    const creds = await pedir(`/api/v1/credenciales?${new URLSearchParams({ proyecto })}`);
    expect(creds.status).toBe(200);
    expect(validarEsquema(esquemasHttp.Credenciales, await creds.json())).toEqual([]);

    // Comparar 1 vs 2.
    const cmp = await pedir("/api/v1/comparar?desde=1&hasta=2");
    expect(cmp.status).toBe(200);
    expect(validarEsquema(esquemaJson("comparacion"), await cmp.json())).toEqual([]);

    // Guardar #3 cambia sobre.anteriores de #1 y debe invalidar su ETag.
    writeFileSync(
      join(proyecto, "opencode.jsonc"),
      JSON.stringify({ agent: { build: { temperature: 0.9 } } }),
    );
    const alta3 = await post(JSON.stringify({ proyecto }));
    expect(alta3.status).toBe(201);
    const resumenActualizado = await pedir("/api/v1/resoluciones/1", { headers: { "If-None-Match": etagResumen } });
    expect(resumenActualizado.status).toBe(200);
    expect(resumenActualizado.headers.get("etag")).not.toBe(etagResumen);
    const resumenActualizadoJson = (await resumenActualizado.json()) as { sobre: { anteriores: unknown[] } };
    expect(resumenActualizadoJson.sobre.anteriores).toHaveLength(3);
  });
});

describe("H-1 (S-12, W-09, X-03) caché HTTP de las respuestas de Resoluciones", () => {
  test("no-store en las que llevan valores declarados; no-cache con ETag y 304 en las demás; nunca max-age=3600", async () => {
    const { pedir, proyecto } = prepararApi();
    const post = () =>
      pedir("/api/v1/resoluciones", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ proyecto }),
      });
    expect((await post()).status).toBe(201);
    writeFileSync(join(proyecto, "opencode.jsonc"), JSON.stringify({ agent: { build: { temperature: 0.8 } } }));
    expect((await post()).status).toBe(201);

    const conValores = [
      "/api/v1/resoluciones/1/agentes/build?clave=temperature",
      "/api/v1/comparar?desde=1&hasta=2",
      "/api/v1/resoluciones/1/permiso?agente=build&sujeto=read&objetivo=.env",
      "/api/v1/resoluciones/1/reglas?agente=build",
    ];
    for (const ruta of conValores) {
      const res = await pedir(ruta);
      expect(res.status).toBe(200);
      expect(res.headers.get("cache-control")).toBe("no-store");
      const etag = res.headers.get("etag");
      if (etag) {
        const revalidada = await pedir(ruta, { headers: { "If-None-Match": etag } });
        expect(revalidada.headers.get("cache-control")).toBe("no-store");
      }
    }

    for (const ruta of ["/api/v1/resoluciones/1", "/api/v1/resoluciones/1/agentes"]) {
      const res = await pedir(ruta);
      expect(res.status).toBe(200);
      expect(res.headers.get("cache-control")).toBe("no-cache");
      const etag = res.headers.get("etag");
      expect(etag).toBeTruthy();
      const revalidada = await pedir(ruta, { headers: { "If-None-Match": etag! } });
      expect(revalidada.status).toBe(304);
      expect(revalidada.headers.get("cache-control")).toBe("no-cache");
      expect(revalidada.headers.get("etag")).toBe(etag);
    }

    const todas = [
      "/api/v1/estado", "/api/v1/esquemas", "/api/v1/openapi.json", "/api/v1/recientes",
      `/api/v1/recientes?${new URLSearchParams({ proyecto })}`,
      `/api/v1/entradas?${new URLSearchParams({ proyecto })}`,
      `/api/v1/hallazgos?${new URLSearchParams({ proyecto })}`,
      `/api/v1/credenciales?${new URLSearchParams({ proyecto })}`,
      "/api/v1/resoluciones/1", "/api/v1/resoluciones/1/agentes", ...conValores,
    ];
    for (const ruta of todas) {
      expect((await pedir(ruta)).headers.get("cache-control") ?? "").not.toContain("max-age=3600");
    }
  });
});

describe("H-9 (K-10) versión de la herramienta en el resumen de una Resolución", () => {
  test("informa identidad.version de la foto guardada, no la versión de la presentación", async () => {
    const { pedir, proyecto } = prepararApi("9.9.9");
    const alta = await pedir("/api/v1/resoluciones", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ proyecto }),
    });
    expect(alta.status).toBe(201);
    const resumen = (await (await pedir("/api/v1/resoluciones/1")).json()) as { versionHerramienta: string };
    expect(resumen.versionHerramienta).toBe(versionSoportada);
    expect((await (await pedir("/api/v1/estado")).json() as { versionHerramienta: string }).versionHerramienta).toBe("9.9.9");
  });
});
