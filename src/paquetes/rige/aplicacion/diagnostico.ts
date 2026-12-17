import {
  detectarPatronCredencial,
  redactarCredencial,
  type HallazgoPatronCredencial,
} from "@rige/contratos/credenciales";
import type {
  Adaptador,
  ContextoConsulta,
  LecturaEntrada,
  ObservacionVia,
  ValorJson,
  ValorSustituido,
  ViaUbicada,
} from "../dominio/contrato/adaptador";
import type { EntornoLectura } from "../dominio/contrato/entorno";
import {
  detectarEntradas,
  detectarReferencias,
  detectarReglasSinEfecto,
  ordenarHallazgos,
  type EntradaAnalizada,
} from "../dominio/hallazgos/detectar";
import { explicarHallazgo } from "../dominio/hallazgos/explicar";
import { leerVia } from "../dominio/resolucion/leer-via";
import { resolverDesdeLecturas } from "../dominio/resolucion/resolver";
import { resumirEntradas } from "../dominio/resolucion/resumen-entradas";
import type { EntradaLeida } from "../dominio/resolucion/tipos";
import type { Resultado } from "../dominio/resultado";
import {
  compararTexto,
  plantillasDe,
  prepararProyecto,
  type DependenciasAnalisis,
  type MedicionAnalisis,
} from "./analisis";
import { errorDesdeAnalisis, type ErrorUso } from "./errores";
import {
  localizacion,
  versionEsquemaSalida,
  type CredencialDetectada,
  type RespuestaCredenciales,
  type RespuestaEntradas,
  type RespuestaHallazgos,
} from "./respuestas";

export type ConsultarEntradas = (proyecto: string) => Resultado<RespuestaEntradas, ErrorUso>;
export type ConsultarHallazgos = (
  proyecto: string,
  opciones?: { readonly explicar?: boolean },
) => Resultado<RespuestaHallazgos, ErrorUso>;
export type ConsultarCredenciales = (proyecto: string) => Resultado<RespuestaCredenciales, ErrorUso>;
export { detectarPatronCredencial, redactarCredencial, type HallazgoPatronCredencial };

export interface ResultadoLecturaEntradas {
  readonly entradas: readonly EntradaLeida[];
  readonly huellas: readonly (string | null)[];
  readonly analizadas: readonly EntradaAnalizada[];
  readonly lecturas: readonly LecturaEntrada[];
  readonly sustituciones: readonly ValorSustituido[];
}

export function leerEntradas<C extends ContextoConsulta>(
  adaptador: Adaptador<C>,
  entorno: EntornoLectura,
  vias: readonly ViaUbicada[],
  contexto: C,
  medicion?: MedicionAnalisis,
): Resultado<ResultadoLecturaEntradas, ErrorUso> {
  const analizadas: EntradaAnalizada[] = [];
  const lecturas: LecturaEntrada[] = [];
  const huellas: (string | null)[] = [];
  const sustituciones: ValorSustituido[] = [];

  for (const [orden, via] of vias.entries()) {
    const lectura = leerVia(adaptador, entorno, via, orden, contexto);
    if (lectura.exito) {
      analizadas.push({
        entrada: { ...lectura.valor.entrada, legibilidad: via.condicion === "no_observada" ? null : "legible" },
        declaraciones: lectura.valor.declaraciones,
      });
      huellas.push(lectura.valor.huella);
      lecturas.push({ orden, via, declaraciones: lectura.valor.declaraciones });
      sustituciones.push(...lectura.valor.declaraciones.flatMap(d => d.sustituciones ?? []));
    } else {
      if (!lectura.error.ilegible) return { exito: false, error: errorDesdeAnalisis(lectura.error) };
      const { ilegible } = lectura.error;
      analizadas.push({
        entrada: {
          ...lectura.error.lectura!.entrada,
          legibilidad: "ilegible",
          error: { ...ilegible.posicion, consecuencia: ilegible.consecuencia },
        },
        declaraciones: [],
        ilegible,
      });
      huellas.push(lectura.error.lectura!.huella);
      lecturas.push({ orden, via, declaraciones: [] });
    }
  }

  medicion?.finalizarLectura();
  const entradas = analizadas.map(a => a.entrada);

  return {
    exito: true,
    valor: { entradas, huellas, analizadas, lecturas, sustituciones },
  };
}

interface LecturaProyecto {
  readonly canonica: string;
  readonly contexto: ContextoConsulta;
  readonly leidas: ResultadoLecturaEntradas;
  readonly observadas: readonly ObservacionVia[] | undefined;
}

