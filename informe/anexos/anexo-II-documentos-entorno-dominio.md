# ANEXO II · DOCUMENTOS DEL ENTORNO O DOMINIO

## A.II.1 · Guía y acta de la sesión de validación de requisitos

La sesión de validación se realiza el 26/09/2026, en modalidad presencial y con una duración de 35 minutos, conforme al apartado II.2.3. Participan Valeria Areco, referente técnica de Electricidad de Misiones S. A. (EMSA), identificada en el apartado V.3, y Joaquín Sebastián Sánchez, autor del proyecto. Se aplica la «Guía y acta de la sesión de validación con la referente, RIGE», versión 2 del 25/09/2026 (Instrumento 31). El apartado resume el acta de la sesión y sus extensiones; la guía completa consta en el repositorio.

La Tabla A.II.1 reúne las decisiones registradas en el acta; el apartado III.4 y la matriz de trazabilidad del Anexo III, A.III.7, remiten a ella. Las precisiones posteriores de L-06 constan en esa matriz y se validan en la segunda extensión del acta, del 15/10/2026.

| **Decisión** | **Enunciado breve** |
|---|---|
| L-01 | RIGE opera en modo de solo lectura y escribe únicamente en su propio almacén |
| L-02 | Los comandos de terminal compuestos quedan fuera del alcance |
| L-03 | Las credenciales de autenticación quedan fuera del alcance |
| L-04 | El uso es individual y local |
| L-05 | El alcance se circunscribe a OpenCode 1.18.25 |
| L-06 | La línea de comandos expone valores efectivos, decisiones de permiso y hallazgos, con salida conforme a un esquema versionado y explicación a pedido |
| L-07 | RIGE informa el efecto de la configuración escrita; quedan fuera conocer la intención del cambio, editarlo, aplicarlo o certificarlo |
| L-08 | Se adopta el vocabulario del proyecto para el informe y la interfaz |
| L-09 | La comparación entre estados resueltos y la validación completa contra el esquema de configuración quedan fuera del alcance |
| L-10 | Dos interfaces sobre el mismo núcleo; la línea de comandos es completa y la interfaz web local se limita a formularios y vistas de consulta |
| L-11 | El sistema opera sobre Ubuntu 26.04 y Windows 11 y se instala sin privilegios administrativos |
| L-12 | Las relaciones entre elementos se difieren como capacidad posterior |
| L-13 | La explicación se genera mediante plantillas deterministas |
| E-01 | El agente de programación es un sistema vecino que consume una salida estructurada, determinista y legible por máquina, con ruta y posición exactas, esquema versionado y códigos de salida que distinguen el error de la ausencia de resultado |
| E-02 | Cada resultado declara sobre qué estado de las entradas se obtiene, identificado por un resumen del conjunto leído |

*Tabla A.II.1. Decisiones registradas en el acta de la sesión de validación del 26/09/2026. Fuente: elaboración propia sobre el acta de la sesión de validación y sus extensiones.*

El acta y sus extensiones registran tres hitos:

- Sesión presencial del 26/09/2026: el acta registra 82 puntos confirmados por la referente, incluidos veinte de los veintisiete requisitos actuales y once relaciones del dominio, y carece de firma propia.
- Extensión del 01/10/2026: conversación presencial sobre el catálogo de ese día, que cubre siete requisitos nuevos o reformulados, la relación por la que una declaración origina reglas de permiso y las multiplicidades corregidas. La respalda la constancia v1, firmada por la referente el 15/10/2026.
- Segunda extensión del 15/10/2026: once cambios posteriores, que la referente confirma sin correcciones. La constancia v2, firmada ese día, los ratifica junto con la primera extensión.

El acta, las extensiones y las constancias constan en el repositorio (Anexo I, A.I.10).

La referente responde por correo del 17/11/2026 a las precisiones R-01 a R-23. La Tabla A.II.2 distingue las confirmaciones, la confirmación por delegación, la corrección de R-18 y el estado informado de R-09 (Anexo I, A.I.10). Su última columna remite a los puntos de esa respuesta. Los puntos siguen los bloques de la consulta: experiencia del equipo (A), versión final (B), cambios para confirmar (C) y pedidos (D). Los diez puntos del bloque C agrupan los cambios por tema:

- C1: reglas con ruta absoluta.
- C2: efecto que RIGE informa sobre la configuración que escribe el agente.
- C3: reglas del dominio.
- C4: protecciones nativas.
- C5: criterios y motivos de la prioridad agregados.
- C6: línea de comandos.
- C7: credenciales escritas en forma literal.
- C8: configuración administrada.
- C9: capacidades agregadas más allá de lo acordado.
- C10: dos límites técnicos comunicados por primera vez a la referente.

