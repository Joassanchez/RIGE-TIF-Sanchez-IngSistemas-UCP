import type { Resultado } from "../../dominio/resultado";
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { errorConfiguracionInvalida, type ConfiguracionRige, type ErrorUso, type PuertoConfiguracion } from "../../aplicacion/puertos";

export interface OpcionesConfiguracion {
  readonly entorno: Readonly<Record<string, string | undefined>>;
  readonly rutaArchivo: string;
  readonly plataforma: string;
  /** Lectura del archivo; se inyecta solo en pruebas. */
  readonly leerArchivo?: (ruta: string) => string;
}

const codigosIlegible = new Set(["EACCES", "EPERM", "EISDIR"]);

function codigoFalla(falla: unknown): unknown {
  return typeof falla === "object" && falla !== null && "code" in falla ? falla.code : undefined;
}

export class ConfiguracionSistema implements PuertoConfiguracion {
  constructor(private readonly opciones: OpcionesConfiguracion) {}

  leer(): Resultado<ConfiguracionRige, ErrorUso> {
    const { entorno, rutaArchivo, plataforma, leerArchivo = (ruta: string) => readFileSync(ruta, "utf8") } = this.opciones;
    const archivo = new Map<string, string>();
    if (existsSync(rutaArchivo)) {
      let contenido: string;
      try {
        contenido = leerArchivo(rutaArchivo);
      } catch (falla) {
        // ADR-069: un rige.env existente que no se puede leer es un error de uso (codigo 1), no una falla interna.
        if (!codigosIlegible.has(String(codigoFalla(falla)))) throw falla;
        return { exito: false, error: errorConfiguracionInvalida("rige.env", "el archivo existe pero no se puede leer") };
      }
      const lineas = contenido.replace(/^\uFEFF/, "").split(/\r\n|\n|\r/);
      for (const [indice, original] of lineas.entries()) {
        const linea = original.trim();
        if (!linea || linea.startsWith("#")) continue;
        const separador = linea.indexOf("=");
        if (separador === -1) {
          return { exito: false, error: errorConfiguracionInvalida(`línea ${indice + 1}`, "falta el separador =") };
        }
        const clave = linea.slice(0, separador).trim();
        if (clave !== "RIGE_PUERTO" && clave !== "RIGE_ALMACEN") {
          return { exito: false, error: errorConfiguracionInvalida(clave, "variable no admitida en rige.env") };
        }
        const valor = linea.slice(separador + 1).trim();
        if (/^(['"]).*\1$/.test(valor)) {
          return { exito: false, error: errorConfiguracionInvalida(clave, "no se admiten valores entre comillas") };
        }
        archivo.set(clave, valor);
      }
    }

    const textoPuerto = entorno.RIGE_PUERTO?.trim() || archivo.get("RIGE_PUERTO") || "4747";
    const puerto = Number(textoPuerto);
    if (!/^\d+$/.test(textoPuerto) || !Number.isInteger(puerto) || puerto < 1 || puerto > 65535) {
      return { exito: false, error: errorConfiguracionInvalida("RIGE_PUERTO", "debe ser un entero decimal entre 1 y 65535") };
    }

    let directorio = entorno.RIGE_ALMACEN?.trim() || archivo.get("RIGE_ALMACEN");
    if (!directorio) {
      if (plataforma === "win32") {
        const base = entorno.LOCALAPPDATA?.trim();
        if (!base) return { exito: false, error: errorConfiguracionInvalida("LOCALAPPDATA", "falta la base del almacén") };
        directorio = resolve(base, "rige");
      } else {
        const baseXdg = entorno.XDG_DATA_HOME?.trim();
        if (baseXdg) {
          directorio = resolve(baseXdg, "rige");
        } else {
          const base = entorno.HOME?.trim();
          if (!base) return { exito: false, error: errorConfiguracionInvalida("HOME", "falta la base del almacén") };
          directorio = resolve(base, ".local", "share", "rige");
        }
      }
    }
    const directorioAlmacen = resolve(directorio);
    let existente = directorioAlmacen;
    while (!existsSync(existente)) {
      const padre = dirname(existente);
      if (padre === existente) {
        return { exito: false, error: errorConfiguracionInvalida("RIGE_ALMACEN", "no se encontró una unidad o directorio raíz existente") };
      }
      existente = padre;
    }
    let esDirectorio = false;
    try {
      esDirectorio = statSync(existente).isDirectory();
    } catch {
      return { exito: false, error: errorConfiguracionInvalida("RIGE_ALMACEN", "no se puede inspeccionar la ruta del almacén") };
    }
    if (!esDirectorio) {
      return { exito: false, error: errorConfiguracionInvalida("RIGE_ALMACEN", "la ruta o su primer ancestro existente no es un directorio") };
    }
    return { exito: true, valor: { puerto, directorioAlmacen } };
  }
}
