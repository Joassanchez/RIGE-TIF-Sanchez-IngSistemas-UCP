# Mapa global de responsabilidades (segunda pasada)

Generado el 12/12/2026 por un subagente de Claude (solo lectura) sobre el cuerpo del informe. Es el diagnóstico de partida: cada capítulo toma de aquí sus filas en la fase 1, y el autor decide en la fase 3. Las cifras de palabras son aproximadas. Las advertencias de D se verifican antes de corregirlas.


## A. Conceptos repetidos

Convenciones: «Se desarrolla en» es el único lugar con más de una oración. «Solo remite» son los apartados que pueden quedar con una línea. «Sobra en» lista los párrafos que hoy desarrollan el concepto fuera de su lugar. Los archivos se nombran por su apartado; la ruta es `informe/cap-NN/<apartado>-*.md`.

| Concepto o dato | Se desarrolla en | Solo remite | Sobra en (archivo: inicio del párrafo, palabras aprox.) | Motivo |
|---|---|---|---|---|
| Mecanismo de la regla con ruta absoluta (se evalúa contra la ruta relativa; `debug agent` lista sin evaluar) | I.1.3 a) | Resumen; I.3.1 (Tabla 2, fila «Magnitud»); II.6.1 (Resultados 1 y 3); XII.4 | I.1.1: «El estado efectivo surge de la fusión…» (≈50), repetido en I.1.3 a) «La cadena de permisos combina…»; I.3.1: «La hipótesis es que el agente toma la regla…» (≈130; de ahí sobra todo salvo la hipótesis y el 28 de 29); IV.3, «Flujo de valor seleccionado…»: «Sobre el banco con falla previa…» (≈45) | I.1 pregunta qué lo desencadena y con qué evidencia. El mecanismo es esa evidencia. |
| Familia de ruta absoluta incluida conociendo la falla (sesgo del banco) | II.2.4 (viñeta «Banco construido…») | Conclusiones, «Alcance y límites», viñeta 2 | I.3.2: «Cuatro de los cinco problemas pertenecen a la familia…» (≈50); IV.3: «(cuatro problemas incluidos conociendo la falla; I.3.2)» (≈10) | Es un límite del relevamiento, que se pregunta en II.2.4. |
| Tres reportes públicos (nlscott, ns-calvinwu, ouyangjian28) | I.1.3 a) | II.2 (viñeta «Antecedentes de ruta absoluta»); II.6.2 (fila de la Tabla 16) | I.3.1: «La relevancia actual del problema descansa en… tres reportes públicos de agosto y septiembre…» (≈35) | Ya está fechado y acotado en I.1.3. |
| Línea de base: 46 problemas, E1/E2/E4, 5 de 33, ejecutores, `gpt-6.1-sol` | I.3.2 (Tablas 3 y 4) | Resumen; I.3.1 (Tabla 2); II.3.2 (detalle por problema); Conclusiones (una oración) | II.2.1: «La admisión nativa precede… Los ejecutores son `build` y una variante declarada de Charles, con `gpt-6.1-sol` y tres repeticiones…» (≈45); II.3.2: «La detección comprende once defectos…» (≈40), que repite ID-1 de la Tabla 4; Conclusiones, «Respuesta al problema»: «La línea de base propia del 20 y el 21/10/2026, medida con el arnés…» (≈40) | I.3 pide el problema sobre la línea de base. II.2.1 queda solo con el método del instrumento. |
| Glosario experimental (banco readmitido, arnés, oráculo directo o derivado, lectura principal y prerregistrada, control contemporáneo, no regresión, conjunto reservado) | Anexo II, A.II.6 | I.3.2 (una línea); II.2.1 (ya remite) | I.3.2: «Para seguir los capítulos experimentales sin jerga interna…» y las cinco viñetas (≈230) | Duplica el glosario y repite la regla de I.3.4. |
| Lectura principal frente a prerregistrada (decisión del 22/10) | Anexo I, A.I.8 | II.3.2 (nota de la Tabla 10) | I.3.2: «Después del dato, el 22/10/2026, se decide separar…» (≈50) | Es detalle de método. |
| Criterio de éxito: meta de 4 de 5, control contemporáneo, no regresión en 38, topes 1,15/1,10, brazo de probar, regla del 24/10 | I.3.4 | V.5 (ya remite); VI.5; XII.2 (como lección) | I.3.2, viñetas «Control contemporáneo…» y «No regresión, conjunto reservado…» (≈90); II.5.4, A2 (la implicancia está bien: no tocar) | I.3 pide el criterio de éxito derivado de la línea de base. |
| Resultado de la medición final del 14/11 (5/5, 4 atribuibles, no regresión, 10/11 detección, 0/4 reservado, E4) | VI.5 («Resultados de la medición final…») | Resumen; Conclusiones, Tabla 67 (fila OE-4, sin cifras de costo); IV.3 (una línea) | IV.1, Tabla 22, fila «Propuesta de valor»: «(sin acreditar impacto conductual y con `hallazgos` usado en 1 de 5 casos, VI.5)» (≈15); IV.3, «Flujo de valor seleccionado»: «RIGE resuelve cinco de cinco (cuatro atribuibles…)» (≈40); XI.2: «En el segundo, la medición final del 14/11/2026 excede…» (≈30) | VI.5 es el plan de pruebas y sus resultados. |
| Veredicto «Meta alcanzada con costo excedido» (1,153 frente a 1,10; E2 1,120; costo por pedido resuelto 0,98 y 1,08) | VI.5 | Resumen; Conclusiones, Tabla 67 (solo el veredicto); XI.4, Tabla 63 | Conclusiones, Tabla 67, fila OE-4: «Costo por pedido resuelto dentro de los límites: E2, 0,98; E1, 1,08. Mediana de cocientes…» (≈35); Conclusiones: «El OE-4 queda sin alcanzar según la regla…» (≈190; vuelve a dar el 1,153 y la explicación); IV.3, fila «Sustitutos» y «Problema que queda sin resolver» (≈20 cada uno) | Las cifras van en un solo lugar. Conclusiones da la lectura, no los números. |
| Comparación con «probar»: 5/5, 8 ejecuciones (7 lecturas y 1 edición; 3 con el contenido en la respuesta), `node_modules` en 62/120, −27 % y −34 %, 37,6 %, tokens, equilibrios del 9 % y el 39 % | VI.5 (tres viñetas); el detalle de tokens va al Anexo I, A.I.8 | Resumen; IV.3 (implicancia en una línea); XII.3 (la lección, sin cifras) | Conclusiones, sección «Aporte frente a la alternativa de probar», completa (≈400; copia casi literal de VI.5); IV.3, fila «Sustitutos»: «En la medición del 14/11/2026, la instrucción de probar iguala…» (≈45); IV.3: «El procedimiento manual revisa archivos y comandos nativos…» (≈85); VII.2, Tabla 42, fila «Agente externo» (bien como remisión); XII.3: «En las ocho ejecuciones en que la primera regla…» (≈50); VI.5, viñeta «Costo exploratorio»: «En el brazo de probar, las sesiones anidadas… `3 574 070` tokens…» (≈60) | Es resultado de la medición. IV.3 solo necesita la implicancia competitiva. |
| Valor defendible: verificar en solo lectura sin acciones prohibidas; cambio conductual sin acreditar; `hallazgos` en 1 de 5 | IV.3 (la implicancia, una vez) y VI.5 (el dato) | VII.2; VII.3; Conclusiones (una oración) | IV.3 lo repite cuatro veces: en la fila «Sustitutos», en «El procedimiento manual…», en «Se replantea…» y en «Problema que queda sin resolver: …RIGE conserva el valor acreditado…» (≈120 entre todas); VII.3: «En la medición del 14/11/2026 el agente invoca `hallazgos` en 1 de 5…» (≈40); IV.1, Tabla 22 (ver arriba) | Es una sola idea, repetida dentro del mismo apartado. |
| Paridad JSON de `v1.0.0` con `2.0.0` («idéntica salvo el número de versión declarado»; 716/716, 1867/1867; ayuda consultada cinco veces) | VI.5 («La salida JSON de la línea de comandos de `2.0.0`…» y «En las partes revisadas…») | Resumen; XIII.1 (una línea); Conclusiones (una línea) | IV.1: «La medición con agentes corresponde a `v1.0.0` y se extiende…» (≈35); V.1: «…Reorganiza la arquitectura y la web sin requisitos nuevos y conserva la salida…» (≈30); V.2, Tabla 25, fila «Consolidación»; VII.2: «La oferta corresponde a `2.0.0`. Lo acreditado con agentes…» (≈40); XI.2: «`2.0.0` incorpora el pedido… El resultado se extiende…» (≈50); XI.1.2: «`2.0.0` conserva la salida de la línea de comandos (VI.5), pero…» (bien como contexto); XIII.1: «Conserva la salida JSON… Por esa paridad…» (≈35); Conclusiones, «Respuesta al problema» (≈30), Tabla 67 en tres filas («La suite y la paridad permanente sostienen…») y «El OE-4 queda sin alcanzar…»: «La ayuda en texto, que el agente consulta cinco veces…» (≈50); VI.6, fila «Regresión de la línea de comandos» (bien como riesgo) | La frase aparece unas 14 veces. |
| Descripción de `2.0.0` (tres paquetes, API local, React, aviso de credenciales) | IX.1.1 | Resumen; XI.4, Tabla 62 (las evoluciones); XIII.1 (una línea) | V.1, segundo párrafo (≈40); VI.1, Tabla 32, fila «Consolidación» (bien) y VI.2: «En `2.0.0` se aplican las mismas cuatro condiciones…» (bien como DoD); XIII.1: «La versión consolida la arquitectura en tres paquetes y la web…» (≈25); Conclusiones: «La versión entregada `2.0.0` conserva ese alcance… Su web se rehace…» (≈50) | IX pregunta por la arquitectura. V es el plan y la consolidación no estaba planificada. |
| Versiones y etiquetas (`v1`, `v2`, `v3`, congelada, `v1.0.0`, `+docs.1`, `2.0.0`) y SemVer | XIII.1 (numeración y entrega); VI.1 (desvíos y retiro de la congelada) | VI.4; XII.6 (como lección) | VI.4: «Las etiquetas `v1`, `v2` y `v3` conservan sus publicaciones. `v1.0.0` identifica… y la entrega es `v1.0.0+docs.1`…» (≈60); XIII.1, segundo párrafo: «…La referencia regenerada incorpora las decisiones `deny` y `allow` de `apply_patch`, donde RIGE coincide en 152 pruebas…» (≈60) | XIII.1 es el lugar del criterio de versionado. |
| Corrida n.º 43955620014 y demás corridas de la CI | Anexo III, A.III.9 y XIII.1 | VI.4 | VI.5: «…la corrida n.º 43955620014 de la CI sobre la etiqueta entregada…» (≈25); VI.6, fila «Divergencia»; XIII.2, Tabla 64, fila «Canal…»; XIII.3: «…a la entrega de la AE4 `v1.0.0+docs.1` (`4b014df`, corrida n.º 43955620014)» | Aparece cinco veces. |
| Prueba diferencial viva (`bun run diferencial`, 02/12, 25 de 25, cinco casos del 13/11, semilla) | VI.5 | VI.4; XIII.1 | XIII.2, último párrafo: «La prueba diferencial viva del canal se describe en VI.4»; Conclusiones: «Después de esa etiqueta, la prueba diferencial permanente…» (≈40) | Es un resultado de prueba. |
| Contenido del canal de CI (trabajos `verificar` y `referencia-nativa`, extremo a extremo en Ubuntu) | IX.3.2 | VI.4 (una línea) | VI.4: «En cada envío al repositorio, la CI controla la integración…» (≈110) | Es infraestructura. VI.4 pide trazabilidad y configuración. |
| Prueba del manual por un tercero (17/11, 1665 pruebas, cuenta estándar; no se repite en `2.0.0`) | VI.2 | VI.6 (fila); XIII.3 | VII.3: «Un tercero instala y ejecuta `v1.0.0` siguiendo solo el manual…» (≈35); IX.3.2: «La ejecución en Windows Server dentro de la integración continua es independiente…» (≈70); IX.3.1, Tabla 52, fila «Comprobación»; XII.6 y XII.1 (bien en primera persona); XIII.1: «La etiqueta se mantiene sin modificar tras la prueba del manual…» (≈25); Conclusiones, viñeta 6: «La condición de V.2 queda acreditada sobre `v1.0.0+docs.1`…» (≈30) | VI.2 es la definición de terminado aplicada. |
| Crítica del 13/11 (50 hallazgos, cinco divergencias) | VI.3 | VI.1 (una línea); VI.5 (casos de la diferencial); XII.1 (la lección) | VI.1: «El desvío responde a la versión congelada insatisfactoria… y a la crítica del 13/11 descrita en VI.3» (ya es remisión: está bien) | — |
| Reconstrucción de horas (251 commits; de 92,7 a 138,0 h; 184 y 238 h; 21,0 a 31,4 h frente a 11 h) | VI.1, con el detalle de las tres ventanas en el Anexo III, A.III.3 | X.3 (una línea) | V.4, subsección «Reconstrucción declarada de horas…» completa (≈420); VI.1, último párrafo: «…Arroja de `92,7 h` a `138,0 h`… Esas `184 h` suman…» (≈90 de aritmética repetida); X.3: «Al faltar un registro horario por tarea en vivo…» (≈55) | Es ejecución frente al plan (VI.1). V.4 es el plan. |
| Lección «registrar las horas» | XII.6 | — | V.4: «Lección aprendida: en desarrollos asistidos por agentes…» (≈55) | Las lecciones van en el Cap. XII. |
| Presupuesto de horas (136, 54, 190, 48, 12 h → 202 y 238 h) | V.4 (horas); X.3 (valorización) | X.1; VI.1 | III.3: «El plan asigna 136 h técnicas a los Must…» (≈75); V.4: «Las 12 h de precisiones del 24/10/2026 exceden las 190 h…» (≈70; es desvío de ejecución y va a VI.1); X.3: «Las 12 h adicionales estimadas en V.4 representan…» y el párrafo de totales 202, 238 y 250 h (≈120; dejar una tabla o una oración) | III.3 pregunta por el alcance, no por las horas. |
| Should incorporados (RF-10, RF-11, RF-12, RNF-08), RNF-07 cumplido y RNF-06 parcial | VI.5 (resultado) | III.3 (una línea); Conclusiones (una línea) | III.3: «Hasta `v1.0.0` se incorporan además los Should… junto con el cumplimiento de RNF-07…» (≈60); III.5: «La prioridad sigue MoSCoW… (con RF-10…, RNF-07 cumplido en contenedor y RNF-06 acreditado parcialmente, según VI.5)» (≈45); V.5, Tabla 31, tres celdas «…excluido del MVP del plan e incorporado en `v1.0.0`» y la «Nota: RNF-06, RNF-07 y RNF-08…» (≈50); VI.1: «La tercera iteración incorpora los cuatro Should…» (bien como desvío); Conclusiones: «Acredita parcialmente RNF-06… y cumple RNF-07…» (≈50) | El estado de verificación es de VI.5. El Cap. V es el plan. |
| Ampliaciones fuera del catálogo (comparación, filtro, navegación, historial, `reglas`, matriz por sujeto) | III.3 | III.4 (fila «Exploración libre»); VI.1; VI.5 (pruebas) | III.4: «El alcance efectivo incorporado y diferido del período…» (≈70); III.5: «Las ampliaciones de `v1.0.0` enumeradas en III.3 y III.4 quedan fuera del catálogo…» (≈40); VI.2, Tabla 33 (c) (≈30); Conclusiones: «Incorpora también capacidades de comparación…» (≈25) | III.3 es el alcance. |
| Conformidad y confirmaciones del correo del 17/11 | II.2.3 (el contacto); Anexo II, A.II.1 (el contenido); VII.5 (conformidad como intercambio) | Todos los demás, con «(A.II.1)» | III.4, dos párrafos finales: «El límite de `core.worktree`…» y «La Tabla 20 distingue catorce filas… La referente confirma por correo…» (≈90); III.2.4: «La referente confirma por correo del 17/11/2026 la prevalencia…» (≈50); III.5: «Los demás cambios posteriores se confirman por correo…» (≈30); V.1: «…“validado”, la confirmación de la referente (por delegación del 15/10 y correo del 17/11/2026…)» (≈20); V.3: «…da su conformidad con la versión final por correo del 17/11/2026…» y «Los cambios de los límites validados se confirman por correo…» (≈40); VI.1: «Se retira la etiqueta congelada. La revalidación…» (≈40); I.1.5: «…la referente confirma el problema reformulado por correo del 17/11/2026 (II.6.2)» (≈15); Conclusiones, «El OE-4…»: «La conformidad expresada… La referente valora…» (≈70; repite VII.5) | Hay unas 35 menciones. Ese dato se cuenta una vez y los demás apartados remiten. |
| Caso de la carpeta con datos de clientes (correo del 17/11) | II.3.3 | II.6.2 (fila de la Tabla 16, más corta); Resumen | Conclusiones: «…y relata un caso de su equipo, sin causa técnica establecida…» (≈20) | Es dato recabado (II.3). |
| Frecuencia desconocida y mecanismo no observado en EMSA | II.6.3 | Resumen; I.3.1 (fila «Contexto y frecuencia»); XI.4 (Tabla 63) | I.1.5: «El mecanismo medido proviene del banco de problemas y reportes públicos…» (≈70); I.3.1: «La frecuencia en la práctica se desconoce y el mecanismo medido carece de observación… Una propuesta concreta para medir esa prevalencia… integra la hoja de ruta (XI.4)» (≈50); IV.3, «Problema que queda sin resolver»: «La frecuencia en la práctica permanece desconocida…» (≈10); Conclusiones, «Respuesta…» (≈15) y viñeta 3 de «Alcance…»: «…El mecanismo medido sigue sin observarse en el equipo» | II.6 pide el efecto de los límites sobre la confianza. |
| Lectura de la configuración real pendiente de autorización | II.6.2 | XI.4 (condición de activación) | VII.1: «…y la lectura de su configuración real espera autorización (II.6; XI.4)» (≈12); Conclusiones, viñeta 3 de «Alcance…» (≈35) | — |
| EMSA solo como referente, fuera de la implantación | I.1.2 | II.5.3; IV.1 (Socios); IV.3 (Clientes); VII.1 | II.5.4, F2: «…excluir EMSA de la implantación (I.1.2)…»; VII.1: «OpenCode y EMSA también quedan fuera… EMSA queda fuera de la implantación del TIF (I.1.2). Su equipo es adoptante potencial…» (≈40) | Se dice seis veces. Basta la remisión «(I.1.2)». |
| Equipo de EMSA (cinco integrantes, adopción a comienzos de 2026, delegación) | II.3.3 | I.1.3 (una línea) | I.1.3, «Antecedente de la delegación»: «En la entrevista del 29/08/2026, Valeria Areco informa…» (≈50) | Es dato recabado. |
| Episodios de la referente (autoinvocación, agente desconocido) | II.3.3 | I.1.3 a) (una línea) | I.1.3 a): «La entrevista del 24/09/2026 aporta dos episodios…» (≈95) | Es dato recabado. Ver además D.10. |
| Charles (definición, variante declarada, copia del 13/10) | II.3.3 | I.3.2 (en un paréntesis); II.1 (Tabla 8); VII.1 | II.2.1: «…las adaptaciones de Charles constan en el Anexo III, D-41» (bien) | — |
| Charles sin réplica por cuota | VI.5 | VI.6 (fila); Conclusiones (una viñeta) | V.3: «En la ejecución final, Charles queda cortado por cuota…» (≈15); Conclusiones, Tabla 67 («sin réplica») y «El OE-4…»: «…con la réplica de Charles truncada por cuota…» (≈15); Resumen: «sin réplica por cuota» (aceptable) | V es el plan. Conclusiones lo dice tres veces. |
| ODS 8.2: indicador de productividad y resultado (12,18 → 12,42; 15,33 → 14,20) | I.4.3 (definición del indicador y valor de la línea de base); VI.5 (resultado) | XI.5; Conclusiones (veredicto en una oración) | I.4.3: «Al cierre, la medición final con RIGE indicado registra 12,42…» (≈45); Conclusiones, «Contribución al ODS 8.2» (≈110, de las cuales ≈70 sobran: repite las cifras y los cocientes 0,98 y 1,08) | I.4 pide un indicador verificable, no el resultado. |
| Competencia (Amp, Codex `execpolicy` y `config/read`, Winning, `debug config`/`debug agent`, `customize-opencode`, 33 soluciones) | IV.4 | I.1.3 b) (oportunidad en dos oraciones); II.3.4; II.5.6 | I.1.3 b): «En OpenCode 1.18.25, `debug config` fusiona valores… Entre las 33 soluciones relevadas, Amp y Codex…» (≈80); II.6.1, Resultados 6 y 7 (bien en una fila cada uno); IV.3, fila «Competidores potenciales»: «Amp y Codex ofrecen funciones próximas…» (≈20) | IV.4 es el mapeo de competencia. |
| Readaptación trimestral (4 a 22 h, 88 h anuales, equilibrio de USD 531 o 44,25 mensuales, Sponsors) | X.5 (cota); X.3 (valorización y equilibrio) | II.5.2; II.5.4 A1; IV.1; IV.2.2; IV.3; XI.1.1 (S-07, S-08, S-10); XI.2 (E-04, E-05) | IV.1: «Tras la aprobación del TIF se prevén donaciones… estima el equilibrio en unos USD 531…» (≈60; basta con «donaciones y patrocinio por hito; equilibrio en X.3»); IV.2.2, segundo párrafo: «La ampliación exige verificar cada versión…» (≈95) | Se repite en ocho apartados. |
| Cadencia de OpenCode (227 versiones, 43 cambios y 23 posibles) | II.3.4 | II.5.2; XI.3 (Tabla 60); XI.4 (Tabla 63) | X.3: «…La cadencia consta en II.3.4: el conteo propio clasifica notas… e identifica 43 versiones…» (≈45) | Es dato del relevamiento. Ver D.6. |
| Costo de seguir cada versión (1,07 a 9,02 veces) | XI.1.3 | XII.8 (como lección) | — | — |
| Aviso de posibles credenciales en `2.0.0` (D-76, D-82, R-18) | IX.1.3 (diseño de la detección); XI.4, Tabla 62 (la evolución) | VI.5 (Tabla 39); XI.5.1; Conclusiones | III.1, Tabla 17, fila «Credenciales…»: «…`2.0.0` incorpora el aviso en la web…» (≈15); III.4, Tabla 20, fila «Credenciales» (≈15); III.5: «La observación de la referente sobre el motivo de prioridad de RNF-04 se atiende en `2.0.0`…» (≈30); VI.1: «…mientras el aviso de posible credencial solicitado se incorpora en `2.0.0`…» (≈15); VII.2, Tabla 42, fila «Referente»; VIII.1, Tabla 46, fila «Información confidencial» (≈30); IX.1.1, Tabla 49, fila «Interfaz web local»: «Agentes, Historial y el panel de procedencia muestran…» (≈30); XI.3: «`2.0.0` tampoco incorpora tecnologías emergentes…» (≈25); XII.8: «En `v1.0.0` muestra los valores literales… `2.0.0` agrega…» (bien como lección); Conclusiones, viñeta 5 de «Alcance…» (≈70) | Hay unas 18 menciones. |
| API sin autenticación, frontera de un solo usuario (D-83) | IX.3.3 | VI.6 (fila) | VI.3, fila «Cierre de `2.0.0`»: «La falta de autenticación de la API queda declarada (D-83)» (aceptable); Conclusiones, viñeta 6: «La API local carece de autenticación…» (≈20) | — |
| RNF-07: tiempos (87,41 y 79,24 ms; 101,05 y 65,96 ms) | VI.5 (Tablas 37 y 39) | — | III.1, Tabla 17, fila «Comandos de introspección»: «El tiempo nativo fundamenta RNF-07; la referencia del 04/11 y la medición vigente…» (≈30); Conclusiones: «Sobre `2.0.0`, RNF-07 se cumple de nuevo… 101,05 ms…» (≈30) | Es resultado. |
| Prueba de los diez (62 214 ms, ×118; 23,2 s y ×82 en `2.0.0`) | XI.1.2 | VI.5; XI.2 (E-01, una línea) | VI.5, Tabla 39, fila «Prueba de los diez (E-01)» (≈60); XI.2, Tabla 59, celda E-01: «Ejecutado el 15/11/2026… cumple en la serie… Reglas: si domina…» (≈60; queda la regla, sale el resultado) | XI.1 pide la prueba de los diez. |
| Contenedor de medición (imagen `sha256:0088…`, receta sin comprobar, TLS interceptado) | IX.3.1 | VI.6 (fila) | VI.5, nota de la Tabla 39: «En `2.0.0`, el código y sus dependencias… porque la red del equipo intercepta TLS» (≈30); VI.6, fila «Reproducibilidad de RNF-07», columna de estado (≈35) | Es infraestructura y entornos. |
| Caché LRU de cinco resoluciones frente al caché por resumen postergado | IX.2.2 | XI.4 (Tabla 62) | XI.2: «La decisión de E-01 se refiere al caché por resumen de entradas…» (≈50); XI.4, Tabla 62, celda: «Distinto del caché por resumen de entradas, postergado…» (≈25) | La distinción se aclara tres veces. |
| Suite de `2.0.0` (1607 aprobadas, 3 fallas de tipos en Ubuntu, 54 pruebas menos) | VI.5 (Tabla 38) | — | Conclusiones: «En Windows 11, la verificación de `2.0.0` del 12/12/2026 registra 1607…» (≈90); Conclusiones: «La verificación propia del 13/11/2026 sobre `v1.0.0` acredita…» (≈110) | Conclusiones no repite resultados de prueba. |
| Licencias de terceros (MIT, `LICENSE`/`NOTICE` faltan, avisos de React, LGPL de JavaScriptCore) | IX.4 | VIII.1 (Tabla 46); X.5; XIII.2 | X.5, «Licencias de terceros» (≈60); XI.5.2: «La licencia MIT adoptada sostiene el acceso… La atribución del código de OpenCode…» (≈45); XIII.2: «La licencia propia y los avisos generales…» (≈40); VIII.1: «…La licencia MIT propia se incorpora al publicar, conforme al modelo…» (≈25) | IX.4 pregunta por los componentes de terceros. |
| Datos personales (Ley 25.326, consentimiento, nombre de la referente) | Anexo II, A.II.4 | II.5.2 (implicancia en la tabla) | II.6.2: «La referente autoriza la publicación de su nombre y rol…» (≈15); VIII.1: «El material entregado por la referente… La referente autoriza… El tratamiento de datos personales…» (≈60); XI.5.1: «Los datos de la referente se tratan con su consentimiento…» (≈25) | Tres desarrollos del mismo punto. |
| Repositorio privado con el docente como colaborador | IV.1 (Canales) | VII.4; XIII.1 | VIII.1, Tabla 46, fila «Información confidencial»: «Durante el período, el acceso al repositorio es restringido…» (≈20); X.4: «El repositorio es privado durante el período (IV.1)» (aceptable) | — |
| Fronteras y exclusiones | III.4 (Tabla 20, con motivo y validación) | I.6.5 (solo las inclusiones y una remisión) | I.6.5, segundo párrafo: «Quedan excluidas la edición de las entradas…» (≈85, repite la Tabla 20) | AE1 pide la frontera en I.6. III.4 la desarrolla validada. En el informe final basta un desarrollo. |
| Actores y contrato de salida (`ruta:línea:columna`, `vscode://`, esquema JSON) | I.6.4, primer párrafo | III.1 (fila «Agente…») | I.6.4: «La frontera delimita dos actores que envían consultas…» (≈170; repite los actores del primer párrafo y da detalle de RF-12) | Duplicado dentro del mismo apartado. |
| Diagnóstico y medición de atribución del 13/10 (54 consultas, cero errores) y giro del 14/10 (D-66) | I.3.3 (Tabla 5) | II.6.1 (Resultado 2); XII.4 (la lección) | IV.3, «Flujo de valor seleccionado»: «La medición previa de atribución reorienta el flujo…» (≈25, aceptable); XI.2: «En el primer ciclo, la medición de atribución del 13/10/2026 registra cero errores…» (≈35) | — |
| E-06 (diseño pareado, `n = 12`, `p = 0,50`) | XI.2 (Tabla 59) | Resumen; IV.3; VI.5; XI.4 | Conclusiones, «Trabajo futuro»: «El experimento pareado de seguridad `E-06` prevé `n = 12`… potencia del 80 %…» (≈30; además agrega un dato que XI.2 no tiene, ver D.14) | — |
| Consulta acotada a pedidos que cambian permisos | XI.4 (Tabla 63) | XI.2; Conclusiones (una línea) | XI.2, primer párrafo (ver arriba); VI.5: «El experimento futuro de seguridad (`E-06`) y la consulta acotada integran XI.2 y XI.4» (aceptable) | — |
| Descripción funcional de RIGE | I.5 (breve); I.6.2 (detalle) | Resumen; I.2.1; IV.1; IV.2.1 | VII.2, primer párrafo: «RIGE responde qué valor y qué permiso rigen… No ejecuta OpenCode…» (≈60); IV.1, primer párrafo: «…Las capacidades constan en I.5…» (aceptable); III.3, primer párrafo (≈40, aceptable como alcance) | VII.2 debe dar la oferta por perfil, no volver a describir el producto. |
| Validación de los requisitos (27; 20 el 26/09 y 7 el 01/10; Must provisionales) | III.5 | VI.2 (c); VII.2 | VI.2, Tabla 33 (c): «Los siete Must antes provisionales quedan validados el 17/11/2026…» (≈20; ver D.13) | — |
| `core.worktree` (divergencia conocida) | III.4 (límite) | VI.5; Conclusiones, Tabla 67 | III.4: «El límite de `core.worktree` puede producir una decisión distinta…» (≈45, va a VI.5 o al Anexo I, A.I.10); VI.5: «En la clave de configuración de Git `core.worktree`…» (≈30, ya figura en la Tabla 37) | Duplicado entre la tabla y el párrafo de VI.5. |
| Retiro de la etiqueta congelada y ampliación de la iteración 4 | VI.1 | XII.6 (la lección); XIII.1 (una línea) | VI.1 lo dice dos veces: Tabla 32 y «La cuarta iteración, prevista en V.1…» (se puede unir) | — |

