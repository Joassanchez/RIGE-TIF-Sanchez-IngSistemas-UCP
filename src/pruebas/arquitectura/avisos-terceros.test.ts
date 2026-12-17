import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const raiz = resolve(import.meta.dir, "../..");
const carpetaUi = join(raiz, "paquetes/ui");

function carpetaPaquete(nombre: string, desde: string): string {
  return dirname(Bun.resolveSync(`${nombre}/package.json`, desde));
}

// S-09: la copia compilada de react, react-dom y scheduler conserva sus avisos MIT.
test("S-09 activos-ui.ts lleva el aviso de copyright MIT de react, react-dom y scheduler", async () => {
  const { uiAppJs } = await import("../../paquetes/rige/web/activos-ui");
  const reactDom = carpetaPaquete("react-dom", carpetaUi);
  const paquetes = [
    ["react", carpetaPaquete("react", carpetaUi)],
    ["react-dom", reactDom],
    ["scheduler", carpetaPaquete("scheduler", reactDom)],
  ] as const;
  const encabezado = uiAppJs.slice(0, uiAppJs.indexOf("*/") + 2);
  expect(encabezado).toStartWith("/*!");
  for (const [nombre, carpeta] of paquetes) {
    const { version } = JSON.parse(readFileSync(join(carpeta, "package.json"), "utf8")) as { version: string };
    const licencia = readFileSync(join(carpeta, "LICENSE"), "utf8");
    const copyright = licencia.split(/\r?\n/).find(linea => linea.startsWith("Copyright"));
    expect(copyright, nombre).toBeDefined();
    expect(encabezado).toContain(`${nombre} ${version}`);
    expect(encabezado).toContain(licencia.replace(/\r\n/g, "\n").trim());
    expect(encabezado).toContain(copyright!);
  }
});
