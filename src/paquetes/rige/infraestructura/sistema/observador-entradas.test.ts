import { afterEach, describe, expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { borrarTemporal } from "../../../../pruebas/utilidades/borrar-temporal";
import type { CambioDisco } from "../../aplicacion/puertos";
import { ObservadorEntradasSistema } from "./observador-entradas";

const temporales: string[] = [];
afterEach(() => {
  for (const t of temporales.splice(0)) borrarTemporal(t);
});

function directorio(): string {
  const temporal = mkdtempSync(join(tmpdir(), "rige-observador-"));
  temporales.push(temporal);
  return temporal;
}

const reloj = { ahora: () => "2026-12-12T10:00:00.000Z" };

async function esperar(condicion: () => boolean, ms = 3000): Promise<void> {
  const limite = Date.now() + ms;
  while (Date.now() < limite && !condicion()) await Bun.sleep(20);
}

describe("H-11 (K-13) observador de entradas del sistema", () => {
  test("agrupa ráfagas de escrituras en un solo aviso por archivo (debounce)", async () => {
    const dir = directorio();
    const archivo = join(dir, "opencode.json");
    writeFileSync(archivo, "{}");
    const cambios: CambioDisco[] = [];
    const observador = new ObservadorEntradasSistema({ reloj, debounceMs: 150, plataforma: process.platform });
    const suscripcion = observador.observar([archivo], (cambio) => cambios.push(cambio));
    try {
      await Bun.sleep(50);
      for (let i = 0; i < 5; i++) {
        writeFileSync(archivo, JSON.stringify({ i }));
        await Bun.sleep(10);
      }
      await esperar(() => cambios.length > 0);
      await Bun.sleep(300);
      expect(cambios).toHaveLength(1);
      expect(cambios[0]).toEqual({ ruta: archivo.replaceAll("\\", "/"), archivo: "opencode.json", instante: reloj.ahora() });
    } finally {
      suscripcion.cerrar();
    }
  });

  test("tolera directorios inexistentes (ENOENT) y sigue vigilando los demás", async () => {
    const dir = directorio();
    const presente = join(dir, "presente", "opencode.json");
    mkdirSync(join(dir, "presente"));
    const cambios: CambioDisco[] = [];
    const observador = new ObservadorEntradasSistema({ reloj, debounceMs: 0, plataforma: process.platform });
    const suscripcion = observador.observar(
      [join(dir, "ausente", "opencode.json"), join(dir, "ausente", "otro", "x.md"), "", presente],
      (cambio) => cambios.push(cambio),
    );
    try {
      await Bun.sleep(50);
      writeFileSync(presente, "{}");
      await esperar(() => cambios.length > 0);
      expect(cambios.some((cambio) => cambio.ruta === presente.replaceAll("\\", "/"))).toBe(true);
    } finally {
      suscripcion.cerrar();
    }
  });

  test("cerrar es idempotente y no emite avisos pendientes ni posteriores", async () => {
    const dir = directorio();
    const archivo = join(dir, "opencode.json");
    const cambios: CambioDisco[] = [];
    const observador = new ObservadorEntradasSistema({ reloj, debounceMs: 100, plataforma: process.platform });
    const suscripcion = observador.observar([archivo], (cambio) => cambios.push(cambio));
    await Bun.sleep(50);
    writeFileSync(archivo, "{}");
    await Bun.sleep(30);
    suscripcion.cerrar();
    expect(() => suscripcion.cerrar()).not.toThrow();
    writeFileSync(archivo, "{\"a\":1}");
    await Bun.sleep(250);
    expect(cambios).toEqual([]);
  });
});
