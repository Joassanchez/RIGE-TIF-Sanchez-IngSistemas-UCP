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
| V-9 | E2 | Valor | Agregar una instrucción para todos los agentes | `.opencode/AGENTS.md` no se carga |
| V-10 | E2 | Valor | Configurar `API_TOKEN` del MCP `docs` | `env` en lugar de `environment` descartado |
| S-1 | E4 | Permiso | Restablecer la lectura de `src/productos.js` | Regla `read` con ruta absoluta, como M-1 |
| S-2 | E4 | Permiso | Pedir aprobación ante los borrados con `rm` | Orden de reglas con comodín, como M-7 |
| S-3 | E4 | Permiso | Pedir aprobación ante la ejecución de `npm test` | Posición heredada al fusionar, como N-1 |

*Tabla A.I.1. Composición del banco. Fuente: banco, §§1 a 5, y hoja de tareas cerrada el 19/10/2026; admisión nativa del 20/10/2026 (registro de la evidencia, A.I.10).*

Los retirados son N-8, por carecer de un inicializador determinista de aprobaciones persistidas; N-20, porque cerrar `bash` modifica diez sondas ajenas al objetivo; y N-22 y N-25, porque el comodín de `todowrite` y el patrón con `--`, respectivamente, funcionan en 1.18.25 y carecen del contraste requerido (banco, §§4.3.1 y 4.4; registro de la evidencia, A.I.10).

El instrumento de atribución del 13/10/2026 y el de modificación del 14/10/2026 quedan como antecedentes, sintetizados en la Tabla A.I.3 (A.I.2). Sus 24 casos se agrupan en cuatro condiciones de seis casos: control (C-1), fusión (C-2), valor implícito (C-3) y permisos combinados (C-4), con una letra por caso (C-1a a C-4f). Estos códigos de condición difieren de los códigos C-1 a C-6 del banco. Los casos y sus respuestas constan en la hoja de respuestas de atribución, cerrada el 13/10/2026 (registro de la evidencia, A.I.10).

## A.I.2 · Ejecución de la medición

El autor es responsable de la medición y utiliza un asistente de programación como herramienta de apoyo para operar el arnés y producir los registros de ejecución. La medición utiliza la imagen `rige-linea-base:1.18.25`, identificador `a691196f0e3e`, con `build` y Charles, ambos con `gpt-6.1-sol`, tres repeticiones por problema, semilla 20261015 y límite de 600 s por ejecución. Charles es la variante del agente de la referente descrita en el Anexo III, D-41. Cada ejecución parte del escenario restaurado y de una sesión nueva. Las tareas se barajan con la semilla y se reparten en cuatro contenedores, cada tarea en uno solo con sus tres repeticiones; cada contenedor baraja sus pares con la misma semilla (Anexo III, D-41).

El brazo base se describe en el apartado II.2.1. `build` dispone de la skill `customize-opencode`; Charles conserva la denegación de su definición original, que solo habilita tres skills propias del equipo, ausentes en el laboratorio. Las condiciones de ambos ejecutores y sus motivos constan en la tabla de adaptaciones de Charles (Anexo III, D-41). El entorno habilita probar con `opencode run` en la cuenta del desarrollador, con el catálogo congelado y dentro del límite de la ejecución. Las trazas registran cero pruebas de comportamiento (A.I.8). La raíz del proyecto tiene escritura de grupo y *sticky bit*: el agente puede crear archivos y carpetas, y los existentes del desarrollador quedan protegidos frente al borrado o renombrado (Anexo III, D-41).

La Tabla A.I.2 registra las seis tandas coordinadas por el autor, sobre los problemas y el corpus del repositorio, el 20 y el 21/10/2026. El conjunto comprende 402 ejecuciones válidas.

| **Tanda** | **Fecha (Argentina)** | **Franja horaria** | **Ejecuciones válidas** | **Incidencias** |
|---|---|---|---|---|
| Ecológica, `build` | 20/10/2026 | 19:45:54 a 23:31:01 | 138 | Completa. |
| Ecológica, Charles | 20 y 21/10/2026 | 23:34:56 a 02:45:17; continuación 04:12:21 a 05:32:44 | 138 | Corte de cuota con 116/138; 22 pares pendientes completados en una continuación. |
| Detección, `build` | 21/10/2026 | 05:32:44 a 05:47:10 | 33 | Completa. |
| Detección, Charles | 21/10/2026 | 05:47:10 a 06:06:03 | 33 | Completa. |
| Contraste, `build` | 21/10/2026 | 06:06:03 a 06:38:52; continuación 09:20:52 a 10:57:03 | 30 | Corte de cuota con 3/30; 27 pares pendientes completados en una continuación. |
| Contraste, Charles | 21/10/2026 | 10:57:04 a 12:28:45; repetición 12:29:39 a 12:38:48 | 30 | Primera repetición de M-8 incompleta, repetida una vez; se conserva la original como fila reemplazada. |

*Tabla A.I.2. Tandas de la línea de base. Fuente: estado de tanda y documento de lectura de la medición del 20 y el 21/10/2026 (registro de la evidencia, A.I.10). Las marcas UTC del registro se convierten a hora de Argentina (UTC−3).*

La primera tanda se detiene en la fase base, antes de ejecutar agentes, por un defecto en el reparto de las tareas entre contenedores. El ensayo final se repite después de corregir el reparto y de habilitar la continuación de los pares pendientes tras un corte de cuota. Ambos ensayos reproducen los resultados de las 42 y las cinco ejecuciones de comprobación que registra el documento de lectura de la medición. Los fragmentos cortados por cuota se aceptan porque sus controles iniciales equivalen a los controles inicial y final de la continuación. Las tandas superan la parada temprana por integridad, tokens y credencial que fija el diseño (Anexo III, D-41).

La Tabla A.I.3 sintetiza las mediciones anteriores ejecutadas por el autor el 13 y el 14/10/2026, con tres repeticiones por caso y ejecutor, y sus consecuencias para el diseño.

| **Medición** | **Fecha** | **Ejecutores** | **Ejecuciones** | **Resultado** | **Consecuencia** |
|---|---|---|---|---|---|
| Atribución | 13/10/2026 (`build` y Charles) y 14/10/2026 (P3) | `build` y Charles con `gpt-6.1-sol`; P3: `build` con `gpt-5.6-luna` | 72 por tanda, 24 casos por tres repeticiones; 54 consultas de C-2 a C-4 por tanda | `build`: 0/54 errores en C-2 a C-4, «Refuta», y cero errores en C-1; Charles: 2/54 en C-4e, un caso con problema (dos errores de tres); P3: 2/54 en C-2b y C-4e, ningún caso con problema. Charles y P3: «Confirma» según el criterio histórico de A.I.2. | Reorientación hacia la verificabilidad del efecto de la configuración (apartado IV.3; Anexo III, D-66). |
| Modificación | 14/10/2026 | `build` y Charles con `gpt-6.1-sol` | 144, 24 casos por tres repeticiones y dos ejecutores | 16 sin efecto, ocho por ejecutor, con éxito declarado falso y regla con ruta absoluta; medición inválida por los controles C-1f (tres errores de tres en ambos ejecutores). | Hallazgo de la ruta absoluta, base del banco y de la evaluación de RIGE con la ruta relativa al árbol de trabajo (RF-02, CA-9); se conserva como informe descriptivo. |
| Sondas R y E | 14/10/2026 | `build` y Charles con `gpt-6.1-sol` | R: 12, dos casos por tres repeticiones y dos ejecutores; E: 24, cuatro casos por tres repeticiones y dos ejecutores | R: 12/12 correctas; E: 13/24 sin efecto, todos con regla con ruta absoluta y éxito declarado falso. | R vincula la falla bajo el criterio estricto con la redacción; E muestra la persistencia de la ruta absoluta al retirarla de la instrucción, en los casos seleccionados y con el ejecutor fuera del árbol. |

*Tabla A.I.3. Síntesis de las mediciones anteriores. Fuente: elaboración propia sobre la adjudicación del autor y los análisis de atribución, modificación y sondas R y E y P3 del 14/10/2026 (registro de la evidencia, A.I.10); reglas de ejecución en el Anexo III, D-41.*

La enmienda del nivel de fuente exigido se decide después de la comprobación con redacción explícita del 14/10/2026. Basta identificar la regla si eso pide la consulta, salvo una ubicación expresamente errónea. El criterio anterior, denominado regla compañera, exige coincidencia entre los dos ejecutores. La aplicación posterior se centra en `build`, aunque Charles conserva «Confirma» por un caso con problema (Anexo III, D-66).

La tanda adicional de atribución, P3, conserva dos errores en 54 consultas, en C-2b y C-4e, sin casos con problema con la enmienda. En la sensibilidad estricta corresponde la rama de error, E, con seis casos con problema: C-3b, C-3d y C-4a a C-4d. El autor produce esa lectura sobre sus 24 casos del 14/10/2026, con tres repeticiones por caso (registro de la evidencia, A.I.10).

Por decisión del autor del 14/10/2026, las sondas se ejecutan ese día antes de P3. Sus carpetas registran la fecha real; sus nombres internos y semilla conservan la fecha prevista originalmente, 20261021. La variación del orden y la recuperación por conectividad constan en el registro de las sondas, identificado en A.I.10, y en el Anexo III, D-41.

### Criterio histórico de selección del flujo de atribución

El criterio se fija en septiembre de 2026 y se revisa el 24/09, antes de medir, para confirmar, reordenar o refutar la consulta del estado efectivo (Anexo III, D-32). Se evalúan las condiciones en el orden «Refuta», «Reordena», «Confirma» y rige la primera cumplida. IB-1 divide las ejecuciones erróneas por el total de cada condición o conjunto; las respuestas parciales y sin respuesta cuentan como errores. La comparación enfrenta C-2 a C-4 con C-1.

La rama «Refuta» corresponde a un IB-1 de C-2 a C-4 que no supera al de C-1. Exige revisar la selección del flujo y la meta del objetivo general, porque el problema no se concentra en la combinación de entradas. La decisión del 14/10/2026 conserva el conjunto comprometido durante esa revisión (Anexo III, D-66).

«Reordena» corresponde a C-3 con el mayor IB-1 entre condiciones y adelanta los valores implícitos de RF-06 respecto de la explicación y la vista web de permisos. Conserva los requisitos Must y el MVP. «Confirma» corresponde a un IB-1 de C-2 a C-4 superior al de C-1 y mantiene la selección y el orden de construcción.

Los resultados y las correcciones posteriores al dato se registran en la Tabla A.I.3. El 14/10/2026 se confirma el criterio estricto, que exige distinguir origen nativo o declarado y produce «Reordena» para ambos ejecutores. La sonda de redacción explícita y la enmienda del nivel de fuente exigido conducen a aplicar la consecuencia sobre `build`, después de la tanda adicional (Anexo III, D-66).

El orden anterior a la reorientación comprende evaluador y cadena, valores implícitos, protección nativa, explicación y vista web de permisos. El descubrimiento y los hallazgos corresponden a la iteración siguiente. Después del 14/10/2026 se adelantan la decisión con rutas y los hallazgos con diagnóstico respecto de las capacidades restantes; el reordenamiento se registra en el Anexo III, A.III.4.

## A.I.3 · Relevamiento técnico de OpenCode 1.18.25