## B. Bloques que no pasan la prueba del aporte

**Resumen**
- `00-resumen.md` — «Pedirle al agente que pruebe también resuelve los cinco…» (≈110) → reducir a ≈50. Las cifras de `node_modules` y del 27–34 % ya están en VI.5. El resumen solo necesita el valor diferencial.

**Cap. I**
- `I.1-origen-proyecto.md` — «Un equipo académico produce el conjunto de datos…» (≈65) → reducir a una oración. Las tres preguntas del dato ya están en la Tabla 9 de II.1.2.
- `I.1` — «El estado efectivo surge de la fusión de claves…» (≈50) → sale. Lo repite I.1.3 a).
- `I.1` — «La entrevista del 24/09/2026 aporta dos episodios…» (≈95) → una línea que remita a II.3.3. El resultado 18 de A.I.3 es detalle de anexo.
- `I.1` — «Las consecuencias acreditadas se circunscriben…» (≈40) → sale. Lo dice la Tabla 2.
- `I.1` — «El relevamiento del estado del arte al 01/10/2026 examina…» (≈110) → bajar a ≈35 y remitir a IV.4.
- `I.1` — «Antecedente de la delegación: En la entrevista del 29/08/2026…» (≈50) → sale. Está en II.3.3.
- `I.1` — «El mecanismo medido proviene del banco de problemas…» (≈70) → sale. Está en II.6.3.
- `I.3-necesidad-problema…` — «La hipótesis es que el agente toma la regla…» (≈130) → conservar la hipótesis y el 28 de 29 (≈45). Sale lo de la relevancia, la frecuencia y la hoja de ruta (adelanta XI).
- `I.3` — «La lectura de los capítulos experimentales emplea…» y las cinco viñetas (≈260) → pasa al Anexo II, A.II.6.
- `I.3` — «El alcance del banco se delimita en II.2.4. Los criterios de inclusión…» (≈45) → bajar a una remisión.
- `I.3` — «Cuatro de los cinco problemas pertenecen a la familia…» (≈50) → sale (II.2.4).
- `I.3` — «Después del dato, el 22/10/2026, se decide separar…» (≈50) → pasa al Anexo I, A.I.8.
- `I.3` — «Se descarta reimplementar las reglas desde la documentación…» (≈30) → sale. Es la alternativa de D-44 y repite I.1.1.
- `I.4-objetivos-desarrollo…` — «Al cierre, la medición final con RIGE indicado registra 12,42…» (≈45) → sale. Es un resultado (VI.5 y Conclusiones).
- `I.5-descripcion-breve…` — «…la acreditación de ese cambio conductual y su ventaja frente a probar permanecen abiertas…» (≈30) → sale. No es para lectura de dos minutos.
- `I.6-descripcion-detallada…` — «La explicación se presenta junto a cada decisión… `--explicar`… `--json` o por tubería (D-75)» (≈55) → pasa al manual o a IX.1.
- `I.6` — «La frontera delimita dos actores que envían consultas…» (≈170) → bajar a ≈50 (entradas, salidas y almacén). Los actores ya están en el primer párrafo.
- `I.6` — «Quedan excluidas la edición de las entradas…» (≈85) → una remisión a la Tabla 20.

