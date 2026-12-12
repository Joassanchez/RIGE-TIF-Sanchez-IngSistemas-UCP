## I.6 · Descripción detallada del Sistema de Información

### I.6.1 · Elementos del ecosistema y criterio de inclusión

RIGE abarca los elementos de configuración que determinan el comportamiento de los agentes o su capacidad de acción en un proyecto de OpenCode 1.18.25, con las exclusiones del apartado I.6.5. El criterio comprende los elementos declarados por el usuario y los nativos documentados, como los agentes `build` y `plan`.

El agente es el eje de la representación porque sobre él se manifiesta el efecto de la configuración. Se descarta organizarla por archivo porque este representa una entrada y presupone que quien se incorpora a un proyecto ajeno conoce qué archivos existen (Anexo III, D-08).

La Tabla 6 delimita la información considerada para cada elemento. La resolución comprometida informa valores por agente y clave; la consulta del estado completo de los demás elementos queda diferida (RF-14; apartado III.4). La representación de las relaciones entre elementos queda diferida (RF-13; apartado III.4).

| **Elemento** | **Información considerada en la resolución** |
|--------------|----------------------------------------------|
| Agentes y subagentes | Valores efectivos, procedencia, declaraciones desplazadas y permisos de los declarados por el usuario y los nativos, incluidos los internos verificados (Anexo I, A.I.3, resultado 18); los agentes en archivos Markdown se listan con sus permisos sin resolver (`RF-16`) |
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

Las funciones se exponen por dos interfaces sobre las mismas resoluciones. La interfaz de línea de comandos es la interfaz completa: ofrece las consultas comprometidas con salida estructurada para agentes, otras herramientas y desarrolladores que trabajan en la terminal. La interfaz web local ofrece vistas de consulta, simulación de permisos e historial para la inspección humana, sin editar la configuración ni ejecutar acciones.

Esta distribución responde a la práctica relevada: el equipo consultado ya interroga la configuración mediante un agente con permisos elevados (Anexo I, A.I.5). Se descarta conservar solo la interfaz gráfica porque deja sin atender a ese consumidor programático (Anexo III, D-17).

| **Cód.** | **Función** | **Descripción** | **Objetivo** |
|----------|-------------|-----------------|--------------|
| F1 | Descubrimiento del ecosistema | Localiza las entradas aplicables y los elementos declarados, con archivo y posición cuando corresponde. Registra las sustituciones de variables de entorno y de archivos. Advierte y rechaza los resultados cuando la versión instalada de OpenCode difiere de la 1.18.25. | OE-1 |
| F2 | Resolución con procedencia | Determina el valor efectivo de cada clave de un agente, con la declaración determinante, las declaraciones desplazadas o la indicación de valor implícito. Presenta el resultado en forma tabular. Conserva, recupera y compara resoluciones fechadas y lista proyectos recientes (RF-17; III.4). | OE-1 |
| F3 | Relaciones del ecosistema | Representa los vínculos entre modelos, agentes, comandos, herramientas de servidores MCP y skills. Diferida fuera del período (RF-13, Could; apartado III.4). | — |
| F4 | Explicación de permisos | Evalúa la decisión para un agente y una acción, con la cadena de reglas, la regla determinante, su disponibilidad para el modelo (RF-10) y su explicación. Distingue reglas nativas y declaradas, y ofrece la matriz general por sujeto y la cadena completa (`reglas`; III.4). | OE-2 |
| F5 | Verificación y resumen | Detecta referencias no resueltas, reglas de permiso sin efecto, elementos sin uso, sustituciones sin valor, entradas ilegibles y entradas descartadas sin error visible (RF-07). Advierte cuando una declaración desactiva o debilita una protección nativa (RF-09). Presenta el resumen del ecosistema (RF-11). | OE-3 (seis tipos de hallazgo); OE-2 (aviso de protección nativa) |
| F6 | Exploración y exportación | Informa la localización de las declaraciones para su apertura desde el editor o la terminal. La consulta del estado completo y su exportación quedan diferidas (RF-14; apartado III.4). | OE-1 y OE-2 (localización); sin indicador (exportación diferida, RF-14) |

*Tabla 7. Componentes funcionales de RIGE y objetivo que verifica cada uno. Fuente: elaboración propia.*

La explicación es determinista, idéntica ante entradas idénticas y sin conexión saliente; se descarta un modelo de lenguaje por exigir esa conexión y agregar variabilidad (Anexo III, D-21).

