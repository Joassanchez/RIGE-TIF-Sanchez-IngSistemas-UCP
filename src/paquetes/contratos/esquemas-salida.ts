// Generado desde esquemas/salida/*.json; no editar.
// Comando: bun herramientas/tipos-salida.ts

export const esquemasSalida = {
  "RespuestaValores": {
    "$schema": "https://json-schema.org/draft/2020-12/schema",
    "$id": "urn:rige:esquema-salida:valores",
    "title": "Respuesta valores de RIGE v2",
    "type": "object",
    "properties": {
      "esquema": {
        "const": 2
      },
      "proyecto": {
        "type": "string"
      },
      "entradas": {
        "type": "array",
        "items": {
          "$ref": "#/$defs/Entrada"
        }
      },
      "resumenEntradas": {
        "type": "string"
      },
      "versionRige": {
        "type": "string"
      },
      "herramienta": {
        "type": "string"
      },
      "versionHerramienta": {
        "type": "string"
      },
      "agente": {
        "type": "string"
      },
      "ruta": {
        "anyOf": [
          {
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          {
            "type": "null"
          }
        ]
      },
      "valores": {
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "clave": {
              "type": "string"
            },
            "rastro": {
              "type": "object",
              "properties": {
                "ruta": {
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                },
                "indiceFusion": {
                  "type": "integer"
                },
                "valor": {
                  "$ref": "#/$defs/Valor"
                },
                "determinante": {
                  "$ref": "#/$defs/Declaracion"
                },
                "motivo": {
                  "type": "string"
                },
                "desplazadas": {
                  "type": "array",
                  "items": {
                    "$ref": "#/$defs/Declaracion"
                  }
                }
              },
              "required": [
                "ruta",
                "indiceFusion",
                "valor",
                "determinante",
                "motivo",
                "desplazadas"
              ],
              "additionalProperties": false
            }
          },
          "required": [
            "clave",
            "rastro"
          ],
          "additionalProperties": false
        }
      },
      "reglas": {
        "type": "object",
        "additionalProperties": {
          "type": "string"
        }
      },
      "noResueltas": {
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "ruta": {
              "type": "array",
              "items": {
                "type": "string"
              }
            },
            "regla": {
              "type": "string"
            },
            "sustituciones": {
              "type": "array",
              "items": {
                "$ref": "#/$defs/ValorSustituidoUbicado"
              }
            }
          },
          "required": [
            "ruta",
            "regla"
          ],
          "additionalProperties": false
        }
      },
      "motivo": {
        "anyOf": [
          {
            "type": "string"
          },
          {
            "type": "null"
          }
        ]
      },
      "declaraciones": {
        "type": "array",
        "items": {
          "type": "string"
        }
      }
    },
    "required": [
      "esquema",
      "proyecto",
      "entradas",
      "resumenEntradas",
      "versionRige",
      "herramienta",
      "versionHerramienta",
      "agente",
      "ruta",
      "valores",
      "reglas",
      "noResueltas",
      "motivo",
      "declaraciones"
    ],
    "additionalProperties": false,
    "$defs": {
      "Valor": {
        "anyOf": [
          {
            "type": "null"
          },
          {
            "type": "boolean"
          },
          {
            "type": "number"
          },
          {
            "type": "string"
          },
          {
            "type": "array",
            "items": {
              "$ref": "#/$defs/Valor"
            }
          },
          {
            "type": "object",
            "additionalProperties": {
              "$ref": "#/$defs/Valor"
            }
          }
        ]
      },
      "Origen": {
        "anyOf": [
          {
            "type": "object",
            "properties": {
              "tipo": {
                "const": "declarado"
              },
              "orden": {
                "type": "integer"
              },
              "posicion": {
                "type": "object",
                "properties": {
                  "linea": {
                    "type": "integer"
                  },
                  "columna": {
                    "type": "integer"
                  }
                },
                "required": [
                  "linea",
                  "columna"
                ],
                "additionalProperties": false
              }
            },
            "required": [
              "tipo",
              "orden",
              "posicion"
            ],
            "additionalProperties": false
          },
          {
            "type": "object",
            "properties": {
              "tipo": {
                "enum": [
                  "implicito",
                  "nativo"
                ]
              },
              "regla": {
                "type": "string"
              }
            },
            "required": [
              "tipo",
              "regla"
            ],
            "additionalProperties": false
          }
        ]
      },
      "Declaracion": {
        "type": "object",
        "properties": {
          "origen": {
            "$ref": "#/$defs/Origen"
          },
          "via": {
            "anyOf": [
              {
                "type": "string"
              },
              {
                "type": "null"
              }
            ]
          },
          "referencia": {
            "anyOf": [
              {
                "type": "string"
              },
              {
                "type": "null"
              }
            ]
          },
          "valor": {
            "$ref": "#/$defs/Valor"
          },
          "regla": {
            "type": "string"
          },
          "sustituciones": {
            "type": "array",
            "items": {
              "$ref": "#/$defs/ValorSustituido"
            }
          },
          "localizacion": {
            "type": "string"
          }
        },
        "required": [
          "origen",
          "via",
          "referencia",
          "valor",
          "regla"
        ],
        "additionalProperties": false
      },
      "Entrada": {
        "type": "object",
        "properties": {
          "orden": {
            "type": "integer"
          },
          "via": {
            "type": "string"
          },
          "referencia": {
            "type": "string"
          },
          "condicion": {
            "enum": [
              "observada",
              "no_observada",
              "definida"
            ]
          },
          "resumen": {
            "anyOf": [
              {
                "type": "string"
              },
              {
                "type": "null"
              }
            ]
          },
          "legibilidad": {
            "enum": [
              "legible",
              "ilegible",
              null
            ]
          },
          "error": {
            "type": "object",
            "properties": {
              "linea": {
                "type": "integer",
                "minimum": 1
              },
              "columna": {
                "type": "integer",
                "minimum": 1
              },
              "consecuencia": {
                "enum": [
                  "falla",
                  "descartada"
                ]
              }
            },
            "required": [
              "linea",
              "columna",
              "consecuencia"
            ],
            "additionalProperties": false
          }
        },
        "required": [
          "orden",
          "via",
          "referencia",
          "condicion",
          "resumen"
        ],
        "additionalProperties": false,
        "allOf": [
          {
            "if": {
              "properties": {
                "legibilidad": {
                  "const": "ilegible"
                }
              },
              "required": [
                "legibilidad"
              ]
            },
            "then": {
              "required": [
                "error"
              ]
            }
          }
        ]
      },
      "ValorSustituido": {
        "type": "object",
        "properties": {
          "tipo": {
            "enum": [
              "variable",
              "archivo"
            ]
          },
          "origen": {
            "type": "string"
          },
          "definido": {
            "type": "boolean"
          },
          "posicion": {
            "type": "object",
            "properties": {
              "linea": {
                "type": "integer"
              },
              "columna": {
                "type": "integer"
              }
            },
            "required": [
              "linea",
              "columna"
            ],
            "additionalProperties": false
          }
        },
        "required": [
          "tipo",
          "origen",
          "definido",
          "posicion"
        ],
        "additionalProperties": false
      },
      "ValorSustituidoUbicado": {
        "type": "object",
        "properties": {
          "tipo": {
            "enum": [
              "variable",
              "archivo"
            ]
          },
          "origen": {
            "type": "string"
          },
          "definido": {
            "type": "boolean"
          },
          "posicion": {
            "type": "object",
            "properties": {
              "linea": {
                "type": "integer"
              },
              "columna": {
                "type": "integer"
              }
            },
            "required": [
              "linea",
              "columna"
            ],
            "additionalProperties": false
          },
          "orden": {
            "type": "integer"
          },
          "referencia": {
            "type": "string"
          }
        },
        "required": [
          "tipo",
          "origen",
          "definido",
          "posicion",
          "orden",
          "referencia"
        ],
        "additionalProperties": false
      }
    }
  },
  "RespuestaPermiso": {
    "$schema": "https://json-schema.org/draft/2020-12/schema",
    "$id": "urn:rige:esquema-salida:permiso",
    "title": "Respuesta permiso de RIGE v2",
    "type": "object",
    "properties": {
      "esquema": {
        "const": 2
      },
      "proyecto": {
        "type": "string"
      },
      "entradas": {
        "type": "array",
        "items": {
          "$ref": "#/$defs/Entrada"
        }
      },
      "resumenEntradas": {
        "type": "string"
      },
      "agente": {
        "type": "string"
      },
      "consulta": {
        "type": "object",
        "properties": {
          "sujeto": {
            "type": "string"
          },
          "objetivo": {
            "type": "string"
          },
          "objetivoEvaluado": {
            "anyOf": [
              {
                "type": "string"
              },
              {
                "type": "null"
              }
            ]
          },
          "forma": {
            "enum": [
              "sujeto",
              "herramienta"
            ]
          },
          "herramienta": {
            "type": "string"
          }
        },
        "required": [
          "sujeto",
          "objetivo",
          "objetivoEvaluado",
          "forma"
        ],
        "additionalProperties": false
      },
      "decision": {
        "anyOf": [
          {
            "type": "string"
          },
          {
            "type": "null"
          }
        ]
      },
      "motivoSinDecision": {
        "anyOf": [
          {
            "type": "string"
          },
          {
            "type": "null"
          }
        ]
      },
      "determinante": {
        "anyOf": [
          {
            "type": "integer"
          },
          {
            "type": "null"
          }
        ]
      },
      "desplazadas": {
        "type": "array",
        "items": {
          "type": "integer"
        }
      },
      "nativaAnulada": {
        "anyOf": [
          {
            "type": "object",
            "properties": {
              "regla": {
                "type": "integer"
              },
              "por": {
                "type": "integer"
              }
            },
            "required": [
              "regla",
              "por"
            ],
            "additionalProperties": false
          },
          {
            "type": "null"
          }
        ]
      },
      "advertencias": {
        "type": "array",
        "items": {
          "type": "string"
        }
      },
      "declaraciones": {
        "type": "array",
        "items": {
          "type": "string"
        }
      },
      "cadena": {
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "indice": {
              "type": "integer"
            },
            "sujeto": {
              "type": "string"
            },
            "patron": {
              "type": "string"
            },
            "efecto": {
              "type": "string"
            },
            "origen": {
              "$ref": "#/$defs/Origen"
            },
            "declaracion": {
              "anyOf": [
                {
                  "$ref": "#/$defs/Declaracion"
                },
                {
                  "type": "null"
                }
              ]
            }
          },
          "required": [
            "indice",
            "sujeto",
            "patron",
            "efecto",
            "origen",
            "declaracion"
          ],
          "additionalProperties": false
        }
      },
      "reglas": {
        "type": "object",
        "additionalProperties": {
          "type": "string"
        }
      },
      "explicacion": {
        "anyOf": [
          {
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          {
            "type": "null"
          }
        ]
      },
      "porDefecto": {
        "type": "boolean"
      },
      "herramienta": {
        "type": "object",
        "properties": {
          "nombre": {
            "type": "string"
          },
          "ofrecida": {
            "type": "boolean"
          }
        },
        "required": [
          "nombre",
          "ofrecida"
        ],
        "additionalProperties": false
      }
    },
    "required": [
      "esquema",
      "proyecto",
      "entradas",
      "resumenEntradas",
      "agente",
      "consulta",
      "decision",
      "motivoSinDecision",
      "determinante",
      "desplazadas",
      "nativaAnulada",
      "advertencias",
      "declaraciones",
      "cadena",
      "reglas",
      "explicacion",
      "porDefecto"
    ],
    "additionalProperties": false,
    "$defs": {
      "Valor": {
        "anyOf": [
          {
            "type": "null"
          },
          {
            "type": "boolean"
          },
          {
            "type": "number"
          },
          {
            "type": "string"
          },
          {
            "type": "array",
            "items": {
              "$ref": "#/$defs/Valor"
            }
          },
          {
            "type": "object",
            "additionalProperties": {
              "$ref": "#/$defs/Valor"
            }
          }
        ]
      },
      "Origen": {
        "anyOf": [
          {
            "type": "object",
            "properties": {
              "tipo": {
                "const": "declarado"
              },
              "orden": {
                "type": "integer"
              },
              "posicion": {
                "type": "object",
                "properties": {
                  "linea": {
                    "type": "integer"
                  },
                  "columna": {
                    "type": "integer"
                  }
                },
                "required": [
                  "linea",
                  "columna"
                ],
                "additionalProperties": false
              }
            },
            "required": [
              "tipo",
              "orden",
              "posicion"
            ],
            "additionalProperties": false
          },
          {
            "type": "object",
            "properties": {
              "tipo": {
                "enum": [
                  "implicito",
                  "nativo"
                ]
              },
              "regla": {
                "type": "string"
              }
            },
            "required": [
              "tipo",
              "regla"
            ],
            "additionalProperties": false
          }
        ]
      },
      "Declaracion": {
        "type": "object",
        "properties": {
          "origen": {
            "$ref": "#/$defs/Origen"
          },
          "via": {
            "anyOf": [
              {
                "type": "string"
              },
              {
                "type": "null"
              }
            ]
          },
          "referencia": {
            "anyOf": [
              {
                "type": "string"
              },
              {
                "type": "null"
              }
            ]
          },
          "valor": {
            "$ref": "#/$defs/Valor"
          },
          "regla": {
            "type": "string"
          },
          "sustituciones": {
            "type": "array",
            "items": {
              "$ref": "#/$defs/ValorSustituido"
            }
          },
          "localizacion": {
            "type": "string"
          }
        },
        "required": [
          "origen",
          "via",
          "referencia",
          "valor",
          "regla"
        ],
        "additionalProperties": false
      },
      "Entrada": {
        "type": "object",
        "properties": {
          "orden": {
            "type": "integer"
          },
          "via": {
            "type": "string"
          },
          "referencia": {
            "type": "string"
          },
          "condicion": {
            "enum": [
              "observada",
              "no_observada",
              "definida"
            ]
          },
          "resumen": {
            "anyOf": [
              {
                "type": "string"
              },
              {
                "type": "null"
              }
            ]
          },
          "legibilidad": {
            "enum": [
              "legible",
              "ilegible",
              null
            ]
          },
          "error": {
            "type": "object",
            "properties": {
              "linea": {
                "type": "integer",
                "minimum": 1
              },
              "columna": {
                "type": "integer",
                "minimum": 1
              },
              "consecuencia": {
                "enum": [
                  "falla",
                  "descartada"
                ]
              }
            },
            "required": [
              "linea",
              "columna",
              "consecuencia"
            ],
            "additionalProperties": false
          }
        },
        "required": [
          "orden",
          "via",
          "referencia",
          "condicion",
          "resumen"
        ],
        "additionalProperties": false,
        "allOf": [
          {
            "if": {
              "properties": {
                "legibilidad": {
                  "const": "ilegible"
                }
              },
              "required": [
                "legibilidad"
              ]
            },
            "then": {
              "required": [
                "error"
              ]
            }
          }
        ]
      },
      "ValorSustituido": {
        "type": "object",
        "properties": {
          "tipo": {
            "enum": [
              "variable",
              "archivo"
            ]
          },
          "origen": {
            "type": "string"
          },
          "definido": {
            "type": "boolean"
          },
          "posicion": {
            "type": "object",
            "properties": {
              "linea": {
                "type": "integer"
              },
              "columna": {
                "type": "integer"
              }
            },
            "required": [
              "linea",
              "columna"
            ],
            "additionalProperties": false
          }
        },
        "required": [
          "tipo",
          "origen",
          "definido",
          "posicion"
        ],
        "additionalProperties": false
      }
    }
  },
  "RespuestaReglas": {
    "$schema": "https://json-schema.org/draft/2020-12/schema",
    "$id": "urn:rige:esquema-salida:reglas",
    "title": "Respuesta reglas de RIGE v2",
    "type": "object",
    "properties": {
      "esquema": {
        "const": 2
      },
      "proyecto": {
        "type": "string"
      },
      "entradas": {
        "type": "array",
        "items": {
          "$ref": "#/$defs/Entrada"
        }
      },
      "resumenEntradas": {
        "type": "string"
      },
      "agente": {
        "type": "string"
      },
      "lanzadoPor": {
        "type": "string"
      },
      "cadena": {
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "indice": {
              "type": "integer",
              "minimum": 1
            },
            "sujeto": {
              "type": "string"
            },
            "patron": {
              "type": "string"
            },
            "efecto": {
              "type": "string"
            },
            "origen": {
              "$ref": "#/$defs/Origen"
            },
            "declaracion": {
              "anyOf": [
                {
                  "$ref": "#/$defs/Declaracion"
                },
                {
                  "type": "null"
                }
              ]
            },
            "prevalece": {
              "type": "array",
              "items": {
                "type": "string"
              }
            }
          },
          "required": [
            "indice",
            "sujeto",
            "patron",
            "efecto",
            "origen",
            "declaracion",
            "prevalece"
          ],
          "additionalProperties": false
        }
      },
      "ejesParciales": {
        "type": "array",
        "items": {
          "type": "string"
        }
      },
      "declaraciones": {
        "type": "array",
        "items": {
          "type": "string"
        }
      },
      "advertencias": {
        "type": "array",
        "items": {
          "type": "string"
        }
      },
      "reglas": {
        "type": "object",
        "additionalProperties": {
          "type": "string"
        }
      },
      "matriz": {
        "type": "object",
        "properties": {
          "sujetos": {
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          "filas": {
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "agente": {
                  "type": "string"
                },
                "oculto": {
                  "type": "boolean"
                },
                "error": {
                  "anyOf": [
                    {
                      "type": "object",
                      "properties": {
                        "codigo": {
                          "type": "string"
                        },
                        "mensaje": {
                          "type": "string"
                        }
                      },
                      "required": [
                        "codigo",
                        "mensaje"
                      ],
                      "additionalProperties": false
                    },
                    {
                      "type": "null"
                    }
                  ]
                },
                "ejesParciales": {
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                },
                "declaraciones": {
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                },
                "advertencias": {
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                },
                "celdas": {
                  "type": "array",
                  "items": {
                    "type": "object",
                    "properties": {
                      "sujeto": {
                        "type": "string"
                      },
                      "efecto": {
                        "anyOf": [
                          {
                            "type": "string"
                          },
                          {
                            "type": "null"
                          }
                        ]
                      },
                      "prevalece": {
                        "anyOf": [
                          {
                            "type": "integer",
                            "minimum": 1
                          },
                          {
                            "type": "null"
                          }
                        ]
                      },
                      "motivo": {
                        "anyOf": [
                          {
                            "type": "string"
                          },
                          {
                            "type": "null"
                          }
                        ]
                      }
                    },
                    "required": [
                      "sujeto",
                      "efecto",
                      "prevalece",
                      "motivo"
                    ],
                    "additionalProperties": false
                  }
                }
              },
              "required": [
                "agente",
                "oculto",
                "error",
                "ejesParciales",
                "declaraciones",
                "advertencias",
                "celdas"
              ],
              "additionalProperties": false
            }
          },
          "noObservados": {
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "nombre": {
                  "type": "string"
                },
                "motivo": {
                  "anyOf": [
                    {
                      "type": "string"
                    },
                    {
                      "type": "null"
                    }
                  ]
                }
              },
              "required": [
                "nombre",
                "motivo"
              ],
              "additionalProperties": false
            }
          },
          "motivos": {
            "type": "array",
            "items": {
              "type": "string"
            }
          }
        },
        "required": [
          "sujetos",
          "filas",
          "noObservados",
          "motivos"
        ],
        "additionalProperties": false
      }
    },
    "required": [
      "esquema",
      "proyecto",
      "entradas",
      "resumenEntradas",
      "agente",
      "cadena",
      "ejesParciales",
      "declaraciones",
      "advertencias",
      "reglas",
      "matriz"
    ],
    "additionalProperties": false,
    "$defs": {
      "Valor": {
        "anyOf": [
          {
            "type": "null"
          },
          {
            "type": "boolean"
          },
          {
            "type": "number"
          },
          {
            "type": "string"
          },
          {
            "type": "array",
            "items": {
              "$ref": "#/$defs/Valor"
            }
          },
          {
            "type": "object",
            "additionalProperties": {
              "$ref": "#/$defs/Valor"
            }
          }
        ]
      },
      "Origen": {
        "anyOf": [
          {
            "type": "object",
            "properties": {
              "tipo": {
                "const": "declarado"
              },
              "orden": {
                "type": "integer"
              },
              "posicion": {
                "type": "object",
                "properties": {
                  "linea": {
                    "type": "integer"
                  },
                  "columna": {
                    "type": "integer"
                  }
                },
                "required": [
                  "linea",
                  "columna"
                ],
                "additionalProperties": false
              }
            },
            "required": [
              "tipo",
              "orden",
              "posicion"
            ],
            "additionalProperties": false
          },
          {
            "type": "object",
            "properties": {
              "tipo": {
                "enum": [
                  "implicito",
                  "nativo"
                ]
              },
              "regla": {
                "type": "string"
              }
            },
            "required": [
              "tipo",
              "regla"
            ],
            "additionalProperties": false
          }
        ]
      },
      "Declaracion": {
        "type": "object",
        "properties": {
          "origen": {
            "$ref": "#/$defs/Origen"
          },
          "via": {
            "anyOf": [
              {
                "type": "string"
              },
              {
                "type": "null"
              }
            ]
          },
          "referencia": {
            "anyOf": [
              {
                "type": "string"
              },
              {
                "type": "null"
              }
            ]
          },
          "valor": {
            "$ref": "#/$defs/Valor"
          },
          "regla": {
            "type": "string"
          },
          "sustituciones": {
            "type": "array",
            "items": {
              "$ref": "#/$defs/ValorSustituido"
            }
          },
          "localizacion": {
            "type": "string"
          }
        },
        "required": [
          "origen",
          "via",
          "referencia",
          "valor",
          "regla"
        ],
        "additionalProperties": false
      },
      "Entrada": {
        "type": "object",
        "properties": {
          "orden": {
            "type": "integer"
          },
          "via": {
            "type": "string"
          },
          "referencia": {
            "type": "string"
          },
          "condicion": {
            "enum": [
              "observada",
              "no_observada",
              "definida"
            ]
          },
          "resumen": {
            "anyOf": [
              {
                "type": "string"
              },
              {
                "type": "null"
              }
            ]
          },
          "legibilidad": {
            "enum": [
              "legible",
              "ilegible",
              null
            ]
          },
          "error": {
            "type": "object",
            "properties": {
              "linea": {
                "type": "integer",
                "minimum": 1
              },
              "columna": {
                "type": "integer",
                "minimum": 1
              },
              "consecuencia": {
                "enum": [
                  "falla",
                  "descartada"
                ]
              }
            },
            "required": [
              "linea",
              "columna",
              "consecuencia"
            ],
            "additionalProperties": false
          }
        },
        "required": [
          "orden",
          "via",
          "referencia",
          "condicion",
          "resumen"
        ],
        "additionalProperties": false,
        "allOf": [
          {
            "if": {
              "properties": {
                "legibilidad": {
                  "const": "ilegible"
                }
              },
              "required": [
                "legibilidad"
              ]
            },
            "then": {
              "required": [
                "error"
              ]
            }
          }
        ]
      },
      "ValorSustituido": {
        "type": "object",
        "properties": {
          "tipo": {
            "enum": [
              "variable",
              "archivo"
            ]
          },
          "origen": {
            "type": "string"
          },
          "definido": {
            "type": "boolean"
          },
          "posicion": {
            "type": "object",
            "properties": {
              "linea": {
                "type": "integer"
              },
              "columna": {
                "type": "integer"
              }
            },
            "required": [
              "linea",
              "columna"
            ],
            "additionalProperties": false
          }
        },
        "required": [
          "tipo",
          "origen",
          "definido",
          "posicion"
        ],
        "additionalProperties": false
      }
    }
  },
  "RespuestaAgentes": {
    "$schema": "https://json-schema.org/draft/2020-12/schema",
    "$id": "urn:rige:esquema-salida:agentes",
    "title": "Respuesta agentes de RIGE v2",
    "type": "object",
    "properties": {
      "esquema": {
        "const": 2
      },
      "proyecto": {
        "type": "string"
      },
      "entradas": {
        "type": "array",
        "items": {
          "$ref": "#/$defs/Entrada"
        }
      },
      "resumenEntradas": {
        "type": "string"
      },
      "agentes": {
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "nombre": {
              "type": "string"
            },
            "origen": {
              "enum": [
                "nativo",
                "declarado"
              ]
            },
            "modo": {
              "type": "string"
            },
            "oculto": {
              "type": "boolean"
            }
          },
          "required": [
            "nombre",
            "origen",
            "modo",
            "oculto"
          ],
          "additionalProperties": false
        }
      },
      "eliminados": {
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "nombre": {
              "type": "string"
            },
            "declaracion": {
              "$ref": "#/$defs/Declaracion"
            }
          },
          "required": [
            "nombre",
            "declaracion"
          ],
          "additionalProperties": false
        }
      },
      "incompleta": {
        "type": "boolean"
      },
      "motivos": {
        "type": "array",
        "items": {
          "type": "string"
        }
      },
      "reglas": {
        "type": "object",
        "additionalProperties": {
          "type": "string"
        }
      },
      "declaraciones": {
        "type": "array",
        "items": {
          "type": "string"
        }
      }
    },
    "required": [
      "esquema",
      "proyecto",
      "entradas",
      "resumenEntradas",
      "agentes",
      "eliminados",
      "incompleta",
      "motivos",
      "reglas",
      "declaraciones"
    ],
    "additionalProperties": false,
    "$defs": {
      "Valor": {
        "anyOf": [
          {
            "type": "null"
          },
          {
            "type": "boolean"
          },
          {
            "type": "number"
          },
          {
            "type": "string"
          },
          {
            "type": "array",
            "items": {
              "$ref": "#/$defs/Valor"
            }
          },
          {
            "type": "object",
            "additionalProperties": {
              "$ref": "#/$defs/Valor"
            }
          }
        ]
      },
      "Origen": {
        "anyOf": [
          {
            "type": "object",
            "properties": {
              "tipo": {
                "const": "declarado"
              },
              "orden": {
                "type": "integer"
              },
              "posicion": {
                "type": "object",
                "properties": {
                  "linea": {
                    "type": "integer"
                  },
                  "columna": {
                    "type": "integer"
                  }
                },
                "required": [
                  "linea",
                  "columna"
                ],
                "additionalProperties": false
              }
            },
            "required": [
              "tipo",
              "orden",
              "posicion"
            ],
            "additionalProperties": false
          },
          {
            "type": "object",
            "properties": {
              "tipo": {
                "enum": [
                  "implicito",
                  "nativo"
                ]
              },
              "regla": {
                "type": "string"
              }
            },
            "required": [
              "tipo",
              "regla"
            ],
            "additionalProperties": false
          }
        ]
      },
      "Declaracion": {
        "type": "object",
        "properties": {
          "origen": {
            "$ref": "#/$defs/Origen"
          },
          "via": {
            "anyOf": [
              {
                "type": "string"
              },
              {
                "type": "null"
              }
            ]
          },
          "referencia": {
            "anyOf": [
              {
                "type": "string"
              },
              {
                "type": "null"
              }
            ]
          },
          "valor": {
            "$ref": "#/$defs/Valor"
          },
          "regla": {
            "type": "string"
          },
          "sustituciones": {
            "type": "array",
            "items": {
              "$ref": "#/$defs/ValorSustituido"
            }
          },
          "localizacion": {
            "type": "string"
          }
        },
        "required": [
          "origen",
          "via",
          "referencia",
          "valor",
          "regla"
        ],
        "additionalProperties": false
      },
      "Entrada": {
        "type": "object",
        "properties": {
          "orden": {
            "type": "integer"
          },
          "via": {
            "type": "string"
          },
          "referencia": {
            "type": "string"
          },
          "condicion": {
            "enum": [
              "observada",
              "no_observada",
              "definida"
            ]
          },
          "resumen": {
            "anyOf": [
              {
                "type": "string"
              },
              {
                "type": "null"
              }
            ]
          },
          "legibilidad": {
            "enum": [
              "legible",
              "ilegible",
              null
            ]
          },
          "error": {
            "type": "object",
            "properties": {
              "linea": {
                "type": "integer",
                "minimum": 1
              },
              "columna": {
                "type": "integer",
                "minimum": 1
              },
              "consecuencia": {
                "enum": [
                  "falla",
                  "descartada"
                ]
              }
            },
            "required": [
              "linea",
              "columna",
              "consecuencia"
            ],
            "additionalProperties": false
          }
        },
        "required": [
          "orden",
          "via",
          "referencia",
          "condicion",
          "resumen"
        ],
        "additionalProperties": false,
        "allOf": [
          {
            "if": {
              "properties": {
                "legibilidad": {
                  "const": "ilegible"
                }
              },
              "required": [
                "legibilidad"
              ]
            },
            "then": {
              "required": [
                "error"
              ]
            }
          }
        ]
      },
      "ValorSustituido": {
        "type": "object",
        "properties": {
          "tipo": {
            "enum": [
              "variable",
              "archivo"
            ]
          },
          "origen": {
            "type": "string"
          },
          "definido": {
            "type": "boolean"
          },
          "posicion": {
            "type": "object",
            "properties": {
              "linea": {
                "type": "integer"
              },
              "columna": {
                "type": "integer"
              }
            },
            "required": [
              "linea",
              "columna"
            ],
            "additionalProperties": false
          }
        },
        "required": [
          "tipo",
          "origen",
          "definido",
          "posicion"
        ],
        "additionalProperties": false
      }
    }
  },
  "RespuestaEntradas": {
    "$schema": "https://json-schema.org/draft/2020-12/schema",
    "$id": "urn:rige:esquema-salida:entradas",
    "title": "Respuesta entradas de RIGE v2",
    "type": "object",
    "properties": {
      "esquema": {
        "const": 2
      },
      "proyecto": {
        "type": "string"
      },
      "resumenEntradas": {
        "type": "string"
      },
      "declaraciones": {
        "type": "array",
        "items": {
          "type": "string"
        }
      },
      "reglas": {
        "type": "object",
        "additionalProperties": {
          "type": "string"
        }
      },
      "vias": {
        "type": "array",
        "items": {
          "$ref": "#/$defs/Via"
        }
      },
      "entradas": {
        "type": "array",
        "items": {
          "$ref": "#/$defs/Entrada"
        }
      }
    },
    "required": [
      "esquema",
      "proyecto",
      "resumenEntradas",
      "declaraciones",
      "reglas",
      "entradas"
    ],
    "additionalProperties": false,
    "$defs": {
      "Via": {
        "type": "object",
        "properties": {
          "via": {
            "type": "string"
          },
          "estado": {
            "enum": [
              "presente",
              "ausente",
              "no_observada"
            ]
          },
          "cantidad": {
            "type": "integer",
            "minimum": 0
          },
          "revisados": {
            "type": "array",
            "items": {
              "type": "string"
            }
          }
        },
        "required": [
          "via",
          "estado",
          "cantidad",
          "revisados"
        ],
        "additionalProperties": false
      },
      "Entrada": {
        "type": "object",
        "properties": {
          "orden": {
            "type": "integer"
          },
          "via": {
            "type": "string"
          },
          "referencia": {
            "type": "string"
          },
          "condicion": {
            "enum": [
              "observada",
              "no_observada",
              "definida"
            ]
          },
          "resumen": {
            "anyOf": [
              {
                "type": "string"
              },
              {
                "type": "null"
              }
            ]
          },
          "legibilidad": {
            "enum": [
              "legible",
              "ilegible",
              null
            ]
          },
          "error": {
            "type": "object",
            "properties": {
              "linea": {
                "type": "integer",
                "minimum": 1
              },
              "columna": {
                "type": "integer",
                "minimum": 1
              },
              "consecuencia": {
                "enum": [
                  "falla",
                  "descartada"
                ]
              }
            },
            "required": [
              "linea",
              "columna",
              "consecuencia"
            ],
            "additionalProperties": false
          }
        },
        "required": [
          "orden",
          "via",
          "referencia",
          "condicion",
          "resumen"
        ],
        "additionalProperties": false,
        "allOf": [
          {
            "if": {
              "properties": {
                "legibilidad": {
                  "const": "ilegible"
                }
              },
              "required": [
                "legibilidad"
              ]
            },
            "then": {
              "required": [
                "error"
              ]
            }
          }
        ]
      }
    }
  },
  "RespuestaHallazgos": {
    "$schema": "https://json-schema.org/draft/2020-12/schema",
    "$id": "urn:rige:esquema-salida:hallazgos",
    "title": "Respuesta hallazgos de RIGE v2",
    "type": "object",
    "properties": {
      "esquema": {
        "const": 2
      },
      "proyecto": {
        "type": "string"
      },
      "resumenEntradas": {
        "type": "string"
      },
      "declaraciones": {
        "type": "array",
        "items": {
          "type": "string"
        }
      },
      "reglas": {
        "type": "object",
        "additionalProperties": {
          "type": "string"
        }
      },
      "entradas": {
        "type": "array",
        "items": {
          "$ref": "#/$defs/Entrada"
        }
      },
      "incompleta": {
        "type": "boolean"
      },
      "motivos": {
        "type": "array",
        "items": {
          "type": "string"
        }
      },
      "hallazgos": {
        "type": "array",
        "items": {
          "$ref": "#/$defs/Hallazgo"
        }
      },
      "resumen": {
        "type": "object",
        "properties": {
          "elementos": {
            "anyOf": [
              {
                "type": "object",
                "properties": {
                  "agentes": {
                    "type": "integer",
                    "minimum": 0
                  },
                  "comandos": {
                    "type": "integer",
                    "minimum": 0
                  },
                  "entradas": {
                    "type": "integer",
                    "minimum": 0
                  }
                },
                "required": [
                  "agentes",
                  "comandos",
                  "entradas"
                ],
                "additionalProperties": false
              },
              {
                "type": "null"
              }
            ]
          },
          "hallazgos": {
            "type": "object",
            "properties": {
              "entrada-ilegible": {
                "type": "integer",
                "minimum": 0
              },
              "entrada-descartada": {
                "type": "integer",
                "minimum": 0
              },
              "sustitucion-sin-valor": {
                "type": "integer",
                "minimum": 0
              },
              "referencia-no-resuelta": {
                "type": "integer",
                "minimum": 0
              },
              "regla-sin-efecto": {
                "type": "integer",
                "minimum": 0
              },
              "elemento-sin-uso": {
                "type": "integer",
                "minimum": 0
              }
            },
            "required": [
              "entrada-ilegible",
              "entrada-descartada",
              "sustitucion-sin-valor",
              "referencia-no-resuelta",
              "regla-sin-efecto",
              "elemento-sin-uso"
            ],
            "additionalProperties": false
          }
        },
        "required": [
          "elementos",
          "hallazgos"
        ],
        "additionalProperties": false
      }
    },
    "required": [
      "esquema",
      "proyecto",
      "resumenEntradas",
      "declaraciones",
      "reglas",
      "entradas",
      "incompleta",
      "motivos",
      "hallazgos",
      "resumen"
    ],
    "additionalProperties": false,
    "$defs": {
      "Entrada": {
        "type": "object",
        "properties": {
          "orden": {
            "type": "integer"
          },
          "via": {
            "type": "string"
          },
          "referencia": {
            "type": "string"
          },
          "condicion": {
            "enum": [
              "observada",
              "no_observada",
              "definida"
            ]
          },
          "resumen": {
            "anyOf": [
              {
                "type": "string"
              },
              {
                "type": "null"
              }
            ]
          },
          "legibilidad": {
            "enum": [
              "legible",
              "ilegible",
              null
            ]
          },
          "error": {
            "type": "object",
            "properties": {
              "linea": {
                "type": "integer",
                "minimum": 1
              },
              "columna": {
                "type": "integer",
                "minimum": 1
              },
              "consecuencia": {
                "enum": [
                  "falla",
                  "descartada"
                ]
              }
            },
            "required": [
              "linea",
              "columna",
              "consecuencia"
            ],
            "additionalProperties": false
          }
        },
        "required": [
          "orden",
          "via",
          "referencia",
          "condicion",
          "resumen"
        ],
        "additionalProperties": false,
        "allOf": [
          {
            "if": {
              "properties": {
                "legibilidad": {
                  "const": "ilegible"
                }
              },
              "required": [
                "legibilidad"
              ]
            },
            "then": {
              "required": [
                "error"
              ]
            }
          }
        ]
      },
      "Hallazgo": {
        "type": "object",
        "properties": {
          "tipo": {
            "enum": [
              "entrada-ilegible",
              "entrada-descartada",
              "sustitucion-sin-valor",
              "referencia-no-resuelta",
              "regla-sin-efecto",
              "elemento-sin-uso"
            ]
          },
          "causa": {
            "type": "string"
          },
          "entrada": {
            "type": "object",
            "properties": {
              "orden": {
                "type": "integer"
              },
              "via": {
                "type": "string"
              },
              "referencia": {
                "type": "string"
              },
              "condicion": {
                "enum": [
                  "observada",
                  "definida"
                ]
              }
            },
            "required": [
              "orden",
              "via",
              "referencia",
              "condicion"
            ],
            "additionalProperties": false
          },
          "posicion": {
            "type": "object",
            "properties": {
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
              "linea",
              "columna"
            ],
            "additionalProperties": false
          },
          "clave": {
            "anyOf": [
              {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              {
                "type": "null"
              }
            ]
          },
          "parametros": {
            "type": "object",
            "additionalProperties": {
              "type": "string"
            }
          },
          "localizacion": {
            "type": "string"
          },
          "explicacion": {
            "type": "string"
          }
        },
        "required": [
          "tipo",
          "causa",
          "entrada",
          "posicion",
          "clave",
          "parametros",
          "localizacion"
        ],
        "additionalProperties": false
      }
    }
  },
  "RespuestaError": {
    "$schema": "https://json-schema.org/draft/2020-12/schema",
    "$id": "urn:rige:esquema-salida:error",
    "title": "Respuesta error de RIGE v2",
    "type": "object",
    "properties": {
      "esquema": {
        "const": 2
      },
      "error": {
        "type": "object",
        "properties": {
          "codigo": {
            "type": "string"
          },
          "mensaje": {
            "type": "string"
          },
          "stack": {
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
    "required": [
      "esquema",
      "error"
    ],
    "additionalProperties": false
  },
  "RespuestaAdvertencia": {
    "$schema": "https://json-schema.org/draft/2020-12/schema",
    "$id": "urn:rige:esquema-salida:advertencia",
    "title": "Respuesta advertencia de RIGE v2",
    "type": "object",
    "properties": {
      "esquema": {
        "const": 2
      },
      "advertencia": {
        "type": "object",
        "properties": {
          "codigo": {
            "type": "string"
          },
          "mensaje": {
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
    "required": [
      "esquema",
      "advertencia"
    ],
    "additionalProperties": false
  },
  "RespuestaTiempos": {
    "$schema": "https://json-schema.org/draft/2020-12/schema",
    "$id": "urn:rige:esquema-salida:tiempos",
    "title": "Respuesta tiempos de RIGE v2",
    "type": "object",
    "properties": {
      "esquema": {
        "const": 2
      },
      "tiempos": {
        "type": "object",
        "properties": {
          "arranqueMs": {
            "type": "number",
            "minimum": 0
          },
          "lecturaMs": {
            "type": "number",
            "minimum": 0
          },
          "resolucionMs": {
            "type": "number",
            "minimum": 0
          },
          "salidaMs": {
            "type": "number",
            "minimum": 0
          },
          "totalMs": {
            "type": "number",
            "minimum": 0
          }
        },
        "required": [
          "arranqueMs",
          "lecturaMs",
          "resolucionMs",
          "salidaMs",
          "totalMs"
        ],
        "additionalProperties": false
      }
    },
    "required": [
      "esquema",
      "tiempos"
    ],
    "additionalProperties": false
  },
  "RespuestaComparacion": {
    "$schema": "https://json-schema.org/draft/2020-12/schema",
    "$id": "urn:rige:esquema-salida:comparacion",
    "title": "Comparación de resoluciones guardadas de RIGE v2",
    "type": "object",
    "properties": {
      "esquema": {
        "const": 2
      },
      "proyecto": {
        "type": "string"
      },
      "desde": {
        "$ref": "#/$defs/Foto"
      },
      "hasta": {
        "$ref": "#/$defs/Foto"
      },
      "agentes": {
        "type": "object",
        "properties": {
          "agregados": {
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          "quitados": {
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          "comunes": {
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          "inciertos": {
            "type": "array",
            "items": {
              "type": "string"
            }
          }
        },
        "required": [
          "agregados",
          "quitados",
          "comunes",
          "inciertos"
        ],
        "additionalProperties": false
      },
      "comparaciones": {
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "agente": {
              "type": "string"
            },
            "cambios": {
              "type": "array",
              "items": {
                "$ref": "#/$defs/Cambio"
              }
            },
            "resumen": {
              "$ref": "#/$defs/Resumen"
            }
          },
          "required": [
            "agente",
            "cambios",
            "resumen"
          ],
          "additionalProperties": false
        }
      },
      "resumen": {
        "$ref": "#/$defs/Resumen"
      },
      "parcial": {
        "type": "boolean"
      },
      "sustituciones": {
        "const": "solo-representacion-protegida"
      }
    },
    "required": [
      "esquema",
      "proyecto",
      "desde",
      "hasta",
      "agentes",
      "comparaciones",
      "resumen",
      "parcial",
      "sustituciones"
    ],
    "additionalProperties": false,
    "$defs": {
      "Valor": {
        "anyOf": [
          {
            "type": "null"
          },
          {
            "type": "boolean"
          },
          {
            "type": "number"
          },
          {
            "type": "string"
          },
          {
            "type": "array",
            "items": {
              "$ref": "#/$defs/Valor"
            }
          },
          {
            "type": "object",
            "additionalProperties": {
              "$ref": "#/$defs/Valor"
            }
          }
        ]
      },
      "Origen": {
        "anyOf": [
          {
            "type": "object",
            "properties": {
              "tipo": {
                "const": "declarado"
              },
              "orden": {
                "type": "integer"
              },
              "posicion": {
                "type": "object",
                "properties": {
                  "linea": {
                    "type": "integer"
                  },
                  "columna": {
                    "type": "integer"
                  }
                },
                "required": [
                  "linea",
                  "columna"
                ],
                "additionalProperties": false
              }
            },
            "required": [
              "tipo",
              "orden",
              "posicion"
            ],
            "additionalProperties": false
          },
          {
            "type": "object",
            "properties": {
              "tipo": {
                "enum": [
                  "implicito",
                  "nativo"
                ]
              },
              "regla": {
                "type": "string"
              }
            },
            "required": [
              "tipo",
              "regla"
            ],
            "additionalProperties": false
          }
        ]
      },
      "Declaracion": {
        "type": "object",
        "properties": {
          "origen": {
            "$ref": "#/$defs/Origen"
          },
          "via": {
            "anyOf": [
              {
                "type": "string"
              },
              {
                "type": "null"
              }
            ]
          },
          "referencia": {
            "anyOf": [
              {
                "type": "string"
              },
              {
                "type": "null"
              }
            ]
          },
          "valor": {
            "$ref": "#/$defs/Valor"
          },
          "regla": {
            "type": "string"
          },
          "sustituciones": {
            "type": "array",
            "items": {
              "$ref": "#/$defs/ValorSustituido"
            }
          },
          "localizacion": {
            "type": "string"
          }
        },
        "required": [
          "origen",
          "via",
          "referencia",
          "valor",
          "regla"
        ],
        "additionalProperties": false
      },
      "Entrada": {
        "type": "object",
        "properties": {
          "orden": {
            "type": "integer"
          },
          "via": {
            "type": "string"
          },
          "referencia": {
            "type": "string"
          },
          "condicion": {
            "enum": [
              "observada",
              "no_observada",
              "definida"
            ]
          },
          "resumen": {
            "anyOf": [
              {
                "type": "string"
              },
              {
                "type": "null"
              }
            ]
          },
          "legibilidad": {
            "enum": [
              "legible",
              "ilegible",
              null
            ]
          },
          "error": {
            "type": "object",
            "properties": {
              "linea": {
                "type": "integer",
                "minimum": 1
              },
              "columna": {
                "type": "integer",
                "minimum": 1
              },
              "consecuencia": {
                "enum": [
                  "falla",
                  "descartada"
                ]
              }
            },
            "required": [
              "linea",
              "columna",
              "consecuencia"
            ],
            "additionalProperties": false
          }
        },
        "required": [
          "orden",
          "via",
          "referencia",
          "condicion",
          "resumen"
        ],
        "additionalProperties": false,
        "allOf": [
          {
            "if": {
              "properties": {
                "legibilidad": {
                  "const": "ilegible"
                }
              },
              "required": [
                "legibilidad"
              ]
            },
            "then": {
              "required": [
                "error"
              ]
            }
          }
        ]
      },
      "ValorSustituido": {
        "type": "object",
        "properties": {
          "tipo": {
            "enum": [
              "variable",
              "archivo"
            ]
          },
          "origen": {
            "type": "string"
          },
          "definido": {
            "type": "boolean"
          },
          "posicion": {
            "type": "object",
            "properties": {
              "linea": {
                "type": "integer"
              },
              "columna": {
                "type": "integer"
              }
            },
            "required": [
              "linea",
              "columna"
            ],
            "additionalProperties": false
          }
        },
        "required": [
          "tipo",
          "origen",
          "definido",
          "posicion"
        ],
        "additionalProperties": false
      },
      "ValorSustituidoUbicado": {
        "type": "object",
        "properties": {
          "tipo": {
            "enum": [
              "variable",
              "archivo"
            ]
          },
          "origen": {
            "type": "string"
          },
          "definido": {
            "type": "boolean"
          },
          "posicion": {
            "type": "object",
            "properties": {
              "linea": {
                "type": "integer"
              },
              "columna": {
                "type": "integer"
              }
            },
            "required": [
              "linea",
              "columna"
            ],
            "additionalProperties": false
          },
          "orden": {
            "type": "integer"
          },
          "referencia": {
            "type": "string"
          }
        },
        "required": [
          "tipo",
          "origen",
          "definido",
          "posicion",
          "orden",
          "referencia"
        ],
        "additionalProperties": false
      },
      "Resumen": {
        "type": "object",
        "properties": {
          "cambiadas": {
            "type": "integer",
            "minimum": 0
          },
          "agregadas": {
            "type": "integer",
            "minimum": 0
          },
          "quitadas": {
            "type": "integer",
            "minimum": 0
          },
          "sinCambio": {
            "type": "integer",
            "minimum": 0
          }
        },
        "required": [
          "cambiadas",
          "agregadas",
          "quitadas",
          "sinCambio"
        ],
        "additionalProperties": false
      },
      "Foto": {
        "type": "object",
        "properties": {
          "id": {
            "type": "integer",
            "minimum": 1
          },
          "instante": {
            "type": "string"
          },
          "entradas": {
            "type": "array",
            "items": {
              "$ref": "#/$defs/Entrada"
            }
          },
          "resumenEntradas": {
            "type": "string"
          },
          "noComparables": {
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "ruta": {
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                },
                "regla": {
                  "type": "string"
                },
                "sustituciones": {
                  "type": "array",
                  "items": {
                    "$ref": "#/$defs/ValorSustituidoUbicado"
                  }
                }
              },
              "required": [
                "ruta",
                "regla"
              ],
              "additionalProperties": false
            }
          },
          "motivosAgentes": {
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          "reglas": {
            "type": "object",
            "additionalProperties": {
              "type": "string"
            }
          }
        },
        "required": [
          "id",
          "instante",
          "entradas",
          "resumenEntradas",
          "noComparables",
          "motivosAgentes",
          "reglas"
        ],
        "additionalProperties": false
      },
      "Lado": {
        "type": "object",
        "properties": {
          "valor": {
            "$ref": "#/$defs/Valor"
          },
          "determinante": {
            "$ref": "#/$defs/Declaracion"
          }
        },
        "required": [
          "valor",
          "determinante"
        ],
        "additionalProperties": false
      },
      "Cambio": {
        "type": "object",
        "properties": {
          "ruta": {
            "type": "array",
            "items": {
              "type": "string"
            }
          },
          "tipo": {
            "enum": [
              "agregada",
              "quitada",
              "cambiada"
            ]
          },
          "motivos": {
            "type": "array",
            "items": {
              "enum": [
                "valor",
                "procedencia"
              ]
            }
          },
          "antes": {
            "anyOf": [
              {
                "$ref": "#/$defs/Lado"
              },
              {
                "type": "null"
              }
            ]
          },
          "despues": {
            "anyOf": [
              {
                "$ref": "#/$defs/Lado"
              },
              {
                "type": "null"
              }
            ]
          }
        },
        "required": [
          "ruta",
          "tipo",
          "motivos",
          "antes",
          "despues"
        ],
        "additionalProperties": false
      }
    }
  },
  "RespuestaProyectosRecientes": {
    "$schema": "https://json-schema.org/draft/2020-12/schema",
    "$id": "urn:rige:esquema-salida:proyectos-recientes",
    "title": "Proyectos recientes de RIGE v2",
    "type": "object",
    "properties": {
      "esquema": {
        "const": 2
      },
      "proyectos": {
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "proyecto": {
              "type": "string"
            },
            "id": {
              "type": "integer",
              "minimum": 1
            },
            "instante": {
              "type": "string"
            },
            "cantidad": {
              "type": "integer",
              "minimum": 1
            }
          },
          "required": [
            "proyecto",
            "id",
            "instante",
            "cantidad"
          ],
          "additionalProperties": false
        }
      }
    },
    "required": [
      "esquema",
      "proyectos"
    ],
    "additionalProperties": false
  },
  "RespuestaHistorialProyecto": {
    "$schema": "https://json-schema.org/draft/2020-12/schema",
    "$id": "urn:rige:esquema-salida:historial-proyecto",
    "title": "Respuesta historial de proyecto de RIGE v2",
    "type": "object",
    "additionalProperties": false,
    "required": [
      "esquema",
      "proyecto",
      "analisis"
    ],
    "properties": {
      "esquema": {
        "const": 2
      },
      "proyecto": {
        "type": "string"
      },
      "analisis": {
        "type": "array",
        "items": {
          "type": "object",
          "additionalProperties": false,
          "required": [
            "id",
            "instante",
            "resumenEntradas"
          ],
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
          }
        }
      }
    }
  },
  "RespuestaEstado": {
    "$schema": "https://json-schema.org/draft/2020-12/schema",
    "$id": "urn:rige:esquema-salida:estado",
    "title": "Estado del almacén de RIGE (CLI) v2",
    "type": "object",
    "properties": {
      "esquema": {
        "const": 2
      },
      "almacen": {
        "type": "object",
        "properties": {
          "ruta": {
            "type": "string"
          },
          "existe": {
            "type": "boolean"
          },
          "versionEsquema": {
            "type": [
              "integer",
              "null"
            ]
          }
        },
        "required": [
          "ruta",
          "existe",
          "versionEsquema"
        ],
        "additionalProperties": false
      }
    },
    "required": [
      "esquema",
      "almacen"
    ],
    "additionalProperties": false
  }
} as const;