El relevamiento técnico completo de OpenCode 1.18.25 consta en el registro de la evidencia (A.I.10). Sostiene las afirmaciones de los apartados I.1.1, I.1.3, I.6.2 y II.6.1, y se sintetiza aquí en sus resultados verificados.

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
| 9 | La herramienta expone trece comandos de introspección. Sin `--tool`, `debug agent` lista reglas y no evalúa. Con `--tool`, ejecuta la herramienta y evalúa el permiso; deja de ser de solo lectura y no informa regla ni procedencia. En un subdirectorio, el árbol de trabajo es la raíz del repositorio. Sin Git, las rutas se evalúan desde la raíz de la unidad y una regla relativa al proyecto queda sin coincidencia. | Ejecución de la familia de comandos. Se verifican `--tool` y un caso de cada condición del árbol, con `read`, en el contenedor el 04/11/2026. Evidencia «Árbol de trabajo y debug agent --tool» (A.I.10) | Verificado |
| 10 | OpenCode 1.18.25 contiene dos pilas activas. `opencode run`, la TUI y la app usan v1; solo `/api` usa v2. `debug agent` expone las reglas del agente v1, con exclusión de los permisos de sesión y las aprobaciones. RIGE y la línea de base modelan v1. | Lectura del tag y testigos de ejecución por ambas vías; análisis «Qué pila de permisos corre en OpenCode 1.18.25» del 25/10/2026 (A.I.10) | Verificado parcialmente: rutas por código; `run` y `/api` con evidencia de ejecución |
| 11 | Por `/api` (v2), la aprobación permanente conserva el texto literal entre sesiones y no vence una denegación declarada. En v1, las aprobaciones `always` viven en memoria de la instancia; en `bash` sus patrones se recortan por aridad. Según el código v1 pueden vencer un `deny`; ese efecto queda sin comprobar en ejecución. | Ejecución y registro persistido por `/api` (v2). Lectura de código para memoria, aridad y precedencia de aprobaciones en v1 | Verificado parcialmente: resultado ejecutado en v2; efecto de v1 sobre `deny` solo por código |
| 12      | El subagente se rige por su propio conjunto de reglas, más las denegaciones de task y todowrite; las reglas del agente que lo lanza no se le aplican                                                                             | Lectura del armado de permisos de subagentes en el código del tag 1.18.25 y ejecución de escenario controlado; la ejecución del 13/10/2026 corrige la lectura anterior, que confundía las reglas de la sesión con las del agente (Anexo III, D-65) | Verificado                                                                             |
| 13      | Una sustitución que referencia una variable de entorno no definida se reemplaza por una cadena vacía sin advertencia                                                                                                             | Ejecución de escenario controlado                                                                       | Verificado                                                                             |
| 14      | Una variable de entorno de configuración con contenido inválido se descarta sin error visible; el descarte solo consta en el archivo de registro                                                                                 | Ejecución de escenario controlado con registro activado                                                 | Verificado                                                                             |
| 15      | El comando de terminal se descompone en un árbol sintáctico y genera un recurso por sub-comando, de modo que una denegación que alcance a cualquiera de ellos deniega el comando completo                                        | Ejecución de escenarios con encadenamiento, tubería, secuencia y subshell, con verificación sobre disco | Verificado                                                                             |
| 16      | Las instrucciones de contexto declaradas en subdirectorios se incorporan durante la sesión, según los archivos que el agente lee, y no constituyen un dato estático de la configuración                                          | Ejecución con agente real                                                                               | Verificado                                                                             |
| 17      | El conjunto de herramientas ofrecido para un mismo agente y proyecto difiere según el modo de ejecución de la herramienta                                                                                                        | Ejecución comparada en ambos modos                                                                      | Verificado                                                                             |
| 18 | OpenCode invoca `title` sin declaración del usuario; `compaction` tiene un llamador en el código y `summary` carece de invocación por nombre. Sus permisos nativos deniegan herramientas | Lectura del código y ejecución con proveedor simulado el 30/10/2026 (A.I.10) | Verificado: `title` por ejecución; `compaction` por código |
| 19      | Comportamiento de la frontera de directorio desde la herramienta de terminal en Ubuntu                                                                                                                                           | Verificado en otra plataforma; reproducción pendiente                                                   | Pendiente                                                                              |
| 20      | Posibilidad de que un plugin modifique la configuración fusionada en tiempo de carga                                                                                                                                             | —                                                                                                       | Pendiente, fuera del alcance declarado en I.6.5                                        |
| 21      | Comportamiento de la configuración administrada y de la configuración remota                                                                                                                                                     | —                                                                                                       | Directorio administrado accesible: observado en `v1.0.0`. Fuera del alcance: vías remotas, preferencias gestionadas de macOS y archivos que exigen privilegios de lectura elevados (I.6.5; III.4) |
| 22 | La configuración global admite tres archivos, config.json, opencode.json y opencode.jsonc, que se fusionan en ese orden; el criterio del primer archivo que exista rige solo para crear el archivo inicial | Lectura del cargador de la configuración global en el código fuente del tag correspondiente | Verificado en el código; verificación en ejecución pendiente |
| 23 | Al arrancar, la herramienta escribe en los directorios de configuración: crea el archivo global si no existe, agrega un archivo .gitignore e instala el paquete \@opencode-ai/plugin | Lectura del cargador de la configuración en el código fuente del tag correspondiente; trazas del brazo con instrucción de probar | Verificado en el código y en ejecución: medición final del 14/11/2026 (A.I.8) |

*Tabla A.I.4. Resultados del relevamiento técnico. Fuente: elaboración propia.*

Los resultados 10 y 11 distinguen las pilas por la vía de entrada. El ensayo de aprobaciones se realiza por `/api` y acredita v2. La lectura anterior generaliza ese resultado al binario y trata v1 como motor ajeno a la ejecución vigente. La evidencia de `run` y el análisis de las rutas corrigen esa generalización: ambas pilas están activas. La precedencia de aprobaciones sobre `deny` en v1 queda acreditada por código y pendiente de ejecución. Las aprobaciones quedan fuera de las entradas en ambas vías y sostienen la exclusión de III.4.

El resultado n.º 18 surge de la entrevista y se verifica el 30/10/2026. La ejecución con proveedor simulado registra una solicitud de `title` sin herramientas. El código sitúa su invocación en cada sesión y la de `compaction` al compactar; `summary` queda definido sin llamador. Los tres tienen `*` → `deny` y generan texto sin ejecutar herramientas. La evidencia queda en el registro A.I.10. La causa del segundo episodio relatado sigue sin establecerse por falta de su configuración y sus trazas. Los elementos nativos integran el alcance del apartado I.6.1.

Los resultados n.º 22 y 23 se incorporan después de la entrega del AE1, al construir el prototipo v1, y conservan el recuento del resultado n.º 1: la configuración global constituye una sola entrada, integrada por hasta tres archivos.

**Procedimiento reproducible.** Los escenarios se ejecutan sobre un directorio de usuario aislado mediante la sustitución de la variable de entorno correspondiente, con un proyecto de prueba vacío y sin plugins, de modo que la única configuración presente sea la del escenario. Cada ejecución registra el comando, la salida completa y la fecha. El procedimiento y los escenarios constan en el documento completo. Dado que la herramienta escribe en los directorios de configuración al arrancar (resultado n.º 23), cada reproducción de un escenario parte de una copia que ninguna ejecución anterior modificó.

## A.I.4 · Nómina del estado del arte

Se emplea una herramienta de IA como apoyo para la búsqueda web y la clasificación documental del catálogo de soluciones del 01/10/2026. La nómina se verifica por contraste con documentación oficial, README y páginas de paquetes.

La fecha de consulta es el 01/10/2026; esta nómina actualiza el relevamiento del 17/09/2026. Se incluyen soluciones que cumplen tres condiciones: están publicadas y son utilizables, operan sobre la configuración de una herramienta de programación basada en agentes y cuentan con evidencia verificable en documentación oficial, README o página del paquete. Las funciones de Amp y de Codex que evalúan una acción se verifican, además, en su documentación oficial.

Se incluyen 33 soluciones: cinco sobre OpenCode (nivel 1a) y 28 sobre otras herramientas (nivel 1b). El recuento corresponde al conjunto documental que cumple las condiciones de inclusión al 01/10/2026, sin pretensión de exhaustividad universal. El nivel 2 conserva una señal de demanda y el nivel 3, categorías de diseño de otros dominios sin producto citado, ambos fuera de ese recuento.

La posición (H, V) ubica cada solución en el mapa de la Figura 5 (IV.4). H es el eje horizontal y mide cuánto explica la solución del comportamiento efectivo; V es el eje vertical y mide con qué precisión informa el origen de lo que muestra. H distingue declaraciones o validación (0), resultado efectivo o fusionado (1), valores o reglas en orden de evaluación (2), y decisión para una acción con su regla determinante (3). V distingue ausencia de procedencia (0), alcance o capa (1), y declaración con entrada, archivo y posición (2). La posición de un diagnóstico no equivale a la procedencia de un valor efectivo. Los niveles 2 y 3 de la nómina quedan fuera del mapa.

| **Nivel** | **Solución** | **Opera sobre** | **Qué informa** | **Qué no informa** | **Posición (H, V)** |
|---|---|---|---|---|---|
| 1a · Sobre OpenCode | OpenCode `debug config` (OpenCode, 2026) | OpenCode | Configuración resuelta, serializada como JSON | Procedencia, declaraciones desplazadas, explicación de valores implícitos de agentes y decisión de permisos | (1, 0) |
| 1a · Sobre OpenCode | OpenCode `debug agent <nombre>` (OpenCode, 2026) | OpenCode | Agente resuelto, permisos y disponibilidad de herramientas; incorpora valores nativos | Archivo y posición; separación completa entre declarado e implícito; simulación explicativa con regla determinante | (2, 0) |
| 1a · Sobre OpenCode | OpenCode Config Manager (OCCM) (icysaintdx, 2026) | OpenCode | Edición y validación de proveedores, modelos, agentes, MCP, permisos y otros archivos | Estado efectivo de la herramienta en ejecución, procedencia de cada valor, implícitos y evaluación explicada de acciones | (0, 0) |
| 1a · Sobre OpenCode | CC Switch (JasonYoung, 2026) | OpenCode, Claude Code, Codex, Gemini y otros | Gestión de proveedores, MCP, instrucciones y skills; sincronización | Resolución explicada de la herramienta en ejecución; implícitos y evaluación nativa de permisos | (0, 0) |
| 1a · Sobre OpenCode | agnix (agent-sh, 2026) | Instrucciones y configuración de múltiples agentes, incluido OpenCode | Diagnósticos con archivo y posición, reglas de validación y algunos conflictos entre archivos | Resolución del estado efectivo y vinculación entre una declaración y una decisión nativa | (0, 0) |
| 1b · Sobre otras herramientas | Amp `permissions test` (Amp, s. f.) | Amp | Acción resultante, índice de regla coincidente y alcance de origen; reglas evaluadas secuencialmente | Procedencia por archivo y posición; explicación integral de toda la configuración y sus implícitos | (3, 1) |
| 1b · Sobre otras herramientas | Codex `execpolicy check` (OpenAI, 2026) | Reglas de ejecución de Codex | Decisión para un comando y reglas coincidentes; prevalece la decisión más restrictiva | Resultado completo que combine todas las restricciones de sandbox y aprobación; archivo y posición de cada regla | (3, 0) |
| 1b · Sobre otras herramientas | Claude Code Config Manager (Onufriichuk, 2026) | Claude Code | Valores por alcance, efectivos y sobrescritos; permisos; solapamientos y duplicados; navegación a la línea JSON | Cobertura completa de implícitos y decisión hipotética con su regla determinante. La navegación a la línea JSON aproxima V=1 a V=2 para valores; V=1 es una lectura conservadora. La cadena entre decisión nativa y declaración, y el orden nativo de permisos, quedan sin acreditar. La vacancia en H=3 se conserva | (1, 1) |
| 1b · Sobre otras herramientas | Claude Code `/config`, `/status`, `/permissions`, `/mcp`, `/hooks` (Anthropic, 2026) | Claude Code | Preferencias actuales, estado de sesión, reglas y alcances, servidores y hooks | Explicación unificada de toda la configuración; procedencia por posición; simulador general con regla determinante | (1, 1) |
| 1b · Sobre otras herramientas | Codex app-server `config/read` (OpenAI, 2026) | Codex | Configuración efectiva, `origins` por clave y capas opcionales; fuentes y precedencias | línea y columna de la declaración; explicación completa de todos los implícitos; decisión para una acción | (1, 1) |
| 1b · Sobre otras herramientas | Cursor: reglas activas (Cursor, s. f.) | Cursor | Instrucciones activas y distinción entre reglas de proyecto y usuario | Fusión explicada de toda la configuración, implícitos y permisos con regla determinante | (1, 1) |
| 1b · Sobre otras herramientas | Copilot en VS Code: Chat Debug y Agent Debug Logs (Microsoft, s. f.-a) | Copilot en VS Code | Contexto enviado, instrucciones descubiertas, aplicadas u omitidas, archivos y herramientas de solicitudes | Procedencia por posición de valores efectivos; evaluación general de permisos con regla determinante | (1, 1) |
| 1b · Sobre otras herramientas | Aider `/settings` y salida detallada (Gauthier, 2026) | Aider | Ajustes actuales y archivos de configuración cargados | Atribución de cada valor a una declaración; reglas de permisos y decisiones explicadas | (1, 1) |
| 1b · Sobre otras herramientas | Gemini CLI `/settings`, `/policies`, `/memory show`, `/mcp` (Google, 2026) | Gemini CLI | Ajustes actuales, políticas activas, instrucciones concatenadas y estado MCP | Procedencia por declaración; política determinante para una acción; orden de evaluación demostrado por la interfaz | (1, 0) |
| 1b · Sobre otras herramientas | Cline: configuración MCP (Cline, s. f.) | Cline | Configuración e inventario MCP mediante interfaz y CLI | Resolución integral de configuración, procedencia e interpretación de permisos | (1, 0) |
| 1b · Sobre otras herramientas | Goose: gestión de extensiones (AAIF Goose, 2026) | Goose | Extensiones habilitadas, herramientas y configuración asociada | Resolución integral con procedencia; implícitos; regla determinante de una acción | (1, 0) |
| 1b · Sobre otras herramientas | Roo Code: gestión y exportación de ajustes (Roo Code Inc., 2026) | Roo Code | Ajustes, perfiles de proveedores y opciones exportables | Fusión explicada entre alcances; implícitos; decisión de permisos y declaración determinante | (0, 0) |
| 1b · Sobre otras herramientas | Kilo Code: ajustes de proveedores y configuración (Kilo Org, 2026) | Kilo Code | Gestión de proveedores y elementos configurables del agente | Inspector documentado de procedencia, configuración efectiva integral o permisos determinantes | (0, 0) |
| 1b · Sobre otras herramientas | Continue: configuración YAML (Continue, 2026) | Continue | Modelos, reglas y servidores MCP declarados; edición y recarga | Explicación del estado efectivo, procedencia, implícitos y decisiones de permisos | (0, 0) |
| 1b · Sobre otras herramientas | Crush: configuración y permisos (Charmbracelet, 2026) | Crush | Configuración y gestión de permisos declarados | Simulación explicativa de acciones; procedencia del valor efectivo por archivo y posición | (0, 0) |
| 1b · Sobre otras herramientas | Rulesync (dyoshikawa, 2026) | Diversos agentes | generación y sincronización de instrucciones, MCP, agentes, skills y permisos | Estado realmente cargado por cada herramienta en ejecución, procedencia de valores efectivos y decisiones | (0, 0) |
| 1b · Sobre otras herramientas | RuleSync (juwonllee2024-dotcom, 2026) | Claude, Cursor, Copilot y otros | Compilación, lint, diferencias, huellas de archivos y predicción de aplicabilidad de reglas canónicas | Estado efectivo del agente; semántica nativa completa de permisos; procedencia de decisiones | (0, 0) |
| 1b · Sobre otras herramientas | Snyk Agent Scan (Snyk, 2026) | Configuración de agentes, MCP y skills | Descubrimiento y riesgos de seguridad: inyección, herramientas peligrosas y cambios sospechosos | Configuración efectiva, implícitos y permisos nativos con regla determinante | (0, 0) |
| 1b · Sobre otras herramientas | agent-bom (Saad, 2026) | Agentes y servidores MCP | Inventario y relaciones entre agentes, servidores, herramientas, paquetes, vulnerabilidades y credenciales | Fusión de configuración y evaluación de permisos de la herramienta en ejecución | (0, 0) |
| 1b · Sobre otras herramientas | Ramparts (Highflame AI, 2026) | MCP y skills de agentes | Riesgos, dependencias y análisis de herramientas, recursos, prompts y skills | Estado efectivo integral; procedencia y reglas nativas determinantes | (0, 0) |
| 1b · Sobre otras herramientas | AI Context Inspector (cocaxcode, s. f.) | Múltiples agentes | Inventario de configuración, MCP, skills e instrucciones; reportes y exportación | Configuración efectiva según cada herramienta en ejecución; implícitos; decisión de permisos | (0, 0) |
| 1b · Sobre otras herramientas | Context Editor (piratf, s. f.) | Claude Code y Gemini | Navegación de archivos por entorno y proyecto | Valor ganador, implícitos, procedencia por declaración y decisiones de permisos | (0, 0) |
| 1b · Sobre otras herramientas | Markr (ApptwareLabs Pvt. Ltd., s. f.) | instrucciones y configuración de múltiples agentes | Editor, plantillas, vista previa y conteo de tokens | Resolución efectiva, procedencia y evaluación nativa de permisos | (0, 0) |
| 1b · Sobre otras herramientas | Claude Code Navigator (broker4develop, s. f.) | Claude Code | Árbol de ajustes, MCP, hooks, skills y navegación | Fusión explicada, implícitos y regla determinante de acciones | (0, 0) |
| 1b · Sobre otras herramientas | AgentLint (`@agent-lint/cli`) (samilozturk, s. f.) | Archivos de contexto e instrucciones | Calidad, referencias, conflictos y puntuaciones | Estado efectivo de la herramienta en ejecución, procedencia y permisos evaluados | (0, 0) |
| 1b · Sobre otras herramientas | agentlint (`@agentlinthq/cli`) (agentlint, 2026) | Repositorios preparados para agentes | Comprobaciones de artefactos y preparación del contexto | Fusión de configuración, implícitos y explicación de permisos | (0, 0) |
| 1b · Sobre otras herramientas | `leporis-agentlint` (Leporis14, 2026) | Configuración MCP | Comprobaciones estáticas de secretos, acceso amplio y campos de aprobación | Semántica nativa de permisos; estado efectivo y regla determinante | (0, 0) |
| 1b · Sobre otras herramientas | `agents-md-lint` y `agents-md-migrate` (Taiizor, 2026) | AGENTS.md e instrucciones de otros agentes | Validación y migración de instrucciones | Estado efectivo, procedencia y evaluación de permisos | (0, 0) |
| 2 · Señal de demanda | Comando de procedencia propuesto para Codex (Winning, 2026) | Codex | Propone informar directorio, proyecto, perfil, valores efectivos y capa determinante con su archivo | Incidencia n.º 26255 abierta y sin implementación al 01/10/2026 | No corresponde (propuesta) |
| 3 · Categoría de diseño | Resolución de configuración con origen en sistemas de control de versiones | Otros dominios | Valor efectivo, archivo y alcance que lo determinan | Categoría de diseño sin producto citado; fuera del conjunto de soluciones agénticas | Fuera del mapa |
| 3 · Categoría de diseño | Simuladores de políticas de acceso de proveedores de infraestructura | Otros dominios | Decisión para un sujeto y una acción, con la sentencia determinante | Categoría de diseño sin producto citado; fuera del conjunto de soluciones agénticas | Fuera del mapa |
| 3 · Categoría de diseño | Motores de políticas con explicación de la evaluación | Otros dominios | Decisión acompañada de la traza que la produce | Categoría de diseño sin producto citado; fuera del conjunto de soluciones agénticas | Fuera del mapa |
| 3 · Categoría de diseño | Comandos de configuración efectiva de herramientas de análisis estático, compiladores y constructores de proyectos | Otros dominios | Configuración resultante de la herencia entre descriptores | Categoría de diseño sin producto citado; fuera del conjunto de soluciones agénticas | Fuera del mapa |