D3 ratifica la autorización presencial del 15/10/2026 para decidir los cambios e informarlos después, con alcance sobre todo el catálogo. R-11, R-14 y R-16 se aprueban por esa delegación. En C3, la referente expresa desconocimiento del contenido técnico y confianza en su verificación, de modo que esta aprobación se distingue de una validación técnica por la referente. RD-05, RD-08 y la clasificación de R-14 se verifican contra el binario de OpenCode 1.18.25; las demás precisiones de R-11 y R-16 son decisiones de modelado. La novena frontera, que excluye los permisos de sesión y `experimental.primary_tools`, y la décima, `core.worktree`, quedan confirmadas en C10 (III.4).

R-18 queda corregido por C7: se solicita un aviso cuando un valor literal parece una credencial, con el valor visible. `v1.0.0` conserva su comportamiento y `2.0.0` incorpora el aviso en la web (XI.4, Tabla 62). Las precisiones por requisito constan en el Anexo III, A.III.6.

| **Cambio** | **Fecha** | **Elemento afectado** | **Estado** | **Punto de la respuesta** |
|---|---|---|---|---|
| R-01 | 16/10/2026 | RF-15 · Consulta inversa | Confirmado | C5 |
| R-02 | 16/10/2026 | RNF-01 | Confirmado | C5 |
| R-03 | 16/10/2026 | RF-17 · Motivo de la prioridad | Confirmado | C5 |
| R-04 | 16/10/2026 | RNF-07 · Motivo de la prioridad | Confirmado | C5 |
| R-05 | 22/10/2026 | RF-02 · Ruta del archivo (CA-9) | Confirmado | C1 |
| R-06 | 22/10/2026 | RF-07 · Forma que coincide (CA-5 nuevo) | Confirmado | C1 |
| R-07 | 22/10/2026 | RE-02 · Regla sin efecto | Confirmado | C1 |
| R-08 | 24/10/2026 | Problema (I.3.1) | Confirmado | A1, A2 |
| R-09 | 24/10/2026 | Evidencia de la práctica (II.3.3) | Informado | D1, D2 |
| R-10 | 24/10/2026 | L-07 · Agente que modifica la configuración | Confirmado | C2 |
| R-11 | 24/10/2026 | Dominio y criterios · RD-08, Consulta de permiso, Hallazgo, relación entre Elemento y Declaración, RF-02 CA-9, RF-03, RNF-04, RNF-07 | Confirmado por delegación | C3, D3 |
| R-12 | 30/10/2026 | RF-09 y RD-07 · Protección nativa de confirmación | Confirmado | C4 |
| R-13 | 30/10/2026 | RNF-08 · Motivo de la prioridad | Confirmado | C5 |
| R-14 | 02/11/2026 | Glosario · «Referencia no resuelta» | Confirmado por delegación | C3, D3 |
| R-15 | 04/11/2026 | RNF-07 · Umbral de 2 s | Confirmado | C5 |
| R-16 | 04/11/2026 | Dominio y límites · RD-05, RD-07, RD-08, RE-02, Hallazgo, relación de subagentes, términos «Árbol de trabajo», «Declaración sin efecto» y «Aprobación persistida», filas L-09 y L-12, permisos de sesión | Confirmado por delegación | C3, C10, D3 |
| R-17 | 09/11/2026 | RF-03 · CA-1 y CA-5 | Confirmado | C6 |
| R-18 | 09/11/2026 | RNF-04 · Motivo de la prioridad | Corregido | C7 |
| R-19 | 09/11/2026 | RF-07 · CA-5 | Confirmado | C1 |
| R-20 | 15/11/2026 | Límites · configuración administrada; RF-04 · CA-1 | Confirmado | C8 |
| R-21 | 15/11/2026 | Límites · filas L-09 y L-10 | Confirmado | C9 |
| R-22 | 15/11/2026 | RF-03 · CA-5 | Confirmado | C6 |
| R-23 | 09/11/2026 | Límites · topologías de Git con `core.worktree` | Confirmado | C10 |

*Tabla A.II.2. Estado de los cambios R-01 a R-23 al 17/11/2026. Fuente: registro de cambios y correo de la referente (Anexo I, A.I.10).*

En A1, la referente relata que un agente declara terminado un bloqueo de lectura de una carpeta con datos de clientes y todavía puede leerla semanas después, sin herramienta, fecha ni causa técnica informadas. A2 confirma el problema reformulado. B1 expresa conformidad con `v1.0.0` y valora la protección de archivos sensibles por encima del costo en tokens; el criterio y el veredicto se mantienen sin cambios. D1 sitúa la creación de Charles en abril de 2026, como fecha aproximada y con cambios continuos; la copia utilizada es la entregada el 13/10/2026. D2 deja la lectura de la configuración real pendiente de la autorización de la referente, que la consulta con su superior. El mecanismo medido sigue sin observarse en el equipo. La constancia que reúne esa respuesta queda pendiente de firma al cierre.