**Cap. II**
- `II.2-instrumentos…` — «La admisión nativa precede… Los ejecutores son `build` y…» (≈45) → bajar a ≈15 que remitan a I.3.2.
- `II.2` — viñetas «Sujeto humano» y «Observación directa» (≈40) → fusionarlas con «Entrevista». Las tres dicen que falta el trabajo real del equipo.
- `II.3-presentacion-datos…` — «La detección comprende once defectos…» (≈40) → sale (Tabla 4).
- `II.5-analisis…` — II.5.6, «La rivalidad sobre OpenCode se concentra…» (≈95) → bajar a ≈40. Lo consolida IV.3; se conserva porque AE1 lo pide.
- `II.6-conclusiones…` — «La referente autoriza la publicación de su nombre… La lectura consentida…» (≈50) → conservar solo la lectura pendiente (≈25).

**Cap. III**
- `III.1-entorno…` — Tabla 17, fila «Comandos de introspección», segunda oración «El tiempo nativo fundamenta RNF-07; la referencia del 04/11…» (≈30) → sale (VI.5).
- `III.1` — filas «Credenciales…» y «Escritura concurrente…», la parte sobre `2.0.0` y la web o la CLI (≈35) → sale (IX).
- `III.2-dominio…` — «Agente es la única especialización… Asimismo, entre las candidatas descartadas centrales…» (≈85) → bajar a ≈25. La Consulta de permiso descartada ya figura en el párrafo inicial y el registro completo está en A.II.8.
- `III.2` — «El registro comprende catorce reglas… La referente confirma por correo… confirmadas por delegación…» (≈80) → bajar a ≈30.
- `III.3-alcance…` — «Hasta `v1.0.0` se incorporan además los Should… `2.0.0` consolida…» (≈110) → bajar a ≈30.
- `III.3` — «El plan asigna 136 h técnicas a los Must…» (≈75) → sale (V.4 y VI.1).
- `III.4-limites…` — «Los ensayos del árbol de trabajo se identifican en el registro…» (≈15) → sale.
- `III.4` — «El límite de `core.worktree`… La precisión del 09/11/2026…» (≈45) → pasa al Anexo I, A.I.10.
- `III.4` — «El alcance efectivo incorporado y diferido del período…» (≈70) → sale (III.3 e IX.2).
- `III.4` — «La Tabla 20 distingue catorce filas… La referente confirma por correo…» (≈60) → sale. Lo dicen la tabla y A.III.3.
- `III.5-catalogo…` — «El catálogo registra 27 requisitos validados… La observación de la referente sobre… RNF-04…» (≈70) → bajar a ≈20.
- `III.5` — «La prioridad sigue MoSCoW…», las acotaciones de estado y las ampliaciones (≈80) → dejar solo el reparto 18/6/2/1.

