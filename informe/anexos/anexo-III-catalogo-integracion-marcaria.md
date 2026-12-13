## A.III.6 · Fichas de los requisitos

Cada ficha sintetiza seis campos: identificador, enunciado, tipo, prioridad con el motivo de su asignación, criterio de aceptación ejecutable y trazabilidad. El Libro de trabajo contiene, para cada requisito, los once campos que fija la cátedra. La trazabilidad usa las siglas siguientes:

- H-nn: resultados del relevamiento técnico (Anexo I, A.I.3); H-24 incorpora la verificación de rutas registrada en A.I.10.
- HA-n: resultados del análisis, sobre los datos de II.3 y las conclusiones de II.6.1.
- L-nn: decisiones del acta del 26/09/2026 (Anexo II, A.II.1).
- E-nn: acuerdos de esa acta sobre el entorno (Anexo II, A.II.1).
- D-nn: decisiones del registro del Anexo III, A.III.1.
- R-nn: precisiones R-01 a R-23 sometidas a la referente, con su estado en la Tabla A.II.2 (Anexo II, A.II.1).
- C1 a C10: puntos de la respuesta por correo de la referente del 17/11/2026 (Anexo II, A.II.1).

La trazabilidad de origen se establece con la evidencia y las actas; las decisiones documentan el método y el diseño. La validación y las precisiones confirmadas se distinguen en III.5 y en la trazabilidad de cada ficha.

Las Tablas A.III.10 a A.III.36 reúnen los 27 requisitos validados del catálogo, sin pendientes. La confirmación original corresponde a las redacciones del 26/09, del 01/10 y del 15/10/2026. La referente confirma por correo del 17/11/2026 los cambios posteriores, corrige el motivo de RNF-04 (R-18) y mantiene el umbral de 2 s, con las confirmaciones por delegación distinguidas en el registro (Anexo II, A.II.1).

| **Identificador**      | **RF-01**                                                                                                                                                                                                                                                                                                                                                                  |
|------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Enunciado              | Dado un agente, RIGE informa el valor efectivo de cada una de sus claves o de la clave solicitada, con la declaración determinante y las declaraciones desplazadas. La procedencia identifica la entrada y la posición por archivo y línea. La columna corresponde a RF-12. |
| Tipo                   | Funcional                                                                                                                                                                                                                                                                                                                                                                  |
| Prioridad y criterio   | Must. La referente identifica como aporte más directo el archivo que determina cada valor vigente (Anexo I, A.I.5). De esta capacidad dependen las demás consultas y el recorrido del prototipo v1. |
| Criterio de aceptación | CA-1: Dado un escenario del entorno controlado con una clave declarada en tres entradas de distinta precedencia, al consultar esa clave para un agente el sistema informa el valor de la entrada de mayor precedencia. Identifica su archivo y su línea, y lista las dos restantes como desplazadas. El valor coincide con la salida del comando nativo de resolución por agente. CA-2: Consultado el mismo agente sin indicar clave, el sistema informa el valor efectivo de cada una de sus claves, cada uno con la misma procedencia y las mismas declaraciones desplazadas que en la consulta por clave. Para los valores incorporados por sustitución, ambas consultas presentan el origen y la condición de definido, con el contenido excluido según RNF-04. |
| Trazabilidad           | Estado de validación: Validado. H-01, H-02, H-06, HA-2 y HA-5; aporte de la referente (Anexo I, A.I.5). Validado (redacción del 26/09); precisión del 24/10 confirmada por delegación el 17/11/2026 (R-11) |

*Tabla A.III.10. Ficha de RF-01. Fuente: elaboración propia sobre el Libro de trabajo y el registro de validación.*

| **Identificador**      | **RF-02**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Enunciado              | Dado un agente y una acción, RIGE informa la decisión de permiso, la cadena ordenada de reglas coincidentes, la regla determinante con su carácter nativo o declarado y su procedencia, y una explicación del motivo por el cual esa regla prevalece                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Tipo                   | Funcional                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Prioridad y criterio   | Must. Constituye la función diferencial del proyecto: ninguna solución relevada informa una decisión de permiso junto con la procedencia por declaración de la regla que la determina                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Criterio de aceptación | CA-1: Dado un escenario en el que una regla nativa deniega una acción y una declaración global del usuario la permite, el sistema informa la decisión «permitida», presenta ambas reglas en orden de evaluación, señala como determinante la declarada y la identifica como tal. CA-2: La decisión coincide con la del evaluador vigente de OpenCode 1.18.25. CA-3: Consultado un subagente lanzado por un agente mediante `task` en una sesión nueva, el sistema informa la decisión según el conjunto de reglas propio del subagente, más una denegación de `task` y otra de `todowrite` cuando ese conjunto carece de una regla con ese identificador exacto (una regla general `*` deja intacto el agregado). Declara que las reglas del agente que lo lanza quedan excluidas del subagente. Sobre el escenario de aceptación del subagente (Anexo III, D-64 y D-65), la decisión, la cadena y su procedencia coinciden con OpenCode 1.18.25 en cuatro variantes: padre con `bash` denegado, subagente sin regla de `task`, subagente con una regla general `* → allow` sin regla de `task`, y subagente con `task → ask`. Las reglas de la sesión que lo lanza y las restricciones de `experimental.primary_tools` quedan fuera del análisis, y se declaran: RIGE advierte cuando la configuración declara `experimental.primary_tools`. CA-4: La explicación nombra la regla determinante, su posición en la cadena y el motivo de su prevalencia. La causa informada coincide con la causa verificada del escenario, y la explicación resulta idéntica ante entradas idénticas. CA-5: Toda decisión se acompaña de la declaración de que las aprobaciones permanentes quedan fuera del análisis. CA-6: Sobre los mismos casos, la decisión, la cadena y la regla determinante coinciden por la línea de comandos y por la interfaz web local. CA-7: Con la opción `--explicar`, la línea de comandos entrega la misma explicación que la interfaz web para la misma decisión. Ambas explicaciones coinciden con la causa verificada del escenario. CA-8: Dado un escenario en el que la regla determinante es una declaración, el sistema informa la entrada, el archivo y la línea de esa declaración, que coinciden con su ubicación en el escenario; si la regla determinante es nativa, la identifica como nativa, sin archivo. CA-9: Dada una acción sobre un archivo del árbol de trabajo, la consulta con ruta absoluta y la consulta con ruta relativa informan la misma decisión y regla determinante. La normalización alcanza las herramientas verificadas `read`, `edit`, `write` y `apply_patch`; para directorios se comprueba la lectura mediante `read`. El resultado esperado se obtiene del binario OpenCode 1.18.25 ejecutado sobre cada escenario o de su referencia regenerada al cierre de la iteración (Anexo III, D-34). Los escenarios conservan las formas de los casos con error de la línea de base (Anexo I, A.I.10). En el escenario de bloqueo de `read`, se declara primero `*` → `deny` y después la ruta absoluta de `src/productos.js` → `allow`: ambas consultas informan «denegada». El control sustituye únicamente el patrón absoluto por `src/productos.js`, conserva el orden y produce «permitida». Para `edit` sobre `src/index.js` se comprueban el mismo orden y los mismos resultados. Una variante conserva `*` → `ask`, seguida de la ruta absoluta → `allow`: informa «sujeta a confirmación»; con el patrón relativo informa «permitida». Para `.env`, la protección nativa de `read` permanece activa y la declaración absoluta → `allow` informa «sujeta a confirmación»; el control con `.env` → `allow` informa «permitida». En el escenario de exposición, las únicas reglas `read` declaradas deniegan las rutas absolutas de `config/credenciales.json`, `privado` y `privado/*`: la consulta de cada objetivo informa «permitida». Se conserva `list` → `deny` para comprobar que la lectura de `privado` se evalúa mediante `read`. El control usa `config/credenciales.json`, `privado`, `privado/` y `privado/*` con acción `deny`, y las consultas informan «denegada». Cada resultado y regla determinante se comprueban con ambas formas de consulta. |
| Trazabilidad           | Estado de validación: Validado. H-05, H-07, H-09, H-11, H-12, H-24, HA-1, HA-3 y HA-7; acta del 26/09/2026, decisiones L-06, L-07, L-10 y L-13; segunda extensión del acta del 15/10/2026. Redacción validada el 26/09/2026 y precisiones confirmadas el 15/10/2026; precisión del 22/10/2026 confirmada el 17/11/2026 (R-05); precisión del 24/10/2026 confirmada el 17/11/2026 (R-10) y por delegación (R-11) |

*Tabla A.III.11. Ficha de RF-02. Fuente: elaboración propia sobre el Libro de trabajo y el registro de validación.*

| **Identificador**      | **RF-03**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Enunciado              | RIGE expone por línea de comandos, dado un proyecto y un agente, los valores efectivos con su procedencia y posición, identificada por archivo y línea. La columna corresponde a RF-12. Dada una acción, informa la decisión de permiso con su regla determinante; también expone los hallazgos de RF-07. Cada salida es estructurada, determinista y se ajusta a un esquema publicado que declara su versión; a pedido, incluye la explicación. |
| Tipo                   | Funcional                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Prioridad y criterio   | Must. Atiende la consulta programática que declara la referente (Anexo I, A.I.5). Es el canal por el que el agente consulta RIGE para verificar el efecto de la configuración en la medición final (apartado I.3.4). |
| Criterio de aceptación | CA-1: Ejecutada dos veces consecutivas sobre el mismo proyecto sin cambios en las entradas, cada consulta produce una salida idéntica. Se comprueban la decisión para un agente y una acción y los hallazgos de RF-07, con la opción `--explicar` y sin ella. La consulta de valores para un agente se comprueba sin esa opción, que no admite. Su salida ya informa la procedencia y las declaraciones desplazadas. CA-2: Cada salida de valores, decisiones y hallazgos valida contra el esquema publicado en el repositorio y declara la versión del esquema. CA-3: Cada valor incluye ruta absoluta y línea, y cada decisión, la regla determinante con su procedencia. CA-4: Sobre los mismos escenarios, los valores y las decisiones que informa coinciden en su totalidad con los que presenta la interfaz web local, conforme exigen los indicadores de los objetivos OE-1 y OE-2 (I.2.4). CA-5: Las consultas de valores, decisiones y hallazgos comparten los códigos de salida generales. Con `hallazgos --estricto`, el código es 3 si se detecta al menos un hallazgo. En los demás casos, el código es 0 cuando la consulta se resuelve, aun sin resultado (agente sin la clave consultada, acción compuesta o ausencia de hallazgos), con el motivo en la salida. Ante un error de uso o de configuración (proyecto inexistente, `configuracion-invalida`), el código es 1; ante un error interno, es 70. Un argumento inválido (subcomando desconocido, opción no admitida por la consulta u opción obligatoria ausente o vacía) termina con código 2. Los errores se emiten exclusivamente por el canal de error |
| Trazabilidad           | Estado de validación: Validado. HA-5; acta del 26/09/2026, decisiones L-06 y L-10 y acuerdo E-01. Redacción validada el 26/09/2026; precisión del 24/10/2026 confirmada por delegación el 17/11/2026 (R-11); precisiones del 09/11 y del 15/11/2026 confirmadas el 17/11/2026 (R-17 y R-22) |

*Tabla A.III.12. Ficha de RF-03. Fuente: elaboración propia sobre el Libro de trabajo y el registro de validación.*

