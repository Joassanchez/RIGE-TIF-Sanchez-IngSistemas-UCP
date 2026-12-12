import { expect, test } from "bun:test";
import { cpSync, existsSync, mkdirSync, mkdtempSync, realpathSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { crearEntornoAislado } from "../utilidades/entorno-aislado";
import { borrarTemporal } from "../utilidades/borrar-temporal";
import { puertoLibre } from "../utilidades/subproceso";

const raiz = resolve(import.meta.dir, "../..");
const activos = join("paquetes", "rige", "web", "activos-ui.ts");

// S-10 / W-01: en un clon limpio activos-ui.ts (generado e ignorado por git) no existe.
// La copia aislada reproduce ese estado sin tocar el archivo del arbol de trabajo.
test("S-10 sin activos-ui.ts: --version y esquema terminan con 0; servir pide bun run build:ui", () => {
  const temporal = realpathSync.native(mkdtempSync(join(tmpdir(), "rige-sin-ui-")));
  const instalacion = join(temporal, "instalacion");
  const almacen = join(temporal, "almacen");
  try {
    mkdirSync(instalacion);
    for (const archivo of ["package.json", "bun.lock"]) cpSync(join(raiz, archivo), join(instalacion, archivo));
    cpSync(join(raiz, "paquetes"), join(instalacion, "paquetes"), {
      recursive: true,
      filter: p => !p.includes("node_modules") && !resolve(p).endsWith(activos),
    });
    cpSync(join(raiz, "esquemas"), join(instalacion, "esquemas"), { recursive: true });
    writeFileSync(join(instalacion, "bunfig.toml"), "env = false\n");
    const modulos = join(instalacion, "node_modules");
    mkdirSync(join(modulos, "@rige"), { recursive: true });
    cpSync(realpathSync.native(join(raiz, "paquetes/rige/node_modules/jsonc-parser")), join(modulos, "jsonc-parser"), { recursive: true });
    symlinkSync(join(instalacion, "paquetes", "contratos"), join(modulos, "@rige", "contratos"), "junction");
    expect(existsSync(join(instalacion, activos))).toBe(false);
    expect(existsSync(join(raiz, activos))).toBe(true);

    const env = { ...crearEntornoAislado(temporal, process.env), RIGE_ALMACEN: almacen, RIGE_PUERTO: String(puertoLibre()) };
    const ejecutar = (args: string[]) => {
      const p = Bun.spawnSync([process.execPath, join(instalacion, "paquetes/rige/arranque.ts"), ...args], {
        cwd: instalacion, env, stdout: "pipe", stderr: "pipe", timeout: 10000,
      });
      return { codigo: p.exitCode, salida: p.stdout.toString(), error: p.stderr.toString() };
    };

    const version = ejecutar(["--version"]);
    expect(version.codigo, version.error).toBe(0);
    expect(version.salida).toStartWith("RIGE ");
    const esquema = ejecutar(["esquema"]);
    expect(esquema.codigo, esquema.error).toBe(0);

    const servir = ejecutar(["servir", "--json"]);
    expect(servir.codigo).toBe(1);
    expect(servir.salida).toBe("");
    expect(JSON.parse(servir.error).error).toEqual({ codigo: "interfaz-sin-compilar", mensaje: expect.stringContaining("bun run build:ui") });
  } finally { borrarTemporal(temporal); }
}, 30000);
