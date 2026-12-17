import { versionEsquemaSalida } from "../aplicacion/respuestas";
import type { RespuestaAdvertencia, RespuestaTiempos } from "../aplicacion/respuestas";
import type { MedicionAnalisis } from "../aplicacion/analisis";
import { parseArgs } from "node:util";
import { versionRige } from "../aplicacion/respuestas";
import { ayuda } from "./ayuda";
import { normalizarAncho, codigosAnsi, pintar, seguro, type ContextoPresentacion } from "./texto/index";
import { definicionOpciones, subcomandos, ordenFaltaSubcomando, esErrorInterpretacion, type CasosUsoCli } from "./subcomandos";
import { sugerir } from "./sugerencias";

export type { CasosUsoCli };

export function colorEnCanal(
  esTty: boolean,
  entorno: Readonly<Record<string, string | undefined>>
): boolean {
  if (entorno.NO_COLOR !== undefined) return false;
  if (entorno.TERM === "dumb") return false;
  const force = entorno.FORCE_COLOR;
  if (force !== undefined && force !== "" && force !== "0") return true;
  return esTty;
}

export interface CanalesCli {
  readonly versionHerramienta?: string;
  readonly esConsola?: boolean;
  readonly ancho?: number | undefined;
  readonly colorHabilitado?: boolean;
  readonly colorErrorHabilitado?: boolean;
  readonly carpetaActual?: string;
  readonly hogar?: string;
  escribirSalida(texto: string): void;
  escribirError(texto: string): void;
}

const opcionesReconocidas: readonly string[] = Object.keys(definicionOpciones);
const opcionesConValor = new Set(
  Object.entries(definicionOpciones)
    .filter(([, def]) => def.type === "string")
    .map(([nombre]) => nombre)
);
const tokensNoConsumibles = new Set(["--json", "--texto", "--"]);
const opcionesVersionPermitidas = new Set(["--version", "-v", "-V", "--json", "--texto"]);

function normalizarObjetivo(argumentos: readonly string[]): string[] {
  const salida: string[] = [];
  for (let i = 0; i < argumentos.length; i++) {
    const arg = argumentos[i]!;
    if (arg === "--") {
      salida.push(...argumentos.slice(i));
      break;
    }
    if (arg === "--objetivo" && i + 1 < argumentos.length && argumentos[i + 1]!.startsWith("-")) {
      salida.push(`--objetivo=${argumentos[i + 1]!}`);
      i++;
      continue;
    }
    salida.push(arg);
  }
  return salida;
}

function escanearBanderas(argumentos: readonly string[]): {
  readonly json: boolean;
  readonly texto: boolean;
  readonly ayuda: boolean;
  readonly version: boolean;
} {
  let json = false;
  let texto = false;
  let pidioAyuda = false;
  let version = false;
  for (let i = 0; i < argumentos.length; i++) {
    const arg = argumentos[i]!;
    if (arg === "--") break;
    if (arg === "--json") json = true;
    else if (arg === "--texto") texto = true;
    else if (arg === "--help" || arg === "-h") pidioAyuda = true;
    else if (arg === "--version" || arg === "-v" || arg === "-V") version = true;
    else if (
      arg.startsWith("--") &&
      !arg.includes("=") &&
      opcionesConValor.has(arg.slice(2)) &&
      i + 1 < argumentos.length &&
      (arg === "--objetivo" || !tokensNoConsumibles.has(argumentos[i + 1]!))
    ) {
      // K-4: el token siguiente es el valor (o su ausencia, que parseArgs rechaza con codigo 2);
      // nunca se interpreta como -h/--help/--version. --json, --texto y -- conservan su efecto.
      i++;
    }
  }
  return { json, texto, ayuda: pidioAyuda, version };
}

function opcionesAdmitidas(sub: (typeof subcomandos)[number]): readonly string[] {
  return [
    ...sub.opciones,
    "json",
    "texto",
    "depurar",
    ...(sub.consultaProyecto ? ["tiempos"] : []),
  ];
}

function sugerirOpcion(nombre: string, sub?: (typeof subcomandos)[number]): string | undefined {
  const base = sub ? opcionesAdmitidas(sub) : ["json", "texto", "depurar"];
  const candidata = sugerir(nombre, [...base, "help", "version"]);
  return candidata === undefined ? undefined : `--${candidata}`;
}

