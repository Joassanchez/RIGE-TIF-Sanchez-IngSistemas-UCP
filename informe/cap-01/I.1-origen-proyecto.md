## I.1 · Origen del proyecto

### I.1.1 · Situación que da origen al proyecto

Las herramientas de programación basadas en agentes de inteligencia artificial ejecutan tareas de desarrollo de varios pasos con intervención humana reducida. Su comportamiento se ajusta mediante configuración: instrucciones, agentes, permisos, comandos, skills y servidores del Model Context Protocol (MCP). Galster, Mohsenimofidi, Lulla, et al. (2026) verifican que esos mecanismos difieren entre herramientas.

El conjunto de datos de Galster, Mohsenimofidi, Böhme, et al. (2026) se obtiene por minería de 4738 repositorios públicos de GitHub. En él, los commits mensuales coautorados crecen de valores próximos a cero a comienzos de 2025 a más de 40 000 en marzo de 2026 (II.1.2, Tabla 9).

El proyecto se desarrolla sobre OpenCode 1.18.25, versión fija durante todo el desarrollo. Se elige por su código abierto bajo licencia MIT, su uso en el equipo consultado y la falta de una solución equivalente en su ecosistema (Anexo I, A.I.4). Su documentación describe ocho entradas de configuración, mientras el código fuente resuelve doce (Anexo I, A.I.3). Además de lo que declara el usuario, OpenCode aplica valores implícitos, reglas de permiso nativas y agentes internos que ningún archivo muestra. Su documentación describe mal algunos de ellos: declara `deny` para `.env` donde el código aplica `ask` (Anexo I, A.I.3, resultados 2, 7 y 18). Al arrancar, también escribe en los directorios de configuración (resultado 23).

El estado efectivo surge de la fusión de claves entre entradas y, en los permisos, de la última coincidencia, sin criterio de especificidad. Por eso puede diferir del contenido de cada archivo (Anexo I, A.I.3).

### I.1.2 · Referente consultada y alcance de su participación

Electricidad de Misiones S. A. (EMSA) participa solo como referente de validación y fuente contextual, fuera del ámbito de implantación (II.5.3). La referente es Valeria Areco, desarrolladora del equipo de Sistemas: su designación consta en la constancia de entrevistas (Anexo I, A.I.5) y los contactos, en II.1 y II.2.

### I.1.3 · Desencadenantes verificados y su evidencia

De los cinco desencadenantes considerados, el relevamiento verifica dos: disfunción operativa y oportunidad de negocio.

#### a) Disfunción operativa

La referente delega todo cambio de configuración en un agente (II.3.3). En esa operación, el agente comprueba su trabajo leyendo los archivos o la salida de `opencode debug agent`. En la línea de base comprueba así casi siempre y nunca prueba el comportamiento (I.3.1). Ese control no observa el efecto: rige la última regla que coincide (I.1.1) y `debug agent`, sin `--tool`, lista las reglas sin evaluarlas (Anexo I, A.I.3, resultado 9).

La falla se mide con la regla escrita con ruta absoluta, que OpenCode compara contra la ruta relativa sin coincidencia ni aviso. Es la única causa de los éxitos declarados falsos de la línea de base (I.3.1). Tres reportes públicos describen el mismo mecanismo y se cierran como `not_planned` (nlscott, 2026; ns-calvinwu, 2026; ouyangjian28, 2026). La reproducción nativa acredita su vigencia en 1.18.25 (Anexo I, A.I.6).

La ruta absoluta es la instancia medida de una clase más amplia: declaraciones que OpenCode acepta sin efecto y sin aviso. Son ejemplos una sustitución sin valor, una variable de permisos inválida descartada o una regla amplia que anula una protección nativa (Anexo I, A.I.3, resultados 7, 13 y 14). En la tarea de detección de la línea de base, el mismo control no distingue tres de once defectos sembrados, entre ellos una sustitución sin valor (Anexo I, A.I.8, Tabla A.I.10). La frecuencia con que esos otros mecanismos producen un éxito declarado falso queda sin medir.

En la entrevista del 29/08/2026, la referente relata un cambio sin efecto que el equipo advierte tarde (Anexo I, A.I.5, respuesta 1.4). Por correo posterior, del 17/11/2026, agrega un bloqueo pedido sobre una carpeta con datos de clientes, que el agente declara terminado y que sigue legible durante semanas. Sin herramienta, versión ni causa técnica verificada, ambos casos valen como demanda declarada (II.3.3).

#### b) Oportunidad de negocio

En OpenCode 1.18.25, `debug config` muestra valores fusionados sin archivo de origen. De las 33 soluciones relevadas al 01/10/2026, Amp y Codex evalúan una acción sin informar archivo ni posición de la regla (Anexo I, A.I.4). Winning (2026) propone procedencia en Codex, aún sin implementarla. RIGE combina decisión por acción, regla determinante, procedencia completa y detección de reglas sin efecto (IV.4; Anexo III, D-59). La oportunidad es un hueco de producto sin solución equivalente y no supone un ingreso previsto.

### I.1.4 · Desencadenantes no verificados

La exigencia normativa carece de evidencia: no se identifica una norma que obligue a verificar la configuración de estas herramientas; la Ley N.º 25.326 obliga a la organización a proteger los datos personales, no a verificar esa configuración. La presión competitiva carece de dato que la acredite (Anexo III, D-69). La obsolescencia tecnológica tampoco origina el proyecto: la cadencia de versiones de OpenCode se trata como riesgo de mantenimiento con la versión fija (VI.6). La adopción de agentes y el volumen de trabajo de la organización consultada son antecedentes de la disfunción, fuera de la lista de desencadenantes (Anexo III, D-69).

### I.1.5 · Desencadenante dominante y subordinación causal

Domina la disfunción operativa. El control con que el agente da por hecho un cambio de permisos no observa su efecto, y una regla sin efecto pasa sin aviso. La organización consultada aporta la práctica de delegar, aunque el mecanismo de ruta absoluta no se observa allí (II.6.3).

La oportunidad de negocio queda subordinada porque nace de esa disfunción. Si OpenCode corrige la ruta absoluta, desaparece la falla medida, pero el control sigue sin observar el efecto de los demás mecanismos. Si se instruye al agente a probar, el control observa el efecto ejecutando la acción. En ambos casos la oportunidad se atenúa: subsisten la consulta del valor efectivo con su procedencia y la verificación sin ejecutar acciones (IV.3). La relación inversa no se cumple, porque una herramienta de consulta no corrige el mecanismo de OpenCode.
