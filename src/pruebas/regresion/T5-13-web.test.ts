import { describe, expect, test } from "bun:test";
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { prepararConsultas } from "../utilidades/consultas-cli";
import { lanzarServidor } from "../utilidades/subproceso";
import { solicitarLocal, type SolicitudLocal } from "../utilidades/cliente-http-local";
import { analizarPorApi, solicitarJsonLocal } from "../aceptacion/seguir-redireccion";
import type { RespuestaReglas } from "../../paquetes/rige/aplicacion/respuestas/contrato-generado";
import { entornoDeReferencia, type ReferenciaEntorno } from "../utilidades/entorno-referencia";

async function conWeb(nombre: string, probar: (e: ReturnType<typeof prepararConsultas>,
  pedir: (ruta: string, opciones?: Omit<SolicitudLocal, "host" | "puerto" | "ruta">) => ReturnType<typeof solicitarLocal>,
  pedirJson: <T = unknown>(ruta: string, cabeceras?: Record<string, string>) => ReturnType<typeof solicitarJsonLocal<T>>,
  id: string) => Promise<void>, contenido?: object,
  variables: Record<string, string> = {}) {
  const e = prepararConsultas(nombre);
  const ref = JSON.parse(readFileSync(new URL(`../escenarios/${nombre}/REFERENCIA.json`, import.meta.url), "utf8")) as ReferenciaEntorno;
  Object.assign(e.variables, entornoDeReferencia(ref, e));
  Object.assign(e.variables, variables);
  if (contenido) e.variables.OPENCODE_CONFIG_CONTENT = JSON.stringify(contenido);
  let servidor: Awaited<ReturnType<typeof lanzarServidor>> | undefined;
  try {
    servidor = await lanzarServidor(e.raiz, e.variables);
    const pedir = (ruta: string, opciones = {}) => solicitarLocal({ host: "127.0.0.1", puerto: servidor!.puerto, ruta, ...opciones });
    const pedirJson = <T = unknown>(ruta: string, cabeceras?: Record<string, string>) =>
      solicitarJsonLocal<T>(servidor!.puerto, ruta, cabeceras);
    const alta = await analizarPorApi(servidor.puerto, e.proyecto, "build");
    expect(alta.estado).toBe(201);
    const id = String(alta.datos.id!);
    await probar(e, pedir, pedirJson, id);
  } finally { await servidor?.detener(); e.borrar(); }
}

