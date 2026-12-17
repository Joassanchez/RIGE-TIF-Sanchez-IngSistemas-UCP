## A.III.5 · Fichas de los requisitos

La Tabla A.III.8 reúne, por requisito, la prioridad con el motivo de su asignación, el criterio de aceptación ejecutable y la trazabilidad; el enunciado y el tipo constan en la Tabla 21 (III.5). El Libro de trabajo contiene, para cada requisito, los once campos que fija la cátedra. La trazabilidad usa las siglas siguientes:

- H-nn: resultados del relevamiento técnico (Anexo I, A.I.1); H-24 incorpora la verificación de rutas registrada en A.I.10.
- HA-n: resultados del análisis, sobre los datos de II.3 y las conclusiones de II.6.1.
- L-nn: decisiones del acta del 26/09/2026 (Anexo II, A.II.1).
- AC-nn: acuerdos de esa acta sobre el entorno (E-01 y E-02 en el acta; Anexo II, A.II.1).
- D-nn: decisiones del registro del Anexo III, A.III.1.
- R-nn: precisiones sometidas a la referente; R-01 a R-23, con su estado en la Tabla A.II.2 (Anexo II, A.II.1), y R-24 y R-25, posteriores al 17/11/2026 y pendientes de revalidación.
- C1 a C10: puntos de la respuesta por correo de la referente del 17/11/2026 (Anexo II, A.II.1).

Salvo RNF-09, pendiente por R-24, el estado de validación de los requisitos es «Validado». La redacción se valida el 26/09/2026 o en la extensión del 01/10/2026, y cada precisión posterior figura con su código R-nn, cuya fecha y estado constan en la Tabla A.II.2. Las instancias de validación se describen en III.5 y en el Anexo II, A.II.1.

