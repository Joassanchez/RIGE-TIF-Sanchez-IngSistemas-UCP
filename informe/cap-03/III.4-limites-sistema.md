## III.4 · Límites del sistema

Los límites fijan la frontera funcional y las capacidades diferidas del período. Su validación con la referente y su registro en acta convierten una exclusión en una frontera acordada. La Tabla 26 identifica el motivo, la instancia de validación y el estado; las inclusiones se describen en I.6.5.

La verificación es una predicción estática sobre la configuración escrita. Se descarta responder un valor incompleto porque oculta la falta de resolución (Anexo III, D-41). Las cadenas incompletas se rechazan con su causa; los contrastes de cobertura constan en el Anexo I, A.I.8. Los ensayos del árbol de trabajo se identifican en el registro de la evidencia (Anexo I, A.I.11).

La versión conserva límites ante `external_directory`, agentes en Markdown, `tools` heredado, instrucciones sin expandir y claves ajenas a la consulta por agente (Anexo I, A.I.8).

| **Qué queda fuera** | **Por qué motivo** | **Quién lo valida** | **Estado y constancia** |
|---|---|---|---|
| Edición de las entradas de configuración | Editar altera el estado auditado (I.6.5). | Referente | Validado · acta, L-01 |
| Comandos compuestos: tuberías, encadenamientos, redirecciones, subshells y sustituciones de comandos | Exige reproducir el análisis sintáctico de la herramienta. | Referente | Validado · acta, L-02 |
| Credenciales de autenticación | Se excluye contenido sustituido; los valores literales se informan (I.6.5). | Referente | Validado · acta, L-03 |
| Ejecución compartida, en servidor o por equipos | La frontera es individual y local. | Referente | Validado · acta, L-04 |
| Otras herramientas y otras versiones | La versión fija sostiene la verificación. | Referente | Validado · acta, L-05 |
| Listados de elementos distintos de los agentes y consulta inversa por esa vía | La consulta comprometida se organiza por agente. | Referente | Validado · acta, L-06, y segunda extensión del 15/10/2026 |
| Conocimiento de la intención del cambio o certificación de su resultado | La predicción estática responde sobre lo escrito (I.6.5). | Referente | Pendiente · próxima constancia conjunta, pendiente a la fecha de esta versión; L-07, R-10 |
| Edición y aplicación de los cambios que realiza el agente externo | La escritura corresponde al actor externo (I.6.5). | Referente | Pendiente · próxima constancia conjunta, pendiente a la fecha de esta versión; L-07, R-10 |
| Comparación entre estados, fuera del compromiso original | Se incorpora en `v1.0.0` como ampliación de la consulta de resoluciones. | Referente | Validación pendiente · próxima constancia conjunta, pendiente a la fecha de esta versión; L-09; documentación de `v1.0.0+docs.1` (A.I.11) |
| Estado completo y su exportación (RF-14) | Requiere reunir los resultados de todas las funciones. | Referente | Validado como diferido · extensión del 01/10/2026, punto 3.2 |
| Validación completa contra el esquema de configuración publicado de la herramienta | Constituye una validación distinta de resolver el estado efectivo. | Referente | Validado · acta, L-09 |
| Exploración libre restante | Se concentra el esfuerzo en la exactitud de las consultas. Filtro, navegación e historial se incorporan en `v1.0.0`, fuera del compromiso original. | Referente | Ampliación pendiente · próxima constancia conjunta, pendiente a la fecha de esta versión; L-10; documentación de `v1.0.0+docs.1` (A.I.11) |
| Acreditación en macOS | El proyecto dispone de Ubuntu y Windows para verificar. | Referente | Validado · acta, L-11 |
| Representación de los vínculos entre elementos | Requiere desarrollo propio que excede las horas disponibles. | Referente | Validado · acta, L-12 |
| Explicación generada por un modelo de lenguaje | Fundamento y alternativa descartada en I.6.2. | Referente | Validado · acta, L-13 |
| Vías remotas, preferencias gestionadas de macOS y archivos que exigen privilegios de lectura elevados | Las vías remotas exceden la lectura local; las preferencias gestionadas quedan fuera de las vías observadas. El directorio administrado accesible sí se observa. | Referente informada | Fundamentada · A.III.3; sin observaciones |
| Configuración de la interfaz de OpenCode | El tema y los atajos no alteran el comportamiento del agente. | Referente informada | Fundamentada · A.III.3; sin observaciones |
| Aprobaciones persistidas | Se almacenan fuera de las entradas (I.6.5). | Referente informada | Fundamentada · A.III.3; sin observaciones |
| Permisos de sesión y restricciones de `experimental.primary_tools` | El análisis es estático; se advierte `experimental.primary_tools`. | Referente informada | Pendiente de comunicación y validación · próxima constancia conjunta, pendiente a la fecha de esta versión; A.II.1 |
| Instrucciones de subdirectorios del proyecto | Dependen de archivos leídos durante la sesión; orden de incorporación fuera del compromiso. | Referente informada | Fundamentada · A.III.3; sin observaciones |
| Efecto del código de los plugins sobre la configuración | Exige ejecutar código de terceros. | Referente informada | Fundamentada · A.III.3; sin observaciones |
| Disponibilidad, contenido y seguridad de servidores MCP | Exige consultar servidores externos (I.6.5). | Referente informada | Fundamentada · A.III.3; sin observaciones |
| Evaluación de la calidad del contenido de las instrucciones | Examina el contenido, fuera de la resolución del estado efectivo. | Referente informada | Fundamentada · A.III.3; sin observaciones |
| Entorno de ejecución de una sesión concreta de OpenCode, y diferencias de disponibilidad entre modos de ejecución | El análisis opera con las variables del proceso local (I.6.5). | Referente informada | Fundamentada · A.III.3; sin observaciones |
| Topologías de Git con `core.worktree` | RIGE descubre el árbol de trabajo leyendo `.git`, sin ejecutar Git. Estas topologías quedan fuera de los casos modelados. | Referente informada | Pendiente de comunicación y validación · próxima constancia conjunta, pendiente a la fecha de esta versión; A.I.11 |

*Tabla 26. Fronteras del sistema, con motivo, instancia de validación y constancia. Fuente: elaboración propia.*

El límite de `core.worktree` puede producir una decisión distinta; el contraste de `core.bare` coincide con OpenCode. La precisión del 09/11/2026 se comunica en la próxima constancia conjunta, pendiente a la fecha de esta versión (Anexo I, A.I.11).

El resumen del ecosistema (RF-11, Should) integra `v1.0.0`. Las relaciones entre elementos (RF-13, Could) y el estado completo (RF-14, Could) quedan diferidos. La consulta inversa y la matriz de decisiones para una acción concreta permanecen fuera del período. La comparación entre resoluciones guardadas y la matriz general por sujeto, por agente, están disponibles en `v1.0.0` y pendientes de validación (Anexo I, A.I.11).

La Tabla 26 distingue quince filas de decisiones de la referente y diez fronteras de ingeniería informadas. La reformulación de la verificación y las ampliaciones requieren confirmación en la próxima constancia conjunta, pendiente a la fecha de esta versión (Anexo II, A.II.1). Ocho fronteras técnicas se comunican sin observaciones; los permisos de sesión y `core.worktree` quedan pendientes de comunicación y validación en esa instancia.
