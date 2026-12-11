import type { Adaptador } from "../dominio/contrato/adaptador";
import type { EntornoLectura } from "../dominio/contrato/entorno";
import type { Resultado } from "../dominio/resultado";
import { type MedicionAnalisis } from "./analisis";
import { conCacheResoluciones } from "./cache-resoluciones";
import {
  consultarAgentes,
  consultarAgentesGuardados,
  consultarPermiso,
  consultarPermisoGuardado,
  consultarReglas,
  consultarReglasGuardadas,
  consultarResolucion,
  consultarResumenResolucion,
  consultarValores,
} from "./consultas";
import { consultarCredenciales, consultarEntradas, consultarHallazgos } from "./diagnostico";
import type { ErrorUso } from "./errores";
import {
  compararResoluciones,
  compararUltimasResoluciones,
  consultarEstado,
  consultarProyectosRecientes,
  describirAlmacen,
  prepararAlmacen,
  resolverProyecto,
  type DependenciasResolver,
} from "./historial";
import { limitesPorDefecto, type LimitesEjecucion } from "./limites";
import { observarProyecto, type CambioObservado } from "./observacion";
import type {
  PersistenciaRige,
  PuertoAlmacen,
  PuertoConfiguracion,
  PuertoExistenciaAlmacen,
  PuertoObservador,
  PuertoResoluciones,
  PuertoRutas,
} from "./puertos";

export interface AlmacenCargado {
  readonly almacen: PuertoAlmacen;
  readonly resoluciones: PuertoResoluciones;
  readonly rutaArchivo: string;
  readonly dependencias: DependenciasResolver;
  readonly directorioAlmacen: string;
  readonly puerto: number;
}

export interface DependenciasServicioRige {
  readonly adaptador: Adaptador;
  readonly entorno: EntornoLectura & PuertoRutas;
  readonly configuracion: PuertoConfiguracion;
  readonly existencia: PuertoExistenciaAlmacen;
  readonly reloj: DependenciasResolver["reloj"];
  readonly crearPersistencia: (
    directorio: string,
    existencia: PuertoExistenciaAlmacen,
    limites: LimitesEjecucion,
  ) => PersistenciaRige;
  readonly observador?: PuertoObservador;
  readonly limites?: LimitesEjecucion;
}

/**
 * Fachada única de aplicación reutilizable por CLI y API HTTP / servidor web.
 */
export class ServicioRige {
  private readonly limites: LimitesEjecucion;
  private almacenCargado?: Resultado<AlmacenCargado, ErrorUso>;

  constructor(private readonly deps: DependenciasServicioRige) {
    this.limites = deps.limites ?? limitesPorDefecto;
  }

  obtenerAlmacen(): Resultado<AlmacenCargado, ErrorUso> {
    if (this.almacenCargado !== undefined) return this.almacenCargado;
    const config = this.deps.configuracion.leer();
    if (!config.exito) {
      this.almacenCargado = config;
      return this.almacenCargado;
    }
    const { directorioAlmacen, puerto } = config.valor;
    const persistencia = this.deps.crearPersistencia(directorioAlmacen, this.deps.existencia, this.limites);
    const resoluciones = conCacheResoluciones(persistencia.resoluciones, this.limites.maxCacheResoluciones);
    const dependencias: DependenciasResolver = {
      adaptador: this.deps.adaptador,
      entorno: this.deps.entorno,
      rutas: this.deps.entorno,
      resoluciones,
      reloj: this.deps.reloj,
    };
    this.almacenCargado = {
      exito: true,
      valor: {
        almacen: persistencia.almacen,
        resoluciones,
        rutaArchivo: persistencia.almacen.rutaArchivo(),
        dependencias,
        directorioAlmacen,
        puerto,
      },
    };
    return this.almacenCargado;
  }

  conAlmacen<T>(operar: (almacen: AlmacenCargado) => Resultado<T, ErrorUso>): Resultado<T, ErrorUso> {
    const cargado = this.obtenerAlmacen();
    return cargado.exito ? operar(cargado.valor) : cargado;
  }

