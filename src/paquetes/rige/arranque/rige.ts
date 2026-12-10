#!/usr/bin/env bun
import { resolve } from "node:path";
import { ConfiguracionSistema } from "../adaptadores/sistema/configuracion";
import { ExistenciaSistema } from "../adaptadores/sistema/existencia";
import { EntornoLecturaSistema } from "../adaptadores/sistema/entorno-lectura";
import { ObservadorEntradasSistema } from "../adaptadores/sistema/observador-entradas";
import { RelojSistema } from "../adaptadores/sistema/reloj";
import { AlmacenSqlite } from "../adaptadores/almacen-sqlite/esquema";
import { RepositorioResolucionesSqlite } from "../adaptadores/almacen-sqlite/resoluciones";
import { adaptadorOpenCode } from "@rige/opencode/adaptador";
import { advertidas, limitesGenerales } from "@rige/opencode/reglas";
import { versionSoportada } from "@rige/opencode/descriptor";
import { RegistroAdaptadores } from "../aplicacion/registro-adaptadores";
import { ServicioRige } from "../aplicacion/servicio";
import { versionRige } from "../aplicacion/respuestas/estado";
import { iniciarServidor } from "../interfaces/web/servidor";
import { colorEnCanal, ejecutarCli, type CasosUsoCli } from "../interfaces/cli/ejecutar";
import type { MedicionAnalisis } from "../aplicacion/casos-uso/analizar-proyecto";

const hogar = (process.platform === "win32" ? process.env.USERPROFILE || process.env.HOME : process.env.HOME) || undefined;
const depurar = process.argv.includes("--depurar");

process.stdout.on("error", (error: NodeJS.ErrnoException) => {
  if (error.code !== "EPIPE") throw error;
});

const adaptadores = new RegistroAdaptadores().registrar(
  adaptadorOpenCode,
  { advertidas, limitesGenerales, agentePorDefecto: "build", etiquetaHerramienta: `OpenCode ${versionSoportada}` },
  true,
);

const configuracion = new ConfiguracionSistema({
  entorno: process.env,
  plataforma: process.platform,
  rutaArchivo: resolve(import.meta.dir, "../../../rige.env"),
});

const entorno = new EntornoLecturaSistema({ entorno: process.env, plataforma: process.platform });
const existencia = new ExistenciaSistema();
const reloj = new RelojSistema();
const observador = new ObservadorEntradasSistema({ reloj, plataforma: process.platform });

function registrarErrorWeb(solicitud: Request, error: unknown): void {
  let ruta = "/";
  try {
    ruta = new URL(solicitud.url).pathname;
  } catch { /* ruta ilegible */ }
  const detalle = error instanceof Error ? (depurar && error.stack ? error.stack : error.message) : String(error);
  process.stderr.write(`[rige-web] 500 ${solicitud.method} ${ruta}: ${detalle}\n`);
}

function crearServicio(): ServicioRige {
  return new ServicioRige({
    adaptadores,
    entorno,
    configuracion,
    existencia,
    reloj,
    observador,
    crearAlmacen: (directorio, lectura) => new AlmacenSqlite(directorio, lectura),
    crearRepositorio: (directorio, lectura, almacen, limites) => new RepositorioResolucionesSqlite(
      directorio,
      lectura,
      versionRige,
      almacen instanceof AlmacenSqlite ? almacen : undefined,
      limites,
    ),
  });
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
        reloj,
        hogar,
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

const presentacion = adaptadores.principal().presentacion;

process.exitCode = ejecutarCli(process.argv.slice(2), ensamblar, {
  versionHerramienta: versionSoportada,
  esConsola: process.stdout.isTTY === true,
  ancho: process.stdout.columns,
  colorHabilitado: colorEnCanal(process.stdout.isTTY === true, process.env),
  colorErrorHabilitado: colorEnCanal(process.stderr.isTTY === true, process.env),
  carpetaActual: process.cwd(),
  ...(hogar !== undefined ? { hogar } : {}),
  escribirSalida: (texto) => { process.stdout.write(texto); },
  escribirError: (texto) => { process.stderr.write(texto); },
}, presentacion.advertidas, presentacion.limitesGenerales);
