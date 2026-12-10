import type { Resultado } from "../resultado";
import type { Estrategia } from "../resolucion/estrategias";
import type { EntornoLectura } from "./entorno";
import type { Cadena, DeclaracionUbicada, EntradaLeida, Resolucion } from "../resolucion/tipos";
import type { Permisos } from "../permisos/tipos";
import type { Hallazgo } from "../hallazgos/tipos";

export type ValorJson = null | boolean | number | string | readonly ValorJson[] | { readonly [clave: string]: ValorJson };
export interface Posicion { readonly linea: number; readonly columna: number }
export interface ValorSustituido {
  readonly tipo: "variable" | "archivo";
  readonly origen: string;
  readonly definido: boolean;
  readonly posicion: Posicion;
}
export interface ValorSustituidoUbicado extends ValorSustituido { readonly orden: number; readonly referencia: string }
export interface Identidad { readonly herramienta: string; readonly version: string }

export interface ViaUbicada {
  readonly via: string;
  readonly referencia: string;
  readonly condicion: "observada" | "no_observada" | "definida";
  readonly constituyeEntrada?: true;
  /** Ruta de clave que la via declara por completo. */
  readonly elemento?: readonly string[];
}

/** Observacion opcional del descubrimiento; no forma parte de la resolucion. */
export interface ObservacionVia {
  readonly via: string;
  readonly estado: "presente" | "ausente" | "no_observada";
  readonly revisados: readonly string[];
}
export type ObservarVias = (vias: readonly ObservacionVia[]) => void;

export interface Declaracion {
  readonly ruta: readonly string[];
  readonly valor: ValorJson;
  readonly posicion: Posicion;
  readonly sustituciones?: readonly ValorSustituido[];
}

export interface LecturaEntrada {
  readonly orden: number;
  readonly via: ViaUbicada;
  readonly declaraciones: readonly Declaracion[];
}

export type Origen =
  | { readonly tipo: "declarado"; readonly orden: number; readonly posicion: Posicion }
  | { readonly tipo: "implicito"; readonly regla: string }
  | { readonly tipo: "nativo"; readonly regla: string };

export interface Aplicacion {
  readonly origen: Origen;
  readonly ruta: readonly string[];
  readonly valor: ValorJson;
  readonly estrategia: string;
  readonly regla: string;
  readonly sustituciones?: readonly ValorSustituido[];
}

export interface ClaveNoResuelta { readonly ruta: readonly string[]; readonly regla: string;
  readonly sustituciones?: readonly ValorSustituidoUbicado[] }

export interface AgenteListado {
  readonly nombre: string;
  readonly origen: "nativo" | "declarado";
  readonly modo: string;
  readonly oculto: boolean;
}

export interface AgenteEfectivo extends AgenteListado {
  readonly estado: "activo" | "deshabilitado" | "no-observado";
  readonly motivo: string | null;
  readonly eliminacion?: DeclaracionUbicada;
}
export interface ListadoAgentes {
  readonly agentes: readonly AgenteEfectivo[];
  readonly motivos: readonly string[];
}
/** Datos puros necesarios para reproducir consultas, sin variables ni puertos de E/S. */
export interface ContextoResolucion {
  readonly proyecto: string;
  readonly plataforma: string;
  readonly parametros: Readonly<Record<string, string>>;
  readonly declaraciones: readonly string[];
}
export interface ContextoConsulta extends Omit<ContextoResolucion, "plataforma"> { readonly entorno: EntornoLectura }
export type SolicitudPermiso = ({ readonly sujeto: string; readonly herramienta?: never }
  | { readonly herramienta: string; readonly sujeto?: never }) & { readonly objetivo: string; readonly lanzadoPor?: string | undefined };

export interface Secuencia {
  readonly aplicaciones: readonly Aplicacion[];
  readonly noResueltas: readonly ClaveNoResuelta[];
}

