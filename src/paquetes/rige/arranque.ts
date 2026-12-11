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
import { versionRige } from "./aplicacion/respuestas";
import { ServicioRige } from "./aplicacion/servicio";
import { iniciarServidor } from "./web/servidor";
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

export function ejecutarDesdeProceso(argumentos: readonly string[] = process.argv.slice(2)): number {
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
        const web = servicio.casosWeb();
        if (!web.exito) return web;
        const iniciado = iniciarServidor(web.valor.puerto, web.valor.casos, {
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
  process.stdout.on("error", (error: NodeJS.ErrnoException) => {
    if (error.code !== "EPIPE") throw error;
  });
  process.exitCode = ejecutarDesdeProceso();
}
