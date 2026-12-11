import { describe, expect, test } from "bun:test";
import { readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { copiarProyectoTemporal, estaDentroDeTemporal } from "./proyecto-temporal";

describe("A7-1 K-6", () => {
  test("estaDentroDeTemporal admite raiz de unidad/sistema y rechaza rutas ajenas", () => {
    const raizTemporal = process.platform === "win32" ? "R:\\" : "/";
    expect(estaDentroDeTemporal(join(raizTemporal, "rige-proyecto-abc"), raizTemporal)).toBe(true);
    expect(estaDentroDeTemporal("/tmp/rige-proyecto-abc", "/tmp")).toBe(true);
    expect(estaDentroDeTemporal("/var/otro/rige-proyecto-abc", "/tmp")).toBe(false);
  });

  test("la sonda modifica solamente una copia y conserva el resumen real", () => {
    const raiz = resolve(import.meta.dir, "../..");
    const relativa = "paquetes/rige/aplicacion/puertos.ts";
    const resumen = () => new Bun.CryptoHasher("sha256").update(readFileSync(resolve(raiz, relativa))).digest("hex");
    const antes = resumen();
    const copia = copiarProyectoTemporal(raiz);
    try {
      writeFileSync(resolve(copia.raiz, relativa), 'const sonda: number = "incorrecto";');
      expect(resumen()).toBe(antes);
      expect(readFileSync(resolve(copia.raiz, relativa))).not.toEqual(readFileSync(resolve(raiz, relativa)));
    } finally { copia.borrar(); }
    expect(resumen()).toBe(antes);
  });
});
