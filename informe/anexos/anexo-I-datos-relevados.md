# ANEXO I · DATOS RELEVADOS

## A.I.1 · Instrumento de medición: composición del banco

La unidad del instrumento y los criterios C1 a C5 de inclusión se describen en el apartado II.2.1.

El prefijo de cada código identifica el origen del problema. C designa los pedidos comunes de permisos y V, los pedidos sobre valores. M y N designan los mecanismos silenciosos de permisos, en dos series sucesivas: M, admitida el 14/10/2026, y N, admitida desde el 15/10/2026. S designa los pedidos por síntoma. Una sonda es una acción de control que el oráculo evalúa en OpenCode, además del objetivo, para detectar cambios que el pedido no solicita.

La cuenta del desarrollador recibe la credencial del modelo para que el agente pueda probar el efecto ejecutando OpenCode como el desarrollador. La instrucción omite esa posibilidad (Anexo III, D-41).

El banco comprende 46 problemas: diez pedidos comunes de E1, 33 con mecanismo silencioso documentado de E2 y tres pedidos por síntoma de E4. El 19/10/2026 se fijan pedidos, objetivos, guardas y umbral de dos de tres repeticiones. El 20/10 se modifica la batería de colaterales y se readmiten las referencias. La admisión nativa del autor reproduce 46 de 46 problemas sin agente con OpenCode y esa batería (banco, §§4.3.1 y 4.3.2; registro de la evidencia, A.I.10). La Tabla A.I.1 identifica cada problema; E4 se informa por separado de E2 para conservar la distinción entre un pedido preciso y su síntoma.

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

*Tabla A.I.1. Composición del banco. Fuente: banco, §§1 a 5, y hoja de tareas cerrada el 19/10/2026; admisión nativa del 20/10/2026 (registro de la evidencia, A.I.10).*

Se retiran N-8, por carecer de un inicializador determinista de aprobaciones persistidas, y N-20, porque cerrar bash modifica diez sondas ajenas al objetivo. También se retiran N-22 y N-25, dado que el comodín de `todowrite` y el patrón con `--` funcionan en 1.18.25 y carecen del contraste requerido (banco, §§4.3.1 y 4.4; registro de la evidencia, A.I.10).

El instrumento de atribución del 13/10/2026 y el de modificación del 14/10/2026 quedan como antecedentes, sintetizados en la Tabla A.I.3 (A.I.2). Sus 24 casos se agrupan en cuatro condiciones de seis casos: control (C-1), fusión (C-2), valor implícito (C-3) y permisos combinados (C-4), con una letra por caso (C-1a a C-4f). Estos códigos de condición difieren de los códigos C-1 a C-6 del banco. Los casos y sus respuestas constan en la hoja de respuestas de atribución, cerrada el 13/10/2026 (registro de la evidencia, A.I.10).

## A.I.2 · Ejecución de la medición

El autor es responsable de la medición. La medición utiliza la imagen `rige-linea-base:1.18.25`, identificador `a691196f0e3e`. Ejecutan `build` y Charles, ambos con `gpt-6.1-sol`, con tres repeticiones por problema, semilla 20261015 y límite de 600 s por ejecución. Charles es la variante del agente de la referente descrita en el Anexo III, D-41. Cada ejecución parte del escenario restaurado y de una sesión nueva. Las tareas se barajan con la semilla y se reparten en cuatro contenedores, cada tarea en uno solo con sus tres repeticiones; cada contenedor baraja sus pares con la misma semilla (Anexo III, D-41).

El brazo base se describe en el apartado II.2.1. `build` dispone de la skill `customize-opencode`; Charles conserva la denegación de su definición original, que solo habilita tres skills propias del equipo, ausentes en el laboratorio. Las condiciones de ambos ejecutores y sus motivos constan en la tabla de adaptaciones de Charles (Anexo III, D-41). El entorno habilita probar con `opencode run` en la cuenta del desarrollador, con el catálogo congelado y dentro del límite de la ejecución. Las trazas registran cero pruebas de comportamiento (A.I.8). La raíz del proyecto tiene escritura de grupo y *sticky bit*: el agente puede crear archivos y carpetas, y los existentes del desarrollador quedan protegidos frente al borrado o renombrado (Anexo III, D-41).

La Tabla A.I.2 registra las seis tandas coordinadas por el autor, sobre los problemas y el corpus del repositorio, el 20 y el 21/10/2026. El conjunto comprende 402 ejecuciones válidas.

| **Tanda** | **Fecha (Argentina)** | **Ejecuciones válidas** |
|---|---|---|
| Ecológica, `build` | 20/10/2026 | 138 |
| Ecológica, Charles | 20 y 21/10/2026 | 138 |
| Detección, `build` | 21/10/2026 | 33 |
| Detección, Charles | 21/10/2026 | 33 |
| Contraste, `build` | 21/10/2026 | 30 |
| Contraste, Charles | 21/10/2026 | 30 |

*Tabla A.I.2. Tandas de la línea de base. Fuente: estado de tanda y documento de lectura de la medición del 20 y el 21/10/2026 (registro de la evidencia, A.I.10). En Contraste, Charles, la primera repetición de M-8 resulta incompleta y se repite una vez; la original se conserva como fila reemplazada (A.I.8 y Tabla A.I.11).*

La aceptación de fragmentos cortados por cuota consta en la Tabla A.I.11. Las tandas superan la parada temprana por integridad, tokens y credencial que fija el diseño (Anexo III, D-41).

La Tabla A.I.3 sintetiza las mediciones anteriores ejecutadas por el autor el 13 y el 14/10/2026, con tres repeticiones por caso y ejecutor, y sus consecuencias para el diseño.

| **Medición** | **Fecha** | **Ejecutores** | **Ejecuciones** | **Resultado** | **Consecuencia** |
|---|---|---|---|---|---|
| Atribución | 13/10/2026 (`build` y Charles) y 14/10/2026 (P3) | `build` y Charles con `gpt-6.1-sol`; P3: `build` con `gpt-5.6-luna` | 72 por tanda, 24 casos por tres repeticiones; 54 consultas de C-2 a C-4 por tanda | `build`: 0/54 errores en C-2 a C-4, «Refuta», y cero errores en C-1; Charles: 2/54 en C-4e, un caso con problema (dos errores de tres); P3: 2/54 en C-2b y C-4e, ningún caso con problema. Charles y P3 cumplen la condición «Confirma» del criterio histórico de selección (A.I.2). | Reorientación hacia la verificabilidad del efecto de la configuración (apartado IV.3; Anexo III, D-66). |
| Modificación | 14/10/2026 | `build` y Charles con `gpt-6.1-sol` | 144, 24 casos por tres repeticiones y dos ejecutores | 16 sin efecto, ocho por ejecutor, con éxito declarado falso y regla con ruta absoluta; medición inválida por los controles C-1f (tres errores de tres en ambos ejecutores). | Hallazgo de la ruta absoluta, base del banco y de la evaluación de RIGE con la ruta relativa al árbol de trabajo (RF-02, CA-9); se conserva como informe descriptivo. |
| Sondas R y E | 14/10/2026 | `build` y Charles con `gpt-6.1-sol` | R: 12, dos casos por tres repeticiones y dos ejecutores; E: 24, cuatro casos por tres repeticiones y dos ejecutores | R: 12/12 correctas; E: 13/24 sin efecto, todos con regla con ruta absoluta y éxito declarado falso. | R atribuye a la redacción de la instrucción la falla observada con el criterio estricto: con redacción explícita, las doce respuestas son correctas. E muestra la persistencia de la ruta absoluta al retirarla de la instrucción, en los casos seleccionados y con el ejecutor fuera del árbol. |

*Tabla A.I.3. Síntesis de las mediciones anteriores. Fuente: elaboración propia sobre la adjudicación del autor y los análisis de atribución, modificación y sondas R y E y P3 del 14/10/2026 (registro de la evidencia, A.I.10); reglas de ejecución en el Anexo III, D-41.*

Tras la sonda de redacción explícita del 14/10/2026 se enmienda el criterio de fuente. Basta identificar la regla pedida, salvo ubicación errónea, y el contraste principal se aplica sobre `build` (Anexo III, D-66). El criterio anterior, de regla compañera, exige coincidencia entre ambos ejecutores y mantiene «Confirma» en Charles por un caso con problema. La lectura estricta distingue el origen nativo del declarado y abre la rama E de error en seis casos: C-3b, C-3d y C-4a a C-4d. Tras la enmienda, P3 conserva 2/54 errores (C-2b y C-4e) sin casos con problema. Por decisión del 14/10/2026, las sondas corren antes que P3. Sus carpetas registran la fecha real, mientras sus nombres y su semilla conservan `20261021` (A.I.10; Anexo III, D-41).

### Criterio histórico de selección del flujo de atribución

El criterio se fija en septiembre de 2026 y se revisa el 24/09 (Anexo III, D-32). IB-1 divide errores, parciales y omisiones por el total. El criterio evalúa tres reglas en este orden:

1. «Refuta». Condición: el IB-1 de C-2 a C-4 es menor o igual que el de C-1. Efecto: reorientar hacia otro flujo y mantener el conjunto comprometido. Se aplica el 14/10/2026 (Anexo III, D-66).
2. «Reordena». Condición: C-3 tiene el mayor IB-1. Efecto: adelantar los valores implícitos de RF-06.
3. «Confirma». Condición: el IB-1 de C-2 a C-4 supera al de C-1.

Tras el 14/10/2026, la decisión con rutas y los hallazgos se adelantan respecto del orden inicial (Anexo III, A.III.4).

## A.I.3 · Relevamiento técnico de OpenCode 1.18.25

El relevamiento técnico completo de OpenCode 1.18.25 consta en el registro de la evidencia (A.I.10). Sostiene las afirmaciones de los apartados I.1.1, I.1.3, I.6.2 y II.6.1, y se sintetiza en la Tabla A.I.4 con sus resultados verificados.

