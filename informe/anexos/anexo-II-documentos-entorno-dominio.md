# ANEXO II · DOCUMENTOS DEL ENTORNO O DOMINIO

## A.II.1 · Guía y acta de la sesión de validación de requisitos

La sesión de validación del 26/09/2026 (II.2.3) aplica la «Guía y acta de la sesión de validación con la referente, RIGE», versión 2 del 25/09/2026 (Instrumento 31). Participan la referente técnica de Electricidad de Misiones S. A. (EMSA) y el autor del proyecto. El apartado resume el acta y sus extensiones; la guía completa consta en el repositorio.

La Tabla A.II.1 reproduce las decisiones L-01 a L-13 y los acuerdos AC-01 y AC-02 (E-01 y E-02 en el acta) con el enunciado del acta del 26/09/2026. El apartado III.4 y el Anexo III (A.III.5 y A.III.6) los citan por su código. La última columna indica el ajuste posterior de cada fila; los cambios R-01 a R-25 constan en la Tabla A.II.2.

| **Decisión** | **Enunciado en el acta del 26/09/2026** | **Ajuste posterior** |
|---|---|---|
| L-01 | RIGE opera en modo de solo lectura y escribe únicamente en su propio almacén | — |
| L-02 | Los comandos de terminal compuestos quedan fuera del alcance | — |
| L-03 | Las credenciales de autenticación quedan fuera del alcance | R-18 |
| L-04 | El uso es individual y local | — |
| L-05 | El alcance se circunscribe a OpenCode 1.18.25 | — |
| L-06 | La línea de comandos expone valores efectivos, decisiones de permiso y hallazgos, con salida conforme a un esquema versionado y explicación a pedido | Listado de agentes (segunda extensión del 15/10/2026) |
| L-07 | RIGE informa el estado efectivo de la configuración; no aplica, no valida ni verifica los cambios que realiza un agente externo | R-10 |
| L-08 | Se adopta el vocabulario del proyecto para el informe y la interfaz | — |
| L-09 | La comparación entre estados resueltos y la validación completa contra el esquema de configuración quedan fuera del alcance | R-16; R-21 |
| L-10 | Dos interfaces sobre el mismo núcleo; la línea de comandos es completa y la interfaz web local se limita a formularios y vistas de consulta | R-21 |
| L-11 | El sistema opera sobre Ubuntu 26.04 y Windows 11 y se instala sin privilegios administrativos | — |
| L-12 | Las relaciones entre elementos se difieren como capacidad posterior | R-16 |
| L-13 | La explicación se genera mediante plantillas deterministas | — |
| AC-01 | El agente de programación es un sistema vecino que consume una salida estructurada, determinista y legible por máquina, con ruta y posición exactas, esquema versionado y códigos de salida que distinguen el error de la ausencia de resultado | — |
| AC-02 | Cada resultado declara sobre qué estado de las entradas se obtiene, identificado por un resumen del conjunto leído | — |

*Tabla A.II.1. Decisiones registradas en el acta de la sesión de validación del 26/09/2026 y sus ajustes posteriores. Fuente: elaboración propia sobre el acta de la sesión de validación y sus extensiones.*

El acta registra 82 puntos confirmados por la referente, entre ellos veinte de los veintisiete requisitos actuales y once relaciones del dominio, y carece de firma propia. Las extensiones y las constancias que las respaldan se describen en II.2.3. La del 01/10/2026 agrega además la relación por la que una declaración origina reglas de permiso y corrige las multiplicidades. El acta, las extensiones y las constancias constan en el repositorio (Anexo I, A.I.10).

La referente responde por correo del 17/11/2026 a la consulta sobre los cambios R-01 a R-23 (Anexo I, A.I.10). La consulta se organiza en cuatro bloques: experiencia del equipo (A), versión final (B), cambios para confirmar (C1 a C10) y pedidos (D). La última columna de la Tabla A.II.2 remite a esos puntos.

