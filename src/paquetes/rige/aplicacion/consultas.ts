import type { SolicitudPermiso } from "../dominio/contrato/adaptador";
import { decidir } from "../dominio/permisos/decidir";
import { explicar } from "../dominio/permisos/explicar";
import type { Cadena } from "../dominio/resolucion/tipos";
import type { Resultado } from "../dominio/resultado";
import {
  analizarProyecto,
  esIdResolucion,
  plantillasDe,
  prepararAnalisis,
  respuestaValores,
  type DependenciasAnalisis,
} from "./analisis";
import { errorDesdeAnalisis, errorSolicitudInvalida, type ErrorUso } from "./errores";
import type { PuertoResoluciones } from "./puertos";
import {
  localizarDeclaracion,
  versionEsquemaSalida,
  type RespuestaAgentes,
  type RespuestaConsulta,
  type RespuestaPermiso,
  type RespuestaReglas,
  type RespuestaValores,
  type SobreAlmacen,
} from "./respuestas";

export type ConsultarValores = (proyecto: string, agente: string, clave: string | undefined) => Resultado<RespuestaValores, ErrorUso>;
export type ConsultarAgentes = (proyecto: string) => Resultado<RespuestaAgentes, ErrorUso>;
export type ConsultarResolucion = (id: string, agente: string, clave: string) => Resultado<RespuestaConsulta, ErrorUso>;

export type SolicitudConsultaPermiso = SolicitudPermiso & {
  readonly proyecto: string;
  readonly agente: string;
  readonly explicar?: boolean | undefined;
};

export interface SolicitudReglas {
  readonly proyecto: string;
  readonly agente: string;
  readonly lanzadoPor?: string | undefined;
}

export interface ResumenResolucionDetalle {
  readonly id: number;
  /** Versión de la herramienta registrada en la identidad de la foto guardada. */
  readonly versionHerramienta: string;
  readonly agentes: RespuestaAgentes;
  readonly sobre: SobreAlmacen | null;
}

export function consultarValores(
  dependencias: DependenciasAnalisis,
  proyecto: string,
  agente: string,
  clave: string | undefined,
): Resultado<RespuestaValores, ErrorUso> {
  if (!agente.trim()) return { exito: false, error: errorSolicitudInvalida("el agente está vacío") };
  const analisis = analizarProyecto(dependencias, proyecto);
  return analisis.exito ? respuestaValores(analisis.valor, agente, clave) : analisis;
}

