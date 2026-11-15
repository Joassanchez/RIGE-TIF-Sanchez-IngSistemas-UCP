## I.1 · Origen del proyecto

### I.1.1 · Situación que da origen al proyecto

Las herramientas de programación basadas en agentes de inteligencia artificial ejecutan tareas de desarrollo de varios pasos con intervención humana reducida. Su comportamiento se ajusta mediante configuración: instrucciones de contexto, agentes y subagentes, permisos, comandos, skills y conexiones con servidores del Model Context Protocol (MCP). Galster, Mohsenimofidi, Lulla et al. (2026) sistematizan ese conjunto y verifican que los mecanismos de configuración difieren entre herramientas.

Un equipo académico produce el conjunto de datos de Galster, Mohsenimofidi, Böhme et al. (2026) mediante minería de repositorios públicos de GitHub, con 4 738 repositorios con artefactos de configuración en marzo de 2026. Los commits mensuales coautorados crecen de valores próximos a cero a comienzos de 2025 a más de 40 000 en marzo de 2026, con atribución identificable en los repositorios observados y sin medir la adopción del sector.

El proyecto se desarrolla sobre OpenCode 1.18.25, versión fija durante todo el desarrollo. La documentación de ese tag describe un modelo de precedencia incompleto frente al código fuente: ocho entradas de configuración frente a doce (Anexo I, A.I.3).

El estado efectivo surge de la fusión de claves entre entradas y, en los permisos, de la última coincidencia sin criterio de especificidad. Resulta de resolver en conjunto todas las entradas de configuración, incluidos los valores implícitos y las reglas nativas, y puede diferir del contenido de cada archivo (Anexo I, A.I.3).

### I.1.2 · Referente consultado y alcance de su participación

Electricidad de Misiones S. A. (EMSA) participa solo como referente de validación y fuente de información contextual, fuera del ámbito de implantación (apartado I.6.4). La referente es Valeria Areco, desarrolladora del equipo de Sistemas de EMSA. La delegación de correcciones y cambios de configuración consta en el punto 2.2 de la constancia de entrevistas, versión 2, firmada el 15/10/2026 (apartado II.3.3; Anexo I, A.I.5). Los contactos, sus fechas, canal, duración y motivo se detallan en los apartados II.1 y II.2.

### I.1.3 · Desencadenantes verificados y su evidencia

De los cinco desencadenantes considerados, el relevamiento verifica dos: disfunción operativa y oportunidad de negocio.

#### a) Disfunción operativa

La cadena de permisos combina reglas nativas generales y propias del agente con las declaraciones globales y las del agente. La fusión y la última coincidencia descriptas en I.1.1 determinan el resultado (Anexo I, A.I.3).

La evidencia central es la declaración que OpenCode deja sin efecto y sin aviso. Una regla con ruta absoluta del árbol de trabajo se evalúa contra la ruta relativa y queda sin coincidencia. El comando de diagnóstico `opencode debug agent`, sin la opción `--tool`, lista la regla agregada sin evaluar si coincide con la acción (Anexo I, A.I.3, resultado 9). El agente puede tomar esa presencia como comprobación y declarar terminado el cambio (apartado I.3.1; Anexo I, A.I.8).

Tres reportes públicos describen reglas con rutas absolutas ignoradas sin aviso (ns-calvinwu, 2026; ouyangjian28, 2026; nlscott, 2026). Se identifican en una búsqueda complementaria posterior al hallazgo propio (Anexo I, A.I.6). Se publican entre agosto y septiembre de 2026 y están cerrados como `not_planned`. Su alcance es el de antecedentes individuales; la reproducción nativa acredita la vigencia del mecanismo en 1.18.25 (Anexo I, A.I.6).

La entrevista del 24/09/2026 aporta dos episodios de la referente, fuente independiente del autor. El primero describe la invocación reiterada de un agente a sí mismo ante una configuración que no produce el efecto esperado; el segundo, la operación de un agente a través de otro que ella desconoce. Las causas quedan sin establecer por falta de configuraciones y trazas; la comprobación de los agentes internos y su alcance consta en el Anexo I, A.I.3, resultado 18. Los episodios tienen valor de demanda declarada (apartado II.3.3; Anexo I, A.I.5).

Las consecuencias acreditadas se circunscriben a la exposición y el bloqueo en escenarios controlados, y al consumo de tokens declarado por acciones repetidas, sin cuantificar ni atribuir por separado a cada episodio (apartado I.3.1).

#### b) Oportunidad de negocio

El relevamiento del estado del arte, con fecha de consulta 1 de octubre de 2026, examina las soluciones existentes y las funciones propuestas.

