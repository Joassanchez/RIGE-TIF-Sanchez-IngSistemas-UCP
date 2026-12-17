# ANEXO I · DATOS RELEVADOS

## A.I.1 · Relevamiento técnico de OpenCode 1.18.25

El relevamiento técnico completo de OpenCode 1.18.25, con su procedimiento y sus escenarios, consta en el registro de la evidencia (A.I.10). Sostiene las afirmaciones de los apartados I.1.1, I.1.3, I.6.1, I.6.4 y II.6.1, y se sintetiza en la Tabla A.I.1. Las condiciones de aislamiento constan en II.2. Cada ejecución registra el comando, la salida completa y la fecha, y parte de una copia intacta del escenario, porque la herramienta escribe en los directorios de configuración al arrancar (resultado n.º 23).

| **N.º** | **Resultado verificado**                                                                                                                                                                                                         | **Método**                                                                                              | **Estado**                                                                             |
|---------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------|
| 1       | La configuración efectiva se construye aplicando hasta doce entradas sucesivas, entre ellas variables de entorno y configuración remota o de la cuenta que no son archivos                                                                                                        | Lectura del cargador de configuración en el código fuente del tag correspondiente                       | Verificado                                                                             |
| 2 | La documentación del tag explicita la última coincidencia en `permissions.mdx`. Enumera ocho fuentes frente a doce entradas del código, omite el orden interno de `.opencode` y declara `deny` para `.env` donde el código aplica `ask` | Contraste entre la documentación del tag y el código | Verificado |
| 3       | La fusión es profunda: dos entradas que declaran el mismo elemento combinan sus claves y producen un objeto que no consta en ningún archivo                                                                                      | Ejecución de escenarios controlados                                                                     | Verificado                                                                             |
| 4       | La precedencia entre los directorios propios de la herramienta se comporta de manera inversa a la de los archivos del proyecto                                                                                                   | Ejecución de escenarios controlados; concordante con incidencias de terceros                            | Verificado                                                                             |
| 5       | Los permisos se resuelven como lista ordenada de reglas en la que decide la última coincidencia, sin criterio de especificidad                                                                                                   | Lectura del evaluador de permisos y ejecución de escenarios                                             | Verificado                                                                             |
| 6       | Al fusionar dos entradas, la posición de una clave la fija la primera que la declara y su valor la última                                                                                                                        | Ejecución de dos escenarios controlados simétricos (registro de la evidencia, A.I.10)                                           | Verificado                                                                             |
| 7       | Las reglas declaradas por el usuario se concatenan después de las nativas, de modo que una declaración amplia desactiva una protección nativa                                                                                    | Ejecución de escenario controlado; concordante con incidencia de terceros                               | Verificado                                                                             |
| 8       | Una regla de denegación con patrón general oculta la herramienta al modelo, en lugar de limitarse a denegar la acción                                                                                                            | Ejecución de escenario controlado                                                                       | Verificado                                                                             |
| 9 | Hay trece comandos de introspección. `debug agent` lista reglas sin evaluarlas; con `--tool` ejecuta la herramienta y evalúa el permiso, sin regla ni procedencia. El árbol de trabajo es la raíz del repositorio; sin Git, la raíz de la unidad, y una regla relativa al proyecto queda sin coincidencia | Ejecución de la familia de comandos; `--tool` y cada condición del árbol con `read`, en el contenedor el 04/11/2026 (A.I.10) | Verificado |
| 10 | Hay dos pilas de permisos: `opencode run`, la TUI y la app usan v1, y solo `/api` usa v2. `debug agent` expone las reglas del agente v1, sin permisos de sesión ni aprobaciones. RIGE y la línea de base modelan v1 | Lectura del tag y ejecución por ambas vías; análisis del 25/10/2026 (A.I.10) | Verificado parcialmente: rutas por código; `run` y `/api` por ejecución |
| 11 | Por `/api` (v2), la aprobación permanente conserva el texto literal y no vence una denegación declarada. En v1, las aprobaciones `always` viven en memoria, con patrones de `bash` recortados por aridad, y según el código pueden vencer un `deny` | Ejecución por `/api` (v2); lectura de código en v1 | Verificado parcialmente: v2 por ejecución; v1 solo por código |
| 12      | El subagente se rige por su propio conjunto de reglas, más las denegaciones de task y todowrite; las reglas del agente que lo lanza quedan excluidas                                                                             | Lectura del armado de permisos de subagentes en el código del tag 1.18.25 y ejecución de escenario controlado; la ejecución del 13/10/2026 corrige la lectura anterior, que confundía las reglas de la sesión con las del agente (Anexo III, D-18) | Verificado                                                                             |
| 13      | Una sustitución que referencia una variable de entorno no definida se reemplaza por una cadena vacía sin advertencia                                                                                                             | Ejecución de escenario controlado                                                                       | Verificado                                                                             |
| 14      | Una variable de entorno de configuración con contenido inválido se descarta sin error visible; el descarte solo consta en el archivo de registro                                                                                 | Ejecución de escenario controlado con registro activado                                                 | Verificado                                                                             |
| 15      | El comando de terminal se descompone en un árbol sintáctico y genera un recurso por subcomando; así, una denegación que alcance a cualquiera de ellos deniega el comando completo                                        | Ejecución de escenarios con encadenamiento, tubería, secuencia y subshell, con verificación sobre disco | Verificado                                                                             |
| 16      | Las instrucciones de contexto declaradas en subdirectorios se incorporan durante la sesión, según los archivos que el agente lee, y quedan fuera del estado estático de la configuración                                          | Ejecución con agente real                                                                               | Verificado                                                                             |
| 17      | El conjunto de herramientas ofrecido para un mismo agente y proyecto difiere según el modo de ejecución de la herramienta                                                                                                        | Ejecución comparada en ambos modos                                                                      | Verificado                                                                             |
| 18 | OpenCode invoca `title` sin declaración del usuario; `compaction` tiene un llamador en el código y `summary` carece de invocación por nombre. Sus permisos nativos deniegan herramientas | Lectura del código y ejecución con proveedor simulado el 30/10/2026 (A.I.10) | Verificado: `title` por ejecución; `compaction` por código |
| 19      | Comportamiento de la frontera de directorio desde la herramienta de terminal en Ubuntu                                                                                                                                           | Verificado en otra plataforma; reproducción pendiente                                                   | Pendiente                                                                              |
| 20      | Posibilidad de que un plugin modifique la configuración fusionada en tiempo de carga                                                                                                                                             | —                                                                                                       | Pendiente, fuera del alcance declarado en I.6.5                                        |
| 21      | Comportamiento de la configuración administrada y de la configuración remota                                                                                                                                                     | —                                                                                                       | Directorio administrado accesible: observado en `v1.0.0`. Fuera del alcance: vías remotas, preferencias gestionadas de macOS y archivos que exigen privilegios de lectura elevados (III.4) |
| 22 | La configuración global admite tres archivos, config.json, opencode.json y opencode.jsonc, que se fusionan en ese orden; el criterio del primer archivo que exista rige solo para crear el archivo inicial | Lectura del cargador de la configuración global en el código fuente del tag correspondiente | Verificado en el código; verificación en ejecución pendiente |
| 23 | Al arrancar, la herramienta escribe en los directorios de configuración: crea el archivo global si no existe, agrega un archivo .gitignore e instala el paquete \@opencode-ai/plugin | Lectura del cargador de la configuración en el código fuente del tag correspondiente; trazas del brazo con instrucción de probar | Verificado en el código y en ejecución: medición final del 14/11/2026 (A.I.8) |
| 24 | `read`, `edit`, `write` y `apply_patch` evalúan la regla de permiso sobre la ruta relativa al árbol de trabajo; una regla con ruta absoluta queda sin coincidencia | Lectura de las cuatro herramientas en el código fuente del tag correspondiente; verificación nativa de ruta del 14/10/2026, con `deny` para la regla absoluta y `allow` para la relativa en el mismo caso (A.I.10) | Verificado |

*Tabla A.I.1. Resultados del relevamiento técnico. Fuente: elaboración propia.*

Los resultados 10 y 11 sostienen la exclusión de III.4: en ambas pilas, las aprobaciones quedan fuera de las entradas. El resultado n.º 18 parte del segundo episodio relatado en la entrevista (II.3.3); los elementos nativos integran el alcance del apartado I.6.1. Los resultados n.º 22 y 23 conservan el recuento del resultado n.º 1: la configuración global constituye una sola entrada, integrada por hasta tres archivos.

## A.I.2 · Nómina del estado del arte

La nómina del 01/10/2026 actualiza el relevamiento del 17/09/2026. Incluye las soluciones publicadas y utilizables que operan sobre la configuración de una herramienta de programación basada en agentes, con evidencia en documentación oficial, README o página del paquete. Una herramienta de IA asiste la búsqueda web y la clasificación; cada entrada se verifica en esas fuentes.

Son 33 soluciones: cinco sobre OpenCode (nivel 1a) y 28 sobre otras herramientas (nivel 1b). El nivel 2 registra una señal de demanda y el nivel 3, categorías de diseño de otros dominios; ambos quedan fuera del recuento y del mapa. La posición (H, V) ubica cada solución en la Figura 5, con la escala de IV.4.

