import { afterEach, describe, expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, realpathSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { EntornoLecturaSistema, ErrorLecturaArchivo } from "../../paquetes/rige/infraestructura/sistema/entorno-lectura";
import { ObservadorEntradasSistema } from "../../paquetes/rige/infraestructura/sistema/observador-entradas";
import { borrarTemporal } from "../utilidades/borrar-temporal";

const temporales: string[] = [];
function crearTemporal(prefijo: string): string {
  const ruta = mkdtempSync(join(tmpdir(), prefijo));
  temporales.push(ruta);
  return ruta;
}

afterEach(() => {
  for (const ruta of temporales.splice(0)) borrarTemporal(ruta);
});

describe("ObservadorEntradasSistema · resiliencia del sistema de archivos", () => {
  test("agrupa escrituras seguidas con debounce en un único evento", async () => {
    const dir = crearTemporal("rige-obs-debounce-");
    const archivo = join(dir, "opencode.json");
    writeFileSync(archivo, '{"a":1}', "utf8");

    let paso = 0;
    const reloj = { ahora: () => `2026-12-07T10:00:0${paso++}.000Z` };
    const observador = new ObservadorEntradasSistema({ reloj, debounceMs: 80, plataforma: process.platform });
    const eventos: { ruta: string; archivo: string; instante: string }[] = [];
    const suscripcion = observador.observar([archivo], (cambio) => {
      eventos.push(cambio);
    });

    try {
      await new Promise((r) => setTimeout(r, 40));
      writeFileSync(archivo, '{"a":2}', "utf8");
      await new Promise((r) => setTimeout(r, 15));
      writeFileSync(archivo, '{"a":3}', "utf8");
      await new Promise((r) => setTimeout(r, 15));
      writeFileSync(archivo, '{"a":4}', "utf8");

      await new Promise((r) => setTimeout(r, 220));
      expect(eventos).toHaveLength(1);
      expect(eventos[0]?.archivo).toBe("opencode.json");
      expect(eventos[0]?.ruta).toBe(archivo.replaceAll("\\", "/"));
    } finally {
      suscripcion.cerrar();
    }
  });

  test("compara nombres sin distinguir mayúsculas cuando plataforma es win32", async () => {
    const dir = crearTemporal("rige-obs-win32-");
    const archivoReal = join(dir, "opencode.json");
    const rutaMayusculas = join(dir, "OPENCODE.JSON");
    writeFileSync(archivoReal, '{"a":1}', "utf8");

    const reloj = { ahora: () => "2026-12-07T10:00:00.000Z" };
    const obsWin32 = new ObservadorEntradasSistema({ reloj, debounceMs: 0, plataforma: "win32" });
    const eventosWin32: string[] = [];
    const subWin32 = obsWin32.observar([rutaMayusculas], (cambio) => {
      eventosWin32.push(cambio.archivo);
    });

    try {
      await new Promise((r) => setTimeout(r, 40));
      writeFileSync(archivoReal, '{"a":2}', "utf8");
      await new Promise((r) => setTimeout(r, 120));
      expect(eventosWin32.length).toBeGreaterThanOrEqual(1);
      expect(eventosWin32[0]).toBe("OPENCODE.JSON");
    } finally {
      subWin32.cerrar();
    }
  });

  test("tolera rutas inexistentes o vacías sin lanzar y cerrar() es idempotente y limpia temporizadores", async () => {
    const dir = crearTemporal("rige-obs-enoent-");
    const inexistente = join(dir, "no-existe", "opencode.json");
    const existente = join(dir, "opencode.json");
    writeFileSync(existente, '{"a":1}', "utf8");

    const reloj = { ahora: () => "2026-12-07T10:00:00.000Z" };
    const observador = new ObservadorEntradasSistema({ reloj, debounceMs: 80, plataforma: process.platform });
    const eventos: string[] = [];

    const suscripcion = observador.observar(["   ", inexistente, existente], (cambio) => {
      eventos.push(cambio.archivo);
    });

    await new Promise((r) => setTimeout(r, 40));
    writeFileSync(existente, '{"a":2}', "utf8");
    // Cerrar antes de que venza el debounce debe cancelar temporizadores pendientes.
    suscripcion.cerrar();
    suscripcion.cerrar();

    writeFileSync(existente, '{"a":3}', "utf8");
    await new Promise((r) => setTimeout(r, 150));
    expect(eventos).toEqual([]);
  });
});

describe("EntornoLecturaSistema · límites, errores y rutas por plataforma", () => {
  test("respeta maxBytesArchivo y rechaza archivos inexistentes con ErrorLecturaArchivo", () => {
    const dir = crearTemporal("rige-entorno-leer-");
    const grande = join(dir, "grande.json");
    const justo = join(dir, "justo.json");
    writeFileSync(grande, "12345678901", "utf8");
    writeFileSync(justo, "1234567890", "utf8");

    const entorno = new EntornoLecturaSistema({
      entorno: {},
      plataforma: process.platform,
      maxBytesArchivo: 10,
    });

    expect(entorno.leer(justo).texto).toBe("1234567890");

    let errorTamano: unknown;
    try {
      entorno.leer(grande);
    } catch (error) {
      errorTamano = error;
    }
    expect(errorTamano).toBeInstanceOf(ErrorLecturaArchivo);
    expect((errorTamano as ErrorLecturaArchivo).codigoLectura).toBe("tamano-excedido");

    let errorAusente: unknown;
    try {
      entorno.leer(join(dir, "ausente.json"));
    } catch (error) {
      errorAusente = error;
    }
    expect(errorAusente).toBeInstanceOf(ErrorLecturaArchivo);
    expect((errorAusente as ErrorLecturaArchivo).codigoLectura).toBe("inaccesible");

    const subDir = join(dir, "carpeta");
    mkdirSync(subDir);
    expect(() => entorno.leer(subDir)).toThrow();
  });

  test("listar(), canonica(), relativa() y rutasPara() distinguen win32 y linux", () => {
    const dir = crearTemporal("rige-entorno-rutas-");
    const archivo = join(dir, "archivo.json");
    writeFileSync(archivo, "{}", "utf8");

    const entorno = new EntornoLecturaSistema({
      entorno: { A: "1" },
      plataforma: process.platform,
    });

    expect(entorno.listar(join(dir, "no-existe"))).toEqual([]);
    expect(entorno.listar(archivo)).toEqual([]);
    expect(entorno.canonica(join(dir, "no-existe"))).toBeNull();
    expect(entorno.canonica(dir)).toBe(realpathSync.native(dir).replaceAll("\\", "/"));

    const rutaRelativa = entorno.relativa(dir, join(dir, "sub", "dato.json"));
    expect(rutaRelativa.replaceAll("\\", "/")).toBe("sub/dato.json");

    const win = entorno.rutasPara("win32");
    expect(win.unir("C:\\base", "sub", "a.json")).toBe("C:\\base\\sub\\a.json");
    expect(win.relativa("C:\\base\\uno", "C:\\base\\dos\\a.json")).toBe("..\\dos\\a.json");
    expect(win.padre("C:\\base\\a.json")).toBe("C:\\base");
    expect(win.esAbsoluta("C:\\base\\a.json")).toBe(true);
    expect(win.esAbsoluta("sub\\a.json")).toBe(false);

    const lin = entorno.rutasPara("linux");
    expect(lin.unir("/base", "sub", "a.json")).toBe("/base/sub/a.json");
    expect(lin.relativa("/base/uno", "/base/dos/a.json")).toBe("../dos/a.json");
    expect(lin.padre("/base/a.json")).toBe("/base");
    expect(lin.esAbsoluta("/base/a.json")).toBe(true);
    expect(lin.esAbsoluta("C:\\base\\a.json")).toBe(false);
  });
});