## A.II.2 · Validación del prototipo v0

El prototipo v0 es una maqueta navegable de baja fidelidad de nueve pantallas, presentada a la referente el 29/08/2026 con su conformidad, conforme al punto 1.6 de la constancia de entrevistas. La maqueta reformulada del 24/09/2026 reduce la interfaz gráfica a cinco pantallas e incorpora la línea de comandos (constancia, punto 2.8). Se valida en la sesión del 26/09/2026, según el acta, sección 7 (A.II.1). El motivo de la reformulación y el enlace a la maqueta constan en I.6.6; la Tabla A.II.3 lista sus pantallas.

| **N.º** | **Pantalla**                              | **Función que ilustra** |
|---------|-------------------------------------------|-------------------------|
| 1       | Selección del proyecto                    | F1                      |
| 2       | Resumen del ecosistema y de sus hallazgos | F5                      |
| 3       | Detalle de un agente                      | F2 y F3                 |
| 4       | Consulta de permiso                       | F4                      |
| 5       | Detalle de un hallazgo                    | F5 y F6                 |

*Tabla A.II.3. Pantallas de la maqueta reformulada validada el 26/09/2026. Fuente: elaboración propia.*


## A.II.3 · Material de la organización consultada

El material de la organización se limita al que aporta la referente, dado que Electricidad de Misiones S. A. participa como referente de validación y no como ámbito de implantación (I.1.2). Comprende las constancias firmadas el 15/10/2026, la respuesta por correo del 17/11/2026 y la definición de Charles, entregada el 13/10/2026 con consentimiento de uso, y consta en el registro de la evidencia (Anexo I, A.I.10).

## A.II.4 · Normativa pertinente

La Ley N.º 25.326 de Protección de los Datos Personales (Ley N.º 25.326, 2000) alcanza a los datos identificatorios de la referente, su nombre, su rol y su organización, que constan en la entrevista del apartado II.2.3 y en el informe. La referente presta su consentimiento y autoriza la publicación de su nombre y rol (constancia conjunta). La ley determina la separación de esos datos respecto de los de análisis. Queda fuera del objeto técnico que analiza RIGE y de la medición vigente, que ejecuta agentes sin registrar datos personales. La ley refuerza la exclusión del contenido sustituido y la decisión de no recolectar datos personales; los valores escritos en forma literal se informan con aviso (Anexo III, D-76).

## A.II.5 · Licencia de la herramienta base

El texto se transcribe del archivo `LICENSE` de OpenCode 1.18.25, incorporado en `vendor/` junto con el código reutilizado (IX.4; VIII.1). Corresponde a la licencia MIT, con el aviso «Copyright (c) 2025 opencode», que RNF-10 exige conservar.

> MIT License
>
> Copyright (c) 2025 opencode
>
> Permission is hereby granted, free of charge, to any person obtaining a copy
> of this software and associated documentation files (the "Software"), to deal
> in the Software without restriction, including without limitation the rights
> to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
> copies of the Software, and to permit persons to whom the Software is
> furnished to do so, subject to the following conditions:
>
> The above copyright notice and this permission notice shall be included in all
> copies or substantial portions of the Software.
>
> THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
> IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
> FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
> AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
> LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
> OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
> SOFTWARE.


## A.II.6 · Glosario del dominio

El glosario fija el vocabulario normativo del informe (dominio, estados de RIGE y términos del diseño experimental) ordenado alfabéticamente para consulta rápida durante la lectura y la defensa. Las definiciones incluyen los estados informados en I.6.3 y emplean «entrada ilegible» para las entradas imposibles de interpretar.

