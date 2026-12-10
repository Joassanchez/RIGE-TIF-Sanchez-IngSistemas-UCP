import { describe, expect, test } from "bun:test";
import { rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { RespuestaPermiso } from "../../paquetes/rige/aplicacion/respuestas/contrato-generado";
import { prepararConsultas } from "../utilidades/consultas-cli";
import { lanzar, lanzarServidor } from "../utilidades/subproceso";
import { analizarPorApi, solicitarJsonLocal, solicitarPaginaLocal as solicitarLocal, type RespuestaJsonLocal } from "./seguir-redireccion";
import { type SolicitudLocal } from "../utilidades/cliente-http-local";

async function conWeb(nombre: string, probar: (datos: {
  escenario: ReturnType<typeof prepararConsultas>;
  solicitar: (ruta: string, opciones?: Omit<SolicitudLocal, "host" | "puerto" | "ruta">) => ReturnType<typeof solicitarLocal>;
  pedirJson: <T = unknown>(ruta: string, cabeceras?: Record<string, string>) => Promise<RespuestaJsonLocal<T>>;
  id: string;
}) => Promise<void>, preparar?: (proyecto: string) => void, opciones: Parameters<typeof prepararConsultas>[1] = {}) {
  const escenario = prepararConsultas(nombre, opciones);
  let servidor: Awaited<ReturnType<typeof lanzarServidor>> | undefined;
  try {
    preparar?.(escenario.proyecto);
    expect(lanzar(escenario.raiz, ["esquema"], escenario.variables).codigo).toBe(0);
    servidor = await lanzarServidor(escenario.raiz, escenario.variables);
    const solicitar = (ruta: string, opciones = {}) => solicitarLocal({ host: "127.0.0.1", puerto: servidor!.puerto, ruta, ...opciones });
    const pedirJson = <T = unknown>(ruta: string, cabeceras?: Record<string, string>) =>
      solicitarJsonLocal<T>(servidor!.puerto, ruta, cabeceras);
    const guardada = await analizarPorApi(servidor.puerto, escenario.proyecto, "build");
    expect(guardada.estado).toBe(201);
    const id = String(guardada.datos.id!);
    await probar({ escenario, solicitar, pedirJson, id });
  } finally { await servidor?.detener(); escenario.borrar(); }
}

const consultas = [
  ["v2-decision", { agente: "build", sujeto: "read", objetivo: ".env" }],
  ["v2-subagente", { agente: "vacio", sujeto: "task", objetivo: "general", lanzadoPor: "build" }],
  ["v2-bash", { agente: "build", herramienta: "bash", objetivo: "ls && rm x" }],
  ["v2-ruta-bloqueo", { agente: "build", herramienta: "read", objetivo: "src/productos.js" }],
] as const;

describe("RF-02 CA-6 / RF-03 CA-4", () => {
  test("X-3 permiso y agentes guardados conservan el contexto despues de borrar .git", async () => {
    await conWeb("v2-worktree-valido", async ({ escenario, pedirJson, id }) => {
      const ruta = `/api/v1/resoluciones/${id}/permiso?agente=build&herramienta=read&objetivo=src/a.js`;
      const antes = await pedirJson(ruta);
      expect(antes.estado).toBe(200);
      expect(antes.datos).toMatchObject({ decision: "deny" });
      const agentes = await pedirJson(`/api/v1/resoluciones/${id}/agentes`);
      expect(agentes.estado).toBe(200);
      // Solo se elimina el repositorio de la copia temporal del escenario.
      rmSync(join(escenario.proyecto, ".git"), { recursive: true });
      const despues = await pedirJson(ruta);
      expect(despues.estado).toBe(200);
      expect(despues.datos).toEqual(antes.datos);
      expect((await pedirJson(`/api/v1/resoluciones/${id}/agentes`)).datos).toEqual(agentes.datos);
    }, undefined, { git: "proyecto" });
  });
  test.each(consultas)("paridad completa de permiso en %s", async (nombre, consulta) => {
    await conWeb(nombre, async ({ escenario, pedirJson, id }) => {
      const opciones = Object.entries(consulta).flatMap(([clave, valor]) => [`--${clave === "lanzadoPor" ? "lanzado-por" : clave}`, valor]);
      const cli = escenario.consultar("permiso", [...opciones, "--explicar"]);
      expect(cli.codigo).toBe(0);
      const ruta = `/api/v1/resoluciones/${id}/permiso?${new URLSearchParams({ ...consulta })}`;
      const pagina = await pedirJson<RespuestaPermiso>(ruta);
      expect(pagina.estado).toBe(200);
      const respuesta = JSON.parse(cli.salida) as RespuestaPermiso;
      expect(pagina.datos).toEqual(respuesta);
      if (respuesta.determinante !== null) expect(pagina.datos.determinante).toBe(respuesta.determinante);
      if (respuesta.nativaAnulada) expect(pagina.datos.nativaAnulada).toEqual(respuesta.nativaAnulada);
      // La consulta debe seguir usando el documento guardado, sin releer la configuracion.
      writeFileSync(join(escenario.proyecto, "opencode.jsonc"), '{"permission":"deny"}');
      expect((await pedirJson(ruta)).datos).toEqual(respuesta);
    });
  });
});

describe("RF-02 CA-7", () => {
  test("X-4 tabla y advertencia RF-09 presentan posiciones desde uno", async () => {
    await conWeb("v2-decision", async ({ pedirJson, id }) => {
      const pagina = await pedirJson<RespuestaPermiso>(`/api/v1/resoluciones/${id}/permiso?agente=plan&sujeto=edit&objetivo=src/a.js`);
      expect(pagina.estado).toBe(200);
      const respuesta = pagina.datos;
      expect(respuesta.cadena.length).toBeGreaterThan(0);
      expect(respuesta.cadena.every((r, indice) => indice === 0 || r.indice > respuesta.cadena[indice - 1]!.indice)).toBe(true);
      expect(respuesta.nativaAnulada).not.toBeNull();
      expect(respuesta.nativaAnulada!.regla).toBeGreaterThanOrEqual(0);
      expect(respuesta.nativaAnulada!.por).toBeGreaterThan(respuesta.nativaAnulada!.regla);
    }, proyecto => writeFileSync(join(proyecto, "opencode.jsonc"), '{"permission":{"edit":"allow"}}'));
  });
  test("presenta cada oracion de la explicacion y acceso desde la resolucion", async () => {
    await conWeb("v2-decision", async ({ escenario, solicitar, pedirJson, id }) => {
      const cli = escenario.consultar("permiso", ["--agente", "build", "--sujeto", "read", "--objetivo", ".env", "--explicar"]);
      expect(cli.codigo).toBe(0);
      const pagina = await pedirJson<RespuestaPermiso>(`/api/v1/resoluciones/${id}/permiso?agente=build&sujeto=read&objetivo=.env`);
      expect(pagina.estado).toBe(200);
      const respuesta = JSON.parse(cli.salida) as RespuestaPermiso;
      expect(respuesta.explicacion!.length).toBeGreaterThan(0);
      expect(pagina.datos.explicacion).toEqual(respuesta.explicacion);
      expect((await solicitar(`/analisis/${id}/agentes/build`)).estado).toBe(200);
      expect((await solicitar(`/analisis/${id}/permisos`)).estado).toBe(200);
    }, proyecto => writeFileSync(join(proyecto, "opencode.json"), '{"agent":{"build":{"temperature":0.2}}}'));
  });
});

describe("RF-16 CA-3", () => {
  test("listado completo identico a CLI, con origen, modo y oculto", async () => {
    await conWeb("v2-agentes", async ({ escenario, pedirJson, id }) => {
      const cli = escenario.consultar("agentes");
      expect(cli.codigo).toBe(0);
      const pagina = await pedirJson(`/api/v1/resoluciones/${id}/agentes`);
      expect(pagina.estado).toBe(200);
      expect(pagina.datos).toEqual(JSON.parse(cli.salida));
      writeFileSync(join(escenario.proyecto, "opencode.jsonc"), '{"agent":{"nuevo":{}}}');
      expect((await pedirJson(`/api/v1/resoluciones/${id}/agentes`)).datos).toEqual(JSON.parse(cli.salida));
    });
  });
});

describe("W-1 RNF-09", () => {
  test("protege ambas rutas antes de consultar, sin CORS y solo GET", async () => {
    await conWeb("v2-decision", async ({ solicitar, id }) => {
      for (const ruta of [`/api/v1/resoluciones/${id}/permiso?agente=build&sujeto=read&objetivo=.env`, `/api/v1/resoluciones/${id}/agentes`]) {
        expect((await solicitar(ruta)).estado).toBe(200);
        for (const opciones of [{ cabeceras: { Host: "ajeno.example" } },
          ...["cross-site", "same-site"].map(sitio => ({ cabeceras: { "Sec-Fetch-Site": sitio } }))]) {
          const rechazo = await solicitar(ruta, opciones);
          expect(rechazo.estado).toBe(403);
          expect(Object.keys(rechazo.cabeceras).filter(c => c.startsWith("access-control-"))).toEqual([]);
        }
        for (const metodo of ["POST", "PUT", "DELETE", "HEAD", "OPTIONS"]) expect((await solicitar(ruta, { metodo })).estado).toBe(405);
      }
      for (const ruta of ["/api/v1/resoluciones/abc/permiso?agente=build&sujeto=read&objetivo=.env", "/api/v1/resoluciones/0/agentes"]) {
        expect((await solicitar(ruta)).estado).toBe(400);
      }
      expect((await solicitar("/api/v1/resoluciones/999/agentes")).estado).toBe(404);
    });
  });
});

describe("W-2 RNF-09", () => {
  test("escapa patrones HTML y evita cerrar el script de datos", async () => {
    const patron = '</script><script>alert("x")</script>';
    await conWeb("v2-decision", async ({ pedirJson, id }) => {
      const pagina = await pedirJson<RespuestaPermiso>(
        `/api/v1/resoluciones/${id}/permiso?${new URLSearchParams({ agente: "build", sujeto: "read", objetivo: patron })}`,
      );
      expect(pagina.estado).toBe(200);
      expect(pagina.cabeceras["content-type"]).toContain("application/json");
      expect(pagina.cuerpo).not.toContain("<html");
      expect(pagina.datos.cadena.some(r => r.patron === patron)).toBe(true);
    }, proyecto => writeFileSync(join(proyecto, "opencode.jsonc"), JSON.stringify({ permission: { read: { [patron]: "allow" } } })));
  });
});