La ejecución propia de los trece comandos de introspección de OpenCode 1.18.25 identifica dos pertinentes: `opencode debug config` presenta la configuración fusionada sin el archivo de origen de cada valor. El comando `opencode debug agent` resuelve un agente y lista sus reglas en orden de evaluación. Su salida omite la distinción entre reglas nativas y declaradas y sus archivos de origen, y muestra las reglas sin evaluar la decisión para una acción concreta.

La versión 1.18.25 carga por defecto la skill `customize-opencode`, una instrucción dirigida al agente para crear y corregir la configuración del usuario, incluidas las reglas de permiso (OpenCode, 2026). El agente reconstruye la configuración desde los archivos con el modelo de precedencia simplificado de esa instrucción: «Project overrides global» y la última coincidencia para permisos. La línea de base mide el procedimiento delegado con dos ejecutores: `build` y una variante declarada de Charles. Este es el agente que usa el equipo de la referente para configurar la herramienta (apartado I.3).

Entre las 33 soluciones relevadas al 01/10/2026, Amp y Codex de OpenAI son dos herramientas de programación basadas en agentes distintas de OpenCode con funciones cercanas (Anexo I, A.I.4). Ambas evalúan una acción e informan la decisión y la regla coincidente (Amp, s. f.; OpenAI, 2026). Codex informa además el valor efectivo de cada clave y su capa de configuración de origen. Ninguna indica la posición de la declaración dentro del archivo.

Winning (2026) propone en el repositorio de Codex un comando de solo lectura que informe los valores efectivos con su capa y archivo de origen. Aporta una señal independiente de pertinencia y, al 01/10/2026, sigue sin implementarse.

La oportunidad reside en combinar la decisión con su regla determinante y la procedencia por declaración (entrada, archivo y posición). Se incluyen los valores implícitos, las declaraciones sin efecto y las referencias no resueltas. Se descarta situar el diferencial solo en la explicación de una decisión porque Amp y Codex ya ofrecen esa función (Anexo III, D-59). El contraste completo de soluciones consta en el Anexo I, A.I.4.

#### Antecedente de la delegación

En la entrevista del 29/08/2026, Valeria Areco informa que el equipo de Sistemas de EMSA tiene cinco integrantes e incorpora estas herramientas a comienzos de 2026. El relato refiere a ese equipo y recoge dos motivos jerarquizados por la informante. Uno es la actualización tecnológica frente a la adopción creciente en el sector; el determinante es sostener el volumen de trabajo comprometido sin ampliar la dotación (apartado II.3.3; Anexo I, A.I.5).

### I.1.4 · Desencadenantes no verificados

Los tres desencadenantes restantes carecen de evidencia suficiente para integrar el origen del proyecto. El relevamiento no identifica una exigencia normativa de documentar, auditar o conservar esta configuración. La Ley N.º 25.326 de Protección de los Datos Personales alcanza a los datos personales registrados en la entrevista y la constancia; la configuración sobre la que opera la plataforma queda fuera de ese objeto.

La obsolescencia tecnológica afecta el mantenimiento futuro de RIGE por la cadencia de versiones de OpenCode, cuyo conteo consta en II.5. Se excluye del origen porque esa cadencia no causa el problema; se trata como riesgo en el Capítulo VI y se mitiga con la versión fija de I.1.1.

El relevamiento no acredita presión competitiva: la comparación se limita a las funciones de las alternativas relevadas. La adopción de agentes opera como antecedente de la delegación. Se descarta conservarla como desencadenante subordinado porque antecede a la disfunción y permanece si esta se resuelve (Anexo III, D-69).

### I.1.5 · Desencadenante dominante y subordinación causal

Se declara dominante la disfunción operativa: una declaración queda sin efecto y sin aviso, y el agente da el cambio por hecho. El permiso efectivo difiere entonces del supuesto y produce exposición o bloqueo en los escenarios controlados del apartado I.3.1.

La oportunidad de negocio consiste en una vacancia técnica con demanda parcial, según el contraste de I.1.3 b); el diferencial es provisorio. Una corrección en OpenCode, una regla léxica o la instrucción de usar rutas relativas o de probar el efecto reducen la parte de la oportunidad ligada a la ruta absoluta.

Resuelta la disfunción, la oportunidad se atenúa: desaparece su parte ligada a la ruta absoluta y al éxito declarado falso; permanecen capacidades secundarias, sin línea de base propia: decisión por acción, valores implícitos, procedencia y demás hallazgos (apartado IV.3). La relación inversa no se verifica: ofrecer consulta de procedencia sin verificar el efecto del cambio deja intacto el éxito declarado falso.

La adopción de agentes y el volumen de trabajo anteceden a la delegación y permanecen si se resuelve la disfunción.

El problema se enuncia sobre la disfunción operativa y la línea de base mide el éxito declarado falso del procedimiento delegado, con el costo como salvaguarda (apartado I.3).