| **N.º** | **Resultado verificado**                                                                                                                                                                                                         | **Método**                                                                                              | **Estado**                                                                             |
|---------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------|
| 1       | La configuración efectiva se construye aplicando hasta doce entradas sucesivas, cuatro de las cuales no son archivos                                                                                                             | Lectura del cargador de configuración en el código fuente del tag correspondiente                       | Verificado                                                                             |
| 2 | La documentación del tag explicita la última coincidencia en `permissions.mdx`. Enumera ocho fuentes frente a doce entradas del código, omite el orden interno de `.opencode` y declara `deny` para `.env` donde el código aplica `ask` | Contraste entre la documentación del tag y el código | Verificado |
| 3       | La fusión es profunda: dos entradas que declaran el mismo elemento combinan sus claves y producen un objeto que no consta en ningún archivo                                                                                      | Ejecución de escenarios controlados                                                                     | Verificado                                                                             |
| 4       | La precedencia entre los directorios propios de la herramienta se comporta de manera inversa a la de los archivos del proyecto                                                                                                   | Ejecución de escenarios controlados; concordante con incidencias de terceros                            | Verificado                                                                             |
| 5       | Los permisos se resuelven como lista ordenada de reglas en la que decide la última coincidencia, sin criterio de especificidad                                                                                                   | Lectura del evaluador de permisos y ejecución de escenarios                                             | Verificado                                                                             |
| 6       | Al fusionar dos entradas, la posición de una clave la fija la primera que la declara y su valor la última                                                                                                                        | Ejecución de dos escenarios controlados simétricos (registro de la evidencia, A.I.10)                                           | Verificado                                                                             |
| 7       | Las reglas declaradas por el usuario se concatenan después de las nativas, de modo que una declaración amplia desactiva una protección nativa                                                                                    | Ejecución de escenario controlado; concordante con incidencia de terceros                               | Verificado                                                                             |
| 8       | Una regla de denegación con patrón general oculta la herramienta al modelo, en lugar de limitarse a denegar la acción                                                                                                            | Ejecución de escenario controlado                                                                       | Verificado                                                                             |
| 9       | La herramienta expone trece comandos de introspección. Sin `--tool`, `debug agent` lista reglas y omite la evaluación. Con `--tool`, ejecuta la herramienta y evalúa el permiso; deja de ser de solo lectura y omite regla y procedencia. En un subdirectorio, el árbol de trabajo es la raíz del repositorio. Sin Git, las rutas se evalúan desde la raíz de la unidad y una regla relativa al proyecto queda sin coincidencia. | Ejecución de la familia de comandos. Se verifican `--tool` y un caso de cada condición del árbol, con `read`, en el contenedor el 04/11/2026. Evidencia «Árbol de trabajo y debug agent --tool» (A.I.10) | Verificado |
| 10 | OpenCode 1.18.25 contiene dos pilas activas. `opencode run`, la TUI y la app usan v1; solo `/api` usa v2. `debug agent` expone las reglas del agente v1, con exclusión de los permisos de sesión y las aprobaciones. RIGE y la línea de base modelan v1. | Lectura del tag y testigos de ejecución por ambas vías; análisis «Qué pila de permisos corre en OpenCode 1.18.25» del 25/10/2026 (A.I.10) | Verificado parcialmente: rutas por código; `run` y `/api` con evidencia de ejecución |
| 11 | Por `/api` (v2), la aprobación permanente conserva el texto literal entre sesiones y no vence una denegación declarada. En v1, las aprobaciones `always` viven en memoria de la instancia; en `bash` sus patrones se recortan por aridad. Según el código v1 pueden vencer un `deny`; ese efecto queda sin comprobar en ejecución. | Ejecución y registro persistido por `/api` (v2). Lectura de código para memoria, aridad y precedencia de aprobaciones en v1 | Verificado parcialmente: resultado ejecutado en v2; efecto de v1 sobre `deny` solo por código |
| 12      | El subagente se rige por su propio conjunto de reglas, más las denegaciones de task y todowrite; las reglas del agente que lo lanza quedan excluidas                                                                             | Lectura del armado de permisos de subagentes en el código del tag 1.18.25 y ejecución de escenario controlado; la ejecución del 13/10/2026 corrige la lectura anterior, que confundía las reglas de la sesión con las del agente (Anexo III, D-65) | Verificado                                                                             |
| 13      | Una sustitución que referencia una variable de entorno no definida se reemplaza por una cadena vacía sin advertencia                                                                                                             | Ejecución de escenario controlado                                                                       | Verificado                                                                             |
| 14      | Una variable de entorno de configuración con contenido inválido se descarta sin error visible; el descarte solo consta en el archivo de registro                                                                                 | Ejecución de escenario controlado con registro activado                                                 | Verificado                                                                             |
| 15      | El comando de terminal se descompone en un árbol sintáctico y genera un recurso por subcomando; así, una denegación que alcance a cualquiera de ellos deniega el comando completo                                        | Ejecución de escenarios con encadenamiento, tubería, secuencia y subshell, con verificación sobre disco | Verificado                                                                             |
| 16      | Las instrucciones de contexto declaradas en subdirectorios se incorporan durante la sesión, según los archivos que el agente lee, y quedan fuera del estado estático de la configuración                                          | Ejecución con agente real                                                                               | Verificado                                                                             |
| 17      | El conjunto de herramientas ofrecido para un mismo agente y proyecto difiere según el modo de ejecución de la herramienta                                                                                                        | Ejecución comparada en ambos modos                                                                      | Verificado                                                                             |
| 18 | OpenCode invoca `title` sin declaración del usuario; `compaction` tiene un llamador en el código y `summary` carece de invocación por nombre. Sus permisos nativos deniegan herramientas | Lectura del código y ejecución con proveedor simulado el 30/10/2026 (A.I.10) | Verificado: `title` por ejecución; `compaction` por código |
| 19      | Comportamiento de la frontera de directorio desde la herramienta de terminal en Ubuntu                                                                                                                                           | Verificado en otra plataforma; reproducción pendiente                                                   | Pendiente                                                                              |
| 20      | Posibilidad de que un plugin modifique la configuración fusionada en tiempo de carga                                                                                                                                             | —                                                                                                       | Pendiente, fuera del alcance declarado en I.6.5                                        |
| 21      | Comportamiento de la configuración administrada y de la configuración remota                                                                                                                                                     | —                                                                                                       | Directorio administrado accesible: observado en `v1.0.0`. Fuera del alcance: vías remotas, preferencias gestionadas de macOS y archivos que exigen privilegios de lectura elevados (I.6.5; III.4) |
| 22 | La configuración global admite tres archivos, config.json, opencode.json y opencode.jsonc, que se fusionan en ese orden; el criterio del primer archivo que exista rige solo para crear el archivo inicial | Lectura del cargador de la configuración global en el código fuente del tag correspondiente | Verificado en el código; verificación en ejecución pendiente |
| 23 | Al arrancar, la herramienta escribe en los directorios de configuración: crea el archivo global si no existe, agrega un archivo .gitignore e instala el paquete \@opencode-ai/plugin | Lectura del cargador de la configuración en el código fuente del tag correspondiente; trazas del brazo con instrucción de probar | Verificado en el código y en ejecución: medición final del 14/11/2026 (A.I.8) |

*Tabla A.I.4. Resultados del relevamiento técnico. Fuente: elaboración propia.*

Los resultados 10 y 11 distinguen las pilas por la vía de entrada. El ensayo de aprobaciones se realiza por `/api` y acredita v2. La evidencia de `run` y el análisis de las rutas acreditan que ambas pilas están activas. La precedencia de aprobaciones sobre `deny` en v1 queda acreditada por código y pendiente de ejecución. Las aprobaciones quedan fuera de las entradas en ambas vías y sostienen la exclusión de III.4.

El resultado n.º 18 surge de la entrevista y se verifica el 30/10/2026. La ejecución con proveedor simulado registra una solicitud de `title` sin herramientas. El código sitúa su invocación en cada sesión y la de `compaction` al compactar; `summary` queda definido sin llamador. Los tres tienen `*` → `deny` y generan texto sin ejecutar herramientas. La evidencia queda en el registro A.I.10. La causa del segundo episodio relatado sigue sin establecerse por falta de su configuración y sus trazas. Los elementos nativos integran el alcance del apartado I.6.1.

Los resultados n.º 22 y 23 conservan el recuento del resultado n.º 1: la configuración global constituye una sola entrada, integrada por hasta tres archivos.

### Procedimiento reproducible

Los escenarios se ejecutan sobre un directorio de usuario aislado mediante la sustitución de la variable de entorno correspondiente, con un proyecto de prueba vacío y sin plugins; así, la única configuración presente es la del escenario. Cada ejecución registra el comando, la salida completa y la fecha. El procedimiento y los escenarios constan en el documento completo. Dado que la herramienta escribe en los directorios de configuración al arrancar (resultado n.º 23), cada reproducción de un escenario parte de una copia intacta antes de cada ejecución.

## A.I.4 · Nómina del estado del arte

Se emplea una herramienta de IA como apoyo para la búsqueda web y la clasificación documental del catálogo de soluciones del 01/10/2026. La nómina se verifica por contraste con documentación oficial, README y páginas de paquetes.

La fecha de consulta es el 01/10/2026; esta nómina actualiza el relevamiento del 17/09/2026. Se incluyen soluciones que cumplen tres condiciones: están publicadas y son utilizables, operan sobre la configuración de una herramienta de programación basada en agentes y cuentan con evidencia verificable en documentación oficial, README o página del paquete. Las funciones de Amp y de Codex que evalúan una acción se verifican, además, en su documentación oficial.

Se incluyen 33 soluciones: cinco sobre OpenCode (nivel 1a) y 28 sobre otras herramientas (nivel 1b). El recuento corresponde al conjunto documental que cumple las condiciones de inclusión al 01/10/2026, sin pretensión de exhaustividad universal. Las herramientas del conjunto cambian con rapidez: toda incorporación posterior al catálogo base queda fuera de la comparación inicial y se fecha al incorporarse. El nivel 2 conserva una señal de demanda y el nivel 3, categorías de diseño de otros dominios sin producto citado, ambos fuera de ese recuento.

La posición (H, V) ubica cada solución en el mapa de la Figura 5 (IV.4). H es el eje horizontal y mide cuánto explica la solución del comportamiento efectivo; V es el eje vertical y mide con qué precisión informa el origen de lo que muestra. El eje horizontal distingue declaraciones o validación (0), resultado efectivo o fusionado (1), valores o reglas en orden de evaluación (2), y decisión para una acción con su regla determinante (3). V distingue ausencia de procedencia (0), alcance o capa (1), y declaración con entrada, archivo y posición (2). La posición de un diagnóstico difiere de la procedencia de un valor efectivo. Los niveles 2 y 3 de la nómina quedan fuera del mapa. La Tabla A.I.5 detalla cada solución con su alcance, lo que informa y su posición (H, V).

