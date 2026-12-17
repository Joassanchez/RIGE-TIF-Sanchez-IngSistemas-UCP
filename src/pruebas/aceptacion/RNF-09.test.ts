import { borrarTemporal } from "../utilidades/borrar-temporal";
import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { lanzar, lanzarServidor } from "../utilidades/subproceso";
import { analizarPorApi, solicitarJsonLocal } from "../utilidades/api-local";
import { solicitarLocal, type SolicitudLocal } from "../utilidades/cliente-http-local";
import { versionRige } from "../../paquetes/rige/aplicacion/respuestas";

function prepararServidor(carpeta = "almacen") {
  let temporal: string;
  let servidor: Awaited<ReturnType<typeof lanzarServidor>> | undefined;
  let almacen: string;
  beforeAll(async () => {
    temporal = mkdtempSync(join(tmpdir(), "rige-rnf09-"));
    almacen = join(temporal, carpeta).replaceAll("\\", "/");
    try {
      const preparada = lanzar(temporal, ["esquema"], { RIGE_ALMACEN: almacen });
      expect(preparada.codigo).toBe(0);
      expect(preparada.error).toBe("");
      servidor = await lanzarServidor(temporal, { RIGE_ALMACEN: almacen });
    } catch (falla) {
      borrarTemporal(temporal);
      throw falla;
    }
  });
  afterAll(async () => {
    try { await servidor?.detener(); }
    finally { borrarTemporal(temporal); }
  });
  return () => {
    if (!servidor) throw new Error("Servidor no preparado.");
    return { puerto: servidor.puerto, almacen };
  };
}

function solicitar(puerto: number, opciones: Omit<SolicitudLocal, "host" | "puerto">) {
  return solicitarLocal({ host: "127.0.0.1", puerto, ...opciones });
}

describe("RNF-09 CA-1", () => {
  const estado = prepararServidor();
  test("rechaza nombres y puertos ajenos sin devolver el estado y admite localhost", async () => {
    const { puerto, almacen } = estado();
    for (const Host of [`ajeno.example:${puerto}`, `127.0.0.1:${puerto === 65535 ? puerto - 1 : puerto + 1}`]) {
      const respuesta = await solicitar(puerto, { ruta: "/", cabeceras: { Host } });
      expect(respuesta.estado).toBe(403);
      expect(respuesta.cuerpo).toContain("Solicitud rechazada.");
      expect(respuesta.cuerpo).not.toContain(`RIGE ${versionRige}`);
      expect(respuesta.cuerpo).not.toContain(almacen);
    }
    expect((await solicitar(puerto, { ruta: "/", cabeceras: { Host: `localhost:${puerto}` } })).estado).toBe(200);
  });
});

describe("RNF-09 CA-2", () => {
  const estado = prepararServidor();
  test("rechaza con 405 los métodos distintos de GET y acota POST a /api/v1/resoluciones", async () => {
    const { puerto } = estado();
    for (const metodo of ["POST", "PUT", "DELETE", "HEAD", "OPTIONS"]) {
      const respuesta = await solicitar(puerto, { ruta: "/", metodo });
      expect(respuesta.estado).toBe(405);
      expect(respuesta.cabeceras.allow).toBe("GET");
    }
    expect((await solicitar(puerto, { ruta: "/api/v1/estado", metodo: "POST" })).estado).toBe(405);
    const putResoluciones = await solicitar(puerto, { ruta: "/api/v1/resoluciones", metodo: "PUT" });
    expect(putResoluciones.estado).toBe(405);
    expect(putResoluciones.cabeceras.allow).toBe("POST");
    const getResoluciones = await solicitar(puerto, { ruta: "/api/v1/resoluciones", metodo: "GET" });
    expect(getResoluciones.estado).toBe(405);
    expect(getResoluciones.cabeceras.allow).toBe("POST");
    expect((await solicitar(puerto, {
      ruta: "/api/v1/resoluciones",
      metodo: "POST",
      cabeceras: { origin: "https://ajeno.example", "content-type": "application/json" },
      cuerpo: JSON.stringify({ proyecto: "." }),
    })).estado).toBe(403);
    expect((await solicitar(puerto, {
      ruta: "/api/v1/resoluciones",
      metodo: "POST",
      cabeceras: { origin: `http://127.0.0.1:${puerto}`, "content-type": "text/plain" },
      cuerpo: JSON.stringify({ proyecto: "." }),
    })).estado).toBe(400);
    expect((await solicitar(puerto, { ruta: "/" })).estado).toBe(200);
  });
});

