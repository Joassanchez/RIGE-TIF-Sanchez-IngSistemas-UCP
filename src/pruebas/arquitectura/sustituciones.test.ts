import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import type { ValorSustituido } from "../../paquetes/rige/dominio/contrato/adaptador";
import { analizarFuente, extraerImports } from "../utilidades/analisis-arquitectura";

// Tambien lo comprueba tsc: no hay ningun campo de contenido ni de resumen.
type Claves = "tipo" | "origen" | "definido" | "posicion";
const clavesExactas: [Exclude<keyof ValorSustituido, Claves>, Exclude<Claves, keyof ValorSustituido>] extends [never, never] ? true : never = true;
describe("T3-04-c1 R-1", () => {
  test("el motor privado solo admite lector y oraculo, con sonda en memoria", () => {
    for (const destino of ["./sustituciones", "./sustituciones.js", "./sustituciones.ts", "../opencode/sustituciones"]) {
      for (const fuente of [`import { expandir } from "${destino}";`, `export * from "${destino}";`, `import("${destino}");`]) {
        expect(analizarFuente("paquetes/rige/opencode/sonda.ts", fuente).some(h => h.motivo.includes("motor privado"))).toBe(true);
        for (const archivo of ["lector.ts", "sustituciones-oraculo.ts", "sonda.test.ts"])
          expect(analizarFuente(`paquetes/rige/opencode/${archivo}`, fuente)).toEqual([]);
      }
    }
    const raiz = resolve(import.meta.dir, "../..");
    for (const ruta of new Bun.Glob("paquetes/**/*.ts").scanSync({ cwd: raiz })) {
      expect(analizarFuente(ruta, readFileSync(join(raiz, ruta), "utf8"))
        .filter(h => h.motivo.includes("motor privado"))).toEqual([]);
    }
  });
});
describe("T3-04-c1 R-7", () => {
  test("README explicita wellknown, datos de prueba del resumen y consumidores del oraculo", () => {
    const texto = readFileSync(resolve(import.meta.dir, "../../README.md"), "utf8");
    expect(texto).toContain("definido: false");
    expect(texto).toContain("solo sobre datos de prueba con marcadores");
    expect(texto).toContain("solo lo importan pruebas y `herramientas/`");
    expect(texto).toContain("`null` o `[]`");
  });
});
describe("T3-04 R-9", () => {
  test("solo pruebas y herramientas pueden importar el oraculo, tambien con aliases y reexports", () => {
    expect(clavesExactas).toBe(true);
    for (const destino of ["./sustituciones-oraculo", "./sustituciones-oraculo.ts", "./sustituciones-oraculo.js", "../opencode/sustituciones-oraculo"]) {
      for (const fuente of [`import { resumenesExpandidos } from "${destino}";`, `export * from "${destino}";`, `import("${destino}");`]) {
        expect(analizarFuente("paquetes/rige/opencode/sonda.ts", fuente).some(h => h.motivo.includes("oraculo"))).toBe(true);
        expect(analizarFuente("paquetes/rige/opencode/sonda.test.ts", fuente)).toEqual([]);
      }
    }
    const raiz = resolve(import.meta.dir, "../..");
    for (const ruta of new Bun.Glob("paquetes/**/*.ts").scanSync({ cwd: raiz })) {
      if (ruta.endsWith(".test.ts")) continue;
      expect(extraerImports(readFileSync(join(raiz, ruta), "utf8")).filter(i => i.destino.includes("sustituciones-oraculo"))).toEqual([]);
    }
  });
  test("esquemas publican la forma protegida sin cambiar esquema 2", async () => {
    for (const nombre of ["valores", "permiso", "agentes"]) {
      const e = await Bun.file(resolve(import.meta.dir, `../../esquemas/salida/${nombre}.json`)).json();
      expect(e.properties.esquema.const).toBe(2);
      expect(Object.keys(e.$defs.ValorSustituido.properties).sort()).toEqual(["definido", "origen", "posicion", "tipo"]);
      expect(e.$defs.Declaracion.properties.sustituciones.items.$ref).toBe("#/$defs/ValorSustituido");
    }
  });
});
