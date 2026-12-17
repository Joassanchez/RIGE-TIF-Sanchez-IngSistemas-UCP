## III.4 · Límites

Los límites fijan la frontera funcional y las capacidades diferidas del período. Una exclusión decidida por el autor es una hipótesis; validada con la referente y registrada, es una frontera acordada. La Tabla 20 identifica el motivo, la instancia de validación y el estado.

| **Qué queda fuera** | **Por qué motivo** | **Quién lo valida** | **Estado y constancia** |
|---|---|---|---|
| Edición de las entradas de configuración | Editar altera el estado auditado y contradice la solo lectura (RNF-01). | Referente | Validado · acta, L-01 |
| Decisión sobre comandos compuestos: tuberías, encadenamientos, redirecciones, subshells y sustituciones de comandos | Exige reproducir el análisis sintáctico de la terminal; RIGE los detecta y advierte sin decidir (RF-08). | Referente | Validado · acta, L-02 |
| Contenido que una sustitución incorpora desde una variable de entorno o un archivo | Se excluye de toda salida y del almacén (RNF-04). | Referente | Validado · acta, L-03 |
| Ocultamiento de las credenciales escritas en forma literal | Los valores literales se informan visibles, con aviso en la web desde `2.0.0` (Anexo III, D-21). | Referente | Corregido · correo del 17/11/2026, C7 (Anexo II, A.II.1) |
| Ejecución compartida, en servidor o por equipos | La frontera es individual y local. | Referente | Validado · acta, L-04 |
| Otras herramientas y otras versiones | La versión fija sostiene la verificación. | Referente | Validado · acta, L-05 |
| Listados de elementos distintos de los agentes y consulta inversa por esa vía | La consulta comprometida se organiza por agente. | Referente | Validado · acta, L-06, y segunda extensión del 15/10/2026 |
| Conocimiento de la intención del cambio, certificación de su resultado, y edición y aplicación de los cambios del agente externo | La predicción estática responde sobre lo escrito; la escritura corresponde al actor externo. | Referente | Validado · acta, L-07, y correo del 17/11/2026 (Anexo II, A.II.1) |
| Estado completo y su exportación (RF-14); matriz de decisiones para una acción concreta y consulta inversa por acción (RF-15) | Requieren reunir los resultados de todas las funciones o evaluar cada acción por agente. | Referente | Validado como diferido · extensión del 01/10/2026, punto 3.2; correo del 17/11/2026, C9 (Anexo II, A.II.1) |
| Validación completa contra el esquema de configuración publicado de la herramienta | Constituye una validación distinta de resolver el estado efectivo. | Referente | Validado · acta, L-09 |
| Exploración en la web más allá de las consultas y de las ampliaciones de III.3 | Se concentra el esfuerzo en la exactitud de los resultados. | Referente | Validado · acta, L-10, y correo del 17/11/2026, C9 |
| Acreditación en macOS | El proyecto dispone de Ubuntu y Windows para verificar. | Referente | Validado · acta, L-11 |
| Representación de los vínculos entre elementos | Requiere desarrollo propio que excede las horas disponibles. | Referente | Validado · acta, L-12 |
| Explicación generada por un modelo de lenguaje | Exigiría conexión de red (RNF-05), perdería el determinismo de la salida y agregaría costo; la explicación usa plantillas (Anexo III, D-17). | Referente | Validado · acta, L-13 |
| Vías remotas, preferencias gestionadas de macOS y archivos con privilegios elevados | Exceden la lectura local; el directorio administrado accesible sí se observa. | Referente | Validado · correo del 17/11/2026, C8 (Anexo II, A.II.1) |
| Permisos de sesión, `experimental.primary_tools` y topologías Git con `core.worktree` | Dependen de la ejecución; RIGE advierte `primary_tools` y `core.worktree` sin ejecutar Git ni OpenCode. | Referente | Validado · correo del 17/11/2026, C10 (Anexo II, A.II.1) |
| Instrucciones de subdirectorios, configuración de interfaz, aprobaciones persistidas, efecto de plugins, disponibilidad y seguridad de servidores MCP, calidad de las instrucciones y entorno de una sesión concreta | Carecen de estado estático en las entradas o dependen de la ejecución o de la red. RIGE advierte junto a cada decisión que las aprobaciones persistidas no integran el análisis. | Autor | Fundamentado · Anexo III, A.III.2; pendiente de comunicación a la referente |
| Motor de permisos de la API HTTP de OpenCode (pila `v2`) | Solo la usa la vía `/api`; la interfaz de terminal, `opencode run` y la aplicación usan la pila `v1`, que RIGE modela. | Autor | Fundamentado · Anexo I, A.I.1, resultado 10 |
| Agentes definidos en Markdown, `external_directory`, `tools` heredado, `instructions` de agente y claves ajenas a la consulta por agente | Capacidades fuera del MVP o claves ajenas a los agentes.  | Autor | Sin informar a la referente |

*Tabla 20. Fronteras del sistema, con motivo, instancia de validación y constancia. Fuente: elaboración propia.*

Cuando la cadena de reglas de un agente incluye una declaración que RIGE no puede resolver, como una regla de permiso cuyo valor proviene de una sustitución, la consulta se rechaza con la causa (`cadena-incompleta`) y no presenta una decisión. Se descarta responder con una cadena parcial porque ocultaría la falta de resolución. El aviso es distinto del rechazo: si la configuración usa `experimental.primary_tools`, RIGE informa la decisión y advierte que esas denegaciones de sesión no integran el análisis. Ante un comando compuesto responde sin decisión y con la advertencia de RF-08.

El hallazgo de elemento sin uso declara la falta de referencia en las declaraciones de agentes y comandos (RE-03). OpenCode ofrece por la herramienta `task` todo subagente no denegado: un subagente sin referencia puede seguir disponible. La corrección de ese falso positivo queda fuera de las versiones publicadas, para conservar la paridad con la versión medida (VI.5). La precisión sobre `core.worktree` consta en el Anexo I, A.I.10.