export function consultarPermiso(
  dependencias: DependenciasAnalisis,
  solicitud: SolicitudConsultaPermiso,
): Resultado<RespuestaPermiso, ErrorUso> {
  const { proyecto, agente, objetivo, lanzadoPor, herramienta } = solicitud;
  let sujeto = solicitud.sujeto ?? "";
  if ((solicitud.sujeto !== undefined) === (herramienta !== undefined)) {
    return { exito: false, error: errorSolicitudInvalida("indique sujeto o herramienta, en forma excluyente") };
  }
  if (!agente.trim() || !(herramienta ?? sujeto).trim() || !objetivo.trim() || (lanzadoPor !== undefined && !lanzadoPor.trim())) {
    return { exito: false, error: errorSolicitudInvalida("el agente, sujeto u objetivo está vacío") };
  }
  const analisis = prepararAnalisis(dependencias, proyecto);
  if (!analisis.exito) return analisis;
  const { adaptador } = dependencias;
  const { resolucion, contexto } = analisis.valor;
  const preparado = adaptador.prepararConsulta(contexto, solicitud);
  if (!preparado.exito) return { exito: false, error: errorDesdeAnalisis(preparado.error) };
  const { objetivoEvaluado, motivoSinDecision } = preparado.valor;
  sujeto = preparado.valor.sujeto;
  const advertenciasObjetivo = preparado.valor.advertencias ?? [];
  const cadena = adaptador.cadena(resolucion, agente, contexto, lanzadoPor);
  if (!cadena.exito) return { exito: false, error: errorDesdeAnalisis(cadena.error) };
  const evaluacion = motivoSinDecision !== null
    ? { determinante: null, coincidentes: [] }
    : adaptador.permisos.evaluar(cadena.valor.reglas, sujeto, objetivoEvaluado, contexto.entorno.plataforma);
  const { coincidentes, ...decision } = decidir(
    cadena.valor,
    { sujeto, objetivo: objetivoEvaluado },
    { ...adaptador.permisos, ...evaluacion },
    motivoSinDecision,
  );
  const estadoHerramienta = adaptador.permisos.herramienta?.(herramienta ?? solicitud.sujeto!, cadena.valor.reglas, contexto.entorno.plataforma);
  const rastro = {
    ...(estadoHerramienta === undefined ? {} : { herramienta: estadoHerramienta }),
    ...decision,
    consulta: {
      ...decision.consulta,
      objetivo,
      forma: herramienta === undefined ? "sujeto" as const : "herramienta" as const,
      ...(herramienta === undefined ? {} : { herramienta }),
    },
    declaraciones: [...decision.declaraciones, ...cadena.valor.declaraciones],
    advertencias: [...decision.advertencias, ...cadena.valor.advertencias, ...advertenciasObjetivo],
  };
  const codigos = new Set([...Object.keys(resolucion.reglas), ...rastro.declaraciones, ...rastro.advertencias]);
  if (decision.motivoSinDecision !== null) codigos.add(decision.motivoSinDecision);
  for (const regla of coincidentes) {
    if (regla.origen.tipo !== "declarado") codigos.add(regla.origen.regla);
    if (regla.declaracion) codigos.add(regla.declaracion.regla);
  }
  const reglas = plantillasDe(adaptador, codigos);
  return {
    exito: true,
    valor: {
      esquema: versionEsquemaSalida,
      proyecto: resolucion.proyecto,
      entradas: resolucion.entradas,
      resumenEntradas: resolucion.resumenEntradas,
      ...rastro,
      cadena: coincidentes.map(regla => ({
        ...regla,
        declaracion: regla.declaracion === null ? null : localizarDeclaracion(regla.declaracion),
      })),
      reglas,
      explicacion: solicitud.explicar
        ? explicar({ ...rastro, coincidentes }, { ...adaptador.permisos.plantillas, reglas: adaptador.reglas }, cadena.valor.reglas.length)
        : null,
    },
  };
}