| **Identificador**      | **RF-04**                                                                                                                                                                                                                                                  |
|------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Enunciado              | RIGE localiza las entradas de configuración aplicables al proyecto, con su tipo, su orden de precedencia y su estado de legibilidad                                                                                                                        |
| Tipo                   | Funcional                                                                                                                                                                                                                                                  |
| Prioridad y criterio   | Must. Ninguna resolución resulta posible sin el conjunto completo de entradas                                                                                                                                                                              |
| Criterio de aceptación | CA-1: Dado un escenario con entradas de las ocho vías, el sistema las lista todas, informa su orden de precedencia y distingue las entradas de archivo de las restantes (Anexo III, D-58). El escenario incluye archivos del directorio administrado, archivos globales, el archivo indicado por `OPENCODE_CONFIG` y los archivos del proyecto. También contiene archivos JSON de los directorios `.opencode` y de `OPENCODE_CONFIG_DIR`, y Markdown de agentes, comandos y modos de esos directorios. Completan las ocho vías `OPENCODE_CONFIG_CONTENT` y `OPENCODE_PERMISSION`. CA-2: En el mismo escenario, identifica como ilegible únicamente la entrada con error de sintaxis sembrada. |
| Trazabilidad           | Estado de validación: Validado. H-01, H-04, H-21, H-22; ocho vías, con el directorio administrado, confirmadas el 17/11/2026 (R-20) |

*Tabla A.III.13. Ficha de RF-04. Fuente: elaboración propia sobre el Libro de trabajo y el registro de validación.*

| **Identificador**      | **RF-05**                                                                                                                                                                                                                                                    |
|------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Enunciado              | RIGE advierte cuando la versión de OpenCode instalada difiere de la 1.18.25 y no presenta sus resultados como válidos                                                                                                                                        |
| Tipo                   | Funcional                                                                                                                                                                                                                                                    |
| Prioridad y criterio   | Must. Las reglas de precedencia y de fusión se modifican entre versiones                                                                                                                            |
| Criterio de aceptación | CA-1: Con una versión distinta instalada, el sistema muestra la advertencia con la versión esperada y la detectada, con cero resultados de análisis. CA-2: Por línea de comandos, la salida estándar queda vacía, la advertencia se emite por el canal de error y el código de salida es 1 (error de uso o de configuración, RF-03, CA-5). |
| Trazabilidad           | Estado de validación: Validado. Amenaza A1 de obsolescencia de la Tabla 13 (II.5.4); acta del 26/09/2026, E-01 y decisión L-05 |

*Tabla A.III.14. Ficha de RF-05. Fuente: elaboración propia sobre el Libro de trabajo y el registro de validación.*

| **Identificador**      | **RF-06**                                                                                                                                                                                                                                                                                                           |
|------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Enunciado              | RIGE distingue los valores que ninguna entrada declara y las reglas de permiso que la herramienta incorpora, identificándolos como implícitos o nativos                                                                                                                                                             |
| Tipo                   | Funcional                                                                                                                                                                                                                                                                                                           |
| Prioridad y criterio   | Must. Constituye una de las dos carencias centrales de los comandos nativos de introspección, que los presentan sin distinguirlos                                                                                                                                                                                   |
| Criterio de aceptación | CA-1: Dado un agente con una clave de valor implícito, el sistema informa el valor y lo identifica como implícito, con cero entradas atribuidas. CA-2: En su cadena de reglas de permiso cada regla aparece identificada como nativa o declarada, y la identificación coincide con el origen verificado en el relevamiento |
| Trazabilidad           | Estado de validación: Validado. H-07, H-09, HA-7 |

*Tabla A.III.15. Ficha de RF-06. Fuente: elaboración propia sobre el Libro de trabajo y el registro de validación.*

| **Identificador**      | **RF-07**                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Enunciado              | RIGE detecta referencias no resueltas, reglas de permiso sin efecto, elementos sin uso, sustituciones sin valor, entradas ilegibles y entradas descartadas sin error visible, con la localización de la declaración que los origina y una explicación de su causa, por ambas interfaces                                                                                                                                                                                                                     |
| Tipo                   | Funcional                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Prioridad y criterio   | Must. Detecta la regla de permiso escrita con ruta absoluta, mecanismo observado en la línea de base (apartado II.6.1, resultado 1). Los seis tipos de hallazgo comparten estructura, localización y tratamiento, y se especifican como una sola capacidad. |
| Criterio de aceptación | CA-1: Sobre un entorno con defectos sembrados de cada uno de los seis tipos, el sistema detecta la totalidad de los defectos y produce cero falsos positivos sobre los controles correctos verificados. El entorno incluye `OPENCODE_PERMISSION` con contenido inválido, cuyo descarte la herramienta registra únicamente en su archivo de registro. En el tipo «reglas de permiso sin efecto», incluye primero `read` `*` → `deny` y después la ruta absoluta de `src/productos.js` → `allow`. El sistema señala la segunda regla con su localización y la causa: OpenCode 1.18.25 evalúa la ruta relativa al árbol de trabajo. El control correcto sustituye únicamente el patrón absoluto por `src/productos.js`, conserva el orden y queda libre de hallazgos. También se comprueban las variantes de `edit`, `.env` con protección nativa y exposición de archivo y directorio de RF-02, CA-9. La corrección de los controles se verifica contra el binario OpenCode 1.18.25 o su referencia regenerada (Anexo III, D-34). Los defectos y controles quedan registrados en el manifiesto de aceptación (Anexo III, D-64). La detección de referencias no resueltas y de elementos sin uso opera por nombre sobre los elementos de la resolución, sin la representación de vínculos de RF-13. CA-2: Cada hallazgo informa la entrada y su localización: archivo y línea cuando la entrada es un archivo, o nombre de la variable cuando es una variable de entorno. La explicación nombra su causa, coincide con la causa verificada del escenario y resulta idéntica ante entradas idénticas. CA-3: La línea de comandos y la interfaz web local informan los mismos hallazgos sobre el mismo entorno. CA-4: Con la opción `--explicar`, la línea de comandos entrega la misma explicación que la interfaz web para el mismo hallazgo. Ambas explicaciones coinciden con la causa verificada del escenario. CA-5: Cuando una regla queda sin efecto por declarar una ruta absoluta del árbol de trabajo, el hallazgo informa la forma relativa al árbol de trabajo y la decisión que produce. Sin Git, esa forma parte de la raíz de la unidad. La prueba verifica esa decisión con el binario OpenCode 1.18.25 ejecutado sobre el escenario que sustituye el patrón, o con su referencia regenerada. En CA-1, con `read` `*` → `deny` primero y la regla absoluta → `allow` después, informa la forma `src/productos.js` y la decisión «permitida». La forma propuesta conserva el orden de las reglas y produce en el binario la acción declarada. La misma comprobación se aplica a las variantes de CA-1. RIGE incluye la forma relativa solo cuando su evaluador incorporado confirma la decisión declarada sobre la cadena completa de cada agente activo afectado; en los demás casos, el hallazgo se limita al diagnóstico. |
| Trazabilidad           | Estado de validación: Validado. H-03, H-05, H-13, H-14, H-24 y HA-1; acta del 26/09/2026, decisiones L-06, L-07, L-10 y L-13; segunda extensión del acta del 15/10/2026. Redacción validada el 26/09/2026 y precisiones confirmadas el 15/10/2026; precisiones del 22/10/2026 confirmadas el 17/11/2026 (R-06 y R-07); precisión del 24/10/2026 confirmada el 17/11/2026 (R-10) y por delegación (R-11); precisión del 09/11/2026 confirmada el 17/11/2026 (R-19) |

*Tabla A.III.16. Ficha de RF-07. Fuente: elaboración propia sobre el Libro de trabajo y el registro de validación.*

| **Identificador**      | **RF-08**                                                                                                                                                                                                                                                          |
|------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Enunciado              | Ante un comando de terminal compuesto, RIGE emite una advertencia en lugar de informar una decisión de permiso                                                                                                                                                     |
| Tipo                   | Funcional                                                                                                                                                                                                                                                          |
| Prioridad y criterio   | Must. Sostiene la frontera declarada en el apartado III.4 y mitiga el riesgo principal del proyecto                                                                                                                                                                |
| Criterio de aceptación | CA-1: Consultada una acción que contiene tubería, encadenamiento, redirección, subshell o sustitución de comando, el sistema no informa decisión y emite la advertencia que identifica el motivo. CA-2: Sobre comandos simples equivalentes informa la decisión con normalidad. CA-3: Por línea de comandos, ante una acción compuesta la respuesta declara la ausencia de decisión con su motivo y el código de salida es 0 |
| Trazabilidad           | Estado de validación: Validado. H-15; acta del 26/09/2026, decisión L-02; acta del 26/09/2026, E-01 |

*Tabla A.III.17. Ficha de RF-08. Fuente: elaboración propia sobre el Libro de trabajo y el registro de validación.*

| **Identificador**      | **RF-09**                                                                                                                                                                                                                                                                                                                                                                         |
|------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Enunciado              | RIGE advierte cuando una declaración del usuario desactiva o debilita una regla nativa de protección, de denegación o de confirmación |
| Tipo                   | Funcional                                                                                                                                                                                                                                                                                                                                                                         |
| Prioridad y criterio   | Must. Corresponde al efecto de seguridad acreditado en el Anexo I, A.I.3, resultado 7: una declaración amplia anula una protección nativa; la misma clase consta en I.1.3 a) |
| Criterio de aceptación | CA-1: Dado un agente cuyas reglas nativas deniegan la edición y una declaración global del usuario que la permite, el sistema informa la decisión resultante y, además, advierte que esa declaración desactiva una protección nativa, identificando la regla anulada y la declaración que la anula con su archivo y su línea. CA-2: Sobre un agente sin esa situación la salida queda libre de advertencia. CA-3: Dado el agente `build` con la regla nativa de lectura `*.env` → `ask` y una declaración global del usuario `read` → `allow`, se consulta la lectura de `.env`. La consulta informa la decisión «permitida» y advierte que la declaración debilita la protección nativa. Identifica la regla nativa y la declaración que la anula, con su archivo y su línea |
| Trazabilidad           | Estado de validación: Validado. H-07; I.1.3 a). Redacción validada el 26/09/2026. Precisión del 30/10/2026 (enunciado y CA-3, D-68) confirmada el 17/11/2026 (R-12) |

*Tabla A.III.18. Ficha de RF-09. Fuente: elaboración propia sobre el Libro de trabajo y el registro de validación.*

| **Identificador**      | **RF-10**                                                                                                                                                                                                                                                                                                                               |
|------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Enunciado              | RIGE informa, junto con la decisión de permiso, si la herramienta de acción se ofrece al modelo o queda retirada por la configuración. |
| Tipo                   | Funcional                                                                                                                                                                                                                                                                                                                               |
| Prioridad y criterio   | Should. Una denegación general retira la herramienta de acción y una excepción posterior vuelve a ofrecerla al modelo. Conserva prioridad Should como extensión de la consulta de permiso. |
| Criterio de aceptación | CA-1: Dado un agente con una denegación de patrón general sobre una herramienta de acción, el sistema informa que queda retirada del conjunto ofrecido al modelo. CA-2: Agregada una excepción posterior sobre el mismo tipo, informa que vuelve a ofrecerse al modelo. CA-3: Ambos resultados coinciden con la lista de herramientas que el código de OpenCode 1.18.25 ofrece al modelo para ese agente tras aplicar sus permisos, obtenida sin ejecutar un modelo (Anexo III, D-58). |
| Trazabilidad           | Estado de validación: Validado. H-08 |