function sugerirSubcomando(comando: string): string | undefined {
  return sugerir(comando, [...subcomandos.map(s => s.nombre), "help"]);
}

function pista(codigo: string, colorError: boolean, subcomando?: string): string {
  if (codigo === "almacen-sin-esquema") {
    return `Probá: ${pintar("pista", "rige esquema", { colorHabilitado: colorError })}\n`;
  }
  if (codigo === "agente-sin-declaraciones") {
    return `Probá: ${pintar("pista", "rige agentes", { colorHabilitado: colorError })}\n`;
  }
  if (codigo === "entrada-ilegible") {
    return `Probá: ${pintar("pista", "rige hallazgos", { colorHabilitado: colorError })}\n`;
  }
  if (codigo === "puerto-ocupado") {
    return `Probá: definí ${pintar("pista", "RIGE_PUERTO", { colorHabilitado: colorError })} con otro puerto libre\n`;
  }
  if (codigo === "resolucion-inexistente" || codigo === "analisis-insuficientes") {
    return `Probá: ${pintar("pista", "rige recientes", { colorHabilitado: colorError })}\n`;
  }
  if (codigo === "argumentos-invalidos") {
    const cmd = subcomando ? `rige ${seguro(subcomando)} --help` : "rige --help";
    return `Probá: ${pintar("pista", cmd, { colorHabilitado: colorError })}\n`;
  }
  return "";
}

/** Reescrituras del mensaje al modo texto; el `mensaje` del JSON no cambia. */
export const reescriturasTexto: readonly {
  readonly codigo: string;
  readonly patron: string | RegExp;
  readonly reemplazo: string;
}[] = [
  { codigo: "resolucion-inexistente", patron: "la resolución", reemplazo: "el análisis" },
  { codigo: "resoluciones-de-otro-proyecto", patron: "Las resoluciones", reemplazo: "Los análisis" },
  { codigo: "agente-sin-declaraciones", patron: /^El agente (.+) no tiene declaraciones\.$/, reemplazo: 'No existe el agente "$1".' },
  { codigo: "almacen-sin-esquema", patron: " Ejecute bun run esquema.", reemplazo: "" },
  { codigo: "almacen-sin-esquema", patron: " Muévalo o bórrelo y ejecute bun run esquema.", reemplazo: " Movelo o borralo." },
];

function mensajeErrorTexto(codigo: string, mensaje: string): string {
  return reescriturasTexto
    .filter(r => r.codigo === codigo)
    .reduce((texto, r) => texto.replace(r.patron, r.reemplazo), mensaje);
}

function escribirError(
  canales: CanalesCli,
  error: {
    readonly codigo: string;
    readonly mensaje: string;
    readonly mensajeTexto?: string | undefined;
    readonly stack?: string | undefined;
    readonly sugerencia?: string | undefined;
    readonly subcomando?: string | undefined;
  },
  contexto: ContextoPresentacion,
  colorError: boolean
): void {
  if (contexto.formato === "texto") {
    const rotulo = colorError ? `\x1b[${codigosAnsi.pista};${codigosAnsi.denegada}mError:\x1b[0m` : "Error:";
    const sug = error.sugerencia ? pintar("pista", seguro(error.sugerencia), { colorHabilitado: colorError }) : "";
    const sugerencia = error.sugerencia ? `¿Quisiste decir ${sug}?\n` : "";
    const mensaje = seguro(error.mensajeTexto ?? mensajeErrorTexto(error.codigo, error.mensaje));
    const traza = error.stack ? error.stack.split(/\r?\n/).map(seguro).join("\n") + "\n" : "";
    canales.escribirError(`${rotulo} ${mensaje}\n${sugerencia}${pista(error.codigo, colorError, error.subcomando)}${traza}`);
    return;
  }
  const errorJson = { codigo: error.codigo, mensaje: error.mensaje, ...(error.stack ? { stack: error.stack } : {}) };
  canales.escribirError(JSON.stringify({ esquema: versionEsquemaSalida, error: errorJson }) + "\n");
}