| **Requisito** | **Prioridad y motivo** | **Criterio de aceptación** | **Trazabilidad y validación** |
|---|---|---|---|
| RF-01 | Must. La referente identifica como aporte más directo el archivo que determina cada valor vigente (Anexo I, A.I.3). De esta capacidad dependen las demás consultas y el recorrido del prototipo v1. | CA-1: Dado un escenario del entorno controlado con una clave declarada en tres entradas de distinta precedencia, al consultar esa clave para un agente el sistema informa el valor de la entrada de mayor precedencia. Identifica su archivo y su línea, y lista las dos restantes como desplazadas. El valor coincide con la salida del comando nativo de resolución por agente. CA-2: Consultado el mismo agente sin indicar clave, el sistema informa el valor efectivo de cada una de sus claves, cada uno con la misma procedencia y las mismas declaraciones desplazadas que en la consulta por clave. Para los valores incorporados por sustitución, ambas consultas presentan el origen y la condición de definido, con el contenido excluido según RNF-04. | H-01, H-02, H-06, HA-2 y HA-5; aporte de la referente (Anexo I, A.I.3). Precisión R-11 |
| RF-02 | Must. Constituye la función diferencial del proyecto: ninguna solución relevada informa una decisión de permiso junto con la procedencia por declaración de la regla que la determina | CA-1: Dado un escenario en el que una regla nativa deniega una acción y una declaración global del usuario la fija en `allow`, el sistema informa la decisión «permitida». Presenta ambas reglas en orden de evaluación y señala como determinante la declarada, identificada como tal. CA-2: La decisión coincide con la del evaluador vigente de OpenCode 1.18.25. CA-3: Consultado un subagente lanzado con `task`, el sistema aplica sus reglas propias más una denegación de `task` y otra de `todowrite` cuando carece de reglas exactas para ellas, aun con una regla general `*`. Las reglas del agente que lo lanza quedan excluidas. El resultado coincide con OpenCode 1.18.25 en las cuatro variantes del escenario (Anexo III, D-02 y D-18). Las reglas de la sesión y `experimental.primary_tools` quedan fuera del análisis, y RIGE advierte cuando la configuración declara esta última. CA-4: La explicación nombra la regla determinante, su posición en la cadena y el motivo de su prevalencia. La causa informada coincide con la causa verificada del escenario, y la explicación resulta idéntica ante entradas idénticas. CA-5: Toda decisión se acompaña de la declaración de que las aprobaciones permanentes quedan fuera del análisis. CA-6: Sobre los mismos casos, la decisión, la cadena y la regla determinante coinciden por la línea de comandos y por la interfaz web local. CA-7: Con la opción `--explicar`, la línea de comandos entrega la misma explicación que la interfaz web para la misma decisión. Ambas explicaciones coinciden con la causa verificada del escenario. CA-8: Dado un escenario en el que la regla determinante es una declaración, el sistema informa la entrada, el archivo y la línea de esa declaración, que coinciden con su ubicación en el escenario. Si la regla determinante es nativa, la identifica como nativa, sin archivo. CA-9: La consulta de un archivo o un directorio del árbol de trabajo con ruta absoluta o relativa informa la misma decisión y la misma regla determinante que OpenCode 1.18.25 (Anexo III, D-03) en `read`, `edit`, `write` y `apply_patch`. Por ejemplo, con `*` → `deny` seguida de la ruta absoluta de `src/productos.js` → `allow`, ambas consultas informan «denegada»; con la regla en ruta relativa, «permitida». Los demás casos de la línea de base (confirmación, protección nativa de `.env` y exposición) constan en el manifiesto de aceptación (Anexo I, A.I.10). | H-05, H-07, H-09, H-11, H-12, H-24, HA-1, HA-3 y HA-7; L-06, L-07, L-10 y L-13; segunda extensión del 15/10/2026. Precisiones R-05, R-10 y R-11 |
| RF-03 | Must. Atiende la consulta programática que declara la referente (Anexo I, A.I.3). Es el canal por el que el agente consulta RIGE para verificar el efecto de la configuración en la medición final (apartado I.3.4). | CA-1: Ejecutada dos veces consecutivas sobre el mismo proyecto sin cambios en las entradas, cada consulta produce una salida idéntica. Se comprueban la decisión para un agente y una acción y los hallazgos de RF-07, con la opción `--explicar` y sin ella. La consulta de valores para un agente se comprueba sin esa opción, que no admite. Su salida ya informa la procedencia y las declaraciones desplazadas. CA-2: Cada salida de valores, decisiones y hallazgos valida contra el esquema publicado en el repositorio y declara la versión del esquema. CA-3: Cada valor incluye ruta absoluta y línea, y cada decisión, la regla determinante con su procedencia. CA-4: Sobre los mismos escenarios, los valores y las decisiones que informa coinciden en su totalidad con los que presenta la interfaz web local, conforme exigen los indicadores de los objetivos OE-1 y OE-2 (I.2.4). CA-5: Las consultas terminan con código 0 si se resuelven, aun sin resultado; 1 ante un error de uso o de configuración; 2 ante un argumento inválido; 3 con `hallazgos --estricto` y al menos un hallazgo, y 70 ante un error interno. Los errores salen solo por el canal de error. | HA-5; L-06, L-10 y AC-01. Precisiones R-11, R-17 y R-22 |
| RF-04 | Must. Ninguna resolución resulta posible sin el conjunto completo de entradas | CA-1: Dado un escenario con entradas de las ocho vías, el sistema las lista todas, informa su orden de precedencia y distingue las entradas de archivo de las restantes (Anexo III, D-16). El escenario incluye archivos del directorio administrado, archivos globales, el archivo indicado por `OPENCODE_CONFIG` y los archivos del proyecto. También contiene archivos JSON de los directorios `.opencode` y de `OPENCODE_CONFIG_DIR`, y Markdown de agentes, comandos y modos de esos directorios. Completan las ocho vías `OPENCODE_CONFIG_CONTENT` y `OPENCODE_PERMISSION`. CA-2: En el mismo escenario, identifica como ilegible únicamente la entrada con error de sintaxis sembrada. | H-01, H-04, H-21 y H-22. Ocho vías, con el directorio administrado (R-20) |
| RF-05 | Must. Las reglas de precedencia y de fusión se modifican entre versiones | CA-1: Con una versión distinta instalada, el sistema muestra la advertencia con la versión esperada y la detectada, con cero resultados de análisis. CA-2: Por línea de comandos, la salida estándar queda vacía, la advertencia se emite por el canal de error y el código de salida es 1 (error de uso o de configuración, RF-03, CA-5). | Amenaza A1 de obsolescencia (II.5.4, Tabla 13); AC-01 y L-05. Ante una versión indeterminable, aviso (RR-03; Anexo III, D-19) |
| RF-06 | Must. Constituye una de las dos carencias centrales de los comandos nativos de introspección, que los presentan sin distinguirlos | CA-1: Dado un agente con una clave de valor implícito, el sistema informa el valor y lo identifica como implícito, con cero entradas atribuidas. CA-2: En su cadena de reglas de permiso cada regla aparece identificada como nativa o declarada, y la identificación coincide con el origen verificado en el relevamiento | H-07, H-09 y HA-7 |
| RF-07 | Must. Detecta la regla de permiso escrita con ruta absoluta, mecanismo observado en la línea de base (apartado II.6.1, resultado 1). Los seis tipos de hallazgo comparten estructura, localización y tratamiento, y se especifican como una sola capacidad. | CA-1: Sobre un entorno con defectos sembrados de los seis tipos, el sistema detecta todos los defectos y ningún falso positivo en los controles correctos. El entorno incluye `OPENCODE_PERMISSION` inválido y la regla con ruta absoluta de RF-02, CA-9, que se señala con su localización y su causa. Los controles se verifican contra OpenCode 1.18.25 (Anexo III, D-03) y constan en el manifiesto de aceptación (Anexo III, D-02). Las referencias no resueltas y los elementos sin uso se detectan por nombre. CA-2: Cada hallazgo informa la entrada y su localización: archivo y línea cuando la entrada es un archivo, o nombre de la variable cuando es una variable de entorno. La explicación nombra su causa, coincide con la causa verificada del escenario y resulta idéntica ante entradas idénticas. CA-3: La línea de comandos y la interfaz web local informan los mismos hallazgos sobre el mismo entorno. CA-4: Con la opción `--explicar`, la línea de comandos entrega la misma explicación que la interfaz web para el mismo hallazgo. Ambas explicaciones coinciden con la causa verificada del escenario. CA-5: Ante una regla sin efecto por usar una ruta absoluta, el hallazgo propone la forma relativa (sin Git, desde la raíz de la unidad), que conserva el orden de las reglas, y la decisión que produce. En CA-1, son `src/productos.js` y «permitida». RIGE la propone solo si su evaluador confirma esa decisión en todos los agentes afectados, y la prueba la contrasta con OpenCode 1.18.25. | H-03, H-05, H-13, H-14, H-24 y HA-1; L-06, L-07, L-10 y L-13; segunda extensión del 15/10/2026. Precisiones R-06, R-07, R-10, R-11 y R-19 |
| RF-08 | Must. Sostiene la frontera declarada en el apartado III.4 y mitiga el riesgo principal del proyecto | CA-1: Consultada una acción que contiene tubería, encadenamiento, redirección, subshell o sustitución de comando, el sistema no informa decisión y emite la advertencia que identifica el motivo. CA-2: Sobre comandos simples equivalentes informa la decisión con normalidad. CA-3: Por línea de comandos, ante una acción compuesta la respuesta declara la ausencia de decisión con su motivo y el código de salida es 0 | H-15; L-02 y AC-01 |
| RF-09 | Must. Corresponde al efecto de seguridad acreditado en el Anexo I, A.I.1, resultado 7: una declaración amplia anula una protección nativa; la misma clase consta en I.1.3 a) | CA-1: Dado un agente cuyas reglas nativas deniegan la edición y una declaración global del usuario que la permite, el sistema informa la decisión resultante. Advierte además que esa declaración desactiva una protección nativa e identifica la regla anulada y la declaración que la anula, con su archivo y su línea. CA-2: Sobre un agente sin esa situación la salida queda libre de advertencia. CA-3: Dado el agente `build` con la regla nativa de lectura `*.env` → `ask` y una declaración global del usuario `read` → `allow`, se consulta la lectura de `.env`. La consulta informa la decisión «permitida» y advierte que la declaración debilita la protección nativa. Identifica la regla nativa y la declaración que la anula, con su archivo y su línea | H-07; I.1.3 a). Precisión R-12, en el enunciado y en CA-3 (Anexo III, D-18) |
| RF-10 | Should. Una denegación general retira la herramienta de acción y una excepción posterior vuelve a ofrecerla al modelo. Conserva prioridad Should como extensión de la consulta de permiso. | CA-1: Dado un agente con una denegación de patrón general sobre una herramienta de acción, el sistema informa que queda retirada del conjunto ofrecido al modelo. CA-2: Agregada una excepción posterior sobre el mismo tipo, informa que vuelve a ofrecerse al modelo. CA-3: Ambos resultados coinciden con la lista de herramientas que el código de OpenCode 1.18.25 ofrece al modelo para ese agente tras aplicar sus permisos, obtenida sin ejecutar un modelo (Anexo III, D-16). | H-08 |
| RF-11 | Should. Constituye el punto de entrada de la exploración para quien se incorpora a un proyecto ajeno, pero ninguna consulta depende de él: los datos que resume ya se obtienen por RF-04 y RF-07 | CA-1: Resuelto un proyecto del entorno controlado, el sistema informa la cantidad de elementos y de hallazgos de cada tipo. Ambas cifras coinciden con las que arrojan el descubrimiento y la verificación sobre el mismo proyecto | I.6.2 (Tabla 7), función F5 |
| RF-12 | Should. El formato ruta:línea:columna abre la declaración desde el editor o la terminal, sin integración con un editor externo. Se prioriza como Should porque la consulta conserva archivo y línea sin él, y la columna queda ajena a la medición final y a la mitigación del riesgo principal. | CA-1: Sobre los escenarios del entorno controlado, cada localización de una declaración que informan la línea de comandos y la interfaz web local sigue el formato ruta:línea:columna, con ruta absoluta, y la línea y la columna corresponden a la declaración. CA-2: La misma declaración se informa con la misma localización por ambas interfaces | H-06; I.6.2 (Tabla 7), función F6, e I.6.4; extensión del 01/10/2026 |
| RF-13 | Could. Corresponde a la función F3 (I.6.2) y pertenece al alcance del sistema, pero queda fuera del período comprometido conforme al apartado III.3: ninguna de las cuatro consultas que originan el problema depende de ella | CA-1: Resuelto un proyecto del entorno controlado, el sistema informa para cada agente los elementos con los que se relaciona y el tipo de cada relación, y el conjunto coincide con las declaraciones verificadas del escenario | I.6.2 (Tabla 7), función F3; L-12 |
| RF-14 | Could. Corresponde a la función F6 (I.6.2). Reúne en una sola consulta lo que las demás informan por separado, y su salida redirigida a un archivo constituye la exportación; ninguna evidencia del relevamiento la exige de manera directa | CA-1: Resuelto un proyecto del entorno controlado, la consulta del estado completo por línea de comandos informa sus elementos, los valores efectivos con su procedencia y los hallazgos, y valida contra el esquema publicado. CA-2: Su contenido coincide con el que informan las consultas de valores y de hallazgos sobre el mismo proyecto | I.6.2 (Tabla 7), función F6; L-06; extensión del 01/10/2026 |
| RF-15 | Won't. Corresponde a dos de los tres modos de evaluación de la función F4 (I.6.2). La matriz general por sujeto, incorporada en `v1.0.0`, cubre la presentación del CA-2 sin prueba de aceptación propia (III.5). La consulta inversa (CA-1) y la matriz de decisiones para una acción concreta siguen diferidas tras la medición final: exigen resolver la cadena de reglas de todos los agentes y ninguna consulta relevada las requiere (XI.4) | CA-1: Dado un proyecto con tres agentes cuyas reglas permiten, preguntan y deniegan `git push`, respectivamente, la consulta inversa de esa acción lista exactamente el agente cuya decisión es «permitida». CA-2: Dado un proyecto con tres agentes, sus reglas generales de `read`, `edit` y `bash` producen, respectivamente por agente, «permitida», «sujeta a confirmación» y «denegada». Al consultar la matriz, se presenta una fila por agente y una columna por tipo de permiso. Cada celda informa la decisión correspondiente y coincide con el resultado de referencia del escenario. | I.6.2 (Tabla 7), función F4. Precisiones R-01 y R-11 |
| RF-16 | Must. Toda consulta parte de un agente determinado, y los agentes que la herramienta incorpora sin declaración son los que el usuario puede desconocer, conforme al apartado I.6.1. Sin listado, el agente externo debe conocer de antemano el nombre que consulta | CA-1: Dado un escenario con agentes declarados y agentes que la herramienta incorpora sin declaración, el sistema lista todos e identifica cada uno como declarado o nativo. CA-2: El conjunto coincide con los agentes que reconoce OpenCode 1.18.25 según el comando nativo `opencode agent list` de la versión 1.18.25. CA-3: La línea de comandos y la interfaz web local informan el mismo conjunto | H-18; I.6.1; L-06; extensiones del 01 y el 15/10/2026 |
| RF-17 | Must. El usuario necesita identificar el estado de las entradas sobre el que obtiene una respuesta y recuperarla con ese contexto (AC-02). Sin esa conservación, la respuesta pierde la evidencia del estado analizado. | CA-1: Resuelto un proyecto del entorno controlado desde la interfaz web, la resolución queda guardada en el almacén propio con su fecha. Su recuperación devuelve los mismos valores, procedencias y declaraciones desplazadas que la consulta que la produjo; la línea de comandos resuelve en memoria, sin guardar la resolución. CA-2: Cada resolución declara el resumen del conjunto de entradas leídas; modificado el contenido de una entrada, una nueva resolución del mismo proyecto declara un resumen distinto. CA-3: El almacén conserva las últimas 20 resoluciones de cada proyecto | AC-02; alta en la extensión del 01/10/2026. Precisión R-03. CA-1, que resuelve en memoria por línea de comandos, espera revalidación (R-25) |
| RNF-01 | Must. Sostiene el carácter auditable de la herramienta y la exclusión de la edición | CA-1: Calculado el resumen SHA-256 de todos los archivos alcanzados por el análisis, ejecutado un análisis completo y recalculados los resúmenes, los valores resultan idénticos en el 100 % de los archivos. CA-2: En el mismo análisis, las marcas de tiempo de modificación resultan idénticas. CA-3: El inventario de archivos de los directorios de configuración alcanzados, tomado antes y después del análisis, es idéntico: se registran cero altas y cero bajas de archivos fuera del almacén de RIGE | L-01. Precisión R-02 |
| RNF-02 | Must. Mitiga el riesgo principal del proyecto: informar con precisión aparente un resultado erróneo agrava el problema. | CA-1: Sobre el conjunto de escenarios del entorno controlado, el valor efectivo por agente coincide con el comando nativo de resolución por agente en el 100 % de los casos. Los valores incorporados por sustitución se verifican por igualdad interna o por resumen, sin emitir su contenido. Su representación pública informa el origen y la condición de definido conforme a RNF-04. CA-2: Sobre el mismo conjunto, la decisión de permiso coincide con la de OpenCode 1.18.25 en el 100 % de los casos, con identificación correcta de la regla determinante. La normalización de rutas se contrasta con el binario ejecutado sobre cada escenario de RF-02, CA-9, o con su referencia regenerada al cierre de la iteración (Anexo III, D-03). | H-01, H-05, H-09, H-10, H-24 y HA-3. Precisión R-11 |
| RNF-03 | Must. La fidelidad de la resolución exige aislar las reglas de OpenCode del núcleo que las aplica. Sin esa separación, los cambios del adaptador alcanzan la lógica común y dificultan su verificación independiente. | CA-1: El análisis estático de dependencias registra cero importaciones del núcleo hacia el adaptador. CA-2: La búsqueda en el código del núcleo registra cero apariciones de identificaciones de la herramienta. CA-3: Un adaptador de una herramienta ficticia, escrito únicamente contra el contrato del núcleo, se resuelve con cero modificaciones del núcleo | HA-6 |
| RNF-04 | Must. El compromiso cubre el contenido que una sustitución incorpora desde una variable de entorno o desde un archivo, que pueden contener credenciales. Un valor escrito en forma literal en una declaración, aunque sea una credencial, se informa y se conserva como cualquier otro valor declarado. El manual de despliegue advierte este alcance. | CA-1: Definida una variable con un valor conocido y referenciada por una sustitución en una declaración, la búsqueda textual registra cero apariciones de ese valor en las salidas del sistema (interfaz, línea de comandos, diagnóstico y almacén propio). CA-2: La misma condición se cumple para el contenido de un archivo incorporado por sustitución y para una sustitución contenida en una variable de entorno que constituye una entrada de configuración. CA-3: Para el 100 % de las sustituciones, la representación pública del valor sustituido informa exclusivamente su origen y su condición de definido o no definido. La coincidencia con OpenCode se verifica por igualdad interna o por resumen, con el contenido excluido de las salidas de la verificación. | L-03; alta en la extensión del 01/10/2026. Precisión R-11. La referente corrige el motivo de la prioridad (R-18): pide un aviso ante un valor literal que parece una credencial, con el valor visible. `2.0.0` lo agrega en la web sin cambiar el compromiso (Anexo III, D-21; XI.4) |
| RNF-05 | Must. Sostiene el carácter local y auditable de la herramienta, y es la restricción que impide resolver la explicación mediante un modelo de lenguaje remoto | CA-1: Ejecutado un análisis completo con el monitor de red activo, se registran cero conexiones salientes. CA-2: Con la interfaz de red deshabilitada, el análisis se completa con el mismo resultado | I.6.4; L-04 |
| RNF-06 | Should. El descubrimiento debe resolver las rutas de cada plataforma. La referente declara que el equipo programa en Windows, mientras que las mediciones se realizan en Ubuntu. Se prioriza como Should porque la consulta se verifica en el entorno de referencia aunque quede pendiente la comprobación cruzada y la instalación con cuenta común. Su postergación limita las plataformas acreditadas. | CA-1: Sobre el mismo escenario ejecutado en Ubuntu 26.04 y en Windows 11, las entradas descubiertas y los valores efectivos coinciden en el 100 %. Las rutas se comparan en forma relativa a la raíz del escenario, con «/» como separador, y las decisiones de permiso quedan fuera de esta comparación. CA-2: En los escenarios que ejercitan rutas, se verifica coincidencia en el 100 % de los valores con los de OpenCode 1.18.25 ejecutado en Windows 11. CA-3: La instalación según el README.md se completa con una cuenta sin privilegios administrativos en las dos plataformas | H-04 y H-19, pendiente de reproducción en Ubuntu; L-11. La acreditación por ejecución consta en VI.5 |
| RNF-07 | Should. El agente externo invoca RIGE de manera repetida. Se prioriza como Should porque una consulta correcta conserva su utilidad aun si tarda más del umbral; la fidelidad y la seguridad tienen precedencia. Los 2 s son un valor aceptado por la referente y contrastado después con el comando nativo, con margen como decisión (Anexo III, D-20). Las mediciones del comando nativo y de RIGE y sus resultados constan en VI.5 y en el Anexo I, A.I.10. | CA-1: Las consultas de valores de un agente y de decisión de permiso finalizan en menos de 2 s, arranque incluido, en el peor de diez corridas por línea de comandos. Se miden en el contenedor Ubuntu 26.04 de referencia (Anexo III, D-32), sin red, sobre un proyecto sintético del doble del tamaño de openchamber (`fc012ae`: 6 agentes, 9 comandos y 7 servidores LSP; Anexo III, D-20). Cada corrida termina con código 0 y salida válida, sin escribir en el almacén. Las consultas `hallazgos` y la opción `--explicar` quedan fuera de la medición. | HA-5; acta del 26/09/2026, sección 3.2; medición del comando nativo del 15/10/2026; segunda extensión del 15/10/2026. Precisiones R-04 y R-11; umbral de 2 s conservado en C5 (R-15). CA-1, que resuelve en memoria, espera revalidación (R-25) |
| RNF-08 | Should. Constituye la contrapartida de exponer una interfaz destinada a otro software. | CA-1: Publicada una nueva versión del esquema sin cambio de versión mayor, el 100 % de las salidas de referencia de la versión anterior continúa validando contra ella. CA-2: Ante un cambio incompatible, la versión mayor declarada en la salida presenta un incremento de al menos una unidad | HA-5; L-06 y AC-01. Motivo de la prioridad precisado (R-13) |
| RNF-09 | Must. La escucha en la dirección local no impide que una página abierta en el navegador dirija solicitudes al puerto y lea sus respuestas, que contienen rutas, permisos y nombres de variables. Sin este control se burla la frontera declarada en el apartado I.6.4 | CA-1: Una solicitud con cabecera Host distinta de `127.0.0.1:<puerto>` o `localhost:<puerto>` se rechaza con cero datos devueltos. CA-2: Una solicitud con método distinto de GET se rechaza con estado 405, salvo `POST /api/v1/resoluciones` sujeto a validación de `Origin` (si está presente) y `Content-Type: application/json`. CA-3: El conteo de cabeceras que habilitan el acceso desde otro origen es cero en todas las respuestas | Pendiente: la excepción de `POST /api/v1/resoluciones` en CA-2 espera revalidación (R-24). I.6.4; L-04; extensión del 01/10/2026 |
| RNF-10 | Must. RIGE incorpora las funciones de evaluación de permisos de la herramienta bajo su licencia MIT (Anexo III, D-33), que exige conservar el aviso de copyright y la licencia en toda copia | CA-1: El 100 % de los archivos incorporados conserva su aviso de copyright. CA-2: El conteo en la distribución registra los dos archivos exigidos: la licencia y el archivo de avisos. CA-3: El 100 % de los resúmenes de los archivos incorporados coincide con los registrados en su procedencia | Punto 3.7 de la constancia del 15/10/2026, sobre la extensión del 01/10/2026 |