**Cap. IV**
- `IV.1-definicion-negocios.md` — «…La medición con agentes corresponde a `v1.0.0` y se extiende… No hay usuarios externos identificados…» (≈45) → sale.
- `IV.1` — Tabla 22, celda «Propuesta de valor», el paréntesis «(sin acreditar impacto conductual… VI.5)» (≈15) → sale.
- `IV.1` — Tabla 22, celda «Canales», «instalación local sin privilegios acreditada sobre `v1.0.0`…» (≈15) → sale.
- `IV.1` — «Antes del contraste de la propuesta de valor con las fuerzas, RF-02 exige procedencia…» (≈65) → pasa al Anexo III, D-59. Es historia del proceso.
- `IV.2-definiciones…` — «La ampliación exige verificar cada versión… Se descarta comprometer compatibilidad…» (≈95) → bajar a ≈30.
- `IV.3-analisis-rivalidad…` — Tabla 23, fila «Sustitutos», las cifras 5/5, 8/8 y 62/120 y la oración «RIGE resuelve los cinco problemas…» (≈60) → remitir a VI.5.
- `IV.3` — «El procedimiento manual revisa archivos y comandos nativos…» (≈85) → sale.
- `IV.3` — «Se replantea este enfoque asistido si…» (≈55) → conservarlo, porque es la condición que invalida, y quitar la cola «el costo comparado de sustitutos… (I.1.5)» (≈20).
- `IV.3` — «Flujo de valor seleccionado…»: «Sobre el banco con falla previa…» (≈45) → sale; queda la reorientación en una oración.
- `IV.3` — «Problema que queda sin resolver»: «…RIGE conserva el valor acreditado de verificar…» (≈35) → sale.
- `IV.4-mapeo…` — «Una alternativa sobre OpenCode que combine…» (≈60) → conservar la condición de invalidez y quitar las dos oraciones finales.