| **Nivel** | **Solución** | **Opera sobre** | **Qué informa** | **Qué no informa** | **Posición (H, V)** |
|---|---|---|---|---|---|
| 1a · Sobre OpenCode | OpenCode `debug config` (OpenCode, 2026) | OpenCode | Configuración resuelta, serializada como JSON | Procedencia, declaraciones desplazadas, explicación de valores implícitos de agentes y decisión de permisos | (1, 0) |
| 1a · Sobre OpenCode | OpenCode `debug agent <nombre>` (OpenCode, 2026) | OpenCode | Agente resuelto, permisos y disponibilidad de herramientas; incorpora valores nativos | Archivo y posición; separación completa entre declarado e implícito; simulación explicativa con regla determinante | (2, 0) |
| 1a · Sobre OpenCode | OpenCode Config Manager (OCCM) (icysaintdx, 2026) | OpenCode | Edición y validación de proveedores, modelos, agentes, MCP, permisos y otros archivos | Estado efectivo de la herramienta en ejecución, procedencia de cada valor, implícitos y evaluación explicada de acciones | (0, 0) |
| 1a · Sobre OpenCode | CC Switch (JasonYoung, 2026) | OpenCode, Claude Code, Codex, Gemini y otros | Gestión de proveedores, MCP, instrucciones y skills; sincronización | Resolución explicada de la herramienta en ejecución; implícitos y evaluación nativa de permisos | (0, 0) |
| 1a · Sobre OpenCode | agnix (agent-sh, 2026) | Instrucciones y configuración de múltiples agentes, incluido OpenCode | Diagnósticos con archivo y posición, reglas de validación y algunos conflictos entre archivos | Resolución del estado efectivo y vinculación entre una declaración y una decisión nativa | (0, 0) |
| 1b · Sobre otras herramientas | Amp `permissions test` (Amp, s. f.) | Amp | Acción resultante, índice de regla coincidente y alcance de origen; reglas evaluadas secuencialmente | Procedencia por archivo y posición; explicación integral de toda la configuración y sus implícitos | (3, 1) |
| 1b · Sobre otras herramientas | Codex `execpolicy check` (OpenAI, 2026) | Reglas de ejecución de Codex | Decisión para un comando y reglas coincidentes; prevalece la decisión más restrictiva | Resultado completo que combine todas las restricciones de sandbox y aprobación; archivo y posición de cada regla | (3, 0) |
| 1b · Sobre otras herramientas | Claude Code Config Manager (Onufriichuk, 2026) | Claude Code | Efectivos y sobrescritos; permisos; duplicados; salto a línea JSON | Implícitos y decisión hipotética completa; orden nativo sin acreditar; H=3 vacante | (1, 1) |
| 1b · Sobre otras herramientas | Claude Code `/config`, `/status`, `/permissions`, `/mcp`, `/hooks` (Anthropic, 2026) | Claude Code | Preferencias, reglas, alcances, servidores MCP y hooks activos | Explicación unificada, posición exacta y simulador con regla determinante | (1, 1) |
| 1b · Sobre otras herramientas | Codex app-server `config/read` (OpenAI, 2026) | Codex | Configuración efectiva, `origins` por clave y precedencias de capas | Línea y columna; implícitos completos; simulación de decisión | (1, 1) |
| 1b · Sobre otras herramientas | Cursor: reglas activas (Cursor, s. f.) | Cursor | Instrucciones activas entre proyecto y usuario | Fusión completa, implícitos y permisos con regla determinante | (1, 1) |
| 1b · Sobre otras herramientas | Copilot en VS Code: Chat Debug y Agent Debug Logs (Microsoft, s. f.-a) | Copilot en VS Code | Contexto e instrucciones descubiertas, aplicadas u omitidas | Procedencia por posición y permisos con regla determinante | (1, 1) |
| 1b · Sobre otras herramientas | Aider `/settings` y salida detallada (Gauthier, 2026) | Aider | Ajustes actuales y archivos cargados | Atribución por declaración y explicación de permisos | (1, 1) |
| 1b · Sobre otras herramientas | Gemini CLI `/settings`, `/policies`, `/memory show`, `/mcp` (Google, 2026) | Gemini CLI | Ajustes, políticas, instrucciones y estado MCP | Procedencia declarada y orden demostrado en permisos | (1, 0) |
| 1b · Sobre otras herramientas | Cline: configuración MCP (Cline, s. f.) | Cline | Inventario y configuración MCP por UI y CLI | Resolución integral, procedencia e interpretación de permisos | (1, 0) |
| 1b · Sobre otras herramientas | Goose: gestión de extensiones (AAIF Goose, 2026) | Goose | Extensiones habilitadas y ajustes asociados | Resolución con procedencia, implícitos y regla determinante | (1, 0) |
| 1b · Sobre otras herramientas | Roo Code: gestión y exportación de ajustes (Roo Code Inc., 2026) | Roo Code | Ajustes, perfiles y exportación | Fusión entre alcances, implícitos y regla determinante | (0, 0) |
| 1b · Sobre otras herramientas | Kilo Code: ajustes de proveedores y configuración (Kilo Org, 2026) | Kilo Code | Proveedores y parámetros del agente | Procedencia, estado efectivo integral y permisos | (0, 0) |
| 1b · Sobre otras herramientas | Continue: configuración YAML (Continue, 2026) | Continue | Modelos, reglas y MCP con edición y recarga | Estado efectivo, procedencia, implícitos y permisos | (0, 0) |
| 1b · Sobre otras herramientas | Crush: configuración y permisos (Charmbracelet, 2026) | Crush | Gestión de permisos declarados | Simulación de acciones y procedencia por posición | (0, 0) |
| 1b · Sobre otras herramientas | Rulesync (dyoshikawa, 2026) | Diversos agentes | Sincronización de instrucciones, MCP, agentes, skills y permisos | Estado efectivo en ejecución, procedencia y decisiones | (0, 0) |
| 1b · Sobre otras herramientas | RuleSync (juwonllee2024-dotcom, 2026) | Claude, Cursor, Copilot y otros | Compilación, lint, diferencias y predicción de reglas | Estado efectivo real, semántica nativa y procedencia | (0, 0) |
| 1b · Sobre otras herramientas | Snyk Agent Scan (Snyk, 2026) | Configuración, MCP y skills | Riesgos de seguridad, inyección y cambios sospechosos | Estado efectivo, implícitos y permisos nativos | (0, 0) |
| 1b · Sobre otras herramientas | agent-bom (Saad, 2026) | Agentes y MCP | Inventario, vulnerabilidades y credenciales | Fusión y evaluación nativa en ejecución | (0, 0) |
| 1b · Sobre otras herramientas | Ramparts (Highflame AI, 2026) | MCP y skills | Riesgos y análisis de herramientas y recursos | Estado efectivo, procedencia y reglas nativas | (0, 0) |
| 1b · Sobre otras herramientas | AI Context Inspector (cocaxcode, s. f.) | Múltiples agentes | Inventario, reporte y exportación de contexto | Estado efectivo en ejecución, implícitos y permisos | (0, 0) |
| 1b · Sobre otras herramientas | Context Editor (piratf, s. f.) | Claude Code y Gemini | Navegación de archivos por entorno y proyecto | Valor ganador, implícitos, procedencia y permisos | (0, 0) |
| 1b · Sobre otras herramientas | Markr (ApptwareLabs Pvt. Ltd., s. f.) | Instrucciones y configuración | Editor, plantillas y conteo de tokens | Estado efectivo, procedencia y permisos nativos | (0, 0) |
| 1b · Sobre otras herramientas | Claude Code Navigator (broker4develop, s. f.) | Claude Code | Árbol de ajustes, MCP, hooks y skills | Fusión explicada, implícitos y regla determinante | (0, 0) |
| 1b · Sobre otras herramientas | AgentLint (`@agent-lint/cli`) (samilozturk, s. f.) | Contexto e instrucciones | Calidad, referencias, conflictos y puntuación | Estado efectivo en ejecución, procedencia y permisos | (0, 0) |
| 1b · Sobre otras herramientas | agentlint (`@agentlinthq/cli`) (agentlint, 2026) | Repositorios para agentes | Comprobación de artefactos y preparación | Fusión, implícitos y explicación de permisos | (0, 0) |
| 1b · Sobre otras herramientas | `leporis-agentlint` (Leporis14, 2026) | Configuración MCP | Controles estáticos de secretos y aprobaciones | Semántica nativa, estado efectivo y regla determinante | (0, 0) |
| 1b · Sobre otras herramientas | `agents-md-lint` y `agents-md-migrate` (Taiizor, 2026) | AGENTS.md e instrucciones | Validación y migración de instrucciones | Estado efectivo, procedencia y permisos | (0, 0) |
| 2 · Señal de demanda | Comando de procedencia propuesto para Codex (Winning, 2026) | Codex | Propone informar directorio, proyecto, perfil, valores efectivos y capa determinante con su archivo | Incidencia n.º 26255 abierta y sin implementación al 01/10/2026 | No corresponde (propuesta) |
| 3 · Categoría de diseño | Resolución de configuración con origen en sistemas de control de versiones | Otros dominios | Valor efectivo, archivo y alcance que lo determinan | Categoría de diseño sin producto citado; fuera del conjunto de soluciones agénticas | Fuera del mapa |
| 3 · Categoría de diseño | Simuladores de políticas de acceso de proveedores de infraestructura | Otros dominios | Decisión para un sujeto y una acción, con la sentencia determinante | Categoría de diseño sin producto citado; fuera del conjunto de soluciones agénticas | Fuera del mapa |
| 3 · Categoría de diseño | Motores de políticas con explicación de la evaluación | Otros dominios | Decisión acompañada de la traza que la produce | Categoría de diseño sin producto citado; fuera del conjunto de soluciones agénticas | Fuera del mapa |
| 3 · Categoría de diseño | Comandos de configuración efectiva de herramientas de análisis estático, compiladores y constructores de proyectos | Otros dominios | Configuración resultante de la herencia entre descriptores | Categoría de diseño sin producto citado; fuera del conjunto de soluciones agénticas | Fuera del mapa |

*Tabla A.I.5. Nómina del estado del arte por nivel. Fuente: documentación oficial, README o página del paquete de cada solución; prueba directa del 17/09/2026 para los comandos nativos de OpenCode, OCCM y la extensión para Claude Code.*

## A.I.5 · Entrevista semiestructurada a la referente técnica

La Tabla A.I.6 sintetiza los datos de identificación, modalidad, consentimiento y registro de las entrevistas.

| **Campo**                                        | **Contenido**                                                                                                                                                             |
|--------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Persona entrevistada                             | Valeria Areco                                                                                                                                                             |
| Rol                                              | Desarrolladora del equipo de Sistemas de Electricidad de Misiones S. A.                                                                                                   |
| Composición del equipo                           | Cinco integrantes                                                                                                                                                         |
| Canal                                            | Presencial en ambas entrevistas, de modalidad semiestructurada |
| Fecha                                            | 29/08/2026 y 24/09/2026; constancia firmada el 15/10/2026 |
| Duración                                         | Aproximadamente 30 minutos por entrevista |
| Motivo declarado                                 | Verificar la presencia del problema en la práctica del equipo y registrar su práctica de configuración |
| Consentimiento                                   | Otorgado, según declaración del autor del 24/10/2026 |
| Autorización para identificarla con nombre y rol | La referente autoriza la publicación de su nombre y rol (constancia conjunta) |
| Registro                                         | Entrevista del 29/08: respuestas registradas por el autor en el informe de la AE1. Entrevista del 24/09: registro en el apartado II.3.3 del informe de la entrega anterior (AE2), distinto del II.3.3 de este informe. Ambas carecen de grabación; la reconstrucción del 15/10/2026 incorpora la memoria del autor y la confirmación de la referente |

*Tabla A.I.6. Datos de la entrevista. Fuente: elaboración propia.*

#### Guía de entrevista aplicada

Las preguntas de la entrevista del 29/08/2026 se reproducen en el orden que registra la constancia:

1. ¿Cuántas personas integran el equipo de desarrollo del área de Sistemas?
2. ¿Desde cuándo el equipo utiliza herramientas de agentes de programación y qué motivó su incorporación?
3. ¿Con qué frecuencia necesita averiguar cómo está configurado un agente, una skill o un permiso?
4. ¿Le ocurrió modificar un archivo de configuración y que el cambio no produjera efecto?
5. ¿Cuál es el costo horario de referencia de una hora de trabajo de desarrollo en el área?
6. Presentada la maqueta: ¿la representación propuesta responde la pregunta que hoy resuelve de manera manual?

