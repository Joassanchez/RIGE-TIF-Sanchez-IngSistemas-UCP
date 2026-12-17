import { expect, test } from "bun:test";
import { compararParidadV100, leerEscenarios } from "../../herramientas/paridad-v100";

// S-01: paridad permanente con la versión medida de OE-4, v1.0.0 (606fb04), congelada en
// pruebas/datos/cli-606fb04.bun.txt (procedencia en cli-606fb04.md). Recorre todos los escenarios de
// MANIFIESTO.json con las consultas del comparador de la evidencia del 11/12/2026, en --json, y exige
// igualdad de código, stdout y stderr. Única normalización: el literal "versionRige".
test("S-01 paridad --json de la CLI actual con la CLI congelada de v1.0.0 en todos los escenarios", async () => {
  expect(Bun.spawnSync([process.execPath, "--version"]).stdout.toString().trim()).toBe("1.3.14");
  const r = await compararParidadV100();
  expect(r.escenarios).toEqual(leerEscenarios().map(e => e.id));
  expect(Object.keys(r.porComando).sort()).toEqual(["agentes", "entradas", "hallazgos", "hallazgos --explicar", "permiso --herramienta",
    "permiso --herramienta --explicar", "permiso --sujeto", "reglas", "valores", "valores --clave"]);
  expect(r.total).toBe(Object.values(r.porComando).reduce((a, b) => a + b, 0));
  expect(r.diferencias).toEqual([]);
}, 240000);
