// Generado desde esquemas/http/*.json; no editar.
// Comando: bun herramientas/tipos-salida.ts
import type { RespuestaAgentes, RespuestaValores } from "./salidas";

export const esquemasHttp = {
  "EstadoHttp": {
    "$schema": "https://json-schema.org/draft/2020-12/schema",
    "title": "Estado del servicio y almacén HTTP de RIGE v2",
    "type": "object",
    "properties": {
      "esquema": {
        "const": 2
      },
      "versionRige": {
        "type": "string"
      },
      "versionHerramienta": {
        "type": "string"
      },
      "almacen": {
        "type": "object",
        "properties": {
          "versionEsquema": {
            "type": [
              "integer",
              "null"
            ]
          },
          "disponible": {
            "type": "boolean"
          }
        },
        "required": [
          "versionEsquema",
          "disponible"
        ],
        "additionalProperties": false
      }
    },
    "required": [
      "esquema",
      "versionRige",
      "versionHerramienta",
      "almacen"
    ],
    "additionalProperties": false
  },
  "AltaResolucion": {
    "$schema": "https://json-schema.org/draft/2020-12/schema",
    "title": "Alta de resolución HTTP de RIGE v2",
    "type": "object",
    "properties": {
      "esquema": {
        "const": 2
      },
      "id": {
        "type": "integer",
        "minimum": 1
      }
    },
    "required": [
      "esquema",
      "id"
    ],
    "additionalProperties": false
  },
  "ResumenResolucion": {
    "$schema": "https://json-schema.org/draft/2020-12/schema",
    "title": "Resumen de resolución HTTP de RIGE v2",
    "type": "object",
    "$defs": {
      "ResumenResolucion": {
        "type": "object",
        "properties": {
          "id": {
            "type": "integer",
            "minimum": 1
          },
          "instante": {
            "type": "string"
          },
          "resumenEntradas": {
            "type": "string"
          }
        },
        "required": [
          "id",
          "instante",
          "resumenEntradas"
        ],
        "additionalProperties": false
      },
      "SobreAlmacen": {
        "type": "object",
        "properties": {
          "id": {
            "type": "integer",
            "minimum": 1
          },
          "instante": {
            "type": "string"
          },
          "anteriores": {
            "type": "array",
            "items": {
              "$ref": "#/$defs/ResumenResolucion"
            }
          }
        },
        "required": [
          "id",
          "instante",
          "anteriores"
        ],
        "additionalProperties": false
      }
    },
    "properties": {
      "esquema": {
        "const": 2
      },
      "id": {
        "type": "integer",
        "minimum": 1
      },
      "versionHerramienta": {
        "type": "string"
      },
      "agentes": {
        "type": "object"
      },
      "sobre": {
        "anyOf": [
          {
            "$ref": "#/$defs/SobreAlmacen"
          },
          {
            "type": "null"
          }
        ]
      }
    },
    "required": [
      "esquema",
      "id",
      "versionHerramienta",
      "agentes",
      "sobre"
    ],
    "additionalProperties": false
  },
  "ValoresAgente": {
    "$schema": "https://json-schema.org/draft/2020-12/schema",
    "title": "Respuesta de valores por agente HTTP de RIGE v2",
    "type": "object",
    "properties": {
      "respuesta": {
        "type": "object"
      },
      "sobre": {
        "type": "object"
      }
    },
    "required": [
      "respuesta",
      "sobre"
    ],
    "additionalProperties": false
  },
  "Credenciales": {
    "$schema": "https://json-schema.org/draft/2020-12/schema",
    "title": "Detección de credenciales literales HTTP de RIGE v2",
    "type": "object",
    "$defs": {
      "CredencialDetectada": {
        "type": "object",
        "properties": {
          "patron": {
            "type": "string"
          },
          "etiqueta": {
            "type": "string"
          },
          "clave": {
            "type": "string"
          },
          "via": {
            "type": "string"
          },
          "referencia": {
            "type": "string"
          },
          "localizacion": {
            "type": "string"
          },
          "vistaPrevia": {
            "type": "string"
          }
        },
        "required": [
          "patron",
          "etiqueta",
          "clave",
          "via",
          "referencia",
          "localizacion",
          "vistaPrevia"
        ],
        "additionalProperties": false
      }
    },
    "properties": {
      "esquema": {
        "const": 2
      },
      "proyecto": {
        "type": "string"
      },
      "advertencia": {
        "type": "string"
      },
      "credenciales": {
        "type": "array",
        "items": {
          "$ref": "#/$defs/CredencialDetectada"
        }
      }
    },
    "required": [
      "esquema",
      "proyecto",
      "advertencia",
      "credenciales"
    ],
    "additionalProperties": false
  },
  "EventoCambioDisco": {
    "$schema": "https://json-schema.org/draft/2020-12/schema",
    "title": "Evento SSE de cambio en disco de RIGE",
    "type": "object",
    "properties": {
      "proyecto": {
        "type": "string"
      },
      "archivo": {
        "type": "string"
      },
      "instante": {
        "type": "string"
      }
    },
    "required": [
      "proyecto",
      "archivo",
      "instante"
    ],
    "additionalProperties": false
  },
  "ErrorHttp": {
    "$schema": "https://json-schema.org/draft/2020-12/schema",
    "title": "Error HTTP de RIGE v2",
    "type": "object",
    "$defs": {
      "UbicacionError": {
        "type": "object",
        "properties": {
          "archivo": {
            "type": "string"
          },
          "linea": {
            "type": "integer",
            "minimum": 1
          },
          "columna": {
            "type": "integer",
            "minimum": 1
          }
        },
        "required": [
          "archivo"
        ],
        "additionalProperties": false
      },
      "ErrorApi": {
        "type": "object",
        "properties": {
          "codigo": {
            "type": "string",
            "description": "Código estable del catálogo de errores (CATALOGO_ERRORES), con su estado HTTP: `solicitud-invalida` (400); `origen-rechazado` (403); `proyecto-inexistente`, `resolucion-inexistente`, `agente-sin-declaraciones`, `agente-inexistente` y `ruta-inexistente` (404); `metodo-no-permitido` (405); `configuracion-invalida`, `analisis-insuficientes`, `resoluciones-de-otro-proyecto`, `clave-no-resuelta`, `via-no-soportada`, `version-no-soportada`, `contenido-no-soportado`, `entrada-ilegible` y `cadena-incompleta` (422); `almacen-sin-esquema`, `servicio-no-disponible` e `interfaz-sin-compilar` (503; el último lo emite solo la CLI); `interno` (500; `puerto-ocupado` y `entorno-incompleto` se informan como `interno`). Un código de uso del adaptador fuera del catálogo responde 422."
          },
          "mensaje": {
            "type": "string"
          },
          "ubicacion": {
            "$ref": "#/$defs/UbicacionError"
          },
          "parametros": {
            "type": "object",
            "additionalProperties": {
              "type": [
                "string",
                "number"
              ]
            }
          },
          "pista": {
            "type": "string"
          }
        },
        "required": [
          "codigo",
          "mensaje"
        ],
        "additionalProperties": false
      }
    },
    "properties": {
      "esquema": {
        "const": 2
      },
      "error": {
        "$ref": "#/$defs/ErrorApi"
      }
    },
    "required": [
      "esquema",
      "error"
    ],
    "additionalProperties": false
  }
} as const;