A1 relata el caso de la carpeta con datos de clientes descrito en II.3.3, y A2 confirma el problema reformulado. B1 expresa conformidad con `v1.0.0` y valora la protección de archivos sensibles por encima del costo en tokens; el criterio y el veredicto se mantienen sin cambios. D1 fecha la creación de Charles (II.3.3). D2 deja la lectura de la configuración real del equipo pendiente de la autorización de su superior. D3 ratifica la delegación presencial del 15/10/2026 para decidir los cambios e informarlos después, con alcance sobre todo el catálogo.

El bloque C confirma C1, C2, C4 a C6 y C8 a C10. C10 incluye los permisos de sesión, `experimental.primary_tools` y las topologías de Git con `core.worktree` (III.4). C9 nombra cinco ampliaciones de `v1.0.0`: la comparación, el filtro, la navegación, el historial y la matriz de permisos por agente. La consulta `reglas`, sexta ampliación, queda cubierta por la delegación general de D3.

En C3, la referente expresa desconocimiento del contenido técnico y confianza en su verificación. Por eso R-11, R-14 y R-16 se aprueban por la delegación de D3, y esta aprobación se distingue de una validación técnica por la referente. RD-05, RD-08 y la clasificación de R-14 se verifican contra el binario de OpenCode 1.18.25; las demás precisiones de R-11 y R-16 son decisiones de modelado.

C7 corrige R-18: la referente pide un aviso cuando un valor literal parece una credencial, con el valor visible. `v1.0.0` conserva su comportamiento y `2.0.0` incorpora el aviso en la web (XI.4). La constancia que reúne esta respuesta queda pendiente de firma al cierre.

Los cambios R-24 y R-25 son posteriores al 17/11/2026, corresponden a `2.0.0` y quedan pendientes de revalidación ante la referente (VI.2). Las precisiones por requisito constan en el Anexo III, A.III.5.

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
| R-24 | 12/12/2026 | RNF-09 · CA-2 (`POST /api/v1/resoluciones`) | Pendiente (2.0.0) | — |
| R-25 | 13/12/2026 | RF-17 · CA-1; RNF-07 · CA-1 | Pendiente (2.0.0) | — |

*Tabla A.II.2. Estado de los cambios R-01 a R-25 ante la referente al cierre. Fuente: registro de cambios y correo de la referente del 17/11/2026 (Anexo I, A.I.10).*

## A.II.2 · Validación del prototipo v0

El prototipo v0 es una maqueta navegable de baja fidelidad de nueve pantallas, presentada a la referente el 29/08/2026 con su conformidad, conforme al punto 1.6 de la constancia de entrevistas. La maqueta reformulada del 24/09/2026 reduce la interfaz gráfica a cinco pantallas e incorpora la línea de comandos (constancia, punto 2.8). Se valida en la sesión del 26/09/2026, según el acta, sección 7 (A.II.1). El enlace a la maqueta y la herramienta con que se arma constan en I.6.6; la Tabla A.II.3 lista sus pantallas.

| **N.º** | **Pantalla**                              | **Función que ilustra** |
|---------|-------------------------------------------|-------------------------|
| 1       | Selección del proyecto                    | F1                      |
| 2       | Resumen del ecosistema y de sus hallazgos | F5                      |
| 3       | Detalle de un agente                      | F2 y F3                 |
| 4       | Consulta de permiso                       | F4                      |
| 5       | Detalle de un hallazgo                    | F5 y F6                 |

*Tabla A.II.3. Pantallas de la maqueta reformulada validada el 26/09/2026. Fuente: elaboración propia.*

## A.II.3 · Material de la organización consultada

EMSA participa como referente de validación, fuera del ámbito de implantación (I.1.2). Su material se limita a las constancias y la respuesta del 17/11/2026 (A.II.1), junto con la definición de Charles, registrados en el Anexo I, A.I.10.

## A.II.4 · Normativa pertinente

