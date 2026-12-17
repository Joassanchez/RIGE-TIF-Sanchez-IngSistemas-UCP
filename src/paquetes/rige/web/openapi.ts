import { esquemasHttp } from "@rige/contratos/http";
import { esquemasSalida } from "@rige/contratos/esquemas-salida";
import { versionRige } from "../aplicacion/respuestas";

type NombreComponente = keyof typeof esquemasHttp | keyof typeof esquemasSalida;

export function construirOpenApi(versionHerramienta: string): Record<string, unknown> {
  const ref = (nombre: NombreComponente) => ({ $ref: `#/components/schemas/${nombre}` });
  const jsonEsquema = (schema: Record<string, unknown>, description: string) => ({
    description,
    content: { "application/json": { schema } },
  });
  const jsonRef = (nombre: NombreComponente, description: string) => jsonEsquema(ref(nombre), description);
  /** Envoltorio HTTP cuyo campo `campo` es una respuesta de salida publicada. */
  const envoltorio = (nombre: keyof typeof esquemasHttp, campo: string, salida: keyof typeof esquemasSalida, description: string) =>
    jsonEsquema({ allOf: [ref(nombre), { type: "object", properties: { [campo]: ref(salida) } }] }, description);
  const respuestaError = jsonRef("ErrorHttp", "Error controlado de solicitud, análisis o almacén");
  const rechazos = {
    "403": jsonRef("ErrorHttp", "Solicitud rechazada: Host no local, Sec-Fetch-Site ajeno u Origin ajeno (RNF-09)"),
    "405": {
      ...jsonRef("ErrorHttp", "Método no permitido; la cabecera Allow indica el admitido (RNF-09 CA-2)"),
      headers: { Allow: { schema: { type: "string" } } },
    },
  };

  const documento = {
    openapi: "3.1.0",
    info: {
      title: "RIGE API local",
      version: versionRige,
      description: `API local de solo lectura sobre la configuración de OpenCode; escribe solo en el almacén propio. Configuración efectiva de OpenCode ${versionHerramienta}.`,
    },
    servers: [{ url: "/" }],
    components: {
      schemas: { ...esquemasHttp, ...esquemasSalida },
    },
    paths: {
      "/api/v1/estado": {
        get: {
          summary: "Estado del servicio y almacén SQLite",
          responses: { "200": jsonRef("EstadoHttp", "Estado vigente del almacén"), "503": respuestaError },
        },
      },
      "/api/v1/esquemas": {
        get: {
          summary: "Índice de contratos de salida versionados",
          responses: { "200": { description: "Lista de esquemas disponibles" } },
        },
      },
      "/api/v1/openapi.json": {
        get: {
          summary: "Especificación OpenAPI 3.1 de la API local",
          responses: { "200": { description: "Documento OpenAPI 3.1 en JSON" } },
        },
      },
      "/api/v1/recientes": {
        get: {
          summary: "Proyectos recientes o historial de análisis de un proyecto",
          parameters: [{ name: "proyecto", in: "query", required: false, schema: { type: "string" } }],
          responses: {
            "200": jsonEsquema(
              { oneOf: [ref("RespuestaProyectosRecientes"), ref("RespuestaHistorialProyecto")] },
              "Listado de recientes o historial del proyecto",
            ),
            "400": respuestaError,
            "404": respuestaError,
            "503": respuestaError,
          },
        },
      },
      "/api/v1/resoluciones": {
        post: {
          summary: "Analizar un proyecto y guardar (o reutilizar) su foto inmutable",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["proyecto"],
                  properties: {
                    proyecto: { type: "string", minLength: 1 },
                    agente: { type: "string", minLength: 1 },
                  },
                },
              },
            },
          },
          responses: {
            "201": jsonRef("AltaResolucion", "Resolución disponible en el almacén"),
            "400": respuestaError,
            "404": respuestaError,
            "422": respuestaError,
            "503": respuestaError,
          },
        },
      },
      "/api/v1/resoluciones/{id}": {
        get: {
          summary: "Resumen de una resolución guardada",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer", minimum: 1 } }],
          responses: {
            "200": envoltorio("ResumenResolucion", "agentes", "RespuestaAgentes", "Resumen de la foto y metadatos"),
            "304": { description: "Sin cambios (ETag)" },
            "400": respuestaError,
            "404": respuestaError,
            "503": respuestaError,
          },
        },
      },
      "/api/v1/resoluciones/{id}/agentes": {
        get: {
          summary: "Agentes efectivos de una resolución guardada",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer", minimum: 1 } }],
          responses: {
            "200": jsonRef("RespuestaAgentes", "Contrato RespuestaAgentes"),
            "304": { description: "Sin cambios (ETag)" },
            "400": respuestaError,
            "404": respuestaError,
            "503": respuestaError,
          },
        },
      },
      "/api/v1/resoluciones/{id}/agentes/{nombre}": {
        get: {
          summary: "Valores efectivos y procedencia de un agente en la foto guardada",
          parameters: [
            { name: "id", in: "path", required: true, schema: { type: "integer", minimum: 1 } },
            { name: "nombre", in: "path", required: true, schema: { type: "string" } },
            { name: "clave", in: "query", required: false, schema: { type: "string" } },
          ],
          responses: {
            "200": envoltorio("ValoresAgente", "respuesta", "RespuestaValores", "Valores efectivos y sobre de análisis"),
            "304": { description: "Sin cambios (ETag)" },
            "400": respuestaError,
            "404": respuestaError,
            "422": respuestaError,
            "503": respuestaError,
          },
        },
      },
      "/api/v1/resoluciones/{id}/permiso": {
        get: {
          summary: "Evaluación estática de permiso sobre la foto guardada",
          parameters: [
            { name: "id", in: "path", required: true, schema: { type: "integer", minimum: 1 } },
            { name: "agente", in: "query", required: true, schema: { type: "string" } },
            { name: "herramienta", in: "query", required: false, schema: { type: "string" } },
            { name: "sujeto", in: "query", required: false, schema: { type: "string" } },
            { name: "objetivo", in: "query", required: true, schema: { type: "string" } },
            { name: "lanzadoPor", in: "query", required: false, schema: { type: "string" } },
          ],
          responses: {
            "200": jsonRef("RespuestaPermiso", "Contrato RespuestaPermiso"),
            "304": { description: "Sin cambios (ETag)" },
            "400": respuestaError,
            "404": respuestaError,
            "422": respuestaError,
            "503": respuestaError,
          },
        },
      },
      "/api/v1/resoluciones/{id}/reglas": {
        get: {
          summary: "Cadena completa y matriz de permisos de la foto guardada",
          parameters: [
            { name: "id", in: "path", required: true, schema: { type: "integer", minimum: 1 } },
            { name: "agente", in: "query", required: true, schema: { type: "string" } },
            { name: "lanzadoPor", in: "query", required: false, schema: { type: "string" } },
          ],
          responses: {
            "200": jsonRef("RespuestaReglas", "Contrato RespuestaReglas"),
            "304": { description: "Sin cambios (ETag)" },
            "400": respuestaError,
            "404": respuestaError,
            "422": respuestaError,
            "503": respuestaError,
          },
        },
      },
      "/api/v1/entradas": {
        get: {
          summary: "Entradas y mapa de vías actuales en disco",
          parameters: [{ name: "proyecto", in: "query", required: true, schema: { type: "string" } }],
          responses: {
            "200": jsonRef("RespuestaEntradas", "Contrato RespuestaEntradas"),
            "400": respuestaError,
            "404": respuestaError,
            "422": respuestaError,
          },
        },
      },
      "/api/v1/hallazgos": {
        get: {
          summary: "Hallazgos actuales en disco",
          parameters: [{ name: "proyecto", in: "query", required: true, schema: { type: "string" } }],
          responses: {
            "200": jsonRef("RespuestaHallazgos", "Contrato RespuestaHallazgos"),
            "400": respuestaError,
            "404": respuestaError,
            "422": respuestaError,
          },
        },
      },
      "/api/v1/credenciales": {
        get: {
          summary: "Detección heurística local de posibles credenciales literales en disco",
          parameters: [{ name: "proyecto", in: "query", required: true, schema: { type: "string" } }],
          responses: {
            "200": jsonRef("Credenciales", "Listado de coincidencias heurísticas redactadas"),
            "400": respuestaError,
            "404": respuestaError,
            "422": respuestaError,
            "503": respuestaError,
          },
        },
      },
      "/api/v1/eventos": {
        get: {
          summary: "Flujo SSE de solo lectura que avisa cuando cambian archivos observados en disco",
          parameters: [{ name: "proyecto", in: "query", required: true, schema: { type: "string" } }],
          responses: {
            "200": {
              description: "Stream text/event-stream con eventos conectado y cambio",
              content: {
                "text/event-stream": {
                  schema: { $ref: "#/components/schemas/EventoCambioDisco" },
                },
              },
            },
            "400": respuestaError,
            "404": respuestaError,
            "503": respuestaError,
          },
        },
      },
      "/api/v1/comparar": {
        get: {
          summary: "Comparación entre dos análisis guardados",
          parameters: [
            { name: "desde", in: "query", required: true, schema: { type: "integer", minimum: 1 } },
            { name: "hasta", in: "query", required: true, schema: { type: "integer", minimum: 1 } },
          ],
          responses: {
            "200": jsonRef("RespuestaComparacion", "Contrato RespuestaComparacion"),
            "304": { description: "Sin cambios (ETag)" },
            "400": respuestaError,
            "404": respuestaError,
            "422": respuestaError,
            "503": respuestaError,
          },
        },
      },
    },
  };

  for (const metodos of Object.values(documento.paths) as unknown as Record<string, { responses: Record<string, unknown> }>[]) {
    for (const operacion of Object.values(metodos)) {
      operacion.responses = { ...operacion.responses, ...rechazos };
    }
  }
  return documento;
}