**Cap. V**
- `V.1-definicion-iteraciones…` — «La consolidación de `2.0.0`, en diciembre de 2026, ocurre después…» (≈40) → sale (VI.1).
- `V.1` — «“Terminado” exige… “validado”, la confirmación de la referente (por delegación del 15/10 y correo del 17/11/2026…)» (≈25) → sale el paréntesis de ejecución.
- `V.2-entregables…` — Tabla 25, fila «Consolidación (diciembre de 2026)» (≈45) → sale (VI.1). No estaba planificada.
- `V.3-organizacion-equipo.md` — «…y da su conformidad con la versión final por correo del 17/11/2026… En la ejecución final, Charles queda cortado por cuota…» (≈45) → sale.
- `V.3` — «Los cambios de los límites validados se confirman por correo de la referente del 17/11/2026» (≈15) → sale.
- `V.4-cronograma.md` — «Las 12 h de precisiones del 24/10/2026 exceden las 190 h…» (≈70) → pasa a VI.1.
- `V.4` — subsección «Reconstrucción declarada de horas…» completa (≈420) → pasa a VI.1 (≈60) y al Anexo III, A.III.3 (las tres ventanas).
- `V.4` — «Lección aprendida: …» (≈55) → sale (XII.6).
- `V.4` — «Nota: el reparto de 136 h entre 53 días redondea…» (≈30) → pasa al Anexo III, A.III.3.
- `V.5-descripcion-producto…` — Tabla 31, las tres celdas «…incorporado en `v1.0.0`», y la «Nota: RNF-06, RNF-07 y RNF-08…» (≈50) → sale (ejecución).
- `V.5` — «La revisión etiquetada v1, commit `a57c26b`, tiene una corrida exitosa…» (≈45) → pasa a VI.4 o a A.III.9.