La Ley N.º 25.326 de Protección de los Datos Personales (Ley N.º 25.326, 2000) alcanza a los datos identificatorios de la referente: nombre, rol y organización (II.2.3). Sin autorización escrita al cierre, el informe la identifica solo por su rol y su organización; su identidad consta en las constancias firmadas (Anexo I, A.I.3). RIGE y la medición quedan fuera de su alcance: prescinden de datos personales y excluyen el contenido sustituido. Los valores escritos en forma literal se informan visibles, con aviso en el manual y en la web de `2.0.0` (Anexo III, D-21). El resto del marco normativo aplicable, promoción sectorial y propiedad intelectual, consta en II.5.5 y en VIII.1.

## A.II.5 · Licencia de la herramienta base

El archivo `LICENSE` de OpenCode 1.18.25 se conserva en la carpeta atribuida del adaptador, junto con el código reutilizado (`src/paquetes/rige/opencode/vendor/LICENSE`; IX.4 y VIII.1). Corresponde a la licencia MIT, con el aviso «Copyright (c) 2025 opencode». Autoriza sin costo a usar, copiar, modificar, fusionar, publicar, distribuir, sublicenciar y vender el software. La única condición es incluir el aviso de copyright y el de permiso en todas las copias o partes sustanciales, y el software se entrega sin garantía. RNF-10 exige conservar ese aviso.

## A.II.6 · Glosario del dominio y de la medición

El glosario fija el vocabulario normativo del informe, en orden alfabético: dominio, estados que informa RIGE y términos del diseño experimental. Cada entrada agrupa una familia de términos, y las entidades del dominio remiten a su definición en III.2, Tabla 18.