La explicación se presenta junto a cada decisión y hallazgo en la interfaz web local. Por línea de comandos se solicita con `--explicar`, tanto en la salida textual por defecto de la terminal como en la salida estructurada JSON activada con `--json` o por tubería (Anexo III, D-75).

### I.6.3 · Estados y definiciones

Los estados que informa RIGE (declaración sin efecto, declaración desplazada, regla sin efecto, referencia no resuelta, elemento sin uso, sustitución sin valor, entrada ilegible y entrada descartada sin error visible) se definen en el glosario del Anexo II, A.II.6.

El contenido incorporado por sustitución de variables o archivos se excluye de todas las salidas y del almacén propio; RIGE informa solo su origen y si está definido (RNF-04).

### I.6.4 · Frontera, actores, entradas y salidas

RIGE opera en el equipo del desarrollador sin conexión con servicios externos y tiene dos actores. El desarrollador, único actor humano, consulta por la interfaz web local o por la línea de comandos. El segundo actor es un sistema externo: el agente de programación u otra herramienta que invoca la línea de comandos. Consulta el estado efectivo antes de operar y, después de modificar la configuración, verifica mediante RIGE la decisión o el valor resultante.

La interfaz web la sirve el propio proceso de RIGE en la dirección local del equipo, sin aceptar conexiones de otros equipos.

La frontera delimita dos actores que envían consultas (proyecto, agente, clave o acción) y reciben valores efectivos con procedencia, decisiones explicadas y hallazgos: el desarrollador y el agente de programación externo (sobre esquema JSON versionado y explicación opcional con `--explicar`). Como entradas externas de solo lectura ingresan los archivos de configuración, los directorios de agentes, comandos y skills, y las variables de entorno empleadas por OpenCode; las localizaciones salen en formato `ruta:línea:columna` (RF-12 en `v1.0.0`, con ruta absoluta en JSON y enlaces `vscode://file/...`, y ruta abreviada en texto visible) para que el editor o la terminal abran el archivo correspondiente. Dentro de la frontera vive únicamente el almacén propio de RIGE para conservar y recuperar resoluciones fechadas (RF-17), mientras OpenCode 1.18.25 queda fuera porque RIGE prescinde de ejecutarlo o modificarlo al operar y lo usa solo como referencia de verificación (OE-1 y OE-2). La Figura 1 representa el contexto del sistema.

![Diagrama de contexto de RIGE](../figuras/cap-01/figura-contexto.png)

*Figura 1. Diagrama de contexto de RIGE. Elementos externos, entradas y salidas que atraviesan la frontera del sistema. Fuente: elaboración propia.*

OpenCode tiene dos motores de permisos; RIGE modela mediante un análisis estático el que usan la terminal y la interfaz propias de OpenCode. Se excluye el motor de su API, v2 (Anexo I, A.I.3, resultados 10 y 11).

### I.6.5 · Alcance y exclusiones declaradas

En términos operativos, RIGE lee en forma local y sin red las entradas de configuración y el `PATH` para verificar la versión fija `OpenCode 1.18.25`. Cubre los elementos que condicionan el comportamiento de los agentes, ocho vías locales ejercitables, las reglas declaradas y nativas, comandos simples, habilitación de servidores MCP y skills, y guarda sus propias resoluciones en el almacén local (I.6.4).

Quedan excluidas la edición de las entradas, la ejecución de OpenCode o de acciones, otras herramientas o versiones y el contenido de credenciales sustituidas. También se excluyen las aprobaciones persistidas (autorizaciones `always` concedidas en sesión), los comandos compuestos, el efecto de plugins, los ajustes visuales y el uso en servidor compartido. Permanecen diferidas las relaciones (`RF-13`), la exportación del estado (`RF-14`), la matriz por acción y la consulta inversa (`RF-15`); la matriz completa de fronteras consta en la Tabla 20 (III.4).

### I.6.6 · Prototipo v0

El prototipo v0 es una maqueta navegable de baja fidelidad (Anexo III, D-09), reformulada a pedido de la referente y validada el 26/09/2026 (Anexo II, A.II.1 y A.II.2). Se construye en HTML con Claude Design (Anthropic) en <https://drive.google.com/file/d/1kz3OvG5lBim2Yb0Wyem856Li3syry-Px/view?usp=sharing> e incluye capacidades luego diferidas cuyo compromiso vigente fijan I.6.5 y III.4.