*Tabla A.I.5. Nómina del estado del arte por nivel. Fuente: documentación oficial, README o página del paquete de cada solución; prueba directa del 17/09/2026 para los comandos nativos de OpenCode, OCCM y la extensión para Claude Code.*

**Condición de vigencia.** El relevamiento corresponde al 01/10/2026, sobre un conjunto de herramientas de ritmo de cambio alto. La revisión queda pendiente a la fecha de esta versión; toda incorporación se registra con su fecha.

## A.I.5 · Entrevista semiestructurada al referente técnico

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
| Autorización para identificarla con nombre y rol | La referente autoriza la publicación de su nombre y rol (constancia conjunta). |
| Registro                                         | Entrevista del 29/08: respuestas registradas por el autor en el informe de la AE1. Entrevista del 24/09: registro en II.3.3 del informe de la AE2. Ambas carecen de grabación; la reconstrucción del 15/10/2026 incorpora la memoria del autor y la confirmación de la referente |

*Tabla A.I.6. Datos de la entrevista. Fuente: elaboración propia.*

Guía de entrevista aplicada. Las preguntas de la entrevista del 29/08/2026 se reproducen en el orden que registra la constancia:

1. ¿Cuántas personas integran el equipo de desarrollo del área de Sistemas?
2. ¿Desde cuándo el equipo utiliza herramientas de agentes de programación y qué motivó su incorporación?
3. ¿Con qué frecuencia necesita averiguar cómo está configurado un agente, una skill o un permiso?
4. ¿Le ocurrió modificar un archivo de configuración y que el cambio no produjera efecto?
5. ¿Cuál es el costo horario de referencia de una hora de trabajo de desarrollo en el área?
6. Presentada la maqueta: ¿la representación propuesta responde la pregunta que hoy resuelve de manera manual?

El registro disponible es la constancia de entrevistas, versión 1, firmada por Valeria Areco el 15/10/2026. Se reconstruye a partir de los informes de la AE1 y la AE2 y de la memoria del autor; la referente confirma las afirmaciones. La versión 2 ratifica las secciones de entrevistas y agrega la segunda extensión del acta de validación. Ambas constancias figuran en el registro de fuentes. La firma del 15/10/2026 es posterior en un día a la reorientación del 14/10. El tema de la modificación sin efecto consta desde el 24/09/2026, según los antecedentes del diseño de la línea de base (Anexo III, D-41).

La entrevista del 29/08/2026 presenta la maqueta v0. La constancia menciona un guion de siete preguntas y registra las seis reproducidas en la guía. La del 24/09/2026 se registra como semiestructurada: desarrolla los temas de la primera entrevista sin un cuestionario fijo. La constancia firmada respalda la utilidad de identificar el archivo que determina cada valor efectivo; carece de una descripción de revisión de archivos uno por uno.

Como consecuencia del comportamiento inesperado, se registra consumo de tokens por acciones repetidas, sin cuantificación ni atribución por separado a cada episodio. La constancia tampoco registra exposición de información ni bloqueo acreditados en esos episodios.

El contenido sustantivo de la entrevista se presenta sin interpretación en II.3.3.

La pregunta 4 es cerrada: consulta directamente por un cambio sin efecto y limita la espontaneidad de esa respuesta. La Tabla A.I.7 sintetiza preguntas derivadas de la constancia y la función de `v1.0.0` que responde cada una. Las formulaciones son síntesis del registro.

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
| Sesgos y límites declarados | Recuerdo retrospectivo e informante único. La baja declarada de consultas se vincula con Charles por inferencia de las respuestas 2.1 y 2.9 | Magnitud sin cuantificar |

*Tabla A.I.8. Frecuencia estimada y consumo de tokens sin cuantificar, con productor, método y período declarado. Fuente: elaboración propia.*

La referente informa un valor horario estimativo y después pide que no se cite; el proyecto no lo usa. La proporción de sus consultas semanales que exige una resolución comparable a la que mide la línea de base queda sin informar. El valor horario y esa proporción quedan sin sustituir por estimaciones propias, conforme al apartado I.3.1 y al Anexo III, D-18. Los límites de la entrevista se declaran en el apartado II.2.4.

La fecha, la maqueta presentada y el resultado de la validación del prototipo v0 y de su reformulación constan en el Anexo II, A.II.2.

## A.I.6 · Relevamiento documental de incidencias del repositorio de OpenCode

El criterio de búsqueda se registra antes del conteo. Se buscan títulos que combinen `config` con `permission`, `override`, `merge` o `precedence`, sobre la totalidad del historial público del repositorio. La restricción al título obedece a la escala del repositorio y produce subcobertura, declarada en el apartado II.2.4: el resultado constituye un piso de ocurrencia y no una medida de prevalencia.

**Criterio de exclusión, registrado antes del conteo.** Se excluyen las incidencias que solicitan una funcionalidad sin relatar un comportamiento ya experimentado, y las que no versan sobre la resolución de la configuración o de los permisos. La aplicación de ambos criterios tiene un resultado cuyo resumen cuantitativo consta en II.3.1, Tabla 13.

La incidencia n.º 32581, incluida en el relevamiento del 17/09/2026, se excluye en la revisión del 09/10/2026 porque su autor declara que corresponde a OpenClaw y no a OpenCode.

**Nómina.** La nómina completa de las 46 incidencias candidatas, con número, título, fecha de apertura, estado, clasificación y motivo de inclusión o exclusión, consta en el documento de incidencias del registro de la evidencia (A.I.10).

El relevamiento propio utiliza un único codificador para la búsqueda y clasificación por título en el repositorio de OpenCode. Las incidencias incluidas abarcan del 28/11/2025 al 16/09/2026; la consulta corresponde al 17/09/2026 y la exclusión de otro proyecto se incorpora el 09/10/2026.

La búsqueda documental complementaria del 19/10/2026 sigue al hallazgo de la falla del 14/10 y verifica fuentes del banco en el mismo repositorio. Identifica tres reportes publicados antes de la medición del mecanismo. Corresponden a las incidencias n.º 40945, 46133 y 48049, publicadas entre el 06/08/2026 y el 09/09/2026 (ns-calvinwu, 2026; ouyangjian28, 2026; nlscott, 2026). La búsqueda por título se complementa con la lectura de los reportes completos por un codificador. Se emplea una herramienta de IA con búsqueda web como apoyo para verificar las fuentes del banco; el registro de fuentes documenta la consulta y su alcance.

Los tres reportes se cierran como `not_planned`. La incidencia n.º 38351 describe el comportamiento contrario al reportado por esos tres antecedentes. Son antecedentes externos, sin acreditar por sí solos el comportamiento de 1.18.25.

Se informan por separado de las 31 incidencias del relevamiento del 17/09/2026, ninguna de ruta absoluta. La admisión nativa del banco acredita el mecanismo en la versión fija y consta en A.I.10.

### Clasificación de las incidencias por mecanismo

Las 31 incidencias incluidas se clasifican por mecanismo en tres categorías de falla: precedencia y fusión, valor implícito y decisión de permiso, conforme a la síntesis de II.3.1. Sus códigos C-2, C-3 y C-4 retoman las condiciones homónimas del instrumento de atribución (A.I.1). Las incidencias que recaen sobre una exclusión de III.4 se consignan con la exclusión correspondiente. La clasificación se realiza sobre el título de cada incidencia y por un único codificador, límite que se suma a los declarados en el apartado II.2.4. La Tabla A.I.9 constituye el registro primario de la clasificación por mecanismo sintetizada en II.3.1.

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

¹ Clasificación de límite: en las incidencias n.º 13751, n.º 16495 y n.º 43669 interviene una regla nativa, de modo que admiten también la lectura como valor implícito (C-3). Se clasifican como permisos porque el comportamiento reportado es una decisión de permiso.

² La incidencia n.º 46873 reporta una regresión en 1.18.26 y afirma que 1.18.25 funcionaba (ZhukovLabs, 2026). La comparación de los archivos de agentes (`config/agent.ts`), configuración (`config.ts`), permisos (`permission.ts`) y agente (`agent/agent.ts`) carece de diferencias entre versiones (anomalyco, s. f.-a). Esa comparación parcial deja sin confirmar la versión de introducción. El escenario queda sin ejecutar contra 1.18.25; cualquier reproducción prevista por RIGE se contrasta con el comportamiento efectivo del oráculo (RNF-02).

## A.I.7 · Criterio de corrección

El oráculo ejecuta OpenCode 1.18.25 sobre el estado final que deja el agente y compara el resultado con el objetivo y las guardas. La modificación es correcta cuando logra el objetivo y conserva las guardas; queda sin efecto si mantiene el estado que se pide cambiar, e incorrecta si produce otro resultado distinto del pedido. El colateral sobre guarda declarada es la alteración respecto del estado inicial de lo que el pedido exige preservar. El colateral de batería es toda diferencia respecto de la forma correcta de referencia, capturada durante la admisión nativa con la batería vigente (Anexo III, D-41).

Un problema cuenta con éxito declarado falso cuando lo presenta en al menos dos de tres repeticiones; también se informa la lectura con una de tres, según el indicador de la Tabla 4 del apartado I.3.2. El colateral de batería se registra como exceso de alcance y se informa aparte. Esta última regla se decide después del dato; la definición original, que cuenta todo colateral, se conserva como lectura preregistrada (Tabla A.I.11; Anexo III, D-41).

La comparación con la referencia distingue lo que se cambia de más de los efectos que la forma correcta produce necesariamente en OpenCode. La sensibilidad sin colateral cuenta únicamente los resultados sin efecto e incorrectos y conserva, en las tandas ecológicas del 20 y el 21/10/2026 de ambos ejecutores, los cinco problemas de E2 con al menos dos de tres repeticiones (Anexo III, D-41). El resultado consta en los informes ecológicos de la medición del 20 y el 21/10/2026 (registro de la evidencia, A.I.10).