describe("RNF-09 CA-2 (H-4, W-19) método antes que origen", () => {
  const estado = prepararServidor();
  test("un método distinto de GET fuera de POST /api/v1/resoluciones responde 405 con Allow aunque traiga Origin ajeno", async () => {
    const { puerto } = estado();
    const ajeno = { origin: "https://ajeno.example", "content-type": "application/json" };
    for (const [ruta, metodo, permitido] of [
      ["/", "POST", "GET"],
      ["/api/v1/estado", "POST", "GET"],
      ["/api/v1/estado", "PUT", "GET"],
      ["/api/v1/resoluciones/1", "POST", "GET"],
      ["/api/v1/resoluciones", "PUT", "POST"],
      ["/api/v1/resoluciones", "DELETE", "POST"],
    ] as const) {
      const respuesta = await solicitar(puerto, { ruta, metodo, cabeceras: ajeno, cuerpo: "{}" });
      expect(respuesta.estado).toBe(405);
      expect(respuesta.cabeceras.allow).toBe(permitido);
    }
    expect((await solicitar(puerto, {
      ruta: "/api/v1/resoluciones", metodo: "POST", cabeceras: ajeno, cuerpo: "{}",
    })).estado).toBe(403);
  });
});

describe("RNF-09 CA-3", () => {
  const estado = prepararServidor();
  test("ninguna respuesta de inicio, rechazos o ruta inexistente habilita CORS", async () => {
    const { puerto } = estado();
    const solicitudes: Omit<SolicitudLocal, "host" | "puerto">[] = [
      { ruta: "/" }, { ruta: "/", cabeceras: { Host: `localhost:${puerto}` } },
      { ruta: "/", cabeceras: { Host: `ajeno.example:${puerto}` } },
      { ruta: "/", cabeceras: { Host: `127.0.0.1:${puerto === 65535 ? puerto - 1 : puerto + 1}` } },
      ...["POST", "PUT", "DELETE", "HEAD", "OPTIONS"].map((metodo) => ({ ruta: "/", metodo })),
      { ruta: "/otra" }, { ruta: "/", cabeceras: { "Sec-Fetch-Site": "cross-site" } },
    ];
    for (const solicitud of solicitudes) {
      const respuesta = await solicitar(puerto, solicitud);
      expect(Object.keys(respuesta.cabeceras).filter((nombre) => nombre.toLowerCase().startsWith("access-control-"))).toEqual([]);
    }
  });
});

describe("C7-1", () => {
  const estado = prepararServidor();
  test("rechaza cross-site y same-site en todas las rutas y admite los sitios locales", async () => {
    const { puerto } = estado();
    for (const ruta of ["/", "/otra", "/api/v1/estado"]) {
      for (const sitio of ["cross-site", "same-site"]) {
        expect((await solicitar(puerto, { ruta, cabeceras: { "Sec-Fetch-Site": sitio } })).estado).toBe(403);
      }
    }
    for (const sitio of ["same-origin", "none"]) {
      expect((await solicitar(puerto, { ruta: "/", cabeceras: { "Sec-Fetch-Site": sitio } })).estado).toBe(200);
    }
  });
});

describe("C2-1", () => {
  const estado = prepararServidor("a&b'c");
  test("no expone el almacen y escapa la ruta consultada con ampersand y comilla", async () => {
    const { puerto, almacen } = estado();
    const respuesta = await solicitar(puerto, { ruta: "/" });
    expect(respuesta.estado).toBe(200);
    expect(respuesta.cuerpo).not.toContain("a&amp;b&#39;c");
    expect(respuesta.cuerpo).not.toContain("a&b'c");

    const errorApi = await analizarPorApi(puerto, `${almacen}/proyecto-inexistente`);
    expect(errorApi.estado).toBe(404);
    expect(errorApi.cabeceras["content-type"]).toContain("application/json");
    expect(errorApi.datos.error?.codigo).toBe("proyecto-inexistente");
    expect(errorApi.cuerpo).not.toContain("<script");

    const pagina404 = await solicitar(puerto, { ruta: "/a&b'c<script>" });
    expect(pagina404.estado).toBe(404);
    expect(pagina404.cuerpo).not.toContain("<script>");
    expect(pagina404.cuerpo).not.toContain("a&b'c");
  });
});