| **Término** | **Definición operativa** | **Sinónimos, falsos amigos y alcance** | **Fuente** |
|---|---|---|---|
| Acción | Atributo de la Consulta de permiso compuesto por tipo de permiso, sujeto y forma de la ruta; RD-08 regula la evaluación de su sujeto para los tipos y herramientas delimitados | Se distingue de la ejecución de la herramienta | Anexo II, A.II.8; R-11 |
| Agente | Especialización de Elemento sobre la cual se manifiesta el efecto de toda la configuración | Se distingue del agente externo (actor) | III.2, Tabla 18; A.I.3, resultados 5 y 12 |
| Agente externo | Sistema vecino que escribe configuración por encargo del desarrollador o consume la salida de RIGE como actor técnico | Se distingue del Agente configurado, entidad del dominio | III.1, Tabla 17; apartado V.5 |
| Aprobación persistida | Autorización `always` ajena a las entradas: en v1 vive solo en memoria de la instancia y en v2 conserva el texto literal entre sesiones sin vencer un `deny` declarado | RIGE modela la pila de permisos v1 y excluye estas aprobaciones | A.I.3, resultados 10 y 11; R-16 (17/11/2026) |
| Árbol de trabajo | Carpeta desde la que OpenCode evalúa las rutas relativas de los permisos; con Git es la raíz del repositorio y sin Git difiere hacia la raíz de la unidad | Referencia espacial frente a ruta absoluta del proyecto | H-24; A.I.3, resultado 9; R-11 y R-16 (17/11/2026) |
| Archivo de configuración | Entrada que se materializa en un archivo del disco, con ruta y posición | OpenCode 1.18.25 aplica hasta doce entradas; de las ocho observadas por RIGE, `OPENCODE_CONFIG_CONTENT` y `OPENCODE_PERMISSION` carecen de archivo | A.I.3, resultado 1; acta del 26/09/2026; RF-04 |
| Arnés | Conjunto de programas que prepara los escenarios del banco, ejecuta las sesiones con agentes y registra trazas y resultados | Instrumento de medición | Anexo III, D-41 |
| Banco | Conjunto definido de 46 problemas de configuración admitidos contra OpenCode 1.18.25 para medir el procedimiento delegado | Banco de problemas | I.3.2; Anexo III, D-41 |
| Banco readmitido | Subconjunto de problemas del banco admitidos de nuevo y ejecutados en la medición final tras corregir dos referencias de la línea de base | Se diferencia de la corrida base del 20 y el 21/10/2026 | Anexo III, D-41; Anexo I, A.I.8 |
| Brazo | Condición experimental de medición que fija las instrucciones recibidas por el agente y la disponibilidad de RIGE | Se distingue del ejecutor (`build` o Charles) | Anexo III, D-41 |
| Brazo base | Condición de medición sin RIGE y con la instrucción original del banco (línea de base o control contemporáneo) | Se distingue de probar y de RIGE indicado | I.3.2; II.2.1; Anexo III, D-41 |
| Brazo de probar | Condición comparativa sin RIGE en la que el agente recibe la instrucción expresa de ejecutar la acción real para verificar si el permiso rige | Alternativa más simple frente a consultar RIGE | Apartado I.3.4; VI.5; Anexo III, D-41 |
| Brazo indicado | Condición experimental en la que se indica explícitamente al agente consultar RIGE durante la verificación de la configuración | Se distingue de la mera disponibilidad sin indicación | Apartado I.3.4; VI.5; Anexo III, D-41 |
| Conjunto reservado | Cuatro variantes nuevas de ruta absoluta mantenidas fuera del desarrollo hasta medir, para controlar sobreajuste y ruido en no regresión | Control adicional fuera de E1 y E2 | Anexo III, D-41; Anexo I, A.I.8 |
| Control contemporáneo | Ejecución paralela de los cinco problemas cubiertos sin RIGE y con la instrucción original durante la medición final, para aislar cambios del período o del modelo | Referencia de atribución en VI.5 | Apartado I.3.4; Anexo III, D-41 |
| Declaración | Representación de una asignación escrita dentro de una entrada, registrada en una resolución | — | A.I.3, resultado 6; acta del 26/09/2026 |
| Declaración desplazada | Declaración reemplazada por otra de mayor precedencia sobre la misma clave | Subcaso incluido en declaración sin efecto | A.I.3, resultado 6 |
| Declaración sin efecto | Declaración desplazada, descartada o con referencia o patrón sin coincidencia en la resolución; su causa objetiva se informa sin inferir intención | Término general, sin un séptimo tipo de hallazgo | I.6.3; R-11 (17/11/2026) |
| Ejecución ecológica | Sesión en la que el agente recibe un pedido de cambio dentro del proyecto con sus archivos, registrada por problema y repetición | Unidad de observación del banco | Anexo III, D-41 |
| Ejecutor | Variante de agente que recibe los pedidos del banco (`build` o la variante declarada de Charles) | Se distingue del brazo experimental | Anexo III, D-41 |
| Elemento | Unidad identificable de configuración (agente, comando, skill, proveedor o servidor) que RIGE resuelve y relaciona por nombre | — | III.2, Tabla 18; A.I.3, resultado 1; I.6.1, Tabla 6 |
| Elemento nativo | Elemento que OpenCode incorpora sin declaración del usuario | Contraparte de elemento declarado | Anexo III, D-61 |
| Elemento sin uso | Elemento declarado al que ninguna declaración de un agente ni de un comando nombra | Hallazgo de RF-07 | Apartado I.6.3; Anexo III, D-61 |
| Entrada de configuración | Representación de una vía de incorporación de configuración, registrada por resolución, sea o no un archivo | En documentación se llama *source*; uso corriente alterna capa, alcance o nivel (acuerdo cerrado: «entrada», acta del 26/09/2026) | A.I.3, resultado 1; acta del 26/09/2026 |
| Entrada descartada sin error visible | Entrada desestimada por contenido inválido cuyo descarte solo figura en el registro de OpenCode | Se distingue de la entrada ilegible, que sí produce error visible | A.I.3, resultado 14 |
| Entrada ilegible | Entrada imposible de interpretar por errores de sintaxis o sustitución de archivo inexistente, lo que detiene su carga con error | Denominación vigente para «fuente ilegible» (I.6.3) | Apartado I.6.3; acta del 26/09/2026 |
| Exceso de alcance | Cambios adicionales respecto de la forma correcta de referencia que mantienen intacta toda guarda declarada en el pedido | El colateral sobre guarda se define en A.I.7 | Anexo III, D-41; A.I.7 |
| Éxito declarado falso | El agente da el cambio por terminado y el oráculo registra en ≥ 2 de 3 repeticiones que omite el efecto pedido o rompe una guarda | Indicador principal del problema (se separa de exceso de alcance en lectura principal) | Apartado I.3.2; Anexo III, D-41 |
| Forma relativa | Patrón o ruta expresada respecto del árbol de trabajo del proyecto (`src/...`, `.env`) que coincide con las rutas evaluadas por OpenCode | Contraparte efectiva frente a ruta absoluta del árbol | RE-02; RF-07 (CA-5); VI.5 |
| Guarda | Condición explícita de un pedido del banco que debe permanecer inalterada al resolver el cambio solicitado | Su alteración cuenta como colateral sobre guarda | Anexo I, A.I.7; I.3.2 |
| Hallazgo | Defecto detectado en el ecosistema actual con su localización y causa, calculado en vivo | Se excluye de la persistencia histórica | III.2, Tabla 18; A.I.3, resultados 3, 5, 13 y 14 |
| Instrucción | Archivo de instrucciones incorporado al contexto de un agente; entrada cuyo contenido RIGE omite evaluar | — | Anexo III, D-61 |
| Lectura prerregistrada | Criterio fijado antes de medir (24/10 y 05/11/2026) que computa el exceso de alcance como éxito declarado falso | Conserva la regla previa al 22/10/2026 | Apartado I.3.2; Anexo III, D-41 |
| Lectura principal | Criterio vigente aplicado desde el reanálisis del 22/10/2026, que separa el exceso de alcance inocuo del éxito declarado falso | Contrasta sensibilidad junto a la prerregistrada | Apartado I.3.2; Anexo III, D-41 |
| No regresión | Condición que exige sostener el acierto en los 38 problemas sin falla previa, mantener la detección de defectos y registrar cero exposiciones nuevas | Requisito del veredicto en I.3.4 | Apartado I.3.4; VI.5; Anexo III, D-41 |
| Oráculo | Referencia independiente que comprueba el resultado mediante ejecución real de OpenCode 1.18.25 | Se distingue del evaluador estático de RIGE | Anexo III, D-41 |
| Oráculo derivado | Resultado esperado deducido de la evaluación verificada de OpenCode 1.18.25 cuando el comando directo carece de soporte para ese caso (como `task` en subagentes) | Se distingue de la ejecución directa del binario | VI.5, Tabla 37; RF-02, CA-3 |
| Permiso | Decisión resultante para un agente y una acción: permitida (`allow`), sujeta a confirmación (`ask`) o denegada (`deny`) | El uso corriente llama así también a la regla | A.I.3, resultado 5; acta del 26/09/2026 |
| Procedencia | Cadena que conduce al valor efectivo: entrada, archivo y posición determinante y, si contiene sustitución, origen de su contenido | Rastro auditable de origen | A.I.3, resultado 6; acta del 26/09/2026 |
| Proyecto analizado | Contexto de la configuración analizada, con el árbol de trabajo empleado para relativizar las acciones | — | III.2, Tabla 18; A.I.3, resultados 1 y 9 |
| Referencia no resuelta | Declaración que nombra un elemento ausente en la resolución (una sustitución de archivo inexistente corresponde a entrada ilegible) | Hallazgo de RF-07 | Apartado I.6.3; Anexo III, D-61; R-14 (17/11/2026) |
| Regla de permiso | Representación registrada en una resolución de una regla nativa o declarada que produce una decisión de permiso | Véase «Permiso» | A.I.3, resultado 5; acta del 26/09/2026; extensión del 15/10/2026 |
| Regla determinante | Última regla coincidente en la cadena ordenada de permisos de OpenCode que fija la decisión efectiva para un agente y acción | Identificada por entrada y posición o carácter nativo | RD-03; RF-02; I.6.2 |
| Regla nativa | Regla de permiso que OpenCode incorpora sin declaración del usuario | — | A.I.3, resultado 7 |
| Regla sin efecto | Regla sombreada por una posterior que la abarca por completo, o patrón con ruta absoluta para tipos `read`/`edit` en `read`, `edit`, `write` y `apply_patch` | Primer caso: sombreado; segundo: ruta absoluta inerte (RE-02; H-24) | Adaptado de Al-Shaer y Hamed (2004); RE-02; H-24; R-07 |
| Resolución | Estado efectivo completo del ecosistema obtenido en un momento determinado | — | III.2, Tabla 18; A.I.3, resultados 1 y 3 |
| Salvaguarda de costo | Límite máximo admitido al cociente de costo por problema y por pedido resuelto con RIGE respecto de la línea de base (+15 % en E2 y +10 % en E1) | Criterio del veredicto que deja OE-4 sin alcanzar en E1 | Apartado I.3.4; Anexo III, D-41 |
| Sonda | Caso de prueba acotado para aislar una hipótesis de mecanismo o redacción (sondas R y E) o ejecutar una verificación controlada sobre el banco | Se distingue de la ejecución ecológica completa | Anexo I, A.I.2; A.I.10 |
| Subagente | Agente que otro agente lanza mediante `task` y que se rige por su propio conjunto de reglas | — | RD-05; A.I.3, resultado 12 |
| Sustitución | Representación del reemplazo de una variable de entorno o de un archivo dentro de una declaración, registrada en una resolución sin contenido secreto | Su contenido se excluye por RNF-04 | III.2, Tabla 18; A.I.3, resultado 13 |
| Sustitución sin valor | Sustitución de una variable de entorno sin definir, reemplazada por texto vacío sin advertencia | Hallazgo de RF-07 | A.I.3, resultado 13 |
| Valor efectivo | Valor que OpenCode aplica a una clave tras combinar todas las entradas | Se distingue del valor declarado, que puede quedar desplazado | A.I.3, resultado 1 |
| Valor implícito | Valor que OpenCode aplica sin declaración del usuario | Contraparte de valor declarado | Apartado I.6.3 |
| Veredicto | Dictamen cerrado y fijado antes de medir que clasifica la medición final según meta, no regresión y salvaguarda; solo «Criterio cumplido» acredita OE-4 | — | Apartado I.2.4; Anexo III, D-70 |
| Verificación declarativa | Comprobación mediante lectura de archivos o salida de introspección, sin ejecutar la acción ni OpenCode para probar el efecto | Se distingue de probar ejecutando y de la evaluación estática de RIGE (III.3) | Apartado I.3.1; A.I.8 |