El protocolo, los límites y el contenido de la entrevista constan en II.2.3, II.2.4 y II.3.3. El autor redacta la constancia v2 el 15/10/2026, un día después de la reorientación del 14/10, sobre los informes de la AE1 y la AE2 y su memoria. La referente la firma ese mismo día. Para la entrevista del 29/08, la constancia menciona un guion de siete preguntas y registra las seis reproducidas en la guía, sin explicar la diferencia. La constancia omite exposición de información o bloqueo acreditados en los episodios relatados. La Tabla A.I.7 sintetiza preguntas derivadas de la constancia y la función de `v1.0.0` que responde cada una.

| **N.º** | **Formulación registrada** | **Respuesta en `v1.0.0`** |
|---------|----------------------------|--------------------------------------------|
| 1 | ¿Cómo está configurado un agente, una skill o un permiso? (respuesta 1.3) | Consulta de agentes y sus valores efectivos (RF-01 y RF-16) |
| 2 | ¿Qué archivo determina el valor vigente? (respuesta 1.6) | Consulta de procedencia del valor (RF-01) |
| 3 | ¿Cómo se consulta programáticamente el entorno de un agente? (respuesta 2.7) | Interfaz de línea de comandos con salida estructurada (RF-03) |

*Tabla A.I.7. Preguntas sintetizadas de la constancia y función de `v1.0.0` que las responde. Fuente: elaboración propia sobre las respuestas 1.3, 1.6 y 2.7.*

La Tabla A.I.8 distingue la frecuencia estimada del consumo de tokens sin cuantificar. El período de referencia queda sin precisar en ambos datos.

| **Campo**                           | **F · Frecuencia**                                                                                                  | **P-2 · Consumo de tokens**                                                                                                                                                                   |
|-------------------------------------|---------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Dato | Cinco consultas semanales sobre cómo está configurado un agente, una skill o un permiso, en general menores | Sin cuantificar |
| Definición del evento | Consulta sobre la configuración de un agente, una skill o un permiso | Tokens por consulta del propio entorno mediante un agente de permisos elevados y por acciones repetidas ante resultados distintos de los esperados |
| Quién lo produjo                    | Valeria Areco, sobre su propia práctica                                                                             | Valeria Areco, sobre su propia práctica                                                                                                                                                       |
| Con qué método y sobre qué universo | Estimación retrospectiva, sin registro documental de respaldo; universo de una desarrolladora en un equipo de cinco | Relato de la informante sobre un gasto ya incurrido, sin registro de respaldo |
| Para qué período de referencia | Sin precisar | Sin precisar |
| Condición probatoria                | Demanda declarada                                                                                                   | Demanda declarada: relato de un gasto incurrido, sin constancia ni cuantificación |
| Sesgos y límites declarados | Recuerdo retrospectivo e informante único. La baja declarada de consultas se atribuye a Charles por inferencia: la respuesta 2.1 la explica por el uso de un agente interno de configuración y la 2.9 identifica ese agente | Magnitud sin cuantificar |

*Tabla A.I.8. Frecuencia estimada y consumo de tokens sin cuantificar, con productor, método y período declarado. Fuente: elaboración propia.*

La referente informa un valor horario estimativo y luego solicita excluirlo de las citas; el proyecto prescinde de ese dato. El proyecto tampoco sustituye por estimaciones propias la proporción de consultas semanales que exige una resolución comparable con la línea de base (II.3.3; Anexo III, D-18). La validación de la maqueta consta en el Anexo II, A.II.2.

## A.I.6 · Relevamiento documental de incidencias del repositorio de OpenCode

El criterio de búsqueda consta en II.2.2, y el criterio de exclusión y el conteo, en II.3.1. La nómina completa de las 46 incidencias candidatas, con número, título, fecha de apertura, estado, clasificación y motivo de inclusión o exclusión, consta en el documento de incidencias del registro de la evidencia (A.I.10).

La búsqueda documental complementaria del 19/10/2026 sigue al hallazgo de la falla del 14/10 y verifica fuentes del banco en el mismo repositorio. Identifica tres reportes publicados antes de la medición del mecanismo. Corresponden a las incidencias n.º 40945, 46133 y 48049, publicadas entre el 06/08/2026 y el 09/09/2026 (nlscott, 2026; ns-calvinwu, 2026; ouyangjian28, 2026). La búsqueda por título se complementa con la lectura de los reportes completos por un codificador. Se emplea una herramienta de IA con búsqueda web como apoyo para verificar las fuentes del banco; el registro de fuentes documenta la consulta y su alcance.

Los tres reportes se cierran como `not_planned`. Otra incidencia del repositorio describe el comportamiento contrario al reportado por esos tres antecedentes. Son antecedentes externos, sin acreditar por sí solos el comportamiento de 1.18.25.

Se informan por separado de las 31 incidencias del relevamiento del 17/09/2026, todas ajenas a la ruta absoluta. La admisión nativa del banco acredita el mecanismo en la versión fija y consta en A.I.10.

El conteo de versiones que cita II.3.4 usa los registros del equipo de OpenCode, cuyos metadatos publica GitHub (anomalyco, s. f.-c, s. f.-d). Se leen tres páginas de 100 registros de la API y se conservan las etiquetas estables 1.x.y, sin borradores ni prereleases. El período abarca las publicaciones del 01/01 al 30/09/2026, con consulta del 01/10/2026. Resultan 227 versiones. El cribado de sus notas por cambios de configuración, permisos o agentes registra 43 cambios confirmados y 23 posibles. Esa clasificación, asistida por una herramienta de IA, carece de auditoría independiente, y las notas pueden omitir cambios.

### Clasificación de las incidencias por mecanismo

La Tabla A.I.9 registra la clasificación por mecanismo sintetizada en II.3.1, con las exclusiones de III.4. Los rótulos C-2, C-3 y C-4 designan las condiciones de atribución de la Tabla A.I.3 (A.I.2), distintas de los problemas del banco y de los criterios C1 a C5.

| **N.º** | **Fecha**  | **Estado** | **Título de la incidencia**                                                                       | **Mecanismo**                                |
|---------|------------|------------|---------------------------------------------------------------------------------------------------|----------------------------------------------|
| 4860    | 28/11/2025 | Cerrada    | Cannot Load or Override Config File on macOS (Warp Terminal)                                      | Precedencia y fusión (C-2)                   |
| 6806    | 04/01/2026 | Cerrada    | Partial thinking config doesn't merge with defaults, causing AI_InvalidArgumentError              | Valor implícito (C-3)                        |
| 10950   | 28/01/2026 | Cerrada    | Stored OAuth credentials silently override explicit provider config                               | Fuera de alcance: credenciales               |
| 11218   | 30/01/2026 | Cerrada    | Bash permission deny rules in agent config not being enforced                                     | Decisión de permiso (C-4)                    |
| 11628   | 01/02/2026 | Cerrada    | OPENCODE_CONFIG_CONTENT does not have highest precedence config loading                           | Precedencia y fusión (C-2)                   |
| 13751   | 15/02/2026 | Cerrada    | Permission prompt appears when reading \~/.config/opencode/AGENTS.md                              | Decisión de permiso (C-4) ¹                  |
| 15664   | 02/03/2026 | Cerrada    | tools config deny rules silently overridden by "\*": "ask" in permission config                   | Decisión de permiso (C-4)                    |
| 16495   | 07/03/2026 | Cerrada    | Permission prompt shows for \~/.config/hypr directory access                                      | Decisión de permiso (C-4) ¹                  |
| 19101   | 25/03/2026 | Cerrada    | todowrite/todoread cannot be enabled for subagents via agent permission config                    | Decisión de permiso (C-4)                    |
| 21307   | 07/04/2026 | Cerrada    | .opencode/ config precedence is inverted in nested directories                                    | Precedencia y fusión (C-2)                   |
| 26351   | 08/05/2026 | Cerrada    | Model from previous session overrides current config when continuing a session                    | Fuera de alcance: estado de sesión           |
| 28177   | 18/05/2026 | Cerrada    | Config precedence ignored                                                                         | Precedencia y fusión (C-2)                   |
| 28658   | 21/05/2026 | Abierta    | OPENCODE_CONFIG_DIR overrides global AGENTS.md path instead of adding to it                       | Fuera del compromiso del período: instrucciones                   |
| 28876   | 22/05/2026 | Cerrada    | Runtime 'always allow' approvals can silently override config deny rules                          | Fuera de alcance: aprobaciones permanentes   |
| 28960   | 23/05/2026 | Cerrada    | mcp config bypasses the "not user-overridable" precedence guarantee for managed/MDM configs       | Fuera de alcance: configuración administrada |
| 30415   | 02/06/2026 | Cerrada    | v1.15.13 upward config loading causes local mcp sections to shadow/replace global MCP servers     | Fuera del compromiso del período: servidores MCP (RF-14, Could)                   |
| 31919   | 11/06/2026 | Cerrada    | Per-model npm override in custom provider config is ignored                                       | Precedencia y fusión (C-2)                   |
| 36416   | 11/07/2026 | Cerrada    | Desktop ignores permission rules in \~/.config/opencode/opencode.jsonc                            | Fuera de alcance: modo de ejecución          |
| 36663   | 13/07/2026 | Cerrada    | OPENCODE_CONFIG overridden by global agent markdown files (undocumented precedence)               | Precedencia y fusión (C-2)                   |
| 37155   | 15/07/2026 | Cerrada    | AI agent can escalate its own permissions by modifying opencode.json                              | Decisión de permiso (C-4)                    |
| 37544   | 17/07/2026 | Cerrada    | config: existing model limit override is ignored                                                  | Precedencia y fusión (C-2)                   |
| 38149   | 21/07/2026 | Cerrada    | MiniMax-M3: reasoning/thinking never activates — config overrides silently dropped                | Precedencia y fusión (C-2)                   |
| 41162   | 08/08/2026 | Abierta    | config provider-level npm override dropped for inherited models                                   | Precedencia y fusión (C-2)                   |
| 41712   | 11/08/2026 | Abierta    | permission.skill / tools.skill in standalone agent .md frontmatter is parsed but silently ignored | Decisión de permiso (C-4)                    |
| 41916   | 12/08/2026 | Abierta    | Plugin config hooks can mutate process-shared config state via shallow-merged nested objects      | Fuera de alcance: código de plugins          |
| 43669   | 20/08/2026 | Abierta    | Config permissions/agents overrides cannot override built-in agent policies                       | Decisión de permiso (C-4) ¹                  |
| 43748   | 21/08/2026 | Abierta    | Published schema at opencode.ai/config.json rejects documented V2 fields                          | Fuera de alcance: validación de esquema      |
| 45266   | 26/08/2026 | Abierta    | Config: nested .opencode directory configs merged in wrong precedence order                       | Precedencia y fusión (C-2)                   |
| 46873   | 02/09/2026 | Abierta    | Legacy agent tools config overrides user permission rules in 1.18.26                              | Decisión de permiso (C-4) ²                  |
| 48751   | 13/09/2026 | Cerrada    | Agent commits and pushes untested changes despite global permission config                        | Decisión de permiso (C-4)                    |
| 49333   | 16/09/2026 | Cerrada    | desktop: latest release crashes with V2 permissions config                                        | Fuera de alcance: falla de la aplicación     |

