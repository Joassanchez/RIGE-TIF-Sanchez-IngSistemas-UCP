## I.6 · Descripción detallada del Sistema de Información

### I.6.1 · Elementos del ecosistema y criterio de inclusión

RIGE abarca los elementos de configuración que determinan el comportamiento de los agentes o su capacidad de acción en OpenCode 1.18.25, con las exclusiones de I.6.5. El criterio comprende los elementos declarados por el usuario y los nativos, documentados o verificados en el código, como los agentes `build` y `plan`.

El agente es el eje de la representación porque sobre él se manifiesta el efecto de la configuración. Se descarta organizarla por archivo porque este representa una entrada y presupone que quien se incorpora a un proyecto ajeno conoce qué archivos existen (Anexo III, D-12).

La Tabla 6 delimita la información considerada para cada elemento. La resolución informa valores por agente y clave; el estado completo de los demás elementos (RF-14) y las relaciones entre elementos (RF-13) quedan diferidos (III.4).

| **Elemento** | **Información considerada en la resolución** |
|--------------|----------------------------------------------|
| Agentes y subagentes | Valores efectivos, procedencia, declaraciones desplazadas y permisos de los declarados por el usuario y los nativos, incluidos los internos verificados; los agentes en archivos Markdown se listan con sus permisos sin resolver (`RF-16`) |
| Proveedores y modelos | Modelo efectivo por agente y proveedor declarado |
| Permisos | Decisión por acción, cadena de reglas y regla determinante |
| Instrucciones | Archivos de alcance global y de proyecto como entradas |
| Comandos | Definición efectiva y procedencia |
| Skills | Disponibilidad y ubicación |
| Servidores MCP | Declaración efectiva y estado de habilitación |
| Servidores LSP | Servidor efectivo por lenguaje, procedencia de la declaración y estado de habilitación |
| Plugins | Declaración, origen y estado de carga declarado |

*Tabla 6. Elementos del ecosistema e información considerada por RIGE. Fuente: elaboración propia sobre el esquema de configuración de OpenCode 1.18.25, verificado en el Anexo I, A.I.1.*

### I.6.2 · Componentes funcionales

Las seis funciones de la Tabla 7 se exponen por dos interfaces sobre las mismas resoluciones. La línea de comandos resuelve en memoria las consultas de valores, permisos y hallazgos, con salida estructurada para agentes, otras herramientas y desarrolladores en la terminal: la salida es texto en la consola y JSON versionado con `--json` o cuando la salida se redirige, y `--texto` fuerza el texto. La interfaz web local guarda las resoluciones y agrega historial y comparación, consulta y simulación de permisos para la inspección humana, sin editar la configuración ni ejecutar acciones.

Esta distribución responde a la práctica relevada: el equipo consultado ya interroga la configuración mediante un agente con permisos elevados (Anexo I, A.I.3). Se descarta conservar solo la interfaz gráfica porque deja sin atender a ese consumidor programático (Anexo III, D-13).

| **Cód.** | **Función** | **Descripción** | **Objetivo** |
|----------|-------------|-----------------|--------------|
| F1 | Descubrimiento del ecosistema | Localiza las entradas aplicables y los elementos declarados, con archivo y posición cuando corresponde. Registra las sustituciones de variables de entorno y de archivos. Advierte y rechaza los resultados cuando la versión instalada de OpenCode difiere de la 1.18.25. | OE-1 |
| F2 | Resolución con procedencia | Determina el valor efectivo de cada clave de un agente, con la declaración determinante, las declaraciones desplazadas o la indicación de valor implícito. Conserva, recupera y compara resoluciones fechadas y lista proyectos recientes (RF-17; III.3). | OE-1 |
| F3 | Relaciones del ecosistema | Vínculos entre modelos, agentes, comandos, herramientas MCP y skills; diferida (RF-13, Could; III.4). | — |
| F4 | Explicación de permisos | Evalúa la decisión para un agente y una acción, con la cadena de reglas, la regla determinante, su disponibilidad para el modelo (RF-10) y su explicación. Distingue reglas nativas y declaradas, y ofrece la matriz general por sujeto y la cadena completa (`reglas`; III.3). | OE-2 |
| F5 | Verificación y resumen | Detecta los seis tipos de hallazgo de RF-07 (I.6.3). Advierte cuando una declaración desactiva o debilita una protección nativa (RF-09). Presenta el resumen del ecosistema (RF-11). | OE-3; OE-2 (protección nativa) |
| F6 | Exploración y exportación | Informa la localización de las declaraciones para abrirlas desde el editor o la terminal. Exportación del estado completo diferida (RF-14; III.4). | OE-1 y OE-2; exportación sin indicador |

