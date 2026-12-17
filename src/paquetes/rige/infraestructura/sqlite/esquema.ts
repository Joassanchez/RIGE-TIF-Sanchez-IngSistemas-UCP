/// <reference path="./guion.d.ts" />
import { Database } from "bun:sqlite";
import { mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import guion from "./001_inicial.sql" with { type: "text" };
import formato2 from "./002_formato2.sql" with { type: "text" };
import { limitesPorDefecto } from "../../aplicacion/limites";
import {
  errorAlmacenIncompatible,
  errorAlmacenSinEsquema,
  type ErrorUso,
  type EstadoAlmacen,
  type PuertoAlmacen,
  type PuertoExistenciaAlmacen,
} from "../../aplicacion/puertos";
import type { Resultado } from "../../dominio/resultado";

type Estado = Resultado<EstadoAlmacen, typeof errorAlmacenSinEsquema>;

export const archivoAlmacen = "rige.db";

export function abrirConexion(
  ruta: string,
  soloLectura = false,
  busyTimeoutMs = limitesPorDefecto.busyTimeoutMs,
): Database {
  const base = new Database(ruta, soloLectura ? { readonly: true } : { create: true });
  let configurada = false;
  try {
    base.exec(`PRAGMA foreign_keys = ON; PRAGMA busy_timeout = ${Math.max(0, Math.floor(busyTimeoutMs))}; PRAGMA secure_delete = ON;`);
    configurada = true;
    return base;
  } finally {
    if (!configurada) base.close();
  }
}

function inventario(base: Database): string {
  return JSON.stringify(base.query("SELECT type, name, tbl_name, sql FROM sqlite_schema ORDER BY type, name").all());
}

function esquemaEsperado(): { readonly inventario: string; readonly version: number } {
  const referencia = abrirConexion(":memory:");
  try {
    referencia.exec(guion);
    referencia.exec(formato2);
    return { inventario: inventario(referencia), version: versionEsquema(referencia) };
  } finally {
    referencia.close();
  }
}

function versionEsquema(base: Database): number {
  const fila = base.query<{ user_version: number }, []>("PRAGMA user_version").get();
  if (fila === null) throw new Error("SQLite no devolvió user_version");
  return fila.user_version;
}

export class AlmacenSqlite implements PuertoAlmacen {
  private readonly directorio: string;
  private readonly ruta: string;
  private esperadoCache?: { readonly inventario: string; readonly version: number };

  constructor(
    directorio: string,
    private readonly lectura: PuertoExistenciaAlmacen,
    private readonly busyTimeoutMs = limitesPorDefecto.busyTimeoutMs,
  ) {
    this.directorio = resolve(directorio);
    this.ruta = join(this.directorio, archivoAlmacen);
  }

  rutaArchivo(): string {
    return this.ruta.replaceAll("\\", "/");
  }

  private obtenerEsperado(): { readonly inventario: string; readonly version: number } {
    this.esperadoCache ??= esquemaEsperado();
    return this.esperadoCache;
  }

  private estado(version: number): Estado {
    return { exito: true, valor: { ruta: this.ruta.replaceAll("\\", "/"), versionEsquema: version } };
  }

  preparar(): Estado {
    // Fuera de Windows el almacén puede guardar credenciales literales: solo el usuario lo atraviesa (X-02).
    mkdirSync(this.directorio, { recursive: true, mode: 0o700 });
    const base = abrirConexion(this.ruta, false, this.busyTimeoutMs);
    try {
      const esperado = this.obtenerEsperado();
      const resultado = base.transaction((): Estado => {
        const version = versionEsquema(base);
        if (version === 0 && inventario(base) === "[]") {
          base.exec(guion);
          base.exec(formato2);
        } else if (version !== esperado.version || inventario(base) !== esperado.inventario) {
          return { exito: false, error: errorAlmacenIncompatible };
        }
        return this.estado(esperado.version);
      }).immediate();
      // WAL es persistente y se configura fuera de la transaccion, solo tras validar.
      if (resultado.exito) base.exec("PRAGMA journal_mode = WAL");
      return resultado;
    } finally {
      base.close();
    }
  }

  abrirValidada<T>(
    soloLectura: boolean,
    operar: (base: Database, estado: EstadoAlmacen) => Resultado<T, ErrorUso>,
  ): Resultado<T, ErrorUso> {
    if (!this.lectura.existe(this.ruta)) return { exito: false, error: errorAlmacenSinEsquema };
    const base = abrirConexion(this.ruta, soloLectura, this.busyTimeoutMs);
    try {
      const esperado = this.obtenerEsperado();
      const validarYOperar = (): Resultado<T, ErrorUso> => {
        if (versionEsquema(base) !== esperado.version || inventario(base) !== esperado.inventario) {
          return { exito: false, error: errorAlmacenSinEsquema };
        }
        return operar(base, { ruta: this.ruta.replaceAll("\\", "/"), versionEsquema: esperado.version });
      };
      return soloLectura
        ? base.transaction(validarYOperar)()
        : base.transaction(validarYOperar).immediate();
    } finally {
      base.close();
    }
  }

  consultar(): Estado {
    return this.abrirValidada(true, (_base, estado) => ({ exito: true, valor: estado }));
  }
}
