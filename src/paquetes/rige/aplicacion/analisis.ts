import type { Adaptador, ContextoConsulta } from "../dominio/contrato/adaptador";
import type { EntornoLectura } from "../dominio/contrato/entorno";
import { consultarAgente, rutaDesdeTexto } from "../dominio/resolucion/proyectar";
import { resolver } from "../dominio/resolucion/resolver";
import type { Resolucion } from "../dominio/resolucion/tipos";
import type { Resultado } from "../dominio/resultado";
import {
  errorAlmacenSinEsquema,
  errorDesdeAnalisis,
  errorProyectoInexistente,
  errorSolicitudInvalida,
  type ErrorUso,
} from "./errores";
import type { PuertoRutas } from "./puertos";
import {
  localizarDeclaracion,
  versionEsquemaSalida,
  versionRige,
  type RespuestaValores,
} from "./respuestas";

/** Marca el limite real entre lectura y resolucion; no forma parte de los datos del dominio. */
export interface MedicionAnalisis {
  finalizarLectura(): void;
}

export interface DependenciasAnalisis {
  readonly adaptador: Adaptador;
  readonly entorno: EntornoLectura;
  readonly rutas: PuertoRutas;
  readonly resolucion?: Resolucion;
  readonly medicion?: MedicionAnalisis | undefined;
}

export const compararTexto = (a: string, b: string): number => (a === b ? 0 : a < b ? -1 : 1);

/** Serialización JSON canónica: objetos ordenados por clave y arreglos en orden. */
export function serializarCanonico(valor: unknown): string {
  if (Array.isArray(valor)) {
    return `[${valor.map((elemento: unknown) => (elemento === undefined ? "null" : serializarCanonico(elemento))).join(",")}]`;
  }
  if (valor !== null && typeof valor === "object") {
    const registro = valor as Record<string, unknown>;
    return `{${Object.keys(registro)
      .sort(compararTexto)
      .filter(clave => registro[clave] !== undefined)
      .map(clave => `${JSON.stringify(clave)}:${serializarCanonico(registro[clave])}`)
      .join(",")}}`;
  }
  return JSON.stringify(valor);
}

export { rutaDesdeTexto };

// Conserva la forma con puntos cuando es inequívoca; en otro caso usa JSON Pointer.
export function textoDesdeRuta(ruta: readonly string[]): string {
  return ruta.every(segmento => !/[./~]/.test(segmento))
    ? ruta.join(".")
    : "/" + ruta.map(segmento => segmento.replaceAll("~", "~0").replaceAll("/", "~1")).join("/");
}

export function esIdResolucion(id: unknown): id is string {
  if (typeof id !== "string" || !id || /[^0-9]/.test(id)) return false;
  const numero = Number(id);
  return Number.isSafeInteger(numero) && numero > 0;
}

export function plantillasDe(
  adaptador: { readonly reglas: Readonly<Record<string, string>> },
  codigos: Iterable<string>,
): Record<string, string> {
  const unicos = [...new Set(codigos)].sort();
  return Object.fromEntries(
    unicos.map(codigo => {
      if (!Object.hasOwn(adaptador.reglas, codigo)) {
        throw new Error(`Regla sin plantilla: ${codigo}`);
      }
      return [codigo, adaptador.reglas[codigo]!];
    }),
  );
}

export function resolverRutaProyecto(rutas: PuertoRutas, proyecto: string): Resultado<string, ErrorUso> {
  proyecto = proyecto.trim();
  if (proyecto.length >= 2 && ((proyecto.startsWith('"') && proyecto.endsWith('"'))
    || (proyecto.startsWith("'") && proyecto.endsWith("'")))) {
    proyecto = proyecto.slice(1, -1).trim();
  }
  if (!proyecto) return { exito: false, error: errorSolicitudInvalida("el proyecto está vacío") };
  const canonica = rutas.canonica(proyecto);
  if (canonica === null) return { exito: false, error: errorProyectoInexistente(proyecto) };
  return { exito: true, valor: canonica };
}

export function prepararProyecto(
  dependencias: Omit<DependenciasAnalisis, "resolucion">,
  proyecto: string,
): Resultado<{ readonly canonica: string; readonly contexto: ContextoConsulta }, ErrorUso> {
  const ruta = resolverRutaProyecto(dependencias.rutas, proyecto);
  if (!ruta.exito) return ruta;
  const canonica = ruta.valor;
  const contexto = dependencias.adaptador.contexto(canonica, dependencias.entorno);
  if (!contexto.exito) return { exito: false, error: errorDesdeAnalisis(contexto.error) };
  return { exito: true, valor: { canonica, contexto: contexto.valor } };
}