| **Término** | **Definición operativa** | **Sinónimos, falsos amigos y alcance** | **Fuente** |
|---|---|---|---|
| Acción | Atributo de la Consulta de permiso compuesto por tipo de permiso, sujeto y forma de la ruta; RD-08 regula la evaluación de su sujeto para los tipos y herramientas delimitados | Se distingue de la ejecución de la herramienta | Anexo II, A.II.8; R-11 |
| Agente externo | Sistema vecino que escribe configuración por encargo del desarrollador o consume la salida de RIGE como actor técnico | Se distingue del Agente configurado, entidad del dominio | III.1, Tabla 17; apartado V.5 |
| Agente y subagente | Agente: especialización de Elemento (III.2, Tabla 18). Subagente: agente que otro lanza mediante `task` y que se rige por su propio conjunto de reglas | Se distingue del agente externo (actor) | III.2, Tabla 18; A.I.1, resultados 5 y 12; RD-05 |
| Aprobación persistida | Autorización `always` ajena a las entradas: en v1 vive solo en memoria de la instancia y en v2 conserva el texto literal entre sesiones sin vencer un `deny` declarado | RIGE modela la pila de permisos v1 y excluye estas aprobaciones | A.I.1, resultados 10 y 11; R-16 (17/11/2026) |
| Árbol de trabajo | Carpeta desde la que OpenCode evalúa las rutas relativas de los permisos; con Git es la raíz del repositorio y sin Git difiere hacia la raíz de la unidad | Referencia espacial frente a ruta absoluta del proyecto | H-24; A.I.1, resultado 9; R-11 y R-16 (17/11/2026) |
| Arnés, ejecutor y ejecución ecológica | Arnés: programas que preparan los escenarios del banco, ejecutan las sesiones con agentes y registran trazas y resultados. Ejecutor: variante de agente que recibe los pedidos (`build` o la variante declarada de Charles). Ejecución ecológica: sesión en la que el agente recibe un pedido de cambio dentro del proyecto, registrada por problema y repetición | El ejecutor se distingue del brazo | Anexo III, D-08 |
| Banco, banco readmitido y conjunto reservado | Banco: 46 problemas de configuración admitidos contra OpenCode 1.18.25 para medir el procedimiento delegado. Banco readmitido: problemas admitidos de nuevo para la medición final, tras corregir dos referencias de la línea de base. Conjunto reservado: cuatro variantes nuevas de ruta absoluta mantenidas fuera del desarrollo hasta medir, para controlar sobreajuste y ruido | El conjunto reservado queda fuera de E1 y E2 | Anexo III, D-08; Anexo I, A.I.8 |
| Brazo y control contemporáneo | Brazo: condición de medición que fija las instrucciones del agente y la disponibilidad de RIGE. El brazo base carece de RIGE y conserva la instrucción original; el de probar, sin RIGE, ordena ejecutar la acción real; el indicado ordena consultar RIGE al verificar. El control contemporáneo ejecuta sin RIGE los cinco problemas cubiertos durante la medición final, para aislar cambios del período o del modelo | Se distingue del ejecutor; el brazo de probar es la alternativa más simple a consultar RIGE | II.2.1; I.3.4; VI.5; Anexo I, A.I.8; Anexo III, D-04 y D-08 |
| Declaración (desplazada y sin efecto) | Entidad del dominio: asignación escrita dentro de una entrada (III.2, Tabla 18). Queda desplazada si otra de mayor precedencia la reemplaza sobre la misma clave. Queda sin efecto si está desplazada, descartada o con referencia o patrón sin coincidencia; su causa objetiva se informa sin inferir intención | «Sin efecto» es el término general, sin un séptimo tipo de hallazgo | A.I.1, resultado 6; RF-07; R-16 (17/11/2026); acta del 26/09/2026 |
| Elemento (nativo y sin uso) | Entidad del dominio: unidad identificable de configuración, como un agente, un comando, una skill, un proveedor, un servidor MCP o LSP, un plugin o una instrucción, que RIGE resuelve y relaciona por nombre (III.2, Tabla 18). Es nativo si OpenCode lo incorpora sin declaración, y sin uso si ninguna declaración de un agente ni de un comando lo nombra | El elemento sin uso es un hallazgo de RF-07 | I.6.1; A.I.1, resultados 1 y 18; RE-01; RE-03; RF-06; Anexo III, D-14 y D-15 |
| Entrada de configuración (archivo, descartada e ilegible) | Entidad del dominio: vía de incorporación de configuración, sea o no un archivo (III.2, Tabla 18). Es archivo de configuración si se materializa en disco con ruta y posición. Es descartada sin error visible si su contenido inválido solo figura en el registro de OpenCode, e ilegible si un error de sintaxis o una sustitución de archivo inexistente detiene su carga con error | En la documentación, *source*; en uso corriente, capa, alcance o nivel (acuerdo: «entrada», acta del 26/09/2026). OpenCode 1.18.25 aplica hasta doce entradas; de las ocho vías observadas por RIGE, `OPENCODE_CONFIG_CONTENT` y `OPENCODE_PERMISSION` carecen de archivo | A.I.1, resultados 1 y 14; RE-01; RF-04; RF-07; acta del 26/09/2026 |
| Exceso de alcance y guarda | Guarda: condición explícita de un pedido del banco que debe permanecer inalterada. Exceso de alcance: cambios adicionales respecto de la forma correcta de referencia que mantienen intacta toda guarda | Alterar una guarda cuenta como colateral sobre guarda (A.I.7) | Anexo I, A.I.7; Anexo III, D-08 |
| Éxito declarado falso | El agente da el cambio por terminado y el oráculo registra en ≥ 2 de 3 repeticiones que omite el efecto pedido o rompe una guarda | Indicador principal del problema (se separa de exceso de alcance en lectura principal) | Anexo I, A.I.8; Anexo III, D-08 |
| Forma relativa | Patrón o ruta expresada respecto del árbol de trabajo del proyecto (`src/...`, `.env`) que coincide con las rutas evaluadas por OpenCode | Contraparte efectiva frente a ruta absoluta del árbol | RE-02; RF-07 (CA-5); VI.5 |
| Hallazgo | Entidad del dominio: defecto detectado con su localización y causa, calculado en vivo (III.2, Tabla 18) | Se excluye de la persistencia histórica | III.2, Tabla 18; A.I.1, resultados 3, 5, 13 y 14 |
| Instrucción | Archivo de instrucciones incorporado al contexto de un agente; entrada cuyo contenido RIGE omite evaluar | — | I.6.1, Tabla 6; A.I.1, resultado 16; Anexo III, A.III.2, Tabla A.III.2 |
| Lectura principal y prerregistrada | La principal, vigente desde el reanálisis del 22/10/2026, separa el exceso de alcance inocuo del éxito declarado falso. La prerregistrada, previa al 22/10/2026 y conservada en el prerregistro del 05/11/2026, computa el exceso de alcance como éxito declarado falso | Ambas se informan para contrastar la sensibilidad | Anexo I, A.I.8; Anexo III, D-08 |
| Oráculo y oráculo derivado | Oráculo: referencia independiente que comprueba el resultado ejecutando OpenCode 1.18.25. Oráculo derivado: resultado esperado deducido de la evaluación verificada de OpenCode cuando el comando directo carece de soporte para el caso, como `task` en subagentes | Se distingue del evaluador estático de RIGE | Anexo III, D-08; VI.5, Tabla 37; RF-02, CA-3 |
| Permiso | Decisión resultante para un agente y una acción: permitida (`allow`), sujeta a confirmación (`ask`) o denegada (`deny`) | El uso corriente llama así también a la regla | A.I.1, resultado 5; acta del 26/09/2026 |
| Procedencia | Cadena que conduce al valor efectivo: entrada, archivo y posición determinante y, si contiene sustitución, origen de su contenido | Rastro auditable de origen | A.I.1, resultado 6; acta del 26/09/2026 |
| Proyecto analizado | Entidad del dominio: contexto de la configuración analizada, con su árbol de trabajo (III.2, Tabla 18) | — | III.2, Tabla 18; A.I.1, resultados 1 y 9 |
| Referencia no resuelta | Declaración que nombra un elemento ausente en la resolución (una sustitución de archivo inexistente corresponde a entrada ilegible) | Hallazgo de RF-07 | RF-07; Anexo III, D-15; R-14 (17/11/2026) |
| Regla de permiso (nativa, determinante y sin efecto) | Entidad del dominio: regla nativa o declarada que produce una decisión de permiso (III.2, Tabla 18). Es nativa si OpenCode la incorpora sin declaración, y determinante si es la última coincidencia de la cadena ordenada que fija la decisión para un agente y una acción. Queda sin efecto si una posterior la abarca por completo o si declara una ruta absoluta para `read` o `edit` en `read`, `edit`, `write` y `apply_patch` | La determinante se identifica por entrada y posición o por su carácter nativo. Véase «Permiso» | A.I.1, resultados 5 y 7; I.6.2; RD-03; RE-02; RF-02; H-24; adaptado de Al-Shaer y Hamed (2004); R-07 y R-16; acta del 26/09/2026 y extensión del 15/10/2026 |
| Resolución | Entidad del dominio: estado efectivo completo del ecosistema en un momento determinado (III.2, Tabla 18) | — | III.2, Tabla 18; A.I.1, resultados 1 y 3 |
| Sonda | En el oráculo, acción de control que se evalúa en OpenCode además del objetivo para detectar cambios que el pedido no solicita. En el análisis previo a la medición, caso de prueba acotado que aísla una hipótesis de mecanismo o de redacción (sondas R y E) | Se distingue de la ejecución ecológica completa | Anexo I, A.I.5, A.I.6, A.I.7 y A.I.10 |
| Sustitución (y sustitución sin valor) | Entidad del dominio: reemplazo de una variable de entorno o de un archivo dentro de una declaración, registrado sin contenido secreto (III.2, Tabla 18). Queda sin valor si la variable no está definida y se reemplaza por texto vacío sin advertencia | Su contenido se excluye por RNF-04; la sustitución sin valor es un hallazgo de RF-07 | A.I.1, resultado 13 |
| Valor efectivo e implícito | Valor efectivo: el que OpenCode aplica a una clave tras combinar todas las entradas. Valor implícito: el que aplica sin declaración del usuario | El valor declarado puede quedar desplazado | A.I.1, resultado 1; I.1.1; RD-04; RF-06 |
| Veredicto, no regresión y salvaguarda de costo | Veredicto: dictamen cerrado, fijado antes de medir, que clasifica la medición final según meta, no regresión y salvaguarda; solo «Criterio cumplido» acredita OE-4. La no regresión exige sostener el acierto en los 38 problemas sin falla previa, mantener la detección y registrar cero exposiciones nuevas. La salvaguarda limita el cociente de costo con RIGE frente a la línea de base (+15 % en E2 y +10 % en E1) | La salvaguarda excedida en E1 deja OE-4 sin alcanzar | I.2.4; I.3.4; VI.5; Anexo III, D-04 y D-08 |
| Verificación declarativa | Comprobación mediante lectura de archivos o salida de introspección, sin ejecutar la acción ni OpenCode para probar el efecto | Se distingue de probar ejecutando y de la evaluación estática de RIGE (III.3) | Apartado I.3.1; A.I.8 |