*Tabla 7. Componentes funcionales de RIGE y objetivo que verifica cada uno. Fuente: elaboración propia.*

### I.6.3 · Estados y definiciones

Los estados que informa RIGE (declaración sin efecto, declaración desplazada, regla sin efecto, referencia no resuelta, elemento sin uso, sustitución sin valor, entrada ilegible y entrada descartada sin error visible) se definen en el glosario del Anexo II, A.II.6. Seis de esos estados son los tipos de hallazgo de RF-07 que mide el OE-3; la declaración sin efecto y la declaración desplazada describen la resolución.

El contenido incorporado por sustitución de variables o archivos se excluye de todas las salidas y del almacén propio; RIGE informa solo su origen y si está definido (RNF-04).

### I.6.4 · Frontera, actores, entradas y salidas

RIGE opera en el equipo del desarrollador, sin conexión con servicios externos, y tiene dos actores. El desarrollador, único actor humano, consulta por la interfaz web local o por la línea de comandos. El agente externo (el agente de programación u otra herramienta) invoca la línea de comandos: consulta el estado efectivo antes de operar y, después de modificar la configuración, verifica con RIGE el resultado.

La interfaz web la sirve el propio proceso de RIGE en la dirección local del equipo, sin aceptar conexiones de otros equipos.

Los actores envían consultas (proyecto, agente, clave o acción) y reciben valores con procedencia, decisiones explicadas y hallazgos. El agente externo los recibe en un esquema JSON versionado. Ingresan, solo para lectura, las entradas de configuración, los directorios de agentes, comandos y skills, y las variables de entorno. Las localizaciones salen como `ruta:línea:columna`, para abrirlas desde el editor o la terminal (RF-12). Llevan ruta absoluta en JSON, enlace `vscode://file/...` y ruta abreviada en el texto visible. Dentro de la frontera queda solo el almacén de resoluciones fechadas (RF-17). OpenCode 1.18.25 queda fuera: RIGE prescinde de ejecutarlo o modificarlo y lo usa como referencia de verificación (OE-1 a OE-3). La Figura 1 representa el contexto del sistema.

![Diagrama de contexto de RIGE](../figuras/cap-01/figura-contexto.png)

*Figura 1. Diagrama de contexto de RIGE. Elementos externos, entradas y salidas que atraviesan la frontera del sistema. Fuente: elaboración propia.*

OpenCode tiene dos motores de permisos. RIGE modela, por análisis estático, el que usan su interfaz de terminal, su aplicación y `opencode run`; se excluye el de su API HTTP, que esos clientes no usan (Anexo I, A.I.1, resultados 10 y 11).

### I.6.5 · Alcance y exclusiones declaradas

RIGE lee en forma local y sin red las entradas de configuración y el `PATH`, para verificar la versión fija OpenCode 1.18.25. De las doce entradas que aplica el código, cubre las ocho locales verificables, distintas de las ocho fuentes que enumera la documentación (I.1.1; RF-04). Incluye además las reglas declaradas y nativas, los comandos simples y la habilitación de servidores MCP y skills, y guarda en el almacén local las resoluciones hechas desde la web (I.6.4; RF-17).

Las exclusiones se agrupan por motivo. Por la solo lectura, quedan fuera la edición de las entradas, la aplicación de cambios y la ejecución de OpenCode o de acciones. Otras herramientas y versiones quedan fuera porque la verificación contra OpenCode exige una versión fija. Por el análisis estático, los comandos compuestos, las aprobaciones de sesión (`always`), el efecto de plugins, el estado de sesión y la certificación del resultado del cambio: RIGE predice sobre lo escrito, sin conocer su intención. Por la lectura local e individual, las vías remotas, las preferencias gestionadas de macOS y el uso en servidor compartido. De las credenciales se excluye el contenido sustituido (RNF-04); los valores literales se informan, con aviso en la web de `2.0.0` (Anexo III, D-21). Siguen diferidos RF-13, RF-14 y RF-15. La matriz completa, con la instancia de validación de cada exclusión, consta en la Tabla 20 (III.4).

### I.6.6 · Prototipo v0

El prototipo v0 es una maqueta navegable de baja fidelidad. Se reformula a pedido de la referente y se valida el 26/09/2026 (Anexo II, A.II.1 y A.II.2). Se construye en HTML con Claude Design (Anthropic) en <https://drive.google.com/file/d/1kz3OvG5lBim2Yb0Wyem856Li3syry-Px/view?usp=sharing> e incluye capacidades luego diferidas.
