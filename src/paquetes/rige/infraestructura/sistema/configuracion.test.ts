import { borrarTemporal } from "../../../../pruebas/utilidades/borrar-temporal";
import { afterEach, describe, expect, test } from "bun:test";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { ConfiguracionSistema } from "./configuracion";

const temporales: string[] = [];
function escenario(contenido?: string) {
  const temporal = mkdtempSync(join(tmpdir(), "rige-configuracion-"));
  temporales.push(temporal);
  const rutaArchivo = join(temporal, "rige.env");
  if (contenido !== undefined) writeFileSync(rutaArchivo, contenido);
  return { temporal, rutaArchivo };
}
function comprobarError(resultado: ReturnType<ConfiguracionSistema["leer"]>, variable: string) {
  expect(resultado.exito).toBe(false);
  if (resultado.exito) throw new Error("Se esperaba error de uso");
  expect(resultado.error.codigo).toBe("configuracion-invalida");
  expect(resultado.error.mensaje).toContain(variable);
}
afterEach(() => {
  for (const temporal of temporales.splice(0)) borrarTemporal(temporal);
});

describe("C4-1", () => {
  test("prelacion por variable y vacios recortados como no definidos", () => {
    const { temporal, rutaArchivo } = escenario("RIGE_PUERTO=5000\nRIGE_ALMACEN=archivo");
    expect(new ConfiguracionSistema({ rutaArchivo, plataforma: "linux", entorno: {
      RIGE_PUERTO: " 6000 ", RIGE_ALMACEN: " \t ",
    } }).leer()).toEqual({ exito: true, valor: { puerto: 6000, directorioAlmacen: resolve("archivo") } });
    expect(new ConfiguracionSistema({ rutaArchivo, plataforma: "linux", entorno: {
      RIGE_PUERTO: " ", RIGE_ALMACEN: temporal,
    } }).leer()).toEqual({ exito: true, valor: { puerto: 5000, directorioAlmacen: resolve(temporal) } });
    writeFileSync(rutaArchivo, "RIGE_PUERTO= \nRIGE_ALMACEN= \t");
    expect(new ConfiguracionSistema({ rutaArchivo, plataforma: "linux", entorno: { HOME: temporal } }).leer())
      .toEqual({ exito: true, valor: { puerto: 4747, directorioAlmacen: resolve(temporal, ".local/share/rige") } });
  });
});

describe("C4-2", () => {
  test("lee el archivo explicitamente y admite su ausencia sin ocultar errores de E/S", () => {
    const { temporal, rutaArchivo } = escenario();
    expect(new ConfiguracionSistema({ rutaArchivo, plataforma: "linux", entorno: { RIGE_ALMACEN: temporal } }).leer())
      .toEqual({ exito: true, valor: { puerto: 4747, directorioAlmacen: resolve(temporal) } });
    writeFileSync(rutaArchivo, `RIGE_PUERTO=5200\nRIGE_ALMACEN=${temporal}`);
    expect(new ConfiguracionSistema({ rutaArchivo, plataforma: "linux", entorno: {} }).leer())
      .toEqual({ exito: true, valor: { puerto: 5200, directorioAlmacen: resolve(temporal) } });
    // K-2: un directorio existente en la ruta es configuracion-invalida (ADR-069); el resto de E/S sigue fallando (K-2, EIO).
    comprobarError(new ConfiguracionSistema({ rutaArchivo: temporal, plataforma: "linux", entorno: {} }).leer(), "rige.env");
  });
});

describe("C4-3", () => {
  test("formato literal, comentarios, espacios y error con numero de linea", () => {
    const { rutaArchivo } = escenario(" \r\n  # comentario\r\n RIGE_PUERTO = 5100 \r\n RIGE_ALMACEN = ${HOME}=datos ");
    expect(new ConfiguracionSistema({ rutaArchivo, plataforma: "linux", entorno: {} }).leer())
      .toEqual({ exito: true, valor: { puerto: 5100, directorioAlmacen: resolve("${HOME}=datos") } });
    writeFileSync(rutaArchivo, "# comentario\n\nsin separador");
    comprobarError(new ConfiguracionSistema({ rutaArchivo, plataforma: "linux", entorno: {} }).leer(), "3");
    writeFileSync(rutaArchivo, 'RIGE_PUERTO="5100"');
    comprobarError(new ConfiguracionSistema({ rutaArchivo, plataforma: "linux", entorno: {} }).leer(), "RIGE_PUERTO");
  });
});

describe("C4-4", () => {
  test("rechaza toda clave ajena, incluso vacia o desplazada por el entorno", () => {
    const { temporal, rutaArchivo } = escenario();
    for (const clave of ["OPENCODE_CONFIG", "HOME", "RIGE_OTRA", ""]) {
      writeFileSync(rutaArchivo, `${clave}=`);
      const resultado = new ConfiguracionSistema({ rutaArchivo, plataforma: "linux", entorno: {
        RIGE_ALMACEN: temporal, RIGE_PUERTO: "6000",
      } }).leer();
      comprobarError(resultado, clave);
    }
  });
});