function ubicarYLeerEntradas(
  dependencias: Omit<DependenciasAnalisis, "resolucion">,
  proyecto: string,
  capturarObservacion = false,
): Resultado<LecturaProyecto, ErrorUso> {
  const preparado = prepararProyecto(dependencias, proyecto);
  if (!preparado.exito) return preparado;
  const { canonica, contexto } = preparado.valor;
  const { adaptador, entorno } = dependencias;
  let observadas: readonly ObservacionVia[] | undefined;
  const ubicacion = capturarObservacion
    ? adaptador.ubicar(canonica, entorno, contexto, vias => { observadas = vias; })
    : adaptador.ubicar(canonica, entorno, contexto);
  if (!ubicacion.exito) return { exito: false, error: errorDesdeAnalisis(ubicacion.error) };
  const leidas = leerEntradas(adaptador, entorno, ubicacion.valor, contexto, dependencias.medicion);
  if (!leidas.exito) return leidas;
  return { exito: true, valor: { canonica, contexto, leidas: leidas.valor, observadas } };
}

export function consultarEntradas(
  dependencias: Omit<DependenciasAnalisis, "resolucion">,
  proyecto: string,
): Resultado<RespuestaEntradas, ErrorUso> {
  const lectura = ubicarYLeerEntradas(dependencias, proyecto, true);
  if (!lectura.exito) return lectura;
  const { canonica, contexto, leidas: { entradas, huellas, sustituciones }, observadas } = lectura.valor;
  const { adaptador, entorno } = dependencias;
  const declaraciones = [...contexto.declaraciones];
  const reglas = plantillasDe(adaptador, declaraciones);
  const vias = observadas?.map(via => ({
    ...via,
    revisados: [...via.revisados],
    cantidad: entradas.filter(e => e.via === via.via && e.condicion !== "no_observada").length,
  }));
  return {
    exito: true,
    valor: {
      esquema: versionEsquemaSalida,
      proyecto: canonica.replaceAll("\\", "/"),
      entradas,
      resumenEntradas: resumirEntradas(entradas, huellas, sustituciones, texto => entorno.resumir(texto)),
      declaraciones,
      reglas,
      ...(vias === undefined ? {} : { vias }),
    },
  };
}

const tiposHallazgo = [
  "entrada-ilegible",
  "entrada-descartada",
  "sustitucion-sin-valor",
  "referencia-no-resuelta",
  "regla-sin-efecto",
  "elemento-sin-uso",
] as const;

export function consultarHallazgos(
  dependencias: Omit<DependenciasAnalisis, "resolucion">,
  proyecto: string,
  opciones?: { readonly explicar?: boolean },
): Resultado<RespuestaHallazgos, ErrorUso> {
  const lectura = ubicarYLeerEntradas(dependencias, proyecto);
  if (!lectura.exito) return lectura;
  const { canonica, contexto, leidas: { entradas, huellas, analizadas, lecturas, sustituciones } } = lectura.valor;
  const { adaptador, entorno } = dependencias;
  const hallazgos = detectarEntradas(analizadas, adaptador);
  const incompleta = analizadas.some(a => a.ilegible?.consecuencia === "falla");
  const motivos: string[] = incompleta && adaptador.motivosHallazgos?.parciales
    ? [adaptador.motivosHallazgos.parciales]
    : [];
  if (hallazgos.some(h => h.tipo === "sustitucion-sin-valor") && adaptador.motivosHallazgos?.sustitucionSinValor) {
    motivos.push(adaptador.motivosHallazgos.sustitucionSinValor);
  }
  let elementosResumen: RespuestaHallazgos["resumen"]["elementos"] = null;
  let reglasResolucion: Readonly<Record<string, string>> = {};
  if (!incompleta) {
    const resuelta = resolverDesdeLecturas(adaptador, canonica, entorno, contexto, entradas, lecturas, huellas);
    if (!resuelta.exito) return { exito: false, error: errorDesdeAnalisis(resuelta.error) };
    hallazgos.push(...detectarReferencias(adaptador, resuelta.valor, contexto));
    hallazgos.push(...detectarReglasSinEfecto(adaptador, resuelta.valor, contexto));
    const elementos = adaptador.elementosSinUso?.(resuelta.valor, contexto);
    if (elementos) {
      hallazgos.push(...elementos.hallazgos);
      motivos.push(...elementos.motivos);
    }
    const resolucion = resuelta.valor;
    elementosResumen = adaptador.resumirElementos?.(resolucion, entradas, contexto) ?? null;
    reglasResolucion = resolucion.reglas;
  }
  const declaraciones = [...contexto.declaraciones];
  const reglas = plantillasDe(adaptador, [...Object.keys(reglasResolucion), ...declaraciones, ...motivos]);
  const resumenHallazgos: { [K in (typeof tiposHallazgo)[number]]: number } = {
    "entrada-ilegible": 0,
    "entrada-descartada": 0,
    "sustitucion-sin-valor": 0,
    "referencia-no-resuelta": 0,
    "regla-sin-efecto": 0,
    "elemento-sin-uso": 0,
  };
  for (const tipo of tiposHallazgo) {
    resumenHallazgos[tipo] = hallazgos.filter(h => h.tipo === tipo).length;
  }
  return {
    exito: true,
    valor: {
      esquema: versionEsquemaSalida,
      proyecto: canonica.replaceAll("\\", "/"),
      entradas,
      resumenEntradas: resumirEntradas(entradas, huellas, sustituciones, texto => entorno.resumir(texto)),
      incompleta,
      motivos,
      declaraciones,
      reglas,
      resumen: { elementos: elementosResumen, hallazgos: resumenHallazgos },
      hallazgos: ordenarHallazgos(hallazgos).map(h => ({
        ...h,
        localizacion: localizacion(h.entrada.referencia, h.posicion),
        ...((opciones?.explicar ?? true) ? { explicacion: explicarHallazgo(h, adaptador.plantillasHallazgo) } : {}),
      })),
    },
  };
}