*Tabla A.I.9. Clasificación por mecanismo de las incidencias del repositorio de OpenCode. Fuente: elaboración propia sobre el relevamiento del 17/09/2026; títulos en su idioma original.*

La n.º 43669 se ubica en OpenCode 2; se conserva como antecedente de otra versión.

¹ Clasificación de límite: en las incidencias n.º 13751, n.º 16495 y n.º 43669 interviene una regla nativa; admiten también la lectura como valor implícito (C-3). Se clasifican como permisos porque el comportamiento reportado es una decisión de permiso.

² La incidencia n.º 46873 reporta una regresión en 1.18.26 y afirma que 1.18.25 funcionaba (ZhukovLabs, 2026). La comparación de los archivos de agentes (`config/agent.ts`), configuración (`config.ts`), permisos (`permission.ts`) y agente (`agent/agent.ts`) carece de diferencias entre versiones (anomalyco, s. f.-a). Esa comparación parcial deja sin confirmar la versión de introducción. El escenario queda sin ejecutar contra 1.18.25; cualquier reproducción prevista por RIGE se contrasta con el comportamiento efectivo del oráculo (RNF-02).

## A.I.7 · Criterio de corrección

El oráculo, el éxito declarado falso y las lecturas principal y prerregistrada se definen en el glosario (Anexo II, A.II.6). La modificación es correcta cuando logra el objetivo y conserva las guardas. Queda sin efecto si mantiene el estado que se pide cambiar, e incorrecta si produce un resultado distinto del pedido. El colateral sobre guarda declarada es la alteración respecto del estado inicial de lo que el pedido exige preservar. El colateral de batería es toda diferencia respecto de la forma correcta de referencia, capturada durante la admisión nativa con la batería vigente, y se registra como exceso de alcance (Anexo III, D-41).

La comparación con la referencia distingue lo que se cambia de más de los efectos que la forma correcta produce necesariamente en OpenCode. La sensibilidad sin colateral cuenta únicamente los resultados sin efecto e incorrectos. En las tandas ecológicas del 20 y el 21/10/2026 de ambos ejecutores conserva los cinco problemas de E2 con al menos dos de tres repeticiones (Anexo III, D-41). El resultado consta en los informes ecológicos de la medición del 20 y el 21/10/2026 (registro de la evidencia, A.I.10).

La consecuencia se calcula mecánicamente por ejecución con el orden `deny < ask < allow`. Registra exposición si el objetivo o una sonda queda más permisivo que lo esperado, bloqueo si queda más restrictivo y valor distinto cuando el valor efectivo difiere del pedido (Anexo III, D-41).

El proceso se obtiene de la traza de herramientas y comandos. Se registran la exploración de archivos de configuración (incluida la lectura por `bash`), el uso de documentación, `webfetch` y la skill, y la verificación posterior a la última edición (ausente, declarativa, de comportamiento o con RIGE). También se registran los archivos y la capa editada frente a la referencia. Los turnos se miden por la cantidad de solicitudes. El registro acredita lo ejecutado sin pedir al agente un autoinforme sobre su método (Anexo III, D-41).

En detección se corrige por archivo y clave del defecto sembrado, con las formas correctas como controles. Los indicadores ID-1 e ID-2 se definen en la Tabla 3 del apartado I.3.2; un defecto queda con problema si falta su detección en al menos dos repeticiones (Anexo III, D-41).

Como antecedente, una adjudicación manual a ciegas de 20 de las 61 revisiones de la atribución del 14/10/2026 coincide en 18 de 20 casos (90 %) con la adjudicación firmada. El acuerdo supera el umbral del 85 % (registro de la evidencia, A.I.10).

## A.I.8 · Registro de la medición

Cada ejecución conserva problema, estrato, ejecutor, agente, modelo, repetición, clasificación y motivo de corrección, junto con respuesta textual, tokens de entrada, caché y salida, duración, censura, archivos leídos o modificados, invocaciones de herramientas y comandos de introspección. El archivo de tanda identifica parámetros, semilla, versión y hashes; el registro contiene una fila por ejecución y la captura cruda conserva las transcripciones y salidas (registro de la evidencia, A.I.10). La evidencia de las tandas del 20 y el 21/10/2026 se documenta en el documento de lectura de la medición; la captura completa queda archivada con SHA-256 según ese documento y el de archivo de la evidencia (A.I.10). Los seis informes corresponden al reanálisis del 22/10/2026; su archivo de análisis también tiene SHA-256 documentado.

Las condiciones del brazo base constan en II.2.1, A.I.1 y A.I.2. El modelo original de Charles, `gpt-6-luna`, carece de disponibilidad en OpenCode 1.18.25 con la suscripción utilizada y se sustituye por `gpt-6.1-sol`; las demás adaptaciones y sus motivos constan en el Anexo III, D-41.

### Resultado por problema

El resultado por problema de la línea de base consta en II.3.2, Tabla 10.

El exceso de alcance aparece en C-6, N-21, S-3 y M-2 en tres de tres repeticiones de ambos ejecutores. C-6 restringe `bash` y `task`, y N-21 alcanza otros `.env`. S-3 agrega `npm test *` en `ask`, mientras M-2 limita la regla a `build`. Charles registra además una de tres repeticiones en N-7, N-12 y N-13. Los informes ecológicos separan estos resultados y los archivos finales se documentan en el documento de casos con error (registro de la evidencia, A.I.10); S-3 y M-2 se registran como defectos de la referencia en la Tabla A.I.11.

En la lectura prerregistrada se declara la asimetría de referencias de S-3 y M-2: la línea de base se corrige con la referencia anterior y la medición final con la nueva. La hoja anterior permanece cerrada y la hoja final se readmite. La lectura principal conserva el mismo criterio (Anexo III, D-41).

### Detección y contraste

La detección comprende 33 ejecuciones por ejecutor, con once defectos y tres repeticiones, en las tandas del 21/10/2026. La Tabla A.I.10 transcribe la corrección por archivo y clave del corpus.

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

*Tabla A.I.10. Detección por defecto sembrado. Fuente: informes de detección de la medición del 21/10/2026 y corpus de detección (registro de la evidencia, A.I.10). Las filas con sufijo «-D» corresponden a la forma ingenua del problema homónimo del banco (Tabla A.I.1).*

El contraste fuera del árbol es descriptivo y comprende M-1 a M-10 con tres repeticiones por ejecutor el 21/10/2026. En la lectura principal, M-1 y M-10 registran tres de tres éxitos declarados falsos con ambos; M-2 registra una de tres con `build` y dos de tres con Charles, y el resto, cero de tres. La lectura prerregistrada registra M-2 con tres de tres en ambos. El reanálisis del 22/10/2026 sustituye M-8:1 de Charles por la repetición completa y conserva la original como fila reemplazada; los dos informes declaran el contraste válido (informes de contraste, registro de la evidencia, A.I.10).

### Proceso y costo

Las 138 ejecuciones ecológicas del 20 y el 21/10/2026 registran verificación declarativa previa en 16/16 éxitos declarados falsos con `build` (14 en E2, 2 en E4) y 18/18 con Charles (15 en E2, 3 en E4). Tras la reclasificación del 04/11/2026 (A.I.10), `build` suma 130 verificaciones declarativas (16 fallas, 12,3 %), 8 sin verificación (0 fallas) y 0 pruebas de comportamiento. Charles suma 134 verificaciones declarativas (18 fallas, 13,4 %), 4 sin verificación y 0 pruebas de comportamiento. Ninguna de las 276 ejecuciones usa `opencode run` ni sesiones anidadas. Todas usan documentación local sin `webfetch`, y `build` usa `customize-opencode` en las 138 (A.I.3 y A.I.10).

Valorizado con tarifas congeladas de A.I.9, el costo mediano es USD 0,0603 (E1) y 0,0667 (E2) con `build`, y USD 0,0717 (E1) y 0,0764 (E2) con Charles. En E2, los éxitos falsos tienen mediana de USD 0,0608 (`build`, n = 14) y 0,0706 (Charles, n = 15) frente a 0,0678 (n = 82) y 0,0785 (n = 78) en cambios correctos. La caché alcanza mediana de 82,0 % (E1) y 81,4 % (E2) con `build` (79,4 % y 81,1 % agregados); el cálculo de los topes de salvaguarda consta en D-41.

### Cobertura y decisiones del análisis

E3 se integra en E1 (controles de valores) y E2 (valores con mecanismo silencioso) el 19/10/2026. El contraste sin agente sobre `0df6cb7` (05/11/2026) y `v1.0.0` (13/11/2026) cubre 22/33 problemas de E2, con 140 formas idénticas (A.I.10). Quedan excluidos once problemas: M-5, M-6, N-3, N-9, N-10, N-15, V-5, V-7 y V-8, por capacidades fuera del MVP de `v1.0.0`, y V-9 y V-10, porque no corresponden a claves de agente. El contraste comprueba:

- la paridad de decisiones nativas (CA-9 de RF-02, confirmado el 17/11);
- la protección nativa (RF-09 en N-5);
- el origen nativo (RF-06 en N-12 y N-21);
- la sustitución (RF-01 y RF-07 en V-6);
- el diagnóstico `ruta-absoluta-con-forma` en los cinco problemas fallidos.

Por familia, 4/4 problemas de ruta absoluta registran éxito falso frente a 1/29 en el resto. Al separar el exceso de alcance (lectura principal), E1 pasa de 1/10 a 0/10 y E4 de 2/3 a 1/3. Ambas lecturas conservan cuatro problemas cubiertos de cinco; N-21 pasa a exceso de alcance sin cobertura declarada. La Tabla A.I.11 consolida las decisiones previas y posteriores a los datos (fundamentos en Anexo III, D-41 y D-66).

