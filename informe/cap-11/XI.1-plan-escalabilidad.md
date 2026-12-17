## XI.1 · Plan de escalabilidad técnica y de negocio

RIGE escala en tres ejes: tamaño del proyecto (archivos y reglas por agente), cantidad de usuarios (instalaciones locales) y versiones de OpenCode (trabajo de readaptación). El primero es técnico y los otros dos condicionan el costo de sostenimiento.

### XI.1.1 · Supuestos y alcance de la evidencia

La Tabla 57 distingue lo medido, lo relevado y lo estimado. «Ambos» indica que el supuesto opera en el plano técnico y en el de negocio. Los supuestos y sus protocolos completos corresponden al Instrumento 39 (Portafolio Digital, punto a).

| **ID (Tipo)** | **Supuesto** | **Valor asumido** | **Origen** | **Si falla / Experimento** |
|---|---|---|---|---|
| S-01 (Técnico) | La invocación completa crece como máximo en proporción al número de archivos | Cociente ≤ 10 al multiplicar por 10 los archivos | Medido: ensayos de escala del 15/11 y el 12/12/2026 (XI.1.2) | Reduce el margen y recalcula con crecimiento observado / E-01 |
| S-02 (Técnico) | La ventana aplicable a la consulta continúa vigente | 2000 ms | Relevado: RNF-07 (26/09 y 17/11/2026, A.II.1) | Cambian márgenes de Tabla 58 y umbrales de E-01/E-02; por debajo de 299 ms, medidos sobre `2.0.0`, `hallazgos` cede antes de 1000 reglas / Sin experimento adicional |
| S-03 (Ambos) | El escenario representa el tamaño relevante de un proyecto real | 32 archivos | Relevado: doble de openchamber (2026), por criterio de búsqueda y sin dato de EMSA (Anexo III, D-20) | Eleva carga base y ×10 y reduce márgenes / Repetir búsqueda D-20 en 0 a 3 meses |
| S-04 (Técnico) | La cantidad de reglas de permiso de un proyecto real queda dentro de la cota | < 1000 reglas por agente | Estimado: referencia con tres reglas, sujeto a contraste real | La detección de reglas inertes consume la ventana / Contar reglas en S-03 |
| S-05 (Técnico) | La web responde dentro de la ventana con retención y concurrencia | 20 resoluciones; peor < 2000 ms | Estimado: retención del almacén sin carga medida (IX.2) | Degrada web o falla almacén; CLI en memoria aislada / E-02 |
| S-06 (Ambos) | Más usuarios agregan instalaciones locales y conservan carga por proceso | Una instalación por usuario | Relevado: L-04, sin diferencias y cero red saliente medidas el 15/11 sobre `v1.0.0` y el 12/12 sobre `2.0.0` (A.I.10; VI.5) | Servidor compartido exige otro diseño, costo, L-04 y RNF-05 / Sin experimento adicional |
| S-07 (Ambos) | Cada readaptación queda dentro de la cota de esfuerzo | ≤ 22 h por intervención | Estimado: intervalo de 4 a 22 h, cortes trimestrales (X.3; X.5); estimado sobre `v1.0.0`, sin la web ni la API de `2.0.0` | El costo excede el equilibrio presupuestado; la web y la API reducen el margen / E-04 |
| S-08 (Ambos) | La agrupación trimestral alcanza para la cadencia de OpenCode | Una intervención por trimestre | Relevado: conteo propio de notas de enero a septiembre de 2026 (II.3.4; Anexo I, A.I.4) | Excede horas y amplía exclusión de RF-05 / E-04 y conteo trimestral |
| S-09 (Ambos) | OpenCode conserva la licencia MIT y publica el código de cada versión | Licencia MIT en cada versión readaptada | Relevado: licencia de OpenCode 1.18.25 (Anexo II, A.II.5) y copia del evaluador (Anexo III, D-33) | La readaptación pierde el evaluador copiado y exige reimplementarlo desde la documentación, alternativa descartada en D-33 / Verificar la licencia en cada intervención (E-04) |
| S-10 (Negocio) | Un desarrollador ajeno incorpora RIGE sin instrucción externa | ≥ 4 de 5, o ≥ 6 de 10 tras repetir | Estimado: sin usuario externo acreditado (VII.1) | Examinar causas antes de ampliar / E-03 |
| S-11 (Negocio) | El patrocinio voluntario cubre el sostenimiento | USD 44,25 por mes | Estimado: niveles y meta derivados del presupuesto, sin ingresos (X.3) | Conserva versión soportada y rechaza las demás / Pivote por hito (E-05) |

*Tabla 57. Supuestos del plan de escalabilidad. Fuente: elaboración propia sobre el Instrumento 39, el presupuesto y la evidencia de `v1.0.0` y `2.0.0` registrada en el Anexo I, A.I.10.*

### XI.1.2 · Prueba de los diez

El ensayo propio mide diez invocaciones completas por consulta en el contenedor de referencia sin red, con la carga del anfitrión sin controlar (Anexo I, A.I.10). Se ejecuta el 15/11/2026 sobre `v1.0.0` y se repite el 12/12/2026 sobre `2.0.0`. La Tabla 58 informa `2.0.0`, punto de partida de la hoja de ruta (XI.4).

