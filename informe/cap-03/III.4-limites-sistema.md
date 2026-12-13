## III.4 · Límites del sistema

Los límites fijan la frontera funcional y las capacidades diferidas del período. Su validación con la referente y su registro en acta convierten una exclusión en una frontera acordada. La Tabla 20 identifica el motivo, la instancia de validación y el estado; las inclusiones se describen en I.6.5.

La predicción estática de III.3 rechaza las cadenas incompletas con su causa. Se descarta responder un valor incompleto porque oculta la falta de resolución. Los contrastes de cobertura constan en el Anexo I, A.I.8.

| **Qué queda fuera** | **Por qué motivo** | **Quién lo valida** | **Estado y constancia** |
|---|---|---|---|
| Edición de las entradas de configuración | Editar altera el estado auditado y contradice la solo lectura (RNF-01). | Referente | Validado · acta, L-01 |
| Comandos compuestos: tuberías, encadenamientos, redirecciones, subshells y sustituciones de comandos | Exige reproducir el análisis sintáctico de la herramienta. | Referente | Validado · acta, L-02 |
| Contenido que una sustitución incorpora desde una variable de entorno o un archivo | Se excluye de toda salida y del almacén (RNF-04). | Referente | Validado · acta, L-03 |
| Ocultamiento de las credenciales escritas en forma literal en las entradas | Los valores literales quedan dentro y se informan visibles, con aviso en la web desde `2.0.0` (Anexo III, D-76). | Referente | Corregido por correo de la referente del 17/11/2026 (Anexo II, A.II.1) |
| Ejecución compartida, en servidor o por equipos | La frontera es individual y local. | Referente | Validado · acta, L-04 |
| Otras herramientas y otras versiones | La versión fija sostiene la verificación. | Referente | Validado · acta, L-05 |
| Listados de elementos distintos de los agentes y consulta inversa por esa vía | La consulta comprometida se organiza por agente. | Referente | Validado · acta, L-06, y segunda extensión del 15/10/2026 |
| Conocimiento de la intención del cambio, certificación de su resultado, y edición y aplicación de los cambios que realiza el agente externo | La predicción estática responde sobre lo escrito; la escritura corresponde al actor externo. | Referente | Validado · acta, L-07, y correo del 17/11/2026 (Anexo II, A.II.1) |
| Estado completo y su exportación (RF-14) | Requiere reunir los resultados de todas las funciones. | Referente | Validado como diferido · extensión del 01/10/2026, punto 3.2; ratificado por correo del 17/11/2026 (Anexo II, A.II.1) |
| Validación completa contra el esquema de configuración publicado de la herramienta | Constituye una validación distinta de resolver el estado efectivo. La comparación entre estados, excluida en el acta, se incorpora en `v1.0.0` (R-21). | Referente | Validado · acta, L-09; comparación confirmada por correo del 17/11/2026 (Anexo II, A.II.1) |
| Exploración libre restante | Se concentra el esfuerzo en la exactitud de las consultas. Filtro, navegación y proyectos recientes (historial) se incorporan en `v1.0.0`, fuera del compromiso original. | Referente | Validado · acta, L-10, y correo del 17/11/2026 |
| Acreditación en macOS | El proyecto dispone de Ubuntu y Windows para verificar. | Referente | Validado · acta, L-11 |
| Representación de los vínculos entre elementos | Requiere desarrollo propio que excede las horas disponibles. | Referente | Validado · acta, L-12 |
| Explicación generada por un modelo de lenguaje | La explicación usa plantillas deterministas (Anexo II, A.II.1; Anexo III, A.III.7). | Referente | Validado · acta, L-13 |
| Vías remotas, preferencias gestionadas de macOS, archivos con privilegios elevados e instrucciones de subdirectorios | Exceden la lectura local o carecen de estado estático en configuración; el directorio administrado accesible sí se observa | Referente informada | Validado por correo del 17/11/2026 (vías remotas y directorio, A.II.1); instrucciones en sesión fundamentadas en A.III.3 |
| Configuración de interfaz, aprobaciones persistidas (autorizaciones `always`), plugins y seguridad/disponibilidad de servidores MCP | Ajenos al efecto estático de las entradas, fuera de ellas o dependientes de ejecución o red externa. RIGE advierte junto a cada decisión que las aprobaciones permanentes no integran el análisis. | Referente informada | Fundamentado · A.III.3; sin observaciones |
| Permisos de sesión, `experimental.primary_tools`, calidad de instrucciones, entorno de sesión y topologías Git con `core.worktree` | El análisis es estático sobre variables y `.git` locales sin ejecutar Git ni OpenCode; se advierten `experimental.primary_tools` y `core.worktree` | Referente informada | Validado por correo del 17/11/2026 (`primary_tools`, `core.worktree`, A.II.1); resto fundamentado en A.III.3 |
| Agentes definidos en Markdown, `external_directory`, `tools` heredado, `instructions` de agente y claves ajenas a la consulta por agente | Capacidades fuera del MVP o claves ajenas a los agentes. Dejan fuera del contraste sin agente 11 de los 33 problemas de E2 (Anexo I, A.I.8). | Autor | Sin informar a la referente |

*Tabla 20. Fronteras del sistema, con motivo, instancia de validación y constancia. Fuente: elaboración propia.*

El hallazgo de elemento sin uso declara la falta de referencia en las declaraciones de agentes y comandos (RE-03). OpenCode ofrece por la herramienta `task` todo subagente que no esté denegado, de modo que un subagente sin referencia puede seguir disponible para el agente primario.

La precisión sobre `core.worktree` y el contraste de `core.bare` constan en el Anexo I, A.I.10.
