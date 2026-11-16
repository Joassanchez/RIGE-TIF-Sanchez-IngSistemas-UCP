## I.6 · Descripción detallada del Sistema de Información

### I.6.1 · Elementos del ecosistema y criterio de inclusión

RIGE abarca los elementos de configuración que determinan el comportamiento de los agentes o su capacidad de acción en un proyecto de OpenCode 1.18.25, con las exclusiones del apartado I.6.5. El criterio comprende los elementos declarados por el usuario y los nativos documentados, como los agentes `build` y `plan`.

El agente es el eje de la representación porque sobre él se manifiesta el efecto de la configuración. Se descarta organizarla por archivo porque este representa una entrada y presupone que quien se incorpora a un proyecto ajeno conoce qué archivos existen (Anexo III, D-08).

La Tabla 6 delimita la información considerada para cada elemento. La resolución comprometida informa valores por agente y clave; la consulta del estado completo de los demás elementos queda diferida (RF-14; apartado III.4). La representación de las relaciones entre elementos queda diferida (RF-13; apartado III.4).

| **Elemento** | **Información considerada en la resolución** |
|--------------|----------------------------------------------|
| Agentes y subagentes | Valores efectivos, procedencia, declaraciones desplazadas y permisos de los declarados por el usuario y los nativos, incluidos los internos verificados (Anexo I, A.I.3, resultado 18) |
| Proveedores y modelos | Modelo efectivo por agente y proveedor declarado |
| Permisos | Decisión por acción, cadena de reglas y regla determinante |
| Instrucciones | Archivos de alcance global y de proyecto como entradas |
| Comandos | Definición efectiva y procedencia |
| Skills | Disponibilidad y ubicación |
| Servidores MCP | Declaración efectiva y estado de habilitación |
| Servidores LSP | Servidor efectivo por lenguaje, procedencia de la declaración y estado de habilitación |
| Plugins | Declaración, origen y estado de carga declarado |

*Tabla 6. Elementos del ecosistema e información considerada por RIGE. Fuente: elaboración propia sobre el esquema de configuración de OpenCode 1.18.25, verificado en el Anexo I, A.I.3.*

### I.6.2 · Componentes funcionales

La Tabla 7 reúne seis funciones que descubren las entradas de configuración, resuelven sus valores y explican los resultados.

Las funciones se exponen por dos interfaces sobre las mismas resoluciones. La interfaz de línea de comandos es la interfaz completa: ofrece las consultas comprometidas con salida estructurada para agentes, otras herramientas y desarrolladores que trabajan en la terminal. La interfaz web local se limita a formularios y vistas de consulta para la inspección humana.

Esta distribución responde a la práctica relevada: el equipo consultado ya interroga la configuración mediante un agente con permisos elevados (Anexo I, A.I.5). Se descarta conservar solo la interfaz gráfica porque dejaría sin atender a ese consumidor programático (Anexo III, D-17).

| **Cód.** | **Función** | **Descripción** | **Objetivo** |
|----------|-------------|-----------------|--------------|
| F1 | Descubrimiento del ecosistema | Localiza las entradas aplicables y los elementos declarados, con archivo y posición cuando corresponde. Registra las sustituciones de variables de entorno y de archivos. Advierte cuando la versión instalada de OpenCode difiere de la 1.18.25. | OE-1 |
| F2 | Resolución con procedencia | Determina el valor efectivo de cada clave de un agente, con la declaración determinante, las declaraciones desplazadas o la indicación de valor implícito. Presenta el resultado en forma tabular. Conserva y recupera resoluciones fechadas (RF-17). | OE-1 |
| F3 | Relaciones del ecosistema | Representaría los vínculos entre modelos, agentes, comandos, herramientas de servidores MCP y skills. Diferida fuera del período (RF-13, Could; apartado III.4). | — |
| F4 | Explicación de permisos | Evalúa la decisión para un agente y una acción, con la cadena de reglas, la regla determinante y su explicación. Distingue reglas nativas y declaradas. | OE-2 |
| F5 | Verificación y resumen | Detecta referencias no resueltas, reglas de permiso sin efecto, elementos sin uso, sustituciones sin valor, entradas ilegibles y entradas descartadas sin error visible (RF-07). Advierte cuando una declaración desactiva o debilita una protección nativa (RF-09). | OE-3 (seis tipos de hallazgo); OE-2 (aviso de protección nativa) |
| F6 | Exploración y exportación | Informa la localización de las declaraciones para su apertura desde el editor o la terminal. | — |

*Tabla 7. Componentes funcionales de RIGE y objetivo que verifica cada uno. Fuente: elaboración propia.*

La explicación en lenguaje natural se reserva para las decisiones de permiso de F4 y los hallazgos de F5, donde responde el motivo del resultado. Es determinista, idéntica ante entradas idénticas y sin conexión saliente. Se descarta generarla con un modelo de lenguaje porque exigiría conexión saliente y agregaría variabilidad ante entradas idénticas (Anexo III, D-21).

