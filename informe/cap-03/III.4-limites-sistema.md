## III.4 · Límites del sistema

Los límites fijan la frontera funcional y las capacidades diferidas del período. Su validación con la referente y su registro en acta convierten una exclusión en una frontera acordada. La Tabla 20 identifica el motivo, la instancia de validación y el estado; las inclusiones se describen en I.6.5.

La verificación es una predicción estática sobre la configuración escrita. Se descarta responder un valor incompleto porque oculta la falta de resolución (Anexo III, D-41). Las cadenas incompletas se rechazan con su causa; los contrastes de cobertura constan en el Anexo I, A.I.8. Los ensayos del árbol de trabajo se identifican en el registro de la evidencia (Anexo I, A.I.10).

La versión conserva límites ante `external_directory`, agentes en Markdown, `tools` heredado, instrucciones sin expandir y claves ajenas a la consulta por agente (Anexo I, A.I.8).

| **Qué queda fuera** | **Por qué motivo** | **Quién lo valida** | **Estado y constancia** |
|---|---|---|---|
| Edición de las entradas de configuración | Editar altera el estado auditado (I.6.5). | Referente | Validado · acta, L-01 |
| Comandos compuestos: tuberías, encadenamientos, redirecciones, subshells y sustituciones de comandos | Exige reproducir el análisis sintáctico de la herramienta. | Referente | Validado · acta, L-02 |
| Credenciales de autenticación | Se excluye el contenido sustituido; los valores literales se informan; `2.0.0` incorpora el aviso en la web ante los que parecen credenciales (XI.4). | Referente | Validado · acta, L-03; corregido por correo de la referente del 17/11/2026 (Anexo II, A.II.1) |
| Ejecución compartida, en servidor o por equipos | La frontera es individual y local. | Referente | Validado · acta, L-04 |
| Otras herramientas y otras versiones | La versión fija sostiene la verificación. | Referente | Validado · acta, L-05 |
| Listados de elementos distintos de los agentes y consulta inversa por esa vía | La consulta comprometida se organiza por agente. | Referente | Validado · acta, L-06, y segunda extensión del 15/10/2026 |
| Conocimiento de la intención del cambio o certificación de su resultado | La predicción estática responde sobre lo escrito (I.6.5). | Referente | Validado · acta, L-07, y correo del 17/11/2026 (Anexo II, A.II.1) |
| Edición y aplicación de los cambios que realiza el agente externo | La escritura corresponde al actor externo (I.6.5). | Referente | Validado · acta, L-07, y correo del 17/11/2026 (Anexo II, A.II.1) |
| Estado completo y su exportación (RF-14) | Requiere reunir los resultados de todas las funciones. | Referente | Validado como diferido · extensión del 01/10/2026, punto 3.2; ratificado por correo del 17/11/2026 (Anexo II, A.II.1) |
| Validación completa contra el esquema de configuración publicado de la herramienta | Constituye una validación distinta de resolver el estado efectivo. | Referente | Validado · acta, L-09 |
| Exploración libre restante | Se concentra el esfuerzo en la exactitud de las consultas. Filtro, navegación y proyectos recientes (historial) se incorporan en `v1.0.0`, fuera del compromiso original. | Referente | Validado · correo del 17/11/2026; L-10; documentación de `v1.0.0+docs.1` (A.I.10) |
| Acreditación en macOS | El proyecto dispone de Ubuntu y Windows para verificar. | Referente | Validado · acta, L-11 |
| Representación de los vínculos entre elementos | Requiere desarrollo propio que excede las horas disponibles. | Referente | Validado · acta, L-12 |
| Explicación generada por un modelo de lenguaje | Fundamento y alternativa descartada en I.6.2. | Referente | Validado · acta, L-13 |
| Vías remotas, preferencias gestionadas de macOS, archivos con privilegios elevados e instrucciones de subdirectorios | Exceden la lectura local o carecen de estado estático en configuración; el directorio administrado accesible sí se observa | Referente informada | Validado por correo del 17/11/2026 (vías remotas y directorio, A.II.1); instrucciones en sesión fundamentadas en A.III.3 |
| Configuración de interfaz, aprobaciones persistidas (autorizaciones `always`), plugins y seguridad/disponibilidad de servidores MCP | Ajenos al efecto estático de las entradas, fuera de ellas o dependientes de ejecución o red externa | Referente informada | Fundamentado · A.III.3; sin observaciones |
| Permisos de sesión, `experimental.primary_tools`, calidad de instrucciones, entorno de sesión y topologías Git con `core.worktree` | El análisis es estático sobre variables y `.git` locales sin ejecutar Git ni OpenCode; se advierten `experimental.primary_tools` y `core.worktree` | Referente informada | Validado por correo del 17/11/2026 (`primary_tools`, `core.worktree`, A.II.1); resto fundamentado en A.III.3 |

*Tabla 20. Fronteras del sistema, con motivo, instancia de validación y constancia. Fuente: elaboración propia.*

El límite de `core.worktree` puede producir una decisión distinta; el contraste de `core.bare` coincide con OpenCode. La precisión del 09/11/2026 queda confirmada por correo de la referente del 17/11/2026 (Anexo II, A.II.1; Anexo I, A.I.10).

El alcance efectivo incorporado y diferido del período (los cuatro Should incluidos en `v1.0.0`, los requisitos Could y Won't diferidos y las seis ampliaciones confirmadas el 17/11/2026) consta en III.3; el modelo híbrido del almacén acota ese historial al conservar veinte resoluciones por proyecto y excluir de la persistencia tanto hallazgos como vínculos entre elementos (IX.2).

La Tabla 20 distingue catorce filas de decisiones de la referente y diez exclusiones de ingeniería informadas en tres grupos (detalladas por fila en el Anexo III, A.III.3). La referente confirma por correo del 17/11/2026 la reformulación de la verificación, las ampliaciones y las fronteras sobre directorio administrado, `experimental.primary_tools` y `core.worktree` (Anexo II, A.II.1).