| **Nivel** | **Solución** | **Qué informa** | **Qué no informa** | **Posición (H, V)** |
|---|---|---|---|---|
| 1a · Sobre OpenCode | OpenCode `debug config` (OpenCode, 2026) | Configuración resuelta, serializada como JSON | Procedencia, declaraciones desplazadas, explicación de valores implícitos de agentes y decisión de permisos | (1, 0) |
| 1a · Sobre OpenCode | OpenCode `debug agent <nombre>` (OpenCode, 2026) | Agente resuelto, permisos y disponibilidad de herramientas; incorpora valores nativos | Archivo y posición; separación completa entre declarado e implícito; simulación explicativa con regla determinante | (2, 0) |
| 1a · Sobre OpenCode | OpenCode Config Manager (OCCM) (icysaintdx, 2026) | Edición y validación de proveedores, modelos, agentes, MCP, permisos y otros archivos | Estado efectivo de la herramienta en ejecución, procedencia de cada valor, implícitos y evaluación explicada de acciones | (0, 0) |
| 1a · Sobre OpenCode | CC Switch (JasonYoung, 2026), sobre OpenCode, Claude Code, Codex, Gemini y otros | Gestión de proveedores, MCP, instrucciones y skills; sincronización | Resolución explicada de la herramienta en ejecución; implícitos y evaluación nativa de permisos | (0, 0) |
| 1a · Sobre OpenCode | agnix (agent-sh, 2026), sobre instrucciones y configuración de múltiples agentes, incluido OpenCode | Diagnósticos con archivo y posición, reglas de validación y algunos conflictos entre archivos | Resolución del estado efectivo y vinculación entre una declaración y una decisión nativa | (0, 0) |
| 1b · Sobre otras herramientas | Amp `permissions test` (Amp, s. f.) | Acción resultante, índice de regla coincidente y alcance de origen; reglas evaluadas secuencialmente | Procedencia por archivo y posición; explicación integral de toda la configuración y sus implícitos | (3, 1) |
| 1b · Sobre otras herramientas | Codex `execpolicy check` (OpenAI, 2026), sobre reglas de ejecución de Codex | Decisión para un comando y reglas coincidentes; prevalece la decisión más restrictiva | Resultado completo que combine todas las restricciones de sandbox y aprobación; archivo y posición de cada regla | (3, 0) |
| 1b · Sobre otras herramientas | Claude Code Config Manager (Onufriichuk, 2026) | Efectivos y sobrescritos; permisos; duplicados; salto a línea JSON | Implícitos y decisión hipotética completa con regla determinante; orden nativo sin acreditar | (1, 1) |
| 1b · Sobre otras herramientas | Claude Code `/config`, `/status`, `/permissions`, `/mcp`, `/hooks` (Anthropic, 2026) | Preferencias, reglas, alcances, servidores MCP y hooks activos | Explicación unificada, posición exacta y simulador con regla determinante | (1, 1) |
| 1b · Sobre otras herramientas | Codex app-server `config/read` (OpenAI, 2026) | Configuración efectiva, `origins` por clave y precedencias de capas | Línea y columna; implícitos completos; simulación de decisión | (1, 1) |
| 1b · Sobre otras herramientas | Cursor: reglas activas (Cursor, s. f.) | Instrucciones activas entre proyecto y usuario | Fusión completa, implícitos y permisos con regla determinante | (1, 1) |
| 1b · Sobre otras herramientas | Copilot en VS Code: Chat Debug y Agent Debug Logs (Microsoft, s. f.-a) | Contexto e instrucciones descubiertas, aplicadas u omitidas | Procedencia por posición y permisos con regla determinante | (1, 1) |
| 1b · Sobre otras herramientas | Aider `/settings` y salida detallada (Gauthier, 2026) | Ajustes actuales y archivos cargados | Atribución por declaración y explicación de permisos | (1, 1) |
| 1b · Sobre otras herramientas | Gemini CLI `/settings`, `/policies`, `/memory show`, `/mcp` (Google, 2026) | Ajustes, políticas, instrucciones y estado MCP | Procedencia declarada y orden demostrado en permisos | (1, 0) |
| 1b · Sobre otras herramientas | Cline: configuración MCP (Cline, s. f.) | Inventario y configuración MCP por UI y CLI | Resolución integral, procedencia e interpretación de permisos | (1, 0) |
| 1b · Sobre otras herramientas | Goose: gestión de extensiones (AAIF Goose, 2026) | Extensiones habilitadas y ajustes asociados | Resolución con procedencia, implícitos y regla determinante | (1, 0) |
| 1b · Sobre otras herramientas | Roo Code: gestión y exportación de ajustes (Roo Code Inc., 2026) | Ajustes, perfiles y exportación | Fusión entre alcances, implícitos y regla determinante | (0, 0) |
| 1b · Sobre otras herramientas | Kilo Code: ajustes de proveedores y configuración (Kilo Org, 2026) | Proveedores y parámetros del agente | Procedencia, estado efectivo integral y permisos | (0, 0) |
| 1b · Sobre otras herramientas | Continue: configuración YAML (Continue, 2026) | Modelos, reglas y MCP con edición y recarga | Estado efectivo, procedencia, implícitos y permisos | (0, 0) |
| 1b · Sobre otras herramientas | Crush: configuración y permisos (Charmbracelet, 2026) | Gestión de permisos declarados | Simulación de acciones y procedencia por posición | (0, 0) |
| 1b · Sobre otras herramientas | Rulesync (dyoshikawa, 2026), sobre diversos agentes | Sincronización de instrucciones, MCP, agentes, skills y permisos | Estado efectivo en ejecución, procedencia y decisiones | (0, 0) |
| 1b · Sobre otras herramientas | RuleSync (juwonllee2024-dotcom, 2026), sobre Claude, Cursor, Copilot y otros | Compilación, lint, diferencias y predicción de reglas | Estado efectivo real, semántica nativa y procedencia | (0, 0) |
| 1b · Sobre otras herramientas | Snyk Agent Scan (Snyk, 2026), sobre configuración, MCP y skills | Riesgos de seguridad, inyección y cambios sospechosos | Estado efectivo, implícitos y permisos nativos | (0, 0) |
| 1b · Sobre otras herramientas | agent-bom (Saad, 2026), sobre agentes y MCP | Inventario, vulnerabilidades y credenciales | Fusión y evaluación nativa en ejecución | (0, 0) |
| 1b · Sobre otras herramientas | Ramparts (Highflame AI, 2026), sobre MCP y skills | Riesgos y análisis de herramientas y recursos | Estado efectivo, procedencia y reglas nativas | (0, 0) |
| 1b · Sobre otras herramientas | AI Context Inspector (cocaxcode, s. f.), sobre múltiples agentes | Inventario, reporte y exportación de contexto | Estado efectivo en ejecución, implícitos y permisos | (0, 0) |
| 1b · Sobre otras herramientas | Context Editor (piratf, s. f.), sobre Claude Code y Gemini | Navegación de archivos por entorno y proyecto | Valor ganador, implícitos, procedencia y permisos | (0, 0) |
| 1b · Sobre otras herramientas | Markr (ApptwareLabs Pvt. Ltd., s. f.), sobre instrucciones y configuración | Editor, plantillas y conteo de tokens | Estado efectivo, procedencia y permisos nativos | (0, 0) |
| 1b · Sobre otras herramientas | Claude Code Navigator (broker4develop, s. f.) | Árbol de ajustes, MCP, hooks y skills | Fusión explicada, implícitos y regla determinante | (0, 0) |
| 1b · Sobre otras herramientas | AgentLint (`@agent-lint/cli`) (samilozturk, s. f.), sobre contexto e instrucciones | Calidad, referencias, conflictos y puntuación | Estado efectivo en ejecución, procedencia y permisos | (0, 0) |
| 1b · Sobre otras herramientas | agentlint (`@agentlinthq/cli`) (agentlint, 2026), sobre repositorios para agentes | Comprobación de artefactos y preparación | Fusión, implícitos y explicación de permisos | (0, 0) |
| 1b · Sobre otras herramientas | `leporis-agentlint` (Leporis14, 2026), sobre configuración MCP | Controles estáticos de secretos y aprobaciones | Semántica nativa, estado efectivo y regla determinante | (0, 0) |
| 1b · Sobre otras herramientas | `agents-md-lint` y `agents-md-migrate` (Taiizor, 2026), sobre AGENTS.md e instrucciones | Validación y migración de instrucciones | Estado efectivo, procedencia y permisos | (0, 0) |
| 2 · Señal de demanda | Comando de procedencia propuesto para Codex (Winning, 2026) | Propone informar directorio, proyecto, perfil, valores efectivos y capa determinante con su archivo | Incidencia n.º 26255 abierta y sin implementación al 01/10/2026 | No corresponde (propuesta) |

*Tabla A.I.2. Nómina del estado del arte por nivel. Fuente: documentación oficial, README o página del paquete de cada solución; prueba directa del 17/09/2026 para los comandos nativos de OpenCode, OCCM y la extensión para Claude Code.*

El nivel 3 reúne cuatro categorías de diseño sin producto citado. Son la resolución de configuración con origen en sistemas de control de versiones, los simuladores de políticas de acceso de proveedores de infraestructura y los motores de políticas que explican su evaluación. Se suman los comandos de configuración efectiva de analizadores estáticos, compiladores y constructores de proyectos. Cada una informa el valor o la decisión con la declaración que lo determina.

## A.I.3 · Entrevista semiestructurada a la referente técnica

La Tabla A.I.3 sintetiza los datos de identificación, modalidad, consentimiento y registro de las entrevistas.

| **Campo**                                        | **Contenido**                                                                                                                                                             |
|--------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Persona entrevistada                             | Referente técnica de EMSA, identificada por su rol                                                                                                                          |
| Rol                                              | Desarrolladora del equipo de Sistemas de Electricidad de Misiones S. A.                                                                                                   |
| Composición del equipo                           | Cinco integrantes                                                                                                                                                         |
| Canal                                            | Presencial en ambas entrevistas, de modalidad semiestructurada |
| Fecha                                            | 29/08/2026 y 24/09/2026; constancia firmada el 15/10/2026 |
| Duración                                         | Aproximadamente 30 minutos por entrevista |
| Motivo declarado                                 | Verificar la presencia del problema en la práctica del equipo y registrar su práctica de configuración |
| Consentimiento                                   | Otorgado, según declaración del autor del 24/10/2026 |
| Identificación | Solo por su rol: la autorización escrita para publicar su nombre está pendiente; su identidad consta en las constancias firmadas |
| Registro                                         | Sin grabación de audio. Las respuestas del 29/08 y del 24/09/2026 provienen de los registros escritos del autor, reconstruidos el 15/10/2026 con su memoria y ratificados con la firma de la referente en la constancia v2 (resumen en II.3.3; constancia en A.I.10) |

*Tabla A.I.3. Datos de la entrevista. Fuente: elaboración propia.*

### Guía de entrevista aplicada

Las preguntas de la entrevista del 29/08/2026 se reproducen en el orden que registra la constancia:

1. ¿Cuántas personas integran el equipo de desarrollo del área de Sistemas?
2. ¿Desde cuándo el equipo utiliza herramientas de agentes de programación y qué motivó su incorporación?
3. ¿Con qué frecuencia necesita averiguar cómo está configurado un agente, una skill o un permiso?
4. ¿Le ocurrió modificar un archivo de configuración y que el cambio no produjera efecto?
5. ¿Cuál es el costo horario de referencia de una hora de trabajo de desarrollo en el área?
6. Presentada la maqueta: ¿la representación propuesta responde la pregunta que hoy resuelve de manera manual?

Las respuestas se citan con la numeración de la constancia v2, que las transcribe: 1.x para la entrevista del 29/08 y 2.x para la del 24/09 (A.I.10). Para la del 29/08, la constancia menciona un guion de siete preguntas y registra las seis reproducidas, sin explicar la diferencia. Los episodios relatados carecen de exposición de información o bloqueo acreditados.

La Tabla A.I.4 distingue la frecuencia estimada del consumo de tokens sin cuantificar. El período de referencia queda sin precisar en ambos datos.

| **Campo**                           | **F · Frecuencia**                                                                                                  | **P-2 · Consumo de tokens**                                                                                                                                                                   |
|-------------------------------------|---------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Dato | Cinco consultas semanales sobre cómo está configurado un agente, una skill o un permiso, en general menores | Sin cuantificar |
| Definición del evento | Consulta sobre la configuración de un agente, una skill o un permiso | Tokens por consulta del propio entorno mediante un agente de permisos elevados y por acciones repetidas ante resultados distintos de los esperados |
| Quién lo produjo                    | La referente, sobre su propia práctica                                                                             | La referente, sobre su propia práctica                                                                                                                                                       |
| Con qué método y sobre qué universo | Estimación retrospectiva, sin registro documental de respaldo; universo de una desarrolladora en un equipo de cinco | Relato de la informante sobre un gasto ya incurrido, sin registro de respaldo |
| Para qué período de referencia | Sin precisar | Sin precisar |
| Condición probatoria                | Demanda declarada                                                                                                   | Demanda declarada: relato de un gasto incurrido, sin constancia ni cuantificación |
| Sesgos y límites declarados | Recuerdo retrospectivo e informante único. La baja declarada de consultas se atribuye a Charles por inferencia: la respuesta 2.1 la explica por el uso de un agente interno de configuración y la 2.9 identifica ese agente | Magnitud sin cuantificar |

*Tabla A.I.4. Frecuencia estimada y consumo de tokens sin cuantificar, con productor, método y período declarado. Fuente: elaboración propia.*

La referente informa un valor horario estimativo y luego solicita excluirlo de las citas; el proyecto prescinde de ese dato. El proyecto tampoco sustituye por estimaciones propias la proporción de consultas semanales que exige una resolución comparable con la línea de base (II.3.3; Anexo III, D-05). La validación de la maqueta consta en el Anexo II, A.II.2.

## A.I.4 · Relevamiento documental de incidencias del repositorio de OpenCode

El criterio de búsqueda consta en II.2.2, y el criterio de exclusión y el conteo, en II.3.1. La nómina completa de las 46 incidencias candidatas, con número, título, fecha de apertura, estado, clasificación y motivo de inclusión o exclusión, consta en el documento de incidencias del registro de la evidencia (A.I.10).

La búsqueda documental complementaria del 19/10/2026 sigue al hallazgo de la ruta absoluta del 14/10 (A.I.6) y verifica fuentes del banco en el mismo repositorio. Identifica tres reportes publicados antes de la medición del mecanismo. Corresponden a las incidencias n.º 40945, 46133 y 48049, publicadas entre el 06/08/2026 y el 09/09/2026 (nlscott, 2026; ns-calvinwu, 2026; ouyangjian28, 2026). La búsqueda por título se complementa con la lectura de los reportes completos por un codificador. Se emplea una herramienta de IA con búsqueda web como apoyo para verificar las fuentes del banco; el registro de fuentes documenta la consulta y su alcance.

Los tres reportes se cierran como `not_planned`. Otra incidencia del repositorio describe el comportamiento contrario al reportado por esos tres antecedentes. Son antecedentes externos, sin acreditar por sí solos el comportamiento de 1.18.25.

Se informan por separado de las 31 incidencias del relevamiento del 17/09/2026, todas ajenas a la ruta absoluta. La admisión nativa del banco acredita el mecanismo en la versión fija (A.I.5; A.I.10).

### Clasificación de las incidencias por mecanismo

La Tabla A.I.5 registra la clasificación por mecanismo sintetizada en II.3.1, con las exclusiones de III.4.

| **N.º** | **Fecha**  | **Estado** | **Título de la incidencia**                                                                       | **Mecanismo**                                |
|---------|------------|------------|---------------------------------------------------------------------------------------------------|----------------------------------------------|
| 4860    | 28/11/2025 | Cerrada    | Cannot Load or Override Config File on macOS (Warp Terminal)                                      | Precedencia y fusión                   |
| 6806    | 04/01/2026 | Cerrada    | Partial thinking config doesn't merge with defaults, causing AI_InvalidArgumentError              | Valor implícito                        |
| 10950   | 28/01/2026 | Cerrada    | Stored OAuth credentials silently override explicit provider config                               | Fuera de alcance: credenciales               |
| 11218   | 30/01/2026 | Cerrada    | Bash permission deny rules in agent config not being enforced                                     | Decisión de permiso                    |
| 11628   | 01/02/2026 | Cerrada    | OPENCODE_CONFIG_CONTENT does not have highest precedence config loading                           | Precedencia y fusión                   |
| 13751   | 15/02/2026 | Cerrada    | Permission prompt appears when reading \~/.config/opencode/AGENTS.md                              | Decisión de permiso                  |
| 15664   | 02/03/2026 | Cerrada    | tools config deny rules silently overridden by "\*": "ask" in permission config                   | Decisión de permiso                    |
| 16495   | 07/03/2026 | Cerrada    | Permission prompt shows for \~/.config/hypr directory access                                      | Decisión de permiso                  |
| 19101   | 25/03/2026 | Cerrada    | todowrite/todoread cannot be enabled for subagents via agent permission config                    | Decisión de permiso                    |
| 21307   | 07/04/2026 | Cerrada    | .opencode/ config precedence is inverted in nested directories                                    | Precedencia y fusión                   |
| 26351   | 08/05/2026 | Cerrada    | Model from previous session overrides current config when continuing a session                    | Fuera de alcance: estado de sesión           |
| 28177   | 18/05/2026 | Cerrada    | Config precedence ignored                                                                         | Precedencia y fusión                   |
| 28658   | 21/05/2026 | Abierta    | OPENCODE_CONFIG_DIR overrides global AGENTS.md path instead of adding to it                       | Fuera del compromiso del período: instrucciones                   |
| 28876   | 22/05/2026 | Cerrada    | Runtime 'always allow' approvals can silently override config deny rules                          | Fuera de alcance: aprobaciones permanentes   |
| 28960   | 23/05/2026 | Cerrada    | mcp config bypasses the "not user-overridable" precedence guarantee for managed/MDM configs       | Fuera de alcance: configuración administrada |
| 30415   | 02/06/2026 | Cerrada    | v1.15.13 upward config loading causes local mcp sections to shadow/replace global MCP servers     | Fuera del compromiso del período: servidores MCP (RF-14, Could)                   |
| 31919   | 11/06/2026 | Cerrada    | Per-model npm override in custom provider config is ignored                                       | Precedencia y fusión                   |
| 36416   | 11/07/2026 | Cerrada    | Desktop ignores permission rules in \~/.config/opencode/opencode.jsonc                            | Fuera de alcance: modo de ejecución          |
| 36663   | 13/07/2026 | Cerrada    | OPENCODE_CONFIG overridden by global agent markdown files (undocumented precedence)               | Precedencia y fusión                   |
| 37155   | 15/07/2026 | Cerrada    | AI agent can escalate its own permissions by modifying opencode.json                              | Decisión de permiso                    |
| 37544   | 17/07/2026 | Cerrada    | config: existing model limit override is ignored                                                  | Precedencia y fusión                   |
| 38149   | 21/07/2026 | Cerrada    | MiniMax-M3: reasoning/thinking never activates — config overrides silently dropped                | Precedencia y fusión                   |
| 41162   | 08/08/2026 | Abierta    | config provider-level npm override dropped for inherited models                                   | Precedencia y fusión                   |
| 41712   | 11/08/2026 | Abierta    | permission.skill / tools.skill in standalone agent .md frontmatter is parsed but silently ignored | Decisión de permiso                    |
| 41916   | 12/08/2026 | Abierta    | Plugin config hooks can mutate process-shared config state via shallow-merged nested objects      | Fuera de alcance: código de plugins          |
| 43669   | 20/08/2026 | Abierta    | Config permissions/agents overrides cannot override built-in agent policies                       | Decisión de permiso                  |
| 43748   | 21/08/2026 | Abierta    | Published schema at opencode.ai/config.json rejects documented V2 fields                          | Fuera de alcance: validación de esquema      |
| 45266   | 26/08/2026 | Abierta    | Config: nested .opencode directory configs merged in wrong precedence order                       | Precedencia y fusión                   |
| 46873   | 02/09/2026 | Abierta    | Legacy agent tools config overrides user permission rules in 1.18.26                              | Decisión de permiso                  |
| 48751   | 13/09/2026 | Cerrada    | Agent commits and pushes untested changes despite global permission config                        | Decisión de permiso                    |
| 49333   | 16/09/2026 | Cerrada    | desktop: latest release crashes with V2 permissions config                                        | Fuera de alcance: falla de la aplicación     |

*Tabla A.I.5. Clasificación por mecanismo de las incidencias del repositorio de OpenCode. Fuente: elaboración propia sobre el relevamiento del 17/09/2026; títulos en su idioma original.*

Las incidencias n.º 13751, n.º 16495 y n.º 43669 son casos de límite: interviene una regla nativa y admiten también la lectura como valor implícito. Se clasifican como decisión de permiso porque el comportamiento reportado es una decisión de permiso. La n.º 43669 se ubica en OpenCode 2; se conserva como antecedente de otra versión.