export function consultarReglas(
  dependencias: DependenciasAnalisis,
  solicitud: SolicitudReglas,
): Resultado<RespuestaReglas, ErrorUso> {
  const { agente, lanzadoPor } = solicitud;
  if (!agente.trim() || (lanzadoPor !== undefined && !lanzadoPor.trim())) {
    return { exito: false, error: errorSolicitudInvalida("el agente o lanzador está vacío") };
  }
  const analisis = prepararAnalisis(dependencias, solicitud.proyecto);
  if (!analisis.exito) return analisis;
  const { resolucion, contexto } = analisis.valor;
  const { adaptador } = dependencias;
  const seleccionada = adaptador.cadena(resolucion, agente, contexto, lanzadoPor);
  if (!seleccionada.exito) return { exito: false, error: errorDesdeAnalisis(seleccionada.error) };
  const listado = adaptador.listarAgentes(resolucion, contexto);
  const activas = listado.agentes.filter(a => a.estado === "activo").map(a => ({
    agente: a.nombre,
    oculto: a.oculto,
    resultado: a.nombre === agente ? seleccionada : adaptador.cadena(resolucion, a.nombre, contexto, lanzadoPor),
  }));
  const cadenas: Cadena[] = activas.flatMap(f => f.resultado.exito ? [f.resultado.valor] : []);
  const resumen = adaptador.resumirPermisos(cadenas, contexto);
  const filas = activas.map(f => {
    if (!f.resultado.exito) {
      const error = errorDesdeAnalisis(f.resultado.error);
      return {
        agente: f.agente,
        oculto: f.oculto,
        error,
        ejesParciales: [],
        declaraciones: [],
        advertencias: [],
        celdas: resumen.sujetos.map(sujeto => ({ sujeto, efecto: null, prevalece: null, motivo: error.codigo })),
      };
    }
    const fila = resumen.filas.find(r => r.agente === f.agente);
    if (!fila) throw new Error("Falta una fila del resumen de permisos.");
    return {
      agente: f.agente,
      oculto: f.oculto,
      error: null,
      ejesParciales: f.resultado.valor.ejesParciales,
      declaraciones: [...adaptador.permisos.declaraciones, ...f.resultado.valor.declaraciones],
      advertencias: f.resultado.valor.advertencias,
      celdas: fila.celdas.map(c => ({ ...c, prevalece: c.prevalece === null ? null : c.prevalece + 1 })),
    };
  });
  const propia = filas.find(f => f.agente === agente);
  if (!propia) throw new Error("El agente seleccionado falta en el listado activo.");
  const codigos = new Set([...Object.keys(resolucion.reglas), ...listado.motivos]);
  for (const c of cadenas) {
    for (const codigo of [...adaptador.permisos.declaraciones, ...c.declaraciones, ...c.advertencias]) codigos.add(codigo);
    for (const r of c.reglas) {
      if (r.origen.tipo !== "declarado") codigos.add(r.origen.regla);
      if (r.declaracion) codigos.add(r.declaracion.regla);
    }
  }
  for (const f of filas) if (f.error === null) for (const c of f.celdas) if (c.motivo !== null) codigos.add(c.motivo);
  const reglas = plantillasDe(adaptador, codigos);
  return {
    exito: true,
    valor: {
      esquema: versionEsquemaSalida,
      proyecto: resolucion.proyecto,
      entradas: resolucion.entradas,
      resumenEntradas: resolucion.resumenEntradas,
      agente,
      ...(lanzadoPor === undefined ? {} : { lanzadoPor }),
      ejesParciales: seleccionada.valor.ejesParciales,
      declaraciones: propia.declaraciones,
      advertencias: propia.advertencias,
      reglas,
      cadena: seleccionada.valor.reglas.map(r => ({
        ...r,
        indice: r.indice + 1,
        declaracion: r.declaracion === null ? null : localizarDeclaracion(r.declaracion),
        prevalece: propia.celdas.filter(c => c.prevalece === r.indice + 1).map(c => c.sujeto),
      })),
      matriz: {
        sujetos: resumen.sujetos,
        filas,
        motivos: listado.motivos,
        noObservados: listado.agentes.filter(a => a.estado === "no-observado").map(a => ({ nombre: a.nombre, motivo: a.motivo })),
      },
    },
  };
}

export function consultarAgentes(dependencias: DependenciasAnalisis, proyecto: string): Resultado<RespuestaAgentes, ErrorUso> {
  const analisis = prepararAnalisis(dependencias, proyecto);
  if (!analisis.exito) return analisis;
  const { resolucion, contexto } = analisis.valor;
  const listado = dependencias.adaptador.listarAgentes(resolucion, contexto);
  const agentes = listado.agentes.filter(a => a.estado !== "deshabilitado").map(({ nombre, origen, modo, oculto }) => ({
    nombre,
    origen,
    modo,
    oculto,
  }));
  const eliminados = listado.agentes.filter(a => a.estado === "deshabilitado").map(a => {
    if (!a.eliminacion) throw new Error("Agente deshabilitado sin declaración de eliminación.");
    return { nombre: a.nombre, declaracion: localizarDeclaracion(a.eliminacion) };
  });
  return {
    exito: true,
    valor: {
      esquema: versionEsquemaSalida,
      proyecto: resolucion.proyecto,
      entradas: resolucion.entradas,
      resumenEntradas: resolucion.resumenEntradas,
      agentes,
      eliminados,
      incompleta: listado.motivos.length > 0,
      motivos: listado.motivos,
      reglas: resolucion.reglas,
      declaraciones: resolucion.declaraciones,
    },
  };
}

