import type { RespuestaPermiso, RespuestaValores } from "../../aplicacion/respuestas";
import { rolEfecto } from "../presentacion/roles";
import { rutaVisible } from "../presentacion/rutas";
import {
  decisionTexto as efecto,
  efectoRegla,
  motivoNoResolucion,
  nombreVia,
  origenImplicito,
  origenNativo,
} from "../presentacion/vocabulario";
import {
  atenuar,
  codigosAnsi,
  estadoAnsiAlFinal,
  longitud,
  pintar,
  pintarFragmentos,
  quitarAnsi,
  recortar,
  seguro,
  type CeldaTabla,
  type Fragmento,
} from "./ansi";
import { normalizarAncho, tabla, type ConfiguracionTabla, type Linea } from "./tabla";

export {
  atenuar,
  codigosAnsi,
  longitud,
  normalizarAncho,
  pintar,
  pintarFragmentos,
  quitarAnsi,
  recortar,
  seguro,
  tabla,
  type CeldaTabla,
  type ConfiguracionTabla,
  type Fragmento,
  type Linea,
};

export interface ContextoPresentacion {
  readonly formato: "json" | "texto";
  readonly ancho: number;
  readonly esConsola: boolean;
  readonly colorHabilitado: boolean;
  readonly todo: boolean;
  readonly proyectoDesdeCarpetaActual: boolean;
  readonly explicar?: boolean;
  readonly agente?: string | undefined;
  readonly proyecto?: string | undefined;
  readonly hogar?: string | undefined;
  readonly limitesGenerales: ReadonlySet<string>;
  readonly advertidasEmitidas?: ReadonlySet<string>;
}

export type Declaracion = RespuestaValores["valores"][number]["rastro"]["determinante"];

export const nombre = (ruta: string): string =>
  ruta.replaceAll("\\", "/").split("/").filter(Boolean).at(-1) ?? ruta;

export const valor = (dato: unknown): string =>
  seguro(typeof dato === "string" ? dato : JSON.stringify(dato));

export const ancho = (c: ContextoPresentacion): number => normalizarAncho(c.ancho);

export const conProyecto = (
  r: { readonly proyecto: string },
  c: ContextoPresentacion,
): ContextoPresentacion => ({ ...c, proyecto: c.proyecto ?? r.proyecto });

export function lineasIncompleta(
  r: { readonly incompleta: boolean; readonly motivos: readonly string[]; readonly reglas: Readonly<Record<string, string>> },
  c: ContextoPresentacion,
): string[] {
  return r.incompleta
    ? [`${pintar("pregunta", "Análisis incompleto:", c)} ${r.motivos.map(m => seguro(motivoNoResolucion(m, r.reglas))).join(", ")}`]
    : [];
}

export interface OpcionesTerminar {
  readonly pieJson?: boolean;
}

export function unirBloques(bloques: readonly (readonly Linea[])[]): Linea[] {
  const salida: Linea[] = [];
  for (const bloque of bloques) {
    if (bloque.length === 0) continue;
    if (salida.length > 0) salida.push("");
    salida.push(...bloque);
  }
  return salida;
}

const origenesProtegidos = [
  ...[
    "nativa-general",
    "nativa-agente",
    "nativa-final",
    "denegacion-subagente",
  ].map(origenNativo),
  origenImplicito(),
];
const efectosProtegidos = ["allow", "ask", "deny"].flatMap(e => [efecto(e), `→ ${efectoRegla(e)}`]);
const protegidosBase = [...new Set([...origenesProtegidos, ...efectosProtegidos, efecto(null)])].filter(s => s.includes(" "));

export const esAvisoVisible = (codigo: string, c: ContextoPresentacion): boolean =>
  !c.advertidasEmitidas?.has(codigo) && (Boolean(c.explicar) || !c.limitesGenerales.has(codigo));

export function recortarConPrefijo(
  prefijo: string,
  texto: string,
  limite: number,
  sangria = 0,
): string {
  return `${prefijo}${recortar(texto, Math.max(1, limite - sangria - longitud(prefijo)))}`;
}