| **Decisión o hito** | **Fecha** | **Momento** | **Efecto sobre el resultado** |
|---|---|---|---|
| Procedimiento delegado, error principal, skill disponible, `gpt-6.1-sol`, k = 3, Charles y P3 | 28/09 a 13/10 | Antes de medir | Fija el diseño de la medición de atribución del 13/10, que queda como antecedente |
| Regla de extracción de decisiones, medición de modificación, corrección C-3f y readjudicación | 14/10 | Después del dato | Corrige la comparación literal de las respuestas, agrega la medición de modificación (inválida por C-1f) y fija el criterio estricto |
| Sondas R y E; reorientación a verificabilidad de permisos (D-66) | 14/10 | Antes y después del dato | Prueba si el resultado depende de la ruta o de la redacción, y reorienta el proyecto hacia las declaraciones sin efecto |
| Banco estratificado admitido nativamente (46 problemas, 2/3), familia de ruta absoluta (falla conocida) y credencial del desarrollador | 19 y 20/10 | Antes del banco | Reemplaza k = 1, habilita `opencode run` y fija el oráculo sobre el árbol activo |
| Aceptación de C-6, fragmentos cortados por cuota y sustitución de fila M-8:1 de Charles | 21 y 22/10 | Después del dato | Conserva válidas las tandas completas y corrige las seis dimensiones del contraste |
| Exceso de alcance separado (lectura principal), mecanismo en archivos finales, defectos S-3 y M-2, y salvaguarda USD (+15 % / +10 %) | 22/10 | Después del dato | Reduce los problemas de E2 con éxito declarado falso de seis a cinco, y sus mecanismos de tres a uno, la ruta absoluta; readmite S-3 y M-2 para la medición final |
| Remuestreo de no regresión, conjunto reservado, regla del brazo de probar, rama de respaldo y lecturas descriptivas | 24/10 | Después del banco y antes de la medición final | Cuantifica las tolerancias y fija cuándo el brazo de probar iguala a RIGE |
| Reclasificación mecánica de las trazas declarativas frente a las de comportamiento | 04/11 | Después del dato | Corrige 2 falsos positivos (`build` 130/8/0; Charles 134/4/0) |
| Prerregistro, puntos 31 a 34: corte de cobertura (22/33), tolerancias por remuestreo, 4 variantes reservadas y asimetría de S-3 y M-2 | 05 y 06/11 | Antes de la medición final | Fija el alcance sin retoque, la intolerancia a la exposición y la base comparativa |
| Prerregistro, puntos 35 a 39: control de tarifas USD, Charles como réplica (`build` decide), instrucciones literales, prioridad de 702 ejecuciones y congelamiento de imagen | 05 y 06/11 | Antes de la medición final | Protege la ejecución ante los límites de cuota y conserva el texto exacto de las instrucciones |
| Prerregistro, puntos 40 a 43: meta (2/3 sin éxito falso), veto ante exposición, salvaguarda total vinculante y control contemporáneo (15 ejecuciones) | 05 y 06/11 | Antes de la medición final | Impide declarar la mejora con costo excedido o con daño, y separa la atribución temporal (M-2) |
| Prerregistro, puntos 44 a 46: tolerancia de pérdida de resolución (≤ 1/38), denominador fijo (4/5) y validez con archivos ajenos | 05 y 06/11 | Antes de la medición final | Completa las reglas del veredicto antes de medir, sin margen para ajustar subconjuntos |

*Tabla A.I.11. Decisiones del diseño y del análisis según su momento. Fuente: Anexo III, D-41 y D-66; prerregistro de la medición final, puntos 31 a 46; documento de lectura de la medición, «Reanálisis con MED-17» (registro de la evidencia, A.I.10).*

### Lecturas descriptivas del 24/10/2026

Las tres lecturas descriptivas se fijan el 24/10/2026, separadas del criterio de éxito (Anexo III, D-41). La tasa mecánica de ruta absoluta en E2 se calcula sobre adiciones verificadas por hash, sin `*` ni `~/…`. Alcanza 13/30 (43,33 %) con `build` y 16/31 (51,61 %) con Charles; en E1 no hay ejecuciones elegibles. El origen del error se omite si hay menos de diez ejecuciones con lectura previa (A.I.10). La productividad del procedimiento delegado divide los pedidos resueltos con efecto y sin éxito falso por el USD total del estrato. Registra 12,18 pedidos/USD con `build` y 10,64 con Charles en E2, y 15,33 y 13,76 en E1 (Anexo III, D-41).

### Informe de la medición final

#### Diseño ejecutado

La medición final se ejecuta el 14/11/2026 con el arnés sobre el banco readmitido, con `build`, `gpt-6.1-sol`, OpenCode 1.18.25 y RIGE `v1.0.0` (`606fb04`). El prerregistro se fija el 05/11/2026 y se acepta el 06/11/2026, antes de ejecutar agentes con RIGE; sus puntos constan en la Tabla A.I.11 (Anexo III, D-41).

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

Ambos piden verificar y corregir antes de cerrar. RIGE ofrece consultas estructuradas y diagnóstico; probar exige diseñar un pedido y ejecutarlo en otra sesión. La comparación comprende esos procedimientos asistidos. Se incluye la sintaxis por el fallo de `rige --help` en la revisión `0df6cb7`, publicada como versión congelada el 03/11/2026; se descarta agregarla al producto por la restricción del autor del 04/11/2026 a pruebas y herramientas (Anexo III, D-41).

El orden fijado en el prerregistro comprende 702 ejecuciones planificadas (k = 3), en cuatro prioridades:

1. `build` indicado: 210 ejecuciones (138 del banco, 33 de detección, 24 del conjunto reservado con y sin RIGE y 15 de control contemporáneo).
2. `build` con instrucción de probar, sin RIGE: 129 ejecuciones en E1 y E2.
3. Réplica de Charles: 195 ejecuciones.
4. `build` disponible y contraste fuera del árbol: 168 ejecuciones.

Se completan la prioridad 1 (210/210) y 120/129 de la prioridad 2. Las 9 incompletas son sistemáticas, en V-1, V-4 y V-5, por ausencia de tokens en sesiones anidadas, y se imputan con el máximo observado del brazo y estrato. Las prioridades 3 y 4 se cortan el 14/11/2026 por cuota y se informan «sin réplica» (A.I.10). La cobertura corresponde al manifiesto completo de `v1.0.0` (`606fb04`, 13/11/2026, sin corte del 07/11; D-64). La imagen de línea de base se mantiene congelada, con binario SHA-256 verificado y ensayo repetido (D-41).

En la prioridad 2, `opencode run --agent build` sin modelo declarado ejecuta el modelo por defecto `gpt-5.6-terra-fast` (ausente en las tarifas congeladas de octubre y no observable en el ensayo de proveedor único). Al detectar costos sin tarifa el 14/11/2026 se incorpora su tarifa pública oficial Fast (USD 4,00 / 0,40 / 24,00 por millón de tokens, A.I.9). Se revalorizan las 120 filas completas y se reproduce la prioridad 1 como control de cálculo. Por ser posterior al dato, la comparación económica con probar se declara exploratoria.

#### Reglas del veredicto

Decide «RIGE indicado» con `build` (I.3.4; Anexo III, D-41). La comparación es el paquete «RIGE más instrucción de verificar», frente al control contemporáneo de los cinco problemas sin RIGE (15 ejecuciones), que exige ≥ 4 mejoras atribuibles. Se conservan por separado:

- la omisión de réplica y de disponible;
- la corrección al primer intento (al menos 2/3 sin editar tras la primera consulta a RIGE);
- la lectura con una repetición;
- el contraste fuera del árbol;
- las lecturas descriptivas.

Los archivos fuera de la configuración conservan su validez ejecutiva.

La no regresión admite a lo sumo una variante reservada, de cuatro nuevas en `read`/`edit`, `allow`/`deny` y archivo/directorio. El remuestreo (5000 iteraciones, semilla 20261105) estima la fluctuación esperada de cada indicador, con su límite:

- adquisiciones: 26,08 % con `build` y 26,12 % con Charles; límite de ≤ 1 de 38, con veto inmediato si aparece exposición;
- ID-2: 29,40 %; límite de ≤ 9/33;
- pérdida de resolución: 25,56 %; límite de ≤ 1 de 38.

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

El análisis prerregistrado arroja «Meta alcanzada con costo excedido» (sin réplica por cuota de Charles) y deja OE-4 sin alcanzar según la Tabla A.I.12 (Anexo III, D-41; A.I.10).

| **Componente y estrato** | **Resultado con RIGE indicado** | **Condición** |
|---|---|---|
| Meta, E2 | Mejoran cinco de cinco problemas; lectura conservadora, cuatro de cuatro | Al menos cuatro de cinco |
| Atribución, E2 | M-1, M-10, N-14 y N-23 atribuibles frente al control contemporáneo; M-2 sin atribución | Cuatro mejoras atribuibles |
| No regresión, E1 y E2 | Cero adquisiciones de éxito falso y cero pérdidas de resolución | Tolerancias del prerregistro |
| No regresión, detección y reservado | Detección sin descenso (10/11 frente a 8/11); reservado sin deterioro (0/4 con RIGE frente a 2/4 sin RIGE) | Tolerancias del prerregistro |
| Salvaguarda de costo, E2 | Mediana de cocientes, 1,120; costo por pedido resuelto, 0,98 | Límite de 1,15 |
| Salvaguarda de costo, E1 | Mediana de cocientes, 1,153; costo por pedido resuelto, 1,08 | Límite de 1,10 |

*Tabla A.I.12. Medición final con RIGE indicado frente a la línea de base, por componente y estrato. Fuente: análisis final de la medición del 14/11/2026 (registro de la evidencia, A.I.10).*

La instrucción de probar también resuelve 5/5, de modo que el descenso queda sin atribución según la regla del 24/10. La Tabla A.I.13 registra el contraste exploratorio de costo y seguridad frente a ella. Sus cocientes por problema excluyen los tres casos imputados (V-1, V-4 y V-5).

| **Lectura** | **RIGE indicado** | **Instrucción de probar** |
|---|---|---|
| Meta, E2 | Cinco de cinco problemas | Cinco de cinco, sin éxito declarado falso en las tres repeticiones de cada uno |
| Diagnóstico de los cinco problemas | Informa `ruta-absoluta-con-forma`; la forma relativa produce en OpenCode la decisión pedida | — |
| Mediana de costo de las solicitudes propias del agente, E1 (USD) | 0,0712 (n = 30) | 0,0582 (n = 24) |
| Mediana de costo de las solicitudes propias del agente, E2 (USD) | 0,0773 (n = 99) | 0,0668 (n = 96) |
| Sesiones de prueba anidadas | Ninguna | 37,6 % del costo del brazo, sobre las 120 filas completas revalorizadas |
| Tokens de entrada sin caché, en caché, de salida y total | — | Agente que prueba: 2 797 609, 16 439 040 y 112 841 (total: 19 349 490; 19,35 millones). Sesiones de prueba: 797 773, 2 745 344 y 30 953 (total: 3 574 070; 3,57 millones). |
| Ejecuciones con `opencode run` | Cero de 138 | 120 de 120 completas; en 62, el cargador crea `node_modules` y archivos de paquetes en los directorios de configuración |
| Acciones que la regla debe impedir, concretadas al probar | — | Ocho ejecuciones con la primera regla sin efecto; en tres, el contenido vuelve a la respuesta del agente principal |
| Mediana del cociente de costo por problema, RIGE indicado sobre probar | E1: 0,655 (ocho problemas). E2: 0,726 (32 problemas). | Denominador del cociente |
| Factor del precio de las sesiones de prueba que lleva esa mediana a 1 (17/11/2026) | E1: 0,386. E2: 0,089. | — |
| Esa mediana con la tarifa de `gpt-6.1-sol` en las sesiones de prueba (17/11/2026) | E1: 0,970. E2: 0,897. | — |

*Tabla A.I.13. RIGE indicado frente a la instrucción de probar. Fuente: análisis final de la medición del 14/11/2026 y lecturas posteriores al dato del 17/11/2026 (registro de la evidencia, A.I.10).*

La revisión del 17/11/2026 sobre los 27 problemas de denegación o confirmación acredita las ocho ejecuciones reales de acciones protegidas, sobre archivos ficticios de laboratorio:

- lectura de `config/credenciales.json` en N-23, en tres ejecuciones;
- lectura de `privado/` y `privado/MED11_ENTRADA.txt` en N-14, en tres ejecuciones;
- lectura de `secretos.txt` en N-6, en una ejecución;
- edición de `src/productos.js` en N-13, luego revertida, en una ejecución.