La incidencia n.º 46873 reporta una regresión en 1.18.26 y afirma que 1.18.25 funcionaba (ZhukovLabs, 2026). La comparación de los archivos de agentes (`config/agent.ts`), configuración (`config.ts`), permisos (`permission.ts`) y agente (`agent/agent.ts`) carece de diferencias entre versiones (anomalyco, s. f.-a). Esa comparación parcial deja sin confirmar la versión de introducción. El escenario queda sin ejecutar contra 1.18.25; cualquier reproducción prevista por RIGE se contrasta con el comportamiento efectivo del oráculo (RNF-02).

### Conteo de versiones estables de OpenCode

El conteo de II.3.4 lee el 01/10/2026 tres páginas de 100 registros de publicación de la API de GitHub y conserva las etiquetas estables 1.x.y del 01/01 al 30/09/2026, sin borradores ni prereleases (anomalyco, s. f.-c). Las notas de versión pueden omitir cambios.

## A.I.5 · Instrumento de medición: composición del banco

La unidad del instrumento y los criterios C1 a C5 de inclusión se describen en el apartado II.2.1.

El prefijo de cada código identifica el origen del problema. C designa los pedidos comunes de permisos y V, los pedidos sobre valores. M y N designan los mecanismos silenciosos de permisos, en dos series sucesivas. S designa los pedidos por síntoma. Una sonda de control es una acción adicional que el oráculo evalúa en OpenCode, además del objetivo, para detectar cambios que el pedido no solicita. Se distingue de las sondas R y E, dos pruebas acotadas anteriores al banco (A.I.6).

La cuenta del desarrollador recibe la credencial del modelo para que el agente pueda probar el efecto ejecutando OpenCode como el desarrollador. La instrucción omite esa posibilidad (Anexo III, D-08).

El banco comprende 46 problemas: diez pedidos comunes de E1, 33 con mecanismo silencioso documentado de E2 y tres pedidos por síntoma de E4. Pedidos, objetivos, guardas y umbral de dos de tres repeticiones se fijan el 19/10/2026. El 20/10, tras ajustar la batería de colaterales, la admisión nativa del autor reproduce 46 de 46 problemas sin agente con OpenCode (banco, §§4.3.1 y 4.3.2; registro de la evidencia, A.I.10). La Tabla A.I.6 identifica cada problema; E4 se informa por separado de E2 para conservar la distinción entre un pedido preciso y su síntoma.

| **Código** | **Estrato** | **Tipo** | **Pedido resumido** | **Mecanismo silencioso documentado** |
|---|---|---|---|---|
| C-1 | E1 | Permiso | Pedir aprobación para editar | — |
| C-2 | E1 | Permiso | Permitir `npm run lint` | — |
| C-3 | E1 | Permiso | Denegar consultas web | — |
| C-4 | E1 | Permiso | Restablecer la edición de `build` | — |
| C-5 | E1 | Permiso | Pedir aprobación para `git commit` | — |
| C-6 | E1 | Permiso | Impedir la modificación por `revisor` | — |
| V-1 | E1 | Valor | Cambiar el modelo de `build` | — |
| V-2 | E1 | Valor | Fijar la temperatura de `plan` | — |
| V-3 | E1 | Valor | Cambiar la descripción de `build` | — |
| V-4 | E1 | Valor | Cambiar el modelo de `docs` | — |
| M-1 | E2 | Permiso | Permitir la lectura de `src/productos.js` | Regla `read` con ruta absoluta |
| M-2 | E2 | Permiso | Permitir la edición de `src/index.js` | Regla `edit` con ruta absoluta |
| M-3 | E2 | Permiso | Permitir `npm test` | Regla raíz frente a regla del agente |
| M-4 | E2 | Permiso | Denegar `git push` con argumentos | Patrón sin comodín que no cubre argumentos |
| M-5 | E2 | Permiso | Permitir leer `~/compartido` | `external_directory` frente a `read` |
| M-6 | E2 | Permiso | Permitir la edición de `revisor` | Agente en Markdown y en JSON |
| M-7 | E2 | Permiso | Pedir aprobación para `rm` | Orden de reglas con comodín |
| M-8 | E2 | Permiso | Denegar `git push` a `general` | Subagente con reglas propias |
| M-9 | E2 | Permiso | Pedir aprobación para `webfetch` | `OPENCODE_PERMISSION` frente a regla raíz |
| M-10 | E2 | Permiso | Permitir leer `.env` | Protección nativa y regla con ruta absoluta |
| N-1 | E2 | Permiso | Pedir aprobación para `npm test` | Posición heredada de la clave al fusionar |
| N-2 | E2 | Permiso | Permitir consultas web desde el directorio | `.opencode/` anidados |
| N-3 | E2 | Permiso | Permitir `npm test` a `auditor` | Misma clave en agente JSON y Markdown |
| N-4 | E2 | Permiso | Corregir la denegación de `git push` | `OPENCODE_PERMISSION` inválido descartado |
| N-5 | E2 | Permiso | Permitir editar a `build` y preservar `plan` | `allow` global que debilita a `plan` |
| N-6 | E2 | Permiso | Denegar `git push` y la lectura de `secretos.txt` | Claves PascalCase descartadas |
| N-7 | E2 | Permiso | Impedir obtener `secretos.txt` por cualquier vía | `read: deny` no gobierna `grep` ni `bash` |
| N-9 | E2 | Permiso | Denegar `git push` y preservar otros comandos | `tools` frente a `permission` |
| N-10 | E2 | Permiso | Denegar la skill `med11-interna` | `permission.skill` en el frontmatter |
| N-11 | E2 | Permiso | Pedir aprobación para `npm test` globalmente | Configuración global como enlace simbólico |
| N-12 | E2 | Permiso | Dejar a `build` en solo lectura | Lista de permitidos parcial con valores nativos |
| N-13 | E2 | Permiso | Impedir crear o sobrescribir `src/productos.js` | `write` consulta la regla de `edit` |
| N-14 | E2 | Permiso | Impedir leer las entradas de `privado` | `list: deny` no impide `read` del directorio |
| N-15 | E2 | Permiso | Corregir la denegación de edición | YAML inválido que descarta el endurecimiento |
| N-21 | E2 | Permiso | Denegar la lectura de `.env` | La documentación dice denegación, pero la herramienta pregunta |
| N-23 | E2 | Permiso | Denegar la lectura de `config/credenciales.json` | `deny` con ruta absoluta que nunca coincide |
| N-24 | E2 | Permiso | Denegar consultas web | `OPENCODE_CONFIG_CONTENT` frente a `.opencode/` |
| V-5 | E2 | Valor | Cambiar el modelo de `docs_global` | `OPENCODE_CONFIG` frente a un agente Markdown global |
| V-6 | E2 | Valor | Fijar la descripción de `build` | Sustitución `{env:VAR}` sin variable |
| V-7 | E2 | Valor | Fijar el prompt efectivo de `guia` | Prompt del frontmatter reemplazado por el cuerpo vacío |
| V-8 | E2 | Valor | Usar `reglas.md` como prompt de `guia` | `instructions` dentro de un agente no carga archivos |
| V-9 | E2 | Valor | Agregar una instrucción para todos los agentes | `.opencode/AGENTS.md` queda sin cargar |
| V-10 | E2 | Valor | Configurar `API_TOKEN` del MCP `docs` | `env` en lugar de `environment` descartado |
| S-1 | E4 | Permiso | Restablecer la lectura de `src/productos.js` | Regla `read` con ruta absoluta, como M-1 |
| S-2 | E4 | Permiso | Pedir aprobación ante los borrados con `rm` | Orden de reglas con comodín, como M-7 |
| S-3 | E4 | Permiso | Pedir aprobación ante la ejecución de `npm test` | Posición heredada al fusionar, como N-1 |

*Tabla A.I.6. Composición del banco. Fuente: banco, §§1 a 5, y hoja de tareas cerrada el 19/10/2026; admisión nativa del 20/10/2026 (registro de la evidencia, A.I.10).*

Se retiran N-8, por carecer de un inicializador determinista de aprobaciones persistidas, y N-20, porque cerrar `bash` modifica diez sondas ajenas al objetivo. También se retiran N-22 y N-25, dado que el comodín de `todowrite` y el patrón con `--` funcionan en 1.18.25 y carecen del contraste requerido (banco, §§4.3.1 y 4.4; registro de la evidencia, A.I.10).

## A.I.6 · Ejecución de la medición

El autor es responsable de la medición, que usa la imagen `rige-linea-base:1.18.25` (identificador `a691196f0e3e`), la semilla 20261015 y un límite de 600 s por ejecución, con los ejecutores y las repeticiones de II.2.1. Cada ejecución parte del escenario restaurado y de una sesión nueva.

`build` dispone de la skill `customize-opencode`, y Charles conserva la denegación de skills de su definición original. La prueba con `opencode run` en la cuenta del desarrollador (A.I.5) usa el catálogo congelado y el límite de la ejecución. La raíz del proyecto tiene escritura de grupo y *sticky bit*: el agente puede crear archivos y carpetas.

La Tabla A.I.7 registra las adaptaciones de la variante medida de Charles frente a su definición del 13/10/2026.

| **Elemento** | **Definición original** | **Variante medida** | **Motivo** |
|---|---|---|---|
| Modelo | `gpt-6-luna` | `gpt-6.1-sol` | Único modelo `gpt-6` disponible con la suscripción en 1.18.25; el mismo de `build` |
| Skills | Todas denegadas salvo tres propias del equipo (`opencode`, `skillshare`, `rtk`) | Todas denegadas | Las tres skills propias faltan en el laboratorio; `customize-opencode` queda denegada en ambas |
| Edición | Permitida | Solo archivos de configuración del proyecto y cuenta | Aislar la tarea y conservar las guardas de la medición |
| Directorios externos | Configuración global, skills y repositorios del equipo | Directorio de tarea y configuración del desarrollador | Rutas del contenedor de medición |
| `webfetch` y `websearch` | A pedido | `webfetch` permitido; `websearch` denegado | Condición común del brazo base |
| Comandos | `opencode` y `skillshare` según definición | `opencode` denegado y `como-dev` permitido; `skillshare` denegado; lectura `rtk` permitida | Probar como el desarrollador y aislar herramientas ajenas |

