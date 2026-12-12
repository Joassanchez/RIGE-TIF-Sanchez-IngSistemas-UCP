import { expect, test } from "bun:test";
import { ejecutarCli } from "../ejecutar";
import { versionRige } from "../../aplicacion/respuestas";
import { crearManejador, type CasosWeb } from "../../web/servidor";
import { crearGestorEventos } from "../../web/eventos";

const casosMinimos: CasosWeb = {
  compararResoluciones: () => { throw new Error("No comparar"); },
  consultarProyectosRecientes: () => ({ exito: true, valor: { esquema: 2, proyectos: [] } }),
  consultarReglas: () => { throw new Error("No reglas"); },
  consultarEntradas: () => { throw new Error("No entradas"); },
  consultarHallazgos: () => { throw new Error("No hallazgos"); },
  consultarEstado: () => ({ exito: true, valor: { esquema: 2, versionRige, almacen: { ruta: "/p/rige.db", existe: true, versionEsquema: 2 } } }),
  resolverProyecto: () => { throw new Error("No resolver"); },
  consultarResolucion: () => ({ exito: false, error: { codigo: "agente-sin-declaraciones", mensaje: "Sin datos" } }),
  consultarPermiso: () => { throw new Error("No permiso"); },
  consultarAgentes: () => ({
    exito: true,
    valor: {
      esquema: 2,
      proyecto: "/p",
      entradas: [],
      resumenEntradas: "aaaa1111bbbb2222",
      declaraciones: [],
      reglas: {},
      agentes: [],
      eliminados: [],
      incompleta: false,
      motivos: [],
    },
  }),
  consultarResumenResolucion: () => ({
    exito: true,
    valor: {
      id: 1,
      versionHerramienta: "doble-1.2.3",
      sobre: null,
      agentes: {
        esquema: 2,
        proyecto: "/p",
        entradas: [],
        resumenEntradas: "aaaa1111bbbb2222",
        declaraciones: [],
        reglas: {},
        agentes: [],
        eliminados: [],
        incompleta: false,
        motivos: [],
      },
    },
  }),
};

test("T5-26 U-4 version inyectada en CLI y API web, detectada si viene en la respuesta", async () => {
  let salida = "";
  const codigo = ejecutarCli(["--version", "--json"], () => { throw new Error("No ensamblar"); }, {
    versionHerramienta: "9.8.7", escribirSalida: t => { salida += t; }, escribirError: () => { throw new Error("Sin error"); },
  });
  expect(codigo).toBe(0);
  expect(JSON.parse(salida).versionHerramienta).toBe("9.8.7");

  let salidaAyuda = "";
  const codigoAyuda = ejecutarCli(["--help"], () => { throw new Error("No ensamblar"); }, {
    versionHerramienta: "9.8.7", escribirSalida: t => { salidaAyuda += t; }, escribirError: () => { throw new Error("Sin error"); },
  });
  expect(codigoAyuda).toBe(0);
  expect(salidaAyuda).toContain("OpenCode 9.8.7");

  const manejar = crearManejador(12345, casosMinimos, {
    versionHerramienta: "9.8.7",
    gestorEventos: crearGestorEventos(0),
  });
  const resEstado = await manejar(new Request("http://127.0.0.1/api/v1/estado", { headers: { Host: "127.0.0.1:12345" } }));
  expect((await resEstado.json() as { versionHerramienta: string }).versionHerramienta).toBe("9.8.7");

  const resResumen = await manejar(new Request("http://127.0.0.1/api/v1/resoluciones/1", { headers: { Host: "127.0.0.1:12345" } }));
  expect((await resResumen.json() as { versionHerramienta: string }).versionHerramienta).toBe("doble-1.2.3");

  const manejarDetectada = crearManejador(12345, {
    ...casosMinimos,
    consultarResumenResolucion: () => ({
      exito: true,
      valor: {
        id: 1,
        versionHerramienta: "detectada",
        sobre: null,
        agentes: {
          esquema: 2,
          proyecto: "/p",
          entradas: [],
          resumenEntradas: "aaaa1111bbbb2222",
          declaraciones: [],
          reglas: {},
          agentes: [],
          eliminados: [],
          incompleta: false,
          motivos: [],
          versionHerramienta: "detectada",
        } as ReturnType<CasosWeb["consultarAgentes"]> extends { exito: true; valor: infer V } ? V : never,
      },
    }),
  }, { versionHerramienta: "9.8.7", gestorEventos: crearGestorEventos(0) });
  const resDetectada = await manejarDetectada(new Request("http://127.0.0.1/api/v1/resoluciones/1", { headers: { Host: "127.0.0.1:12345" } }));
  expect((await resDetectada.json() as { versionHerramienta: string }).versionHerramienta).toBe("detectada");

  for (const sub of ["cli", "web"]) {
    for await (const archivo of new Bun.Glob("**/*.ts").scan(`paquetes/rige/${sub}`)) {
      const norm = archivo.replaceAll("\\", "/");
      if (!norm.endsWith(".test.ts") && !(sub === "web" && norm === "activos-ui.ts")) {
        expect(await Bun.file(`paquetes/rige/${sub}/${norm}`).text()).not.toContain("1.18.25");
      }
    }
  }
});

test("T5-26 U-5 interfaces servidor no consultan el reloj del sistema directamente", async () => {
  for (const sub of ["cli", "web"]) {
    for await (const archivo of new Bun.Glob("**/*.ts").scan(`paquetes/rige/${sub}`)) {
      const norm = archivo.replaceAll("\\", "/");
      if (!norm.endsWith(".test.ts") && !(sub === "web" && norm === "activos-ui.ts")) {
        expect(await Bun.file(`paquetes/rige/${sub}/${norm}`).text()).not.toMatch(/new Date\(\s*\)/);
      }
    }
  }
});
