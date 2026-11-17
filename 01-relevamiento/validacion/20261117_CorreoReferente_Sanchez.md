**Asunto:** RIGE · Confirmación de cambios y conformidad con la versión final

Valeria:

Te escribo para cerrar la validación de RIGE antes de la defensa del viernes 20/11. Desde la constancia que firmaste el 15/10 hice cambios al catálogo, al modelo y al alcance, y terminé la versión final (`v1.0.0`) con su medición. Necesito que los confirmes o los corrijas. Si te resulta posible hoy, antes de las 23:59, entran en el informe; si no, los presento en la defensa.

Para cada punto alcanza con responder **Confirmo**, **Corrijo: …** o **No sé**. Adjunto el manual de despliegue de la versión final.

## A. Tu experiencia en el equipo

**A1.** En tu equipo, ¿ocurre que el agente da por terminado un cambio de permisos que en realidad no tiene efecto? Si recordás un caso, contame brevemente qué pasó.

**A2.** ¿Confirmás el problema tal como quedó planteado? *El desarrollador le delega al agente un cambio de permisos; el agente declara que lo hizo, pero la regla no produce el efecto pedido y nadie lo comprueba.* (R-08)

## B. Resultado y versión final

**B1.** ¿Tenés conformidad u observaciones sobre la versión final y sobre este resultado?

- RIGE consulta la configuración efectiva de OpenCode 1.18.25, explica de dónde sale cada valor y cada decisión de permiso, y detecta reglas sin efecto, sin ejecutar OpenCode y sin modificar nada.
- En la medición del 14/11, con RIGE, el agente resolvió los cinco problemas de reglas con ruta absoluta que antes daba por terminados sin efecto, sin empeorar los demás. En los pedidos comunes, el costo superó el límite fijado.
- Un agente sin RIGE al que se le indica que pruebe el cambio también resuelve los cinco. Frente a esa alternativa, RIGE aporta verificar sin ejecutar la acción: al probar una regla que no funcionaba, el agente llegó a leer los archivos que la regla debía proteger. RIGE además costó menos, aunque esa diferencia depende del precio de las sesiones de prueba.

## C. Cambios para confirmar

**C1. Reglas con ruta absoluta** (R-05, R-06, R-07 y R-19). OpenCode compara las reglas de archivos con la ruta relativa, así que una regla escrita con la ruta absoluta de un archivo del proyecto nunca coincide. RIGE informa la misma decisión que OpenCode, marca esa regla como sin efecto y propone la forma relativa solo cuando su evaluador confirma que produce la decisión pedida.

**C2. Qué hace RIGE con lo que escribe el agente** (R-10). RIGE informa el efecto de la configuración escrita (la decisión resultante y las reglas sin efecto). Quedan fuera conocer la intención del cambio, editarlo, aplicarlo o certificarlo.

**C3. Reglas del dominio** (R-11, R-14 y R-16).
- El sujeto de una acción sobre archivos se evalúa en forma relativa al árbol de trabajo, que es la raíz del repositorio.
- Un subagente lanzado en una sesión nueva usa sus propias reglas.
- Un hallazgo puede recaer sobre una regla, una entrada o una sustitución.
- Un `{file:…}` inexistente hace fallar la carga y se informa como entrada ilegible.

**C4. Protecciones nativas** (R-12). RIGE también advierte cuando una declaración tuya debilita una protección nativa de confirmación. Por ejemplo, OpenCode pide confirmación para leer `.env` y una regla `allow` la deja sin efecto.

**C5. Criterios y motivos agregados** (R-01 a R-04, R-13 y R-15).
- Se agregaron criterios de aceptación a la consulta inversa y al inventario de archivos leídos.
- Se precisaron los motivos de prioridad del historial, del esquema versionado y del umbral de 2 s.
- El comando nativo llegó una vez a 2071 ms en 80 corridas y RIGE tarda menos de 150 ms. Propongo conservar los 2 s.

**C6. Línea de comandos** (R-17 y R-22).
- `--explicar` funciona en permisos y hallazgos; en valores no hace falta, porque la salida ya trae la procedencia.
- Los argumentos inválidos terminan con código 2.
- `hallazgos --estricto` termina con código 3 cuando hay hallazgos.

**C7. Credenciales escritas a mano** (R-18). RIGE protege el contenido que una sustitución trae de una variable o de un archivo. Una credencial escrita en forma literal en la configuración se muestra como cualquier otro valor, y el manual lo advierte.

**C8. Configuración administrada** (R-20). RIGE lee también el directorio administrado de OpenCode (`/etc/opencode`, `%ProgramData%\opencode`): son ocho vías en total. Quedan fuera las vías remotas, las preferencias gestionadas de macOS y los archivos que exigen permisos elevados.

**C9. Capacidades que agregué más allá de lo acordado** (R-21). La versión final incluye la comparación entre dos resoluciones guardadas, el filtro, la navegación, el historial y la matriz de permisos por agente. Siguen fuera el estado completo con su exportación, la matriz por acción y la consulta inversa.

**C10. Dos límites técnicos que no te había comunicado.**
- Los permisos aprobados durante una sesión y `experimental.primary_tools` quedan fuera, porque el análisis es estático; RIGE advierte `primary_tools`.
- Las topologías de Git con `core.worktree` quedan fuera de los casos modelados, y RIGE avisa que su detección es aproximada.

## D. Pedidos

**D1.** ¿Recordás la fecha en que se creó la definición de Charles?

**D2.** ¿Das tu consentimiento para una lectura estática, sin ejecutar nada ni guardar contenido, de la configuración real de OpenCode del equipo, para contar las reglas de permiso por ruta? (R-09)

**D3.** Para dejarlo asentado: ¿me autorizaste a decidir estos cambios e informártelos después? En ese caso, ¿cuándo y por qué medio, y ese permiso abarca todo el catálogo?

Muchas gracias por el tiempo. Con tu respuesta por correo alcanza; después la paso a una constancia para firmar.

Saludos,
Joaquín Sebastián Sánchez