*Tabla A.III.8. Prioridad, criterios de aceptación y trazabilidad de los requisitos. Fuente: elaboración propia sobre el Libro de trabajo y el registro de validación.*

Nota de RNF-07: El criterio de selección de openchamber (openchamber, 2026) y las condiciones del contenedor de medición constan en el Anexo III, A.III.1 (D-20 y D-32).

Nota de RNF-08: El requisito se clasifica en mantenibilidad porque expresa una política de evolución que admite cambios en el esquema de salida sin romper a su consumidor. La norma ISO/IEC 25010 ubica la compatibilidad como una característica propia del modelo de calidad de producto (International Organization for Standardization e International Electrotechnical Commission, 2023), pero esa categoría queda fuera de la lista de la cátedra.

## A.III.6 · Matriz de trazabilidad

La verificación se practica en doble vía. Hacia atrás, cada requisito remite a un resultado del relevamiento, a un resultado del análisis o a un acuerdo del acta. Hacia adelante, cada resultado remite a un requisito o a la justificación expresa de su falta de derivación. La matriz incorpora las funciones declaradas en I.6.2 (Tabla 7) y los acuerdos del acta de validación del 26/09/2026 y sus extensiones. Los resultados del análisis remiten a los datos de II.3 y a las conclusiones de II.6.1; H-24 incorpora la verificación de rutas. En la Tabla A.III.9, doce requisitos se trazan a resultados del relevamiento técnico (H-01 a H-24) y nueve a resultados del análisis (HA-1 a HA-7). Dieciséis remiten a acuerdos del acta de validación y sus extensiones, y cinco a las funciones F3 a F6 de I.6.2. Varios concurren a más de un origen. Las decisiones del Anexo III documentan el método y el diseño, sin constituir trazas de origen. Cada resultado y acuerdo figura con un rótulo; su texto completo consta en el Anexo I, Tabla A.I.1, y en el Anexo II, Tabla A.II.1.