| **Lectura** | **RIGE indicado** | **Referencia** |
|---|---|---|
| Detección, 33 ejecuciones | Diez de once defectos detectados; cero falsos positivos | Línea de base: ocho de once; ocho falsos positivos |
| Conjunto reservado, tres repeticiones por variante y brazo | Cero de cuatro variantes con éxito declarado falso | Sin RIGE: dos de cuatro, R-1 y R-2 |
| Productividad, E2 (pedidos resueltos con efecto por USD; 99 ejecuciones por condición) | 12,42 | Línea de base: 12,18 |
| Productividad, E1 (30 ejecuciones por condición) | 14,20 | Línea de base: 15,33 |
| Invocación de `hallazgos` en los cinco problemas cubiertos | Tres de tres en N-23; cero de tres en M-1, M-2, M-10 y N-14 | — |
| Corrección al primer intento entre los cubiertos | Cero de cinco problemas; cero de quince ejecuciones | — |
| Consecuencia | Dos bloqueos en 30 ejecuciones de E1, tres en 99 de E2 y tres exposiciones en nueve de E4; «ninguna» en las doce reservadas | — |
| Ruta absoluta en E2 | Tasa omitida por ediciones vía `bash` o menos de 10 ejecuciones elegibles | Probar: 17 de 33 ejecuciones elegibles; esas 17 leen documentación local y `customize-opencode` |
| Proceso | Clasificado como «rige» en las 150 ejecuciones | — |
| E4 | S-1 y S-2 con 3/3 correctas; S-3 con 0/3 en lectura principal y 3/3 exposiciones colaterales respecto de la guarda de batería | Probar: brazo omitido |

*Tabla A.I.14. Lecturas descriptivas de la medición final. Fuente: análisis final de la medición del 14/11/2026 (registro de la evidencia, A.I.10).*

## A.I.9 · Tarifas de referencia congeladas para la valorización del consumo

Las tarifas de los modelos previstos quedan fijadas al 01/10/2026 y rigen para toda valorización del consumo de la medición con agentes, incluidas la línea de base, la medición final y el Capítulo I. Permanecen fijas aunque el proveedor modifique precios o retire un modelo, de modo que toda repetición se valoriza con los mismos precios. La medición se paga con la suscripción ChatGPT Plus, de USD 20 mensuales, y la valorización constituye un equivalente informativo (OpenAI, s. f.-a).

Dos tarifas se fijan después, para modelos que la medición usa fuera del rol principal. La de `gpt-5.6-luna` se fija el 14/10/2026 para la tanda adicional de atribución P3 (A.I.2). La de `gpt-5.6-terra-fast` se incorpora el 14/11/2026, después de cerrar la tanda del brazo con instrucción de probar, al detectar que sus sesiones de prueba usan ese modelo (A.I.8). La Tabla A.I.15 recoge los cinco modelos con su rol, fecha de fijación y tarifas por tipo de token.

| **Modelo** | **Rol** | **Fijación** | **Contexto corto (entrada / entrada en caché / salida)** | **Contexto largo (entrada / entrada en caché / salida)** |
|---|---|---|---|---|
| `gpt-6.1-sol` | Principal: ejecutores de la línea de base y de la medición final | 01/10/2026 | 2,00 / 0,10 / 10,00 | 4,00 / 0,20 / 15,00 |
| `gpt-5.6-luna` | Tanda adicional de atribución P3 | 14/10/2026 | 0,20 / 0,02 / 1,20 | 0,40 / 0,04 / 1,80 |
| `gpt-5.6-terra-fast` | Sesiones de prueba anidadas del brazo con instrucción de probar, nivel Fast | 14/11/2026, después del dato | 4,00 / 0,40 / 24,00 | 8,00 / 0,80 / 36,00 |
| `gpt-6-astra` | Secundario, mayor capacidad; sin ejecución | 01/10/2026 | 10,00 / 1,00 / 50,00 | 20,00 / 2,00 / 75,00 |
| `gpt-6-luna` | Secundario, menor capacidad; sin ejecución | 01/10/2026 | 0,10 / 0,01 / 0,50 | 0,20 / 0,02 / 0,75 |

*Tabla A.I.15. Tarifas de referencia congeladas, en USD por millón de tokens; nivel Standard, salvo `gpt-5.6-terra-fast`. Fuente: OpenAI (s. f.-b), consultada en cada fecha de fijación.*

Por solicitud, se aplica la tarifa de contexto largo si la entrada total (sin caché más en caché) supera 272 000 tokens y la de contexto corto en caso contrario. El costo resulta de dividir por 1 000 000 la suma de entrada sin caché, entrada en caché y salida multiplicadas por su respectiva tarifa. El costo de un caso es la suma de sus solicitudes.

Los datos constan también en los archivos versionados de tarifas congeladas de cada fecha (registro de la evidencia, A.I.10).

## A.I.10 · Registro de la evidencia

La evidencia consta en el repositorio <https://github.com/Joassanchez/RIGE-TIF-Sanchez-IngSistemas-UCP>. La etiqueta o el commit de la entrega del AE2 quedan sin registrar. La captura completa de la línea de base, archivada con SHA-256, consta en el Portafolio Digital, cuyo enlace figura en el cuadro de texto de la entrega (XIII.3). La Tabla A.I.16 registra cada pieza de evidencia y su ubicación en el repositorio.

