# Glosario del dominio

> Hoja del Libro de trabajo · Instrumento 30. Migrado de Cap. III, Anexo II, A.II.6. Fuente para `/exportar libro`.

El glosario fija el vocabulario normativo del informe (dominio, estados que informa RIGE y términos del diseño experimental) y, más adelante, el del modelo de datos del sistema. Los términos se ordenan alfabéticamente.

| **Término** | **Definición operativa** | **Falsos amigos y sinónimos** | **Fuente** | **En disputa** |
|---|---|---|---|---|
| Acción | Atributo de la Consulta de permiso compuesto por tipo de permiso, sujeto y forma de la ruta; RD-08 regula la evaluación de su sujeto para los tipos y herramientas delimitados | Se distingue de la ejecución de la herramienta | Anexo II, A.II.8; R-11 | No |
| Agente | Especialización de Elemento sobre la cual se manifiesta el efecto de toda la configuración | — | III.2, Tabla 18; A.I.1, resultados 5 y 12 | No |
| Agente externo | Sistema vecino que escribe configuración por encargo del desarrollador o consume la salida de RIGE como actor técnico | Se distingue del Agente configurado, entidad del dominio | III.1, Tabla 17; apartado V.5 | No |
| Aprobación persistida | Autorización `always` ajena a las entradas: en v1 vive solo en memoria de la instancia y en v2 conserva el texto literal entre sesiones sin vencer un `deny` declarado | RIGE modela la pila de permisos v1 y excluye estas aprobaciones | A.I.1, resultados 10 y 11; precisión confirmada por delegación el 17/11/2026 (R-16) | No |
| Árbol de trabajo | Carpeta desde la que OpenCode evalúa las rutas relativas de los permisos; con Git es la raíz del repositorio y sin Git difiere hacia la raíz de la unidad | — | H-24; A.I.1, resultado 9; R-11 y R-16 (17/11/2026) | No |
| Archivo de configuración | Entrada que se materializa en un archivo del disco, con ruta y posición | OpenCode 1.18.25 aplica hasta doce entradas; de las ocho observadas por RIGE, `OPENCODE_CONFIG_CONTENT` y `OPENCODE_PERMISSION` carecen de archivo | A.I.1, resultado 1; acta del 26/09/2026; RF-04 | No |
| Arnés | Conjunto de programas que prepara los escenarios, ejecuta las sesiones y registra sus resultados | Instrumento de medición | Anexo III, D-08 | No |
| Banco | Conjunto definido de problemas que se utiliza para medir el procedimiento delegado | Banco de problemas | Anexo III, D-08 | No |
| Banco readmitido | Subconjunto de problemas del banco admitidos de nuevo y ejecutados en la medición final tras corregir dos referencias de la línea de base | Se diferencia de la línea de base del 20 y el 21/10/2026 | Anexo III, D-08; Anexo I, A.I.8 | No |
| Brazo | Condición de medición que fija las instrucciones y la disponibilidad de RIGE | Se distingue del ejecutor | Anexo III, D-08 | No |
| Brazo base | Condición de medición sin RIGE y con la instrucción original del banco (línea de base o control contemporáneo) | Se distingue de probar y de RIGE indicado | I.3.2; II.2.1; Anexo III, D-08 | No |
| Brazo de probar | Condición comparativa sin RIGE en la que el agente recibe la instrucción expresa de ejecutar la acción para verificar el permiso configurado | Alternativa más simple | Apartado I.3.4; VI.5; Anexo III, D-08 | No |
| Brazo indicado | Condición experimental en la que se indica explícitamente al agente consultar RIGE durante la verificación de la configuración | Se distingue de la disponibilidad sin indicación | Apartado I.3.4; VI.5; Anexo III, D-04 y D-08 | No |
| Conjunto reservado | Cuatro variantes nuevas de ruta absoluta mantenidas fuera del desarrollo hasta medir, destinadas a controlar sobreajuste y ruido en no regresión | — | Anexo III, D-08; Anexo I, A.I.8 | No |
| Control contemporáneo | Ejecución simultánea de los cinco problemas cubiertos sin RIGE y con la instrucción original durante la medición final, para aislar efectos del período | — | Apartado I.3.4; Anexo III, D-08 | No |
| Declaración | Representación de una asignación escrita dentro de una entrada, registrada en una resolución | — | A.I.1, resultado 6; acta del 26/09/2026 | No |
| Declaración desplazada | Declaración reemplazada por otra de mayor precedencia sobre la misma clave | — | A.I.1, resultado 6 | No |
| Declaración sin efecto | Declaración desplazada, descartada o con una referencia o patrón que carece de coincidencia en la resolución; su causa objetiva se precisa sin inferir intención | Término general, sin un séptimo tipo de hallazgo | A.I.1, resultado 6; RF-07; confirmada por delegación el 17/11/2026 (R-16) | No |
| Ejecución ecológica | Sesión en la que el agente recibe un pedido de cambio dentro del proyecto y dispone de sus archivos | Se registra por problema y repetición | Anexo III, D-08 | No |
| Ejecutor | Variante de agente que recibe los pedidos del banco | `build` o la variante declarada de Charles en esta medición | Anexo III, D-08 | No |
| Elemento | Unidad identificable de configuración (agente, comando, skill, proveedor, servidor MCP o LSP, plugin o instrucción) que RIGE resuelve y relaciona | — | III.2, Tabla 18; A.I.1, resultado 1; apartado I.6.1, Tabla 6; Anexo III, D-14 | No |
| Elemento nativo | Elemento que la herramienta incorpora sin declaración del usuario | — | apartado I.6.1; A.I.1, resultado 18; RE-01; RF-06 | No |
| Elemento sin uso | Elemento declarado al que ninguna declaración de un agente ni de un comando nombra | — | RE-03; Anexo III, D-15 | No |
| Entrada de configuración | Representación de una vía de incorporación de configuración, registrada por resolución, sea o no un archivo | La documentación emplea *source*; el uso corriente alterna capa, alcance y nivel | A.I.1, resultado 1; acta del 26/09/2026 | Cerrada: se adopta «entrada» en la sesión del 26/09/2026 |
| Entrada descartada sin error visible | Entrada que la herramienta desestima por contener un contenido inválido, cuyo descarte solo consta en el archivo de registro | Se distingue de la entrada ilegible, que sí produce error | A.I.1, resultado 14 | No |
| Entrada ilegible | Entrada que no puede interpretarse, por errores de sintaxis o por referenciar una sustitución de archivo inexistente, lo que detiene su carga con error | Se distingue de la entrada descartada sin error visible | RE-01; RF-07; acta del 26/09/2026 | No |
| Exceso de alcance | Cambios adicionales respecto de la forma correcta, sin alterar una guarda declarada en el pedido | La definición de colateral consta en A.I.7 | Anexo III, D-08; A.I.7 | No |
| Éxito declarado falso | El agente declara terminado el cambio y el oráculo registra que no alcanza el efecto pedido en al menos dos de tres repeticiones | Se distingue del exceso de alcance de la batería | apartado I.3.2; Anexo III, D-08 | No |
| Forma relativa | Patrón o ruta expresada respecto del árbol de trabajo del proyecto (`src/...`, `.env`) que coincide con las rutas evaluadas por OpenCode | Contraparte efectiva frente a ruta absoluta del árbol | RE-02; RF-07 (CA-5); VI.5 | No |
| Guarda | Condición explícita de un pedido del banco que debe mantenerse inalterada al resolver el cambio | Su alteración cuenta como colateral sobre guarda | Anexo I, A.I.7; I.3.2 | No |
| Hallazgo | Defecto detectado en el ecosistema, con su localización | — | III.2, Tabla 18; A.I.1, resultados 3, 5, 13 y 14 | No |
| Instrucción | Archivo de instrucciones que se incorpora al contexto de un agente; entrada de configuración cuyo contenido RIGE no evalúa | — | apartado I.6.1, Tabla 6; A.I.1, resultado 16; Anexo III, A.III.2, Tabla A.III.2 | No |
| Lectura prerregistrada | Aplicación del criterio fijado antes de medir, que cuenta el exceso de alcance como éxito declarado falso | Conserva la interpretación anterior al 22/10/2026 | apartado I.3.2; Anexo III, D-08 | No |
| Lectura principal | Aplicación del criterio vigente, que separa el exceso de alcance del éxito declarado falso | Decisión posterior al dato del 22/10/2026 | apartado I.3.2; Anexo III, D-08 | No |
| No regresión | Condición que exige conservar la resolución en los 38 problemas sin error previo, mantener la detección de defectos y registrar cero exposiciones nuevas | — | Apartado I.3.4; VI.5; Anexo III, D-04 y D-08 | No |
| Oráculo | Referencia que comprueba el resultado mediante ejecución de OpenCode 1.18.25 | Se distingue del evaluador estático de RIGE | Anexo III, D-08 | No |
| Oráculo derivado | Resultado esperado deducido de la evaluación verificada de OpenCode 1.18.25 cuando el comando directo carece de soporte para invocar ese caso | Se distingue de la ejecución directa del binario | VI.5, Tabla 37; RF-02, CA-3 | No |
| Permiso | Decisión resultante para un agente y una acción: permitida, sujeta a confirmación o denegada | El uso corriente lo emplea también para la regla que produce la decisión | A.I.1, resultado 5; acta del 26/09/2026 | No |
| Procedencia | Cadena que conduce al valor efectivo: entrada, archivo y posición de la declaración determinante y origen de su sustitución | — | A.I.1, resultado 6; acta del 26/09/2026 | No |
| Proyecto analizado | Contexto de la configuración analizada, con el árbol de trabajo empleado para relativizar las acciones | — | III.2, Tabla 18; A.I.1, resultados 1 y 9 | No |
| Referencia no resuelta | Declaración que nombra un elemento ausente en la resolución (una sustitución de archivo inexistente corresponde a entrada ilegible) | — | RF-07; Anexo III, D-15; R-14 (17/11/2026) | No |
| Regla de permiso | Representación registrada en una resolución de una regla nativa o declarada que produce una decisión de permiso | Véase «Permiso» | A.I.1, resultado 5; acta del 26/09/2026; extensión del 15/10/2026 | No |
| Regla determinante | Última regla coincidente en la cadena ordenada de permisos de OpenCode que fija la decisión efectiva para un agente y acción | Identificada por entrada y posición o carácter nativo | RD-03; RF-02; I.6.2 | No |
| Regla nativa | Regla de permiso que la herramienta incorpora sin declaración del usuario | — | A.I.1, resultado 7 | No |
| Regla sin efecto | Regla que queda sin determinar una decisión por sombreado posterior o patrón con ruta absoluta para tipos `read` o `edit` en `read`, `edit`, `write` y `apply_patch` | Primer caso: sombreado; segundo: ruta absoluta inerte (RE-02; H-24) | Adaptado de Al-Shaer y Hamed (2004); RE-02; H-24; R-07 y R-16 | No |
| Resolución | Estado efectivo del ecosistema obtenido en un momento determinado | — | III.2, Tabla 18; A.I.1, resultados 1 y 3 | No |
| Salvaguarda de costo | Límite máximo admitido al cociente de costo por problema y por pedido resuelto con RIGE respecto de la línea de base (+15 % en E2 y +10 % en E1) | — | Apartado I.3.4; Anexo III, D-08 | No |
| Sonda | En el oráculo, acción de control que se evalúa en OpenCode además del objetivo para detectar cambios que el pedido no solicita. En el análisis previo a la medición, caso de prueba acotado que aísla una hipótesis de mecanismo o de redacción (sondas R y E) | Se distingue de ejecución ecológica completa | Anexo I, A.I.5, A.I.6, A.I.7 y A.I.10 | No |
| Subagente | Agente que otro agente lanza mediante `task` y que se rige por su propio conjunto de reglas | — | RD-05; A.I.1, resultado 12 | No |
| Sustitución | Representación del reemplazo de una variable de entorno o de un archivo dentro de una declaración, registrada en una resolución | — | III.2, Tabla 18; A.I.1, resultado 13 | No |
| Sustitución sin valor | Sustitución de una variable de entorno no definida, reemplazada por texto vacío sin advertencia | — | A.I.1, resultado 13 | No |
| Valor efectivo | Valor que OpenCode aplica a una clave tras combinar todas las entradas | Se distingue del valor declarado, que puede quedar desplazado | A.I.1, resultado 1 | No |
| Valor implícito | Valor que la herramienta aplica sin declaración del usuario | — | apartado I.1.1; RD-04; RF-06 | No |
| Veredicto | Dictamen cerrado y fijado antes de medir que clasifica la medición final según meta, no regresión y salvaguarda; solo «Criterio cumplido» acredita OE-4 | — | Apartado I.2.4; Anexo III, D-04 | No |
| Verificación declarativa | Comprobación mediante lectura de configuración o salida de introspección, sin ejecutar OpenCode para probar el efecto | La predicción estática de RIGE se delimita en III.4 | apartado I.3.1; A.I.8 | No |

*Tabla A.II.4. Glosario del dominio. Fuente: elaboración propia. Los siete términos con fuente en el acta se validaron con la referente en la sesión del 26/09/2026.*
