import { borrarTemporal } from "../../../../pruebas/utilidades/borrar-temporal";
import { afterEach, describe, expect, test } from "bun:test";
import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, realpathSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { detectarVersion } from "../../../opencode/version";
import { leerVia } from "@rige/nucleo/resolucion/leer-via";
import { adaptadorOpenCode } from "@rige/opencode/adaptador";
import { EntornoLecturaSistema } from "./entorno-lectura";

const temporales: string[] = [];
afterEach(() => {
  for (const temporal of temporales.splice(0)) borrarTemporal(temporal);
});

describe("T3-01 R-1 ruta fisica del sistema", () => {
  test("real devuelve la ruta nativa y propaga la ausencia", async () => {
    const temporal = mkdtempSync(join(tmpdir(), "rige-real-"));
    temporales.push(temporal);
    const { EntornoLecturaSistema } = await import("./entorno-lectura");
    const entorno = new EntornoLecturaSistema({ plataforma: process.platform, entorno: {} });
    const destino = join(temporal, "destino");
    const enlace = join(temporal, "enlace");
    mkdirSync(destino);
    symlinkSync(destino, enlace, process.platform === "win32" ? "junction" : "dir");
    expect(entorno.real(enlace)).toBe(realpathSync.native(destino));
    expect(entorno.real(enlace)).not.toBe(resolve(enlace));
    expect(() => entorno.real(join(temporal, "inexistente"))).toThrow();
  });
});

describe("T3-01-c1 P-2 enlace relativo de npm", () => {
  test.skipIf(process.platform === "win32")("resuelve bin/opencode -> ../lib/node_modules/opencode-ai/bin/opencode.exe", () => {
    const temporal = mkdtempSync(join(tmpdir(), "rige-enlace-relativo-"));
    temporales.push(temporal);
    const paquete = join(temporal, "lib/node_modules/opencode-ai");
    const bin = join(temporal, "bin");
    mkdirSync(join(paquete, "bin"), { recursive: true });
    mkdirSync(bin);
    writeFileSync(join(paquete, "bin/opencode.exe"), "No ejecutar");
    writeFileSync(join(paquete, "package.json"), JSON.stringify({ name: "opencode-ai", version: "1.18.25" }));
    symlinkSync("../lib/node_modules/opencode-ai/bin/opencode.exe", join(bin, "opencode"));
    const entorno = new EntornoLecturaSistema({ plataforma: process.platform, entorno: { PATH: bin } });
    expect(detectarVersion(entorno, temporal)).toEqual({ estado: "soportada" });
  });
});

describe("E-1 V1-08 F-2", () => {
  test("lectura real, rutas, nombres ordenados y resumen de los bytes sin escribir entradas", async () => {
    const temporal = mkdtempSync(join(tmpdir(), "rige-lectura-"));
    temporales.push(temporal);
    mkdirSync(join(temporal, "directorio"));
    const ruta = join(temporal, "a.txt");
    const bytes = Buffer.from([0xef, 0xbb, 0xbf, 0x61, 0xc3, 0xb1, 0xff, 0x0a]);
    writeFileSync(ruta, bytes);
    writeFileSync(join(temporal, "z.txt"), "ultimo");
    const { EntornoLecturaSistema } = await import("./entorno-lectura");
    const entorno = new EntornoLecturaSistema({ plataforma: "win32", entorno: { HOME: temporal, VACIA: "", ESPACIOS: " \t ", VALOR: "literal" } });
    expect(entorno.plataforma).toBe("win32");
    expect(entorno.variable("HOME")).toBe(temporal);
    expect(entorno.variable("VACIA")).toBe("");
    expect(entorno.variable("ESPACIOS")).toBe(" \t ");
    expect(entorno.variable("AUSENTE")).toBeUndefined();
    expect(entorno.variable("toString")).toBeUndefined();
    expect(entorno.variable("VALOR")).toBe("literal");
    expect(entorno.listar(temporal)).toEqual(["a.txt", "directorio", "z.txt"]);
    expect(entorno.listar(join(temporal, "no-existe"))).toEqual([]);
    expect(entorno.tipo(temporal)).toBe("directorio");
    expect(entorno.tipo(ruta.replaceAll("\\", "/"))).toBe("archivo");
    expect(entorno.tipo(join(ruta, "componente"))).toBe("inexistente");
    expect(entorno.tipo(join(temporal, "no-existe"))).toBe("inexistente");
    expect(entorno.leer(ruta.replaceAll("\\", "/"))).toEqual({
      texto: bytes.toString("utf8"), resumen: createHash("sha256").update(bytes).digest("hex"),
    });
    expect(entorno.resumir("abc")).toBe("ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");
    expect(entorno.unir(temporal, "directorio", "..", "a.txt")).toBe(ruta);
    expect(entorno.padre(ruta)).toBe(temporal);
    let raiz = resolve(temporal);
    while (dirname(raiz) !== raiz) raiz = dirname(raiz);
    expect(entorno.padre(raiz)).toBe(raiz);
    expect(entorno.esAbsoluta(ruta)).toBe(true);
    expect(entorno.esAbsoluta("a.txt")).toBe(false);
    expect(entorno.canonica(temporal)).toBe(realpathSync.native(temporal).replaceAll("\\", "/"));
    expect(entorno.canonica(join(temporal, "no-existe"))).toBeNull();
    expect(entorno.canonica(join(ruta, "componente"))).toBeNull();
    expect(() => entorno.leer(join(temporal, "no-existe"))).toThrow();
    expect(() => entorno.leer(temporal)).toThrow();
    expect(entorno.listar(temporal)).toEqual(["a.txt", "directorio", "z.txt"]);
  });

  test("Bloque B: cota maxBytesArchivo controlada en leer y traducida por leerVia a entrada-ilegible", () => {
    const temporal = mkdtempSync(join(tmpdir(), "rige-tamano-"));
    temporales.push(temporal);
    const ruta = join(temporal, "grande.json");
    writeFileSync(ruta, '{"a": 1234567890}');
    const entorno = new EntornoLecturaSistema({ plataforma: process.platform, entorno: {}, maxBytesArchivo: 10 });
    expect(() => entorno.leer(ruta)).toThrow(/supera el límite/);
    const via = { via: "proyecto", referencia: ruta, condicion: "observada" as const };
    const res = leerVia(adaptadorOpenCode, entorno, via, 0, {
      proyecto: temporal,
      entorno,
      declaraciones: [],
      parametros: { hogar: temporal, config: temporal, data: temporal, tmp: temporal, worktree: temporal },
    });
    expect(res.exito).toBe(false);
    if (!res.exito) {
      expect(res.error.codigo).toBe("entrada-ilegible");
      expect(res.error.ilegible?.consecuencia).toBe("falla");
    }
  });
});