**Cap. VI**
- `VI.1-marco…` — «En el plano documental, la instancia de la AE3 (29/10/2026) consiste en un parcial…» (≈35) → sale. Es historia del cursado.
- `VI.1` — «Sin registro horario en vivo por tarea…» (≈150) → conservar ≈60 con el intervalo y la concentración en la iteración 4. Sale la aritmética de 184, 238 y 54 h y el umbral de la cláusula, que va a A.III.3.
- `VI.2-definicion-terminado.md` — «…En `2.0.0` el tercero escribe los mismos comandos, pero `bun install` suma… Una prueba de regresión verifica además…» (≈80) → bajar a ≈30.
- `VI.4-configuracion…` — «Las etiquetas `v1`, `v2` y `v3` conservan sus publicaciones…» (≈60) → una remisión a XIII.1.
- `VI.4` — «En cada envío al repositorio, la CI controla…» (≈110) → bajar a ≈30 y remitir a IX.3.2.
- `VI.4` — «El bloqueo de dependencias conserva… la bitácora se mantiene fuera de Git…» (≈35) → pasa a XIII.2.
- `VI.5-plan-pruebas…` — nota de la Tabla 36 (≈95) → pasa al Anexo I, A.I.10.
- `VI.5` — «`bun run verificar` termina sin errores… Contrasta los cinco casos… semilla fija `20261202`…» (≈230) → bajar a ≈90. La lista de casos y la semilla van a A.I.10.
- `VI.5` — Tabla 39, fila «Prueba de los diez (E-01)» (≈60) → remitir a XI.1.2.
- `VI.5` — la nota de la Tabla 39 sobre TLS y la instalación fuera del contenedor (≈30) → sale (IX.3.1).
- `VI.5` — «En la clave de configuración de Git `core.worktree`…» (≈30) → sale (Tabla 37).
- `VI.5` — viñeta «Costo exploratorio», el detalle de tokens y modelos (≈60) → pasa al Anexo I, A.I.8.
- `VI.6-riesgos.md` — Tabla 40, fila «Reproducibilidad de la medición de RNF-07», estado (≈35) → bajar a una remisión a IX.3.1.
- `VI.6` — fila «Divergencia», estado (≈45) → remitir a VI.5.