export function consultarResolucion(
  resoluciones: PuertoResoluciones,
  id: string,
  agente: string,
  clave: string,
): Resultado<RespuestaConsulta, ErrorUso> {
  if (!esIdResolucion(id)) {
    return { exito: false, error: errorSolicitudInvalida("el id debe ser un entero positivo en decimal") };
  }
  const numero = Number(id);
  if (!agente.trim()) return { exito: false, error: errorSolicitudInvalida("el agente está vacío") };
  const guardada = resoluciones.leer(numero);
  if (!guardada.exito) return guardada;
  const { resolucion } = guardada.valor;
  const respuesta = respuestaValores(resolucion, agente, clave === "" ? undefined : clave);
  if (!respuesta.exito) return respuesta;
  const anteriores = resoluciones.listar(resolucion.proyecto);
  if (!anteriores.exito) return anteriores;
  return {
    exito: true,
    valor: {
      respuesta: respuesta.valor,
      sobre: { id: guardada.valor.id, instante: guardada.valor.instante, anteriores: anteriores.valor },
    },
  };
}

function sobreGuardada<T>(
  dependencias: DependenciasAnalisis & { readonly resoluciones: PuertoResoluciones },
  id: string,
  consultar: (dependencias: DependenciasAnalisis, proyecto: string) => Resultado<T, ErrorUso>,
): Resultado<T, ErrorUso> {
  if (!esIdResolucion(id)) {
    return { exito: false, error: errorSolicitudInvalida("el id debe ser un entero positivo en decimal") };
  }
  const guardada = dependencias.resoluciones.leer(Number(id));
  if (!guardada.exito) return guardada;
  const { resolucion } = guardada.valor;
  return consultar({ ...dependencias, resolucion }, resolucion.proyecto);
}

export function consultarPermisoGuardado(
  dependencias: DependenciasAnalisis & { readonly resoluciones: PuertoResoluciones },
  id: string,
  solicitud: SolicitudPermiso & { readonly agente: string },
): Resultado<RespuestaPermiso, ErrorUso> {
  return sobreGuardada(dependencias, id, (analisis, proyecto) => consultarPermiso(analisis, { ...solicitud, proyecto, explicar: true }));
}

export function consultarAgentesGuardados(
  dependencias: DependenciasAnalisis & { readonly resoluciones: PuertoResoluciones },
  id: string,
): Resultado<RespuestaAgentes, ErrorUso> {
  return sobreGuardada(dependencias, id, consultarAgentes);
}

export function consultarReglasGuardadas(
  dependencias: DependenciasAnalisis & { readonly resoluciones: PuertoResoluciones },
  id: string,
  solicitud: { readonly agente: string; readonly lanzadoPor?: string | undefined },
): Resultado<RespuestaReglas, ErrorUso> {
  return sobreGuardada(dependencias, id, (analisis, proyecto) => consultarReglas(analisis, { ...solicitud, proyecto }));
}

export function consultarResumenResolucion(
  dependencias: DependenciasAnalisis & { readonly resoluciones: PuertoResoluciones },
  id: string,
): Resultado<ResumenResolucionDetalle, ErrorUso> {
  if (!esIdResolucion(id)) {
    return { exito: false, error: errorSolicitudInvalida("el id debe ser un entero positivo en decimal") };
  }
  const guardada = dependencias.resoluciones.leer(Number(id));
  if (!guardada.exito) return guardada;
  const { resolucion } = guardada.valor;
  const agentes = consultarAgentes({ ...dependencias, resolucion }, resolucion.proyecto);
  if (!agentes.exito) return agentes;
  const anteriores = dependencias.resoluciones.listar(resolucion.proyecto);
  if (!anteriores.exito) return anteriores;
  return {
    exito: true,
    valor: {
      id: guardada.valor.id,
      versionHerramienta: resolucion.identidad.version,
      agentes: agentes.valor,
      sobre: { id: guardada.valor.id, instante: guardada.valor.instante, anteriores: anteriores.valor },
    },
  };
}
