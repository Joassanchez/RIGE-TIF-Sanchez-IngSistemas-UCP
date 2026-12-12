#!/usr/bin/env bun
import { dirname, resolve } from "node:path";
import { ConfiguracionSistema } from "./infraestructura/sistema/configuracion";
import { EntornoLecturaSistema, existenciaSistema, relojSistema } from "./infraestructura/sistema/entorno-lectura";
import { ObservadorEntradasSistema } from "./infraestructura/sistema/observador-entradas";
import { crearPersistenciaSqlite } from "./infraestructura/sqlite/resoluciones";
import { adaptadorOpenCode } from "./opencode/adaptador";
import { advertidas, limitesGenerales } from "./opencode/reglas";
import { versionSoportada } from "./opencode/descriptor";
import type { MedicionAnalisis } from "./aplicacion/analisis";
import type { ErrorUso } from "./aplicacion/errores";
import { versionRige } from "./aplicacion/respuestas";
import { ServicioRige } from "./aplicacion/servicio";
import { colorEnCanal, ejecutarCli, type CasosUsoCli } from "./cli/ejecutar";

export function crearServicio(): ServicioRige {
  const rutaArchivo = import.meta.dir.startsWith("/$bunfs")
    ? resolve(dirname(process.execPath), "rige.env")
    : resolve(import.meta.dir, "../../rige.env");
  const configuracion = new ConfiguracionSistema({
    entorno: process.env,
    plataforma: process.platform,
    rutaArchivo,
  });
  const entorno = new EntornoLecturaSistema({ entorno: process.env, plataforma: process.platform });
  const observador = new ObservadorEntradasSistema({ reloj: relojSistema, plataforma: process.platform });

  return new ServicioRige({
    adaptador: adaptadorOpenCode,
    entorno,
    configuracion,
    existencia: existenciaSistema,
    reloj: relojSistema,
    observador,
    crearPersistencia: (directorio, lectura, limites) =>
      crearPersistenciaSqlite(directorio, lectura, versionRige, limites),
  });
}

type ModuloWeb = typeof import("./web/servidor");
type CargaWeb = ModuloWeb | { readonly falla: ErrorUso } | Error;

/** Error de uso (código 1) cuando falta la UI compilada; análogo a `almacen-sin-esquema`. */
export const errorInterfazSinCompilar: ErrorUso = {
  codigo: "interfaz-sin-compilar",
  mensaje: "Falta la interfaz web compilada (paquetes/rige/web/activos-ui.ts). Ejecutá bun run build:ui y volvé a intentar.",
};

/**
 * Carga la web solo cuando la invocación puede ser `servir`: ningún otro comando
 * importa `web/servidor`, que depende de `activos-ui.ts` (generado por `bun run build:ui`).
 * Un error de carga se conserva y se informa solo si el servidor llega a iniciarse.
 */
export async function cargarWeb(argumentos: readonly string[]): Promise<CargaWeb | undefined> {
  if (!argumentos.includes("servir")) return undefined;
  try {
    return await import("./web/servidor");
  } catch (error) {
    const mensaje = error instanceof Error ? error.message : String(error);
    if (/Cannot find module ['"]\.\/activos-ui['"]/.test(mensaje)) return { falla: errorInterfazSinCompilar };
    return error instanceof Error ? error : new Error(mensaje);
  }
}

export function ejecutarDesdeProceso(
  argumentos: readonly string[] = process.argv.slice(2),
  web?: CargaWeb,
): number {
  const hogar = (process.platform === "win32" ? process.env.USERPROFILE || process.env.HOME : process.env.HOME) || undefined;
  const depurar = argumentos.includes("--depurar");

  function registrarErrorWeb(solicitud: Request, error: unknown): void {
    let ruta = "/";
    try {
      ruta = new URL(solicitud.url).pathname;
    } catch { /* ruta ilegible */ }
    const detalle = error instanceof Error ? (depurar && error.stack ? error.stack : error.message) : String(error);
    process.stderr.write(`[rige-web] 500 ${solicitud.method} ${ruta}: ${detalle}\n`);
  }

  function ensamblar(medicion?: MedicionAnalisis): CasosUsoCli {
    const servicio = crearServicio();
    const base = servicio.consultasBase(medicion);

    return {
      ...base,
      iniciarServidor: () => {
        const casosWeb = servicio.casosWeb();
        if (!casosWeb.exito) return casosWeb;
        if (web === undefined) throw new Error("La interfaz web no se cargó antes de iniciar el servidor.");
        if (web instanceof Error) throw web;
        if ("falla" in web) return { exito: false, error: web.falla };
        const iniciado = web.iniciarServidor(casosWeb.valor.puerto, casosWeb.valor.casos, {
          versionHerramienta: versionSoportada,
          registrarError: registrarErrorWeb,
        });
        if (iniciado.exito) {
          const cerrar = () => {
            iniciado.valor.detener();
            process.exit(0);
          };
          process.once("SIGINT", cerrar);
          process.once("SIGTERM", cerrar);
        }
        return iniciado;
      },
    };
  }

  return ejecutarCli(argumentos, ensamblar, {
    versionHerramienta: versionSoportada,
    esConsola: process.stdout.isTTY === true,
    ancho: process.stdout.columns,
    colorHabilitado: colorEnCanal(process.stdout.isTTY === true, process.env),
    colorErrorHabilitado: colorEnCanal(process.stderr.isTTY === true, process.env),
    carpetaActual: process.cwd(),
    ...(hogar !== undefined ? { hogar } : {}),
    escribirSalida: (texto) => { process.stdout.write(texto); },
    escribirError: (texto) => { process.stderr.write(texto); },
  }, advertidas, limitesGenerales);
}

if (import.meta.main) {
  // H-6: fuera de Windows, el almacén, la base y sus -wal/-shm nacen solo para el usuario (0700/0600).
  if (process.platform !== "win32") process.umask(0o077);
  process.stdout.on("error", (error: NodeJS.ErrnoException) => {
    if (error.code !== "EPIPE") throw error;
  });
  const argumentos = process.argv.slice(2);
  process.exitCode = ejecutarDesdeProceso(argumentos, await cargarWeb(argumentos));
}
