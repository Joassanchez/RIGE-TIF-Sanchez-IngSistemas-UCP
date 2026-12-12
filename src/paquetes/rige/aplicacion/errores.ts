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
  readonly pista?: string;
}

export const CATALOGO_ERRORES: Readonly<Record<string, MetadatosErrorUso>> = Object.freeze({
  "almacen-sin-esquema": { httpStatus: 503, pista: "Probá: rige esquema" },
  "configuracion-invalida": { httpStatus: 422 },
  "puerto-ocupado": { httpStatus: 500 },
  "solicitud-invalida": { httpStatus: 400 },
  "proyecto-inexistente": { httpStatus: 404 },
  "resolucion-inexistente": { httpStatus: 404 },
  "agente-sin-declaraciones": { httpStatus: 404 },
  "agente-inexistente": { httpStatus: 404 },
  "analisis-insuficientes": { httpStatus: 422 },
  "resoluciones-de-otro-proyecto": { httpStatus: 422 },
  "clave-no-resuelta": { httpStatus: 422 },
  "via-no-soportada": { httpStatus: 422 },
  "version-no-soportada": { httpStatus: 422 },
  "contenido-no-soportado": { httpStatus: 422 },
  "entrada-ilegible": { httpStatus: 422 },
  "cadena-incompleta": { httpStatus: 422 },
  "entorno-incompleto": { httpStatus: 500 },
  // Códigos de borde de las interfaces (K-08): la web y la CLI los emiten desde este catálogo.
  "servicio-no-disponible": { httpStatus: 503 },
  "ruta-inexistente": { httpStatus: 404 },
  "origen-rechazado": { httpStatus: 403 },
  "metodo-no-permitido": { httpStatus: 405 },
  "interfaz-sin-compilar": { httpStatus: 503 },
  "interno": { httpStatus: 500 },
});

const METADATO_POR_DEFECTO: MetadatosErrorUso = { httpStatus: 422 };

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

export function errorServicioNoDisponible(mensaje: string): ErrorUso {
  return { codigo: "servicio-no-disponible", mensaje };
}

export function errorRutaInexistente(ruta: string): ErrorUso {
  return { codigo: "ruta-inexistente", mensaje: `Ruta de API no encontrada: ${ruta}` };
}

export const errorOrigenRechazado: ErrorUso = Object.freeze({ codigo: "origen-rechazado", mensaje: "Solicitud rechazada." });

export const errorMetodoNoPermitido: ErrorUso = Object.freeze({ codigo: "metodo-no-permitido", mensaje: "Solicitud rechazada." });

export const errorInterno: ErrorUso = Object.freeze({ codigo: "interno", mensaje: "Falla interna de RIGE." });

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