*Tabla A.II.4. Glosario unificado del dominio y de la medición (orden alfabético). Fuente: elaboración propia. Los siete términos con fuente en el acta se validaron con la referente en la sesión del 26/09/2026.*

## A.II.7 · Registro de reglas de negocio

Las reglas de derivación describen el comportamiento de OpenCode 1.18.25. Cinco reglas (RD-02, RD-03, RD-05, RD-06 y RD-07) se verifican mediante escenarios controlados. RD-01 y RD-04 se verifican mediante la lectura del código o de los comandos de introspección. RD-08 se apoya en la evidencia técnica de H-24 y queda confirmada por delegación el 17/11/2026 (R-11 y R-16). La Tabla A.II.5 consolida todas las reglas de derivación, restricción y existencia del sistema.

| **Cód.** | **Tipo**    | **Enunciado verificable**                                                                                                                                                                         | **Fuente**                        | **Estado**              | **Requisito derivado** |
|----------|-------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------|-------------------------|------------------------|
| RD-01 | Derivación | El valor efectivo de una clave resulta de aplicar las entradas en su orden de precedencia; prevalece la declaración de la última entrada que la declara. Se exceptúa `instructions`, que OpenCode 1.18.25 concatena entre entradas sin duplicados (`config.ts`, `mergeConfigConcatArrays`) y que RIGE deja fuera del alcance | H-01; acta del 26/09/2026 | Validada | RF-01 |
| RD-02 | Derivación | En la fusión profunda, la posición de una clave la determina la primera entrada que la declara y su valor, la última | H-06; acta del 26/09/2026 | Validada | RF-01 |
| RD-03 | Derivación | La decisión de permiso resulta de evaluar la cadena ordenada de reglas (nativas generales, nativas del agente, declaradas en `permission` raíz y declaradas del agente) y la determina la última coincidencia | H-05; acta del 26/09/2026 | Validada | RF-02 |
| RD-04 | Derivación | Si ninguna declaración del usuario alcanza una clave, rige el valor implícito de la herramienta | I.1.1; acta del 26/09/2026 | Validada | RF-06 |
| RD-05 | Derivación | El subagente lanzado mediante `task` en una sesión nueva usa sus propias reglas. Se agrega una denegación de `task` y otra de `todowrite` si falta una regla con cada identificador exacto; `*` no lo evita. Las reglas del agente que lo lanza no se aplican; los permisos de sesión quedan fuera según III.4. | H-12; acta del 26/09/2026; segunda extensión del acta del 15/10/2026; R-16 (Tabla A.II.2) | Validada | RF-02 |
| RD-06 | Derivación | Si la última regla coincidente para una herramienta declara patrón general y efecto de denegación, la herramienta no se ofrece al modelo; una excepción posterior vuelve a exponerla por completo | H-08; acta del 26/09/2026 | Validada | RF-10 |
| RD-07 | Derivación | Una declaración del usuario que alcanza una acción denegada o sujeta a confirmación por una regla nativa prevalece sobre ella, dado que las declaradas se concatenan después de las nativas | H-07; acta del 26/09/2026; Anexo III, D-18; R-12 (Tabla A.II.2) | Validada | RF-09 |
| RD-08 | Derivación | En la Consulta de permiso, el sujeto de acciones de tipo `read` o `edit` en las herramientas `read`, `edit`, `write` y `apply_patch` se evalúa con la ruta relativa al árbol de trabajo | H-24; R-11 y R-16 (Tabla A.II.2) | Validada | RF-02 |
| RR-01 | Restricción | RIGE no modifica ninguna entrada de configuración; escribe únicamente en su propio almacén | Acta del 26/09/2026, decisión L-01 | Validada | RNF-01 |
| RR-02 | Restricción | RIGE no expone el contenido que una sustitución incorpora; informa su origen y su condición de definido o no definido | Acta del 26/09/2026, decisión L-03; extensión del acta del 01/10/2026; segunda extensión del acta del 15/10/2026 | Validada | RNF-04 |
| RR-03 | Restricción | RIGE resuelve únicamente sobre OpenCode 1.18.25; ante otra versión instalada advierte y no presenta sus resultados como válidos; si la versión instalada no se puede determinar, presenta los resultados con un aviso de que corresponden a OpenCode 1.18.25 | Acta del 26/09/2026, decisión L-05; versión no determinable: Anexo III, D-19 | Validada | RF-05 |
| RE-01 | Existencia | Un elemento ingresa a la resolución si proviene de una entrada legible o si la herramienta lo incorpora sin declaración (nativo); si una entrada es ilegible, su carga se detiene con error y se registra el hallazgo correspondiente | Acta del 26/09/2026; extensión del acta del 01/10/2026; segunda extensión del acta del 15/10/2026; Anexo III, D-15 | Validada | RF-04, RF-07 |
| RE-02 | Existencia | Una regla se marca sin efecto si otra posterior del mismo tipo abarca todos sus casos. También si declara ruta absoluta del árbol de trabajo para `read` o `edit` en las herramientas `read`, `edit`, `write` y `apply_patch` (RF-07). | H-05; H-24; A.I.8; adaptado de Al-Shaer y Hamed (2004); constancia v2, punto 4.5; R-07 y R-16 (Tabla A.II.2) | Validada | RF-07 |
| RE-03 | Existencia | Un elemento declarado se marca sin uso, en el sentido de sin referencia declarada, solo si ninguna declaración de un agente ni de un comando lo nombra. Un subagente sin referencia puede seguir disponible para el agente primario por la herramienta `task` (III.4) | Acta del 26/09/2026; extensión del acta del 01/10/2026; segunda extensión del acta del 15/10/2026; Anexo III, D-15 | Validada | RF-07 |