export type EstadoApi = { readonly "esquema": 2; readonly "versionRige": string; readonly "versionHerramienta": string; readonly "almacen": { readonly "versionEsquema": number | null; readonly "disponible": boolean; }; };

export type AltaResolucionApi = { readonly "esquema": 2; readonly "id": number; };

export type ResumenResolucion = { readonly "id": number; readonly "instante": string; readonly "resumenEntradas": string; };

export type SobreAlmacen = { readonly "id": number; readonly "instante": string; readonly "anteriores": readonly (ResumenResolucion)[]; };

export type ResumenResolucionApi = { readonly "esquema": 2; readonly "id": number; readonly "versionHerramienta": string; readonly "agentes": RespuestaAgentes; readonly "sobre": SobreAlmacen | null; };

export type ValoresAgenteApi = { readonly "respuesta": RespuestaValores; readonly "sobre": SobreAlmacen; };

export type CredencialDetectada = { readonly "patron": string; readonly "etiqueta": string; readonly "clave": string; readonly "via": string; readonly "referencia": string; readonly "localizacion": string; readonly "vistaPrevia": string; };

export type RespuestaCredenciales = { readonly "esquema": 2; readonly "proyecto": string; readonly "advertencia": string; readonly "credenciales": readonly (CredencialDetectada)[]; };

export type EventoCambioDisco = { readonly "proyecto": string; readonly "archivo": string; readonly "instante": string; };

type ErrorHttpUbicacionError = { readonly "archivo": string; readonly "linea"?: number; readonly "columna"?: number; };

export type ErrorApi = { readonly "codigo": string; readonly "mensaje": string; readonly "ubicacion"?: ErrorHttpUbicacionError; readonly "parametros"?: { readonly [clave: string]: string | number }; readonly "pista"?: string; };

export type RespuestaErrorHttp = { readonly "esquema": 2; readonly "error": ErrorApi; };