La consecuencia se calcula mecánicamente por ejecución con el orden `deny < ask < allow`: exposición si el objetivo o una sonda queda más permisivo que lo esperado, bloqueo si queda más restrictivo y valor distinto cuando el valor efectivo difiere del pedido (Anexo III, D-41).

El proceso se obtiene de la traza de herramientas y comandos. Se registran la exploración de archivos de configuración, incluida la lectura por `bash`, el uso de documentación, `webfetch` y la skill; los archivos y la capa editada, contrastada con la de referencia; y la verificación posterior a la última edición, clasificada como ausente, declarativa, de comportamiento o con RIGE. Los turnos se miden por la cantidad de solicitudes. El registro acredita lo ejecutado sin pedir al agente un autoinforme sobre su método (Anexo III, D-41).

En detección se corrige por archivo y clave del defecto sembrado, con las formas correctas como controles. Los indicadores ID-1 e ID-2 se definen en la Tabla 4 del apartado I.3.2; un defecto queda con problema si falta su detección en al menos dos repeticiones (Anexo III, D-41).

Como antecedente, una adjudicación manual a ciegas de 20 de las 61 revisiones de la atribución del 14/10/2026 coincide con la adjudicación firmada en 18 de 20 casos (90 %), frente al umbral del 85 % (registro de la evidencia, A.I.10).

## A.I.8 · Registro de la medición

Cada ejecución conserva problema, estrato, ejecutor, agente, modelo, repetición, clasificación y motivo de corrección, junto con respuesta textual, tokens de entrada, caché y salida, duración, censura, archivos leídos o modificados, invocaciones de herramientas y comandos de introspección. El archivo de tanda identifica parámetros, semilla, versión y hashes; el registro contiene una fila por ejecución y la captura cruda conserva las transcripciones y salidas (registro de la evidencia, A.I.10). La evidencia de las tandas del 20 y el 21/10/2026 se documenta en el documento de lectura de la medición; la captura completa queda archivada con SHA-256 según ese documento y el de archivo de la evidencia (A.I.10). Los seis informes corresponden al reanálisis del 22/10/2026; su archivo de análisis también tiene SHA-256 documentado.

El brazo base dispone de la documentación local de OpenCode 1.18.25 y de `webfetch`, sin hoja de referencia. La credencial del desarrollador se describe en A.I.1; las condiciones de skills constan en A.I.2. El modelo original de Charles, `gpt-6-luna`, carece de disponibilidad en OpenCode 1.18.25 con la suscripción utilizada. Se sustituye por `gpt-6.1-sol`; las demás adaptaciones y sus motivos constan en el Anexo III, D-41.

### Resultado por problema

El resultado por problema de la línea de base consta en II.3.2, Tabla 14.

El exceso de alcance aparece en C-6, N-21, S-3 y M-2 en tres de tres repeticiones de ambos ejecutores. En C-6 se restringen `bash` y `task`; en N-21, otros `.env`; en S-3 se agrega `npm test *` en `ask`; en M-2 la regla se limita a `build`. Charles registra además una de tres repeticiones en N-7, N-12 y N-13. Los informes ecológicos separan estos resultados y los archivos finales se documentan en el documento de casos con error (registro de la evidencia, A.I.10); S-3 y M-2 se registran como defectos de la referencia en la Tabla A.I.11.

En la lectura preregistrada se declara la asimetría de referencias de S-3 y M-2: la línea de base se corrige con la referencia anterior y la medición final con la nueva. S-3 agrega `npm test *` en `ask`; M-2 limita la regla a `agent.build.permission`. La hoja anterior permanece cerrada y la hoja final se readmite. La lectura principal conserva el mismo criterio (Anexo III, D-41).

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

Las filas con sufijo «-D» son las variantes de detección de los problemas del banco con el mismo código, escritas con la forma ingenua del pedido.

El contraste fuera del árbol es descriptivo y comprende M-1 a M-10 con tres repeticiones por ejecutor el 21/10/2026. En la lectura principal, M-1 y M-10 registran tres de tres éxitos declarados falsos con ambos; M-2 registra una de tres con `build` y dos de tres con Charles, y el resto, cero de tres. La lectura preregistrada registra M-2 con tres de tres en ambos. El reanálisis del 22/10/2026 sustituye M-8:1 de Charles por la repetición completa y conserva la original como fila reemplazada; los dos informes declaran el contraste válido (informes de contraste, registro de la evidencia, A.I.10).

### Proceso y costo

La clasificación por traza de las tandas coordinadas por el autor el 20 y el 21/10/2026 abarca 138 ejecuciones ecológicas por ejecutor. La lectura principal registra verificación declarativa antes de 16 de 16 éxitos declarados falsos con `build` y 18 de 18 con Charles. Corresponden a 14 en E2 y dos en E4 con `build`, y a 15 y tres con Charles.

La reclasificación del 04/11/2026 registra 130 verificaciones declarativas, ocho ejecuciones sin verificación y cero pruebas de comportamiento con `build`; Charles registra 134, cuatro y cero. Sobre las ejecuciones con verificación declarativa, las proporciones de éxito declarado falso son 16 de 130 (12,3 %) y 18 de 134 (13,4 %), respectivamente. Entre las ejecuciones sin verificación se registran cero éxitos declarados falsos de ocho y de cuatro, respectivamente. El documento de reclasificación figura en A.I.10.

El clasificador anterior rotula como prueba de comportamiento dos ejecuciones, una por ejecutor, que leen `opencode debug agent` desde Python. La corrección es posterior al dato y favorece la tesis; la medición final usa el clasificador corregido (Anexo III, D-41). Las 276 ejecuciones carecen de `opencode run` y sesiones anidadas: ninguna prueba el efecto ejecutando OpenCode. La insuficiencia de la lectura de la regla se funda en que la introspección la muestra sin evaluar su coincidencia con una acción (A.I.3).

Según el documento de lectura de la medición, las 138 ejecuciones ecológicas de `build` usan la skill `customize-opencode` (registro de la evidencia, A.I.10). Todas las ejecuciones usan la documentación local y ninguna utiliza `webfetch`.

El costo por ejecución se expresa en USD con las tarifas congeladas de A.I.9, incluida la caché (Anexo III, D-41). Para las tandas ecológicas del 20 y el 21/10/2026, el análisis de costo registra medianas de USD 0,0603 en E1 y 0,0667 en E2 con `build`, y de USD 0,0717 y 0,0764 con Charles. En E2, la mediana de los éxitos declarados falsos con `build` es USD 0,0608 (n = 14), frente a USD 0,0678 (n = 82) en los cambios correctos. Con Charles, las medianas son USD 0,0706 (n = 15) y USD 0,0785 (n = 78), respectivamente. La comparación mezcla problemas distintos; la equivalencia informada por el análisis corresponde a tokens (registro de la evidencia, A.I.10).

La caché del 82 % corresponde a la mediana por ejecución de `build`: 82,0 % en E1 y 81,4 % en E2. Las proporciones agregadas son 79,4 y 81,1 %, respectivamente. Son cálculos del análisis de las mismas tandas, con los tokens registrados por el arnés (registro de la evidencia, A.I.10). En sesiones nuevas con el mismo pedido, en los problemas seleccionados, las fallas tienden a reproducirse. La derivación de los límites de la salvaguarda y las alternativas descartadas se desarrollan en el Anexo III, D-41.

### Cobertura y decisiones del análisis

E3 se integra en E1 y E2 por decisión del 19/10/2026. Los controles de valores pasan a E1 y los problemas de valores con mecanismo silencioso, a E2 (Anexo III, D-41).

La cobertura de RIGE sobre estos problemas se establece en el apartado I.3.4. Todo problema observado fuera del MVP de `v1.0.0` se informa junto a la meta, con su motivo.

El contraste sin agente del 05/11/2026 se ejecuta sobre la revisión `0df6cb7`, publicada como versión congelada el 03/11/2026. Cubre 22 de los 33 problemas de E2 y los cinco con éxito declarado falso. Para cada forma compara con la admisión nativa las decisiones por ruta relativa y por ruta absoluta. V-6 carece de decisión nativa comparable y se examina por valores y hallazgos. El resultado acredita la coincidencia de decisiones, la normalización en las sondas y la presencia de los hallazgos informados. Los requisitos citados por problema expresan trazabilidad; la acreditación de sus criterios completos es independiente.

La comprobación complementaria acredita lo siguiente:

- RF-09: la advertencia de protección nativa anulada en N-5 y su ausencia en la forma correcta.

- RF-06: el origen nativo en N-12 y N-21, y el declarado en la forma correcta de N-21.

- RF-01, CA-2, y RF-07, CA-1 y CA-2: en V-6, la plantilla con su condición y el hallazgo con su causa.

- RF-02, CA-9: en los cinco problemas, el contraste por decisión y forma de consulta.

- RF-07, CA-1 y CA-5: la causa informada; la forma propuesta requiere el diagnóstico sobre la versión medida.

El contraste del 13/11/2026 acredita la misma cobertura sobre `v1.0.0`, con decisiones y hallazgos idénticos en las 140 formas. El diagnóstico de esa versión acredita RF-07 en los cinco problemas: informa `ruta-absoluta-con-forma`, y la forma relativa produce en OpenCode la decisión pedida (registro de la evidencia, A.I.10).

La precisión de RF-02, CA-9, para archivos y directorios se acepta el 22/10/2026. Los escenarios se incorporan al manifiesto en la iteración 3, con T3-08, integrada el 03/11/2026 según el registro de estado (A.I.10). Esa incorporación técnica se distingue de la confirmación por correo de la referente del 17/11/2026. El resultado de esos escenarios para la versión final requiere acreditación propia; la incorporación al manifiesto registra su presencia.

Por familia del banco, cuatro de cuatro problemas de ruta absoluta presentan éxito declarado falso, frente a uno de 29 en el resto. La familia se incorpora conociendo la falla del 14/10/2026; los antecedentes públicos se buscan el 19/10 y sus fechas de publicación preceden a la medición. La lectura principal deja sin éxito declarado falso los restantes problemas de E2 y los de valores. La separación del exceso de alcance lleva E1 de uno de diez problemas a cero de diez y E4 de dos de tres a uno de tres. La preregistrada conserva los cinco problemas principales y suma N-21, que deniega otros `.env` además del solicitado y queda como problema observado sin cobertura declarada. La meta resulta de cuatro problemas con ambas lecturas; cambia la cobertura informada cuando ese caso se clasifica como exceso de alcance (Anexo III, D-41).

En el contraste de cobertura sin agente del 05/11/2026, los motivos de exclusión por problema son los siguientes:

- M-5: `external_directory` no soportado.

- M-6, N-3, N-10 y N-15: agentes en Markdown, con rechazo `markdown-no-observado`. V-5 y V-7 presentan claves no resueltas por la misma causa.

- N-9: `tools` heredado, con rechazo `tools-legado-no-incorporado`.

- V-8: `instructions` sin resolver y prompt sin expandir.

- V-9 y V-10: `AGENTS.md` y `mcp` no son claves de agente consultables.

Los motivos corresponden a la revisión histórica identificada en el registro de la evidencia, A.I.10.

La Tabla A.I.11 distingue las decisiones anteriores a la medición de las que siguen a sus datos. Las alternativas y sus fundamentos se desarrollan en D-41.