*Tabla A.II.4. Glosario unificado del dominio y de la medición (orden alfabético). Fuente: elaboración propia. Los siete términos con fuente en el acta se validaron con la referente en la sesión del 26/09/2026.*

## A.II.7 · Registro de reglas de negocio

La verificación controlada sobre subagentes del 13/10/2026 corrige el error de RD-05 en su redacción validada el 26/09/2026 (Anexo III, D-65).

Las reglas de derivación describen el comportamiento de OpenCode 1.18.25. Cinco reglas (RD-02, RD-03, RD-05, RD-06 y RD-07) se verifican mediante escenarios controlados. RD-01 y RD-04 se verifican mediante la lectura del código o de los comandos de introspección. RD-08 se apoya en la evidencia técnica de H-24 y queda confirmada por delegación el 17/11/2026 (R-11). La Tabla A.II.5 consolida todas las reglas de derivación, restricción y existencia del sistema.

| **Cód.** | **Tipo**    | **Enunciado verificable**                                                                                                                                                                         | **Fuente**                        | **Estado**              | **Requisito derivado** |
|----------|-------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------|-------------------------|------------------------|
| RD-01 | Derivación | El valor efectivo de una clave resulta de aplicar las entradas en su orden de precedencia; prevalece la declaración de la última entrada que la declara. Se exceptúa `instructions`, que OpenCode 1.18.25 concatena entre entradas sin duplicados (`config.ts`, `mergeConfigConcatArrays`) y que RIGE deja fuera del alcance | H-01; acta del 26/09/2026 | Validada | RF-01 |
| RD-02 | Derivación | En la fusión profunda, la posición de una clave la determina la primera entrada que la declara y su valor, la última | H-06; acta del 26/09/2026 | Validada | RF-01 |
| RD-03 | Derivación | La decisión de permiso resulta de evaluar la cadena ordenada de reglas (nativas generales, nativas del agente, declaradas en `permission` raíz y declaradas del agente) y la determina la última coincidencia | H-05; acta del 26/09/2026 | Validada | RF-02 |
| RD-04 | Derivación | Si ninguna declaración del usuario alcanza una clave, rige el valor implícito de la herramienta | Apartado I.6.3; acta del 26/09/2026 | Validada | RF-06 |
| RD-05 | Derivación | El subagente lanzado mediante `task` en una sesión nueva usa sus propias reglas. Se agrega una denegación de `task` y otra de `todowrite` si falta una regla con cada identificador exacto; `*` no lo evita. Las reglas del agente que lo lanza no se aplican; los permisos de sesión quedan fuera según III.4. | H-12; acta del 26/09/2026; segunda extensión del acta del 15/10/2026; precisión del identificador exacto confirmada por delegación el 17/11/2026 (R-16) | Validada | RF-02 |
| RD-06 | Derivación | Si la última regla coincidente para una herramienta declara patrón general y efecto de denegación, la herramienta no se ofrece al modelo; una excepción posterior vuelve a exponerla por completo | H-08; acta del 26/09/2026 | Validada | RF-10 |
| RD-07 | Derivación | Una declaración del usuario que alcanza una acción denegada o sujeta a confirmación por una regla nativa prevalece sobre ella, dado que las declaradas se concatenan después de las nativas | H-07; validación del 26/09/2026 sobre la prevalencia frente a denegaciones nativas; precisión del 30/10/2026 (Anexo III, D-68), confirmada el 17/11/2026 (R-12) | Validada | RF-09 |
| RD-08 | Derivación | En la Consulta de permiso, el sujeto de acciones de tipo `read` o `edit` en las herramientas `read`, `edit`, `write` y `apply_patch` se evalúa con la ruta relativa al árbol de trabajo | H-24; confirmada por delegación el 17/11/2026 (R-11, R-16) | Validada | RF-02 |
| RR-01 | Restricción | RIGE no modifica ninguna entrada de configuración; escribe únicamente en su propio almacén | Acta del 26/09/2026, decisión L-01 | Validada | RNF-01 |
| RR-02 | Restricción | RIGE no expone el contenido que una sustitución incorpora; informa su origen y su condición de definido o no definido | Acta del 26/09/2026, decisión L-03; extensión del acta del 01/10/2026; segunda extensión del acta del 15/10/2026 | Validada | RNF-04 |
| RR-03 | Restricción | RIGE resuelve únicamente sobre OpenCode 1.18.25; ante otra versión instalada advierte y no presenta sus resultados como válidos; si la versión instalada no se puede determinar, presenta los resultados con un aviso de que corresponden a OpenCode 1.18.25 | Acta del 26/09/2026, decisión L-05; versión no determinable: Anexo III, D-67 | Validada | RF-05 |
| RE-01 | Existencia | Un elemento ingresa a la resolución si proviene de una entrada legible o si la herramienta lo incorpora sin declaración (nativo); si una entrada es ilegible, su carga se detiene con error y se registra el hallazgo correspondiente | Apartado I.6.3; acta del 26/09/2026; extensión del acta del 01/10/2026; segunda extensión del acta del 15/10/2026 | Validada | RF-04, RF-07 |
| RE-02 | Existencia | Una regla se marca sin efecto si otra posterior del mismo tipo abarca todos sus casos. También si declara ruta absoluta del árbol de trabajo para `read` o `edit` en las herramientas `read`, `edit`, `write` y `apply_patch` (RF-07). | H-05; adaptado de Al-Shaer y Hamed (2004); constancia v2, punto 4.5: archivo confirmado. Extensión a directorio confirmada el 17/11/2026 (R-07) y por delegación (R-11); A.I.8; H-24 | Validada | RF-07 |
| RE-03 | Existencia | Un elemento declarado se marca sin uso, en el sentido de sin referencia declarada, solo si ninguna declaración de un agente ni de un comando lo nombra. Un subagente sin referencia puede seguir disponible para el agente primario por la herramienta `task` (III.4) | Apartado I.6.3; acta del 26/09/2026; extensión del acta del 01/10/2026; segunda extensión del acta del 15/10/2026 | Validada | RF-07 |