La explicación se presenta junto a cada decisión y hallazgo en la interfaz web local. Por línea de comandos se solicita con `--explicar` y contiene el mismo texto; sin esa opción, la salida contiene los datos estructurados.

### I.6.3 · Estados y definiciones

Los estados que informa RIGE, declaración sin efecto, declaración desplazada, regla sin efecto, referencia no resuelta, elemento sin uso, sustitución sin valor, entrada ilegible y entrada descartada sin error visible, se definen en el glosario del Anexo II, A.II.6.

El contenido incorporado por sustitución de variables o archivos se excluye de todas las salidas y del almacén propio; RIGE informa solo su origen y si está definido (RNF-04).

### I.6.4 · Frontera, actores, entradas y salidas

RIGE opera en el equipo del desarrollador sin conexión con servicios externos y tiene dos actores. El desarrollador, único actor humano, consulta por la interfaz web local o por la línea de comandos. El segundo actor es un sistema externo: el agente de programación u otra herramienta que invoca la línea de comandos. Consulta el estado efectivo antes de operar y, después de modificar la configuración, verifica mediante RIGE la decisión o el valor resultante.

La interfaz web la sirve el propio proceso de RIGE en la dirección local del equipo, sin aceptar conexiones de otros equipos.

La Tabla 8 sintetiza las entradas y salidas de la frontera y sitúa el almacén dentro de ella. La Figura 1 representa el contexto del sistema.

| **Elemento o actor**                                                  | **Relación con la frontera**                                                                                                                                                                                                                 |
|-----------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Desarrollador                                                         | Entrada, por la interfaz web local o la línea de comandos: proyecto, agente, clave o acción a consultar y resolución a recuperar. Salida: valores efectivos con procedencia, decisiones de permiso explicadas y hallazgos. |
| Agente de programación u otra herramienta (sistema externo) | Envía el proyecto, agente, clave o acción por parámetros del comando. RIGE devuelve valores efectivos, decisiones de permiso y hallazgos conforme a un esquema publicado y versionado, con explicación a pedido. |
| Archivos de configuración y directorios de agentes, comandos y skills | Entradas de solo lectura. Permanecen fuera de la frontera como registros que OpenCode aplica. |
| Variables de entorno                                                  | Entrada de solo lectura, limitada a las variables que OpenCode utiliza en su configuración. |
| Localización de declaraciones                                         | Salida en formato `ruta:línea:columna`, con ruta absoluta, reconocible como enlace (RF-12, Should condicionado). La apertura y la edición corresponden al editor o a la terminal del desarrollador. |
| Almacén propio de RIGE                                                 | Dentro de la frontera. RIGE escribe y recupera resoluciones fechadas con el resumen de las entradas leídas, conforme a RF-17. |
| OpenCode 1.18.25                                                       | Fuera de la frontera. RIGE no lo ejecuta ni lo modifica durante su funcionamiento. Su comportamiento es la referencia para verificar OE-1 y OE-2. |

*Tabla 8. Actores, elementos externos y almacén propio. Fuente: elaboración propia.*

![Diagrama de contexto de RIGE](../figuras/cap-01/figura-contexto.png)

*Figura 1. Diagrama de contexto de RIGE. Elementos externos, entradas y salidas que atraviesan la frontera del sistema. Fuente: elaboración propia.*

OpenCode tiene dos motores de permisos; RIGE modela mediante un análisis estático el que usan la terminal y la interfaz propias de OpenCode. Se excluye el motor de su API, v2 (Anexo I, A.I.3, resultados 10 y 11).

### I.6.5 · Alcance y exclusiones declaradas

La Tabla 9 resume las inclusiones y exclusiones necesarias para interpretar las consultas. Los límites completos y las capacidades diferidas se detallan en el apartado III.4.