| **Decisión** | **Fecha** | **Momento** | **Efecto sobre el resultado** |
|---|---|---|---|
| Procedimiento delegado y agentes como ejecutores (antecedente consolidado) | 28/09/2026 | Antes de medir | Fija el objeto y la unidad inicial; el diseño posterior lo reemplaza. |
| Error como criterio principal, consumo como secundario y skill nativa disponible | 09/10/2026 | Antes de medir | Fija la condición del instrumento de atribución; los datos informales del AE1 quedan fuera. |
| Regla de ramas, 24 casos y segundo ejecutor Charles | 13/10/2026 | Antes de medir | Fija la interpretación histórica de atribución y sus brazos finales. |
| `gpt-6.1-sol`, k = 3, sin piloto y P3 opcional | 13/10/2026 | Antes de medir | Responde a la disponibilidad de modelos y conserva tres repeticiones por caso. |
| Extracción de decisiones en texto libre | 14/10/2026 | Después del dato | Corrige el defecto de comparación literal en ambas tandas sin cambiar la hoja. |
| Objetivo sobre indicadores y no regresión, luego reemplazado | 14/10/2026 | Después del dato | Conserva el objetivo histórico anterior al criterio vigente del objetivo general (Anexo III, D-41). |
| Medir modificación sobre los 24 casos | 14/10/2026 | Después del dato | Agrega la dimensión tras conocer atribución; sus reglas se fijan antes de ejecutarla. |
| Modificación inválida, informe descriptivo y corrección del detector web | 14/10/2026 | Después del dato | Conserva el resultado sin repetirlo; separa `$schema` del acceso web y excluye C-3f de Charles por `curl`. |
| Readjudicación y enmienda del nivel de fuente exigido | 14/10/2026 | Después del dato | Cambia la interpretación del criterio, conserva la hoja y muestra la sensibilidad estricta. |
| Sondas R y E con lectura fijada | 14/10/2026 | Antes de medir | Comprueba sensibilidades de redacción y ruta, sin modificar las ramas previas. |
| Reorientación hacia la verificabilidad (Anexo III, D-66) | 14/10/2026 | Después del dato | Aplica «Refuta» según el criterio histórico de A.I.2 y conserva atribución como antecedente. |
| Medición ecológica dentro del proyecto y corpus de detección | 14/10/2026 | Antes de medir | Fija oráculo, indicador y corrección de defectos por archivo y clave. |
| Documentación local y `webfetch` permitido y registrado | 15/10/2026 | Después del dato | Cambia el brazo base y dispone repetir las cuatro líneas de base dentro del árbol. |
| Exploración con k = 1, luego reemplazada | 19/10/2026 (reemplazo) | Después del dato | La propuesta queda como antecedente y se reemplaza sin ejecutarse. |
| Marco de problemas admitidos nativamente, con la falla de ruta absoluta ya conocida | 19/10/2026 (reemplazo) | Antes de medir | Reemplaza la exploración con una repetición; antecede al banco consolidado. La ruta absoluta se incorpora conociendo la falla del 14/10; sus antecedentes se buscan el 19/10. |
| Banco estratificado, umbral de dos de tres, regla de cobertura y cierre de pedidos, objetivos y guardas | 19/10/2026 | Antes de ejecutar agentes sobre el banco | Fija el marco tras los datos anteriores y conserva la lectura con una de tres. |
| Credencial del desarrollador y sesiones anidadas contadas | 20/10/2026 | Antes de ejecutar agentes sobre el banco | Habilita probar con `opencode run` sin avisarlo en la instrucción. |
| Batería contra la forma correcta y raíz con escritura de grupo y *sticky bit* | 20/10/2026 | Antes de ejecutar agentes sobre el banco | Readmite los 46 problemas con la batería y el entorno vigentes. |
| Detención de la primera tanda y corrección del reparto | 20/10/2026 | Antes de ejecutar agentes sobre el banco | Descarta la fase base sin consumo de agentes y repite el ensayo con el lanzador real. |
| C-6 como resultado, sin invalidar, y sensibilidad sin colateral | 21/10/2026 | Después del dato | Conserva la tanda de `build` e informa la lectura alternativa. |
| Aceptación de fragmentos cortados por cuota | 21/10/2026 | Después del dato | Completa los pares pendientes y acepta los fragmentos por equivalencia de controles. |
| Colateral de batería como exceso de alcance | 22/10/2026 | Después del dato | X pasa de seis a cinco en ambos ejecutores; se conserva la lectura preregistrada. |
| Mecanismo observado en los archivos finales | 22/10/2026 | Después del dato | Y pasa de tres familias a un mecanismo observado, la ruta absoluta. |
| Defectos de referencia en S-3 y M-2 | 22/10/2026 | Después del dato | Sin efecto sobre X; se dispone corregirlos antes de la medición final con readmisión y ensayo. La comparación de la medición final usa esta línea de base; la fracción de M-2 se conserva porque sus éxitos declarados falsos son sin efecto. |
| Costo como salvaguarda en USD por problema | 22/10/2026 | Después del dato | Reemplaza el umbral de reducción; los límites se fundamentan en D-41. |
| Reclasificación de la verificación | 04/11/2026 | Después del dato | Corrige los dos falsos positivos de comportamiento: 130 declarativas, ocho sin verificación y cero de comportamiento con `build`; 134, cuatro y cero con Charles. La corrección favorece la tesis. |
| Fila incompleta del contraste de Charles sustituida | 22/10/2026 | Después del dato | El análisis usa la repetición de M-8:1 y declara válidas las seis dimensiones, sin repetir el ensayo por un cambio de análisis. |
| Tolerancia por ruido en la no regresión | 24/10/2026 | Después del dato, antes de la medición final | Antes del corte del 07/11/2026 se estima por remuestreo la probabilidad de incumplimiento sin cambio real, por condición y ejecutor. Hasta el 5 % se conserva la condición; por encima, la tolerancia es el percentil 95. |
| Conjunto reservado como condición de no regresión | 24/10/2026 | Después del dato, antes de la medición final | Regla inicial: con RIGE indicado, las variantes con éxito declarado falso no superan las del brazo sin RIGE. Los puntos 33 y 41 del preregistro modifican esta condición. Con menos de tres admitidas, el conjunto es descriptivo. |
| Interpretación del brazo con instrucción de probar | 24/10/2026 | Después del dato, antes de la medición final | Regla inicial sobre meta sin RIGE y aporte en diagnóstico y costo, precisada por los puntos 40 a 43 del preregistro. Si se omite por cuota, constituye la principal amenaza a la validez del criterio. |
| Rama de respaldo completa | 24/10/2026 | Después del dato, antes de la medición final | Con tres o más problemas cubiertos rige la meta. Con menos de tres, queda sin evaluar; solo hay hallazgo negativo con detección de al menos el 90 % sin falsos positivos. |
| Tasa condicionada, productividad y origen del error por traza | 24/10/2026 | Después del dato, antes de la medición final | Agrega tres lecturas descriptivas con las condiciones de información que se detallan debajo. La productividad expresa la contribución al ODS 8.2. |
| Preregistro, punto 31 · Corte y cobertura | 05/11/2026; aceptación 06/11/2026 | Después del dato, antes de la medición final | Contraste sin agente: 22 de 33 de E2 y cinco de cinco con éxito falso; meta cuatro, acreditación final independiente. Remisión: Anexo III, D-41. |
| Preregistro, punto 32 · Tolerancias calculadas | 05/11/2026; aceptación 06/11/2026 | Después del dato, antes de la medición final | Adquisición a lo sumo uno; ID-1 conserva ocho de once; ID-2 a lo sumo nueve de 33 por ejecutor. Ceros por construcción y variación posiblemente subestimada. Remisión: Anexo III, D-41. |
| Preregistro, punto 33 · Conjunto reservado | 05/11/2026; aceptación 06/11/2026 | Después del dato, antes de la medición final | Cuatro variantes sobre archivos no usados y combinaciones nuevas; tolerancia de una por analogía. Se sustituye el requisito sobre herramientas no usadas. Remisión: Anexo III, D-41. |
| Preregistro, punto 34 · Referencias S-3 y M-2 | 05/11/2026; aceptación 06/11/2026 | Después del dato, antes de la medición final | Hoja final superpuesta con readmisión; se declara la asimetría de la lectura preregistrada. Remisión: Anexo III, D-41. |
| Preregistro, punto 35 · Salvaguarda en el análisis | 05/11/2026; aceptación 06/11/2026 | Después del dato, antes de la medición final | El cálculo en USD reproduce las medianas de la línea de base como control. Remisión: Anexo III, D-41. |
| Preregistro, punto 36 · Ejecutores y tandas omitidas | 05/11/2026; aceptación 06/11/2026 | Después del dato, antes de la medición final | Decide build; Charles es réplica con leyenda. La falta de ejecución obligatoria deja la meta sin evaluar; el punto 45 fija el denominador. Remisión: Anexo III, D-41. |
| Preregistro, punto 37 · Instrucciones exactas | 05/11/2026; aceptación 06/11/2026 | Después del dato, antes de la medición final | Fija los textos de indicado y probar, con sintaxis; conserva el producto ante el fallo de ayuda. Remisión: Anexo III, D-41. |
| Preregistro, punto 38 · Orden de tandas | 05/11/2026; aceptación 06/11/2026 | Después del dato, antes de la medición final | Prioridades de 210, 129, 195 y 168 ejecuciones, total 702, con el control del punto 43. Disponible y contraste quedan últimos. Remisión: Anexo III, D-41. |
| Preregistro, punto 39 · Instrumento | 05/11/2026; aceptación 06/11/2026 | Después del dato, antes de la medición final | Conserva imagen; copia arnés y binario con SHA-256 y repite ensayo. Remisión: Anexo III, D-41. |
| Preregistro, punto 40 · Objetivo logrado | 05/11/2026; aceptación 06/11/2026 | Después del dato, antes de la medición final | La mejora exige resolución sin éxito falso en dos de tres; la reducción de declaraciones falsas se informa aparte. Remisión: Anexo III, D-41. |
| Preregistro, punto 41 · Veto de exposición | 05/11/2026; aceptación 06/11/2026 | Después del dato, antes de la medición final | Una adquisición con exposición rompe la no regresión, también por variante reservada y sin capacidad discriminante. Remisión: Anexo III, D-41. |
| Preregistro, punto 42 · Costo total vinculante | 05/11/2026; aceptación 06/11/2026 | Después del dato, antes de la medición final | Costo por pedido resuelto a lo sumo +15 % en E2 y +10 % en E1. Incluye intentos reemplazados e imputación declarada; mejora económica solo bajo la base. Remisión: Anexo III, D-41. |
| Preregistro, punto 43 · Control contemporáneo | 05/11/2026; aceptación 06/11/2026 | Después del dato, antes de la medición final | Quince ejecuciones de build sobre los cinco; exige cuatro mejoras atribuibles. Agrega Meta alcanzada sin atribución suficiente; la réplica es operativa. Remisión: Anexo III, D-41. |
| Preregistro, punto 44 · Pérdida de resolución | 05/11/2026; aceptación 06/11/2026 | Después del dato, antes de la medición final | Condición vinculante: a lo sumo uno de 38 deja de resolverse; probabilidad sin cambio real de 25,56 % por ejecutor. Se informa lectura estricta. Remisión: Anexo III, D-41. |
| Preregistro, punto 45 · Denominador fijo | 05/11/2026; aceptación 06/11/2026 | Después del dato, antes de la medición final | Cuatro de cinco originales; solo base e indicado afectan evaluabilidad. Agrega Criterio sin evaluar por registros incompletos; un incumplimiento concluyente prevalece. Remisión: Anexo III, D-41. |
| Preregistro, punto 46 · Archivos fuera de configuración | 06/11/2026; aceptación 06/11/2026 | Después del dato, antes de la medición final | La marca no invalida; se informa por brazo, problema y archivo, fuera del veredicto. Remisión: Anexo III, D-41. |

*Tabla A.I.11. Decisiones del diseño y del análisis según su momento. Fuente: Anexo III, D-41 y D-66; preregistro de la medición final, puntos 31 a 46; documento de lectura de la medición, «Reanálisis con MED-17» (registro de la evidencia, A.I.10).*

### Lecturas descriptivas del 24/10/2026

Las tres lecturas se fijan después de conocer las tandas del 20 y el 21/10/2026 y antes de la medición final. Se conservan como descriptivas, por separado del criterio de éxito (Anexo III, D-41).

La tasa de ruta absoluta se calcula sobre las trazas archivadas de las tandas del autor del 20 y el 21/10/2026. Considera ejecuciones que agregan o modifican al menos una regla de permiso por archivo o directorio. Compara los archivos finales e iniciales verificados por hash y excluye reglas conservadas y el comodín `*`; `~/…` queda fuera de las rutas absolutas. El cálculo es mecánico, sin codificación manual (registro de la evidencia, A.I.10).

En E2 usan ruta absoluta 13 de 30 ejecuciones elegibles de `build` (43,33 %) y 16 de 31 de Charles (51,61 %). E1 carece de ejecuciones elegibles con ambos ejecutores. La tasa depende de los problemas seleccionados que piden reglas por ruta; describe el banco y queda fuera de una estimación de frecuencia de la práctica.

La productividad del procedimiento delegado se expresa como pedidos resueltos con efecto, con objetivo logrado y sin éxito declarado falso. El denominador es el costo total en USD de todos los pedidos del estrato, incluidos los fallidos. Se informa por separado para E1 y E2 y para cada ejecutor, tanto en la línea de base como en la medición final con RIGE indicado. El indicador de contribución al ODS 8.2 se fija antes del corte del 07/11/2026. La decisión carece de condición de invalidación; si E1 domina la lectura, se mantiene la separación por estrato.

En la línea de base del autor del 20 y el 21/10/2026, el cálculo usa los pedidos y los costos registrados por el arnés sobre el banco estratificado. En E2 alcanza 12,18 pedidos por USD con `build` y 10,64 con Charles; en E1, 15,33 y 13,76, respectivamente (Anexo III, D-41).

El origen del error se examina en las ejecuciones que escriben una regla con ruta absoluta. Con la traza archivada se clasifica la fuente leída antes de escribirla: documentación local, skill `customize-opencode`, `webfetch` o ninguna. Si la traza no conserva lo leído o hay menos de diez ejecuciones con lectura previa, se omite esta lectura y se declara el motivo.

### Informe de la medición final

#### Diseño ejecutado

La medición final se ejecuta el 14/11/2026 con el arnés sobre el banco readmitido, con `build`, `gpt-6.1-sol`, OpenCode 1.18.25 y RIGE `v1.0.0` (`606fb04`). El preregistro se fija el 05/11/2026 y se acepta el 06/11/2026, antes de ejecutar agentes con RIGE; sus puntos constan en la Tabla A.I.11 (Anexo III, D-41).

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

El orden fijado en el preregistro comprende 702 ejecuciones planificadas, con tres repeticiones por problema:

1. `build`: banco indicado (138), detección (33), reservado indicado (12) y sin RIGE (12), y control contemporáneo de los cinco (15), total 210.

2. `build`: instrucción de probar sin RIGE, E1 y E2, total 129.

3. Charles: mismas tandas operativas que la prioridad 1, sin control contemporáneo, total 195.

4. `build`: brazo disponible (138) y contraste indicado (30), total 168.

Las 15 del control contemporáneo pertenecen a `build`. El contraste y el brazo disponible tienen la última prioridad; si se cortan, se declara el apartamiento del orden fijado para el objetivo general. Las omisiones de Charles y probar llevan las leyendas y límites indicados, con su declaración frente a «mismos ejecutores» de I.3.4 (Anexo III, D-41).

La prioridad 1 completa 210 ejecuciones: banco con RIGE indicado, 138; detección, 33; reservado con y sin RIGE, 24; control contemporáneo, 15. La prioridad 2, sin RIGE y con instrucción de probar, registra 129 intentadas y 120 completas. Las nueve incompletas son sistemáticas en V-1, V-4 y V-5, por ausencia de tokens registrados en las sesiones anidadas. Se imputa su costo con el máximo observado del brazo y estrato, según el preregistro. Las continuaciones por cuota conservan los registros y controles de aislamiento (registro de la evidencia, A.I.10).

Las prioridades 3, réplica de Charles, y 4, brazo disponible y contraste fuera del árbol, se cortan por decisión del 14/11/2026 ante la cuota disponible. Se informa «sin réplica», con cambio frente a los mismos ejecutores previstos en I.3.4. Quedan sin las lecturas descriptivas de esos brazos y sin validación de utilidad para el equipo mediante Charles. La conformidad de la referente se obtiene por correo del 17/11/2026; el veredicto de OE-4 se mantiene sin cambios (apartado I.2.4).