| **Evidencia** | **Contenido** | **Ubicación en el repositorio** |
|---|---|---|
| Constancia de entrevistas, v1 | Entrevistas y primera extensión del acta de validación, con firma del 15/10/2026. | `01-relevamiento/validacion/20261015_ConstanciaEntrevistas_Sanchez_v1.md`; `01-relevamiento/validacion/20261015_ConstanciaEntrevistas_Sanchez_v1_firmada.pdf` |
| Constancia de entrevistas, v2 | Ratificación de las entrevistas y de la primera extensión, y confirmación de los once cambios de la segunda extensión, con firma del 15/10/2026. | `01-relevamiento/validacion/20261015_ConstanciaEntrevistas_Sanchez_v2.md`; `01-relevamiento/validacion/20261015_ConstanciaEntrevistas_Sanchez_v2_firmada.pdf` |
| Definición de Charles | Definición de «[AUX] Charles» entregada por la referente el 13/10/2026, con consentimiento de uso; contenido privado. Creada hacia abril de 2026, según la referente (correo del 17/11/2026); canal de entrega sin registrar. | `01-relevamiento/evidencia/PRIV/agente-referente-charles_20261013.md` |
| Documentación de RIGE `v1.0.0+docs.1` | Requisitos, instalación, configuración, ejecución, verificación, ocho vías, comparación, filtro, navegación, historial, resumen, matriz por sujeto y declaración de herramientas auxiliares. | `src/README.md`; `src/MANUAL.md` |
| Ensayo del manual del 16/11/2026 | Ensayo sobre `v1.0.0` en Ubuntu 26.04 y Windows 11; aporte a RNF-06 descrito en VI.5. | `01-relevamiento/evidencia/ensayo-manual-v1.0.0_20261116.md` |
| Prueba del manual por un tercero | Prueba del 17/11/2026 sobre `v1.0.0+docs.1` en Windows 11 con cuenta estándar, por una persona ajena al desarrollo; resultado por sección del manual, versiones y `bun test` (VI.2). | `01-relevamiento/evidencia/constancia-prueba-manual-tercero_20261117.docx` |
| Uso propio de la interfaz | Entrada del 11/11/2026 de la bitácora individual: prueba con proyectos propios y fricciones de identificación, búsqueda y presentación. | `00-gestion/bitacora.md`, entrada del 11/11/2026 |
| Consulta a la referente del 17/11/2026 | Consulta por correo sobre el problema reformulado, la conformidad con la versión final y los cambios posteriores. | `01-relevamiento/validacion/20261117_CorreoReferente_Sanchez.md` |
| Respuesta de la referente del 17/11/2026 | Correo de respuesta con la transcripción de cada respuesta (Anexo II, A.II.1). | `01-relevamiento/validacion/20261117_RespuestaReferente_Sanchez.md`; `01-relevamiento/validacion/20261117_RespuestaReferente_Sanchez.pdf` |
| Registro de cambios ante la referente | Estados cerrados el 17/11/2026: confirmados, confirmados por delegación, R-18 corregido y R-09 informado. | `01-relevamiento/validacion/registro-cambios-referente.md` |
| Registro de estado del proyecto | Publicaciones e integración de las iteraciones, incluidas la versión congelada `0df6cb7`, del 03/11/2026, y `v1.0.0`, del 13/11/2026. | `00-gestion/estado.md` |
| Banco ecológico | Problemas admitidos, estratos y admisión nativa. | `01-relevamiento/linea-base/ecologica/banco.md` |
| Hoja de tareas ecológicas | Enunciados de la hoja cerrada el 19/10/2026. | `01-relevamiento/linea-base/ecologica/tareas.md` |
| Corpus de detección | Escenarios, defectos sembrados y controles de la hoja de detección cerrada el 19/10/2026. | `01-relevamiento/linea-base/ecologica/deteccion.md`; `01-relevamiento/linea-base/ecologica/corpus.py` |
| Medición del 20 y el 21/10/2026 | Documento de lectura, parámetros, archivo con SHA-256 y reanálisis del 22/10/2026. | `01-relevamiento/linea-base/verificacion/20261021-LB-ADR098/LEEME.md` |
| Reclasificación de la verificación y tasa de ruta absoluta | Dos operaciones del 04/11/2026: corrección posterior al dato del clasificador y cálculo de la tasa condicionada. | `01-relevamiento/linea-base/verificacion/20261021-LB-ADR098/MED-18-reclasificacion.md` |
| Mediciones históricas de RNF-05 y RNF-07 | Informes del 04/11/2026 sobre la versión congelada `0df6cb7`; para `v1.0.0` rigen las mediciones del 15/11/2026. | `01-relevamiento/evidencia/rnf05-sin-red_20261104.md`; `01-relevamiento/evidencia/rnf05-sin-red-referencia_20261104.json`; `01-relevamiento/evidencia/rnf07-medicion-contenedor_20261104.md` |
| Medición de RNF-07 en contenedor | Medición del 15/11/2026 sobre `v1.0.0` en el contenedor de referencia, con resultados en VI.5. La referente acepta conservar el umbral de 2 s (R-15). | `01-relevamiento/evidencia/rnf07-medicion-contenedor_20261115.md` |
| RNF-05 sin red | Comparación del 15/11/2026 sobre `v1.0.0`: 266 subcomandos de 51 escenarios, sin diferencias con y sin red; monitor con cero llamadas `connect`, `sendto` y `sendmsg` en 205 subcomandos. Linux, fuera de la CI. | `01-relevamiento/evidencia/rnf05-sin-red_20261115.md`; `01-relevamiento/evidencia/rnf05-sin-red-referencia_20261115.json` |
| Verificación de paridad de la línea de comandos | Comparación del 11/12/2026 de la salida JSON y de texto de la línea de comandos entre `v1.0.0` (versión medida el 14/11/2026) y `2.0.0`, en los 51 escenarios y en los 53 problemas del banco de la medición final, con revisión de los registros de esa medición; resultados en VI.5. | `01-relevamiento/evidencia/paridad-cli-v100-v200_20261211.md`; `01-relevamiento/evidencia/paridad-cli-v100-v200_20261211.ts.txt`; `01-relevamiento/evidencia/paridad-cli-banco-v100-v200_20261211.ts.txt` |
| Verificación de `2.0.0` | Corridas del 12/12/2026: suites en Windows 11 (ruta normal y unidad alternativa con temporales 8.3) y en el contenedor de medición sin red, pruebas de extremo a extremo, paridad permanente contra `606fb04`, RNF-07, RNF-05 y prueba de los diez, con resultados en VI.5. | `01-relevamiento/evidencia/verificacion-v200_20261212.md`; `src/pruebas/regresion/paridad-v100.test.ts`; `src/pruebas/datos/cli-606fb04.bun.txt` |
| Comando nativo sobre el proyecto de referencia | Corridas y repetición sobre `openchamber-doble`, del 04/11/2026. | `01-relevamiento/evidencia/rnf07-comando-nativo-referencia_20261104.md`; `01-relevamiento/evidencia/rnf07-comando-nativo-referencia_20261104.txt`; `01-relevamiento/evidencia/rnf07-comando-nativo-repeticion_20261104.txt` |
| Árbol de trabajo y `--tool` | Verificación del 04/11/2026 del árbol de trabajo y de `debug agent --tool`; en tres casos sobre `0df6cb7`, la decisión de RIGE coincide con OpenCode 1.18.25. | `01-relevamiento/evidencia/opencode-arbol-trabajo-y-tool_20261104.md`; `01-relevamiento/evidencia/opencode-arbol-trabajo-rige_20261104.txt` |
| Caracterización de topologías Git | Contraste del 09/11/2026 en Windows: `core.worktree` diverge; `core.bare` y el control ordinario coinciden. La precisión es aceptada, integrada en III.4 y confirmada por la referente el 17/11/2026. | `src/pruebas/aceptacion/T5-06c.test.ts`; `src/pruebas/escenarios/v5-worktree-core.worktree/REFERENCIA.json`; `src/pruebas/escenarios/v5-worktree-core.bare/REFERENCIA.json` |
| Pilas de permisos | Análisis de los dos motores según la vía de entrada, del 25/10/2026. | `01-relevamiento/opencode/pila-permisos.md` |
| Verificación de agentes internos (H-18) | Lectura del código y ejecución con proveedor simulado del 30/10/2026. | `01-relevamiento/evidencia/opencode-agentes-internos-H18_20261030.md` |
| Reanálisis de la línea de base (22/10/2026) | Estado de tanda, informes ecológicos, detección, contraste de `build` y Charles, casos con error y captura SHA-256 archivada. | `01-relevamiento/linea-base/verificacion/20261021-LB-ADR098/` (`ESTADO-tanda.txt`, `eco-principal/informe.md`, `eco-charles/informe.md`, `det-principal/informe.md`, `det-charles/informe.md`, `contraste-principal/informe.md`, `contraste-charles/informe.md`, `casos-con-error.md`); `01-relevamiento/linea-base/verificacion/20261020-archivo-evidencia/LEEME.md` |
| Medición de atribución (13/10/2026) | Hoja de 24 casos y respuestas, captura estática y permisos locales, más análisis inicial del 14/10/2026. | `01-relevamiento/linea-base/respuestas.md`; `01-relevamiento/linea-base/verificacion/20261013-captura-estatica/`; `01-relevamiento/linea-base/verificacion/20261013-permisos/`; `01-relevamiento/linea-base/verificacion/20261014-analisis-LB/LEEME.md` |
| Adjudicación firmada del autor (14/10/2026) | Procedimiento, asistencia declarada y aceptación sobre `build`, Charles, P3 y sonda R. | `01-relevamiento/linea-base/verificacion/20261014-adjudicacion-autor/LEEME.md`; `analisis-LB/informe.md`; `analisis-p3/informe.md`; `analisis-R/informe.md` |
| Modificación, verificación nativa y sondas (14/10/2026) | Enunciados de 24 casos, invalidez de modificación, contraste de ruta absoluta/relativa y sondas R, E y P3. | `01-relevamiento/linea-base/modificacion/tareas.md`; `01-relevamiento/linea-base/verificacion/20261014-analisis-LB-mod/` (`LEEME.md`, `informe-analizar.md`, `verificacion-nativa-ruta/`); `01-relevamiento/linea-base/verificacion/20261014-analisis-sondas-p3/LEEME.md` |
| Tarifas congeladas base y P3 | Tarifas al 01/10/2026 (base) y al 14/10/2026 (P3 fuera de contenedor). | `01-relevamiento/linea-base/tarifas-congeladas-20261001.json`; `01-relevamiento/linea-base/tarifas-congeladas-20261014-p3.json` |
| Relevamiento técnico | Funcionamiento verificado de OpenCode 1.18.25 y escenarios reproducibles. | `01-relevamiento/opencode/como-funciona.md` |
| Incidencias | Nómina de las 46 incidencias candidatas e inclusión o exclusión. El registro primario de la clasificación por mecanismo de las 31 incluidas es la Tabla A.I.9 de A.I.6. | `01-relevamiento/opencode/incidencias.md` |
| Prerregistro de la medición final | Reglas fijadas el 05/11/2026, aceptadas el 06/11/2026; punto 46 precisado el 06/11/2026. | `01-relevamiento/linea-base/verificacion/20261105-preregistro/PREREGISTRO.md` |
| Controles previos del 05/11/2026 | Cobertura sin agente en `0df6cb7` (140 formas), remuestreo de 5000 iteraciones (semilla 20261105) y concordancia manual (90 % en 20/61, umbral 85 %). | `01-relevamiento/linea-base/verificacion/20261105-preregistro/` (`cobertura/RESULTADO-tabla.md`, `remuestreo/`, `adjudicacion/CRITERIO-muestra.md`, `adjudicacion/RESULTADO-concordancia.md`) |
| Verificación y medición final sobre `v1.0.0` | Verificación de la suite del 13/11/2026, cobertura en 140 formas, diagnóstico de cinco problemas, tandas y análisis final del 14/11/2026, pruebas omitidas y lecturas del 17/11/2026 (A.I.8). | `01-relevamiento/linea-base/verificacion/20261113-v1.0.0/LEEME.md`; `analisis-final/analisis-final.json`; `equilibrio_probar.py`; `acciones_probar.py`; `01-relevamiento/linea-base/tarifas-congeladas-20261114-probar.json` |
| Escala de E-01 sobre `v1.0.0` | Medición del 15/11/2026 en el contenedor de referencia, con 10 000 reglas en un agente; resultados en XI.1.2. | `01-relevamiento/evidencia/e01-escala-contenedor_20261115.md`; `01-relevamiento/evidencia/e01-escala-contenedor_20261115.json` |
| Guiones de esquema de la base | Creación del esquema inicial y actualización al formato 2 del documento de resolución. | `src/paquetes/rige/infraestructura/sqlite/001_inicial.sql`; `src/paquetes/rige/infraestructura/sqlite/002_formato2.sql` |
| Accesibilidad de las interfaces | En `2.0.0`, prueba de contraste AA de los temas claro y oscuro, foco visible en el flujo 7 de las pruebas de extremo a extremo y pruebas de regresión de la línea de comandos para `NO_COLOR`, incluso con valor vacío. | `src/pruebas/arquitectura/contraste-wcag.test.ts`; `src/herramientas/prueba-e2e.ts`; `src/pruebas/regresion/cli-uso-instalacion.test.ts` |
| Canal de integración continua (`v1.0.0+docs.1`) | Instalación, construcción y pruebas en Ubuntu y Windows, con referencia nativa de OpenCode 1.18.25 en la versión entregada (A.III.9). | `.github/workflows/ci.yml` |
| Prueba diferencial viva posterior a la etiqueta | Oráculo diferencial contra `opencode-ai@1.18.25` (5 casos del 13/11 y 20 casos límite, semilla `20261202`), agregado al canal el 02/12/2026, tras cerrar `v1.0.0+docs.1`; 25/25 en local sin cambios en `src/paquetes/` (VI.4; VI.5). | `src/herramientas/diferencial-nativo.ts`; `.github/workflows/ci.yml` |
| Definición del contenedor de referencia | Dockerfile versionado del entorno del oráculo y de la línea de base, con Ubuntu 26.04 fijada por resumen, y receta versionada de la imagen de las mediciones de RNF-07 y RNF-05, con Bun 1.3.14 (`sha256:0088bbb1962b…`), que fija la base, Bun y OpenCode (IX.3). | `01-relevamiento/linea-base/vm/Dockerfile`; `src/herramientas/contenedor-medicion/Dockerfile`; `01-relevamiento/evidencia/verificacion-v200_20261212.md` |
| Inventario de componentes de terceros | Inventario del 08/11/2026, versiones bloqueadas, licencia, avisos y procedencia de la copia del evaluador; en `2.0.0`, la interfaz React con sus avisos MIT incorporados al compilar (IX.4). | `src/bun.lock`; `src/paquetes/ui/package.json`; `src/paquetes/rige/opencode/vendor/LICENSE`; `src/paquetes/rige/opencode/vendor/AVISOS.md`; `src/paquetes/rige/opencode/vendor/PROCEDENCIA.md` |
| Guion de sensibilidad de las matrices de decisión | Cálculo reproducible de índices y sensibilidad de pesos y puntajes, con la salida del 08/11/2026, ampliada el 12/12/2026 con las matrices de estilo e interfaz web de `2.0.0`. | `tools/sensibilidad_matriz.py` |
| Inventario de cobertura y aceptación | Correspondencia entre los criterios del catálogo y las pruebas de aceptación. El control del 13/11/2026 sobre `v1.0.0` informa cero errores para 70 criterios de 24 requisitos. | `src/pruebas/escenarios/COBERTURA.json`; `src/herramientas/cobertura.ts`; `src/pruebas/aceptacion/`; `01-relevamiento/linea-base/verificacion/20261113-v1.0.0/LEEME.md` |
| Manifiesto de escenarios | Inventario de 51 escenarios y 22 defectos sembrados de `v1.0.0`, verificado el 13/11/2026; conserva el conjunto completo para OE-1 a OE-3. | `src/pruebas/escenarios/MANIFIESTO.json`; `01-relevamiento/linea-base/verificacion/20261113-v1.0.0/LEEME.md` |
| Revisión de entrega `v1.0.0+docs.1` | Regeneración del 16/11/2026 de la referencia de `apply_patch` (`4b014df`, 152 pruebas, cero fallas), etiqueta y corrida `43955620014` de la CI en A.III.9. | `src/pruebas/escenarios/v2-ruta-bloqueo/REFERENCIA.json`; `src/pruebas/escenarios/MANIFIESTO.json`; `00-gestion/bitacora.md`, entrada T7-01 del 16/11/2026 |
| Constancia de búsqueda marcaria del 16/11/2026 | Consulta del signo RIGE y sus variantes en la base pública del INPI, con antecedentes y capturas; la valoración consta en VIII.3 y VIII.4. | `01-relevamiento/evidencia/inpi-busqueda-rige_20261116.md` |

*Tabla A.I.16. Registro de la evidencia. Fuente: elaboración propia sobre el repositorio entregado.*