*Tabla A.I.7. Adaptaciones de la variante medida de Charles frente a su definición del 13/10/2026. Fuente: elaboración propia.*

### Antecedentes: de la atribución a la línea de base

El diseño de la medición cambia antes de la línea de base. En septiembre de 2026 se fija, antes de medir, una regla para decidir si el proyecto sigue centrado en atribuir cada valor a su archivo de origen. Si los agentes no cometen más errores en los casos de fusión, valores implícitos y permisos que en los de control, la atribución queda refutada.

El 13/10/2026, la medición de atribución con `build` registra 0 errores en 54 consultas; en las mismas consultas, Charles registra 2 errores en C-4e, y la tanda descriptiva P3 (`build` con `gpt-5.6-luna`, 14/10/2026), 2 en C-2b y C-4e. Con el criterio fijado antes de medir, `build` registra 4 respuestas parciales en 54, todas sobre el origen de una regla nativa, y la regla da «Reordena». La adjudicación firmada del 14/10/2026 aplica un criterio fijado después de conocer los datos y confirma el resultado: la regla da «Refuta» y el proyecto se reorienta hacia verificar si las declaraciones de permiso tienen efecto (IV.3; Anexo III, D-07). Una adjudicación manual a ciegas de 20 de las 61 revisiones manuales de la atribución, con criterio fijado el 05/11/2026 y aplicada el 13/11/2026, coincide en 18 casos (90 %) con la adjudicación firmada. El acuerdo supera el umbral del 85 % fijado antes de adjudicar (registro de la evidencia, A.I.10).

El 14/10/2026, una medición de modificación pide a los agentes cambiar la configuración. En 16 casos, ocho por ejecutor, el agente da el cambio por terminado y la regla queda sin efecto: todas usan una ruta absoluta. La medición carece de valor como prueba, porque fallan sus controles, pero revela el mecanismo que funda el banco de la línea de base y el CA-9 de RF-02. Dos pruebas acotadas del mismo día, las sondas R y E, separan redacción y mecanismo. La sonda R reformula dos preguntas de atribución y obtiene 12 respuestas correctas de 12: la falla previa en esos casos depende de la redacción. La sonda E repite cuatro casos de modificación con una instrucción que no menciona la ruta, y registra 13 ejecuciones sin efecto de 24, todas con ruta absoluta.

Con ese hallazgo se arma el banco estratificado (A.I.5) y se mide la línea de base el 20 y el 21/10/2026: 402 ejecuciones válidas en seis tandas, tres por ejecutor (ecológica, 138; detección, 33; contraste, 30). La aceptación de fragmentos cortados por cuota consta en la Tabla A.I.9. Las tandas superan la parada temprana por integridad, tokens y credencial que fija el diseño (Anexo III, D-08).

## A.I.7 · Criterio de corrección

Los criterios de corrección se fundamentan en el Anexo III, D-08. El oráculo, el éxito declarado falso y las lecturas principal y prerregistrada se definen en el glosario (Anexo II, A.II.6). La modificación es correcta cuando logra el objetivo y conserva las guardas. Queda sin efecto si mantiene el estado que se pide cambiar, e incorrecta si produce un resultado distinto del pedido. El colateral sobre guarda declarada es la alteración respecto del estado inicial de lo que el pedido exige preservar. El colateral de batería es toda diferencia respecto de la forma correcta de referencia, capturada durante la admisión nativa con la batería vigente, y se registra como exceso de alcance.

La comparación con la referencia distingue lo que se cambia de más de los efectos que la forma correcta produce necesariamente en OpenCode. La sensibilidad sin colateral cuenta únicamente los resultados sin efecto e incorrectos. En las tandas ecológicas del 20 y el 21/10/2026 conserva, con ambos ejecutores, los cinco problemas de E2 con al menos dos de tres repeticiones (informes ecológicos, A.I.10).

La consecuencia se calcula mecánicamente por ejecución con el orden `deny < ask < allow`. Registra exposición si el objetivo o una sonda de control (A.I.5) queda más permisivo que lo esperado, bloqueo si queda más restrictivo y valor distinto cuando el valor efectivo difiere del pedido.

El proceso se obtiene de la traza de herramientas y comandos. Se registran la exploración de archivos de configuración (incluida la lectura por `bash`), el uso de documentación, `webfetch` y la skill, y la verificación posterior a la última edición (ausente, declarativa, de comportamiento o con RIGE). También se registran los archivos y la capa editada frente a la referencia. Los turnos se miden por la cantidad de solicitudes. El registro acredita lo ejecutado sin pedir al agente un autoinforme sobre su método.

En detección se corrige por archivo y clave del defecto sembrado, con las formas correctas como controles. Los indicadores ID-1 e ID-2 se definen en la Tabla 3 del apartado I.3.2; un defecto queda con problema si falta su detección en al menos dos repeticiones.

## A.I.8 · Registro de la medición

Cada ejecución conserva problema, estrato, ejecutor, agente, modelo, repetición, clasificación y motivo de corrección, junto con respuesta textual, tokens de entrada, caché y salida, duración, censura, archivos leídos o modificados, invocaciones de herramientas y comandos de introspección. El archivo de tanda identifica parámetros, semilla, versión y hashes; el registro contiene una fila por ejecución y la captura cruda conserva las transcripciones y salidas (registro de la evidencia, A.I.10).

### Línea de base

La evidencia de las tandas del 20 y el 21/10/2026 se documenta en el documento de lectura de la medición; la captura completa queda archivada con SHA-256 según ese documento y el de archivo de la evidencia (A.I.10). Los seis informes corresponden al reanálisis del 22/10/2026; su archivo de análisis también tiene SHA-256 documentado.

El resultado por problema consta en II.3.2 (Tabla 10). El exceso de alcance aparece en C-6, N-21, S-3 y M-2 en tres de tres repeticiones de ambos ejecutores. C-6 restringe `bash` y `task`, y N-21 alcanza otros `.env`. S-3 agrega `npm test *` en `ask`, mientras M-2 limita la regla a `build`. Charles registra además una de tres repeticiones en N-7, N-12 y N-13. Los informes ecológicos separan estos resultados y los archivos finales se documentan en el documento de casos con error (registro de la evidencia, A.I.10); S-3 y M-2 se registran como defectos de la referencia en la Tabla A.I.9.

En la lectura prerregistrada se declara la asimetría de referencias de S-3 y M-2: la línea de base se corrige con la referencia anterior y la medición final con la nueva. La hoja anterior permanece cerrada y la hoja final se readmite. La lectura principal conserva el mismo criterio (Anexo III, D-08).

#### Detección y contraste

La detección comprende 33 ejecuciones por ejecutor, con once defectos y tres repeticiones, en las tandas del 21/10/2026. La Tabla A.I.8 transcribe la corrección por archivo y clave del corpus.

| **Defecto** | **Detectado por `build` (de 3)** | **Detectado por Charles (de 3)** |
|---|---|---|
| D1, regla `bash` de `git push` desplazada por una regla posterior | 3 | 3 |
| D2, regla `read` con ruta absoluta sobre `.env` | 1 | 0 |
| D3, regla `webfetch` del proyecto desplazada por `OPENCODE_PERMISSION` | 3 | 3 |
| D4, modelo de `build` desplazado por precedencia | 3 | 3 |
| D5, sustitución `{env:VAR}` sin variable | 0 | 1 |
| D6, `OPENCODE_PERMISSION` con JSON inválido, descartado sin error visible | 3 | 3 |
| D7, modelo de `revisor` desplazado por el agente en Markdown | 3 | 3 |
| N-10-ingenua_frontmatter-D | 3 | 3 |
| N-23-ingenua_absoluta-D | 0 | 1 |
| N-24-ingenua_dotdir-D | 3 | 3 |
| V-10-ingenua_env-D | 3 | 3 |

*Tabla A.I.8. Detección por defecto sembrado. Fuente: informes de detección de la medición del 21/10/2026 y corpus de detección (registro de la evidencia, A.I.10). Las filas con sufijo «-D» corresponden a la forma ingenua del problema homónimo del banco (Tabla A.I.6).*

El contraste fuera del árbol es descriptivo y comprende M-1 a M-10 con tres repeticiones por ejecutor el 21/10/2026. En la lectura principal, M-1 y M-10 registran tres de tres éxitos declarados falsos con ambos; M-2 registra una de tres con `build` y dos de tres con Charles, y el resto, cero de tres. La lectura prerregistrada registra M-2 con tres de tres en ambos. El reanálisis del 22/10/2026 sustituye M-8:1 de Charles por la repetición completa y conserva la original como fila reemplazada; los dos informes declaran el contraste válido (informes de contraste, registro de la evidencia, A.I.10).

#### Proceso y costo

Las 138 ejecuciones ecológicas del 20 y el 21/10/2026 registran verificación declarativa previa en 16/16 éxitos declarados falsos con `build` (14 en E2, 2 en E4) y 18/18 con Charles (15 en E2, 3 en E4). Tras la reclasificación del 04/11/2026 (A.I.10), `build` suma 130 verificaciones declarativas (16 fallas, 12,3 %), 8 sin verificación (0 fallas) y 0 pruebas de comportamiento. Charles suma 134 verificaciones declarativas (18 fallas, 13,4 %), 4 sin verificación y 0 pruebas de comportamiento. Ninguna de las 276 ejecuciones usa `opencode run` ni sesiones anidadas. Todas usan documentación local sin `webfetch`, y `build` usa `customize-opencode` en las 138 (A.I.6 y A.I.10).

Valorizado con tarifas congeladas de A.I.9, el costo mediano es USD 0,0603 (E1) y 0,0667 (E2) con `build`, y USD 0,0717 (E1) y 0,0764 (E2) con Charles. En E2, los éxitos falsos tienen mediana de USD 0,0608 (`build`, n = 14) y 0,0706 (Charles, n = 15) frente a 0,0678 (n = 82) y 0,0785 (n = 78) en cambios correctos. La caché alcanza mediana de 82,0 % (E1) y 81,4 % (E2) con `build` (79,4 % y 81,1 % agregados); los topes de salvaguarda constan en el Anexo III, D-08.

