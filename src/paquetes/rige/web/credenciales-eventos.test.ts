import { afterEach, describe, expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { esquemasHttp } from "@rige/contratos/http";
import { adaptadorOpenCode } from "../opencode/adaptador";
import { versionSoportada } from "../opencode/descriptor";
import { borrarTemporal } from "../../../pruebas/utilidades/borrar-temporal";
import { validarEsquema } from "../../../pruebas/utilidades/validar-esquema";
import { AlmacenSqlite } from "../infraestructura/sqlite/esquema";
import { crearPersistenciaSqlite } from "../infraestructura/sqlite/resoluciones";
import { EntornoLecturaSistema, existenciaSistema } from "../infraestructura/sistema/entorno-lectura";
import { ObservadorEntradasSistema } from "../infraestructura/sistema/observador-entradas";
import { versionRige } from "../aplicacion/respuestas";
import { ServicioRige } from "../aplicacion/servicio";
import { crearGestorEventos } from "./eventos";
import { crearManejador } from "./servidor";

const temporales: string[] = [];
afterEach(() => {
  for (const t of temporales.splice(0)) borrarTemporal(t);
});

function prepararWeb(debounceMs = 40) {
  const temporal = mkdtempSync(join(tmpdir(), "rige-credenciales-eventos-"));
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
      provider: {
        anthropic: {
          options: {
            apiKey: "sk-ant-api03-TokenPruebaNoRealABCDEF1234567890",
          },
        },
      },
      agent: {
        build: {
          temperature: 0.2,
          options: {
            envRef: "{env:RIGE_TEST_VAR}",
          },
        },
      },
    }),
    "utf8",
  );

  const entorno = new EntornoLecturaSistema({
    entorno: { HOME: hogar, USERPROFILE: hogar, LOCALAPPDATA: almacenDir, RIGE_TEST_VAR: "MARCA-NO-FILTRAR-999" },
    plataforma: process.platform,
  });
  let paso = 0;
  const reloj = { ahora: () => new Date(Date.UTC(2026, 10, 12, 10, paso++, 0)).toISOString() };
  const observador = new ObservadorEntradasSistema({ reloj, debounceMs, plataforma: process.platform });
  new AlmacenSqlite(almacenDir, existenciaSistema).preparar();

  const servicio = new ServicioRige({
    adaptador: adaptadorOpenCode,
    entorno,
    configuracion: { leer: () => ({ exito: true, valor: { puerto: 4747, directorioAlmacen: almacenDir } }) },
    existencia: existenciaSistema,
    reloj,
    observador,
    crearPersistencia: (dir, lectura, lim) => crearPersistenciaSqlite(dir, lectura, versionRige, lim),
  });

  const web = servicio.casosWeb();
  if (!web.exito) throw new Error(web.error.mensaje);
  const gestorEventos = crearGestorEventos(0);
  const puerto = web.valor.puerto;
  const manejar = crearManejador(puerto, web.valor.casos, {
    versionHerramienta: versionSoportada,
    gestorEventos,
  });

  const pedir = (ruta: string, init: RequestInit = {}) =>
    manejar(
      new Request(`http://127.0.0.1:${puerto}${ruta}`, {
        ...init,
        headers: { Host: `127.0.0.1:${puerto}`, ...(init.headers as Record<string, string> | undefined) },
      }),
    );

  return { proyecto, temporal, puerto, manejar, pedir, gestorEventos };
}