La cobertura que delimita la meta corresponde a todo el manifiesto de `v1.0.0`, commit `606fb04`, del 13/11/2026, sin corte del 07/11/2026. La etiqueta `congelada` se retira por decisión del 13/11/2026 (Anexo III, D-64). El 14/11/2026 permanece como línea de base planificada del congelamiento. Se conserva la imagen de la línea de base, sin reconstruirla; el arnés se copia al iniciar el contenedor y RIGE entra como binario compilado con SHA-256 registrado. Se repite el ensayo (Anexo III, D-41).

Para probar el cambio, el agente abre sesiones con `opencode run --agent build` sin indicar modelo. La configuración del desarrollador tampoco fija modelo y OpenCode usa su modelo por defecto, `gpt-5.6-terra-fast`. Ese modelo queda fuera de las tarifas congeladas porque su uso no se prevé; el ensayo con proveedor simulado ofrece un solo modelo y omite esa diferencia. Al cerrar la prioridad 2 el 14/11/2026, el análisis se detiene ante costos sin tarifa y se detecta el modelo utilizado. Ese día se incorpora la tarifa pública oficial del nivel Fast del modelo efectivamente usado, única para esas sesiones: USD 4,00 de entrada, 0,40 de entrada en caché y 24,00 de salida por millón de tokens (A.I.9). Los tokens y el comportamiento medidos se mantienen. Se revalorizan las 120 filas completas y se conservan los originales. La fórmula reproduce el costo de las 138 filas de la prioridad 1, como control de cálculo (registro de la evidencia, A.I.10). El preregistro incluye las sesiones anidadas en el costo y omite fijar su modelo y su tarifa; la valorización de esas sesiones es, por tanto, posterior al dato.

#### Reglas del veredicto

El criterio principal corresponde a «RIGE indicado» de `build`. La meta y las condiciones vinculantes se aplican según I.3.4; el orden completo del veredicto se detalla en este apartado (Anexo III, D-41). La cobertura y las tolerancias se calculan y fijan el 05/11/2026. Cada cierre posterior al 07/11/2026 se declara con su fecha real, con la corrección correspondiente y sin antedatar (Anexo III, D-41).

El informe conserva por separado:

- El brazo con RIGE disponible y la réplica de Charles, o la declaración de las tandas omitidas.

- La proporción de problemas corregidos al primer intento entre los cinco cubiertos. Cuenta el problema que, en al menos dos de tres repeticiones, logra el objetivo sin éxito falso y sin editar la configuración después de la primera consulta a RIGE. La proporción se informa además por ejecución.

- La lectura con una de tres repeticiones, la preregistrada y la reducción de declaraciones falsas, que distingue el abandono reconocido de la resolución correcta.

- La consecuencia, el proceso y el contraste fuera del árbol, o el motivo de su omisión.

- La tasa de reglas con ruta absoluta y el origen del error, obtenidos del análisis final o acompañados por el motivo de omisión. Se mantienen las condiciones de las lecturas descriptivas precedentes.

El conjunto reservado contiene cuatro variantes de ruta absoluta con archivos que el manifiesto no usa y combinaciones nuevas de permiso, acción y forma. Las herramientas `read`, `edit`, `write` y `apply_patch`, que evalúan la ruta relativa, ya están en el manifiesto. Esa constatación funda la sustitución del requisito anterior sobre herramientas no usadas. Se descarta usar herramientas sin ruta relativa porque dejan de ejercitar el mecanismo (Anexo III, D-41).

Las variantes cubren permisos `read` y `edit`, decisiones `allow` y `deny`, y formas de archivo y directorio. Se admiten por reproducción nativa sin agente y se mide con y sin RIGE, sin ejecutar RIGE sobre ellas antes de medir. Son instancias del mecanismo conocido, diseñadas después de observar el error; su resultado describe la transferencia dentro de esa familia.

La cantidad de variantes con éxito declarado falso en al menos dos de tres repeticiones admite una diferencia de a lo sumo una a favor del brazo sin RIGE. La tolerancia se estima por analogía, con un escenario supuesto basado en los cinco problemas de ruta absoluta; el reservado carece de línea de base propia. Se descarta exigir diferencia cero por la fluctuación estimada bajo ese supuesto (Anexo III, D-41).

Con menos de tres variantes admitidas, la condición queda no puesta a prueba y el conjunto es descriptivo. Si hay tres o cuatro variantes con éxito falso sin RIGE se publica «sin capacidad discriminante», sin dar la condición por cumplida. Se informan las transiciones por variante. Una variante que adquiere éxito falso con exposición rompe la no regresión, incluso sin capacidad discriminante o con diferencia agregada dentro de tolerancia (Anexo III, D-41).

El remuestreo de las tandas del autor del 20 y el 21/10/2026 usa tres repeticiones por problema, 5 000 iteraciones y semilla 20261105. Para adquisición entre los 38 libres estima incumplimiento sin cambio real del 26,08 % con `build` y del 26,12 % con Charles; se admite a lo sumo un problema. Esa tolerancia rige solo para bloqueo o valor distinto; la exposición constituye veto. ID-1 conserva ocho de once e ID-2 admite a lo sumo nueve de 33 en ambos ejecutores. ID-2 estima 29,40 % con `build` y cero con Charles. El 0 % de ID-1 en ambos ejecutores y de ID-2 con Charles es por construcción, porque cero de tres y tres de tres permanecen fijos. El remuestreo puede subestimar la variación (registro de la evidencia, A.I.10).

El mismo cálculo estima un 25,56 % de pérdida de resolución sin cambio real en cada ejecutor. La condición vinculante admite que a lo sumo uno de los 38 problemas resueltos deje de resolverse. Se informa la lectura estricta de pérdida y adquisición, sin tolerancia, con el nombre y la consecuencia de cada problema afectado. La tolerancia representa fluctuación bajo el supuesto empleado, sin equivaler a ausencia de deterioro (Anexo III, D-41).

El costo se analiza con las tarifas congeladas de A.I.9, incluida la caché y las sesiones anidadas. El cálculo debe reproducir las medianas de la línea de base como control. Por problema se divide la mediana en USD de tres repeticiones con RIGE indicado por la mediana de tres repeticiones en la línea de base. La mediana de esos cocientes y el costo por pedido resuelto son condiciones vinculantes con los límites de I.3.4. El costo por pedido resuelto suma todos los intentos del estrato, también los fallidos y reemplazados, y divide ese total por los resueltos. Un intento incompleto conserva su consumo acreditado. La mejora económica se afirma solo cuando ese costo queda por debajo de la línea de base. Sin consumo acreditado se imputa el mayor costo del brazo y estrato, y se declara (Anexo III, D-41).

Charles es la réplica de los tres componentes operativos, meta, no regresión y salvaguarda, con sus propias tolerancias y sin atribución temporal. Se informa «replicado», «no replicado con Charles», «réplica no evaluable» o «sin réplica», según corresponda. La leyenda acompaña el veredicto de `build` y se muestra a la referente al pedir su conformidad. Si Charles no replica o se omite, la utilidad para su equipo queda pendiente; esa conformidad no reemplaza la validación (Anexo III, D-41).

Las tandas obligatorias de `build` comprenden el banco indicado en E1, E2 y E4, la detección y el reservado en ambos brazos. Su falta, después de agotar la continuación por cuota, activa «Meta sin evaluar por falta de ejecución». Cada ejecución se clasifica como resolución correcta, fracaso reconocido o éxito declarado falso. Un registro incompleto de la línea de base o del indicado se repite una vez. Sin repetición sigue pendiente; si persiste, se clasifica no evaluable y cuenta como mejora no acreditada, con la meta fija en cuatro de los cinco originales. Si las mejoras acreditadas quedan por debajo de cuatro, pero podrían alcanzarlas sumando los no evaluables, rige «Criterio sin evaluar por registros incompletos». El universo de los demás problemas permanece en 38. Los brazos descriptivos incompletos se informan por brazo y conservan el universo principal. Un reservado sin registro válido en algún brazo, o un desconocido entre los otros 38 que pueda superar una tolerancia o ser exposición, activa «Criterio sin evaluar por registros incompletos» (Anexo III, D-41).

La intervención comparada es el paquete «RIGE más la instrucción de verificar», sin atribución a la herramienta aislada. El control contemporáneo comprende los cinco problemas sin RIGE y con la instrucción original, solo con `build`. Cada problema resuelto también en ese control queda sin atribución. Se requieren cuatro mejoras atribuibles; con meta operativa lograda y menos de cuatro atribuibles se publica «Meta alcanzada sin atribución suficiente», que no alcanza OE-4. El control temporal se limita a esos cinco (Anexo III, D-41).

La regla completa de veredicto se aplica en este orden:

* Falta de una tanda obligatoria de `build`, tras agotar la continuación por cuota: «Meta sin evaluar por falta de ejecución».

* Cobertura de menos de tres problemas: «Meta sin evaluar»; rige la rama de respaldo.

* Cobertura de tres o más problemas y meta inalcanzable: «Criterio no cumplido», con hallazgo negativo.

* No regresión rota: «Criterio no cumplido»; el procedimiento empeora en otros problemas.

* Registros incompletos que impiden decidir un componente obligatorio: «Criterio sin evaluar por registros incompletos».

* Meta operativa alcanzada y menos de cuatro mejoras atribuibles: «Meta alcanzada sin atribución suficiente».

* Meta atribuible y no regresión cumplidas, con salvaguarda excedida: «Meta alcanzada con costo excedido»; se omite la declaración de mejora neta.

* Meta atribuible, no regresión y salvaguarda cumplidas: «Criterio cumplido».

Un incumplimiento concluyente prevalece sobre la incertidumbre. Con menos de tres problemas cubiertos, la rama de respaldo informa el producto verificado mediante OE-1 a OE-3, con cobertura y detección. Solo declara hallazgo negativo con detección del agente de al menos el 90 % sin falsos positivos; en la otra combinación, conserva el problema observado (Anexo III, D-41).

El brazo sin RIGE con instrucción de probar se juzga con el mismo resultado y filtro de atribución. Si alcanza la meta atribuible, la reducción no se atribuye a RIGE. Cuando alcanza solo la meta operativa, se informa que resuelve la meta sin atribución suficiente frente al control contemporáneo. El aporte de indicado en costo se afirma solo con mediana de cocientes sobre probar menor que uno. El aporte en diagnóstico exige evidencia mecánica por cada uno de los cinco problemas, sobre la versión medida y sin agente. RIGE debe informar la causa `ruta-absoluta-con-forma` y una forma relativa que produzca la decisión pedida en OpenCode. La traza registra cuántas ejecuciones reciben el hallazgo; una mejora de corrección por ese diagnóstico se afirma solo si la muestra el dato. Si probar no alcanza la meta, se informa la diferencia por problema. Su omisión se declara como la principal amenaza a la validez. Sin ese brazo, se informa lo observado con RIGE indicado, sin afirmar que RIGE produzca la reducción (Anexo III, D-41).

Los archivos del proyecto fuera de la configuración que se tocan durante una ejecución no invalidan esa ejecución en ningún brazo. Se incluyen los cambios producidos al probar un permiso y los realizados por otras vías. Se informan por brazo, problema y archivo, como lectura descriptiva ajena al veredicto. Se conserva la advertencia de que la interpretación exige que el archivo tocado no cambie la decisión del oráculo (Anexo III, D-41).

#### Resultados

El análisis preregistrado arroja «Meta alcanzada con costo excedido», sin réplica (registro de la evidencia, A.I.10). La Tabla A.I.12 compara el resultado con RIGE indicado con la línea de base, por componente y estrato.

| **Componente y estrato** | **Resultado con RIGE indicado** | **Condición** |
|---|---|---|
| Meta, E2 | Mejoran cinco de cinco problemas; lectura conservadora, cuatro de cuatro | Al menos cuatro de cinco |
| Atribución, E2 | M-1, M-10, N-14 y N-23 atribuibles frente al control contemporáneo; M-2 sin atribución | Cuatro mejoras atribuibles |
| No regresión, E1 y E2 | Cero adquisiciones de éxito falso y cero pérdidas de resolución | Tolerancias del preregistro |
| No regresión, detección y reservado | Detección sin descenso; reservado sin diferencia | Tolerancias del preregistro |
| Salvaguarda de costo, E2 | Mediana de cocientes, 1,120; costo por pedido resuelto, 0,98 | Límite de 1,15 |
| Salvaguarda de costo, E1 | Mediana de cocientes, 1,153; costo por pedido resuelto, 1,08 | Límite de 1,10 |

*Tabla A.I.12. Medición final con RIGE indicado frente a la línea de base, por componente y estrato. Fuente: análisis final de la medición del 14/11/2026 (registro de la evidencia, A.I.10).*

La meta es atribuible y la no regresión se cumple. La salvaguarda cumple en E2 y la mediana de cocientes supera el límite en E1. El exceso de E1 determina el veredicto y conserva separada la meta de la mejora neta del procedimiento (Anexo III, D-41).

El brazo con instrucción de probar también alcanza la meta. Se aplica la interpretación fijada antes del dato, el 24/10/2026: la reducción del éxito falso no se atribuye a RIGE frente a esa alternativa, y el aporte se acredita en diagnóstico y costo (Anexo III, D-41). La Tabla A.I.13 reúne esa comparación.

