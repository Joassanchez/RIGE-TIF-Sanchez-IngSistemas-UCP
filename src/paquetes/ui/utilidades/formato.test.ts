import { describe, expect, test } from "bun:test";
import {
  comandoCliPermiso,
  etiquetaEfecto,
  etiquetaEstadoVia,
  etiquetaHallazgo,
  etiquetaModo,
  etiquetaVia,
  textoCortoUbicacion,
  vscodeHref,
} from "./formato";

describe("UI utilidades/formato", () => {
  test("construye enlaces vscode:// válidos en Windows y POSIX y rechaza rutas relativas", () => {
    expect(vscodeHref("C:\\proj\\opencode.json", "C:\\proj\\opencode.json:12:4")).toBe(
      "vscode://file/C%3A/proj/opencode.json:12:4",
    );
    expect(vscodeHref("/home/u/repo/opencode.json", undefined, { linea: 5, columna: 2 })).toBe(
      "vscode://file/home/u/repo/opencode.json:5:2",
    );
    expect(vscodeHref("relativa/opencode.json")).toBeNull();
    expect(vscodeHref(null)).toBeNull();
  });

  test("acorta rutas relativas al proyecto y formatea etiquetas de UI", () => {
    expect(textoCortoUbicacion("/a/b/c/opencode.json", "/a/b/c", "/a/b/c/opencode.json:3:1")).toBe(
      "./opencode.json:3:1",
    );
    expect(textoCortoUbicacion("/otro/ruta/dir/global.json", "/a/b/c")).toBe("…/dir/global.json");
    expect(etiquetaEfecto("allow")).toBe("Permitido");
    expect(etiquetaEfecto("deny")).toBe("Denegado");
    expect(etiquetaVia(null, "implicito")).toBe("Fábrica");
    expect(etiquetaModo("subagent")).toBe("Subagente");
    expect(etiquetaEstadoVia("no_observada")).toBe("no observada");
    expect(etiquetaHallazgo("regla-sin-efecto")).toBe("Regla sin efecto");
  });

  test("genera comando CLI reproducible con escape seguro", () => {
    const cmd = comandoCliPermiso({
      proyecto: "/tmp/mi proyecto",
      agente: "build",
      forma: "herramienta",
      nombre: "bash",
      objetivo: "echo 'hola'",
      lanzadoPor: "plan",
    });
    expect(cmd).toContain("--herramienta 'bash'");
    expect(cmd).toContain("--lanzado-por 'plan'");
    expect(cmd).toContain("'echo '\\''hola'\\'''");
  });
});

describe("U-4 utilidades/formato textoUbicacion", () => {
  test("alterna entre la ubicación corta y la ruta absoluta con línea y columna", async () => {
    const { textoUbicacion } = await import("./formato");
    expect(textoUbicacion("/p/opencode.json", "/p", "/p/opencode.json:3:7", false)).toBe("./opencode.json:3:7");
    expect(textoUbicacion("/p/opencode.json", "/p", "/p/opencode.json:3:7", true)).toBe("/p/opencode.json:3:7");
    expect(textoUbicacion("/p/opencode.json", "/p", undefined, true)).toBe("/p/opencode.json");
    expect(textoUbicacion(null, "/p", undefined, true)).toBe("—");
  });
});