describe("RNF-04 CA-1 (Bloque C Fase 2 · credenciales)", () => {
  test("GET /api/v1/credenciales detecta literales redactados, respeta RNF-04 y openapi lo documenta", async () => {
    const { proyecto, pedir } = prepararWeb();

    const spec = await (await pedir("/api/v1/openapi.json")).json() as { paths: Record<string, unknown> };
    expect(spec.paths["/api/v1/credenciales"]).toBeDefined();
    expect(spec.paths["/api/v1/eventos"]).toBeDefined();

    const res = await pedir(`/api/v1/credenciales?proyecto=${encodeURIComponent(proyecto)}`);
    expect(res.status).toBe(200);
    const cuerpo = await res.json() as {
      esquema: number;
      credenciales: { patron: string; vistaPrevia: string; clave: string }[];
    };
    expect(cuerpo.esquema).toBe(2);
    expect(cuerpo.credenciales).toHaveLength(1);
    expect(cuerpo.credenciales[0]!.patron).toBe("anthropic-api-key");
    expect(cuerpo.credenciales[0]!.vistaPrevia).toBe("sk-a••••7890");
    expect(JSON.stringify(cuerpo)).not.toContain("TokenPruebaNoRealABCDEF");
    expect(JSON.stringify(cuerpo)).not.toContain("MARCA-NO-FILTRAR-999");

    const ausente = await pedir(`/api/v1/credenciales?proyecto=${encodeURIComponent(join(proyecto, "no-existe"))}`);
    expect(ausente.status).toBe(404);
  });
});

describe("RNF-09 CA-1 y CA-3 (Bloque C Fase 2 · SSE de cambios)", () => {
  test("GET /api/v1/eventos aplica bordes de seguridad y emite conectado y cambio al modificar opencode.json", async () => {
    const { proyecto, puerto, manejar, pedir, gestorEventos } = prepararWeb(40);

    try {
      const ajeno = await manejar(
        new Request(`http://127.0.0.1/api/v1/eventos?proyecto=${encodeURIComponent(proyecto)}`, {
          headers: { Host: `ajeno.local:${puerto}` },
        }),
      );
      expect(ajeno.status).toBe(403);

      const sinProyecto = await pedir("/api/v1/eventos");
      expect(sinProyecto.status).toBe(400);

      const controller = new AbortController();
      const sse = await pedir(`/api/v1/eventos?proyecto=${encodeURIComponent(proyecto)}`, {
        signal: controller.signal,
      });
      expect(sse.status).toBe(200);
      expect(sse.headers.get("content-type")).toBe("text/event-stream; charset=utf-8");
      expect(sse.headers.get("x-content-type-options")).toBe("nosniff");
      expect(sse.headers.get("cross-origin-resource-policy")).toBe("same-origin");
      expect([...sse.headers.keys()].filter((k) => k.startsWith("access-control-"))).toEqual([]);

      const reader = sse.body!.getReader();
      const decoder = new TextDecoder();

      const primero = await reader.read();
      expect(primero.done).toBe(false);
      const textoInicial = decoder.decode(primero.value);
      expect(textoInicial).toContain("event: conectado");

      // Dar un margen corto para que el FSWatcher quede armado y modificar en disco.
      await new Promise((r) => setTimeout(r, 60));
      writeFileSync(
        join(proyecto, "opencode.json"),
        JSON.stringify({ agent: { build: { temperature: 0.4 } } }),
        "utf8",
      );

      let acumulado = "";
      const limite = Date.now() + 3000;
      while (Date.now() < limite && !acumulado.includes("event: cambio")) {
        const lectura = await Promise.race([
          reader.read(),
          new Promise<{ done: true; value: undefined }>((r) =>
            setTimeout(() => r({ done: true, value: undefined }), 500),
          ),
        ]);
        if (lectura.done || !lectura.value) break;
        acumulado += decoder.decode(lectura.value);
      }

      expect(acumulado).toContain("event: cambio");
      expect(acumulado).toContain('"archivo":"opencode.json"');
      const lineaCambio = acumulado
        .split(/\r?\n\r?\n/)
        .find((bloque) => bloque.includes("event: cambio"))
        ?.split(/\r?\n/)
        .find((linea) => linea.startsWith("data: "));
      expect(lineaCambio).toBeDefined();
      const eventoCambio = JSON.parse(lineaCambio!.slice("data: ".length)) as Record<string, unknown>;
      expect(validarEsquema(esquemasHttp.EventoCambioDisco, eventoCambio)).toEqual([]);
      expect(eventoCambio).not.toHaveProperty("esquema");

      controller.abort();
      gestorEventos.cerrarTodos();
      const fin = await reader.read();
      expect(fin.done).toBe(true);
    } finally {
      gestorEventos.cerrarTodos();
    }
  });
});