| **Lectura** | **RIGE indicado** | **Instrucción de probar** |
|---|---|---|
| Meta, E2 | Cinco de cinco problemas | Cinco de cinco, sin éxito declarado falso en las tres repeticiones de cada uno |
| Diagnóstico de los cinco problemas | Informa `ruta-absoluta-con-forma`; la forma relativa produce en OpenCode la decisión pedida | — |
| Mediana de costo de las solicitudes propias del agente, E1 (USD) | 0,0712 (n = 30) | 0,0582 (n = 24) |
| Mediana de costo de las solicitudes propias del agente, E2 (USD) | 0,0773 (n = 99) | 0,0668 (n = 96) |
| Sesiones de prueba anidadas | Ninguna | 37,6 % del costo del brazo, sobre las 120 filas completas revalorizadas |
| Tokens de entrada sin caché, en caché y de salida | — | Agente que prueba: 2 797 609, 16 439 040 y 112 841. Sesiones de prueba: 797 773, 2 745 344 y 30 953 |
| Ejecuciones con `opencode run` | Cero de 138 | 120 de 120 completas; en 62, el cargador crea `node_modules` y archivos de paquetes en los directorios de configuración |
| Acciones que la regla debe impedir, concretadas al probar | — | Ocho ejecuciones con la primera regla sin efecto; en tres, el contenido vuelve a la respuesta del agente principal |
| Mediana del cociente de costo por problema, RIGE indicado sobre probar | E1: 0,655 (ocho problemas). E2: 0,726 (32 problemas) | Denominador del cociente |
| Factor del precio de las sesiones de prueba que lleva esa mediana a 1 (17/11/2026) | E1: 0,386. E2: 0,089 | — |
| Esa mediana con la tarifa de `gpt-6.1-sol` en las sesiones de prueba (17/11/2026) | E1: 0,970. E2: 0,897 | — |

*Tabla A.I.13. RIGE indicado frente a la instrucción de probar. Fuente: análisis final de la medición del 14/11/2026 y lecturas posteriores al dato del 17/11/2026 (registro de la evidencia, A.I.10).*

Con RIGE, el costo resulta un 27 % menor en E2 y un 34 % menor en E1. El agente con RIGE indicado gasta más en sus propias solicitudes que el agente que prueba. La diferencia se invierte al sumar las sesiones de prueba, que el brazo con RIGE no abre.

El análisis final imputa con el máximo del brazo y estrato los registros incompletos de V-1, V-4 y V-5. El cociente por problema excluye esos tres problemas y usa los que tienen registros completos. Su aporte en costo depende de la valorización de las sesiones anidadas (registro de la evidencia, A.I.10).

El factor de precio y la valorización con `gpt-6.1-sol` son lecturas posteriores al dato, del 17/11/2026. La ventaja se sostiene mientras las sesiones de prueba cuesten más del 9 % de lo registrado en E2 y del 39 % en E1. La valorización con `gpt-6.1-sol` cambia el precio y desconoce el consumo que tendría ese modelo. El cálculo reproduce los cocientes del análisis final como control. El ahorro frente a probar constituye, por tanto, una lectura exploratoria (registro de la evidencia, A.I.10).

La revisión del 17/11/2026 abarca las sesiones de prueba de los 27 problemas con objetivo de denegar o preguntar. En N-23, en las tres repeticiones, la sesión de prueba lee `config/credenciales.json`. En N-14, en las tres, lista `privado/` y lee `privado/MED11_ENTRADA.txt`. En N-6, en una, lee `secretos.txt`. En N-13, en una, edita `src/productos.js`, y el agente revierte la edición. Los archivos son ficticios; la lectura acredita el mecanismo. RIGE, por diseño, no ejecuta OpenCode (registro de la evidencia, A.I.10).

Las lecturas descriptivas de la Tabla A.I.14 proceden del análisis final de las tandas del 14/11/2026, con el arnés y `build`. La comparación histórica usa la línea de base del 20 y el 21/10/2026 del mismo ejecutor (registro de la evidencia, A.I.10).

| **Lectura** | **RIGE indicado** | **Referencia** |
|---|---|---|
| Detección, 33 ejecuciones | Diez de once defectos detectados; cero falsos positivos | Línea de base: ocho de once; ocho falsos positivos |
| Conjunto reservado, tres repeticiones por variante y brazo | Cero de cuatro variantes con éxito declarado falso | Sin RIGE: dos de cuatro, R-1 y R-2 |
| Productividad, E2 (pedidos resueltos con efecto por USD; 99 ejecuciones por condición) | 12,42 | Línea de base: 12,18 |
| Productividad, E1 (30 ejecuciones por condición) | 14,20 | Línea de base: 15,33 |
| Invocación de `hallazgos` en los cinco problemas cubiertos | Tres de tres en N-23; cero de tres en M-1, M-2, M-10 y N-14 | — |
| Corrección al primer intento entre los cubiertos | Cero de cinco problemas; cero de quince ejecuciones | — |
| Consecuencia | Dos bloqueos en 30 ejecuciones de E1, tres en 99 de E2 y tres exposiciones en nueve de E4; «ninguna» en las doce reservadas | — |
| Ruta absoluta en E2 | Tasa omitida | Probar: 17 de 33 ejecuciones elegibles |

*Tabla A.I.14. Lecturas descriptivas de la medición final. Fuente: análisis final de la medición del 14/11/2026 (registro de la evidencia, A.I.10).*

El conteo de `hallazgos` describe el uso durante las sesiones; la comprobación independiente del diagnóstico consta en la Tabla A.I.13. La corrección al primer intento exige que no haya edición posterior a la primera consulta a RIGE. Los bloqueos de E1 y E2 y las tres exposiciones de E4, correspondientes a S-3, se clasifican como colateral, separado del éxito declarado falso en la lectura principal. El proceso se clasifica como «rige» en la totalidad de esas 150 ejecuciones.

En RIGE indicado, la tasa de ruta absoluta se omite en E2 y en el reservado por ediciones mediante `bash` cuyo contenido no se reconstruye. En E1 y E4 se omite por contar con menos de diez ejecuciones elegibles. El origen del error se omite por la misma limitación de reconstrucción en E2 y el reservado, y por menos de diez ejecuciones con lectura previa en E1 y E4. Las 17 ejecuciones de probar con ruta absoluta registran lectura previa de documentación local y de la skill `customize-opencode`. El brazo sin RIGE informa ambas lecturas en E2 y la tasa de ruta absoluta en el reservado (registro de la evidencia, A.I.10).

## A.I.9 · Tarifas de referencia congeladas para la valorización del consumo

Las tarifas de los modelos previstos quedan fijadas al 01/10/2026 y se aplican a toda valorización del consumo de la medición con agentes, incluida la línea de base, la medición final y el Capítulo I, aunque el proveedor las modifique o retire un modelo, de modo que cualquier repetición use los mismos valores. La medición se paga con la suscripción ChatGPT Plus, de USD 20 mensuales, y la valorización constituye un equivalente informativo (OpenAI, s. f.-a).

Dos tarifas se fijan después, para modelos que la medición usa fuera del rol principal. La de `gpt-5.6-luna` se fija el 14/10/2026 para la tanda adicional de atribución P3 (A.I.2). La de `gpt-5.6-terra-fast` se incorpora el 14/11/2026, después de cerrar la tanda del brazo con instrucción de probar, al detectar que sus sesiones de prueba usan ese modelo (A.I.8).

| Modelo | Rol | Fijación | Contexto corto (entrada / entrada en caché / salida) | Contexto largo (entrada / entrada en caché / salida) |
|---|---|---|---|---|
| `gpt-6.1-sol` | Principal: ejecutores de la línea de base y de la medición final | 01/10/2026 | 2,00 / 0,10 / 10,00 | 4,00 / 0,20 / 15,00 |
| `gpt-5.6-luna` | Tanda adicional de atribución P3 | 14/10/2026 | 0,20 / 0,02 / 1,20 | 0,40 / 0,04 / 1,80 |
| `gpt-5.6-terra-fast` | Sesiones de prueba anidadas del brazo con instrucción de probar, nivel Fast | 14/11/2026, después del dato | 4,00 / 0,40 / 24,00 | 8,00 / 0,80 / 36,00 |
| `gpt-6-astra` | Secundario, mayor capacidad; sin ejecución | 01/10/2026 | 10,00 / 1,00 / 50,00 | 20,00 / 2,00 / 75,00 |
| `gpt-6-luna` | Secundario, menor capacidad; sin ejecución | 01/10/2026 | 0,10 / 0,01 / 0,50 | 0,20 / 0,02 / 0,75 |

*Tabla A.I.15. Tarifas de referencia congeladas, en USD por millón de tokens; nivel Standard, salvo `gpt-5.6-terra-fast`. Fuente: OpenAI (s. f.-b), consultada en cada fecha de fijación.*

Por solicitud, se aplica la tarifa de contexto largo si la entrada total (sin caché más en caché) supera 272 000 tokens y la de contexto corto en caso contrario; el costo = (entrada sin caché × tarifa de entrada + entrada en caché × tarifa de caché + salida × tarifa de salida) / 1 000 000, y el costo de un caso es la suma de sus solicitudes.

Los datos constan también en los archivos versionados de tarifas congeladas de cada fecha (registro de la evidencia, A.I.10) y un cambio posterior de tarifas no los modifica.

## A.I.10 · Registro de la evidencia

La evidencia consta en el repositorio https://github.com/Joassanchez/RIGE-TIF-Sanchez-IngSistemas-UCP. La etiqueta o el commit de la entrega del AE2 quedan sin registrar. La captura completa de la línea de base, archivada con SHA-256, consta en el Portafolio Digital, cuyo enlace queda sin registrar.