export function envolverLinea(
  linea: string,
  anchoLimite: number,
  protegidos: readonly string[],
): string[] {
  const plana = quitarAnsi(linea);
  if (longitud(plana) <= anchoLimite) return [linea];
  const mapaIndices: number[] = [];
  for (let i = 0; i < linea.length; i++) {
    if (linea[i] === "\x1b" && linea[i + 1] === "[") {
      const fin = linea.indexOf("m", i + 2);
      if (fin !== -1) {
        i = fin;
        continue;
      }
    }
    mapaIndices.push(i);
  }
  const rangos: { inicio: number; fin: number }[] = [];
  for (const texto of protegidos) {
    for (let inicio = plana.indexOf(texto); inicio !== -1; inicio = plana.indexOf(texto, inicio + texto.length)) {
      rangos.push({ inicio, fin: inicio + texto.length });
    }
  }
  const espaciosProtegidos = new Set<number>();
  for (let i = 0; i < plana.length; i++) {
    if (plana[i] === " " && rangos.some(r => i >= r.inicio && i < r.fin)) {
      espaciosProtegidos.add(mapaIndices[i]!);
    }
  }
  const palabras: string[] = [];
  let inicio = 0;
  for (let i = 0; i <= linea.length; i++) {
    if (i === linea.length || (linea[i] === " " && !espaciosProtegidos.has(i))) {
      if (i > inicio) palabras.push(linea.slice(inicio, i));
      inicio = i + 1;
    }
  }
  const prefijo = linea.match(/^ +/)?.[0] ?? "";
  const longitudPrefijo = longitud(prefijo);
  const sangria = `${prefijo}  `;
  const longitudSangria = longitud(sangria);
  const partes: string[] = [];
  let actual = prefijo;
  for (const palabra of palabras) {
    const largoActual = longitud(quitarAnsi(actual));
    const largoPalabra = longitud(quitarAnsi(palabra));
    const separador = largoActual > longitudPrefijo ? 1 : 0;
    if (largoActual > longitudPrefijo && largoActual + separador + largoPalabra > anchoLimite) {
      const ansiActivo = estadoAnsiAlFinal(actual);
      partes.push(ansiActivo ? `${actual}\x1b[0m` : actual);
      const nuevaSangria = longitudSangria + largoPalabra <= anchoLimite ? sangria : "";
      actual = `${nuevaSangria}${ansiActivo ?? ""}${palabra}`;
    } else {
      actual += (separador ? " " : "") + palabra;
    }
  }
  return [...partes, actual];
}

export function terminar(
  lineas: readonly Linea[],
  c: ContextoPresentacion,
  indivisibles: readonly string[] = [],
  opciones: OpcionesTerminar = {},
): string {
  const anchoLimite = ancho(c);
  const protegidos = [...new Set([...indivisibles, ...protegidosBase])].filter(s => s.includes(" "));

  const conPie: readonly Linea[] = opciones.pieJson === false
    ? lineas
    : [
        ...lineas,
        ...(lineas.length > 0 && lineas.at(-1) !== "" ? [""] : []),
        pintar("estructura", "Respuesta completa: --json", c),
      ];

  return conPie
    .flatMap(linea => typeof linea === "string" ? envolverLinea(linea, anchoLimite, protegidos) : [linea.tabla])
    .join("\n") + "\n";
}

export function proyecto(
  r: { readonly proyecto: string; readonly agente?: string },
  c: ContextoPresentacion,
): string[] {
  const encAgente = r.agente === undefined ? [] : [`Agente: ${seguro(r.agente)}`];
  const sufijoCarpeta = c.proyectoDesdeCarpetaActual ? " (carpeta actual)" : "";
  const encProyecto = `Proyecto: ${seguro(nombre(r.proyecto))}${sufijoCarpeta}`;
  return [...encAgente, encProyecto];
}