**Cap. VII**
- `VII.1-roles-interesado.md` — «OpenCode y EMSA también quedan fuera… EMSA queda fuera de la implantación… Su equipo es adoptante potencial…» (≈90) → bajar a ≈40.
- `VII.2-producto.md` — «RIGE responde qué valor y qué permiso rigen…» (≈60) → una línea que remita a I.5.
- `VII.2` — «La oferta corresponde a `2.0.0`. Lo acreditado con agentes…» (≈40) → una línea.
- `VII.3-experiencia.md` — los cuatro párrafos finales: «Un tercero instala…», «Ante otra versión de OpenCode…», «La web de `2.0.0` se rediseña…» y «En la medición del 14/11/2026…» (≈110) → salen, salvo la oración sobre la comprensión de la web por usuarios.
- `VII.5-dinamicas…` — «La referente confirma lo presentado en actas… Valora evitar que el agente acceda…» (≈70) → conservar ≈35. Aquí es el lugar de la conformidad como intercambio.

**Cap. VIII**
- `VIII.1-signo-activos.md` — «El material entregado por la referente con consentimiento…» (≈60) → bajar a una línea que remita a A.II.4.
- `VIII.1` — Tabla 46, fila «Información confidencial», las oraciones sobre el repositorio privado y las credenciales (≈60) → salen.
- `VIII.3-busqueda…` — «Las consultas carecen de marcas vigentes… El criterio incluye dos consultas sin filtro… entre las 18:27 y las 18:29…» (≈60) → pasa al Anexo III, A.III.10.
- `VIII.3` — «La constancia completa de consultas…» (≈15) → sale. Repite la primera remisión.
- `VIII.4-conclusion…` — «El signo cuenta con registros anteriores… ambos vencidos…» (≈30) → sale (Tabla 48).
- `VIII.4` — «RIGEL se publica el 13/03/2024…» (≈20) → pasa a A.III.10.

**Cap. IX**
- `IX.1-arquitectura…` — Tabla 49, fila «Interfaz web local», «Agentes, Historial y el panel de procedencia muestran…» (≈30) → sale. Se desarrolla en IX.1.3.
- `IX.2-modelo-datos.md` — «Para servir lecturas reiteradas… caché LRU… `secure_delete = ON`… WAL…» (≈170) → conservar el caché y la invalidación (≈60). Los parámetros de SQLite van al Anexo III, A.III.3.
- `IX.3-infraestructura…` — «Las mediciones de `v1.0.0` y de `2.0.0` usan la misma imagen…» (≈110) → bajar a ≈40. El resto va a A.I.10.
- `IX.3` — «La ejecución en Windows Server dentro de la integración continua es independiente…» (≈70) → sale (VI.2 y XIII).
- `IX.3` — «Todas las respuestas suprimen cabeceras… CSP… `no-store`… `ETag`… 300 s…» (≈200) → bajar a ≈80. La lista de cabeceras pasa a un anexo; se conserva la mención desde Redes de Datos si la consigna la pide.

**Cap. X**
- `X.1-recursos-humanos.md` — «Las 48 h estimadas de cierre quedan aparte… Las 12 h adicionales…» (≈35) → sale (X.3).
- `X.3-recursos-financieros.md` — «Se valorizan las horas planificadas… Al faltar un registro horario…» (≈55) → sale la reconstrucción y queda la primera oración.
- `X.3` — «La fase de cierre queda aparte… La base del período reúne… La previsión ampliada… Al sumar las 48 h…» (≈120) → bajar a ≈50 o a una fila de tabla.
- `X.3` — «…La cadencia consta en II.3.4: el conteo propio clasifica notas…» (≈45) → una remisión.
- `X.5-otros-recursos.md` — «Licencias de terceros» (≈60) → una línea que remita a IX.4.

**Cap. XI**
- `XI.1-plan-escalabilidad.md` — Tabla 57, S-06, columna de experimento: «Medición de RNF-05 repetida sobre `2.0.0`…» (≈15) → sale.
- `XI.2-experimentos…` — «`v1.0.0` cubre el producto mínimo viable de III.3. El ciclo… En el primer ciclo… En el segundo… `2.0.0` incorpora…» (≈130) → bajar a ≈40. Sale la paridad y la historia de los ciclos.
- `XI.2` — Tabla 59, celda E-01 de plazo y decisión, la parte de resultados (≈40) → sale (XI.1.2).
- `XI.2` — «La decisión de E-01 se refiere al caché por resumen…» (≈50) → sale (IX.2 y Tabla 62).
- `XI.3-tecnologias…` — «`2.0.0` tampoco incorpora tecnologías emergentes…» (≈25) → sale.
- `XI.5-responsabilidad…` — XI.5.1, «En la línea de comandos, un valor escrito en forma literal… `2.0.0` agrega… La lectura sin modificar… Los controles se describen en IX.3. Los datos de la referente…» (≈90) → bajar a ≈40.
- `XI.5` — «La licencia MIT adoptada sostiene el acceso…» (≈45) → bajar a una línea.

**Cap. XII** (es personal; solo hay redundancias menores)
- `XII.3-medir-contra-lo-mas-simple.md` — «En las ocho ejecuciones en que la primera regla quedó sin efecto…» (≈50) → bajar a una oración sin cifras.
- `XII.8-oportunidades…` — «…seguir cada versión de OpenCode costaría entre 1,07 y 9,02 veces… El plan de readaptación consta en XI.1.3» (≈30) → se puede dejar sin la cifra.

**Cap. XIII**
- `XIII.1-version-entregada.md` — «…La versión consolida la arquitectura en tres paquetes… Conserva la salida JSON… Por esa paridad… Los tiempos, RNF-05 y la instalación se verifican de nuevo…» (≈80) → bajar a ≈25.
- `XIII.1` — «…La referencia regenerada incorpora las decisiones `deny` y `allow` de `apply_patch`, donde RIGE coincide en 152 pruebas… La etiqueta se mantiene sin modificar tras la prueba del manual… La prueba diferencial viva se agrega…» (≈90) → sale (VI.5, VI.2 y VI.4).
- `XIII.2-inventario-codigo.md` — «La licencia propia y los avisos generales… La prueba diferencial viva…» (≈50) → bajar a una línea.

**Conclusiones** (`informe/conclusiones.md`)
- «Respuesta al problema» (≈300) → bajar a ≈100. Salen el detalle de los Should, RNF-06 y RNF-07 con cifras, las ampliaciones, los niveles 2 y 5 y el 101,05 ms.
- «La verificación propia del 13/11/2026 sobre `v1.0.0` acredita…» (≈110) → sale (VI.5).
- «En Windows 11, la verificación de `2.0.0` del 12/12/2026 registra 1607…» (≈90) → sale (VI.5).
- «El OE-4 queda sin alcanzar según la regla…» (≈190) → bajar a ≈60. Salen la ayuda consultada cinco veces, Charles y la conformidad, que ya están en la Tabla 67 y en VII.5.
- Tabla 67, fila OE-4, celda «Resultado» (≈80) → bajar a ≈30.
- «Aporte frente a la alternativa de probar», los cinco párrafos (≈400) → bajar a ≈100: la no atribución, los tres planos en una oración cada uno sin tokens y el diagnóstico.
- «Contribución al ODS 8.2» (≈110) → bajar a ≈40.
- «Alcance y límites», viñetas 3, 4, 5 y 6 (≈280) → bajar a ≈110. Salen RNF-06, el detalle de RNF-04 y la credencial, los 53 problemas, la condición de V.2 y RNF-09 CA-2.
- «Trabajo futuro», segundo párrafo: «`2.0.0` rediseña la web con los criterios W1 a W4…» (≈60) → bajar a ≈25.