describe("T5-13 R-4", () => {
  test("sustitucion protegida excluida: sin contenido en cadena, diagnostico, depuracion o SQLite", async () => {
    const marca = "MARCA-T513-PROTEGIDA-67D1";
    await conWeb("v2-decision", async (e, _pedir, pedirJson, id) => {
      for (const agente of ["build", "sustituido"]) {
        const cli = e.consultar("reglas", ["--agente", agente, "--depurar", "--tiempos"]);
        expect(cli.codigo).toBe(agente === "build" ? 0 : 1);
        expect(cli.salida + cli.error).not.toContain(marca);
        const web = await pedirJson<RespuestaReglas>(`/api/v1/resoluciones/${id}/reglas?${new URLSearchParams({ agente })}`);
        expect(web.estado).toBe(agente === "build" ? 200 : 422);
        expect(web.cuerpo).not.toContain(marca);
        if (agente === "build") {
          const r = web.datos;
          expect(r.cadena.some(r => r.sujeto === marca)).toBe(false);
          expect(r.matriz.filas.find(f => f.agente === "sustituido")!.error?.codigo).toBe("cadena-incompleta");
        }
      }
      for (const ruta of new Bun.Glob("**/*").scanSync({ cwd: e.variables.RIGE_ALMACEN!, onlyFiles: true }))
        expect(readFileSync(join(e.variables.RIGE_ALMACEN!, ruta)).includes(Buffer.from(marca))).toBe(false);
    }, { agent: { sustituido: { permission: { "{env:RIGE_PRUEBA_SUJETO}": "deny" } } } }, { RIGE_PRUEBA_SUJETO: marca });
  });
  for (const [escenario, agente, lanzadoPor] of [["v2-decision", "build", undefined], ["v2-subagente", "vacio", "build"]] as const) {
    test(`paridad completa CLI/web, tablas, foto inmutable y contexto: ${escenario}`, async () => {
      await conWeb(escenario, async (e, pedir, pedirJson, id) => {
        const opciones = ["--agente", agente, ...(lanzadoPor ? ["--lanzado-por", lanzadoPor] : [])];
        const cli = e.consultar("reglas", opciones);
        expect(cli.codigo).toBe(0);
        const consulta = new URLSearchParams({ agente, ...(lanzadoPor ? { lanzadoPor } : {}) });
        const ruta = `/api/v1/resoluciones/${id}/reglas?${consulta}`;
        const pagina = await pedirJson<RespuestaReglas>(ruta);
        expect(pagina.estado).toBe(200);
        const r = pagina.datos;
        expect(r).toEqual(JSON.parse(cli.salida));
        if (escenario === "v2-decision") {
          expect(r.cadena.some(r => r.origen.tipo === "declarado")).toBe(true);
        } else {
          expect(r.cadena.some(r => r.origen.tipo === "nativo" && r.origen.regla === "denegacion-subagente")).toBe(true);
        }
        expect(r.matriz.filas.length).toBeGreaterThan(0);
        expect((await pedir(`/analisis/${id}/reglas`)).estado).toBe(200);
        expect((await pedir(`/analisis/${id}/permisos`)).estado).toBe(200);

        const archivo = join(e.variables.RIGE_ALMACEN!, "rige.db");
        const antes = readFileSync(archivo);
        writeFileSync(join(e.proyecto, "opencode.json"), '{"permission":"deny"}');
        rmSync(join(e.raiz, ".git"), { recursive: true });
        expect((await pedirJson<RespuestaReglas>(ruta)).datos).toEqual(r);
        expect(readFileSync(archivo)).toEqual(antes);
      });
    });
  }
  test("ruta protegida: origen y metodo antes de consultar, sin CORS ni datos privados", async () => {
    await conWeb("v2-decision", async (e, pedir, _pedirJson, id) => {
      const ruta = `/api/v1/resoluciones/${id}/reglas?agente=build`;
      const rechazos = [
        { cabeceras: { Host: "ajeno.example" } }, { cabeceras: { Host: "" } },
        ...["cross-site", "same-site", "desconocido"].map(s => ({ cabeceras: { "Sec-Fetch-Site": s } })),
      ];
      for (const opciones of rechazos) {
        const r = await pedir(ruta, opciones);
        expect(r.estado).toBe(403);
        expect(r.cuerpo).not.toContain(e.proyecto);
        expect(r.cuerpo).not.toContain("rige.db");
        expect(r.cabeceras["access-control-allow-origin"]).toBeUndefined();
      }
      for (const metodo of ["POST", "PUT", "DELETE", "HEAD", "OPTIONS"]) {
        const r = await pedir(ruta, { metodo });
        expect(r.estado).toBe(405);
        expect(r.cabeceras.allow).toBe("GET");
        expect(r.cabeceras["access-control-allow-origin"]).toBeUndefined();
      }
      const valida = await pedir(ruta);
      expect(valida.cabeceras["access-control-allow-origin"]).toBeUndefined();
    });
  });
  test("escapa datos hostiles y enlaces; JSON unico sin scripts ejecutables ni recursos externos", async () => {
    const agente = 'a & "#</script>', lanzadoPor = 'l & "#</script>', sujeto = 's & "#</script>', patron = 'p & "#</script>';
    await conWeb("v2-decision", async (e, _pedir, pedirJson, id) => {
      const cli = e.consultar("reglas", ["--agente", agente, "--lanzado-por", lanzadoPor]);
      expect(cli.codigo).toBe(0);
      const r = await pedirJson<RespuestaReglas>(`/api/v1/resoluciones/${id}/reglas?${new URLSearchParams({ agente, lanzadoPor })}`);
      expect(r.estado).toBe(200);
      expect(r.cabeceras["content-type"]).toContain("application/json");
      expect(r.datos).toEqual(JSON.parse(cli.salida));
      expect(r.cuerpo).not.toContain("<html");
      expect(r.cuerpo).not.toMatch(/style=|\son\w+=|(?:src|href)="https?:/i);
      expect(r.datos.agente).toBe(agente);
      expect(r.datos.cadena.some(reg => reg.sujeto === sujeto && reg.patron === patron)).toBe(true);
    }, { agent: { [agente]: { permission: { [sujeto]: { "*": "ask", [patron]: "deny" } } }, [lanzadoPor]: {} } });
  });
});