| **Cód.** | **Resultado, hallazgo o acuerdo** | **Fuente** | **Requisitos derivados** | **Si no deriva: justificación** |
|---|---|---|---|---|
| H-01 | Hasta doce entradas, algunas sin archivo | Anexo I, A.I.1, resultado 1 | RF-01, RF-04, RNF-02 | — |
| H-02 | Documentación incompleta frente al código | Anexo I, A.I.1, resultado 2 | RF-01 | — |
| H-03 | Fusión profunda | Anexo I, A.I.1, resultado 3 | RF-07 | — |
| H-04 | Precedencia inversa entre directorios | Anexo I, A.I.1, resultado 4 | RF-04, RNF-06 | — |
| H-05 | Última coincidencia, sin especificidad | Anexo I, A.I.1, resultado 5 | RF-02, RF-07, RNF-02 | — |
| H-06 | Posición de la primera declaración y valor de la última | Anexo I, A.I.1, resultado 6 | RF-01, RF-12 | — |
| H-07 | Reglas declaradas después de las nativas | Anexo I, A.I.1, resultado 7 | RF-02, RF-06, RF-09 | — |
| H-08 | Denegación general que oculta la herramienta | Anexo I, A.I.1, resultado 8 | RF-10 | — |
| H-09 | Introspección sin regla determinante ni procedencia | Anexo I, A.I.1, resultado 9 | RF-02, RF-06, RNF-02 | — |
| H-10 | Dos pilas de permisos | Anexo I, A.I.1, resultado 10 | RNF-02 | — |
| H-11 | Aprobaciones persistidas | Anexo I, A.I.1, resultado 11 | RF-02 | — |
| H-12 | Reglas propias del subagente | Anexo I, A.I.1, resultado 12 | RF-02 | — |
| H-13 | Sustitución sin valor | Anexo I, A.I.1, resultado 13 | RF-07 | — |
| H-14 | Variable de configuración inválida descartada sin error | Anexo I, A.I.1, resultado 14 | RF-07 | — |
| H-15 | Comando de terminal evaluado por subcomando | Anexo I, A.I.1, resultado 15 | RF-08 | — |
| H-16 | Instrucciones de subdirectorios incorporadas en sesión | Anexo I, A.I.1, resultado 16 | — | Fuera del alcance (III.4): se incorporan durante la sesión según los archivos que lee el agente |
| H-17 | Herramientas según el modo de ejecución | Anexo I, A.I.1, resultado 17 | — | Fuera del alcance: depende de cómo se ejecuta la herramienta |
| H-18 | Agentes internos sin declaración | Anexo I, A.I.1, resultado 18 | RF-16 | Deriva con condición (Anexo III, D-13): los agentes nativos de RF-16 se apoyan en la verificación del 30/10/2026 con el binario 1.18.25 (Anexo I, A.I.10) |
| H-19 | Frontera de directorio en Ubuntu, pendiente | Anexo I, A.I.1, resultado 19 | RNF-06 | — |
| H-20 | Plugins que modifican la configuración, pendiente | Anexo I, A.I.1, resultado 20 | — | Pendiente y fuera del alcance: su determinación exige ejecutar código de terceros, contrario al modo de operación de solo lectura |
| H-21 | Configuración administrada y remota | Anexo I, A.I.1, resultado 21 | RF-04 | El directorio administrado se observa en `v1.0.0` (RF-04, CA-1; R-20). Quedan fuera las vías remotas, las preferencias gestionadas de macOS y los archivos que exigen privilegios de lectura elevados (I.6.5) |
| H-22 | Tres archivos de configuración global | Anexo I, A.I.1, resultado 22 | RF-04 | — |
| H-23 | Escritura en los directorios de configuración al arrancar | Anexo I, A.I.1, resultado 23 | — | RIGE prescinde de ejecutar la herramienta; condiciona la generación del oráculo |
| H-24 | Ruta relativa al árbol de trabajo | Verificación nativa de ruta (Anexo I, A.I.10); relevamiento técnico de la ruta relativa (Anexo I, A.I.1) | RF-02 (CA-9), RF-07 (CA-1 y CA-5), RNF-02 | — |
| HA-1 | Ningún agente prueba el efecto: los éxitos declarados falsos ocurren sin prueba de comportamiento | II.6.1, resultado 1 | RF-02 (CA-9), RF-07 (CA-1 y CA-5) | — |
| HA-2 | La falla observada acota la meta a un mecanismo | II.6.1, resultado 2 | RF-01 | Se conserva la consulta del valor efectivo y su procedencia como capacidad del producto; la meta de mejora se fija sobre el mecanismo observado |
| HA-3 | La introspección evalúa el permiso solo ejecutando la acción, sin regla determinante ni procedencia | II.6.1, resultado 3 | RF-02, RNF-02 | — |
| HA-4 | Las incidencias acreditan mecanismos de precedencia y de permiso, sin casos de ruta absoluta | II.6.1, resultado 4 | — | Aportan antecedentes del problema; su función es fundamentar el banco y su admisión, sin especificar una capacidad adicional |
| HA-5 | El equipo declara la necesidad y aporta un artefacto de configuración | II.6.1, resultado 5 | RF-01, RF-03, RNF-07, RNF-08 | — |
| HA-6 | Otra herramienta recibe una solicitud de procedencia | II.6.1, resultado 6 | RNF-03 | — |
| HA-7 | La combinación de decisión y procedencia por declaración está vacante | II.6.1, resultado 7 | RF-02, RF-06 | — |
| F3 | Relaciones del ecosistema: capacidad de la función F3, diferida, que ninguna consulta relevada exige de manera directa | Apartado I.6.2 (Tabla 7) | RF-13 | — |
| F4 | Explicación de permisos, matriz y consulta inversa: capacidad de la función F4 que ninguna consulta relevada exige de manera directa; la consulta inversa sigue diferida (III.4) | Apartado I.6.2 (Tabla 7) | RF-15 | — |
| F5 | Resumen del ecosistema: capacidad de la función F5 que ninguna consulta relevada exige de manera directa | Apartado I.6.2 (Tabla 7) | RF-11 | — |
| F6 | Localización y estado completo: capacidades de la función F6 que ninguna consulta relevada exige de manera directa; el estado completo sigue diferido (III.4) | Apartados I.6.2 (Tabla 7) e I.6.4 | RF-12, RF-14 | — |
| AC-01 | Salida estructurada para el agente como sistema vecino | Acta del 26/09/2026, AC-01 | RF-03 (CA-5), RF-05, RF-08, RNF-08 | — |
| AC-02 | Estado de las entradas declarado en cada resultado | Acta del 26/09/2026, AC-02 | RF-17 | — (Anexo III, D-16) |
| L-01 | Solo lectura | Acta del 26/09/2026, L-01 | RNF-01 | — |
| L-02 | Comandos compuestos fuera del alcance | Acta del 26/09/2026, L-02 | RF-08 | — |
| L-03 | Credenciales fuera del alcance | Acta del 26/09/2026, L-03 | RNF-04 | — |
| L-04 | Uso individual y local | Acta del 26/09/2026, L-04 | RNF-05, RNF-09 | — |
| L-05 | Solo OpenCode 1.18.25 | Acta del 26/09/2026, L-05 | RF-05 | — |
| L-06 | Línea de comandos completa, con esquema versionado y explicación a pedido | Acta del 26/09/2026, L-06 | RF-02, RF-03, RF-07, RF-14, RF-16, RNF-08 | El listado de agentes (RF-16) se confirma en la segunda extensión del acta del 15/10/2026. El estado completo (RF-14) se valida en la extensión del 01/10/2026, con constancia firmada el 15/10/2026 |
| L-07 | Efecto de la configuración escrita: decisión resultante y declaraciones sin efecto | Acta del 26/09/2026, L-07; precisión del 24/10/2026 confirmada el 17/11/2026 (R-10) | RF-02 (CA-9), RF-07 | Quedan fuera conocer la intención del cambio, editarlo, aplicarlo o certificarlo. Se conserva la validación del texto del 26/09 y se registra la precisión confirmada el 17/11/2026 |
| L-08 | Vocabulario del proyecto | Acta del 26/09/2026, L-08 | — | Fija la terminología del informe y de la interfaz; su efecto consta en el glosario del dominio |
| L-09 | Comparación entre estados y validación del esquema | Acta del 26/09/2026, L-09 | — | Delimita el catálogo sin especificar una capacidad: su efecto consta en los límites del apartado III.4 |
| L-10 | Dos interfaces sobre el mismo núcleo | Acta del 26/09/2026, L-10 | RF-02, RF-03, RF-07 | — |
| L-11 | Ubuntu 26.04 y Windows 11, sin privilegios | Acta del 26/09/2026, L-11 | RNF-06 | — |
| L-12 | Relaciones entre elementos diferidas | Acta del 26/09/2026, L-12 | RF-13 | — |
| L-13 | Plantillas deterministas | Acta del 26/09/2026, L-13 | RF-02, RF-07 | — |
| Punto 3.7 de la constancia del 15/10/2026 | Conservación del aviso de copyright y de la licencia del código incorporado | Extensión del acta del 01/10/2026, punto 3.7 de la constancia del 15/10/2026 | RNF-10 | — |

