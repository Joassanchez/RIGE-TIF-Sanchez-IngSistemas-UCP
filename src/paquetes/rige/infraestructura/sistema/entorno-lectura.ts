import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, realpathSync, statSync } from "node:fs";
import { dirname, isAbsolute, join, relative, resolve, posix, win32 } from "node:path";
import type {
  ArchivoLeido,
  CodigoLecturaControlada,
  EntornoLectura,
  ErrorLecturaControlada,
  TipoRuta,
} from "../../dominio/contrato/entorno";
import { limitesPorDefecto } from "../../aplicacion/limites";
import type { PuertoExistenciaAlmacen, PuertoReloj, PuertoRutas } from "../../aplicacion/puertos";

export const existenciaSistema: PuertoExistenciaAlmacen = { existe: existsSync };
export const relojSistema: PuertoReloj = { ahora: () => new Date().toISOString() };

const CODIGOS_AUSENTES = new Set(["ENOENT", "ENOTDIR", "ELOOP", "ENAMETOOLONG"]);
const CODIGOS_PERMISO = new Set(["EACCES", "EPERM"]);

function codigoErrno(error: unknown): string | undefined {
  return error instanceof Error && "code" in error && typeof error.code === "string" ? error.code : undefined;
}

function ausente(error: unknown): boolean {
  const code = codigoErrno(error);
  return code !== undefined && CODIGOS_AUSENTES.has(code);
}

export class ErrorLecturaArchivo extends Error implements ErrorLecturaControlada {
  readonly codigoLectura: CodigoLecturaControlada;
  constructor(codigoLectura: CodigoLecturaControlada, mensaje: string) {
    super(mensaje);
    this.codigoLectura = codigoLectura;
  }
}

export class EntornoLecturaSistema implements EntornoLectura, PuertoRutas {
  readonly plataforma: string;
  private readonly entorno: Readonly<Record<string, string | undefined>>;
  private readonly maxBytesArchivo: number;

  constructor(opciones: {
    readonly entorno: Readonly<Record<string, string | undefined>>;
    readonly plataforma: string;
    readonly maxBytesArchivo?: number;
  }) {
    this.entorno = opciones.entorno;
    this.plataforma = opciones.plataforma;
    this.maxBytesArchivo = opciones.maxBytesArchivo ?? limitesPorDefecto.maxBytesArchivo;
  }

  variable(nombre: string): string | undefined {
    return Object.hasOwn(this.entorno, nombre) ? this.entorno[nombre] : undefined;
  }

  private statTipo(ruta: string, tolerarInaccesible: boolean): TipoRuta | "inaccesible" {
    try {
      const estado = statSync(ruta);
      return estado.isFile() ? "archivo" : estado.isDirectory() ? "directorio" : "otro";
    } catch (error) {
      const code = codigoErrno(error);
      if (tolerarInaccesible && code !== undefined && CODIGOS_PERMISO.has(code)) {
        return "inaccesible";
      }
      if (ausente(error)) return "inexistente";
      throw error;
    }
  }

  tipo(ruta: string): TipoRuta {
    return this.statTipo(ruta, false) as TipoRuta;
  }

  examinar(ruta: string): TipoRuta | "inaccesible" {
    return this.statTipo(ruta, true);
  }

  leer(ruta: string): ArchivoLeido {
    try {
      const estado = statSync(ruta);
      if (estado.size > this.maxBytesArchivo) {
        throw new ErrorLecturaArchivo(
          "tamano-excedido",
          `La entrada ${ruta.replaceAll("\\", "/")} supera el límite de ${this.maxBytesArchivo} bytes.`,
        );
      }
      const bytes = readFileSync(ruta);
      return { texto: bytes.toString("utf8"), resumen: createHash("sha256").update(bytes).digest("hex") };
    } catch (error) {
      if (error instanceof ErrorLecturaArchivo) throw error;
      const code = codigoErrno(error);
      if (code !== undefined && (CODIGOS_AUSENTES.has(code) || CODIGOS_PERMISO.has(code))) {
        throw new ErrorLecturaArchivo(
          "inaccesible",
          `No se puede leer la entrada ${ruta.replaceAll("\\", "/")} (${code}).`,
        );
      }
      throw error;
    }
  }

  resumir(texto: string): string {
    return createHash("sha256").update(texto, "utf8").digest("hex");
  }

  real(ruta: string): string { return realpathSync.native(ruta); }

  unir(...partes: readonly string[]): string { return join(...partes); }
  rutasPara(plataforma: string) {
    const rutas = plataforma === "win32" ? win32 : posix;
    return { unir: rutas.join, relativa: rutas.relative, padre: rutas.dirname, esAbsoluta: rutas.isAbsolute };
  }
  relativa(desde: string, hasta: string): string { return relative(desde, hasta); }
  padre(ruta: string): string { return dirname(ruta); }
  esAbsoluta(ruta: string): boolean { return isAbsolute(ruta); }

  listar(directorio: string): readonly string[] {
    try {
      return readdirSync(directorio).sort();
    } catch (error) {
      const code = codigoErrno(error);
      if (ausente(error) || (code !== undefined && CODIGOS_PERMISO.has(code))) return [];
      throw error;
    }
  }

  canonica(ruta: string): string | null {
    try {
      const real = realpathSync.native(resolve(ruta));
      if (!statSync(real).isDirectory()) return null;
      return real.replaceAll("\\", "/");
    } catch (error) {
      const code = codigoErrno(error);
      if (ausente(error) || (code !== undefined && CODIGOS_PERMISO.has(code))) return null;
      throw error;
    }
  }
}
