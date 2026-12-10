import { describe, expect, test } from "bun:test";
import { enlaceVscode, esArchivoLocal } from "./rutas";

describe("T5-18 R-8 rutas UNC", () => {
  test("rutas absolutas de Windows normalizadas y vías remotas se distinguen por su referencia estructurada", () => {
    for (const ruta of ["\\\\servidor\\carpeta\\a b.json", "//servidor/carpeta/a b.json"]) {
      expect(enlaceVscode(ruta, { linea: 2, columna: 3 }, "proyecto")).toBe(
        "vscode://file//servidor/carpeta/a%20b.json:2:3",
      );
    }
    expect(enlaceVscode("//servidor/carpeta/a b.json", { linea: 2, columna: 3 }, "remota-wellknown")).toBeNull();
    expect(esArchivoLocal("OPENCODE_CONFIG", "variable-config")).toBe(false);
    expect(esArchivoLocal("C:\\proyecto\\opencode.json", "proyecto")).toBe(true);
    expect(enlaceVscode("C:\\proyecto\\a 'b'.json", { linea: 1, columna: 2 }, "proyecto")).toBe(
      "vscode://file/C:/proyecto/a%20%27b%27.json:1:2",
    );
  });
});