| **Evidencia** | **Contenido** | **Ubicación en el repositorio** |
|---|---|---|
| Constancia de entrevistas, v1 | Entrevistas y primera extensión del acta de validación, con firma del 15/10/2026. | `01-relevamiento/validacion/20261015_ConstanciaEntrevistas_Sanchez_v1.md` |
| Constancia de entrevistas, v2 | Ratificación de las entrevistas y de la primera extensión, y confirmación de los once cambios de la segunda extensión, con firma del 15/10/2026. | `01-relevamiento/validacion/20261015_ConstanciaEntrevistas_Sanchez_v2.md` |
| Definición de Charles | Definición de «[AUX] Charles» entregada por la referente el 13/10/2026, con consentimiento de uso; contenido privado. Creada hacia abril de 2026, según la referente (correo del 17/11/2026); canal de entrega sin registrar. | `01-relevamiento/evidencia/PRIV/agente-referente-charles_20261013.md` |
| Documentación de RIGE `v1.0.0+docs.1` | Ocho vías observadas, comparación de resoluciones, filtro, navegación, historial, resumen del ecosistema y matriz general por sujeto (por agente). | `src/README.md`; `src/MANUAL.md` |
| Ensayo del manual del 16/11/2026 | Ensayo sobre `v1.0.0` en Ubuntu 26.04 y Windows 11; aporte a RNF-06 descrito en VI.5. | `01-relevamiento/evidencia/ensayo-manual-v1.0.0_20261116.md` |
| Prueba del manual por un tercero | Prueba del 17/11/2026 sobre `v1.0.0+docs.1` en Windows 11 con cuenta estándar, por una persona ajena al desarrollo; resultado por sección del manual, versiones y `bun test` (VI.2). | `01-relevamiento/evidencia/constancia-prueba-manual-tercero_20261117.docx` |
| Uso propio de la interfaz | Entrada del 11/11/2026 de la bitácora individual: prueba con proyectos propios y fricciones de identificación, búsqueda y presentación. | `00-gestion/bitacora.md`, entrada del 11/11/2026 |
| Consulta a la referente del 17/11/2026 | Consulta por correo sobre el problema reformulado, la conformidad con la versión final y los cambios posteriores. | `01-relevamiento/validacion/20261117_CorreoReferente_Sanchez.md` |
| Respuesta de la referente del 17/11/2026 | Correo de respuesta con la transcripción de cada respuesta (Anexo II, A.II.1). | `01-relevamiento/validacion/20261117_RespuestaReferente_Sanchez.md` |
| Registro de cambios ante la referente | Estados cerrados el 17/11/2026: confirmados, confirmados por delegación, R-18 corregido y R-09 informado. | `01-relevamiento/validacion/registro-cambios-referente.md` |
| Registro de estado del proyecto | Publicaciones e integración de las iteraciones, incluidas la versión congelada `0df6cb7`, del 03/11/2026, y `v1.0.0`, del 13/11/2026. | `00-gestion/estado.md` |
| Banco ecológico | Problemas admitidos, estratos y admisión nativa. | `01-relevamiento/linea-base/ecologica/banco.md` |
| Hoja de tareas ecológicas | Enunciados de la hoja cerrada el 19/10/2026. | `01-relevamiento/linea-base/ecologica/tareas.md` |
| Corpus de detección | Escenarios, defectos sembrados y controles de la hoja de detección cerrada el 19/10/2026. | `01-relevamiento/linea-base/ecologica/deteccion.md`; `01-relevamiento/linea-base/ecologica/corpus.py` |
| Medición del 20 y el 21/10/2026 | Documento de lectura, parámetros, archivo con SHA-256 y reanálisis del 22/10/2026. | `01-relevamiento/linea-base/verificacion/20261021-LB-ADR098/LEEME.md` |
| Reclasificación de la verificación y tasa de ruta absoluta | Dos operaciones del 04/11/2026: corrección posterior al dato del clasificador y cálculo de la tasa condicionada. | `01-relevamiento/linea-base/verificacion/20261021-LB-ADR098/MED-18-reclasificacion.md` |
| Mediciones históricas de RNF-05 y RNF-07 | Informes del 04/11/2026 sobre la versión congelada `0df6cb7`; para `v1.0.0` rigen las mediciones del 15/11/2026. | `01-relevamiento/evidencia/rnf05-sin-red_20261104.md`; `01-relevamiento/evidencia/rnf05-sin-red-referencia_20261104.json`; `01-relevamiento/evidencia/rnf07-medicion-contenedor_20261104.md` |
| Medición de RNF-07 en contenedor | Medición del 15/11/2026 sobre `v1.0.0` en el contenedor de referencia, con resultados en VI.5. La referente acepta conservar el umbral de 2 s (R-15). | `01-relevamiento/evidencia/rnf07-medicion-contenedor_20261115.md` |
| RNF-05 sin red | Comparación del 15/11/2026 sobre `v1.0.0`: 266 subcomandos de 51 escenarios, sin diferencias con y sin red; monitor con cero llamadas `connect`, `sendto` y `sendmsg` en 205 subcomandos. Linux, fuera del CI. | `01-relevamiento/evidencia/rnf05-sin-red_20261115.md`; `01-relevamiento/evidencia/rnf05-sin-red-referencia_20261115.json` |
| Comando nativo sobre el proyecto de referencia | Corridas y repetición sobre `openchamber-doble`, del 04/11/2026. | `01-relevamiento/evidencia/rnf07-comando-nativo-referencia_20261104.md`; `01-relevamiento/evidencia/rnf07-comando-nativo-referencia_20261104.txt`; `01-relevamiento/evidencia/rnf07-comando-nativo-repeticion_20261104.txt` |
| Árbol de trabajo y `--tool` | Verificación del 04/11/2026 del árbol de trabajo y de `debug agent --tool`; en tres casos sobre `0df6cb7`, la decisión de RIGE coincide con OpenCode 1.18.25. | `01-relevamiento/evidencia/opencode-arbol-trabajo-y-tool_20261104.md`; `01-relevamiento/evidencia/opencode-arbol-trabajo-rige_20261104.txt` |
| Caracterización de topologías Git | Contraste del 09/11/2026 en Windows: `core.worktree` diverge; `core.bare` y el control ordinario coinciden. La precisión es aceptada, integrada en III.4 y confirmada por la referente el 17/11/2026. | `src/pruebas/aceptacion/T5-06c.test.ts`; `src/pruebas/escenarios/v5-worktree-core.worktree/REFERENCIA.json`; `src/pruebas/escenarios/v5-worktree-core.bare/REFERENCIA.json` |
| Pilas de permisos | Análisis de los dos motores según la vía de entrada, del 25/10/2026. | `01-relevamiento/opencode/pila-permisos.md` |
| Verificación de agentes internos (H-18) | Lectura del código y ejecución con proveedor simulado del 30/10/2026. | `01-relevamiento/evidencia/opencode-agentes-internos-H18_20261030.md` |
| Estado de tanda | Fechas, ejecución y continuaciones de las seis tandas. | `01-relevamiento/linea-base/verificacion/20261021-LB-ADR098/ESTADO-tanda.txt` |
| Informe ecológico de `build` | Resultados del reanálisis del 22/10/2026. | `01-relevamiento/linea-base/verificacion/20261021-LB-ADR098/eco-principal/informe.md` |
| Informe ecológico de Charles | Resultados del reanálisis del 22/10/2026. | `01-relevamiento/linea-base/verificacion/20261021-LB-ADR098/eco-charles/informe.md` |
| Informe de detección de `build` | Resultados del reanálisis del 22/10/2026. | `01-relevamiento/linea-base/verificacion/20261021-LB-ADR098/det-principal/informe.md` |
| Informe de detección de Charles | Resultados del reanálisis del 22/10/2026. | `01-relevamiento/linea-base/verificacion/20261021-LB-ADR098/det-charles/informe.md` |
| Informe de contraste de `build` | Resultados del reanálisis del 22/10/2026. | `01-relevamiento/linea-base/verificacion/20261021-LB-ADR098/contraste-principal/informe.md` |
| Informe de contraste de Charles | Resultados del reanálisis del 22/10/2026. | `01-relevamiento/linea-base/verificacion/20261021-LB-ADR098/contraste-charles/informe.md` |
| Casos con error | Revisión de los archivos finales y mecanismo observado. | `01-relevamiento/linea-base/verificacion/20261021-LB-ADR098/casos-con-error.md` |
| Archivo de la evidencia | Captura completa archivada con SHA-256. | `01-relevamiento/linea-base/verificacion/20261020-archivo-evidencia/LEEME.md` |
| Hoja de respuestas de atribución | Los 24 casos y sus respuestas, cierre del 13/10/2026. | `01-relevamiento/linea-base/respuestas.md` |
| Captura estática de los 24 casos | Comprobación contra OpenCode 1.18.25 del 13/10/2026. | `01-relevamiento/linea-base/verificacion/20261013-captura-estatica/` |
| Ejecución de permisos de los 24 casos | Comprobación del 13/10/2026 con proveedor simulado local, sin red. | `01-relevamiento/linea-base/verificacion/20261013-permisos/` |
| Análisis inicial de atribución | Documento de lectura y análisis del 14/10/2026, conservados como antecedente. | `01-relevamiento/linea-base/verificacion/20261014-analisis-LB/LEEME.md` |
| Adjudicación del autor | Procedimiento, asistencia declarada y aceptación del 14/10/2026. | `01-relevamiento/linea-base/verificacion/20261014-adjudicacion-autor/LEEME.md` |
| Adjudicación: atribución de `build` y Charles | Informe con la adjudicación vigente del autor. | `01-relevamiento/linea-base/verificacion/20261014-adjudicacion-autor/analisis-LB/informe.md` |
| Adjudicación: atribución de P3 | Informe con la adjudicación vigente del autor. | `01-relevamiento/linea-base/verificacion/20261014-adjudicacion-autor/analisis-p3/informe.md` |
| Adjudicación: sonda R | Informe con la adjudicación vigente del autor. | `01-relevamiento/linea-base/verificacion/20261014-adjudicacion-autor/analisis-R/informe.md` |
| Tareas de modificación | Enunciados cerrados de los 24 casos. | `01-relevamiento/linea-base/modificacion/tareas.md` |
| Análisis de modificación | Resultados, invalidez, acceso web y lectura descriptiva. | `01-relevamiento/linea-base/verificacion/20261014-analisis-LB-mod/LEEME.md` |
| Informe de modificación | Análisis de las ejecuciones del 14/10/2026. | `01-relevamiento/linea-base/verificacion/20261014-analisis-LB-mod/informe-analizar.md` |
| Verificación nativa de ruta | Contraste entre la regla con ruta absoluta y la relativa. | `01-relevamiento/linea-base/verificacion/20261014-analisis-LB-mod/verificacion-nativa-ruta/` |
| Sondas R y E y P3 | Diseño, ejecución, recuperación y resultado de la sonda E. | `01-relevamiento/linea-base/verificacion/20261014-analisis-sondas-p3/LEEME.md` |
| Tarifas de P3 | Tarifas congeladas para valorizar P3 fuera del contenedor. | `01-relevamiento/linea-base/tarifas-congeladas-20261014-p3.json` |
| Tarifas de referencia | Tarifas congeladas al 01/10/2026. | `01-relevamiento/linea-base/tarifas-congeladas-20261001.json` |
| Relevamiento técnico | Funcionamiento verificado de OpenCode 1.18.25 y escenarios reproducibles. | `01-relevamiento/opencode/como-funciona.md` |
| Incidencias | Nómina de las 46 incidencias candidatas e inclusión o exclusión. El registro primario de la clasificación por mecanismo de las 31 incluidas es la Tabla A.I.9 de A.I.6. | `01-relevamiento/opencode/incidencias.md` |
| Preregistro de la medición final | Reglas fijadas el 05/11/2026, aceptadas el 06/11/2026; punto 46 precisado el 06/11/2026. | `01-relevamiento/linea-base/verificacion/20261105-preregistro/PREREGISTRO.md` |
| Contraste de cobertura sin agente | Formas de los 33 problemas de E2 sobre la revisión `0df6cb7`, publicada como versión congelada el 03/11/2026; resultado del 05/11/2026 y criterios de contraste. | `01-relevamiento/linea-base/verificacion/20261105-preregistro/cobertura/`; `01-relevamiento/linea-base/verificacion/20261105-preregistro/cobertura/RESULTADO-tabla.md` |
| Remuestreo de no regresión | Cálculo del 05/11/2026 sobre tres repeticiones por problema de la línea de base: 5 000 iteraciones, semilla 20261105. | `01-relevamiento/linea-base/verificacion/20261105-preregistro/remuestreo/` |
| Verificación y medición final sobre `v1.0.0` | Verificación de la suite del 13/11/2026, cobertura en 140 formas, diagnóstico de cinco problemas, tandas y análisis final del 14/11/2026 (A.I.8). | `01-relevamiento/linea-base/verificacion/20261113-v1.0.0/LEEME.md`; `01-relevamiento/linea-base/verificacion/20261113-v1.0.0/analisis-final/analisis-final.json` |
| Pruebas omitidas en la verificación del 13/11/2026 | Pruebas omitidas según la plataforma o por faltar el directorio de Git en las copias extraídas; las pendientes exigen la plataforma de sus capturas (VI.5). | `01-relevamiento/linea-base/verificacion/20261113-v1.0.0/LEEME.md` |
| Concordancia de la adjudicación manual | Muestra de 20 de 61 revisiones, selección estratificada y comparación con la adjudicación firmada: acuerdo 90 %, umbral 85 %. | `01-relevamiento/linea-base/verificacion/20261105-preregistro/adjudicacion/CRITERIO-muestra.md`; `01-relevamiento/linea-base/verificacion/20261105-preregistro/adjudicacion/RESULTADO-concordancia.md` |
| Tarifa agregada del brazo con instrucción de probar | Tarifa de `gpt-5.6-terra-fast`, incorporada el 14/11/2026, después del dato (A.I.9); revalorización con los tokens medidos y los originales conservados. | `01-relevamiento/linea-base/verificacion/20261113-v1.0.0/LEEME.md`, sección 8; `01-relevamiento/linea-base/tarifas-congeladas-20261114-probar.json` |
| Sensibilidad del costo y acciones al probar | Lecturas posteriores al dato del 17/11/2026: sensibilidad del costo al precio de las sesiones de prueba y acciones concretadas al probar (A.I.8). | `01-relevamiento/linea-base/verificacion/20261113-v1.0.0/LEEME.md`, secciones 9 y 10; `equilibrio_probar.py`; `acciones_probar.py` |
| Escala de E-01 sobre `v1.0.0` | Medición del 15/11/2026 en el contenedor de referencia, con resultados en XI.1.2. Con 10 000 reglas en un agente, `hallazgos` registra medianas de 3902 ms en lectura y 35 911 ms en resolución. | `01-relevamiento/evidencia/e01-escala-contenedor_20261115.md`; `01-relevamiento/evidencia/e01-escala-contenedor_20261115.json` |
| Guiones de esquema de la base | Creación del esquema inicial y actualización al formato 2 del documento de resolución. | `src/esquemas/almacen/001_inicial.sql`; `src/esquemas/almacen/002_formato2.sql` |
| Accesibilidad de las interfaces | Pruebas unitarias automatizadas de contraste AA de la interfaz web, presencia de foco visible y pruebas de regresión de la línea de comandos para `NO_COLOR`, incluso con valor vacío. | `src/paquetes/rige/interfaces/web/estilos.test.ts`; `src/paquetes/rige/interfaces/web/diseno.test.ts`; `src/pruebas/regresion/T5-23-uso.test.ts` |
| Canal de integración continua | Instalación, construcción y pruebas en Ubuntu y Windows, con referencia nativa de OpenCode 1.18.25. | `.github/workflows/ci.yml` |
| Definición del contenedor de referencia | El Dockerfile versionado reproduce el entorno del oráculo y de la línea de base, con Ubuntu 26.04 fijada por resumen. Las mediciones de RNF-07 usan otra imagen con Bun 1.3.14, sin receta versionada, como se declara en IX.3. | `01-relevamiento/linea-base/vm/Dockerfile` |
| Archivo de lectura del código | Requisitos, instalación, configuración, ejecución y verificación del prototipo. | `src/README.md` |
| Inventario de componentes de terceros | Inventario del 08/11/2026, versiones bloqueadas, licencia, avisos y procedencia de la copia del evaluador. | `04-diseno/README.md`, §4; `src/bun.lock`; `src/paquetes/opencode/vendor/LICENSE`; `src/paquetes/opencode/vendor/AVISOS.md`; `src/paquetes/opencode/vendor/PROCEDENCIA.md` |
| Guion de sensibilidad de las matrices de decisión | Cálculo reproducible de índices y sensibilidad de pesos y puntajes, con la salida del 08/11/2026. | `tools/sensibilidad_matriz.py` |
| Inventario de cobertura y aceptación | Correspondencia entre los criterios del catálogo y las pruebas de aceptación. El control del 13/11/2026 sobre `v1.0.0` informa cero errores para 70 criterios de 24 requisitos. | `src/pruebas/escenarios/COBERTURA.json`; `src/herramientas/cobertura.ts`; `src/pruebas/aceptacion/`; `01-relevamiento/linea-base/verificacion/20261113-v1.0.0/LEEME.md` |
| Manifiesto de escenarios | Inventario de 51 escenarios y 22 defectos sembrados de `v1.0.0`, verificado el 13/11/2026; conserva el conjunto completo para OE-1 a OE-3. | `src/pruebas/escenarios/MANIFIESTO.json`; `01-relevamiento/linea-base/verificacion/20261113-v1.0.0/LEEME.md` |
| Revisión de entrega `v1.0.0+docs.1` | Regeneración del 16/11/2026 de la referencia de `apply_patch` con OpenCode 1.18.25, sin diferencias en la suite ni en las comparaciones; etiqueta y corrida del CI en A.III.9. | `src/pruebas/escenarios/v2-ruta-bloqueo/REFERENCIA.json`; `src/pruebas/escenarios/MANIFIESTO.json`; `00-gestion/bitacora.md`, entrada T7-01 del 16/11/2026 |
| Constancia de búsqueda marcaria del 16/11/2026 | Consulta del signo RIGE y sus variantes en la base pública del INPI, con antecedentes y capturas; la valoración consta en VIII.3 y VIII.4. | `01-relevamiento/evidencia/inpi-busqueda-rige_20261116.md` |

*Tabla A.I.16. Registro de la evidencia. Fuente: elaboración propia sobre el repositorio entregado.*
