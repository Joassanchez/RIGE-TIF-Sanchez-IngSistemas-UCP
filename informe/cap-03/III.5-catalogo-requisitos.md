## III.5 · Catálogo de requisitos

El catálogo se construye a partir del relevamiento técnico, los hallazgos del análisis y los acuerdos con la referente. Comprende 27 requisitos: 17 funcionales y 10 no funcionales de seguridad, fiabilidad, mantenibilidad, portabilidad, rendimiento y cumplimiento normativo. La referente valida 20 en la sesión del 26/09/2026 y 7 en la extensión del 01/10/2026, cuya constancia firma el 15/10/2026. La segunda extensión del 15/10/2026 confirma precisiones posteriores a aquella sesión (Anexo II, A.II.1).

El catálogo registra 27 requisitos validados en sus criterios de aceptación, sin pendientes. La observación de la referente sobre el motivo de prioridad de RNF-04 se atiende en `2.0.0` con el aviso de la web, sin cambiar el compromiso del requisito (XI.4; Anexo III, D-76). Los demás cambios posteriores se confirman por correo de la referente del 17/11/2026, incluidos tres confirmados por delegación (Anexo II, A.II.1). Las precisiones y sus estados constan en las fichas del Anexo III, A.III.6.

La prioridad sigue MoSCoW (Clegg y Barker, 1994): 18 Must (el MVP de V.5), 6 Should (con RF-10, RF-11, RF-12 y RNF-08 incorporados en `v1.0.0`, RNF-07 cumplido en contenedor y RNF-06 acreditado parcialmente, según VI.5), 2 Could y 1 Won't (diferidos). Las ampliaciones de `v1.0.0` enumeradas en III.3 y III.4 quedan fuera del catálogo, confirmadas por la referente el 17/11/2026, y cuentan con pruebas unitarias y de regresión sin fichas de criterios de aceptación en el Libro (VI.2; VI.5).

La Tabla 21 sintetiza el catálogo de requisitos; las fichas completas y la matriz de trazabilidad en doble vía constan en el Anexo III.

| **Cód.** | **Enunciado sintético**                                                                        | **Tipo**       | **Prioridad** |
|----------|------------------------------------------------------------------------------------------------|----------------|---------------|
| RF-01    | Valor efectivo de cada clave de un agente, o de la solicitada, con su procedencia y las declaraciones desplazadas | Funcional      | Must          |
| RF-02    | Decisión de permiso para una acción, con la cadena de reglas, la determinante y su explicación | Funcional      | Must          |
| RF-03    | Consulta de valores, permisos y hallazgos por línea de comandos, con salida estructurada, determinista y versionada | Funcional      | Must          |
| RF-04    | Descubrimiento de las entradas aplicables, con precedencia y legibilidad                       | Funcional      | Must          |
| RF-05    | Rechazo de los resultados ante una versión de OpenCode distinta de la 1.18.25                                | Funcional      | Must          |
| RF-06    | Distinción de valores implícitos y de reglas nativas                                           | Funcional      | Must          |
| RF-07    | Detección de los seis tipos de hallazgo, con su localización y su explicación                  | Funcional      | Must          |
| RF-08    | Advertencia ante un comando de terminal compuesto                                              | Funcional      | Must          |
| RF-09    | Advertencia cuando una declaración del usuario desactiva o debilita una protección nativa de denegación o confirmación | Funcional | Must |
| RF-10    | Efecto de la decisión sobre la oferta de la herramienta de acción al modelo                                | Funcional      | Should        |
| RF-11    | Resumen del ecosistema por tipo de elemento y por tipo de hallazgo                             | Funcional      | Should        |
| RF-12    | Localización de cada declaración en el formato `ruta:línea:columna`                            | Funcional      | Should        |
| RF-13    | Relaciones entre los elementos del ecosistema                                                  | Funcional      | Could         |
| RF-14    | Estado resuelto completo por línea de comandos                                                 | Funcional      | Could         |
| RF-15    | Matriz de agentes por tipo de permiso y consulta inversa por acción (distinta de la matriz general por sujeto de III.4) | Funcional      | Won't         |
| RF-16    | Listado de los agentes del proyecto, declarados e incorporados por la herramienta              | Funcional      | Must          |
| RF-17    | Conservación y recuperación de cada resolución con su fecha y el resumen de las entradas leídas | Funcional      | Must          |
| RNF-01   | Solo lectura sobre las entradas de configuración                                               | Seguridad      | Must          |
| RNF-02   | Fidelidad de la resolución respecto de OpenCode 1.18.25                                        | Fiabilidad     | Must          |
| RNF-03   | Independencia del núcleo respecto del adaptador                                                | Mantenibilidad | Must          |
| RNF-04   | Exclusión del contenido incorporado por sustitución de variables de entorno o de archivos | Seguridad      | Must          |
| RNF-05   | Ausencia de conexiones salientes durante el análisis                                           | Seguridad      | Must          |
| RNF-06   | Resolución de rutas en Ubuntu 26.04 y Windows 11, con instalación sin privilegios              | Portabilidad   | Should        |
| RNF-07   | Tiempo máximo de una consulta por línea de comandos                                            | Rendimiento    | Should        |
| RNF-08   | Compatibilidad del esquema de salida entre versiones                                           | Mantenibilidad | Should        |
| RNF-09   | Atención exclusiva de solicitudes dirigidas a la dirección local por la interfaz web           | Seguridad      | Must          |
| RNF-10   | Conservación del aviso y la licencia del código incorporado                                    | Cumplimiento normativo | Must          |

*Tabla 21. Síntesis del catálogo de requisitos. Fichas completas en el Anexo III. Fuente: elaboración propia.*
