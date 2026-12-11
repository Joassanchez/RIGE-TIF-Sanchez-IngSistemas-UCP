import { borrarTemporal } from "./borrar-temporal";
import { cpSync, mkdirSync, mkdtempSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";

export function estaDentroDeTemporal(ruta: string, base: string): boolean {
  return dirname(resolve(ruta)) === resolve(base);
}

export function copiarProyectoTemporal(origen: string): { raiz: string; borrar(): void } {
  const temporal = mkdtempSync(join(tmpdir(), "rige-proyecto-"));
  const raiz = join(temporal, "src");
  cpSync(origen, raiz, { recursive: true, filter: ruta => !["node_modules", ".git"].includes(basename(ruta)) });
  const enlazar = (desde: string, hasta: string) => symlinkSync(desde, hasta, process.platform === "win32" ? "junction" : "dir");
  enlazar(join(origen, "node_modules"), join(raiz, "node_modules"));
  const modulos = join(raiz, "paquetes/rige/node_modules");
  mkdirSync(join(modulos, "@rige"), { recursive: true });
  enlazar(join(raiz, "paquetes/contratos"), join(modulos, "@rige/contratos"));
  enlazar(join(origen, "paquetes/rige/node_modules/jsonc-parser"), join(modulos, "jsonc-parser"));
  const modulosUi = join(raiz, "paquetes/ui/node_modules");
  mkdirSync(join(modulosUi, "@rige"), { recursive: true });
  enlazar(join(raiz, "paquetes/contratos"), join(modulosUi, "@rige/contratos"));
  for (const dep of ["react", "react-dom", "@types"]) {
    enlazar(join(origen, "paquetes/ui/node_modules", dep), join(modulosUi, dep));
  }
  return { raiz, borrar: () => {
    if (!estaDentroDeTemporal(temporal, tmpdir())) throw new Error("Copia fuera del temporal");
    borrarTemporal(temporal);
  } };
}