## C. Estimación

Cifras aproximadas, sumando el material que sale y el que se reduce.

| Parte | Palabras actuales | Ahorro posible |
|---|---|---|
| Resumen | 598 | ≈ 60 |
| Cap. I | ≈ 5 600 | ≈ 1 100 |
| Cap. II | ≈ 4 250 | ≈ 250 |
| Cap. III | ≈ 3 530 | ≈ 800 |
| Cap. IV | ≈ 2 380 | ≈ 450 |
| Cap. V | ≈ 3 820 | ≈ 850 |
| Cap. VI | ≈ 5 360 | ≈ 900 |
| Cap. VII | ≈ 2 200 | ≈ 330 |
| Cap. VIII | ≈ 1 990 | ≈ 200 |
| Cap. IX | ≈ 4 750 | ≈ 500 |
| Cap. X | ≈ 2 950 | ≈ 280 |
| Cap. XI | ≈ 4 480 | ≈ 400 |
| Cap. XII | ≈ 1 680 | ≈ 60 |
| Cap. XIII | ≈ 1 620 | ≈ 220 |
| Conclusiones | 1 967 | ≈ 1 000 |
| **Total** | **≈ 47 100** | **≈ 7 400 (≈ 16 %)** |

Los ahorros más grandes están en Conclusiones (repite VI.5), en V.4 (la reconstrucción de horas y la lección), en el glosario de I.3.2, en el final de III.3 y III.4 y en las repeticiones dentro de IV.3.

## D. Advertencias (contradicciones entre capítulos)

1. **Cuál es la entrega.** `VI.4`: «`v1.0.0` identifica la versión final… y la entrega es `v1.0.0+docs.1` (XIII.1)». `XIII.1`: «La entrega es la etiqueta anotada `v2.0.0`». VI.4 quedó desactualizado.
2. **Cantidad de ampliaciones fuera del catálogo.** `III.4`: «las seis ampliaciones confirmadas el 17/11/2026». `VI.2`, Tabla 33 (c): «Las cinco ampliaciones de la cuarta iteración». `Conclusiones` enumera cinco (sin `reglas`). El `Resumen` lista «historial, comparación, filtros, enlace al editor y matriz por sujeto»; el enlace al editor es RF-12, un Should, no una ampliación, y omite navegación y `reglas`.
3. **Should cubiertos.** `Resumen`: «Cubre los dieciocho requisitos obligatorios y cuatro de seis deseables». `VI.5`, Tabla 37: «24 requisitos implementados (18 Must y 6 Should)». `Conclusiones`: «cuatro de los seis Should», con RNF-06 parcial y RNF-07 cumplido. Hay que unificar el criterio de conteo.
4. **Instalación sobre `2.0.0`.** `Resumen`: «la instalación por un tercero queda sin medición propia». `XIII.1`: «Los tiempos, RNF-05 y la instalación se verifican de nuevo el 12/12/2026». `VI.5`, Tabla 39, fila RNF-06: «Sin repetir».
5. **Qué versión instaló el tercero.** `VI.2`: «un tercero instala y ejecuta `v1.0.0+docs.1`». `VII.3`, `IX.3.1` (Tabla 52) e `IX.3.2`: «sobre `v1.0.0`» o «la versión medida 1.0.0».
6. **Unidad de la cadencia.** `II.3.4` y `XI.3`: «43 cambios confirmados y 23 posibles» entre 227 versiones. `X.3`: «identifica 43 versiones con cambios declarados». Cambios y versiones no son lo mismo.
7. **Dónde se informa el cumplimiento de los objetivos.** `I.2.4`: «El grado de cumplimiento efectivo de cada objetivo se informa en VI.5». La tabla de cumplimiento está en `Conclusiones` (Tabla 67), y VI.5 no tiene una tabla por objetivo.
8. **Plazo de OE-1 a OE-3.** `I.2.4`, Tabla 1: «14/11/2026 (`v1.0.0`)». `VI.1`, Tabla 32: `v1.0.0` publicada el 13/11/2026. Puede ser plazo frente a fecha real, pero conviene aclararlo.
9. **«Versión final» en V.3.** `V.3`: «da su conformidad con la versión final por correo del 17/11/2026». `VII.5`: la conformidad es «con `v1.0.0`… sin alcanzar a `2.0.0`», que es la entregada.
10. **Episodios de la referente.** `I.1.3` a): «La entrevista del 24/09/2026 aporta dos episodios». `II.3.3` enumera tres: «un cambio sin efecto advertido tarde, invocaciones reiteradas… y la intervención de un agente integrado».
11. **Fecha del relato de la delegación.** `I.1.3`: la delegación se informa «en la entrevista del 29/08/2026». `XII.4`: «El 24/09/2026 la referente me contó que su equipo le pedía cada cambio de configuración a un agente propio».
12. **Ajuste del criterio después del dato.** `XII.2`: «En la medición del 13 y el 14/10/2026 precisé el criterio después de ver los datos». `I.3.3`: la medición de atribución es «el 13/10/2026». `I.3.2`: separación del exceso de alcance «el 22/10/2026». Son dos ajustes distintos; conviene que el Cap. XII no se lea como contradictorio con el Cap. I.
13. **Cuándo se validaron los Must.** `III.5`: «La referente valida 20 en la sesión del 26/09/2026 y 7 en la extensión del 01/10/2026». `VI.2`, Tabla 33 (c): «Los siete Must antes provisionales quedan validados el 17/11/2026».
14. **Dato nuevo en Conclusiones.** «Trabajo futuro» agrega «potencia del 80 %» para E-06, que no figura en XI.2 (Tabla 59).
15. **Remisión circular.** `VI.6`, fila «Reducción del diferencial»: «Evaluación… remitida a VI.5 y Conclusiones». `Conclusiones`: «Con ese resultado se resuelve la comparación planteada en VI.6».
16. **Período de las incidencias.** `II.2.2` define el criterio sobre «títulos de todo el historial público de OpenCode», pero la misma oración y la Tabla 8 acotan las aperturas del 28/11/2025 al 16/09/2026. Hay que precisar si el corte es por apertura o por historial.
17. **Plan que describe la ejecución.** `V.1` (Tabla 24, iteración 4) y `V.2` presentan como plan la etiqueta y la consolidación de `2.0.0`, que según `VI.1` está «fuera del plan». Hay que sacar la fila «Consolidación» de la Tabla 25.