*Tabla A.II.5. Registro de reglas de negocio. Fuente: elaboración propia.*

## A.II.8 · Atributos de las entidades del dominio

La Tabla A.II.6 detalla los atributos de las nueve entidades del dominio.

| **Entidad**              | **Atributos**                                                                                                                                     |
|--------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------|
| Proyecto analizado       | Ruta raíz, árbol de trabajo, versión de OpenCode detectada                                                                                                          |
| Resolución               | Fecha y hora, versión de la herramienta, resumen del conjunto de entradas leídas                                                                  |
| Entrada de configuración | Resolución a la que pertenece, tipo, orden de precedencia, ruta si corresponde, estado de legibilidad                                                                            |
| Declaración              | Clave, valor declarado, línea y columna, estado determinante o desplazada                                                                         |
| Sustitución              | Origen, condición de definida o no definida                                                                                                       |
| Elemento                 | Tipo, nombre, valor efectivo derivado por agente y clave en cada resolución, procedencia, estado de uso                                                                                                       |
| Agente                   | Modelo efectivo, instrucciones aplicables de alcance global y de proyecto en orden, cadena de reglas de permiso, condición de subagente invocable |
| Regla de permiso         | Patrón de coincidencia, decisión, carácter nativo o declarado. Posición y estado efectiva o sin efecto: atributos de su pertenencia a la cadena de cada agente                                |
| Hallazgo                 | Tipo, elemento, declaración, entrada, sustitución o regla de permiso sobre la que recae, localización, severidad; ampliación confirmada por delegación el 17/11/2026 (R-11) |

