import { describe, expect, test } from "bun:test";
import { analizarUrl, construirUrl, vistasValidas, type RutaApp } from "../../ui/hooks/rutas";
import { documentoSpa, esRutaSpa } from "./spa";

describe("H-7 (W-23) noscript", () => {
  test("declara «solo lectura sobre la configuración»", () => {
    const html = documentoSpa("1.2.3");
    const noscript = /<noscript>([\s\S]*)<\/noscript>/.exec(html)?.[1] ?? "";
    expect(noscript).toContain("solo lectura sobre la configuración");
  });
});

describe("H-10 (K-11) toda URL que construye la UI es una ruta SPA del servidor", () => {
  test("vistas y agentes con /, %, espacios y otros caracteres", () => {
    const base: RutaApp = {
      modo: "workspace", analisisId: 7, vista: "resumen", q: "", sujeto: "read",
      forma: "sujeto", objetivo: ".env", lanzadoPor: "",
    };
    const agentes = [undefined, "build", "a/b", "100%", "con espacios", "a%2Fb", "ñandú & <x>", "?#", "a.b", ".", "..", "%2E", "%2E%2E"];
    const rutas: RutaApp[] = [{ ...base, modo: "inicio", analisisId: 0 }];
    for (const vista of vistasValidas) {
      for (const agente of agentes) {
        rutas.push({ ...base, vista, ...(agente === undefined ? {} : { agente }), q: "texto", lanzadoPor: "plan" });
        rutas.push({ ...base, vista, forma: "herramienta", ...(agente === undefined ? {} : { agente }) });
      }
    }
    for (const ruta of rutas) {
      const url = construirUrl(ruta);
      const { pathname } = new URL(url, "http://127.0.0.1:4747");
      expect({ url, spa: esRutaSpa(pathname) }).toEqual({ url, spa: true });
    }
  });

  test("F-7 un agente llamado . o .. sigue siendo ruta SPA y vuelve con su nombre", () => {
    // El analizador de URL del navegador elimina los segmentos ., .., %2E y %2E%2E: el nombre no puede viajar como segmento.
    const base: RutaApp = {
      modo: "workspace", analisisId: 7, vista: "agentes", q: "", sujeto: "read",
      forma: "sujeto", objetivo: ".env", lanzadoPor: "",
    };
    for (const agente of [".", "..", "%2E", "%2E%2E", "a.b", "build", "a/b"]) {
      const url = construirUrl({ ...base, agente });
      const ubicacion = new URL(url, "http://127.0.0.1:4747");
      expect({ url, spa: esRutaSpa(ubicacion.pathname) }).toEqual({ url, spa: true });
      const vuelta = analizarUrl(ubicacion);
      expect({ url, vista: vuelta.vista, agente: vuelta.agente }).toEqual({ url, vista: "agentes", agente });
    }
  });
});