describe("C4-5", () => {
  test("ignora variables ajenas del entorno sin acceder a ellas", () => {
    const { temporal, rutaArchivo } = escenario();
    expect(new ConfiguracionSistema({ rutaArchivo, plataforma: "linux", entorno: {
      RIGE_ALMACEN: temporal, RIGE_PUERTO: "5001",
      get OPENCODE_CONFIG(): string { throw new Error("No leer variable ajena"); },
      get RIGE_OTRA(): string { throw new Error("No leer variable ajena"); },
    } }).leer()).toEqual({ exito: true, valor: { puerto: 5001, directorioAlmacen: resolve(temporal) } });
  });
});

describe("C4-6", () => {
  test("puerto decimal de 1 a 65535 y defecto 4747", () => {
    const { temporal, rutaArchivo } = escenario();
    for (const puerto of ["0", "65536", "-1", "+1", "1.5", "1e3", "0x10", "12x", "1 2", "９", "9".repeat(400)]) {
      comprobarError(new ConfiguracionSistema({ rutaArchivo, plataforma: "linux", entorno: {
        RIGE_ALMACEN: temporal, RIGE_PUERTO: puerto,
      } }).leer(), "RIGE_PUERTO");
    }
    for (const [texto, puerto] of [["1", 1], ["65535", 65535], ["004747", 4747], ["", 4747]] as const) {
      expect(new ConfiguracionSistema({ rutaArchivo, plataforma: "linux", entorno: {
        RIGE_ALMACEN: temporal, RIGE_PUERTO: texto,
      } }).leer()).toEqual({ exito: true, valor: { puerto, directorioAlmacen: resolve(temporal) } });
    }
  });
});

describe("C4-7", () => {
  test("directorio absoluto y valores por defecto de win32 y linux con bases inyectadas", () => {
    const { temporal, rutaArchivo } = escenario();
    const casos = [
      { plataforma: "win32", entorno: { LOCALAPPDATA: temporal }, esperado: resolve(temporal, "rige") },
      { plataforma: "linux", entorno: { XDG_DATA_HOME: temporal }, esperado: resolve(temporal, "rige") },
      { plataforma: "linux", entorno: { HOME: temporal, XDG_DATA_HOME: " " }, esperado: resolve(temporal, ".local/share/rige") },
      { plataforma: "win32", entorno: { RIGE_ALMACEN: "datos/../almacen" }, esperado: resolve("almacen") },
      { plataforma: "linux", entorno: { RIGE_ALMACEN: "datos/../almacen" }, esperado: resolve("almacen") },
    ];
    for (const { plataforma, entorno, esperado } of casos) {
      expect(new ConfiguracionSistema({ rutaArchivo, plataforma, entorno }).leer())
        .toEqual({ exito: true, valor: { puerto: 4747, directorioAlmacen: esperado } });
    }
    comprobarError(new ConfiguracionSistema({ rutaArchivo, plataforma: "win32", entorno: { LOCALAPPDATA: " " } }).leer(), "LOCALAPPDATA");
    comprobarError(new ConfiguracionSistema({ rutaArchivo, plataforma: "linux", entorno: { HOME: " " } }).leer(), "HOME");
  });
});

describe("C4-8", () => {
  test("conserva SHA-256 y entradas; no crea el almacen ni el archivo ausente", () => {
    const { temporal, rutaArchivo } = escenario("RIGE_PUERTO=5000");
    const directorioAlmacen = join(temporal, "no-creado");
    const resumen = () => createHash("sha256").update(readFileSync(rutaArchivo)).digest("hex");
    const antes = resumen();
    const lector = new ConfiguracionSistema({ rutaArchivo, plataforma: "linux", entorno: { RIGE_ALMACEN: directorioAlmacen } });
    expect(lector.leer().exito).toBe(true);
    expect(lector.leer().exito).toBe(true);
    expect(resumen()).toBe(antes);
    expect(readdirSync(temporal)).toEqual(["rige.env"]);
    expect(existsSync(directorioAlmacen)).toBe(false);
    rmSync(rutaArchivo);
    expect(lector.leer().exito).toBe(true);
    expect(readdirSync(temporal)).toEqual([]);
  });
});