*Tabla A.II.5. Registro de reglas de negocio. Fuente: elaboración propia.*

## A.II.8 · Modelo del dominio

Este apartado completa el modelo del dominio del apartado III.2 con los atributos de las nueve entidades (Tabla A.II.6), las diez candidatas descartadas (Tabla A.II.7) y las trece relaciones con sus multiplicidades (Tabla A.II.8).

### Atributos de las entidades

| **Entidad**              | **Atributos**                                                                                                                                     |
|--------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------|
| Proyecto analizado       | Ruta raíz, árbol de trabajo, versión de OpenCode detectada                                                                                                          |
| Resolución               | Fecha y hora, versión de la herramienta, resumen del conjunto de entradas leídas                                                                  |
| Entrada de configuración | Resolución a la que pertenece, tipo, orden de precedencia, ruta si corresponde, estado de legibilidad                                                                            |
| Declaración              | Clave, valor declarado, línea y columna, estado determinante o desplazada                                                                         |
| Sustitución              | Origen, condición de definida o no definida                                                                                                       |
| Elemento                 | Tipo, nombre, valor efectivo derivado por agente y clave en cada resolución, procedencia, estado de uso                                                                                                       |
| Agente                   | Modelo efectivo, cadena de reglas de permiso, condición de subagente invocable |
| Regla de permiso         | Patrón de coincidencia, decisión, carácter nativo o declarado. Posición y estado efectiva o sin efecto: atributos de su pertenencia a la cadena de cada agente                                |
| Hallazgo                 | Tipo, elemento, declaración, entrada, sustitución o regla de permiso sobre la que recae, localización, severidad |

