## I.1 · Origen del proyecto

### I.1.1 · Situación que da origen al proyecto

Las herramientas de programación basadas en agentes de inteligencia artificial ejecutan tareas de desarrollo de varios pasos con intervención humana reducida. Su comportamiento se ajusta mediante configuración: instrucciones de contexto, agentes y subagentes, permisos, comandos, skills y conexiones con servidores del Model Context Protocol (MCP). Galster, Mohsenimofidi, Lulla, et al. (2026) sistematizan ese conjunto y verifican que los mecanismos de configuración difieren entre herramientas.

Un equipo académico produce el conjunto de datos de Galster, Mohsenimofidi, Böhme, et al. (2026) mediante minería de repositorios públicos de GitHub, con 4738 repositorios con artefactos de configuración en marzo de 2026. Los commits mensuales coautorados crecen de valores próximos a cero a comienzos de 2025 a más de 40 000 en marzo de 2026, con atribución identificable en los repositorios observados y sin medir la adopción del sector.

El proyecto se desarrolla sobre OpenCode 1.18.25, versión fija durante todo el desarrollo. Se elige OpenCode frente a otras herramientas agénticas por su código abierto bajo licencia MIT, su uso en el equipo consultado y la vacancia de una solución equivalente en su ecosistema (Anexo I, A.I.4). La documentación de esa versión etiquetada (tag `opencode-1.18.25` del repositorio de OpenCode en GitHub) describe un modelo de precedencia incompleto frente al código fuente: ocho entradas de configuración frente a doce (Anexo I, A.I.3).

El estado efectivo surge de la fusión de claves entre entradas y, en los permisos, de la última coincidencia sin criterio de especificidad. Resulta de resolver en conjunto todas las entradas de configuración, incluidos los valores implícitos y las reglas nativas, y puede diferir del contenido de cada archivo (Anexo I, A.I.3).

### I.1.2 · Referente consultada y alcance de su participación

Electricidad de Misiones S. A. (EMSA) participa solo como referente de validación y fuente contextual, fuera del ámbito de implantación (I.6.5; II.5.3). La referente es Valeria Areco, desarrolladora del equipo de Sistemas: su designación consta en la constancia de entrevistas (II.3.3; Anexo I, A.I.5; Anexo II, A.II.3), y los contactos se detallan en II.1 y II.2.

### I.1.3 · Desencadenantes verificados y su evidencia

De los cinco desencadenantes considerados, el relevamiento verifica dos: disfunción operativa y oportunidad de negocio.

#### a) Disfunción operativa

La cadena de permisos combina reglas nativas generales y propias del agente con las declaraciones globales y las del agente. La fusión y la última coincidencia descritas en I.1.1 determinan el resultado (Anexo I, A.I.3).

La evidencia central es la declaración que OpenCode deja sin efecto y sin aviso. Una regla con ruta absoluta del árbol de trabajo se evalúa contra la ruta relativa y queda sin coincidencia. El comando de diagnóstico `opencode debug agent`, sin la opción `--tool`, lista la regla agregada sin evaluar si coincide con la acción (Anexo I, A.I.3, resultado 9). El agente puede tomar esa presencia como comprobación y declarar terminado el cambio (apartado I.3.1; Anexo I, A.I.8).

Tres reportes públicos describen reglas con rutas absolutas ignoradas sin aviso (nlscott, 2026; ns-calvinwu, 2026; ouyangjian28, 2026). Se identifican en una búsqueda complementaria posterior al hallazgo propio (Anexo I, A.I.6). Se publican entre agosto y septiembre de 2026 y están cerrados como `not_planned`. Su alcance es el de antecedentes individuales; la reproducción nativa acredita la vigencia del mecanismo en 1.18.25 (Anexo I, A.I.6).

La entrevista del 24/09/2026 aporta dos episodios de la referente, fuente independiente del autor. El primero describe la invocación reiterada de un agente a sí mismo ante una configuración sin el efecto esperado; el segundo, la operación de un agente a través de otro que ella desconoce. Las causas quedan sin establecer por falta de configuraciones y trazas; la comprobación de los agentes internos y su alcance consta en el Anexo I, A.I.3, resultado 18. Los episodios tienen valor de demanda declarada (apartado II.3.3; Anexo I, A.I.5).

Las consecuencias acreditadas se circunscriben a la exposición y el bloqueo en escenarios controlados, y al consumo de tokens declarado por acciones repetidas, sin cuantificar ni atribuir por separado a cada episodio (apartado I.3.1).

#### b) Oportunidad de negocio

El relevamiento del estado del arte al 01/10/2026 examina las soluciones existentes (Anexo I, A.I.4; posicionamiento en IV.4). En OpenCode 1.18.25, `debug config` fusiona valores sin indicar archivo de origen y `debug agent` lista reglas sin distinguir origen nativo ni evaluar acciones concretas; la skill nativa `customize-opencode` asume el modelo simplificado «Project overrides global». Entre las 33 soluciones relevadas, Amp y Codex evalúan una acción sin informar la posición exacta dentro del archivo, y Winning (2026) propone en Codex un comando de valores con archivo de origen aún sin implementar. RIGE apunta a combinar decisión por acción, regla determinante y procedencia completa con detección de declaraciones sin efecto (Anexo III, D-59).

#### Antecedente de la delegación

En la entrevista del 29/08/2026, Valeria Areco informa que el equipo de Sistemas de EMSA tiene cinco integrantes e incorpora estas herramientas a comienzos de 2026 para actualizarse y sostener el volumen de trabajo comprometido sin ampliar la dotación (apartado II.3.3; Anexo I, A.I.5).

### I.1.4 · Desencadenantes no verificados

La exigencia normativa, la presión competitiva y la adopción de agentes se descartan como desencadenantes por falta de evidencia o por anteceder causalmente a la disfunción (Anexo III, D-69); la cadencia de versiones se aborda como riesgo de mantenimiento en el Capítulo VI.

### I.1.5 · Desencadenante dominante y subordinación causal

Domina la disfunción operativa: una declaración queda sin efecto y el agente da el cambio por hecho, provocando exposición o bloqueo en escenarios controlados (apartado I.3.1). La oportunidad técnica es provisoria y se atenúa si OpenCode corrige el mecanismo o se instruye probar el efecto; aun así permanecen la consulta de valores efectivos con procedencia y el resguardo de verificar sin ejecutar acciones (IV.3).

El mecanismo medido proviene del banco de problemas y reportes públicos, sin haberse observado dentro de EMSA. EMSA aporta la práctica de delegar cambios y la demanda de consultar el valor efectivo con su archivo origen; la referente confirma el problema reformulado por correo del 17/11/2026 (II.6.2). La línea de base mide el éxito declarado falso del procedimiento delegado bajo salvaguarda de costo (apartado I.3).