export function ubicacionFragmentos(
  d: Declaracion | null,
  origen?: RespuestaPermiso["cadena"][number]["origen"],
  c?: Pick<ContextoPresentacion, "proyecto" | "hogar">,
): readonly Fragmento[] {
  const o = d?.origen ?? origen;
  if (o === undefined) return [{ texto: "sin archivo" }];
  if (o.tipo === "nativo") {
    return [{ texto: origenNativo(o.regla), rol: "nativo" }];
  }
  if (o.tipo === "implicito") {
    return [{ texto: origenImplicito(), rol: "nativo" }];
  }
  if (o.tipo !== "declarado") return [{ texto: `${o.tipo}: ${seguro(o.regla)}` }];
  const ref = d?.referencia === null || d?.referencia === undefined
    ? "sin archivo"
    : seguro(rutaVisible(d.referencia, c?.proyecto, c?.hogar));
  const loc: Fragmento = { texto: `${ref}:${o.posicion.linea}:${o.posicion.columna}`, rol: "declarado" };
  return d?.via ? [loc, { texto: ` (${seguro(nombreVia(d.via))})` }] : [loc];
}

export function ubicacion(
  d: Declaracion | null,
  origen?: RespuestaPermiso["cadena"][number]["origen"],
  c?: Pick<ContextoPresentacion, "proyecto" | "hogar"> & Partial<Pick<ContextoPresentacion, "colorHabilitado">>,
): string {
  const ctxColor = { colorHabilitado: c?.colorHabilitado === true };
  return ubicacionFragmentos(d, origen, c)
    .map(f => f.rol ? pintar(f.rol, f.texto, ctxColor) : f.texto)
    .join("");
}

export function referencias(
  declaraciones: readonly (Declaracion | null)[],
  c?: Pick<ContextoPresentacion, "proyecto" | "hogar">,
): string[] {
  const sinColor = { proyecto: c?.proyecto, hogar: c?.hogar, colorHabilitado: false };
  return declaraciones.flatMap(d => d === null ? [] : [
    ubicacion(d, undefined, sinColor),
    ...(d.referencia ? [seguro(d.referencia), seguro(rutaVisible(d.referencia, c?.proyecto, c?.hogar)), seguro(nombre(d.referencia))] : []),
  ]);
}

export function limites(
  r: { readonly declaraciones: readonly string[]; readonly reglas: Readonly<Record<string, string>> },
  c: ContextoPresentacion,
): string[] {
  return r.declaraciones
    .filter(codigo => esAvisoVisible(codigo, c))
    .map(codigo => `${pintar("pregunta", "Aviso:", c)} ${seguro(motivoNoResolucion(codigo, r.reglas))}`);
}

export function noResueltas(
  rutas: RespuestaValores["noResueltas"],
  reglas: Readonly<Record<string, string>> = {},
): string[] {
  return rutas.map(r => `No resuelta: ${seguro(r.ruta.join("."))}: ${seguro(motivoNoResolucion(r.regla, reglas))}`);
}

export function regla(
  r: RespuestaPermiso["cadena"][number],
  base: 0 | 1 = 0,
  c?: Pick<ContextoPresentacion, "proyecto" | "hogar"> & Partial<Pick<ContextoPresentacion, "colorHabilitado">>,
  destacar?: "rige" | "desplazado",
): string {
  const ctxColor = { colorHabilitado: c?.colorHabilitado === true };
  const num = r.indice + (base === 0 ? 1 : 0);
  const sujeto = seguro(r.sujeto);
  const patron = seguro(r.patron);
  const ef = efectoRegla(r.efecto);
  const ubi = ubicacion(r.declaracion, r.origen, c);
  const numTexto = pintar(destacar ?? "estructura", `#${num}`, ctxColor);
  const cuerpo = destacar ? pintar(destacar, `${sujeto} ${patron}`, ctxColor) : `${sujeto} ${patron}`;
  const efTexto = pintar(rolEfecto(r.efecto), `→ ${ef}`, ctxColor);
  return `${numTexto} ${cuerpo} ${efTexto} · ${ubi}`;
}