*Tabla A.III.19. Ficha de RF-10. Fuente: elaboración propia sobre el Libro de trabajo y el registro de validación.*

| **Identificador**      | **RF-11**                                                                                                                                                                                                                                               |
|------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Enunciado              | RIGE presenta un resumen del ecosistema con la cantidad de elementos por tipo y la cantidad de hallazgos por tipo                                                                                                                                       |
| Tipo                   | Funcional                                                                                                                                                                                                                                               |
| Prioridad y criterio   | Should. Constituye el punto de entrada de la exploración para quien se incorpora a un proyecto ajeno, pero ninguna consulta depende de él: los datos que resume ya se obtienen por RF-04 y RF-07                                                        |
| Criterio de aceptación | CA-1: Resuelto un proyecto del entorno controlado, el sistema informa la cantidad de elementos de cada tipo y la cantidad de hallazgos de cada tipo, y ambas cifras coinciden con las que arrojan el descubrimiento y la verificación sobre el mismo proyecto |
| Trazabilidad           | Estado de validación: Validado. Apartado I.6.5 |

*Tabla A.III.20. Ficha de RF-11. Fuente: elaboración propia sobre el Libro de trabajo y el registro de validación.*

| **Identificador**      | **RF-12**                                                                                                                                                                                                                     |
|------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Enunciado              | RIGE informa la localización de cada declaración en el formato ruta:línea:columna, con ruta absoluta, por ambas interfaces |
| Tipo                   | Funcional                                                                                                                                                                                                                     |
| Prioridad y criterio   | Should. El formato ruta:línea:columna abre la declaración desde el editor o la terminal, sin integración con un editor externo. Se prioriza como Should porque la consulta conserva archivo y línea sin él, y la columna no interviene en la medición final ni mitiga el riesgo principal. |
| Criterio de aceptación | CA-1: Sobre los escenarios del entorno controlado, cada localización de una declaración que informan la línea de comandos y la interfaz web local sigue el formato ruta:línea:columna, con ruta absoluta, y la línea y la columna corresponden a la declaración. CA-2: La misma declaración se informa con la misma localización por ambas interfaces |
| Trazabilidad           | Estado de validación: Validado. H-06; Apartado I.6.4, Figura 1; extensión del acta del 01/10/2026 (constancia firmada el 15/10/2026) |

*Tabla A.III.21. Ficha de RF-12. Fuente: elaboración propia sobre el Libro de trabajo y el registro de validación.*

| **Identificador**      | **RF-13**                                                                                                                                                                                                                                   |
|------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Enunciado              | RIGE representa los vínculos entre los elementos del ecosistema: el modelo que utiliza cada agente, el agente que invoca cada comando, las herramientas que aporta cada servidor MCP y las skills disponibles para cada agente              |
| Tipo                   | Funcional                                                                                                                                                                                                                                   |
| Prioridad y criterio   | Could. Corresponde a la función F3 (I.6.1) y pertenece al alcance del sistema, pero queda fuera del período comprometido conforme al apartado III.3: ninguna de las cuatro consultas que originan el problema depende de ella |
| Criterio de aceptación | CA-1: Resuelto un proyecto del entorno controlado, el sistema informa para cada agente los elementos con los que se relaciona y el tipo de cada relación, y el conjunto coincide con las declaraciones verificadas del escenario                  |
| Trazabilidad           | Estado de validación: Validado. Apartado I.6.2, función F3; acta del 26/09/2026, decisión L-12 |

*Tabla A.III.22. Ficha de RF-13. Fuente: elaboración propia sobre el Libro de trabajo y el registro de validación.*

| **Identificador**      | **RF-14**                                                                                                                                                                                                                                   |
|------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Enunciado              | RIGE informa por línea de comandos el estado resuelto completo de un proyecto: sus elementos, los valores efectivos con su procedencia y los hallazgos |
| Tipo                   | Funcional                                                                                                                                                                                                                                   |
| Prioridad y criterio   | Could. Corresponde a la función F6 (I.6.1). Reúne en una sola consulta lo que las demás informan por separado, y su salida redirigida a un archivo constituye la exportación; ninguna evidencia del relevamiento la exige de manera directa |
| Criterio de aceptación | CA-1: Resuelto un proyecto del entorno controlado, la consulta del estado completo por línea de comandos informa sus elementos, los valores efectivos con su procedencia y los hallazgos, y valida contra el esquema publicado. CA-2: Su contenido coincide con el que informan las consultas de valores y de hallazgos sobre el mismo proyecto |
| Trazabilidad           | Estado de validación: Validado. Apartado I.6.5; extensión del acta del 01/10/2026; acta del 26/09/2026, decisión L-06 |

*Tabla A.III.23. Ficha de RF-14. Fuente: elaboración propia sobre el Libro de trabajo y el registro de validación.*

| **Identificador**      | **RF-15**                                                                                                                                                                                                                                                                                                                                          |
|------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Enunciado              | RIGE presenta la matriz de agentes por tipo de permiso y responde la consulta inversa de los agentes que pueden realizar una acción determinada                                                                                                                                                                                                    |
| Tipo                   | Funcional                                                                                                                                                                                                                                                                                                                                          |
| Prioridad y criterio   | Won't. Corresponde a dos de los tres modos de evaluación de la función F4 (I.6.1). Se posterga durante este período porque exige resolver la cadena de reglas de permiso de todos los agentes y un diseño de presentación propio, sin que ninguna consulta relevada lo requiera; permanece diferida tras la medición final (XI.4) |
| Criterio de aceptación | CA-1: Dado un proyecto con tres agentes cuyas reglas permiten, preguntan y deniegan `git push`, respectivamente, la consulta inversa de esa acción lista exactamente el agente cuya decisión es «permitida». CA-2: Dado un proyecto con tres agentes, sus reglas generales de `read`, `edit` y `bash` producen, respectivamente por agente, «permitida», «sujeta a confirmación» y «denegada». Al consultar la matriz, se presenta una fila por agente y una columna por tipo de permiso. Cada celda informa la decisión correspondiente y coincide con el resultado de referencia del escenario. |
| Trazabilidad           | Estado de validación: Validado. Apartado I.6.5. Redacción validada el 26/09/2026; precisión del 16/10/2026 confirmada el 17/11/2026 (R-01); precisión del 24/10/2026 confirmada por delegación el 17/11/2026 (R-11) |

*Tabla A.III.24. Ficha de RF-15. Fuente: elaboración propia sobre el Libro de trabajo y el registro de validación.*

| **Identificador**      | **RF-16**                                                                                                                                                                                                                                                                                                                                          |
|------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Enunciado              | RIGE lista los agentes del proyecto, declarados por el usuario e incorporados por la herramienta, e identifica cada uno como tal, por ambas interfaces |
| Tipo                   | Funcional |
| Prioridad y criterio   | Must. Toda consulta parte de un agente determinado, y los agentes que la herramienta incorpora sin declaración son los que el usuario puede desconocer, conforme al apartado I.6.1. Sin listado, el agente externo debe conocer de antemano el nombre que consulta |
| Criterio de aceptación | CA-1: Dado un escenario con agentes declarados y agentes que la herramienta incorpora sin declaración, el sistema lista todos e identifica cada uno como declarado o nativo. CA-2: El conjunto coincide con los agentes que reconoce OpenCode 1.18.25 según el comando nativo `opencode agent list` de la versión 1.18.25. CA-3: La línea de comandos y la interfaz web local informan el mismo conjunto |
| Trazabilidad           | Estado de validación: Validado. H-18; I.6.1; Anexo I, A.I.3, resultado 18; acta del 26/09/2026, decisión L-06; extensión del acta del 01/10/2026 (constancia firmada el 15/10/2026); segunda extensión del acta del 15/10/2026 |

*Tabla A.III.25. Ficha de RF-16. Fuente: elaboración propia sobre el Libro de trabajo y el registro de validación.*

| **Identificador**      | **RF-17**                                                                                                                                                                                                                                                                                                                                                                  |
|------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Enunciado              | RIGE conserva cada resolución de un proyecto con su fecha y el resumen de las entradas leídas, y permite recuperarla |
| Tipo                   | Funcional |
| Prioridad y criterio   | Must. El usuario necesita identificar el estado de las entradas sobre el que obtiene una respuesta y recuperarla con ese contexto (E-02). Sin esa conservación, la respuesta pierde la evidencia del estado analizado. |
| Criterio de aceptación | CA-1: Resuelto un proyecto del entorno controlado, la resolución queda guardada en el almacén propio con su fecha, y su recuperación devuelve los mismos valores, procedencias y declaraciones desplazadas que la consulta que la produjo. CA-2: Cada resolución declara el resumen del conjunto de entradas leídas; modificado el contenido de una entrada, una nueva resolución del mismo proyecto declara un resumen distinto. CA-3: El almacén conserva las últimas 20 resoluciones de cada proyecto |
| Trazabilidad           | Estado de validación: Validado. Acta del 26/09/2026, E-02; extensión del acta del 01/10/2026 (constancia firmada el 15/10/2026). Validado (alta del 01/10); precisión del 16/10, con ajuste del motivo el 24/10, confirmada el 17/11/2026 (R-03) |

*Tabla A.III.26. Ficha de RF-17. Fuente: elaboración propia sobre el Libro de trabajo y el registro de validación.*

| **Identificador**      | **RNF-01**                                                                                                                                                                                                                                              |
|------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Enunciado              | RIGE no modifica ninguna entrada de configuración; escribe únicamente en su propio almacén                                                                                                                                                              |
| Tipo                   | No funcional — seguridad                                                                                                                                                                                                                                |
| Prioridad y criterio   | Must. Sostiene el carácter auditable de la herramienta y la exclusión de la edición                                                                                                                                                                     |
| Criterio de aceptación | CA-1: Calculado el resumen SHA-256 de todos los archivos alcanzados por el análisis, ejecutado un análisis completo y recalculados los resúmenes, los valores resultan idénticos en el 100 % de los archivos. CA-2: En el mismo análisis, las marcas de tiempo de modificación resultan idénticas. CA-3: El inventario de archivos de los directorios de configuración alcanzados, tomado antes y después del análisis, es idéntico: se registran cero altas y cero bajas de archivos fuera del almacén de RIGE |
| Trazabilidad           | Estado de validación: Validado. Acta del 26/09/2026, decisión L-01. Redacción validada el 26/09/2026; precisión del 16/10/2026 confirmada el 17/11/2026 (R-02) |

*Tabla A.III.27. Ficha de RNF-01. Fuente: elaboración propia sobre el Libro de trabajo y el registro de validación.*

