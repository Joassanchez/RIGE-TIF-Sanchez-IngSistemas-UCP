import type { ListadoAgentes, ValorJson } from "../dominio/contrato/adaptador";
import { esPrefijo } from "../dominio/resolucion/proyectar";
import type { DeclaracionUbicada, RastroValor, Resolucion } from "../dominio/resolucion/tipos";
import type { Resultado } from "../dominio/resultado";
import {
  analizarProyecto,
  compararTexto,
  esIdResolucion,
  prepararAnalisis,
  resolverRutaProyecto,
  respuestaValores,
  serializarCanonico,
  type DependenciasAnalisis,
} from "./analisis";
import {
  errorAnalisisInsuficientes,
  errorResolucionesDeOtroProyecto,
  errorSolicitudInvalida,
  type ErrorUso,
} from "./errores";
import type {
  PuertoAlmacen,
  PuertoExistenciaAlmacen,
  PuertoReloj,
  PuertoResoluciones,
  PuertoRutas,
  ResolucionGuardada,
} from "./puertos";
import {
  localizarDeclaracion,
  respuestaEstado,
  versionEsquemaSalida,
  type RespuestaComparacion,
  type RespuestaEstadoEsquema,
  type RespuestaEstadoCli,
  type RespuestaHistorialProyecto,
  type RespuestaPreparacion,
  type RespuestaProyectosRecientes,
} from "./respuestas";

export type ConsultarEstado = () => Resultado<RespuestaEstadoEsquema, ErrorUso>;
export type ConsultarProyectosRecientes = () => Resultado<RespuestaProyectosRecientes, ErrorUso>;
export type ResolverProyecto = (proyecto: string, agente?: string) => Resultado<{ readonly id: number }, ErrorUso>;
export type CompararResoluciones = (desde: string, hasta: string) => Resultado<RespuestaComparacion, ErrorUso>;

export interface UbicacionAlmacen {
  readonly ruta: string;
  readonly existe: PuertoExistenciaAlmacen["existe"];
}

export interface DependenciasResolver extends DependenciasAnalisis {
  readonly resoluciones: PuertoResoluciones;
  readonly reloj: PuertoReloj;
}

export function prepararAlmacen(almacen: PuertoAlmacen): Resultado<RespuestaPreparacion, ErrorUso> {
  const resultado = almacen.preparar();
  if (!resultado.exito) return resultado;
  return { exito: true, valor: respuestaEstado(resultado.valor) };
}

export function consultarEstado(almacen: PuertoAlmacen): Resultado<RespuestaEstadoEsquema, ErrorUso> {
  const resultado = almacen.consultar();
  if (!resultado.exito) return resultado;
  return { exito: true, valor: respuestaEstado(resultado.valor) };
}

export function describirAlmacen(almacen: PuertoAlmacen, ubicacion: UbicacionAlmacen): Resultado<RespuestaEstadoCli, ErrorUso> {
  const existe = ubicacion.existe(ubicacion.ruta);
  const resultado = existe ? almacen.consultar() : null;
  if (resultado && !resultado.exito && resultado.error.codigo !== "almacen-sin-esquema") return resultado;
  return {
    exito: true,
    valor: {
      esquema: versionEsquemaSalida,
      almacen: {
        ruta: ubicacion.ruta,
        existe,
        versionEsquema: resultado?.exito ? resultado.valor.versionEsquema : null,
      },
    },
  };
}

export function resolverProyecto(
  dependencias: DependenciasResolver,
  proyecto: string,
  agente?: string,
): Resultado<{ readonly id: number }, ErrorUso> {
  const analisis = analizarProyecto(dependencias, proyecto);
  if (!analisis.exito) return analisis;
  if (agente !== undefined) {
    const validacion = respuestaValores(analisis.valor, agente, undefined);
    if (!validacion.exito) return validacion;
  }
  const anteriores = dependencias.resoluciones.listar(analisis.valor.proyecto);
  if (!anteriores.exito) return anteriores;
  const ultima = anteriores.valor[0];
  if (ultima !== undefined && ultima.resumenEntradas === analisis.valor.resumenEntradas) {
    const anterior = dependencias.resoluciones.leer(ultima.id);
    if (!anterior.exito) return anterior;
    if (serializarCanonico(anterior.valor.resolucion) === serializarCanonico(analisis.valor)) {
      return { exito: true, valor: { id: ultima.id } };
    }
  }
  const guardada = dependencias.resoluciones.guardar(analisis.valor, dependencias.reloj.ahora());
  if (!guardada.exito) return guardada;
  return { exito: true, valor: { id: guardada.valor } };
}