*Tabla A.III.9. Matriz de trazabilidad en doble vía. Fuente: elaboración propia.*

## A.III.7 · Correspondencia entre funciones y requisitos

La Tabla A.III.10 muestra la correspondencia entre las funciones declaradas en el apartado I.6.2, sus capacidades y el alcance comprometido.

| **Función** | **Capacidad** | **Requisito** | **Estado en el alcance del proyecto** |
|---|---|---|---|
| F1 · Descubrimiento del ecosistema | Localización de las entradas de configuración aplicables, con su tipo, precedencia y legibilidad | RF-04 | Comprometida y verificada en `v1.0.0` |
| F1 · Descubrimiento del ecosistema | Rechazo de los resultados ante una versión instalada distinta de la 1.18.25 | RF-05 | Comprometida y verificada en `v1.0.0` |
| F2 · Resolución con procedencia | Valor efectivo de cada clave de un agente, con la declaración determinante y las desplazadas | RF-01 | Comprometida y verificada en `v1.0.0` |
| F2 · Resolución con procedencia | Identificación de los valores implícitos y de las reglas nativas | RF-06 | Comprometida y verificada en `v1.0.0` |
| F2 · Resolución con procedencia | Conservación y recuperación de la resolución con su fecha | RF-17 | Comprometida y verificada en `v1.0.0` |
| F3 · Relaciones del ecosistema | Vínculos entre los elementos del ecosistema | RF-13 (Could) | Diferida |
| F4 · Explicación de permisos | Decisión de permiso con la cadena de reglas, la regla determinante y su explicación, para comandos simples y acciones sobre archivos y directorios según CA-9 | RF-02 | Comprometida y verificada en `v1.0.0` |
| F4 · Explicación de permisos | Advertencia ante un comando de terminal compuesto | RF-08 | Comprometida y verificada en `v1.0.0` |
| F4 · Explicación de permisos | Oferta de la herramienta de acción al modelo junto con la decisión | RF-10 (Should) | Incorporada en `v1.0.0` |
| F4 · Explicación de permisos | Matriz de agentes por tipo de permiso y consulta inversa | RF-15 (Won't) | Matriz general por sujeto incorporada en `v1.0.0`; consulta inversa y matriz para una acción concreta diferidas (III.3; III.5) |
| F5 · Verificación y resumen | Verificación de los seis tipos de hallazgo | RF-07 | Comprometida y verificada en `v1.0.0` |
| F5 · Verificación y resumen | Advertencia ante la desactivación de una regla nativa de protección | RF-09 | Comprometida y verificada en `v1.0.0` |
| F5 · Verificación y resumen | Resumen del ecosistema | RF-11 (Should) | Incorporada en `v1.0.0` |
| F6 · Exploración y exportación | Listado de los agentes del proyecto | RF-16 | Comprometida y verificada en `v1.0.0` |
| F6 · Exploración y exportación | Localización en formato ruta:línea:columna | RF-12 (Should) | Incorporada en `v1.0.0` |
| F6 · Exploración y exportación | Estado resuelto completo por línea de comandos | RF-14 (Could) | Diferida |

*Tabla A.III.10. Correspondencia entre las funciones declaradas en el apartado I.6.2, sus capacidades y el alcance comprometido. Fuente: elaboración propia sobre III.3, III.5 y VI.5.*

*Nota.* RF-03 instrumenta las consultas de F2, F4 y F5 por línea de comandos. Las demás ampliaciones de III.3 reutilizan RF-01, RF-02 y RF-17, sin requisito propio (III.5).

## A.III.8 · Evidencia de integración continua

La Tabla A.III.11 registra las corridas del canal de construcción del repositorio, con su resultado y fecha.

| **Corrida** | **Fecha** | **Rama y revisión** | **Resultado** |
|---|---|---|---|
| 36648004501 a 37041182988 (19 corridas) | 29/09 a 02/10/2026 | `main` (`3733217`, `2209ed1`, `4fe44b1` fallidas) e `inc0-esqueleto` a `main` hasta `6b871bd` (16 exitosas del desarrollo de `v1`) | 3 fallidas iniciales, 16 exitosas |
| 38822464930 | 15/10/2026 23:16 UTC | `v1` · `a57c26b` | Exitosa |
| Sin identificador registrado | 30/10/2026 | `v2` · `be010cf`, tras corregir en `8862069` y `5007e4c` los dos fallos de Windows (VI.3) | Exitosa |
| 41720793417 | 03/11/2026 | Iteración 3 · `893a309`, posterior a v3 | Exitosa |
| 41743284212 | 03/11/2026 | `main` · `0df6cb7` | Exitosa |
| 41743288096 | 03/11/2026 | Etiqueta `congelada` · `0df6cb7`, retirada el 13/11/2026 (VI.1) | Exitosa |
| 43504990440 | 13/11/2026 | `v1.0.0` · `606fb04` | Exitosa |
| 43952943950 | 16/11/2026 20:44 UTC | `v1.0.0-docs` · `4b014df` | Exitosa |
| 43952943935 | 16/11/2026 20:44 UTC | `main` · `82c4cc0` | Exitosa |
| 43955620014 | 16/11/2026 21:00 UTC | `v1.0.0+docs.1` · `4b014df` | Exitosa |

*Tabla A.III.11. Registro de las corridas del canal de construcción del repositorio (primeras 19 corridas agrupadas; detalle completo en el historial de GitHub Actions). Fuente: elaboración propia.*

La corrida sobre la etiqueta `v2.0.0` consta en XIII.1. Las ampliaciones del canal posteriores a `v1.0.0+docs.1` (prueba diferencial viva y pruebas de extremo a extremo en Ubuntu) se describen en VI.4 y IX.3.2.

## A.III.9 · Constancia de la búsqueda marcaria

La Tabla A.III.12 reproduce las once consultas del 16/11/2026 descritas en VIII.3, con todas las resoluciones y sin filtros de titular ni de fechas.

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

*Tabla A.III.12. Consultas por denominación, clase y vigencia. Fuente: consulta al buscador público avanzado del INPI del 16/11/2026, entre las 15:19 y las 15:35 y entre las 18:27 y las 18:29, hora de la Argentina.*

La Tabla A.III.13 reúne, para los seis antecedentes vigentes o en trámite, los productos y servicios que cada acta protege bajo la modalidad «solamente».

| **Acta** | **Denominación** | **Productos o servicios protegidos (extracto)** | **Fecha de ingreso** |
|---|---|---|---|
| 4820163 | RIGE EDITORIAL | Clase 16: cuadernos, libros, manuales y material educativo impreso | 02/11/2026 |
| 4820164 | RIGE EDITORIAL | Clase 41: edición y publicación de libros, libros electrónicos, textos y manuales pedagógicos y de formación | 02/11/2026 |
| 4339206 | RIGEL | Clase 9: dispositivos de test y control de calidad; «software» sin especificar; software de apoyo a la producción, de control de contenidos y procesos, industrial y para automatización industrial y robótica de procesos | 07/03/2024 |
| 4151026 | RIGECIN LABORATORIOS | Clase 42: servicios de laboratorio | 26/07/2022 |
| 4186943 | HIRIGE | Clase 9: aparatos de control, supervisión, pesaje, ópticos y otros aparatos | 08/11/2022 |
| 4494430 | HERIGEM INTELLIGENCE+CLOUD | Clase 42: alquiler de servidores, almacenamiento de datos y acceso a software en línea no descargable, entre otros | 16/04/2025 |

*Tabla A.III.13. Detalle de los seis antecedentes vigentes o en trámite. Fuente: fichas públicas de las actas del INPI, consultadas el 16/11/2026 a las 15:51, hora de la Argentina.*

Los demás resultados, como RIGEL en las clases 25 y 35, RIGESA y los que contienen «origen» o «refrigeración», carecen del elemento dominante o pertenecen a clases ajenas al software, y quedan fuera de la valoración de VIII.3.

La consulta pública RDAP de NIC Argentina se realiza el 16/11/2026 a las 15:35 para `rige.com.ar` y `rige.ar` (NIC Argentina, s. f.). Ambos responden con código 404, sin registro. Como control, `google.com.ar` y `mercadolibre.com.ar` responden con código 200.

Las Figuras A.III.1 a A.III.5 reproducen las consultas 2, 10 y 11 al INPI, la ficha del acta 4339206 de RIGEL y la búsqueda de `rige.com.ar` en NIC Argentina. La disponibilidad de `rige.ar` consta por la consulta RDAP y la de `rige.com.ar`, además, por la captura del buscador.

![](../figuras/anexo-III/inpi-rige_20261116-todas.png)

*Figura A.III.1. Búsqueda de «RIGE» en todas las clases, sin filtro de vigencia (74 resultados). Fuente: captura del buscador de marcas del INPI, 16/11/2026, 18:28.*

![](../figuras/anexo-III/inpi-rige_20261116-clase9.png)

*Figura A.III.2. Búsqueda de «RIGE» en la clase 9, sin filtro de vigencia (3 resultados). Fuente: captura del buscador de marcas del INPI, 16/11/2026, 18:27.*

![](../figuras/anexo-III/inpi-rige_20261116-clase42.png)

*Figura A.III.3. Búsqueda de «RIGE» en la clase 42, sin filtro de vigencia (2 resultados). Fuente: captura del buscador de marcas del INPI, 16/11/2026, 18:28.*

![](../figuras/anexo-III/inpi-rige_20261116-acta4339206.png)

*Figura A.III.4. Ficha del acta 4339206 de RIGEL, marca mixta de la clase 9. Fuente: captura de la ficha pública del INPI, 16/11/2026, 18:33.*

![](../figuras/anexo-III/nic-rige_20261116.png)

*Figura A.III.5. Disponibilidad de `rige.com.ar` para su registro. Fuente: captura del buscador de NIC Argentina, 16/11/2026, 18:34.*

## A.III.10 · Tablas complementarias remitidas desde el cuerpo

Este apartado reúne cinco tablas complementarias remitidas desde los Capítulos II, V, IX, X y XI. Abarcan la trazabilidad del Capítulo I, las horas por tarea, las decisiones sin matriz, los recursos tecnológicos con los componentes de desarrollo y las evoluciones postergadas.

### Trazabilidad del Capítulo I (desde II.6.4)

| **Afirmación del Capítulo I** | **Dato que la sostiene** | **Instrumento que lo produce** |
|---|---|---|
| El estado efectivo exige resolver todas las entradas (I.1.1) | Entradas, combinación y reglas nativas verificadas | Código y escenarios (Anexo I, A.I.1) |
| Documentación incompleta del mecanismo (I.1.1) | Discrepancias del resultado 2 | Contraste documental y código (Anexo I, A.I.1) |
| El estado efectivo incorpora elementos ajenos a los archivos del usuario (I.1.1) | Valores implícitos y reglas nativas | Código y escenarios (Anexo I, A.I.1) |
| La decisión efectiva difiere de la supuesta, con exposición o bloqueo (I.2.4; I.3.1) | Exposición y bloqueo, Tabla 10 | Medición (II.3.2) |
| La dificultad aparece en un equipo identificado (I.1.3 a) | Cambio sin efecto advertido tarde | Entrevista (II.3.3; Anexo I, A.I.3) |
| Un agente consulta la configuración y las acciones repetidas consumen tokens (I.6.2; I.3.3) | Consulta mediante agente con permisos elevados y consumo de tokens declarado (II.3.3) | Entrevista (Anexo I, A.I.3) |
| El diferencial combina decisión y procedencia (I.1.3 b) | Capacidades parciales de las soluciones | Contraste (Anexo I, A.I.2) |
| La dificultad trasciende OpenCode (I.1.3 b) | Solicitud individual, Tabla 9 | Winning (2026), incidencia n.º 26255 |
| Crece la actividad agéntica observada (I.1.1) | Serie de commits coautorados | Minería de repositorios (Galster, Mohsenimofidi, Böhme, et al., 2026) |
| El procedimiento delegado presenta éxito declarado falso con mecanismo silencioso (I.3.2) | E2 por ejecutor, Tabla 4 | Medición (II.2.1) |
| La introspección lista reglas sin comprobar efectos (I.1.3 a) | Salida de `opencode debug` | Relevamiento técnico (Anexo I, A.I.1) |
| La verificación declarativa omite comprobar el efecto (I.1.3 a; I.3.1) | Verificación previa al éxito declarado falso, Tabla 4 | Clasificación por traza (Anexo I, A.I.8) |
| El error queda oculto en el costo (I.3.1) | Medianas y límites de comparación | Análisis de costo (Anexo I, A.I.8) |
| El equipo delega cambios de configuración (I.1.3 a) | Respuesta 2.2 de la constancia v2 | Entrevista (II.3.3) |
| Charles configura la herramienta para el equipo (I.3.2) | Definición entregada y respuesta 2.9 | Artefacto y entrevista (II.3.3) |
| Tres reportes públicos describen el mecanismo de ruta absoluta (I.1.3 a) | Incidencias cerradas como `not_planned`, II.3.1 | Búsqueda complementaria (Anexo I, A.I.4) |
| La verificación declarativa omite defectos sembrados (I.1.3 a) | Tres de once defectos sin detectar, Tabla 4 | Tarea de detección (Anexo I, A.I.8) |
| La referente relata un bloqueo declarado terminado sin efecto (I.1.3 a) | Respuesta A1 del correo del 17/11/2026 | Correo de validación (II.3.3; Anexo II, A.II.1) |

*Tabla A.III.14. Trazabilidad del Capítulo I (remitida desde II.6.4). Fuente: elaboración propia.*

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

*Tabla A.III.15. Estimación de horas por tarea e iteración (remitida desde V.4). Fuente: elaboración propia.*

### Decisiones de diseño sin matriz ponderada (desde IX.1.3)

La incorporación del evaluador y el aviso de posibles credenciales constan en A.III.1, D-33 y D-21.

| **Decisión** | **Adoptada** | **Alternativa real** | **Por qué se descarta** |
|---|---|---|---|
| Resto de la resolución (descubrimiento, fusión, precedencia, sustituciones) | Reimplementada y verificada contra el oráculo | Copiar el cargador de configuración y la definición de agentes de OpenCode | El cargador escribe e instala al leer (contrario a RNF-01). La resolución depende del servicio de sesión y la definición de agentes involucra más de 30 módulos. La carpeta de terceros recibe solo funciones puras y agentes nativos; el resto se reimplementa frente al oráculo. |
| Contrato del adaptador | Secuencia de aplicaciones con estrategias que el núcleo ejecuta | Descriptor declarativo | Expresar condiciones, derivaciones y eliminaciones exige convertir el descriptor en un lenguaje propio limitado al adaptador. |
| Manejo de errores | Por categorías | Manejador global de excepciones | Confunde hallazgos con fallas y arriesga convertir una excepción en un valor plausible. |
| Configuración propia | `rige.env` leído en forma explícita | `.env` | Bun carga `.env` en el proceso, también en las pruebas, y RIGE lee las variables `OPENCODE_*` de su propio proceso como entradas. |
| Aviso de cambios en disco | Canal pasivo de eventos enviados por el servidor (SSE), que avisa el cambio sin volver a analizar | Volver a analizar y guardar en forma automática ante cada cambio | Una Resolución guardada es inmutable y la escritura en el almacén queda en manos del desarrollador; el análisis automático agrega altas que nadie pide (IX.3.3) |

*Tabla A.III.16. Decisiones de diseño sin matriz ponderada, con la alternativa descartada y su criterio (remitida desde IX.1.3). Fuente: elaboración propia sobre los registros de decisión.*

### Recursos tecnológicos y componentes de desarrollo (desde IX.4 y X.4)

La Tabla A.III.17 reúne los recursos tecnológicos del proyecto y los componentes de terceros de desarrollo y verificación, que quedan fuera de la distribución del producto. Cuando la alternativa descartada consta en una decisión de A.III.1, la fila remite a ella.

| **Componente** | **Elección, uso y motivo** | **Versión y licencia** | **Alternativa descartada** |
|---|---|---|---|
| Lenguaje y verificación de tipos | TypeScript: incorpora el evaluador, verifica tipos y analiza las guardas de arquitectura sin herramientas externas | 7.0.2; Apache-2.0 (Microsoft, s. f.-d) | D-34. TypeScript 5.8.2: se prioriza la línea 7 estable con la que OpenCode verifica tipos |
| Definiciones de tipos | `@types/bun` y `bun-types`, del entorno fijado; `@types/react` y `@types/react-dom`, de la interfaz web; `@types/node` y `undici-types`, transitivos, sin elección propia | 1.3.14; 19.3.3 y 19.3.0; 26.6.3 y 8.9.0; MIT | — |
| Ejecución | Bun, mismo motor que el oráculo | 1.3.14; código propio MIT, JavaScriptCore LGPL-2; prerrequisito separado (Oven, s. f.-a) | D-34 |
| Persistencia | SQLite embebido, esquema por guion | Integrado en Bun 1.3.14; dominio público (Hipp, s. f.) | D-35 |
| Permisos | Copia atribuida en `vendor/` (evaluador y reglas nativas); metadatos implícitos transcritos en `valores-implicitos.ts` | 1.18.25; MIT, «Copyright (c) 2025 opencode» | D-33 |
| Interfaz humana | Web local servida por el propio proceso en `127.0.0.1`, con API JSON e interfaz React compilada sin conexión | React y react-dom 19.3.1, MIT (Meta Platforms, s. f.); RIGE 2.0.0, MIT al publicar | D-29 y matriz W1 a W4 (IX.1.2) |
| Oráculo y medición | OpenCode, referencia ejecutable y medición con agentes; en la integración continua, el paquete publicado sobre Node.js instala la referencia nativa | OpenCode 1.18.25, MIT (OpenCode, 2026); Node.js 22, código propio MIT y licencias de bibliotecas externas (Node.js, s. f.-a) | Referencias escritas desde la documentación: describe un mecanismo incompleto, sin ejecución (I.1.1; Anexo I, A.I.1) |
| Entorno Linux | Ubuntu en contenedor, aislamiento reproducible y entorno común del oráculo; ripgrep evita su descarga por OpenCode | Ubuntu 26.04 fijada por resumen y ripgrep 15.1.0-1ubuntu1, licencias de la distribución; Docker Desktop 4.90.0, gratuito personal y educativo; WSL 2.7.10, componente de Windows (Docker, Inc., s. f.; Microsoft, s. f.-e) | D-32 |
| Repositorio e integración continua | GitHub y Actions, servicio exigido por la consigna sobre el repositorio existente; acciones oficiales checkout, setup-bun y setup-node para instalar las versiones fijadas | GitHub Free; `ubuntu-26.04` y `windows-latest`, que sigue la imagen vigente de GitHub (s. f.-c); acciones en sus mayores 5, 2 y 5, MIT (GitHub, s. f.-a, s. f.-e; Oven, s. f.-b) | D-35 |
| Pruebas de extremo a extremo | `playwright-core` conduce las pruebas en el navegador, sin descargar navegadores propios; Google Chrome es prerrequisito de `test:e2e` y la CI de Ubuntu lo instala si falta | `playwright-core` 1.65.2, Apache-2.0 (Microsoft, s. f.-c); Chrome, versión instalada en el equipo o en la imagen de la CI, licencia del producto | — |
| Gestión | Trello, tablero exigido por la consigna | Servicio web, plan gratuito (Atlassian, s. f.) | GitHub Projects: se conserva el tablero creado el 30/09/2026 y poblado con las tareas de las iteraciones |
| Revisión y contraste | Claude Code sobre Claude Pro, revisión cruzada | 2.1.286 (Anthropic, 2026); términos de uso no consignados en la bibliografía | Asistente único para escritura y revisión: pierde el contraste con otro modelo |
| Código y consultas | Codex, `gpt-6.1-sol`, sobre ChatGPT Plus, apoyo verificado | 0.159.3; Apache-2.0 (OpenAI, 2026) | D-36 |
| Auditoría cruzada | Antigravity con Gemini, revisión con otro modelo sin consumir la cuota de los demás asistentes | Plan gratuito, sin costo; términos de uso no consignados en la bibliografía | Revisión solo con los modelos de Claude y Codex: pierde un tercer contraste cuando se agota la cuota de los otros |
| Figuras | matplotlib, reproducción por guion | 3.11.2; licencia basada en PSF (Matplotlib Development Team, s. f.) | Planilla de cálculo o Mermaid: se priorizan los guiones de armado en Python sin navegador |

*Tabla A.III.17. Recursos tecnológicos y componentes de desarrollo y verificación (remitida desde IX.4 y X.4). Fuente: elaboración propia sobre el archivo de bloqueo, el registro de fuentes y las decisiones del Anexo III.*

### Evoluciones postergadas y condiciones de reapertura (desde XI.4)

| **Evolución** | **Motivo** | **Condición de reapertura** |
|---|---|---|
| RF-13, vínculos entre elementos | Excede el período y las consultas que originan el problema. Agrega relaciones al documento y exige formato 3 | Consulta de usuario o hallazgo nuevo que requiera vínculos. Resolver compatibilidad: repetir análisis pierde acceso a documentos anteriores; conservarlo exige mantener lectores de formatos 2 y 3 |
| RF-14, estado resuelto completo por línea de comandos | Fuera del alcance del período | Un agente necesita el estado completo y se mide el costo de las invocaciones actuales |
| RF-15, ampliaciones diferidas | Matriz general por sujeto incorporada en `v1.0.0` y confirmada en C9 el 17/11/2026 (A.II.1); siguen fuera la matriz por acción concreta y la consulta inversa | Consulta relevada que requiera identificar los agentes que pueden realizar una acción |
| macOS | Equipo de comprobación y uso real sin acreditar | Equipo con macOS y usuario disponibles para acreditar RNF-06 |
| H1, explicación generada | Descartada como ornamento; las plantillas cubren la causa (XI.3; Anexo III, D-17) | Sesión registrada que documente que las plantillas impiden corregir una regla; modelo local y resultado determinado por el núcleo |
| H2, clasificación asistida | Suscripción adicional de USD 20 mensuales sobre la meta de E-05 y clasificación manual suficiente en el período (XI.3) | Lectura y clasificación de notas trimestrales superan la capacidad manual en E-04 y patrocinio cubre el umbral ampliado en E-05 (XI.2; XI.3) |
| Caché por resumen de entradas | E-01 persevera sin caché (XI.1.2; XI.2) y deja intacta la primera lectura | Proyectos reales de S-03 y S-04 acercan las consultas a 2000 ms y domina la lectura o la resolución |
| Comandos compuestos | Reproducir el análisis sintáctico excede L-02; RF-08 advierte el límite | Medición que acredite que la advertencia impide resolver consultas frecuentes |
| Optimización de la resolución de reglas | Margen holgado sobre 32 archivos (87,41 ms en `v1.0.0` y 101,05 ms en `2.0.0`, frente a 2000 ms; VI.5); degradación medida solo en `hallazgos` con 10 000 reglas, dominada por la resolución (XI.1.2) | Proyectos reales de S-03 y S-04 superan 1000 reglas por agente o acercan el peor caso observado a 2000 ms (XI.1.2) |
| Integración con el agente | Postergada en XI.4; el contrato del agente sigue en la línea de comandos en JSON (Anexo III, D-25) | E-03 desfavorable por falta de incorporación al procedimiento y veredicto «Criterio cumplido» con el protocolo de I.3.4 |
| Consultas históricas por elemento | La comparación entre dos estados existe y queda confirmada por la referente el 17/11/2026 (III.5; Anexo II, A.II.1); recorrer la historia exige abrir cada documento | Demanda acreditada de consulta histórica por elemento; para acceso directo en SQL, tabla nueva y migración explícita del esquema |

*Tabla A.III.18. Evoluciones postergadas y condiciones de reapertura (remitida desde XI.4). Fuente: elaboración propia sobre los Instrumentos 36 y 37 y los límites de arquitectura y datos de IX.1 y IX.2.*
