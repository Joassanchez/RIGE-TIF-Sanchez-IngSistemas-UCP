import { describe, expect, test } from "bun:test";
import { errorAlmacenSinEsquema } from "../aplicacion/errores";
import type { ConsultarEstado } from "../aplicacion/historial";
import { versionRige, type RespuestaEstadoEsquema } from "../aplicacion/respuestas";
import { responderHtmlSpa, responderJson, responderRecurso, responderSinContenido } from "./respuesta";
import { crearGestorEventos } from "./eventos";
import { crearManejador, type CasosWeb } from "./servidor";

const cspEsperada =
  "default-src 'self'; script-src 'self'; style-src 'self'; connect-src 'self'; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'";

const casosMinimos = (consultarEstado: ConsultarEstado): CasosWeb => ({
  compararResoluciones: () => { throw new Error("No comparar en este doble"); },
  consultarProyectosRecientes: () => ({ exito: true, valor: { esquema: 2, proyectos: [] } }),
  consultarReglas: () => { throw new Error("No consultar reglas en este doble"); },
  consultarHallazgos: () => { throw new Error("No consultar hallazgos en este doble"); },
  consultarEstado,
  resolverProyecto: () => { throw new Error("No resolver"); },
  consultarPermiso: () => { throw new Error("No consultar permisos"); },
  consultarEntradas: () => { throw new Error("No consultar entradas en este doble"); },
  consultarAgentes: () => { throw new Error("No consultar agentes"); },
  consultarResolucion: () => { throw new Error("No consultar"); },
  consultarResumenResolucion: () => { throw new Error("No consultar resumen"); },
});

const manejarEstado = (puerto: number, consultarEstado: ConsultarEstado) =>
  crearManejador(puerto, casosMinimos(consultarEstado), {
    versionHerramienta: "1.18.25",
    gestorEventos: crearGestorEventos(0),
  });

describe("W-7", () => {
  test("incluye las cabeceras de defensa en JSON, HTML y recursos sin CORS", async () => {
    const cabeceras: readonly (Readonly<Record<string, string>> | undefined)[] = [
      undefined,
      { Allow: "GET", "X-Ejemplo": "valor" },
      {
        Allow: "GET",
        "X-Ejemplo": "valor",
        "Content-Type": "text/plain",
        "Content-Security-Policy": "default-src *",
        "X-Content-Type-Options": "invalido",
        "Cache-Control": "public",
        "Referrer-Policy": "unsafe-url",
        "Access-Control-Allow-Origin": "*",
      },
    ];
    for (const adicionales of cabeceras) {
      const rHtml = responderHtmlSpa(405, "<p>RIGE</p>", adicionales);
      expect(rHtml.status).toBe(405);
      expect(await rHtml.text()).toBe("<p>RIGE</p>");
      expect(rHtml.headers.get("content-type")).toBe("text/html; charset=utf-8");
      expect(rHtml.headers.get("content-security-policy")).toBe(cspEsperada);
      expect(rHtml.headers.get("x-content-type-options")).toBe("nosniff");
      expect(rHtml.headers.get("cache-control")).toBe("no-store");
      expect(rHtml.headers.get("referrer-policy")).toBe("no-referrer");
      expect(rHtml.headers.get("cross-origin-resource-policy")).toBe("same-origin");
      expect(rHtml.headers.get("cross-origin-opener-policy")).toBe("same-origin");
      expect([...rHtml.headers.keys()].filter((nombre) => nombre.startsWith("access-control-"))).toEqual([]);

      const rJson = responderJson(200, { ok: true }, adicionales);
      expect(rJson.headers.get("content-type")).toBe("application/json; charset=utf-8");
      expect(rJson.headers.get("content-security-policy")).toBe(cspEsperada);
      expect([...rJson.headers.keys()].filter((nombre) => nombre.startsWith("access-control-"))).toEqual([]);
    }
    const rRecurso = responderRecurso("text/css; charset=utf-8", ":root{}");
    expect(rRecurso.headers.get("cache-control")).toBe("public, max-age=300");
    expect(rRecurso.headers.get("x-content-type-options")).toBe("nosniff");

    const r304 = responderSinContenido(304, { ETag: '"abc"' }, "no-cache");
    expect(r304.status).toBe(304);
    expect(r304.headers.get("etag")).toBe('"abc"');
  });
});

describe("W-8", () => {
  test("protege todas las respuestas del manejador con CSP y nosniff", async () => {
    const puerto = 12345;
    const estado: RespuestaEstadoEsquema = {
      esquema: 2,
      versionRige,
      almacen: { ruta: "/temporal/rige.db", versionEsquema: 1 },
    };
    const manejar = manejarEstado(puerto, () => ({ exito: true, valor: estado }));
    const solicitud = (ruta = "/", opciones: { method?: string; headers?: Record<string, string> } = {}) =>
      new Request(`http://127.0.0.1${ruta}`, {
        ...opciones,
        headers: { Host: `127.0.0.1:${puerto}`, ...opciones.headers },
      });
    const respuestas = [
      [await manejar(solicitud()), 200],
      [await manejar(solicitud("/api/v1/estado")), 200],
      [await manejar(solicitud("/otra")), 404],
      [await manejar(solicitud("/api/v1/desconocida")), 404],
      [await manejar(solicitud("/", { headers: { Host: `ajeno.example:${puerto}` } })), 403],
      [await manejar(solicitud("/", { headers: { "Sec-Fetch-Site": "cross-site" } })), 403],
      [await manejar(solicitud("/", { method: "POST" })), 405],
      [await manejarEstado(puerto, () => ({ exito: false, error: errorAlmacenSinEsquema }))(solicitud("/api/v1/estado")), 503],
      [await manejarEstado(puerto, () => { throw new Error("Falla de infraestructura"); })(solicitud("/api/v1/estado")), 500],
    ] as const;
    for (const [respuesta, codigo] of respuestas) {
      expect(respuesta.status).toBe(codigo);
      expect(respuesta.headers.get("content-security-policy")).toBe(cspEsperada);
      expect(respuesta.headers.get("x-content-type-options")).toBe("nosniff");
      expect(respuesta.headers.get("cross-origin-resource-policy")).toBe("same-origin");
      expect(respuesta.headers.get("cross-origin-opener-policy")).toBe("same-origin");
    }
  });
});