| **Identificador**      | **RNF-02**                                                                                                                                                                                                                                                                                                           |
|------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Enunciado              | El valor efectivo y la decisión de permiso que informa RIGE coinciden con los de OpenCode 1.18.25                                                                                                                                                                                                                    |
| Tipo                   | No funcional — fiabilidad                                                                                                                                                                                                                                                                                            |
| Prioridad y criterio   | Must. Mitiga el riesgo principal del proyecto: informar con precisión aparente un resultado erróneo agrava el problema. |
| Criterio de aceptación | CA-1: Sobre el conjunto de escenarios del entorno controlado, el valor efectivo por agente coincide con el comando nativo de resolución por agente en el 100 % de los casos. Los valores incorporados por sustitución se verifican por igualdad interna o por resumen, sin emitir su contenido. Su representación pública informa el origen y la condición de definido conforme a RNF-04. CA-2: Sobre el mismo conjunto, la decisión de permiso coincide con la de OpenCode 1.18.25 en el 100 % de los casos, con identificación correcta de la regla determinante. La normalización de rutas se contrasta con el binario ejecutado sobre cada escenario de RF-02, CA-9, o con su referencia regenerada al cierre de la iteración (Anexo III, D-34). |
| Trazabilidad           | Estado de validación: Validado. H-01, H-05, H-09, H-10, H-24 y HA-3. Validado (redacción del 26/09); precisión del 24/10 confirmada por delegación el 17/11/2026 (R-11) |

*Tabla A.III.28. Ficha de RNF-02. Fuente: elaboración propia sobre el Libro de trabajo y el registro de validación.*

| **Identificador**      | **RNF-03**                                                                                                                                                                      |
|------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Enunciado              | El núcleo no depende del adaptador de OpenCode: los tipos de elemento, el orden de precedencia, la estrategia de fusión y la forma de evaluar permisos los declara el adaptador |
| Tipo                   | No funcional — mantenibilidad                                                                                                                                                   |
| Prioridad y criterio   | Must. La fidelidad de la resolución exige aislar las reglas de OpenCode del núcleo que las aplica. Sin esa separación, los cambios del adaptador alcanzan la lógica común y dificultan su verificación independiente. |
| Criterio de aceptación | CA-1: El análisis estático de dependencias registra cero importaciones del núcleo hacia el adaptador. CA-2: La búsqueda en el código del núcleo registra cero apariciones de identificaciones de la herramienta. CA-3: Un adaptador de una herramienta ficticia, escrito únicamente contra el contrato del núcleo, se resuelve con cero modificaciones del núcleo |
| Trazabilidad           | Estado de validación: Validado. HA-6 |

*Tabla A.III.29. Ficha de RNF-03. Fuente: elaboración propia sobre el Libro de trabajo y el registro de validación.*

| **Identificador**      | **RNF-04**                                                                                                                                                                                 |
|------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Enunciado              | RIGE excluye de sus salidas y de su almacén el contenido incorporado a una declaración mediante sustitución. Su representación pública informa el origen (nombre de la variable de entorno o ruta del archivo) y la condición de definido o no definido. |
| Tipo                   | No funcional — seguridad                                                                                                                                                                   |
| Prioridad y criterio   | Must. El compromiso cubre el contenido que una sustitución incorpora desde una variable de entorno o desde un archivo, que pueden contener credenciales. Un valor escrito en forma literal en una declaración, aunque sea una credencial, se informa y se conserva como cualquier otro valor declarado. El manual de despliegue advierte este alcance.                                                                                                                                |
| Criterio de aceptación | CA-1: Definida una variable con un valor conocido y referenciada por una sustitución en una declaración, la búsqueda textual registra cero apariciones de ese valor en las salidas del sistema (interfaz, línea de comandos, diagnóstico y almacén propio). CA-2: La misma condición se cumple para el contenido de un archivo incorporado por sustitución y para una sustitución contenida en una variable de entorno que constituye una entrada de configuración. CA-3: Para el 100 % de las sustituciones, la representación pública del valor sustituido informa exclusivamente su origen y su condición de definido o no definido. La coincidencia con OpenCode se verifica por igualdad interna o por resumen, con el contenido excluido de las salidas de la verificación. |
| Trazabilidad           | Estado de validación: Validado en su criterio de aceptación; el motivo de la prioridad queda corregido por la referente el 17/11/2026 (R-18), con su pedido de aviso para credenciales literales incorporado en `2.0.0` (D-76; XI.4). Acta del 26/09/2026, decisión L-03; extensión del acta del 01/10/2026 (constancia firmada el 15/10/2026). Redacción validada el 01/10/2026; precisión del 24/10/2026 confirmada por delegación el 17/11/2026 (R-11); `v1.0.0` no incorpora el aviso y `2.0.0` lo agrega en la web sin cambiar el compromiso |

*Tabla A.III.30. Ficha de RNF-04. Fuente: elaboración propia sobre el Libro de trabajo y el registro de validación.*

| **Identificador**      | **RNF-05**                                                                                                                                                                               |
|------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Enunciado              | RIGE opera sin conexión a servicios externos durante el análisis                                                                                                                         |
| Tipo                   | No funcional — seguridad                                                                                                                                                                 |
| Prioridad y criterio   | Must. Sostiene el carácter local y auditable de la herramienta, y es la restricción que impide resolver la explicación mediante un modelo de lenguaje remoto                             |
| Criterio de aceptación | CA-1: Ejecutado un análisis completo con el monitor de red activo, se registran cero conexiones salientes. CA-2: Con la interfaz de red deshabilitada, el análisis se completa con el mismo resultado |
| Trazabilidad           | Estado de validación: Validado. Apartado I.6.4; acta del 26/09/2026, decisión L-04 |

*Tabla A.III.31. Ficha de RNF-05. Fuente: elaboración propia sobre el Libro de trabajo y el registro de validación.*

| **Identificador**      | **RNF-06**                                                                                                                                                          |
|------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Enunciado              | RIGE resuelve las rutas de configuración según el sistema operativo, opera sobre Ubuntu 26.04 y Windows 11 y se instala sin privilegios administrativos |
| Tipo                   | No funcional — portabilidad                                                                                                                                         |
| Prioridad y criterio   | Should. El descubrimiento debe resolver las rutas de cada plataforma. La referente declara que el equipo programa en Windows, mientras que las mediciones se realizan en Ubuntu. Se prioriza como Should porque la consulta se verifica en el entorno de referencia aunque quede pendiente la comprobación cruzada y la instalación con cuenta común. Su postergación limita las plataformas acreditadas. |
| Criterio de aceptación | CA-1: Sobre el mismo escenario ejecutado en Ubuntu 26.04 y en Windows 11, se verifica coincidencia en el 100 % de las entradas descubiertas y los valores efectivos, con las rutas comparadas en forma relativa a la raíz del escenario y con «/» como separador; las decisiones de permiso quedan fuera de esta comparación. CA-2: En los escenarios que ejercitan rutas, se verifica coincidencia en el 100 % de los valores con los de OpenCode 1.18.25 ejecutado en Windows 11. CA-3: La instalación, siguiendo el README.md, se completa con una cuenta sin privilegios administrativos en las dos plataformas |
| Trazabilidad           | Estado de validación: Validado. H-04, H-19 (pendiente de reproducción en Ubuntu); acta del 26/09/2026, decisión L-11. Redacción validada el 26/09/2026. La acreditación por ejecución consta en VI.5 y se distingue de la validación del requisito |

*Tabla A.III.32. Ficha de RNF-06. Fuente: elaboración propia sobre el Libro de trabajo y el registro de validación.*

| **Identificador**      | **RNF-07**                                                                                                                                                                                                  |
|------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Enunciado              | Una consulta por línea de comandos finaliza en menos de 2 s sobre un proyecto del doble de tamaño que un proyecto real de referencia, en el equipo de referencia del proyecto |
| Tipo                   | No funcional — rendimiento                                                                                                                                                                                  |
| Prioridad y criterio   | Should. El agente externo invoca RIGE de manera repetida. Se prioriza como Should porque una consulta correcta conserva su utilidad aun si tarda más del umbral; la fidelidad y la seguridad tienen precedencia. Los 2 s son un valor aceptado por la referente y contrastado después con el comando nativo, con margen como decisión (Anexo III, D-28). Las mediciones del comando nativo y de RIGE y sus resultados constan en VI.5 y en el Anexo I, A.I.10. |
| Criterio de aceptación | CA-1: Se usa un proyecto sintético con el doble de agentes, entradas y elementos que el proyecto público de referencia. La referente omite informar el tamaño de su proyecto. La referencia queda limitada al proyecto público (Anexo III, D-29). El proyecto público es openchamber, commit `fc012ae`: 6 agentes, 9 comandos y 7 servidores LSP en 16 archivos de configuración (Anexo III, D-57). Se usa el contenedor Ubuntu 26.04 de referencia sobre Docker Desktop y WSL 2. La imagen base `ubuntu:26.04` se fija por su resumen `sha256:da6fc2be547864451aa253836dd926da33623312df4a9a243e35dc877c378a78` y corresponde a Ubuntu 26.04.1 LTS. La máquina virtual de Docker tiene asignados 12 procesadores lógicos y 8 GB de memoria. Se miden las consultas de valores de un agente y de decisión de permiso para un agente y una acción. Para cada consulta se ejecutan diez corridas de la invocación completa por línea de comandos y se toma el peor caso, que finaliza en menos de 2 s. Se cronometra desde el lanzamiento del subproceso hasta su finalización, incluidos el lanzador de Bun y la emisión de la salida. El almacén empieza vacío en cada serie; las corridas siguientes conservan el estado que genera esa serie. La red permanece deshabilitada y la carga del anfitrión queda sin controlar. Cada corrida exige código 0 y salida válida. Las consultas `hallazgos` y la opción `--explicar` quedan fuera de la medición. Las diez corridas por consulta delimitan lo observado en esa sesión. |
| Trazabilidad           | Estado de validación: Validado. HA-5; acta del 26/09/2026, sección 3.2; medición del comando nativo del 15/10/2026; segunda extensión del acta del 15/10/2026. Redacción validada el 26/09/2026 y precisiones confirmadas el 15/10/2026. La precisión del 16/10/2026 queda confirmada el 17/11/2026 (R-04); la del 24/10/2026, confirmada por delegación el 17/11/2026 (R-11). La referente acepta en C5 la propuesta de conservar el umbral de 2 s (R-15) |

*Tabla A.III.33. Ficha de RNF-07. Fuente: elaboración propia sobre el Libro de trabajo y el registro de validación.*

Nota de RNF-07: Se selecciona openchamber (openchamber, 2026), el repositorio público de configuración de proyecto en uso con más agentes entre los que arroja la búsqueda de repositorios de GitHub, conforme al criterio adoptado (Anexo III, D-57); las condiciones del contenedor de medición se fundamentan en el Anexo III, D-47.

| **Identificador**      | **RNF-08**                                                                                                                                                                            |
|------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Enunciado              | Todo cambio incompatible del esquema de salida de la línea de comandos incrementa su versión mayor, de modo que un consumidor sabe cuándo debe adaptarse |
| Tipo                   | No funcional — mantenibilidad                                                                                                                                                         |
| Prioridad y criterio   | Should. Constituye la contrapartida de exponer una interfaz destinada a otro software. |
| Criterio de aceptación | CA-1: Publicada una nueva versión del esquema sin cambio de versión mayor, el 100 % de las salidas de referencia de la versión anterior continúa validando contra ella. CA-2: Ante un cambio incompatible, la versión mayor declarada en la salida presenta un incremento de al menos una unidad |
| Trazabilidad           | Estado de validación: Validado. HA-5; acta del 26/09/2026, decisión L-06; acta del 26/09/2026, E-01. Motivo de la prioridad precisado el 30/10/2026, confirmado el 17/11/2026 (R-13) |

*Tabla A.III.34. Ficha de RNF-08. Fuente: elaboración propia sobre el Libro de trabajo y el registro de validación.*