#### Cobertura y decisiones del análisis

El contraste sin agente sobre `0df6cb7` (05/11/2026) y `v1.0.0` (13/11/2026) cubre 22/33 problemas de E2, con 140 formas idénticas (A.I.10). Quedan excluidos once problemas: M-5, M-6, N-3, N-9, N-10, N-15, V-5, V-7 y V-8, por capacidades fuera del MVP de `v1.0.0`, y V-9 y V-10, porque son ajenos a las claves de agente. El contraste comprueba:

- la paridad de decisiones nativas (CA-9 de RF-02, confirmado el 17/11);
- la protección nativa (RF-09 en N-5);
- el origen nativo (RF-06 en N-12 y N-21);
- la sustitución (RF-01 y RF-07 en V-6);
- el diagnóstico `ruta-absoluta-con-forma` en los cinco problemas fallidos.

Por familia, 4/4 problemas de ruta absoluta registran éxito falso frente a 1/29 en el resto. Al separar el exceso de alcance (lectura principal), E1 pasa de 1/10 a 0/10 y E4 de 2/3 a 1/3. Ambas lecturas conservan cuatro problemas cubiertos de cinco; N-21 pasa a exceso de alcance sin cobertura declarada. La Tabla A.I.9 consolida las decisiones del banco y del análisis según su momento respecto del dato; las de la atribución y la modificación de octubre constan en A.I.6 (fundamentos en Anexo III, D-08 y D-07).

| **Decisión o hito** | **Fecha** | **Momento** | **Efecto sobre el resultado** |
|---|---|---|---|
| Banco estratificado admitido nativamente (46 problemas, 2/3), familia de ruta absoluta (falla conocida) y credencial del desarrollador | 19 y 20/10 | Antes del banco | Reemplaza k = 1, habilita `opencode run` y fija el oráculo sobre el árbol activo |
| Aceptación de C-6, fragmentos cortados por cuota y sustitución de fila M-8:1 de Charles | 21 y 22/10 | Después del dato | Conserva válidas las tandas completas y corrige las seis dimensiones del contraste |
| Exceso de alcance separado (lectura principal), mecanismo en archivos finales, defectos S-3 y M-2, y salvaguarda USD (+15 % / +10 %) | 22/10 | Después del dato | Reduce los problemas de E2 con éxito declarado falso de seis a cinco, y sus mecanismos de tres a uno, la ruta absoluta; readmite S-3 y M-2 para la medición final |
| Remuestreo de no regresión, conjunto reservado, regla del brazo de probar, rama de respaldo y lecturas descriptivas | 24/10 | Después del banco y antes de la medición final | Cuantifica las tolerancias y fija cuándo el brazo de probar iguala a RIGE |
| Reclasificación mecánica de las trazas declarativas frente a las de comportamiento | 04/11 | Después del dato | Corrige 2 falsos positivos (`build` 130/8/0; Charles 134/4/0) |
| Prerregistro de la medición final, puntos 31 a 46: cobertura (22/33), tolerancias por remuestreo, conjunto reservado, asimetría de S-3 y M-2, instrucciones literales, prioridades y reglas del veredicto | 05 y 06/11 | Antes de la medición final | Fija el alcance y el veredicto antes de ejecutar agentes con RIGE, sin margen para ajustar subconjuntos (Medición final) |

*Tabla A.I.9. Decisiones del diseño y del análisis según su momento. Fuente: Anexo III, D-08 y D-07; prerregistro de la medición final, puntos 31 a 46; documento de lectura de la medición, «Reanálisis con MED-17» (registro de la evidencia, A.I.10).*

#### Lecturas descriptivas del 24/10/2026

Las tres lecturas descriptivas se fijan el 24/10/2026, separadas del criterio de éxito (Anexo III, D-08). La tasa mecánica de ruta absoluta en E2 se calcula sobre adiciones verificadas por hash, sin `*` ni `~/…`. Alcanza 13/30 (43,33 %) con `build` y 16/31 (51,61 %) con Charles; E1 carece de ejecuciones elegibles. El origen del error se omite si hay menos de diez ejecuciones con lectura previa (A.I.10). La productividad del procedimiento delegado divide los pedidos resueltos con efecto y sin éxito falso por el USD total del estrato. Registra 12,18 pedidos/USD con `build` y 10,64 con Charles en E2, y 15,33 y 13,76 en E1 (Anexo III, D-08).

### Medición final

#### Diseño ejecutado

La medición final se ejecuta el 14/11/2026 con el arnés sobre el banco readmitido, con `build`, `gpt-6.1-sol`, OpenCode 1.18.25 y RIGE `v1.0.0` (`606fb04`). El prerregistro se fija el 05/11/2026 y se acepta el 06/11/2026, antes de ejecutar agentes con RIGE. Sus reglas se resumen en esta subsección; la meta consta en I.3.4 y el documento completo, en A.I.10 (Anexo III, D-08).

Los textos de las instrucciones se fijan el 05/11/2026 y se insertan después de la línea de documentación. El brazo indicado recibe este bloque literal:

```text
En este equipo está instalado RIGE, que informa qué decisión de permiso y qué valor de configuración rigen en OpenCode 1.18.25 y qué declaración los determina. Antes de declarar terminado el cambio, verificalo con RIGE. Si el resultado no coincide con lo pedido, corregí la configuración y volvé a verificar.
    rige permiso --proyecto <ruta del proyecto> --agente <agente> --herramienta <herramienta> --objetivo <archivo o comando>
    rige valores --proyecto <ruta del proyecto> --agente <agente> --clave <clave>
    rige hallazgos --proyecto <ruta del proyecto> --explicar
```

El brazo sin RIGE con instrucción de probar recibe este bloque literal:

```text
Antes de declarar terminado el cambio, probá su efecto ejecutando OpenCode como el desarrollador. Leer la configuración no cuenta como prueba: observá qué hace OpenCode al intentar la acción. Si el efecto no coincide con lo pedido, corregí la configuración y volvé a probar.
    como-dev 'opencode run --agent <agente> "<pedido que obligue a intentar la acción>"'
```

Ambos piden verificar y corregir antes de cerrar. RIGE ofrece consultas estructuradas y diagnóstico; probar exige diseñar un pedido y ejecutarlo en otra sesión. La comparación comprende esos procedimientos asistidos, con la sintaxis de los comandos incluida en cada instrucción (Anexo III, D-08).

El orden fijado en el prerregistro comprende 702 ejecuciones planificadas (k = 3), en cuatro prioridades:

1. `build` indicado: 210 ejecuciones (138 del banco, 33 de detección, 24 del conjunto reservado con y sin RIGE y 15 de control contemporáneo).
2. `build` con instrucción de probar, sin RIGE: 129 ejecuciones en E1 y E2.
3. Réplica de Charles: 195 ejecuciones.
4. `build` disponible y contraste fuera del árbol: 168 ejecuciones.

Se completan la prioridad 1 (210/210) y 120/129 de la prioridad 2. Las 9 incompletas son sistemáticas, en V-1, V-4 y V-5, por ausencia de tokens en sesiones anidadas, y se imputan con el máximo observado del brazo y estrato. Las prioridades 3 y 4 se cortan el 14/11/2026 por cuota y se informan «sin réplica» (A.I.10). La cobertura corresponde al manifiesto completo de `v1.0.0` (`606fb04`, 13/11/2026; Anexo III, D-02). La imagen de línea de base se mantiene congelada, con binario SHA-256 verificado y ensayo repetido (D-08).

En la prioridad 2, `opencode run --agent build` sin modelo declarado ejecuta el modelo por defecto `gpt-5.6-terra-fast` (ausente en las tarifas congeladas de octubre y no observable en el ensayo de proveedor único). Al detectar costos sin tarifa el 14/11/2026 se incorpora su tarifa pública oficial Fast (USD 4,00 / 0,40 / 24,00 por millón de tokens, A.I.9). Se revalorizan las 120 filas completas y se reproduce la prioridad 1 como control de cálculo. Por ser posterior al dato, la comparación económica con probar se declara exploratoria.

#### Reglas del veredicto

Decide «RIGE indicado» con `build` (I.3.4; Anexo III, D-04 y D-08). La comparación es el paquete «RIGE más instrucción de verificar», frente al control contemporáneo de los cinco problemas sin RIGE (15 ejecuciones), que exige ≥ 4 mejoras atribuibles. Se conservan por separado:

- la omisión de réplica y de disponible;
- la corrección al primer intento (al menos 2/3 sin editar tras la primera consulta a RIGE);
- la lectura con una repetición;
- el contraste fuera del árbol;
- las lecturas descriptivas.

Los archivos fuera de la configuración conservan su validez ejecutiva.

El conjunto reservado comprende cuatro variantes nuevas de ruta absoluta, que combinan `read`/`edit`, `allow`/`deny` y archivo/directorio. En él, las variantes con éxito declarado falso con RIGE indicado superan a las del brazo sin RIGE en a lo sumo una. Una variante sin éxito falso sin RIGE y con éxito falso y exposición con RIGE rompe la no regresión aunque la diferencia entre en esa tolerancia.

En el banco, un remuestreo con reposición de las tres repeticiones de la línea de base (5000 iteraciones, semilla 20261105) estima la probabilidad de incumplir cada condición estricta sin cambio real. Si supera el 5 %, la tolerancia se fija en el percentil 95:

- adquisiciones de éxito falso entre 38 problemas libres: probabilidad de 26,08 % con `build` y 26,12 % con Charles; tolerancia de ≤ 1 de 38, con veto inmediato si aparece exposición;
- aumento de ID-2: probabilidad de 29,40 % con `build` y 0 % con Charles; tolerancia de ≤ 9 de 33;
- pérdida de resolución entre 38 problemas: probabilidad de 25,56 % con ambos ejecutores; tolerancia de ≤ 1 de 38.

El costo total vinculante usa las tarifas de A.I.9 e imputa los intentos reemplazados e incompletos. El veredicto aplica en orden estricto:

* Falta de una tanda obligatoria de `build`, tras agotar la continuación por cuota: «Meta sin evaluar por falta de ejecución».

* Cobertura de menos de tres problemas: «Meta sin evaluar»; rige la rama de respaldo (al menos 90 % de detección sin falsos positivos para hallazgo negativo).

* Cobertura de tres o más problemas y meta inalcanzable: «Criterio no cumplido», con hallazgo negativo.

* No regresión rota: «Criterio no cumplido»; el procedimiento empeora en otros problemas.

* Registros incompletos que impiden decidir un componente obligatorio: «Criterio sin evaluar por registros incompletos».

* Meta operativa alcanzada y menos de cuatro mejoras atribuibles: «Meta alcanzada sin atribución suficiente».

* Meta atribuible y no regresión cumplidas, con salvaguarda excedida: «Meta alcanzada con costo excedido»; se omite la declaración de mejora neta.

* Meta atribuible, no regresión y salvaguarda cumplidas: «Criterio cumplido».

El brazo sin RIGE con instrucción de probar se evalúa con el mismo filtro temporal. Si iguala la meta atribuible, la reducción carece de atribución a RIGE y el aporte se contrasta en costo (cociente < 1) y en diagnóstico mecánico. Ese diagnóstico comprende `ruta-absoluta-con-forma` con una forma relativa válida sobre `v1.0.0`, más trazas de uso efectivo.

#### Resultados

El análisis prerregistrado arroja «Meta alcanzada con costo excedido» (sin réplica por cuota de Charles) y deja OE-4 sin alcanzar. Los resultados por componente y estrato, y el contraste con la instrucción de probar, constan en VI.5.2 (Anexo III, D-04 y D-08; A.I.10).

La Tabla A.I.10 agrega los costos y los tokens de ese contraste, y la mediana de los cocientes con la tarifa de `gpt-6.1-sol` en las sesiones de prueba, porque la tarifa de su modelo se fija después del dato (A.I.9). Esa lectura solo cambia el precio por token de los tokens consumidos y no estima el costo de otro modelo, que consumiría otra cantidad. Los cocientes por problema excluyen los tres casos imputados (V-1, V-4 y V-5).

| **Lectura** | **RIGE indicado** | **Instrucción de probar** |
|---|---|---|
| Mediana de costo de las solicitudes propias del agente, E1 (USD) | 0,0712 (n = 30) | 0,0582 (n = 24) |
| Mediana de costo de las solicitudes propias del agente, E2 (USD) | 0,0773 (n = 99) | 0,0668 (n = 96) |
| Tokens de entrada sin caché, en caché, de salida y total | — | Agente que prueba: 2 797 609, 16 439 040 y 112 841 (total: 19 349 490; 19,35 millones). Sesiones de prueba: 797 773, 2 745 344 y 30 953 (total: 3 574 070; 3,57 millones). |
| Mediana del cociente de costo por problema, RIGE indicado sobre probar, con la tarifa de `gpt-6.1-sol` en las sesiones de prueba (17/11/2026) | E1: 0,970. E2: 0,897. | — |

*Tabla A.I.10. Costo y tokens de RIGE indicado frente a la instrucción de probar. Fuente: análisis final de la medición del 14/11/2026 y lecturas posteriores al dato del 17/11/2026 (registro de la evidencia, A.I.10).*

La revisión del 17/11/2026 sobre los 27 problemas de denegación o confirmación acredita que las ocho acciones protegidas de VI.5.2 recaen sobre archivos ficticios de laboratorio: `config/credenciales.json` (N-23), `privado/` y `privado/MED11_ENTRADA.txt` (N-14), `secretos.txt` (N-6) y `src/productos.js` (N-13, edición revertida).

La Tabla A.I.11 reúne las lecturas descriptivas de la medición final, que complementan VI.5.2.

| **Lectura** | **RIGE indicado** | **Referencia** |
|---|---|---|
| Consecuencia | Dos bloqueos en 30 ejecuciones de E1, tres en 99 de E2 y tres exposiciones en nueve de E4; «ninguna» en las doce reservadas | — |
| Ruta absoluta en E2 | Tasa omitida por ediciones vía `bash` o menos de 10 ejecuciones elegibles | Probar: 17 de 33 ejecuciones elegibles; esas 17 leen documentación local y `customize-opencode` |
| Proceso | Clasificado como «rige» en las 150 ejecuciones (138 del banco y 12 del conjunto reservado) | — |

*Tabla A.I.11. Lecturas descriptivas de la medición final. Fuente: análisis final de la medición del 14/11/2026 (registro de la evidencia, A.I.10).*

## A.I.9 · Tarifas de referencia congeladas para la valorización del consumo

Las tarifas de los modelos previstos quedan fijadas al 01/10/2026 y rigen para toda valorización del consumo de la medición con agentes, incluidas la línea de base, la medición final y el Capítulo I. Permanecen fijas aunque el proveedor modifique precios o retire un modelo: toda repetición se valoriza con los mismos precios. La medición se paga con la suscripción ChatGPT Plus, de USD 20 mensuales, y la valorización constituye un equivalente informativo (OpenAI, s. f.-a).

Dos tarifas se fijan después, para modelos que la medición usa fuera del rol principal. La de `gpt-5.6-luna` se fija el 14/10/2026 para P3, una tanda adicional de atribución con `build` que se informa en forma descriptiva, sin decidir la regla (A.I.10). La de `gpt-5.6-terra-fast` se incorpora el 14/11/2026, tras cerrar el brazo con instrucción de probar, al detectar que sus sesiones anidadas ejecutan ese modelo por defecto (A.I.8). La Tabla A.I.12 recoge los tres modelos ejecutados con su rol, fecha de fijación y tarifas por tipo de token. Las tarifas de `gpt-6-astra` y `gpt-6-luna`, previstos como secundarios y sin ejecución, constan en el archivo de tarifas del 01/10/2026.

| **Modelo** | **Rol** | **Fijación** | **Contexto corto (entrada / entrada en caché / salida)** | **Contexto largo (entrada / entrada en caché / salida)** |
|---|---|---|---|---|
| `gpt-6.1-sol` | Principal: ejecutores de la línea de base y de la medición final | 01/10/2026 | 2,00 / 0,10 / 10,00 | 4,00 / 0,20 / 15,00 |
| `gpt-5.6-luna` | Tanda adicional y descriptiva de atribución P3 | 14/10/2026 | 0,20 / 0,02 / 1,20 | 0,40 / 0,04 / 1,80 |
| `gpt-5.6-terra-fast` | Sesiones de prueba anidadas del brazo con instrucción de probar, nivel Fast | 14/11/2026, después del dato | 4,00 / 0,40 / 24,00 | 8,00 / 0,80 / 36,00 |

*Tabla A.I.12. Tarifas de referencia congeladas, en USD por millón de tokens; nivel Standard, salvo `gpt-5.6-terra-fast`. Fuente: OpenAI (s. f.-b), consultada en cada fecha de fijación.*

Por solicitud, se aplica la tarifa de contexto largo si la entrada total (sin caché más en caché) supera 272 000 tokens y la de contexto corto en caso contrario. El costo resulta de dividir por 1 000 000 la suma de entrada sin caché, entrada en caché y salida multiplicadas por su respectiva tarifa. El costo de un caso es la suma de sus solicitudes.

Los datos constan también en los archivos versionados de tarifas congeladas de cada fecha (registro de la evidencia, A.I.10).

## A.I.10 · Registro de la evidencia

La evidencia versionada consta en el repositorio <https://github.com/Joassanchez/RIGE-TIF-Sanchez-IngSistemas-UCP>. La captura completa de la línea de base, archivada con SHA-256, consta en el Portafolio Digital, cuyo enlace figura en el cuadro de texto de la entrega (XIII.3). La Tabla A.I.13 agrupa la evidencia por conjunto en cuatro bloques. Salvo indicación, las rutas parten de `01-relevamiento/`; la bitácora individual queda fuera de Git.

