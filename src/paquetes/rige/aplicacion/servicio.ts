import type { EntornoLectura } from "@rige/nucleo/contrato/entorno";
import type { Resultado } from "@rige/nucleo/resultado";
import type { ErrorUso } from "./errores";
import type { MedicionAnalisis } from "./casos-uso/analizar-proyecto";
import { compararResoluciones, compararUltimasResoluciones } from "./casos-uso/comparar-resoluciones";
import { consultarAgentes } from "./casos-uso/consultar-agentes";
import { consultarCredenciales } from "./casos-uso/consultar-credenciales";
import { consultarEntradas } from "./casos-uso/consultar-entradas";
import { consultarEstado, describirAlmacen } from "./casos-uso/consultar-estado";
import { consultarAgentesGuardados, consultarPermisoGuardado, consultarReglasGuardadas } from "./casos-uso/consultar-guardada";
import { consultarHallazgos } from "./casos-uso/consultar-hallazgos";
import { consultarPermiso } from "./casos-uso/consultar-permiso";
import { consultarProyectosRecientes } from "./casos-uso/consultar-proyectos-recientes";
import { consultarReglas } from "./casos-uso/consultar-reglas";
import { consultarResolucion } from "./casos-uso/consultar-resolucion";
import { consultarValores } from "./casos-uso/consultar-valores";
import { observarProyecto, type CambioObservado } from "./casos-uso/observar-proyecto";
import { prepararAlmacen } from "./casos-uso/preparar-almacen";
import { resolverProyecto, type DependenciasResolver } from "./casos-uso/resolver-proyecto";
import { conCacheResoluciones } from "./cache-resoluciones";
import { limitesPorDefecto, type LimitesEjecucion } from "./limites";
import type { DescriptorPresentacionAdaptador, RegistroAdaptadores } from "./registro-adaptadores";
import type { PuertoAlmacen, PuertoExistenciaAlmacen } from "./puertos/almacen";
import type { PuertoConfiguracion } from "./puertos/configuracion";
import type { PuertoObservador } from "./puertos/observador";
import type { PuertoResoluciones, PuertoRutas } from "./puertos/resoluciones";

export interface AlmacenCargado {
  readonly almacen: PuertoAlmacen;
  readonly resoluciones: PuertoResoluciones;
  readonly rutaArchivo: string;
  readonly dependencias: DependenciasResolver;
  readonly directorioAlmacen: string;
  readonly puerto: number;
}

export interface DependenciasServicioRige {
  readonly adaptadores: RegistroAdaptadores;
  readonly entorno: EntornoLectura & PuertoRutas;
  readonly configuracion: PuertoConfiguracion;
  readonly existencia: PuertoExistenciaAlmacen;
  readonly reloj: DependenciasResolver["reloj"];
  readonly crearAlmacen: (
    directorio: string,
    existencia: PuertoExistenciaAlmacen,
    limites: LimitesEjecucion,
  ) => PuertoAlmacen & { rutaArchivo(): string };
  readonly crearRepositorio: (
    directorio: string,
    existencia: PuertoExistenciaAlmacen,
    almacen: PuertoAlmacen,
    limites: LimitesEjecucion,
  ) => PuertoResoluciones;
  readonly observador?: PuertoObservador;
  readonly limites?: LimitesEjecucion;
}

/**
 * Fachada única de aplicación reutilizable por CLI, API HTTP / servidor web y futuro MCP.
 */
export class ServicioRige {
  private readonly limites: LimitesEjecucion;
  private almacenCargado?: Resultado<AlmacenCargado, ErrorUso>;

  constructor(private readonly deps: DependenciasServicioRige) {
    this.limites = deps.limites ?? limitesPorDefecto;
  }

  principal() {
    return this.deps.adaptadores.principal();
  }

  presentacion(): DescriptorPresentacionAdaptador {
    return this.principal().presentacion;
  }

  obtenerAlmacen(): Resultado<AlmacenCargado, ErrorUso> {
    if (this.almacenCargado !== undefined) return this.almacenCargado;
    const config = this.deps.configuracion.leer();
    if (!config.exito) {
      this.almacenCargado = config;
      return this.almacenCargado;
    }
    const { directorioAlmacen, puerto } = config.valor;
    const almacen = this.deps.crearAlmacen(directorioAlmacen, this.deps.existencia, this.limites);
    const repositorioBase = this.deps.crearRepositorio(directorioAlmacen, this.deps.existencia, almacen, this.limites);
    const resoluciones = conCacheResoluciones(repositorioBase, this.limites.maxCacheResoluciones);
    const adaptador = this.principal().adaptador;
    const dependencias: DependenciasResolver = {
      adaptador,
      entorno: this.deps.entorno,
      rutas: this.deps.entorno,
      resoluciones,
      reloj: this.deps.reloj,
    };
    this.almacenCargado = {
      exito: true,
      valor: {
        almacen,
        resoluciones,
        rutaArchivo: almacen.rutaArchivo(),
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
    const { adaptador } = this.principal();
    const consultas = { adaptador, entorno: this.deps.entorno, rutas: this.deps.entorno, medicion };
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
    const { adaptador } = this.principal();
    const consultas = { adaptador, entorno: this.deps.entorno, rutas: this.deps.entorno };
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