export function consultarProyectosRecientes(resoluciones: PuertoResoluciones): Resultado<RespuestaProyectosRecientes, ErrorUso>;
export function consultarProyectosRecientes(
  resoluciones: PuertoResoluciones,
  rutas: PuertoRutas,
  proyecto: string,
): Resultado<RespuestaHistorialProyecto, ErrorUso>;
export function consultarProyectosRecientes(
  resoluciones: PuertoResoluciones,
  rutas: PuertoRutas,
  proyecto: string | undefined,
): Resultado<RespuestaProyectosRecientes | RespuestaHistorialProyecto, ErrorUso>;
export function consultarProyectosRecientes(
  resoluciones: PuertoResoluciones,
  rutas?: PuertoRutas,
  proyecto?: string,
): Resultado<RespuestaProyectosRecientes | RespuestaHistorialProyecto, ErrorUso> {
  if (proyecto === undefined) {
    const lista = resoluciones.listarProyectosRecientes();
    return lista.exito ? { exito: true, valor: { esquema: versionEsquemaSalida, proyectos: lista.valor } } : lista;
  }
  if (!rutas) throw new Error("Falta PuertoRutas para consultar el historial del proyecto.");
  const ruta = resolverRutaProyecto(rutas, proyecto);
  if (!ruta.exito) return ruta;
  const lista = resoluciones.listar(ruta.valor);
  return lista.exito ? { exito: true, valor: { esquema: versionEsquemaSalida, proyecto: ruta.valor, analisis: lista.valor } } : lista;
}

type ComparacionAgente = RespuestaComparacion["comparaciones"][number];
type Resumen = RespuestaComparacion["resumen"];

function compararRutas(a: readonly string[], b: readonly string[]): number {
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    const orden = compararTexto(a[i]!, b[i]!);
    if (orden) return orden;
  }
  return a.length - b.length;
}
const relacionadas = (a: readonly string[], b: readonly string[]): boolean => esPrefijo(a, b) || esPrefijo(b, a);

function procedencia(d: DeclaracionUbicada): ValorJson {
  // orden es un indice interno de lectura, no la identidad de la determinante.
  const origen = d.origen.tipo === "declarado"
    ? { tipo: d.origen.tipo, posicion: { linea: d.origen.posicion.linea, columna: d.origen.posicion.columna } }
    : d.origen;
  return { origen, via: d.via, referencia: d.referencia, regla: d.regla };
}
const vacio = (): Resumen => ({ cambiadas: 0, agregadas: 0, quitadas: 0, sinCambio: 0 });
const lado = (r: RastroValor | undefined) => r ? { valor: r.valor, determinante: localizarDeclaracion(r.determinante) } : null;

function compararAgente(antes: Resolucion, despues: Resolucion, agente: string): ComparacionAgente {
  const extraer = (r: Resolucion) => {
    const inicio = [...r.prefijoAgente, agente];
    return new Map(r.valores.filter(v => v.ruta.length > inicio.length && esPrefijo(inicio, v.ruta))
      .map(v => {
        const ruta = v.ruta.slice(inicio.length);
        return [JSON.stringify(ruta), { ruta, rastro: v }] as const;
      }));
  };
  const a = extraer(antes), b = extraer(despues);
  const rutas = new Map<string, readonly string[]>();
  for (const [clave, item] of a) rutas.set(clave, item.ruta);
  for (const [clave, item] of b) rutas.set(clave, item.ruta);
  const ordenadas = [...rutas.entries()].sort((x, y) => compararRutas(x[1], y[1]));
  const cambios: ComparacionAgente["cambios"][number][] = [];
  let cambiadas = 0, agregadas = 0, quitadas = 0, sinCambio = 0;
  for (const [clave, ruta] of ordenadas) {
    if ([antes, despues].some(r => r.noResueltas.some(n => relacionadas(n.ruta, [...r.prefijoAgente, agente, ...ruta])))) continue;
    const x = a.get(clave)?.rastro, y = b.get(clave)?.rastro;
    const motivos: ("valor" | "procedencia")[] = [];
    if (x && y) {
      if (serializarCanonico(x.valor) !== serializarCanonico(y.valor)) motivos.push("valor");
      if (serializarCanonico(procedencia(x.determinante)) !== serializarCanonico(procedencia(y.determinante))) motivos.push("procedencia");
      if (!motivos.length) { sinCambio++; continue; }
    }
    const tipo = !x ? "agregada" : !y ? "quitada" : "cambiada";
    if (tipo === "agregada") agregadas++; else if (tipo === "quitada") quitadas++; else cambiadas++;
    cambios.push({ ruta, tipo, motivos, antes: lado(x), despues: lado(y) });
  }
  return { agente, cambios, resumen: { cambiadas, agregadas, quitadas, sinCambio } };
}

