export type TipoRuta = "archivo" | "directorio" | "otro" | "inexistente";

export type CodigoLecturaControlada = "inaccesible" | "tamano-excedido";

export interface ErrorLecturaControlada {
  readonly codigoLectura: CodigoLecturaControlada;
  readonly message?: string;
}

export function esErrorLecturaControlada(error: unknown): error is ErrorLecturaControlada {
  return typeof error === "object" && error !== null && "codigoLectura" in error
    && (error.codigoLectura === "inaccesible" || error.codigoLectura === "tamano-excedido");
}

export interface ArchivoLeido {
  readonly texto: string;
  readonly resumen: string;
}

export interface EntornoLectura {
  readonly plataforma: string;
  /** Operaciones puras con la semantica de la plataforma solicitada. */
  rutasPara(plataforma: string): Pick<EntornoLectura, "unir" | "relativa" | "padre" | "esAbsoluta">;
  /** Valor literal, incluso vacio o con espacios; undefined solo si no existe. */
  variable(nombre: string): string | undefined;
  tipo(ruta: string): TipoRuta;
  examinar(ruta: string): TipoRuta | "inaccesible";
  /** Lee el archivo en UTF-8; ante E/S hostil o exceso de tamaño lanza `ErrorLecturaControlada`. */
  leer(ruta: string): ArchivoLeido;
  /** Ruta fisica con los enlaces resueltos; la ruta existe. */
  real(ruta: string): string;
  resumir(texto: string): string;
  unir(...partes: readonly string[]): string;
  relativa(desde: string, hasta: string): string;
  padre(ruta: string): string;
  esAbsoluta(ruta: string): boolean;
  listar(directorio: string): readonly string[];
}