  consultasBase(medicion?: MedicionAnalisis) {
    const consultas = { adaptador: this.deps.adaptador, entorno: this.deps.entorno, rutas: this.deps.entorno, medicion };
    return {
      consultarReglas: (solicitud: Parameters<typeof consultarReglas>[1]) => consultarReglas(consultas, solicitud),
      consultarValores: (proyecto: string, agente: string, clave?: string) => consultarValores(consultas, proyecto, agente, clave),
      consultarPermiso: (solicitud: Parameters<typeof consultarPermiso>[1]) => consultarPermiso(consultas, solicitud),
      consultarAgentes: (proyecto: string) => consultarAgentes(consultas, proyecto),
      consultarEntradas: (proyecto: string) => consultarEntradas(consultas, proyecto),
      consultarHallazgos: (proyecto: string, opciones?: Parameters<typeof consultarHallazgos>[2]) =>
        consultarHallazgos(consultas, proyecto, opciones),
      compararResoluciones: (desde?: string, hasta?: string, proyecto?: string) =>
        this.conAlmacen(a => desde === undefined && hasta === undefined
          ? compararUltimasResoluciones(a.dependencias, proyecto ?? "")
          : compararResoluciones(a.dependencias, desde ?? "", hasta ?? "")),
      consultarProyectosRecientes: (proyecto?: string) =>
        this.conAlmacen(a => consultarProyectosRecientes(a.resoluciones, a.dependencias.rutas, proyecto)),
      prepararAlmacen: () => this.conAlmacen(a => prepararAlmacen(a.almacen)),
      consultarEstado: () => this.conAlmacen(a => consultarEstado(a.almacen)),
      describirAlmacen: () => this.conAlmacen(a => describirAlmacen(a.almacen, {
        ruta: a.rutaArchivo,
        existe: ruta => this.deps.existencia.existe(ruta),
      })),
    };
  }

  casosWeb() {
    const consultas = { adaptador: this.deps.adaptador, entorno: this.deps.entorno, rutas: this.deps.entorno };
    return this.conAlmacen(({ dependencias, resoluciones, almacen, puerto }) => ({
      exito: true as const,
      valor: {
        puerto,
        casos: {
          compararResoluciones: (desde: string, hasta: string) => compararResoluciones(dependencias, desde, hasta),
          consultarProyectosRecientes: (proyecto?: string) => consultarProyectosRecientes(resoluciones, dependencias.rutas, proyecto),
          consultarReglas: (id: string, solicitud: Parameters<typeof consultarReglasGuardadas>[2]) =>
            consultarReglasGuardadas(dependencias, id, solicitud),
          consultarEstado: () => consultarEstado(almacen),
          resolverProyecto: (proyecto: string, agente?: string) => resolverProyecto(dependencias, proyecto, agente),
          consultarResolucion: (id: string, agente: string, clave: string) => consultarResolucion(resoluciones, id, agente, clave),
          consultarResumenResolucion: (id: string) => consultarResumenResolucion(dependencias, id),
          consultarPermiso: (id: string, solicitud: Parameters<typeof consultarPermisoGuardado>[2]) =>
            consultarPermisoGuardado(dependencias, id, solicitud),
          consultarAgentes: (id: string) => consultarAgentesGuardados(dependencias, id),
          consultarHallazgos: (proyecto: string, opciones?: Parameters<typeof consultarHallazgos>[2]) =>
            consultarHallazgos(consultas, proyecto, opciones),
          consultarEntradas: (proyecto: string) => consultarEntradas(consultas, proyecto),
          consultarCredenciales: (proyecto: string) => consultarCredenciales(consultas, proyecto),
          observarProyecto: (
            proyecto: string,
            alCambiar: (cambio: CambioObservado) => void,
          ) => observarProyecto(consultas, this.deps.observador, proyecto, alCambiar),
        },
      },
    }));
  }
}