export interface ErrorAnalisis { readonly categoria: "uso"; readonly codigo: string; readonly mensaje: string;
  readonly ilegible?: { readonly posicion: Posicion; readonly consecuencia: "falla" | "descartada"; readonly archivo?: string } }

export interface ObjetivoPermiso {
  readonly sujeto: string;
  readonly objetivoEvaluado: string;
  readonly motivoSinDecision: string | null;
  readonly advertencias?: readonly string[];
}

export interface ReferenciaElemento {
  readonly ruta: readonly string[];
  readonly elemento: "agente";
  readonly causa: string;
}

export interface ReglaDeclarada {
  readonly agente: string | null;
  readonly clave: readonly string[];
  readonly sujeto: string;
  readonly patron: string;
  readonly efecto: string;
}

export interface CausaRutaRegla {
  readonly causa: string;
  readonly parametros?: Readonly<Record<string, string>>;
}

export interface ResultadoElementosSinUso {
  readonly hallazgos: readonly Hallazgo[];
  readonly motivos: readonly string[];
}

/** Resumen independiente del objetivo. Los indices conservan la base interna de la cadena. */
export interface CeldaPermisoGeneral {
  readonly sujeto: string;
  readonly efecto: string | null;
  readonly prevalece: number | null;
  readonly motivo: string | null;
}
export interface ResumenPermisos {
  readonly sujetos: readonly string[];
  readonly filas: readonly { readonly agente: string; readonly celdas: readonly CeldaPermisoGeneral[] }[];
}

export interface MotivosHallazgos {
  readonly parciales?: string;
  readonly sustitucionSinValor?: string;
}

export interface ResumenElementos {
  readonly agentes: number;
  readonly comandos: number;
  readonly entradas: number;
}

export interface Adaptador<C extends ContextoConsulta = ContextoConsulta> {
  readonly referencias: readonly ReferenciaElemento[];
  readonly plantillasHallazgo: Readonly<Record<string, string>>;
  readonly permisos: Permisos;
  readonly identidad: Identidad;
  readonly prefijoAgente: readonly string[];
  readonly clavePermisos?: string;
  readonly motivosHallazgos?: MotivosHallazgos;
  readonly reglas: Readonly<Record<string, string>>;
  readonly estrategias: Readonly<Record<string, Estrategia>>;
  contexto(proyecto: string, entorno: EntornoLectura): Resultado<C, ErrorAnalisis>;
  restaurarContexto(datos: Omit<ContextoResolucion, "plataforma">, entorno: EntornoLectura): Resultado<C, ErrorAnalisis>;
  ubicar(proyecto: string, entorno: EntornoLectura, contexto: C, observar?: ObservarVias): Resultado<readonly ViaUbicada[], ErrorAnalisis>;
  leer(via: ViaUbicada, texto: string, entorno: EntornoLectura, contexto: C): Resultado<readonly Declaracion[], ErrorAnalisis>;
  secuenciar(lecturas: readonly LecturaEntrada[]): Resultado<Secuencia, ErrorAnalisis>;
  cadena(resolucion: Resolucion, agente: string, contexto: C, lanzadoPor?: string): Resultado<Cadena, ErrorAnalisis>;
  prepararConsulta(contexto: C, solicitud: SolicitudPermiso): Resultado<ObjetivoPermiso, ErrorAnalisis>;
  listarAgentes(resolucion: Resolucion, contexto: C): ListadoAgentes;
  resumirPermisos(cadenas: readonly Cadena[], contexto: C): ResumenPermisos;
  abarca?(posterior: string, anterior: string): boolean;
  esSujetoComodin?(sujeto: string): boolean;
  causaEntradaDescartada?(entrada: EntradaLeida): string;
  causaRutaRegla?(resolucion: Resolucion, contexto: C, regla: ReglaDeclarada): CausaRutaRegla | null;
  elementosSinUso?(resolucion: Resolucion, contexto: C): ResultadoElementosSinUso;
  resumirElementos?(resolucion: Resolucion, entradas: readonly EntradaLeida[], contexto: C): ResumenElementos;
}