/**
 * `claveActual` es el nombre de la clave que contiene el valor (los elementos de un
 * arreglo heredan la del arreglo): la regla por nombre de clave sensible la necesita (U-2 b).
 */
function recorrerValor(
  valor: ValorJson,
  rutaBase: string,
  claveActual: string | undefined,
  alEncontrar: (clave: string, hallazgo: HallazgoPatronCredencial) => void,
): void {
  if (typeof valor === "string") {
    const hallazgo = detectarPatronCredencial(valor, claveActual);
    if (hallazgo) alEncontrar(rutaBase, hallazgo);
    return;
  }
  if (Array.isArray(valor)) {
    for (const [idx, item] of valor.entries()) {
      recorrerValor(item, `${rutaBase}[${idx}]`, claveActual, alEncontrar);
    }
    return;
  }
  if (valor !== null && typeof valor === "object") {
    for (const [k, v] of Object.entries(valor)) {
      const siguienteRuta = rutaBase ? `${rutaBase}.${k}` : k;
      recorrerValor(v, siguienteRuta, k, alEncontrar);
    }
  }
}

export function consultarCredenciales(
  dependencias: Omit<DependenciasAnalisis, "resolucion">,
  proyecto: string,
): Resultado<RespuestaCredenciales, ErrorUso> {
  const entrada = ubicarYLeerEntradas(dependencias, proyecto);
  if (!entrada.exito) return entrada;
  const { canonica, leidas } = entrada.valor;

  const detectadas: CredencialDetectada[] = [];
  for (const lectura of leidas.lecturas) {
    if (lectura.via.condicion === "no_observada") continue;
    const referencia = lectura.via.referencia.replaceAll("\\", "/");
    for (const decl of lectura.declaraciones) {
      // RNF-04: omitir cualquier valor derivado de {env:...} o {file:...}.
      if (decl.sustituciones && decl.sustituciones.length > 0) continue;
      const loc = localizacion(referencia, decl.posicion);
      recorrerValor(decl.valor, decl.ruta.join("."), decl.ruta.at(-1), (clave, hallazgo) => {
        detectadas.push({
          patron: hallazgo.patron,
          etiqueta: hallazgo.etiqueta,
          clave,
          via: lectura.via.via,
          referencia,
          localizacion: loc,
          vistaPrevia: redactarCredencial(hallazgo.coincidencia, hallazgo.patron),
        });
      });
    }
  }

  detectadas.sort(
    (a, b) =>
      compararTexto(a.referencia, b.referencia)
      || compararTexto(a.localizacion, b.localizacion)
      || compararTexto(a.clave, b.clave)
      || compararTexto(a.patron, b.patron),
  );

  return {
    exito: true,
    valor: {
      esquema: versionEsquemaSalida,
      proyecto: canonica.replaceAll("\\", "/"),
      advertencia:
        "Detección heurística local de posibles literales de credenciales; no sustituye un gestor de secretos.",
      credenciales: detectadas,
    },
  };
}
