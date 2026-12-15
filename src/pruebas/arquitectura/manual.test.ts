import { expect, test } from "bun:test";

test("MANUAL §11 reproduce la declaración de herramientas del README §8", async () => {
  const manual = (await Bun.file("MANUAL.md").text()).replace(/\r\n/g, "\n");
  const readme = (await Bun.file("README.md").text()).replace(/\r\n/g, "\n");
  const declaracion = readme.split("## 8. Declaración de herramientas auxiliares")[1];
  const seccion = manual.split("## 11. Terceros e inteligencia artificial")[1];
  expect(declaracion).toBeDefined();
  expect(seccion).toBeDefined();
  expect(seccion!).toContain(declaracion!.trim());
});

test("README y MANUAL sin marcadores de datos pendientes", async () => {
  for (const archivo of ["README.md", "MANUAL.md"]) {
    expect(await Bun.file(archivo).text()).not.toContain("[DATO PENDIENTE");
  }
});