El ensayo tiene dos series. La de tamaño multiplica por diez los archivos del proyecto de referencia y mide las cuatro consultas de datos: `valores`, `permiso`, `permiso --explicar` y `hallazgos`. La de reglas multiplica las reglas de permiso de un agente, en un solo archivo y con un solo sujeto, y mide solo `hallazgos`, la única consulta que compara cada regla con las posteriores. Un diagnóstico en Windows del 16/12/2026, sin umbral, lo confirma: con 10 000 reglas o con 311 archivos, las demás consultas de la línea de comandos resuelven en menos de 0,2 s (Anexo I, A.I.10).

| **Componente** | **Carga actual medida** | **Carga × 10** | **Ventana o capacidad** | **Margen** | **¿Cede?** | **Medida** |
|---|---|---|---|---|---|---|
| Consultas por línea de comandos | 32 archivos; peor consulta, `hallazgos`: 76 ms | 311 archivos; misma consulta: 147 ms | 2000 ms | ≈ 13,6 | No | Ninguna; margen suficiente (E-01) |
| `hallazgos`, pocas reglas | 10 reglas: 54 ms | 100 reglas: 66 ms | 2000 ms | ≈ 30,4 | No | Contrastar la carga real |
| `hallazgos`, cota de S-04 | Base: cota estimada de S-04, distinta de la carga del escenario; 1000 reglas por agente: 299 ms | 10 000 reglas: 23 454 ms | 2000 ms | ≈ 0,09 | Sí, cede primero | Reemplazar la comparación entre pares de reglas o declarar una cota soportada |
| Almacén y flujo web | Sin medir | Sin medir | 20 resoluciones por proyecto; < 2000 ms (S-05) | Sin determinar | Sin medir | Se mide en E-02, con el caché de lecturas de `2.0.0` |

*Tabla 58. Prueba de los diez sobre `2.0.0`; el almacén web, sin medir. Fuente: elaboración propia sobre el ensayo de escala del 12/12/2026 y el almacén descrito en IX.2 (registro de la evidencia, Anexo I, A.I.10).*

Con 9,7 veces más archivos (311 frente a 32), el peor caso pasa de 76 a 147 ms y el cociente máximo entre tamaños es 1,95. Aun si crece en proporción (760 ms), queda dentro de la ventana con margen 2,6. Con la carga actual multiplicada por diez no cede ningún componente medido; cede primero `hallazgos` cuando un agente supera una cantidad de reglas que se ubica entre 1000 y 10 000, sin cruce localizado.

`hallazgos` crece en forma superlineal: de 299 ms con 1000 reglas a 23 454 ms con 10 000 (×78). Con 10 000 reglas, la resolución ocupa el 99,7 % del tiempo interno (medianas de 23 056 ms, frente a 60 ms de lectura). Crece ×104 con diez veces más reglas, cerca del cuadrado, como corresponde a la comparación entre pares de reglas. Sobre `v1.0.0` el veredicto es el mismo (62 214 ms con 10 000 reglas y resolución dominante); la diferencia absoluta entre versiones queda sin atribuir, con la carga del anfitrión sin controlar (Anexo I, A.I.10).

La medida es reemplazar la comparación entre pares de reglas o declarar una cota soportada de reglas por agente. Se activa ante un proyecto real con más de 1000 reglas por agente, identificado en la búsqueda de S-03 y S-04. La arquitectura admite cambiar la resolución sin cambiar el contrato (IX.1).

En la escalabilidad de negocio cede primero el esfuerzo de readaptación (XI.1.3).

### XI.1.3 · Interdependencia técnica y de negocio

La ejecución local sin red, fijada por L-04 y RNF-05, anula el costo marginal de cómputo y alojamiento por usuario. Esa frontera descarta el servicio alojado pago y deja el retorno al producto sin registro automático (IV.1; VII.4). La versión fija exigida por RF-05 traslada el crecimiento del costo a la readaptación, con independencia del margen de rendimiento. Seguir cada versión de OpenCode con cambios confirmados o posibles costaría por año entre 1,07 y 9,02 veces el costo del período de `v1.0.0`, según las notas de enero a septiembre de 2026 (Anexo III, A.III.2). Por eso la readaptación se agrupa por trimestre (S-07, S-08; X.3). La readaptación supone además que OpenCode conserva la licencia que autoriza copiar su evaluador (S-09).

El núcleo admite otro adaptador (RNF-03, comprobado con uno ficticio); una segunda herramienta exige separar por herramienta la retención y la deduplicación de resoluciones (IX.2).

La adopción, la readaptación y el financiamiento forman una dependencia circular. E-03 requiere usuarios con una versión soportada; E-04 consume horas antes de acreditar ingresos; E-05 solicita financiar continuidad con adopción aún supuesta. La hoja de ruta la abre con la primera readaptación, a cargo del autor y previa a E-03 y a cualquier ingreso (XI.4; Anexo III, D-22).