| **Se incluye** | **Se excluye** | **Motivo de la exclusión** |
|----------------|----------------|---------------------------|
| Lectura de la configuración y escritura de resoluciones en el almacén propio | Edición de las entradas de configuración | Las entradas son el registro que OpenCode aplica; editarlas altera el estado que se audita. |
| OpenCode 1.18.25 | Otras herramientas y versiones | La versión fija sostiene la verificación. La incorporación de otras herramientas mediante adaptadores queda diferida (apartados III.3 y III.4). |
| Entradas del entorno individual, incluido el directorio administrado accesible | Vías remotas, preferencias gestionadas de macOS y archivos que exigen privilegios de lectura elevados | Las vías remotas exceden la lectura local. Las preferencias gestionadas de macOS quedan fuera de las vías observadas; los archivos restringidos requieren elevar los privilegios de lectura. |
| Elementos que determinan el comportamiento de los agentes | Configuración de la interfaz de OpenCode | El tema visual y los atajos de teclado no alteran el comportamiento ni la capacidad de acción de los agentes. |
| Proveedores y modelos declarados | Credenciales de autenticación | Se excluye el contenido incorporado por sustitución para proteger datos sensibles. Un valor escrito en forma literal en una entrada se informa como cualquier otro valor. RNF-04 precisa este alcance y su advertencia en el manual (Anexo III, D-76). |
| Permisos declarados y reglas nativas | Aprobaciones persistidas | Se almacenan fuera de las entradas; RIGE advierte junto a cada decisión que las excluye. |
| Evaluación estática de la decisión para un agente y una acción | Ejecutar la acción u OpenCode para comprobar el efecto | Se descarta ejecutarlo desde RIGE para conservar la independencia del producto respecto de su referencia (Anexo III, D-44). |
| Comandos de terminal simples | Comandos compuestos: tuberías, encadenamientos, redirecciones, subshells y sustituciones de comandos | Su evaluación exige reproducir el análisis sintáctico de la herramienta. RIGE identifica el comando compuesto y advierte la limitación. |
| Plugins declarados, con su origen | Efecto del código de los plugins sobre la configuración | Determinarlo exige ejecutar código de terceros. |
| Declaración y habilitación de servidores MCP | Disponibilidad, contenido y seguridad de esos servidores | La comprobación de disponibilidad y contenido exige consultar los servidores, fuera de la lectura estática local. La evaluación de seguridad corresponde a los escáneres relevados (Anexo I, A.I.4). |
| Detección de entradas ilegibles | Validación completa contra el esquema | La comprobación de todas las restricciones del esquema agrega una validación ajena a la consulta del valor efectivo. |
| Instrucciones globales y de proyecto como entradas de configuración | Instrucciones de subdirectorios y evaluación de la calidad del contenido | Su incorporación depende de los archivos leídos durante la sesión. Evaluar la calidad requiere un juicio sobre el contenido, fuera de la resolución de las entradas. El orden de incorporación queda fuera del compromiso del período (apartado III.4). |
| Entorno del proceso de RIGE, incluido el `PATH` para detectar la versión de OpenCode | Entorno de otra terminal o sesión de OpenCode | Los entornos pueden diferir. RIGE advierte la variable faltante y detecta la versión desde el primer `opencode` de su `PATH`, sin ejecutar procesos (Anexo III, D-67). |
| Consulta de valores efectivos, decisiones y hallazgos por línea de comandos, con esquema versionado y explicación a pedido | Generación de configuración y ejecución de acciones sobre el proyecto | Generar configuración exige decidir qué declarar; la ejecución de acciones corresponde al actor externo. |
| Línea de comandos como vía programática | Biblioteca de integración o kit de desarrollo | El comando cubre el caso relevado con un contrato de datos acotado. Se descarta agregar una biblioteca porque compromete una superficie de funciones mayor. La compatibilidad entre versiones queda fuera de esta etapa para ambas vías. |
| Recuperación de resoluciones y comparación entre estados resueltos | Estado completo y su exportación (RF-14) | La comparación se incorpora en `v1.0.0` más allá del compromiso original, con validación pendiente de la referente (apartado III.4). La consulta del estado completo y su exportación requieren reunir los resultados de las demás funciones (RF-14, Could; apartado III.4). |
| Consulta por agente y acción, vistas web de valores, permisos y hallazgos, filtro, navegación, historial y matriz general por sujeto (por agente) | Relaciones, exploración libre restante, matriz de decisiones para una acción y consulta inversa | Los vínculos requieren desarrollo propio que excede las horas disponibles (RF-13, Could). El filtro, la navegación, el historial y la matriz general por sujeto se incorporan en `v1.0.0` más allá de las vistas comprometidas, con validación pendiente de la referente (apartado III.4). La matriz de decisiones para una acción y la consulta inversa exigen resolver permisos para todos los agentes y diseñar su presentación (RF-15, Won't). El resumen integra `v1.0.0` y agrega recuentos sobre datos ya disponibles mediante las consultas comprometidas (RF-11, Should; apartado III.4). |
| Uso individual y local | Uso compartido, en servidor o por equipos | La resolución depende de archivos y variables del proceso local, que pueden diferir entre equipos o sesiones. |

*Tabla 9. Inclusiones y exclusiones del alcance. Fuente: elaboración propia.*

### I.6.6 · Prototipo v0

El prototipo v0 es una maqueta navegable de baja fidelidad, no funcional y con datos ilustrativos; la baja fidelidad se elige para detectar errores de flujo (Anexo III, D-09). A pedido de la referente, se reformula la versión presentada el 29/08/2026. La versión reformulada consta de cinco pantallas y una consulta por línea de comandos (Anexo II, A.II.2). Se valida con Valeria Areco el 26/09/2026, sin observaciones (Anexo II, A.II.1). Incluye capacidades luego diferidas o condicionadas (RF-13 y RF-11), cuyo compromiso vigente fija la Tabla 9. La maqueta se construye en HTML con Claude Design (Anthropic); su verificación es esa validación. Se encuentra en <https://drive.google.com/file/d/1kz3OvG5lBim2Yb0Wyem856Li3syry-Px/view?usp=sharing>.