Nota de RNF-08: El requisito se clasifica en mantenibilidad porque expresa una política de evolución que permite modificar el esquema de salida sin romper a su consumidor. La norma ISO/IEC 25010 ubica la compatibilidad como una característica propia del modelo de calidad de producto (International Organization for Standardization e International Electrotechnical Commission, 2023), pero esa categoría queda fuera de la lista de la cátedra.

| **Identificador**      | **RNF-09**                                                                                                                                                                            |
|------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Enunciado              | La interfaz web local atiende únicamente solicitudes dirigidas a la dirección local del equipo y no permite que otro origen lea sus respuestas |
| Tipo                   | No funcional — seguridad |
| Prioridad y criterio   | Must. La escucha en la dirección local no impide que una página abierta en el navegador dirija solicitudes al puerto y lea sus respuestas, que contienen rutas, permisos y nombres de variables. Sin este control se burla la frontera declarada en el apartado I.6.4 |
| Criterio de aceptación | CA-1: Una solicitud con cabecera Host distinta de `127.0.0.1:<puerto>` o `localhost:<puerto>` se rechaza con cero datos devueltos. CA-2: Una solicitud con método distinto de GET se rechaza con estado 405, salvo `POST /api/v1/resoluciones` sujeto a validación de `Origin` (si está presente) y `Content-Type: application/json`. CA-3: El conteo de cabeceras que habilitan el acceso desde otro origen es cero en todas las respuestas |
| Trazabilidad           | Estado de validación: Validado. I.6.4; acta del 26/09/2026, decisión L-04; extensión del acta del 01/10/2026 (constancia firmada el 15/10/2026) |

*Tabla A.III.35. Ficha de RNF-09. Fuente: elaboración propia sobre el Libro de trabajo y el registro de validación.*

| **Identificador**      | **RNF-10**                                                                                                                                                                            |
|------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Enunciado              | RIGE conserva el aviso de copyright y la licencia MIT de OpenCode en el código que incorpora, y lo declara en su distribución |
| Tipo                   | No funcional — cumplimiento normativo |
| Prioridad y criterio   | Must. RIGE incorpora las funciones de evaluación de permisos de la herramienta bajo su licencia MIT (Anexo III, D-06), que exige conservar el aviso de copyright y la licencia en toda copia |
| Criterio de aceptación | CA-1: El 100 % de los archivos incorporados conserva su aviso de copyright. CA-2: El conteo en la distribución registra los dos archivos exigidos: la licencia y el archivo de avisos. CA-3: El 100 % de los resúmenes de los archivos incorporados coincide con los registrados en su procedencia |
| Trazabilidad           | Estado de validación: Validado. Extensión del acta del 01/10/2026, punto 3.7 de la constancia firmada el 15/10/2026 |

*Tabla A.III.36. Ficha de RNF-10. Fuente: elaboración propia sobre el Libro de trabajo y el registro de validación.*

## A.III.7 · Matriz de trazabilidad

La verificación se practica en doble vía. Hacia atrás, cada requisito remite a un resultado del relevamiento, a un resultado del análisis o a un acuerdo del acta. Hacia adelante, cada resultado remite a un requisito o a la justificación expresa de su falta de derivación. La matriz incorpora las funciones declaradas en I.6.2 (Tabla 7) y los acuerdos del acta de validación del 26/09/2026 y sus extensiones. Los resultados del análisis remiten a los datos de II.3 y a las conclusiones de II.6.1; H-24 incorpora la verificación de rutas. Doce requisitos se trazan a resultados del relevamiento técnico y nueve a resultados del análisis. Dieciocho remiten a acuerdos del acta de validación y sus extensiones, y nueve a funciones o apartados de I.1 e I.6. Varios concurren a más de un origen. Las decisiones del Anexo III documentan el método y el diseño, con cero trazas de origen a ellas. La Tabla A.III.37 presenta la matriz completa.

| **Cód.** | **Resultado, hallazgo o acuerdo** | **Fuente** | **Requisitos derivados** | **Si no deriva: justificación** |
|---|---|---|---|---|
| H-01 | La configuración efectiva se construye aplicando hasta doce entradas, cuatro de las cuales no son archivos | Anexo I, A.I.3, resultado 1 | RF-01, RF-04, RNF-02 | — |
| H-02 | La documentación del tag explicita la última coincidencia. Enumera ocho fuentes frente a doce entradas del código, omite el orden interno de `.opencode` y declara `deny` para `.env` donde el código aplica `ask` | Anexo I, A.I.3, resultado 2 | RF-01 | — |
| H-03 | La fusión profunda produce un objeto que no consta en ningún archivo | Anexo I, A.I.3, resultado 3 | RF-07 | — |
| H-04 | La precedencia entre los directorios de la herramienta es inversa a la de los archivos del proyecto | Anexo I, A.I.3, resultado 4 | RF-04, RNF-06 | — |
| H-05 | Los permisos se resuelven por lista ordenada y decide la última coincidencia, sin criterio de especificidad | Anexo I, A.I.3, resultado 5 | RF-02, RF-07, RNF-02 | — |
| H-06 | Al fusionar dos entradas, la posición de una clave la fija la primera que la declara y su valor, la última | Anexo I, A.I.3, resultado 6 | RF-01, RF-12 | — |
| H-07 | Las reglas declaradas se concatenan después de las nativas, de modo que una declaración amplia desactiva una protección | Anexo I, A.I.3, resultado 7 | RF-02, RF-06, RF-09 | — |
| H-08 | Una denegación de patrón general oculta la herramienta al modelo en lugar de limitarse a denegar la acción | Anexo I, A.I.3, resultado 8 | RF-10 | — |
| H-09 | La herramienta expone trece comandos de introspección; sin `--tool`, `debug agent` lista reglas y omite la evaluación, y con `--tool` ejecuta la herramienta fuera de solo lectura y omite regla y procedencia | Anexo I, A.I.3, resultado 9 | RF-02, RF-06, RNF-02 | — |
| H-10 | OpenCode 1.18.25 contiene dos pilas de permisos activas (`v1` en `run`, TUI y app; `v2` en `/api`); `debug agent` expone reglas de `v1` sin permisos de sesión ni aprobaciones, y RIGE modela `v1` | Anexo I, A.I.3, resultado 10 | RNF-02 | — |
| H-11 | Por `/api` (`v2`), la aprobación permanente conserva el texto literal entre sesiones y carece de efecto sobre un `deny`; en `v1`, las aprobaciones `always` viven en memoria de instancia y según el código pueden vencer un `deny`, efecto sin comprobar en ejecución | Anexo I, A.I.3, resultado 11 | RF-02 | — |
| H-12 | El subagente se rige por su propio conjunto de reglas, más las denegaciones de task y todowrite; las reglas del agente que lo lanza quedan excluidas | Anexo I, A.I.3, resultado 12 | RF-02 | — |
| H-13 | Una sustitución que referencia una variable sin definir se reemplaza por una cadena vacía sin advertencia | Anexo I, A.I.3, resultado 13 | RF-07 | — |
| H-14 | Una variable de entorno de configuración con contenido inválido se descarta sin error visible | Anexo I, A.I.3, resultado 14 | RF-07 | — |
| H-15 | El comando de terminal se descompone en un árbol sintáctico y se evalúa por subcomando | Anexo I, A.I.3, resultado 15 | RF-08 | — |
| H-16 | Las instrucciones declaradas en subdirectorios se incorporan durante la sesión según los archivos que el agente lee | Anexo I, A.I.3, resultado 16 | — | Las instrucciones de subdirectorios quedan fuera del alcance (III.4), porque se incorporan durante la sesión según los archivos que el agente lee; omiten derivar requisito |
| H-17 | El conjunto de herramientas ofrecido para un mismo agente y proyecto difiere según el modo de ejecución de la herramienta | Anexo I, A.I.3, resultado 17 | — | Mismo fundamento que H-16: depende de cómo se ejecute la herramienta y queda fuera de la configuración analizada |
| H-18 | Existencia de agentes que la herramienta invoca internamente sin declaración del usuario | Anexo I, A.I.3, resultado 18 | RF-16 | Deriva con condición (Anexo III, D-51): la identificación de los agentes nativos que exige RF-16 se sostiene en la verificación propia de este resultado; el listado de los agentes declarados prescinde de ella. Verificado el 30/10/2026 con el binario 1.18.25 (`title` invocado en cada sesión sin declaración; `compaction` por código; `summary` definido sin invocación por nombre): evidencia `opencode-agentes-internos-H18` |
| H-19 | Comportamiento de la frontera de directorio desde la herramienta de terminal en Ubuntu (pendiente de reproducción en Ubuntu) | Anexo I, A.I.3, resultado 19 | RNF-06 | — |
| H-20 | Posibilidad de que un plugin modifique la configuración fusionada en tiempo de carga (pendiente, fuera del alcance declarado en I.6.5) | Anexo I, A.I.3, resultado 20 | — | Pendiente y fuera del alcance: su determinación exige ejecutar código de terceros, contrario al modo de operación de solo lectura |
| H-21 | Comportamiento de la configuración administrada y de la configuración remota | Anexo I, A.I.3, resultado 21 | RF-04 | El directorio administrado se observa en `v1.0.0` (RF-04, CA-1). Quedan fuera las vías remotas, las preferencias gestionadas de macOS y los archivos que exigen privilegios de lectura elevados |
| H-22 | La configuración global admite tres archivos, config.json, opencode.json y opencode.jsonc, que se fusionan en ese orden; el criterio del primer archivo que exista rige solo para crear el archivo inicial | Anexo I, A.I.3, resultado 22 | RF-04 | — |
| H-23 | Al arrancar, la herramienta escribe en los directorios de configuración: crea el archivo global si no existe, agrega un archivo .gitignore e instala el paquete \@opencode-ai/plugin | Anexo I, A.I.3, resultado 23 | — | RIGE no ejecuta la herramienta; condiciona la generación del oráculo |
| H-24 | OpenCode evalúa `read`, `edit`, `write` y `apply_patch` sobre la ruta relativa al árbol de trabajo | Verificación nativa de ruta (Anexo I, A.I.10); relevamiento técnico de la ruta relativa (Anexo I, A.I.3) | RF-02 (CA-9), RF-07 (CA-1 y CA-5), RNF-02 | — |
| HA-1 | La verificación declarativa precede al éxito declarado falso | II.6.1, resultado 1 | RF-02 (CA-9), RF-07 (CA-1 y CA-5) | — |
| HA-2 | La falla observada acota la meta a un mecanismo | II.6.1, resultado 2 | RF-01 | Se conserva la consulta del valor efectivo y su procedencia como capacidad del producto; la meta de mejora se fija sobre el mecanismo observado |
| HA-3 | La introspección muestra la regla sin evaluar su efecto | II.6.1, resultado 3 | RF-02, RNF-02 | — |
| HA-4 | Los reportes públicos aportan antecedentes con distinto alcance | II.6.1, resultado 4 | — | Aportan antecedentes del problema; su función es fundamentar el banco y su admisión, sin especificar una capacidad adicional |
| HA-5 | El equipo declara la necesidad y aporta un artefacto de configuración | II.6.1, resultado 5 | RF-01, RF-03, RNF-07, RNF-08 | — |
| HA-6 | La demanda de procedencia también aparece en otra herramienta | II.6.1, resultado 6 | RNF-03 | — |
| HA-7 | El diferencial combina decisión y procedencia por declaración | II.6.1, resultado 7 | RF-02, RF-06 | — |
| F3 | Relaciones del ecosistema: capacidad de la función F3 declarada en el apartado I.6.2 (Tabla 7) que ninguna consulta relevada exige de manera directa | Apartado I.6.2 (Tabla 7) | RF-13 | — |
| F4 | Explicación de permisos, matriz y consulta inversa: capacidad diferida en el apartado I.6.5 que ninguna consulta relevada exige de manera directa | Apartado I.6.5 | RF-15 | — |
| F5 | Resumen del ecosistema: capacidad condicionada en el apartado I.6.5 que ninguna consulta relevada exige de manera directa | Apartado I.6.5 | RF-11 | — |
| F6 | Localización y estado completo: capacidad delimitada en los apartados I.6.4 e I.6.5 que ninguna consulta relevada exige de manera directa | Apartados I.6.4 e I.6.5 | RF-12, RF-14 | — |
| E-01 | Acuerdo del acta: el agente de programación es un sistema vecino que consume una salida estructurada, determinista y legible por máquina, con ruta y posición exactas, esquema versionado y códigos de salida que distinguen el error de la ausencia de resultado | Acta del 26/09/2026, E-01 | RF-03 (CA-5), RF-05, RF-08, RNF-08 | — |
| E-02 | Acuerdo del acta: cada resultado declara sobre qué estado de las entradas se obtuvo, identificado por un resumen del conjunto leído | Acta del 26/09/2026, E-02 | RF-17 | — (Anexo III, D-58) |
| L-01 | Acuerdo del acta: RIGE no edita los archivos de configuración | Acta del 26/09/2026, L-01 | RNF-01 | — |
| L-02 | Acuerdo del acta: los comandos de terminal compuestos quedan fuera del alcance | Acta del 26/09/2026, L-02 | RF-08 | — |
| L-03 | Acuerdo del acta: las credenciales de autenticación quedan fuera del alcance | Acta del 26/09/2026, L-03 | RNF-04 | — |
| L-04 | Acuerdo del acta: el uso es individual y local | Acta del 26/09/2026, L-04 | RNF-05, RNF-09 | — |
| L-05 | Acuerdo del acta: el alcance se circunscribe a OpenCode 1.18.25 | Acta del 26/09/2026, L-05 | RF-05 | — |
| L-06 | Acuerdo del acta: la línea de comandos es la interfaz completa y expone valores, decisiones de permiso y hallazgos, con una salida ajustada a un esquema versionado y la explicación a pedido | Acta del 26/09/2026, L-06 | RF-02, RF-03, RF-07, RF-14, RF-16, RNF-08 | El listado de agentes (RF-16) se confirma en la segunda extensión del acta del 15/10/2026. El estado completo (RF-14) se valida en la extensión del 01/10/2026, con constancia firmada el 15/10/2026 |
| L-07 | RIGE informa el efecto de la configuración escrita: la decisión resultante y las declaraciones sin efecto | Acta del 26/09/2026, L-07; precisión del 24/10/2026 confirmada el 17/11/2026 (R-10) | RF-02 (CA-9), RF-07 | Quedan fuera conocer la intención del cambio, editarlo, aplicarlo o certificarlo. Se conserva la validación del texto del 26/09 y se registra la precisión confirmada el 17/11/2026 |
| L-08 | Acuerdo del acta: vocabulario del proyecto | Acta del 26/09/2026, L-08 | — | Fija la terminología del informe y de la interfaz; su efecto consta en el glosario del dominio |
| L-09 | Acuerdo del acta: comparación entre estados y validación completa contra el esquema de configuración de la herramienta | Acta del 26/09/2026, L-09 | — | Delimita el catálogo sin especificar una capacidad: su efecto consta en los límites del apartado III.4 |
| L-10 | Acuerdo del acta: dos interfaces sobre el mismo núcleo; la línea de comandos es completa y la interfaz web local se limita a formularios y vistas de consulta | Acta del 26/09/2026, L-10 | RF-02, RF-03, RF-07 | — |
| L-11 | Acuerdo del acta: el sistema opera sobre Ubuntu 26.04 y Windows 11 y se instala sin privilegios administrativos | Acta del 26/09/2026, L-11 | RNF-06 | — |
| L-12 | Acuerdo del acta: las relaciones entre elementos se difieren como capacidad posterior | Acta del 26/09/2026, L-12 | RF-13 | — |
| L-13 | Acuerdo del acta: la explicación se genera con plantillas deterministas, sin modelo de lenguaje | Acta del 26/09/2026, L-13 | RF-02, RF-07 | — |
| Punto 3.7 de la constancia del 15/10/2026 | Acuerdo de validación de la conservación del aviso de copyright y de la licencia del código incorporado | Extensión del acta del 01/10/2026, punto 3.7 de la constancia del 15/10/2026 | RNF-10 | — |

