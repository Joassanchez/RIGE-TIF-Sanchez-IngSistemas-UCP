import { afterEach, describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { borrarTemporal } from "../utilidades/borrar-temporal";
import { copiarEscenario } from "../utilidades/escenario";
import { lanzar } from "../utilidades/subproceso";
import { validarEsquema } from "../utilidades/validar-esquema";

const limpiezas: (() => void)[] = [];
afterEach(() => {
  for (const limpiar of limpiezas.splice(0).reverse()) limpiar();
});

const esquemaJson = (nombre: string): unknown =>
  JSON.parse(readFileSync(resolve(import.meta.dir, `../../esquemas/salida/${nombre}.json`), "utf8"));

describe("CLI · contratos estructurales por subproceso real", () => {
  test("valores --agente build devuelve JSON válido contra esquemas/salida/valores.json", () => {
    const escenario = copiarEscenario("v1-precedencia");
    limpiezas.push(escenario.borrar);

    const resultado = lanzar(escenario.raiz, [
      "valores",
      "--proyecto",
      escenario.proyecto,
      "--agente",
      "build",
    ]);

    expect(resultado.codigo).toBe(0);
    expect(resultado.error).toBe("");
    const parsed = JSON.parse(resultado.salida) as Record<string, unknown>;
    expect(validarEsquema(esquemaJson("valores"), parsed)).toEqual([]);
  });

  test("valores --agente build --texto con NO_COLOR=1 produce texto legible sin secuencias ANSI", () => {
    const escenario = copiarEscenario("v1-precedencia");
    limpiezas.push(escenario.borrar);

    const resultado = lanzar(
      escenario.raiz,
      ["valores", "--proyecto", escenario.proyecto, "--agente", "build", "--texto"],
      { NO_COLOR: "1" },
    );

    expect(resultado.codigo).toBe(0);
    expect(resultado.error).toBe("");
    expect(resultado.salida).toContain("build");
    expect(resultado.salida).toContain("temperature");
    expect(resultado.salida).not.toMatch(/\x1b\[/);
  });

  test("--help y help salen con código 0 y subcomando desconocido sale con código 2", () => {
    const temporal = mkdtempSync(join(tmpdir(), "rige-cli-est-"));
    limpiezas.push(() => borrarTemporal(temporal));

    const ayuda = lanzar(temporal, ["--help"]);
    expect(ayuda.codigo).toBe(0);
    expect(ayuda.error).toBe("");
    expect(ayuda.salida).toContain("Uso: rige");

    const desconocido = lanzar(temporal, ["subcomando-inexistente"]);
    expect(desconocido.codigo).toBe(2);
    expect(desconocido.salida).toBe("");
    const error = JSON.parse(desconocido.error) as Record<string, unknown>;
    expect(validarEsquema(esquemaJson("error"), error)).toEqual([]);
    expect(error).toMatchObject({
      esquema: 2,
      error: { codigo: "argumentos-invalidos" },
    });
  });

  test("proyecto inexistente sale con código 1 y error JSON controlado", () => {
    const temporal = mkdtempSync(join(tmpdir(), "rige-cli-inex-"));
    limpiezas.push(() => borrarTemporal(temporal));

    const resultado = lanzar(temporal, [
      "valores",
      "--proyecto",
      join(temporal, "no-existe"),
      "--agente",
      "build",
    ]);

    expect(resultado.codigo).toBe(1);
    expect(resultado.salida).toBe("");
    const error = JSON.parse(resultado.error) as Record<string, unknown>;
    expect(validarEsquema(esquemaJson("error"), error)).toEqual([]);
    expect(error).toMatchObject({
      esquema: 2,
      error: { codigo: "proyecto-inexistente" },
    });
  });
});
