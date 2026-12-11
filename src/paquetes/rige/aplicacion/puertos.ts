import type { ResumenResolucion } from "@rige/contratos/http";
import type { Resolucion } from "../dominio/resolucion/tipos";
import type { Resultado } from "../dominio/resultado";
import type { ErrorUso } from "./errores";

export {
  errorAlmacenIncompatible,
  errorAlmacenSinEsquema,
  errorConfiguracionInvalida,
  errorResolucionInexistente,
  type ErrorUso,
} from "./errores";
export type { ResumenResolucion };

// El adaptador de sistema aporta la lectura de existencia sin crear archivos.
export interface PuertoExistenciaAlmacen {
  existe(ruta: string): boolean;
}

export interface EstadoAlmacen {
  readonly ruta: string;
  readonly versionEsquema: number;
}

export interface PuertoAlmacen {
  preparar(): Resultado<EstadoAlmacen, ErrorUso>;
  // Consultar puede crear los auxiliares -wal y -shm de SQLite dentro del almacen.
  // No crea el directorio ni la base y no modifica el esquema ni los datos.
  consultar(): Resultado<EstadoAlmacen, ErrorUso>;
}

export interface ConfiguracionRige {
  readonly puerto: number;
  readonly directorioAlmacen: string;
}

export interface PuertoConfiguracion {
  leer(): Resultado<ConfiguracionRige, ErrorUso>;
}

export interface CambioDisco {
  readonly ruta: string;
  readonly archivo: string;
  readonly instante: string;
}

export interface SuscripcionObservador {
  cerrar(): void;
}

export interface PuertoObservador {
  observar(
    rutas: readonly string[],
    alCambiar: (cambio: CambioDisco) => void,
  ): SuscripcionObservador;
}

export interface ResolucionGuardada {
  readonly id: number;
  readonly instante: string;
  readonly resolucion: Resolucion;
}

export interface ProyectoReciente {
  readonly proyecto: string;
  readonly id: number;
  readonly instante: string;
  readonly cantidad: number;
}

export interface PuertoResoluciones {
  guardar(resolucion: Resolucion, instante: string): Resultado<number, ErrorUso>;
  leer(id: number): Resultado<ResolucionGuardada, ErrorUso>;
  listar(proyecto: string): Resultado<readonly ResumenResolucion[], ErrorUso>;
  listarProyectosRecientes(): Resultado<readonly ProyectoReciente[], ErrorUso>;
}

export interface PersistenciaRige {
  readonly almacen: PuertoAlmacen & { rutaArchivo(): string };
  readonly resoluciones: PuertoResoluciones;
}

export interface PuertoReloj {
  ahora(): string;
}

export interface PuertoRutas {
  canonica(ruta: string): string | null;
}
