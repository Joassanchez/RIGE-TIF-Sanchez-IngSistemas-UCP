export interface UbicacionError {
  readonly archivo: string;
  readonly linea: number;
  readonly columna: number;
}

export interface ErrorUso {
  readonly codigo: string;
  readonly mensaje: string;
  readonly ubicacion?: UbicacionError;
  readonly parametros?: Readonly<Record<string, string | number>>;
}

export interface MetadatosErrorUso {
  readonly httpStatus: number;
  readonly exitCodeCli: number;
  readonly categoria: "almacen" | "configuracion" | "red" | "solicitud" | "recurso" | "analisis" | "entorno";
  readonly pista?: string;
}

export const CATALOGO_ERRORES: Readonly<Record<string, MetadatosErrorUso>> = Object.freeze({
  "almacen-sin-esquema": { httpStatus: 503, exitCodeCli: 1, categoria: "almacen", pista: "Probá: rige esquema" },
  "configuracion-invalida": { httpStatus: 422, exitCodeCli: 1, categoria: "configuracion" },
  "puerto-ocupado": { httpStatus: 500, exitCodeCli: 1, categoria: "red" },
  "solicitud-invalida": { httpStatus: 400, exitCodeCli: 1, categoria: "solicitud" },
  "proyecto-inexistente": { httpStatus: 404, exitCodeCli: 1, categoria: "recurso" },
  "resolucion-inexistente": { httpStatus: 404, exitCodeCli: 1, categoria: "recurso" },
  "agente-sin-declaraciones": { httpStatus: 404, exitCodeCli: 1, categoria: "recurso" },
  "agente-inexistente": { httpStatus: 404, exitCodeCli: 1, categoria: "recurso" },
  "analisis-insuficientes": { httpStatus: 422, exitCodeCli: 1, categoria: "recurso" },
  "resoluciones-de-otro-proyecto": { httpStatus: 422, exitCodeCli: 1, categoria: "solicitud" },
  "clave-no-resuelta": { httpStatus: 422, exitCodeCli: 1, categoria: "analisis" },
  "via-no-soportada": { httpStatus: 422, exitCodeCli: 1, categoria: "analisis" },
  "version-no-soportada": { httpStatus: 422, exitCodeCli: 1, categoria: "analisis" },
  "contenido-no-soportado": { httpStatus: 422, exitCodeCli: 1, categoria: "analisis" },
  "entrada-ilegible": { httpStatus: 422, exitCodeCli: 1, categoria: "analisis" },
  "cadena-incompleta": { httpStatus: 422, exitCodeCli: 1, categoria: "analisis" },
  "entorno-incompleto": { httpStatus: 500, exitCodeCli: 1, categoria: "entorno" },
});

const METADATO_POR_DEFECTO: MetadatosErrorUso = { httpStatus: 422, exitCodeCli: 1, categoria: "analisis" };

export function metadatosError(codigo: string): MetadatosErrorUso {
  return Object.hasOwn(CATALOGO_ERRORES, codigo) ? CATALOGO_ERRORES[codigo]! : METADATO_POR_DEFECTO;
}

export const errorAlmacenSinEsquema: ErrorUso = Object.freeze({
  codigo: "almacen-sin-esquema",
  mensaje: "El almacén no tiene el esquema esperado. Ejecute bun run esquema.",
});

export const errorAlmacenIncompatible: ErrorUso = Object.freeze({
  codigo: "almacen-sin-esquema",
  mensaje: "El almacén tiene un esquema incompatible. Muévalo o bórrelo y ejecute bun run esquema.",
});

export function errorConfiguracionInvalida(variable: string, motivo: string): ErrorUso {
  return { codigo: "configuracion-invalida", mensaje: `Configuración inválida en ${variable}: ${motivo}.` };
}

export function errorPuertoOcupado(puerto: number): ErrorUso {
  return { codigo: "puerto-ocupado", mensaje: `El puerto ${puerto} de RIGE_PUERTO no está disponible.` };
}

export function errorSolicitudInvalida(motivo: string): ErrorUso {
  return { codigo: "solicitud-invalida", mensaje: `Solicitud inválida: ${motivo}.` };
}

export function errorResolucionInexistente(id: number): ErrorUso {
  return { codigo: "resolucion-inexistente", mensaje: `No existe la resolución ${id} en el almacén.` };
}

export function errorProyectoInexistente(proyecto: string): ErrorUso {
  return { codigo: "proyecto-inexistente", mensaje: `El proyecto ${proyecto} no existe o no es un directorio.` };
}

export function errorAnalisisInsuficientes(proyecto: string, cantidad: number): ErrorUso {
  return {
    codigo: "analisis-insuficientes",
    mensaje: `El proyecto ${proyecto} tiene ${cantidad} análisis guardado${cantidad === 1 ? "" : "s"} y se necesitan al menos 2 para comparar.`,
  };
}

export const errorResolucionesDeOtroProyecto: ErrorUso = Object.freeze({
  codigo: "resoluciones-de-otro-proyecto",
  mensaje: "Las resoluciones pertenecen a proyectos distintos.",
});

export function errorDesdeAnalisis(error: { categoria?: unknown; codigo: string; mensaje: string }): ErrorUso {
  if (error.categoria !== "uso") throw new Error(`Categoría de análisis inválida: ${error.codigo}`);
  return { codigo: error.codigo, mensaje: error.mensaje };
}