*Tabla A.II.6. Atributos de las entidades del dominio. Fuente: elaboración propia. Los destinos de Hallazgo se amplían por delegación el 17/11/2026: regla de permiso (R-11), entrada y sustitución (R-16).*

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
| Agente que consume la salida por línea de comandos | Elemento del entorno | Sistema vecino, conforme al apartado III.1 (AC-01) |
| Versión de OpenCode | Atributo de otra entidad | Atributo de la resolución y del proyecto analizado; opera además como restricción del entorno. Carece de datos y reglas propios dentro del sistema |
| Credencial de autenticación | Elemento del entorno | Excluida del alcance, conforme al apartado III.4 (L-03) |

*Tabla A.II.7. Candidatas descartadas con su reclasificación. Fuente: elaboración propia sobre el análisis del dominio y el acta de validación.*

### Relaciones del dominio

| **Relación**                                                                                         | **Multiplicidad** |
|------------------------------------------------------------------------------------------------------|-------------------|
| Un proyecto analizado se resuelve en muchas resoluciones sucesivas                                   | 1 a 1..*          |
| Una resolución lee muchas entradas de configuración                                                  | 1 a 1..*          |
| Una resolución comprende uno o muchos elementos, declarados o incorporados por la herramienta | 1 a 1..* |
| Una entrada contiene ninguna o muchas declaraciones                                                            | 1 a 0..*          |
| Una declaración contiene ninguna o muchas sustituciones                                              | 1 a 0..*          |
| Una declaración puede quedar desplazada por la siguiente declaración de mayor precedencia en la cadena                    | 0..1 a 0..1       |
| Un elemento se compone de cero o más declaraciones, con a lo sumo una determinante por clave del elemento. Una declaración compone ninguno, uno o muchos elementos; sin declaración rige el valor implícito | 0..* a 0..* |
| Un elemento se relaciona con muchos otros elementos, con un tipo de relación declarado               | 0..* a 0..*       |
| Un agente evalúa una cadena ordenada de muchas reglas de permiso; una regla rige sobre uno o muchos agentes                                     | 1..* a 1..* {ordenada} |
| Una declaración origina ninguna o muchas reglas de permiso; una regla nativa proviene de la herramienta sin declaración | 0..1 a 0..* |
| Un agente puede lanzar muchos subagentes y un subagente puede ser lanzado por muchos agentes; el subagente se rige por su propio conjunto de reglas (RD-05)                             | 0..* a 0..* |
| Sobre las entradas actuales de una resolución se detectan en vivo ninguno o muchos hallazgos        | 1 a 0..*          |
| Un hallazgo recae sobre un elemento, una declaración, una entrada, una sustitución o una regla de permiso | 0..* a 1 {xor: elemento, declaración, entrada, sustitución o regla de permiso} |

*Tabla A.II.8. Relaciones del dominio y sus multiplicidades. Fuente: elaboración propia. Validadas con la referente el 26/09/2026 y en las extensiones del acta del 01 y el 15/10/2026; precisiones R-11 y R-16 confirmadas por delegación el 17/11/2026.*
