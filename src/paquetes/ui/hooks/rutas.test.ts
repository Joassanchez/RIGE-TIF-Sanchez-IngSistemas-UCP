import { describe, expect, test } from "bun:test";
import { analizarUrl, construirUrl, type RutaApp } from "./rutas";

describe("UI hooks/rutas", () => {
  test("analiza ruta raiz como modo inicio con valores por defecto", () => {
    const ruta = analizarUrl({ pathname: "/", search: "" });
    expect(ruta).toEqual({
      modo: "inicio",
      analisisId: 0,
      vista: "resumen",
      q: "",
      sujeto: "read",
      forma: "sujeto",
      objetivo: ".env",
      lanzadoPor: "",
    });
    expect(construirUrl(ruta)).toBe("/");
  });

  test("decodifica agente codificado en ruta /analisis/:id/agentes/:nombre y preserva query q", () => {
    const ruta = analizarUrl({ pathname: "/analisis/42/agentes/mi%20agente", search: "?q=temp" });
    expect(ruta.modo).toBe("workspace");
    expect(ruta.analisisId).toBe(42);
    expect(ruta.vista).toBe("agentes");
    expect(ruta.agente).toBe("mi agente");
    expect(ruta.q).toBe("temp");
    expect(construirUrl(ruta)).toBe("/analisis/42/agentes/mi%20agente?q=temp");
  });

  test("maneja encoding invalido sin lanzar y degrada vistas desconocidas a resumen", () => {
    const ruta = analizarUrl({ pathname: "/analisis/9/desconocida/%ZZ", search: "?agente=build" });
    expect(ruta.vista).toBe("resumen");
    expect(ruta.agente).toBe("build");
    expect(construirUrl(ruta)).toBe("/analisis/9?agente=build");
  });

  test("serializa y analiza modo herramienta en vista permisos", () => {
    const original: RutaApp = {
      modo: "workspace",
      analisisId: 7,
      vista: "permisos",
      agente: "plan",
      q: "",
      sujeto: "bash",
      forma: "herramienta",
      objetivo: "git status",
      lanzadoPor: "build",
    };
    const url = construirUrl(original);
    expect(url).toBe("/analisis/7/permisos?agente=plan&herramienta=bash&objetivo=git+status&lanzadoPor=build");
    const [pathname = "", search = ""] = url.split("?");
    expect(analizarUrl({ pathname, search: search ? `?${search}` : "" })).toEqual(original);
  });

  test("preserva objetivo vacio en vista permisos sin revertir a .env", () => {
    const original: RutaApp = {
      modo: "workspace",
      analisisId: 7,
      vista: "permisos",
      agente: "build",
      q: "",
      sujeto: "read",
      forma: "sujeto",
      objetivo: "",
      lanzadoPor: "",
    };
    const url = construirUrl(original);
    expect(url).toBe("/analisis/7/permisos?agente=build&sujeto=read&objetivo=");
    const [pathname = "", search = ""] = url.split("?");
    expect(analizarUrl({ pathname, search: search ? `?${search}` : "" })).toEqual(original);
  });
});
