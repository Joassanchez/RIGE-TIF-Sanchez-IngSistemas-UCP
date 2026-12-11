import type { Origen } from "../contrato/adaptador";
import type { ReglaCadena } from "../resolucion/tipos";

/** Textos y vocabulario aportados por el adaptador, sin politica en el motor. */
export interface PlantillasExplicacion {
  readonly determinante: string;
  readonly defecto: string;
  readonly desplazadas: string;
  readonly anulada: string;
  readonly origenes: Readonly<Record<Origen["tipo"], string>>;
  readonly efectos: Readonly<Record<string, string>>;
  /** Codigos de declaraciones que deben cerrar la explicacion, en este orden. */
  readonly cierre: readonly string[];
}

export interface ConsultaPermiso { readonly sujeto: string; readonly objetivo: string }
export interface EvaluacionPermiso {
  readonly determinante: number | null;
  readonly coincidentes: readonly number[];
}
export interface PoliticaDecision {
  readonly ordenEfectos: readonly string[];
  readonly efectoPorDefecto: string;
  readonly declaraciones: readonly string[];
}
export interface Permisos extends PoliticaDecision {
  readonly plantillas: PlantillasExplicacion;
  herramienta?(nombre: string, reglas: readonly ReglaCadena[], plataforma: string): { readonly nombre: string; readonly ofrecida: boolean } | undefined;
  evaluar(reglas: readonly ReglaCadena[], sujeto: string, objetivo: string, plataforma: string): EvaluacionPermiso;
}
export interface RastroDecision {
  readonly agente: string;
  readonly consulta: ConsultaPermiso & { readonly objetivoEvaluado: string | null };
  readonly decision: string | null;
  readonly motivoSinDecision: string | null;
  readonly porDefecto: boolean;
  readonly coincidentes: readonly ReglaCadena[];
  readonly determinante: number | null;
  readonly desplazadas: readonly number[];
  readonly nativaAnulada: { readonly regla: number; readonly por: number } | null;
  readonly advertencias: readonly string[];
  readonly declaraciones: readonly string[];
}
