import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { borrarTemporal } from "../pruebas/utilidades/borrar-temporal";

const temporal = mkdtempSync(join(tmpdir(), "rige-verificar-"));
let codigo = 0;
try {
  // Primero compilamos la SPA offline para que activos-ui.ts exista y este al dia.
  codigo = Bun.spawnSync([process.execPath, "./herramientas/compilar-ui.ts"], {
    stdout: "inherit", stderr: "inherit",
  }).exitCode ?? 1;

  const raiz = await Bun.file("tsconfig.json").json() as { references: { path: string }[] };
  // Cada proyecto se comprueba sin emitir ni reutilizar resultados incrementales.
  // La configuracion derivada conserva las opciones e inclusiones del original.
  if (!codigo) {
    for (const ruta of [".", ...raiz.references.map((referencia) => referencia.path)]) {
      const esArchivo = ruta.endsWith(".json");
      const original = esArchivo ? resolve(ruta) : resolve(ruta, "tsconfig.json");
      const dirFuentes = ruta === "." ? "pruebas" : esArchivo ? dirname(ruta) : ruta;
      const fuentes = [...new Bun.Glob("**/*.{ts,tsx}").scanSync({
        cwd: resolve(dirFuentes), onlyFiles: true,
      })].filter((archivo) => !archivo.replaceAll("\\", "/").split("/").includes("node_modules"));
      if (!fuentes.length) {
        console.error(`Typecheck pendiente (sin fuentes): ${ruta}`);
        continue;
      }
      const config = join(temporal, "tsconfig.json");
      const typeRoots = [resolve("node_modules/@types"), resolve("paquetes/ui/node_modules/@types")];
      writeFileSync(config, JSON.stringify({
        extends: original, references: [],
        compilerOptions: {
          composite: false, incremental: false, noEmit: true,
          typeRoots,
        },
      }));
      codigo = Bun.spawnSync([process.execPath, "run", "tsc", "--noEmit", "-p", config], {
        stdout: "inherit", stderr: "inherit",
      }).exitCode ?? 1;
      if (codigo) break;
    }
  }
  // El bundle comprueba el ensamblado, pero nunca se imprime ni queda en src/.
  if (!codigo) {
    codigo = Bun.spawnSync([
      process.execPath, "build", "./paquetes/rige/arranque.ts", "--target=bun",
      "--outdir", join(temporal, "bundle"),
    ], { stdout: "inherit", stderr: "inherit" }).exitCode ?? 1;
  }
} finally {
  borrarTemporal(temporal);
}
process.exit(codigo);