function compararAgentes(a: ListadoAgentes, b: ListadoAgentes): RespuestaComparacion["agentes"] {
  const desde = new Map(a.agentes.map(agente => [agente.nombre, agente.estado]));
  const hasta = new Map(b.agentes.map(agente => [agente.nombre, agente.estado]));
  const agregados: string[] = [], quitados: string[] = [], comunes: string[] = [], inciertos: string[] = [];
  for (const nombre of [...new Set([...desde.keys(), ...hasta.keys()])].sort(compararTexto)) {
    const x = desde.get(nombre), y = hasta.get(nombre);
    if (x === "no-observado" || y === "no-observado"
      || (x === undefined && a.motivos.length && y === "activo") || (y === undefined && b.motivos.length && x === "activo")) {
      inciertos.push(nombre);
    } else if (x === "activo" && y === "activo") comunes.push(nombre);
    else if (y === "activo") agregados.push(nombre);
    else if (x === "activo") quitados.push(nombre);
  }
  return { agregados, quitados, comunes, inciertos };
}

function foto(guardada: ResolucionGuardada, listado: ListadoAgentes): RespuestaComparacion["desde"] {
  const r = guardada.resolucion;
  return {
    id: guardada.id,
    instante: guardada.instante,
    entradas: r.entradas,
    resumenEntradas: r.resumenEntradas,
    noComparables: [...r.noResueltas].sort((a, b) => compararRutas(a.ruta, b.ruta) || compararTexto(a.regla, b.regla)),
    motivosAgentes: [...listado.motivos].sort(compararTexto),
    reglas: r.reglas,
  };
}

export function compararResoluciones(
  dependencias: DependenciasAnalisis & { readonly resoluciones: PuertoResoluciones },
  desde: string,
  hasta: string,
): ReturnType<CompararResoluciones> {
  if (!esIdResolucion(desde) || !esIdResolucion(hasta)) {
    return { exito: false, error: errorSolicitudInvalida("desde y hasta deben ser enteros positivos en decimal") };
  }
  const a = dependencias.resoluciones.leer(Number(desde));
  if (!a.exito) return a;
  const b = dependencias.resoluciones.leer(Number(hasta));
  if (!b.exito) return b;
  if (a.valor.resolucion.proyecto !== b.valor.resolucion.proyecto) {
    return { exito: false, error: errorResolucionesDeOtroProyecto };
  }
  const listar = (resolucion: Resolucion): Resultado<ListadoAgentes, ErrorUso> => {
    const preparado = prepararAnalisis({ ...dependencias, resolucion }, resolucion.proyecto);
    if (!preparado.exito) return preparado;
    return { exito: true, valor: dependencias.adaptador.listarAgentes(resolucion, preparado.valor.contexto) };
  };
  const listadoA = listar(a.valor.resolucion);
  if (!listadoA.exito) return listadoA;
  const listadoB = listar(b.valor.resolucion);
  if (!listadoB.exito) return listadoB;
  const agentes = compararAgentes(listadoA.valor, listadoB.valor);
  const comparaciones = agentes.comunes.map(agente => compararAgente(a.valor.resolucion, b.valor.resolucion, agente));
  const resumen = comparaciones.reduce((total, c) => ({
    cambiadas: total.cambiadas + c.resumen.cambiadas,
    agregadas: total.agregadas + c.resumen.agregadas,
    quitadas: total.quitadas + c.resumen.quitadas,
    sinCambio: total.sinCambio + c.resumen.sinCambio,
  }), vacio());
  const fotoA = foto(a.valor, listadoA.valor), fotoB = foto(b.valor, listadoB.valor);
  return {
    exito: true,
    valor: {
      esquema: versionEsquemaSalida,
      proyecto: a.valor.resolucion.proyecto,
      desde: fotoA,
      hasta: fotoB,
      agentes,
      comparaciones,
      resumen,
      parcial: Boolean(
        fotoA.noComparables.length || fotoB.noComparables.length
        || listadoA.valor.motivos.length || listadoB.valor.motivos.length || agentes.inciertos.length,
      ),
      sustituciones: "solo-representacion-protegida",
    },
  };
}

export function compararUltimasResoluciones(
  dependencias: DependenciasAnalisis & { readonly resoluciones: PuertoResoluciones },
  proyecto: string,
): ReturnType<CompararResoluciones> {
  const ruta = resolverRutaProyecto(dependencias.rutas, proyecto);
  if (!ruta.exito) return ruta;
  const lista = dependencias.resoluciones.listar(ruta.valor);
  if (!lista.exito) return lista;
  if (lista.valor.length < 2) {
    return { exito: false, error: errorAnalisisInsuficientes(ruta.valor, lista.valor.length) };
  }
  return compararResoluciones(dependencias, String(lista.valor[1]!.id), String(lista.valor[0]!.id));
}