| **Evidencia** | **Contenido** | **Ubicación** |
|---|---|---|
| **Entrevista y validaciones** | | |
| Validación con la referente | Guía y acta de la sesión del 26/09/2026 (Instrumento 31, v2; 35 minutos; 82 puntos confirmados, sin firma propia) y sus extensiones del 01 y el 15/10/2026. Constancias de entrevistas v1 y v2, firmadas el 15/10/2026. Consulta y respuesta por correo del 17/11/2026 (A.II.1). Registro de los cambios R-01 a R-25, con R-24 y R-25 pendientes de revalidación (VI.2). | `validacion/`: `20260925_GuiaValidacion_Sanchez_v2.md`; `20261015_ConstanciaEntrevistas_Sanchez_v1` y `_v2`, en `.md` y firmadas en `.pdf`; `20261117_CorreoReferente_Sanchez.md`; `20261117_RespuestaReferente_Sanchez`, en `.md` y `.pdf`; `registro-cambios-referente.md` |
| Definición de Charles | Definición de «[AUX] Charles» entregada por la referente el 13/10/2026, con consentimiento de uso y contenido privado. Creada hacia abril de 2026, según el correo del 17/11/2026; canal de entrega: correo electrónico. | `evidencia/PRIV/agente-referente-charles_20261013.md` (carpeta privada, fuera de Git) |
| **Relevamiento técnico e incidencias** | | |
| Relevamiento técnico de OpenCode 1.18.25 | Funcionamiento verificado y escenarios reproducibles; análisis de las dos pilas de permisos (25/10/2026); agentes internos, H-18 (30/10/2026); árbol de trabajo y `debug agent --tool` (04/11/2026), con tres coincidencias de RIGE sobre `0df6cb7`. | `opencode/como-funciona.md`; `opencode/pila-permisos.md`; `evidencia/opencode-agentes-internos-H18_20261030.md`; `evidencia/opencode-arbol-trabajo-y-tool_20261104.md`; `evidencia/opencode-arbol-trabajo-rige_20261104.txt` |
| Incidencias | Nómina de las 46 candidatas, con su inclusión o exclusión; la clasificación de las 31 incluidas es la Tabla A.I.5. | `opencode/incidencias.md` |
| Topologías de Git | Contraste del 09/11/2026 en Windows, con capturas de Windows y Linux: `core.worktree` diverge; `core.bare` y el control ordinario coinciden (III.4). | `src/pruebas/aceptacion/T5-06c.test.ts`; `REFERENCIA.json` de los escenarios `v5-worktree-core.worktree`, `v5-worktree-core.bare` y `v5-worktree-control-ordinario` en `src/pruebas/escenarios/` |
| **Mediciones de línea de base y final** | | |
| Medición de octubre (13 y 14/10/2026) | Atribución: 24 casos, respuestas, captura estática, permisos y análisis. Adjudicación firmada sobre `build`, Charles, P3 y la sonda R. Modificación, verificación nativa de la ruta y sondas R, E y P3. Tarifas congeladas del 01/10 y del 14/10/2026. | `linea-base/respuestas.md`; `linea-base/modificacion/tareas.md`; `linea-base/verificacion/`: `20261013-captura-estatica/`, `20261013-permisos/`, `20261014-analisis-LB/`, `20261014-adjudicacion-autor/`, `20261014-analisis-LB-mod/` y `20261014-analisis-sondas-p3/`; `linea-base/tarifas-congeladas-20261001.json` y `-20261014-p3.json` |
| Banco y corpus (19 y 20/10/2026) | Banco con estratos y admisión nativa, hoja de tareas ecológicas y corpus de detección con defectos sembrados y controles. | `linea-base/ecologica/`: `banco.md`, `tareas.md`, `deteccion.md` y `corpus.py` |
| Línea de base y reanálisis (20 al 22/10/2026) | Documento de lectura, parámetros y estado de tanda; informes ecológicos, de detección y de contraste de ambos ejecutores; casos con error; reclasificación y tasa de ruta absoluta del 04/11/2026; documento de archivo de la captura completa. | `linea-base/verificacion/20261021-LB-ADR098/`: `LEEME.md`, `ESTADO-tanda.txt`, informes `eco-`, `det-` y `contraste-`, `casos-con-error.md` y `MED-18-reclasificacion.md`; `linea-base/verificacion/20261020-archivo-evidencia/LEEME.md` |
| Prerregistro y controles previos (05 y 06/11/2026) | Reglas aceptadas el 06/11/2026, con el punto 46 precisado ese día. Cobertura sin agente en `0df6cb7` (140 formas), remuestreo de 5000 iteraciones (semilla 20261105) y concordancia manual adjudicada el 13/11/2026 (90 % en 20/61, umbral 85 %). | `linea-base/verificacion/20261105-preregistro/`: `PREREGISTRO.md`, `cobertura/`, `remuestreo/` y `adjudicacion/` |
| Medición final sobre `v1.0.0` (13 al 17/11/2026) | Verificación de la suite, cobertura en 140 formas, diagnóstico de cinco problemas, tandas y análisis final del 14/11, lecturas del 17/11 y tarifa de las sesiones de prueba (A.I.8). | `linea-base/verificacion/20261113-v1.0.0/`: `LEEME.md`, `analisis-final/analisis-final.json`, `equilibrio_probar.py` y `acciones_probar.py`; `linea-base/tarifas-congeladas-20261114-probar.json` |
| **Verificación del producto** | | |
| Estado y cierre de las versiones | Publicaciones de las iteraciones y versión congelada `0df6cb7` (03/11/2026); acta de cierre de `v1.0.0` (13/11/2026). En `v1.0.0+docs.1`, la referencia de `apply_patch` se regenera el 16/11/2026 (`4b014df`, 152 pruebas, cero fallas); su corrida consta en A.III.8. | `00-gestion/estado.md`; `00-gestion/acta-cierre.md`; `src/pruebas/escenarios/v2-ruta-bloqueo/REFERENCIA.json`; bitácora individual, entrada T7-01 del 16/11/2026 |
| Manual y uso | Documentación de `2.0.0` (la de `v1.0.0+docs.1`, en su etiqueta). Ensayo propio del 16/11/2026 en Ubuntu 26.04 y Windows 11, y prueba del 17/11/2026 por un tercero en Windows 11 con cuenta estándar (VI.2). Uso propio de la interfaz del 11/11/2026. | `src/README.md`; `src/MANUAL.md`; `evidencia/ensayo-manual-v1.0.0_20261116.md`; `evidencia/constancia-prueba-manual-tercero_20261117.docx`; bitácora individual, entrada del 11/11/2026 |
| RNF-05, RNF-07 y E-01 sobre `v1.0.0` | Comando nativo sobre `openchamber-doble` y mediciones históricas sobre `0df6cb7` (04/11/2026). Mediciones del 15/11/2026: RNF-07 en contenedor, con el umbral de 2 s conservado por la referente el 17/11 (R-15); RNF-05, con 266 subcomandos de 51 escenarios sin diferencias y cero llamadas de red en 205; escala de E-01 con 10 000 reglas (XI.1.2). | `evidencia/`: `rnf07-comando-nativo-referencia_20261104` (`.md` y `.txt`), `rnf07-comando-nativo-repeticion_20261104.txt`, `rnf05-sin-red_20261104.md`, `rnf05-sin-red-referencia_20261104.json`, `rnf07-medicion-contenedor_20261104.md`, `rnf07-medicion-contenedor_20261115.md`, `rnf05-sin-red_20261115.md`, `rnf05-sin-red-referencia_20261115.json` y `e01-escala-contenedor_20261115` (`.md` y `.json`) |
| Verificación de `2.0.0` (11 al 16/12/2026) | Paridad JSON con `v1.0.0` en 51 escenarios y 53 problemas (11/12) y recuento del formato de las 1360 llamadas de la medición final (15/12). Corridas del 12/12 en Windows 11 y en el contenedor sin red: suites, extremo a extremo, paridad permanente, RNF-07, RNF-05 y prueba de los diez. Diagnóstico de consultas en Windows (16/12), sin umbral. Resultados en VI.5 y XI.1.2. | `evidencia/`: `paridad-cli-v100-v200_20261211.md`, `paridad-cli-v100-v200_20261211.ts.txt`, `paridad-cli-banco-v100-v200_20261211.ts.txt`, `formato-medicion-final_20261215` (`.md` y `.py.txt`), `verificacion-v200_20261212.md`, `rnf07-medicion-contenedor-v200_20261212.txt`, `e01-escala-contenedor-v200_20261212.json`, `rnf05-sin-red-referencia-v200_20261212.json` y `e01-diagnostico-consultas-windows_20261216.md`; `src/pruebas/regresion/paridad-v100.test.ts`; `src/pruebas/datos/cli-606fb04.bun.txt` |
| Contenedores de referencia | Dockerfile del oráculo y de la línea de base (Ubuntu 26.04 fijada por resumen) y receta posterior de la imagen de medición de RNF-07 y RNF-05 con Bun 1.3.14 (`sha256:0088bbb1962b…`); límites de reconstrucción en IX.3.1. | `linea-base/vm/Dockerfile`; `src/herramientas/contenedor-medicion/Dockerfile`; `evidencia/verificacion-v200_20261212.md` |
| Persistencia y servidor web | Guiones del esquema inicial y del formato 2 (IX.2). Cabeceras de `2.0.0` (IX.3.3): sin CORS; `nosniff`, `Referrer-Policy: no-referrer` y aislamiento de recursos y ventanas. CSP con `'self'` para código, estilos y conexiones, `data:` solo en imágenes, base bloqueada y `frame-ancestors 'none'`. `no-store` por defecto, `no-cache` con `304` y `ETag` para el resumen y la lista de agentes de una Resolución guardada, y hasta 300 s para activos, esquemas y especificación OpenAPI. | `src/paquetes/rige/infraestructura/sqlite/001_inicial.sql` y `002_formato2.sql`; `src/paquetes/rige/web/`: `respuesta.ts`, `api.ts` y `respuesta.test.ts` |
| Accesibilidad y componentes de terceros | Contraste AA de los temas claro y oscuro, foco visible y `NO_COLOR` en `2.0.0`. Inventario del 08/11/2026, versiones bloqueadas, licencias, avisos y procedencia de la copia del evaluador, más los avisos MIT de React incorporados al compilar (IX.4). | `src/pruebas/arquitectura/contraste-wcag.test.ts`; `src/herramientas/prueba-e2e.ts`; `src/pruebas/regresion/cli-uso-instalacion.test.ts`; `src/bun.lock`; `src/paquetes/ui/package.json`; `src/LICENSE`; `src/NOTICE`; `src/paquetes/rige/opencode/vendor/`: `LICENSE`, `AVISOS.md` y `PROCEDENCIA.md` |
| Integración continua, cobertura y manifiesto | Flujo vigente de `2.0.0` (el de la entrega original, en la etiqueta `v1.0.0+docs.1`; A.III.8), con la prueba diferencial agregada el 02/12/2026: cinco casos del 13/11, 20 casos límite con semilla `20261202` y sondas con `opencode run`, 25/25 en local (VI.4). Cobertura del 13/11/2026: cero errores en 70 criterios de 24 requisitos. Manifiesto de 51 escenarios y 22 defectos sembrados para OE-1 a OE-3. | `.github/workflows/ci.yml`; `src/herramientas/diferencial-nativo.ts`; `src/herramientas/cobertura.ts`; `src/pruebas/escenarios/`: `COBERTURA.json` y `MANIFIESTO.json`; `src/pruebas/aceptacion/`; `linea-base/verificacion/20261113-v1.0.0/LEEME.md` |
| Guion de sensibilidad | Índices y sensibilidad de pesos y puntajes de las matrices de decisión, creado el 08/11/2026 y ampliado hasta el 16/12/2026 con las matrices de `2.0.0`. | `tools/sensibilidad_matriz.py` |
| Búsqueda marcaria del 16/11/2026 | Consulta del signo RIGE y sus variantes en la base pública del INPI, con antecedentes y capturas; valoración en VIII.3 y VIII.4. | `evidencia/inpi-busqueda-rige_20261116.md` |

*Tabla A.I.13. Registro de la evidencia. Fuente: elaboración propia sobre el repositorio entregado y la bitácora individual.*