function argumentosInvalidos(
  canales: CanalesCli,
  mensaje: string,
  contexto: ContextoPresentacion,
  colorError: boolean,
  sugerencia?: string,
  mensajeTexto?: string,
  subcomando?: string
): number {
  escribirError(canales, { codigo: "argumentos-invalidos", mensaje, mensajeTexto, sugerencia, subcomando }, contexto, colorError);
  return 2;
}

interface ConAvisos {
  readonly declaraciones: readonly string[];
  readonly reglas: Readonly<Record<string, string>>;
}

function tieneAvisos(valor: unknown): valor is ConAvisos {
  if (typeof valor !== "object" || valor === null) return false;
  if (!("declaraciones" in valor) || !("reglas" in valor)) return false;
  return Array.isArray(valor.declaraciones)
    && typeof valor.reglas === "object" && valor.reglas !== null;
}

type EmitirInvalidos = (
  mensaje: string,
  sugerencia?: string,
  mensajeTexto?: string,
  subcomando?: string
) => number;

function resolverAyuda(
  argumentos: readonly string[],
  canales: CanalesCli,
  invalidos: EmitirInvalidos
): number {
  const argsAyuda = argumentos[0] === "help" ? argumentos.slice(1) : argumentos;
  const parseadoAyuda = parseArgs({
    args: [...argsAyuda],
    options: { ...definicionOpciones, help: { type: "boolean", short: "h" } },
    strict: false,
    allowPositionals: true,
  });
  const primero = parseadoAyuda.positionals[0];
  if (primero !== undefined && !subcomandos.some(s => s.nombre === primero)) {
    return invalidos(`Subcomando desconocido: ${primero}.`, sugerirSubcomando(primero));
  }
  canales.escribirSalida(ayuda(primero, canales.versionHerramienta));
  return 0;
}

function resolverVersion(
  argumentos: readonly string[],
  json: boolean,
  canales: CanalesCli,
  contexto: ContextoPresentacion,
  colorError: boolean,
  invalidos: EmitirInvalidos
): number {
  const tokenInvalido = argumentos.find(arg => !opcionesVersionPermitidas.has(arg));
  if (tokenInvalido !== undefined) {
    if (tokenInvalido.startsWith("-")) {
      const nombre = tokenInvalido.replace(/^--?/, "").split("=")[0]!;
      const mensajeTexto = opcionesReconocidas.includes(nombre)
        ? `--version no admite ${tokenInvalido}.`
        : `Opción desconocida: ${tokenInvalido}.`;
      return invalidos(
        `Opción desconocida o no válida con --version: ${tokenInvalido}.`,
        sugerirOpcion(nombre),
        mensajeTexto,
      );
    }
    return invalidos(`Argumentos inválidos: ${argumentos.join(" ")}.`);
  }
  const versionHerramienta = canales.versionHerramienta;
  if (versionHerramienta === undefined) {
    escribirError(canales, { codigo: "interno", mensaje: "Falla interna de RIGE." }, contexto, colorError);
    return 70;
  }
  canales.escribirSalida(
    json
      ? JSON.stringify({ esquema: versionEsquemaSalida, versionRige, versionHerramienta }) + "\n"
      : `RIGE ${versionRige} · OpenCode ${versionHerramienta}\n`,
  );
  return 0;
}