describe("C4-9", () => {
  test("rechaza comillas simples y dobles en los valores del archivo y nombra la clave", () => {
    const { temporal, rutaArchivo } = escenario();
    for (const [clave, valor] of [["RIGE_ALMACEN", '"C:\\x"'], ["RIGE_ALMACEN", "'x'"], ["RIGE_PUERTO", '"4747"']] as const) {
      writeFileSync(rutaArchivo, `${clave}=${valor}`);
      for (const entorno of [{ HOME: temporal }, { RIGE_ALMACEN: temporal, RIGE_PUERTO: "6000" }]) {
        const resultado = new ConfiguracionSistema({ rutaArchivo, plataforma: "linux", entorno }).leer();
        comprobarError(resultado, clave);
        if (resultado.exito) throw new Error("Se esperaba error de comillas");
        expect(resultado.error.mensaje).toContain("comillas");
      }
    }
  });
});

describe("C4-10", () => {
  test("rechaza un archivo o un ancestro archivo en el entorno, el archivo y los valores por defecto", () => {
    const { temporal, rutaArchivo } = escenario();
    const archivo = join(temporal, "archivo");
    writeFileSync(archivo, "archivo regular");
    for (const directorio of [archivo, join(archivo, "sub", "almacen")]) {
      comprobarError(new ConfiguracionSistema({ rutaArchivo, plataforma: "linux", entorno: {
        RIGE_ALMACEN: directorio,
      } }).leer(), "RIGE_ALMACEN");
      writeFileSync(rutaArchivo, `RIGE_ALMACEN=${directorio}`);
      comprobarError(new ConfiguracionSistema({ rutaArchivo, plataforma: "linux", entorno: {} }).leer(), "RIGE_ALMACEN");
      rmSync(rutaArchivo);
    }
    for (const [plataforma, entorno] of [
      ["win32", { LOCALAPPDATA: archivo }],
      ["linux", { XDG_DATA_HOME: archivo }],
      ["linux", { HOME: archivo }],
    ] as const) {
      comprobarError(new ConfiguracionSistema({ rutaArchivo, plataforma, entorno }).leer(), "RIGE_ALMACEN");
    }
    expect(readdirSync(temporal)).toEqual(["archivo"]);
    expect(readFileSync(archivo, "utf8")).toBe("archivo regular");
  });

  test("admite directorio existente y ruta inexistente con ancestro directorio sin escribir", () => {
    const { temporal, rutaArchivo } = escenario();
    for (const directorio of [temporal, join(temporal, "nuevo", "sub", "almacen")]) {
      expect(new ConfiguracionSistema({ rutaArchivo, plataforma: "linux", entorno: {
        RIGE_ALMACEN: directorio,
      } }).leer()).toEqual({ exito: true, valor: { puerto: 4747, directorioAlmacen: resolve(directorio) } });
    }
    expect(readdirSync(temporal)).toEqual([]);
  });

  test("ignora BOM UTF-8 al inicio de rige.env", () => {
    const { temporal, rutaArchivo } = escenario("\uFEFFRIGE_PUERTO=5055\r\n");
    expect(new ConfiguracionSistema({ rutaArchivo, plataforma: "linux", entorno: {
      RIGE_ALMACEN: temporal,
    } }).leer()).toEqual({ exito: true, valor: { puerto: 5055, directorioAlmacen: resolve(temporal) } });
  });

  test("Bloque B: unidad ausente en RIGE_ALMACEN devuelve configuracion-invalida", () => {
    const { temporal } = escenario();
    if (process.platform === "win32") {
      const ausente = new ConfiguracionSistema({
        rutaArchivo: join(temporal, "inexistente.env"),
        plataforma: "win32",
        entorno: { RIGE_ALMACEN: "Q:\\no-existe-unidad\\almacen" },
      }).leer();
      comprobarError(ausente, "RIGE_ALMACEN");
    }
  });
});

describe("K-2 rige.env existente pero ilegible", () => {
  test("un directorio en lugar del archivo es configuracion-invalida, no una falla interna", () => {
    const { temporal, rutaArchivo } = escenario();
    mkdirSync(rutaArchivo);
    comprobarError(new ConfiguracionSistema({ rutaArchivo, plataforma: "linux", entorno: { HOME: temporal } }).leer(), "rige.env");
  });
  test.each(["EACCES", "EPERM", "EISDIR"])("%s al leer es configuracion-invalida", (code) => {
    const { temporal, rutaArchivo } = escenario("RIGE_PUERTO=5000");
    const leerArchivo = () => { throw Object.assign(new Error(`${code}: simulado`), { code }); };
    comprobarError(new ConfiguracionSistema({ rutaArchivo, plataforma: "linux", entorno: { HOME: temporal }, leerArchivo }).leer(), "rige.env");
  });
  test("otra falla de lectura sigue siendo una falla interna visible", () => {
    const { temporal, rutaArchivo } = escenario("RIGE_PUERTO=5000");
    const leerArchivo = () => { throw Object.assign(new Error("EIO: simulado"), { code: "EIO" }); };
    expect(() => new ConfiguracionSistema({ rutaArchivo, plataforma: "linux", entorno: { HOME: temporal }, leerArchivo }).leer()).toThrow("EIO");
  });
});