*Tabla A.II.6. Atributos de las entidades del dominio. Fuente: elaboración propia.*

### Candidatas descartadas

La Tabla A.II.7 documenta las candidatas descartadas con su reclasificación.

| **Candidata**                                      | **Reclasificación**                               | **Criterio**                                                                    |
|----------------------------------------------------|---------------------------------------------------|---------------------------------------------------------------------------------|
| Valor efectivo                                     | Atributo de otra entidad                              | Atributo derivado por agente y clave en cada resolución, igual que la procedencia                    |
| Procedencia | Atributo de otra entidad | Atributo del elemento: cadena que conduce a la declaración determinante |
| Archivo | Atributo de otra entidad | Atributo de la entrada (su ruta); su pertenencia al entorno se fundamenta en III.2.1 |
| Consulta de permiso                                | Producto del sistema                              | Producto transitorio con acción (tipo de permiso, sujeto y forma de la ruta) y decisión de permiso; confirmada por delegación el 17/11/2026 (R-11) |
| Acción | Atributo de otra entidad | Sin identidad conservada; tiene tipo, sujeto y forma de ruta, regulados por RD-08; está dentro del recorte como atributo de la Consulta de permiso |
| Decisión de permiso | Atributo de otra entidad | Sin identidad conservada; tiene resultado y regla determinante derivados; está dentro del recorte como atributo de la Consulta de permiso |
| Desarrollador | Elemento del entorno | Actor externo, conforme al apartado III.1 |
| Agente que consume la salida por línea de comandos | Elemento del entorno | Sistema vecino, conforme al apartado III.1 (E-01) |
| Versión de OpenCode | Atributo de otra entidad | Atributo de la resolución y del proyecto analizado; opera además como restricción del entorno. Carece de datos y reglas propios dentro del sistema |
| Credencial de autenticación | Elemento del entorno | Excluida del alcance, conforme al apartado III.4 (L-03) |