export function prepararAnalisis(
  dependencias: DependenciasAnalisis,
  proyecto: string,
): Resultado<{ readonly resolucion: Resolucion; readonly contexto: ContextoConsulta }, ErrorUso> {
  if (dependencias.resolucion) {
    const resolucion = dependencias.resolucion;
    const rawContexto: unknown = resolucion.contexto;
    if (typeof rawContexto !== "object" || rawContexto === null || Array.isArray(rawContexto)
      || !Object.hasOwn(rawContexto, "plataforma")) {
      return { exito: false, error: errorAlmacenSinEsquema };
    }
    const plataforma = (rawContexto as { readonly plataforma?: unknown }).plataforma;
    if (typeof plataforma !== "string" || !plataforma) {
      return { exito: false, error: errorAlmacenSinEsquema };
    }
    const { plataforma: _, ...datos } = resolucion.contexto;
    const actual = dependencias.entorno;
    const noLeer = (): never => { throw new Error("Una resolución guardada no consulta el entorno actual."); };
    const entorno: EntornoLectura = {
      plataforma,
      variable: noLeer,
      tipo: noLeer,
      examinar: noLeer,
      leer: noLeer,
      listar: noLeer,
      real: noLeer,
      resumir: texto => actual.resumir(texto),
      rutasPara: plat => actual.rutasPara(plat),
      ...actual.rutasPara(plataforma),
    };
    const contexto = dependencias.adaptador.restaurarContexto(datos, entorno);
    if (!contexto.exito) return { exito: false, error: errorDesdeAnalisis(contexto.error) };
    return { exito: true, valor: { resolucion, contexto: contexto.valor } };
  }
  const preparado = prepararProyecto(dependencias, proyecto);
  if (!preparado.exito) return preparado;
  const { canonica, contexto } = preparado.valor;
  const analisis = resolver(
    dependencias.adaptador,
    canonica,
    dependencias.entorno,
    contexto,
    dependencias.medicion === undefined ? undefined : () => dependencias.medicion!.finalizarLectura(),
  );
  return analisis.exito
    ? { exito: true, valor: { resolucion: analisis.valor, contexto } }
    : { exito: false, error: errorDesdeAnalisis(analisis.error) };
}

export function analizarProyecto(dependencias: DependenciasAnalisis, proyecto: string): Resultado<Resolucion, ErrorUso> {
  const analisis = prepararAnalisis(dependencias, proyecto);
  return analisis.exito ? { exito: true, valor: analisis.valor.resolucion } : analisis;
}

export function respuestaValores(
  resolucion: Resolucion,
  agente: string,
  clave: string | undefined,
): Resultado<RespuestaValores, ErrorUso> {
  if (!agente.trim()) return { exito: false, error: errorSolicitudInvalida("el agente está vacío") };
  const ruta = clave === undefined ? undefined : rutaDesdeTexto(clave);
  if (ruta && !ruta.exito) return { exito: false, error: errorDesdeAnalisis(ruta.error) };
  const segmentos = ruta?.valor;
  const consulta = consultarAgente(resolucion, agente, segmentos);
  if (!consulta.exito) return { exito: false, error: errorDesdeAnalisis(consulta.error) };
  return {
    exito: true,
    valor: {
      esquema: versionEsquemaSalida,
      versionRige,
      proyecto: resolucion.proyecto,
      herramienta: resolucion.identidad.herramienta,
      versionHerramienta: resolucion.identidad.version,
      resumenEntradas: resolucion.resumenEntradas,
      entradas: resolucion.entradas,
      agente,
      ruta: segmentos ?? null,
      valores: consulta.valor.valores.map(valor => ({
        ...valor,
        rastro: {
          ...valor.rastro,
          determinante: localizarDeclaracion(valor.rastro.determinante),
          desplazadas: valor.rastro.desplazadas.map(localizarDeclaracion),
        },
      })),
      reglas: resolucion.reglas,
      declaraciones: resolucion.declaraciones,
      noResueltas: consulta.valor.noResueltas.map(pendiente => ({
        ...pendiente,
        ruta: pendiente.ruta.slice(resolucion.prefijoAgente.length + 1),
      })),
      motivo: consulta.valor.motivo,
    },
  };
}