function parsearOpcionesEstricto(
  argumentos: readonly string[],
  invalidos: EmitirInvalidos
) {
  const argsParseo = normalizarObjetivo(argumentos);
  const parsearEstricto = () => parseArgs({
    args: argsParseo,
    options: definicionOpciones,
    strict: true,
    allowPositionals: true,
  });
  try {
    return { exito: true as const, opciones: parsearEstricto() };
  } catch (fallaParse) {
    const noEstricto = parseArgs({
      args: argsParseo,
      options: definicionOpciones,
      strict: false,
      allowPositionals: true,
    });
    const posicional = noEstricto.positionals[0];
    const sub = posicional ? subcomandos.find(s => s.nombre === posicional) : undefined;
    let sugerencia: string | undefined;
    for (const nombre of Object.keys(noEstricto.values)) {
      if (!opcionesReconocidas.includes(nombre)) {
        sugerencia = sugerirOpcion(nombre, sub);
        if (sugerencia !== undefined) break;
      }
    }
    const codigoParse = fallaParse instanceof Error && "code" in fallaParse ? fallaParse.code : undefined;
    const opcionEnMensaje = fallaParse instanceof Error ? fallaParse.message.match(/--?[a-zA-Z0-9-]+/)?.[0] : undefined;
    let mensajeTexto: string | undefined;
    if (codigoParse === "ERR_PARSE_ARGS_UNKNOWN_OPTION" && opcionEnMensaje) {
      mensajeTexto = `Opción desconocida: ${opcionEnMensaje}.`;
    } else if (codigoParse === "ERR_PARSE_ARGS_INVALID_OPTION_VALUE" && opcionEnMensaje) {
      mensajeTexto = fallaParse instanceof Error && fallaParse.message.includes("does not take an argument")
        ? `${opcionEnMensaje} no admite valor.`
        : `Falta el valor de ${opcionEnMensaje}.`;
    }
    return {
      exito: false as const,
      codigo: invalidos(`Argumentos inválidos: ${argumentos.join(" ")}.`, sugerencia, mensajeTexto, sub?.nombre),
    };
  }
}

function emitirAdvertenciasYTiempos(
  canales: CanalesCli,
  contexto: ContextoPresentacion,
  colorError: boolean,
  advertencias: readonly RespuestaAdvertencia[],
  medicion: { readonly medir: boolean; readonly inicio: number; readonly inicioConsulta: number; readonly lectura: number | undefined; readonly finConsulta: number; readonly inicioSalida: number; readonly finSalida: number }
): void {
  const avisoRotulo = pintar("pregunta", "Advertencia:", { colorHabilitado: colorError });
  for (const advertencia of advertencias) {
    canales.escribirError(
      contexto.formato === "json"
        ? JSON.stringify(advertencia) + "\n"
        : `${avisoRotulo} ${seguro(advertencia.advertencia.mensaje)}\n`,
    );
  }
  if (medicion.medir && medicion.lectura !== undefined) {
    const respuesta: RespuestaTiempos = {
      esquema: versionEsquemaSalida,
      tiempos: {
        arranqueMs: medicion.inicioConsulta - medicion.inicio,
        lecturaMs: medicion.lectura - medicion.inicioConsulta,
        resolucionMs: medicion.finConsulta - medicion.lectura,
        salidaMs: medicion.finSalida - medicion.inicioSalida,
        totalMs: performance.now() - medicion.inicio,
      },
    };
    canales.escribirError(JSON.stringify(respuesta) + "\n");
  }
}