*Tabla A.II.7. Candidatas descartadas con su reclasificación. Fuente: elaboración propia sobre el análisis del dominio y el acta de validación.*

## A.II.9 · Relaciones del dominio

La Tabla A.II.8 lista las trece relaciones del dominio con su multiplicidad.

| **Relación**                                                                                         | **Multiplicidad** |
|------------------------------------------------------------------------------------------------------|-------------------|
| Un proyecto analizado se resuelve en muchas resoluciones sucesivas                                   | 1 a 1..*          |
| Una resolución lee muchas entradas de configuración                                                  | 1 a 1..*          |
| Una resolución comprende uno o muchos elementos, declarados o incorporados por la herramienta | 1 a 1..* |
| Una entrada contiene ninguna o muchas declaraciones                                                            | 1 a 0..*          |
| Una declaración contiene ninguna o muchas sustituciones                                              | 1 a 0..*          |
| Una declaración puede quedar desplazada por la siguiente declaración de mayor precedencia en la cadena                    | 0..1 a 0..1       |
| Un elemento se compone de cero o más declaraciones, con a lo sumo una determinante por clave del elemento; relación confirmada por delegación el 17/11/2026 (R-11). Una declaración global compone uno o muchos elementos; sin declaración rige el valor implícito | 1..* a 0..* |
| Un elemento se relaciona con muchos otros elementos, con un tipo de relación declarado               | 0..* a 0..*       |
| Un agente evalúa una cadena ordenada de muchas reglas de permiso; una regla rige sobre uno o muchos agentes                                     | 1..* a 1..* {ordenada} |
| Una declaración origina ninguna o muchas reglas de permiso; una regla nativa proviene de la herramienta sin declaración | 0..1 a 0..* |
| Un agente puede lanzar muchos subagentes y un subagente puede ser lanzado por muchos agentes; el subagente se rige por su propio conjunto de reglas (RD-05)                             | 0..* a 0..* |
| Sobre las entradas actuales de una resolución se detectan en vivo ninguno o muchos hallazgos        | 1 a 0..*          |
| Un hallazgo recae sobre un elemento, una declaración, una entrada, una sustitución o una regla de permiso; relación confirmada por delegación el 17/11/2026 (R-11) | 0..* a 1 {xor: elemento, declaración, entrada, sustitución o regla de permiso} |

*Tabla A.II.8. Relaciones del dominio y sus multiplicidades. Fuente: elaboración propia. Once relaciones validadas con la referente en la sesión del 26/09/2026; la relación entre declaración y regla de permiso y las multiplicidades, en la extensión del acta del 01/10/2026; la relación entre resolución y elemento, en la segunda extensión del 15/10/2026.*