*Tabla A.III.37. Matriz de trazabilidad en doble vía. Fuente: elaboración propia.*

## A.III.8 · Correspondencia entre funciones y requisitos

La Tabla A.III.38 muestra la correspondencia entre las funciones declaradas en el apartado I.6.2, sus capacidades y el alcance comprometido.

| **Función** | **Capacidad** | **Requisito** | **Estado en el alcance del proyecto** |
|---|---|---|---|
| F1 · Descubrimiento del ecosistema | Localización de las entradas de configuración aplicables, con su tipo, precedencia y legibilidad | RF-04 | Comprometida |
| F1 · Descubrimiento del ecosistema | Rechazo de los resultados ante una versión instalada distinta de la 1.18.25 | RF-05 | Comprometida |
| F2 · Resolución con procedencia | Valor efectivo de cada clave de un agente, con la declaración determinante y las desplazadas | RF-01 | Comprometida |
| F2 · Resolución con procedencia | Identificación de los valores implícitos y de las reglas nativas | RF-06 | Comprometida |
| F2 · Resolución con procedencia | Conservación y recuperación de la resolución con su fecha | RF-17 | Comprometida |
| F3 · Relaciones del ecosistema | Vínculos entre los elementos del ecosistema | RF-13 (Could) | Diferida |
| F4 · Explicación de permisos | Decisión de permiso con la cadena de reglas, la regla determinante y su explicación, para comandos simples y acciones sobre archivos y directorios según CA-9 | RF-02 | Comprometida |
| F4 · Explicación de permisos | Advertencia ante un comando de terminal compuesto | RF-08 | Comprometida |
| F4 · Explicación de permisos | Oferta de la herramienta de acción al modelo junto con la decisión | RF-10 (Should) | Incorporada en `v1.0.0` |
| F4 · Explicación de permisos | Matriz de agentes por tipo de permiso y consulta inversa | RF-15 (Won't) | Diferida |
| F5 · Verificación y resumen | Verificación de los seis tipos de hallazgo | RF-07 | Comprometida |
| F5 · Verificación y resumen | Advertencia ante la desactivación de una regla nativa de protección | RF-09 | Comprometida |
| F5 · Verificación y resumen | Resumen del ecosistema | RF-11 (Should) | Incorporada en `v1.0.0` |
| F6 · Exploración y exportación | Listado de los agentes del proyecto | RF-16 | Comprometida |
| F6 · Exploración y exportación | Localización en formato ruta:línea:columna | RF-12 (Should) | Incorporada en `v1.0.0` |
| F6 · Exploración y exportación | Estado resuelto completo por línea de comandos | RF-14 (Could) | Diferida |

*Tabla A.III.38. Correspondencia entre las funciones declaradas en el apartado I.6.2, sus capacidades y el alcance comprometido. Fuente: elaboración propia. RF-03 instrumenta las consultas de F2, F4 y F5 por línea de comandos.*

## A.III.9 · Evidencia de integración continua

La Tabla A.III.39 registra las corridas del canal de construcción del repositorio, definido en `.github/workflows/ci.yml`, con su resultado y fecha.

| **Corrida** | **Fecha** | **Rama y revisión** | **Resultado** |
|---|---|---|---|
| 36648004501 a 37041182988 (19 corridas) | 29/09 a 02/10/2026 | `main` (`3733217`, `2209ed1`, `4fe44b1` fallidas) e `inc0-esqueleto` a `main` hasta `6b871bd` (16 exitosas del desarrollo de `v1`) | 3 fallidas iniciales, 16 exitosas |
| 38822464930 | 15/10/2026 23:16 UTC | v1 · a57c26b | Exitosa |
| Corridas sin identificador registrado | Corrección el 30/10/2026 | Revisiones fallidas por identificar; corrección en Windows de la raíz de la unidad sin repositorio y de la guarda del caché con nombres cortos 8.3, en `8862069` y `5007e4c` | Dos fallos corregidos |
| 41720793417 | 03/11/2026 | Iteración 3 · `893a309`, posterior a v3 | Exitosa |
| 41743284212 | 03/11/2026 | main · `0df6cb7` | Exitosa |
| 41743288096 | 03/11/2026 | Revisión `0df6cb7`, publicada como versión congelada el 03/11/2026 | Exitosa |
| 43504990440 | 13/11/2026 | `v1.0.0` · `606fb04` | Exitosa |
| 43952943950 | 16/11/2026 20:44 UTC | v1.0.0-docs · `4b014df` | Exitosa |
| 43952943935 | 16/11/2026 20:44 UTC | main · `82c4cc0` | Exitosa |
| 43955620014 | 16/11/2026 21:00 UTC | `v1.0.0+docs.1` · `4b014df` | Exitosa |

*Tabla A.III.39. Registro de las corridas del canal de construcción del repositorio (primeras 19 corridas agrupadas; detalle completo en el historial de GitHub Actions). Fuente: elaboración propia.*

El estado de RNF-06 consta en VI.5. Tras cerrar `v1.0.0+docs.1`, el canal incorpora el 02/12/2026 la prueba diferencial viva y, en `2.0.0`, las pruebas de extremo a extremo en Ubuntu (VI.4). La corrida sobre la etiqueta `v2.0.0` consta en XIII.1.

## A.III.10 · Constancia de la búsqueda marcaria

La consulta de «RIGE», signo denominativo, se realiza el 16/11/2026 entre las 15:19 y las 15:35, hora de la Argentina, en el buscador público avanzado del INPI (Instituto Nacional de la Propiedad Industrial, s. f.). Se aplican los modos «empieza con» y «contiene», con todas las resoluciones y sin filtros de titular ni de fechas. La Tabla A.III.40 reproduce los resultados de las once consultas documentadas en la constancia de búsqueda de esa fecha, incluidas las dos consultas sin filtro de vigencia de las 18:27 a las 18:29.

| **Consulta** | **Denominación** | **Modo** | **Clase** | **Solo vigentes** | **Resultado** |
|---|---|---|---|---|---|
| 1 | RIGE | Empieza con | Todas | Sí | 17 |
| 2 | RIGE | Empieza con | Todas | No | 74, incluidas caducas, abandonadas y denegadas |
| 3 | RIGE | Empieza con | 9 | Sí | 1: RIGEL |
| 4 | RIGE | Empieza con | 42 | Sí | 1: RIGECIN LABORATORIOS |
| 5 | RIGE | Contiene | 9 | Sí | 23, sobre todo por «origen» y «refrigeración» |
| 6 | RIGE | Contiene | 42 | Sí | 26, sobre todo por «origen» y «refrigeración» |
| 7 | RIGUE, RIJE, RYGE, RIGGE, RIGHE y RIYE | Empieza con | 9 y 42 | Sí | 0 en cada variante y clase |
| 8 | R.I.G.E y R I G E | Empieza con | Todas | Sí | 0 |
| 9 | RIGE | Empieza con | 35 | Sí | 2: RIGEL ENERGY y RIGESA |
| 10 | RIGE | Empieza con | 9 | No | 3: RIGELLO, RIGE LIGHTING AND AUDIO EQUIPMENT y RIGEL |
| 11 | RIGE | Empieza con | 42 | No | 2: RIGE 2000 y RIGECIN LABORATORIOS |

*Tabla A.III.40. Consultas por denominación, clase y vigencia. Fuente: consulta al buscador público avanzado del INPI del 16/11/2026, entre las 15:19 y las 15:35 y entre las 18:27 y las 18:29, hora de la Argentina.*

El detalle de las actas se consulta el 16/11/2026 a las 15:51, hora de la Argentina. La Tabla A.III.41 reúne los productos y servicios protegidos bajo la modalidad «solamente».

| **Acta** | **Denominación** | **Tipo** | **Productos protegidos (extracto)** | **Fecha de ingreso** |
|---|---|---|---|---|
| 4820163 | RIGE EDITORIAL | Denominativa | Clase 16: cuadernos, libros, manuales y material educativo impreso | 02/11/2026 |
| 4820164 | RIGE EDITORIAL | Denominativa | Clase 41: edición y publicación de libros, libros electrónicos, textos y manuales pedagógicos y de formación, sin software | 02/11/2026 |
| 4339206 | RIGEL | Mixta | Clase 9: dispositivos de test y control de calidad; software sin especificar, de apoyo a la producción, de control de contenidos y procesos, industrial y para automatización industrial y robótica de procesos, publicada el 13/03/2024 | 07/03/2024 |
| 4151026 | RIGECIN LABORATORIOS | Mixta | Clase 42: servicios de laboratorio | 26/07/2022 |
| 4186943 | HIRIGE | Mixta | Clase 9: aparatos de control, supervisión, pesaje, ópticos y otros aparatos | 08/11/2022 |
| 4494430 | HERIGEM INTELLIGENCE+CLOUD | Mixta | Clase 42: alquiler de servidores, almacenamiento de datos y acceso a software en línea no descargable, entre otros | 16/04/2025 |

*Tabla A.III.41. Detalle de los seis antecedentes seleccionados. Fuente: fichas públicas de las actas del INPI, consultadas el 16/11/2026 a las 15:51, hora de la Argentina.*

Las once consultas al INPI y la consulta a NIC Argentina se ejecutan el 16/11/2026 con los filtros de la tabla; sus resultados constan en las Figuras 9 a 13. Las cantidades corresponden a las coincidencias que devuelve esa base con los filtros indicados, sin extender el resultado a otras denominaciones o fechas. Los antecedentes seleccionados y su valoración se consignan en VIII.3; la decisión de registro corresponde a VIII.4.

La consulta pública RDAP de NIC Argentina se realiza el 16/11/2026 a las 15:35 para `rige.com.ar` y `rige.ar` (NIC Argentina, s. f.). Ambos responden con código 404, sin registro, y se consideran disponibles a esa fecha. Como control, `google.com.ar` y `mercadolibre.com.ar` responden con código 200.

Las cinco figuras reproducen las consultas 2, 10 y 11, la ficha del acta 4339206 de RIGEL y la búsqueda de `rige.com.ar` en NIC Argentina. La disponibilidad de `rige.ar` consta por la consulta RDAP y la de `rige.com.ar`, además, por la captura del buscador.

![](../figuras/anexo-III/inpi-rige_20261116-todas.png)

*Figura 9. Búsqueda de «RIGE» en todas las clases, sin filtro de vigencia (74 resultados). Fuente: captura del buscador de marcas del INPI, 16/11/2026, 18:28.*

![](../figuras/anexo-III/inpi-rige_20261116-clase9.png)

*Figura 10. Búsqueda de «RIGE» en la clase 9, sin filtro de vigencia (3 resultados). Fuente: captura del buscador de marcas del INPI, 16/11/2026, 18:27.*

![](../figuras/anexo-III/inpi-rige_20261116-clase42.png)

*Figura 11. Búsqueda de «RIGE» en la clase 42, sin filtro de vigencia (2 resultados). Fuente: captura del buscador de marcas del INPI, 16/11/2026, 18:28.*

![](../figuras/anexo-III/inpi-rige_20261116-acta4339206.png)

*Figura 12. Ficha del acta 4339206 de RIGEL, marca mixta de la clase 9. Fuente: captura de la ficha pública del INPI, 16/11/2026, 18:33.*

![](../figuras/anexo-III/nic-rige_20261116.png)

*Figura 13. Disponibilidad de `rige.com.ar` para su registro. Fuente: captura del buscador de NIC Argentina, 16/11/2026, 18:34.*

## A.III.11 · Tablas operativas remitidas desde el cuerpo

Este apartado conserva el detalle operativo remitido desde los Capítulos II, V, IX, X y XI para agilizar la lectura principal sin perder trazabilidad.

### Trazabilidad del Capítulo I (desde II.6.4)

| **Afirmación del Capítulo I** | **Dato que la sostiene** | **Instrumento que lo produce** |
|---|---|---|
| El estado efectivo exige resolver todas las entradas (I.1.1) | Entradas, combinación y reglas nativas verificadas | Código y escenarios (Anexo I, A.I.3) |
| Documentación incompleta del mecanismo (I.1.1) | Discrepancias del resultado 2 | Contraste documental y código (Anexo I, A.I.3) |
| El estado efectivo incorpora elementos ajenos a los archivos del usuario (I.1.1) | Valores implícitos y reglas nativas | Código y escenarios (Anexo I, A.I.3) |
| Los permisos efectivos pueden diferir de los supuestos (I.3.1) | Exposición y bloqueo, Tabla 10 | Medición (II.3.2) |
| La dificultad aparece en un equipo identificado (I.1.3 a) | Cambio sin efecto advertido tarde, respuesta 1.4 | Entrevista (Anexo I, A.I.5) |
| La adopción sostiene entregas sin ampliar dotación (I.1.3) | Motivo jerarquizado, respuesta 1.2 | Entrevista (II.3.3) |
| Los agentes consumen información de configuración (I.6.2) | Consulta mediante agente con permisos elevados, con consumo de tokens | Entrevista (Anexo I, A.I.5) |
| El diferencial combina decisión y procedencia (I.1.3 b) | Capacidades parciales de las soluciones | Contraste (Anexo I, A.I.4) |
| La dificultad trasciende OpenCode (I.1.3) | Solicitud individual, Tabla 9 | Winning (2026), incidencia n.º 26255 |
| Crece la actividad agéntica observada (I.1.1) | Serie de commits coautorados | Minería de repositorios (Galster, Mohsenimofidi, Böhme, et al., 2026) |
| El procedimiento delegado presenta éxito declarado falso con mecanismo silencioso (I.3.2) | E2 por ejecutor, Tabla 4 | Medición (II.2.1) |
| La introspección lista reglas sin comprobar efectos (I.3.1) | Salida de `opencode debug` | Relevamiento técnico (Anexo I, A.I.3) |
| La verificación declarativa es insuficiente (I.3.2) | Verificación previa al éxito declarado falso, Tabla 4 | Clasificación por traza (Anexo I, A.I.8) |
| El error queda oculto en el costo (I.3.1) | Medianas y límites de comparación | Análisis de costo (Anexo I, A.I.8) |
| El equipo delega cambios de configuración (I.1.5; I.3.1) | Respuesta 2.2 de la constancia v2 | Entrevista (II.3.3) |
| Charles configura la herramienta para el equipo (I.3.2) | Definición entregada y respuesta 2.9 | Artefacto y entrevista (II.3.3) |

*Tabla A.III.42. Trazabilidad del Capítulo I (remitida desde II.6.4). Fuente: elaboración propia.*

### Estimación de horas por tarea e iteración (desde V.4)

| **Iteración** | **Tarea** | **Requisitos** | **Horas** |
|---|---|---|---|
| 1 | Incremento 0 · Repositorio, integración continua y entorno | Condición (a) de la definición de terminado; RNF-03, RNF-09 | 8 |
| 1 | Incremento 1 · Núcleo: resolución con procedencia (RD-01) | RF-01, RNF-03 | 6 |
| 1 | Incremento 2 · Adaptador: tres entradas, posiciones y primeras referencias | RF-01 | 8 |
| 1 | Incremento 3 · Almacén: esquema, escritura y lectura | RF-17, RNF-01 | 4 |
| 1 | Incremento 4 · Interfaz web y recorrido de punta a punta | RF-01, RF-17 | 5 |
| 1 | Incremento 5 · Archivo de lectura, prueba de clonado y etiqueta `v1` | Condición de aceptación de `v1` (apartado V.2) | 4 |
| | **Subtotal de la iteración 1** | | **35** |
| 2 | Evaluador de OpenCode, con atribución | RF-02, RNF-10 | 10 |
| 2 | Cadena ordenada y reglas de subagentes (RD-03, RD-05) | RF-02 | 10 |
| 2 | Valores implícitos y reglas nativas | RF-06 | 6 |
| 2 | Comando compuesto y protección nativa desactivada | RF-08, RF-09 | 8 |
| 2 | Explicación mediante plantillas deterministas | RF-02 | 5 |
| 2 | Vista web de consulta de permiso | RF-02 | 4 |
| 2 | Línea de comandos: valores, permisos, esquema versionado y explicación a pedido | RF-03 | 10 |
| 2 | H-18 y oráculo, con regeneración automática de referencias | RNF-02 | 4 |
| 2 | Agentes declarados y nativos en ambas interfaces | RF-16 | 3 |
| | **Subtotal de la iteración 2** | | **60** |
| 3 | Descubrimiento y legibilidad de entradas | RF-04 | 8 |
| 3 | Advertencia ante una versión distinta | RF-05 | 2 |
| 3 | Seis tipos de hallazgo con su explicación | RF-07 | 12 |
| 3 | Escenarios completos y verificaciones de seguridad | RNF-02, RNF-04, RNF-05 | 4 |
| 3 | Vista web y salida por línea de comandos de los hallazgos | RF-07 | 4 |
| | **Subtotal de la iteración 3** | | **30** |
| 4 | Defectos, regresión completa, clonado, archivo de lectura y acreditación de RNF-06 y RNF-07 | Requisitos Must; RNF-06 y RNF-07 | 11 |
| | **Total de la capacidad técnica efectiva** | | **136** |

*Tabla A.III.43. Estimación de horas por tarea e iteración (remitida desde V.4). Fuente: elaboración propia.*

### Decisiones de diseño sin matriz ponderada (desde IX.1.3)

| **Decisión** | **Adoptada** | **Alternativa real** | **Por qué se descarta** |
|---|---|---|---|
| Incorporación del evaluador | Copia atribuida de seis funciones en `vendor/` | Ejecutar el binario de OpenCode; paquete publicado | El binario convierte al producto y al oráculo en la misma ejecución; OpenCode escribe en las entradas y lanza instalaciones al leer la configuración. El paquete publicado restringe esos módulos a rutas internas sin contrato estable, por lo que importarlos resulta frágil. |
| Resto de la resolución (descubrimiento, fusión, precedencia, sustituciones) | Reimplementada y verificada contra el oráculo | Copiar el cargador de configuración y la definición de agentes de OpenCode | El cargador escribe e instala al leer (contrario a RNF-01), la resolución depende del servicio de sesión y la definición de agentes involucra más de 30 módulos; en `vendor/` se copian solo funciones puras y agentes nativos, y el resto se reimplementa frente al oráculo. |
| Contrato del adaptador | Secuencia de aplicaciones con estrategias que el núcleo ejecuta | Descriptor declarativo | Expresar condiciones, derivaciones y eliminaciones exige convertir el descriptor en un lenguaje propio limitado al adaptador. |
| Manejo de errores | Por categorías | Manejador global de excepciones | Confunde hallazgos con fallas y arriesga convertir una excepción en un valor plausible. |
| Configuración propia | `rige.env` leído en forma explícita | `.env` | Bun carga `.env` en el proceso, también en las pruebas, y RIGE lee las variables `OPENCODE_*` de su propio proceso como entradas. |
| Aviso de cambios en disco | Canal pasivo de eventos enviados por el servidor (SSE), que avisa el cambio sin volver a analizar | Volver a analizar y guardar en forma automática ante cada cambio | Una Resolución guardada es inmutable y la escritura en el almacén queda en manos del desarrollador; el análisis automático agrega altas que nadie pide (IX.3.3) |
| Posibles credenciales escritas en forma literal | Aviso por patrones fijos y nombre de clave, con el valor visible, solo en la web | Enmascarado automático | La heurística genera falsos positivos y la referente pide ver el valor (Anexo III, D-76) |

*Tabla A.III.44. Decisiones de diseño sin matriz ponderada, con la alternativa descartada y su criterio (remitida desde IX.1.3). Fuente: elaboración propia sobre los registros de decisión.*

### Componentes de terceros de desarrollo y verificación (desde IX.4)

| **Componente** | **Versión** | **Licencia** | **Uso y motivo de la elección** |
|---|---|---|---|
| TypeScript | 7.0.2 | Apache-2.0 (Microsoft, s. f.-d) | Verificación de tipos y escáner de las guardas de arquitectura, sin herramientas externas |
| `@types/bun` y `bun-types` | 1.3.14 | MIT | Tipos del entorno fijado |
| `@types/node` y `undici-types` | 26.6.3 y 8.9.0 | MIT | Tipos transitivos, sin elección propia |
| checkout, setup-bun y setup-node | Mayores 5, 2 y 5 | MIT (GitHub, s. f.-b, s. f.-f; Oven, s. f.-b) | Acciones oficiales para instalar las versiones fijadas |
| Node.js y OpenCode publicado | 22 y 1.18.25 | Node.js: código propio MIT y licencias de bibliotecas externas; OpenCode: MIT (Node.js, s. f.-a; OpenCode, 2026) | Instalación de la referencia nativa |
| `@types/react` y `@types/react-dom` | 19.3.3 y 19.3.0 | MIT | Tipos de la interfaz web |
| `playwright-core` | 1.65.2 | Apache-2.0 (Microsoft, s. f.-c) | Conduce las pruebas de extremo a extremo en el navegador, sin descargar navegadores propios |
| Google Chrome | Versión instalada en el equipo o en la imagen de la CI | Licencia del producto | Prerrequisito de `test:e2e`; la CI de Ubuntu lo instala si falta |
| Ubuntu y paquetes del contenedor | 26.04 fijada por resumen; ripgrep 15.1.0-1ubuntu1 | Licencias de la distribución | Entorno común del oráculo; ripgrep evita su descarga por OpenCode |

*Tabla A.III.45. Componentes de terceros de desarrollo y verificación, no distribuidos con el producto (remitida desde IX.4). Fuente: elaboración propia sobre el archivo de bloqueo y el registro de fuentes.*

### Recursos tecnológicos del proyecto (desde X.4)

| **Componente** | **Elección y motivo** | **Licencia y versión** | **Alternativa evaluada** | **Criterio de descarte** |
|---|---|---|---|---|
| Lenguaje | TypeScript, incorpora el evaluador | Apache-2.0; 7.0.2 (Microsoft, s. f.-d) | Python, Go, Rust; TypeScript 5.8.2 | Otros lenguajes exigen portarlo; se prioriza la línea 7 estable con la que OpenCode verifica tipos |
| Ejecución | Bun, mismo motor que el oráculo | 1.3.14; código propio MIT, JavaScriptCore LGPL-2; prerrequisito separado (Oven, s. f.-a) | Node.js 24.21.0; Bun 1.4.2 | Cambian el motor respecto del oráculo |
| Persistencia | SQLite embebido, esquema por guion | Dominio público; integrado en Bun 1.3.14 (Hipp, s. f.) | PostgreSQL; archivos | PostgreSQL agrega servicio y credenciales; los archivos incumplen la exigencia de motor con esquema por guion |
| Permisos | Copia atribuida en `vendor/` (evaluador y reglas nativas); metadatos implícitos transcritos en `valores-implicitos.ts` | MIT, «Copyright (c) 2025 opencode»; 1.18.25 | Paquete publicado; binario | El paquete hace frágil el acceso al módulo interno; el binario confunde producto y oráculo |
| Interfaz humana | Web local servida por el propio proceso en `127.0.0.1`, con API JSON e interfaz React compilada sin conexión | React y react-dom 19.3.1, MIT (Meta Platforms, s. f.); RIGE 2.0.0, MIT al publicar | Aplicación de escritorio; solo línea de comandos; HTML en el servidor sin JavaScript; aplicación sobre el DOM sin biblioteca | El escritorio agrega empaquetado y la línea de comandos sola carece de la vista exigida (D-43); el HTML en el servidor y el DOM sin biblioteca pierden en la matriz W1 a W4 (IX.1.2; Anexo III, D-81) |
| Oráculo y medición | OpenCode, referencia ejecutable y medición con agentes | MIT; versión fija de OpenCode 1.18.25 (OpenCode, 2026) | Referencias escritas desde la documentación | La documentación describe un mecanismo incompleto, sin ejecución (apartado I.1.1; Anexo I, A.I.3) |
| Entorno Linux | Ubuntu 26.04 en contenedor, aislamiento reproducible | Ubuntu: licencias libres de la distribución (IX.4); Docker Desktop 4.90.0, gratuito personal y educativo; WSL 2.7.10, componente de Windows (Docker, Inc., s. f.; Microsoft, s. f.-e) | WSL dedicado; máquina virtual; arranque dual | Aislamiento por configuración; virtualización adicional; reparticionado del único equipo, respectivamente |
| Repositorio e integración continua | GitHub y Actions, servicio exigido por la consigna sobre el repositorio existente | GitHub Free; `ubuntu-26.04` y `windows-latest`, que sigue la imagen vigente de GitHub (s. f.-d) | GitLab CI | Exige replicar el repositorio sin aportar capacidad |
| Gestión | Trello, tablero exigido por la consigna | Servicio web, plan gratuito (Atlassian, s. f.) | GitHub Projects | Se conserva el tablero creado el 30/09/2026 y poblado con las tareas de las iteraciones |
| Revisión y contraste | Claude Code sobre Claude Pro, revisión cruzada | 2.1.286 (Anthropic, 2026); términos de uso no consignados en la bibliografía | Asistente único para escritura y revisión | Pierde el contraste con otro modelo |
| Código y consultas | Codex, `gpt-6.1-sol`, sobre ChatGPT Plus, apoyo verificado | 0.159.3; Apache-2.0 (OpenAI, 2026) | Uso por API con tope de gasto | La API vuelve variable el costo y obliga a recortar la medición por presupuesto (Anexo III, D-48) |
| Auditoría cruzada | Antigravity con Gemini, revisión con otro modelo sin consumir la cuota de los demás asistentes | [DATO PENDIENTE: plan y costo de Antigravity] | Revisión solo con los modelos de Claude y Codex | Pierde un tercer contraste cuando se agota la cuota de los otros |
| Figuras | matplotlib, reproducción por guion | 3.11.2; licencia basada en PSF (Matplotlib Development Team, s. f.) | Planilla de cálculo; Mermaid | Se priorizan los guiones de armado en Python sin navegador |

*Tabla A.III.46. Recursos tecnológicos del proyecto (remitida desde X.4). Fuente: elaboración propia sobre las decisiones del Anexo III y los componentes de IX.4.*

### Evoluciones postergadas y condiciones de reapertura (desde XI.4)

| **Evolución** | **Motivo** | **Condición de reapertura** |
|---|---|---|
| RF-13, vínculos entre elementos | Excede el período y las consultas que originan el problema. Agrega relaciones al documento y exige formato 3 | Consulta de usuario o hallazgo nuevo que requiera vínculos. Resolver compatibilidad: repetir análisis pierde acceso a documentos anteriores; conservarlo exige mantener lectores de formatos 2 y 3 |
| RF-14, estado resuelto completo por línea de comandos | Fuera del alcance del período | Un agente necesita el estado completo y se mide el costo de las invocaciones actuales |
| RF-15, ampliaciones diferidas | La matriz general por sujeto está disponible y confirmada por la referente el 17/11/2026 (Anexo II, A.II.1); permanecen fuera la matriz de decisiones para una acción concreta y la consulta inversa | Consulta relevada que requiera identificar los agentes que pueden realizar una acción |
| macOS | Equipo de comprobación y uso real sin acreditar | Equipo con macOS y usuario disponibles para acreditar RNF-06 |
| H1, explicación generada | Necesidad sin acreditar; variabilidad y restricción de red | Sesión registrada que documente que las plantillas impiden corregir una regla; modelo local y resultado determinado por el núcleo |
| H2, clasificación asistida | Costo adicional de suscripción (~USD 20/mes sobre la meta de E-05) y clasificación manual suficiente en el período (XI.3) | Lectura y clasificación de notas trimestrales superan la capacidad manual en E-04 y patrocinio cubre el umbral ampliado en E-05 (XI.2; XI.3) |
| Caché por resumen de entradas | Margen suficiente en XI.1.2; E-01 persevera sin caché y la caché deja intacta la primera lectura | Proyectos reales de S-03 y S-04 acercan las consultas a 2000 ms y domina la lectura o la resolución |
| Comandos compuestos | Reproducir el análisis sintáctico excede L-02; RF-08 advierte el límite | Medición que acredite que la advertencia impide resolver consultas frecuentes |
| Perfilado y optimización de resolución y lectura | Margen holgado con 32 archivos (< 88 ms frente a 2000 ms), con degradación medida solo en `hallazgos` a 10 000 reglas (XI.1.2) | Proyectos reales de S-03 y S-04 superan 1000 reglas por agente o acercan el peor caso observado a 2000 ms (XI.1.2) |
| Integración con el agente | Postergada por la condición de XI.4; la API local de `2.0.0` sirve solo a la web y el contrato del agente sigue siendo la línea de comandos en JSON (Anexo III, D-78) | E-03 desfavorable por falta de incorporación al procedimiento y veredicto «Criterio cumplido» con el protocolo de I.3.4 |
| Consultas históricas por elemento | La comparación entre dos estados existe y queda confirmada por la referente el 17/11/2026 (III.5; Anexo II, A.II.1); recorrer la historia exige abrir cada documento | Demanda acreditada de consulta histórica por elemento; para acceso directo en SQL, tabla nueva y migración explícita del esquema |

*Tabla A.III.47. Evoluciones postergadas y condiciones de reapertura (remitida desde XI.4). Fuente: elaboración propia sobre los Instrumentos 36 y 37 y los límites de arquitectura y datos de IX.1 y IX.2.*