export function ejecutarCli(
  argumentos: readonly string[],
  ensamblar: (medicion?: MedicionAnalisis) => CasosUsoCli,
  canales: CanalesCli,
  advertidas: readonly string[] = [],
  limitesGenerales: readonly string[] = []
): number {
  const inicio = performance.now();
  const banderas = escanearBanderas(argumentos);
  const { json, texto } = banderas;
  const colorError = canales.colorErrorHabilitado === true;
  const contexto: ContextoPresentacion = {
    formato: json ? "json" : texto || canales.esConsola === true ? "texto" : "json",
    ancho: normalizarAncho(canales.ancho),
    esConsola: canales.esConsola === true,
    colorHabilitado: canales.colorHabilitado === true,
    todo: false,
    proyectoDesdeCarpetaActual: false,
    hogar: canales.hogar,
    limitesGenerales: new Set(limitesGenerales),
  };
  const invalidos: EmitirInvalidos = (mensaje, sugerencia, mensajeTexto, subcomando) =>
    argumentosInvalidos(canales, mensaje, contexto, colorError, sugerencia, mensajeTexto, subcomando);
  if (json && texto) return invalidos("--json y --texto son excluyentes.");
  if (argumentos[0] === "help" || banderas.ayuda) {
    return resolverAyuda(argumentos, canales, invalidos);
  }
  if (banderas.version) {
    return resolverVersion(argumentos, json, canales, contexto, colorError, invalidos);
  }

  const parseo = parsearOpcionesEstricto(argumentos, invalidos);
  if (!parseo.exito) return parseo.codigo;
  const opciones = parseo.opciones;

  const posicionales = opciones.positionals;
  if (posicionales.length === 0) {
    if (contexto.formato === "texto") { canales.escribirError(ayuda(undefined, canales.versionHerramienta)); return 2; }
    return invalidos(`Falta el subcomando ${ordenFaltaSubcomando.join(" o ")}.`);
  }
  if (posicionales.length > 1) {
    const conocido = subcomandos.find(s => s.nombre === posicionales[0])?.nombre;
    return invalidos(`Posicionales inválidos: ${posicionales.join(" ")}.`, undefined, undefined, conocido);
  }
  const comando = posicionales[0]!;
  const sub = subcomandos.find(s => s.nombre === comando);
  if (!sub) {
    return invalidos(`Subcomando desconocido: ${comando}.`, sugerirSubcomando(comando));
  }
  const admitidas = opcionesAdmitidas(sub);
  for (const nombre of Object.keys(opciones.values)) {
    if (!admitidas.includes(nombre)) {
      return invalidos(`${comando} no admite --${nombre}.`, sugerirOpcion(nombre, sub), undefined, sub.nombre);
    }
  }
  const interpretado = sub.interpretar({ valores: opciones.values, carpetaActual: canales.carpetaActual });
  if (esErrorInterpretacion(interpretado)) {
    return invalidos(interpretado.json, undefined, interpretado.texto, sub.nombre);
  }

  try {
    const medir = opciones.values.tiempos === true;
    let finLectura: number | undefined;
    const medicion: MedicionAnalisis | undefined = medir ? { finalizarLectura() {
      if (finLectura !== undefined) throw new Error("La lectura ya fue medida.");
      finLectura = performance.now();
    } } : undefined;
    const casos = ensamblar(medicion);
    const inicioConsulta = performance.now();
    const resultado = sub.ejecutar(casos, interpretado);
    const finConsulta = performance.now();
    if (!resultado.exito) {
      escribirError(canales, resultado.error, contexto, colorError);
      return 1;
    }
    const advertencias: RespuestaAdvertencia[] = [];
    if (sub.consultaProyecto && tieneAvisos(resultado.valor)) {
      for (const codigo of resultado.valor.declaraciones) {
        if (!advertidas.includes(codigo)) continue;
        const mensaje = resultado.valor.reglas[codigo];
        if (mensaje === undefined) throw new Error(`Falta la plantilla de ${codigo}.`);
        advertencias.push({ esquema: versionEsquemaSalida, advertencia: { codigo, mensaje } });
      }
    }
    if (medir && finLectura === undefined) throw new Error("El caso de uso no informo el limite de lectura.");
    const lectura = finLectura;
    const inicioSalida = performance.now();
    const advertidasEmitidas = contexto.formato === "texto"
      ? new Set(advertencias.map(a => a.advertencia.codigo))
      : undefined;
    const presentacion: ContextoPresentacion = {
      ...contexto,
      todo: opciones.values.todo === true,
      proyectoDesdeCarpetaActual: opciones.values.proyecto === undefined,
      explicar: opciones.values.explicar === true,
      agente: typeof opciones.values.agente === "string" ? opciones.values.agente : undefined,
      proyecto: typeof resultado.valor === "object" && resultado.valor !== null && "proyecto" in resultado.valor && typeof resultado.valor.proyecto === "string"
        ? resultado.valor.proyecto
        : undefined,
      ...(advertidasEmitidas ? { advertidasEmitidas } : {}),
    };
    canales.escribirSalida(contexto.formato === "json" ? JSON.stringify(resultado.valor) + "\n" : sub.renderizar(resultado.valor, presentacion));
    const finSalida = performance.now();
    emitirAdvertenciasYTiempos(canales, contexto, colorError, advertencias, {
      medir,
      inicio,
      inicioConsulta,
      lectura,
      finConsulta,
      inicioSalida,
      finSalida,
    });
    return sub.codigoSalida ? sub.codigoSalida(resultado.valor, interpretado) : 0;
  } catch (falla) {
    const error = {
      codigo: "interno", mensaje: "Falla interna de RIGE.",
      ...(opciones.values.depurar && falla instanceof Error ? { stack: falla.stack } : {}),
    };
    escribirError(canales, error, contexto, colorError);
    return 70;
  }
}
