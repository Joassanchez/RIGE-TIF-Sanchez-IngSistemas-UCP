## XI.1 · Plan de escalabilidad técnica y de negocio

RIGE escala en tres ejes: tamaño del proyecto (archivos y reglas por agente), cantidad de usuarios (instalaciones locales) y versiones de OpenCode (trabajo de readaptación). El primero es técnico y los otros dos condicionan el costo de sostenimiento.

### XI.1.1 · Supuestos y alcance de la evidencia

La Tabla 57 distingue lo medido, lo relevado y lo estimado. «Ambos» indica que el supuesto opera en el plano técnico y en el de negocio. Los supuestos y sus protocolos completos corresponden al Instrumento 39 (Portafolio Digital, punto a).

| **ID (Tipo)** | **Supuesto** | **Valor asumido** | **Origen** | **Si falla / Experimento** |
|---|---|---|---|---|
| S-01 (Técnico) | La invocación completa crece como máximo en proporción al número de archivos | Cociente ≤ 10 al multiplicar por 10 los archivos | Medido: ensayo de escala del 15/11/2026 (XI.1.2) | Reduce el margen y recalcula con crecimiento observado / E-01 |
| S-02 (Técnico) | La ventana aplicable a la consulta continúa vigente | 2000 ms | Relevado: RNF-07 (26/09 y 17/11/2026, A.II.1) | Cambian márgenes de Tabla 58 y umbrales de E-01/E-02; por debajo de 527 ms, `hallazgos` cede antes de 1000 reglas / Sin experimento adicional |
| S-03 (Ambos) | El escenario representa el tamaño relevante de un proyecto real | 32 archivos | Relevado: doble de openchamber (2026), criterio D-57 (Anexo III), sin dato de EMSA (D-29) | Eleva carga base y ×10 y reduce márgenes / Repetir búsqueda D-57 en 0 a 3 meses |
| S-04 (Técnico) | La cantidad de reglas de permiso de un proyecto real queda dentro de la cota | < 1000 reglas por agente | Estimado: referencia con tres reglas, sujeto a contraste real | La detección de reglas inertes consume la ventana / Contar reglas en S-03 |
| S-05 (Técnico) | La web responde dentro de la ventana con retención y concurrencia | 20 resoluciones; peor < 2000 ms | Estimado: retención del almacén sin carga medida (IX.2) | Degrada web o falla almacén; CLI en memoria aislada / E-02 |
| S-06 (Ambos) | Más usuarios agregan instalaciones locales y conservan carga por proceso | Una instalación por usuario | Relevado: L-04, sin diferencias y cero red saliente medidas el 15/11 sobre `v1.0.0` (A.I.10) | Servidor compartido exige otro diseño, costo, L-04 y RNF-05 / Medición de RNF-05 repetida sobre `2.0.0`, sin diferencias y sin red saliente (VI.5) |
| S-07 (Ambos) | Cada readaptación queda dentro de la cota de esfuerzo | ≤ 22 h por intervención | Estimado: intervalo de 4 a 22 h, cortes trimestrales (X.3; X.5); estimado sobre `v1.0.0`, sin la web ni la API de `2.0.0` | El costo excede el equilibrio presupuestado; la web y la API reducen el margen / E-04 |
| S-08 (Ambos) | La agrupación trimestral alcanza para la cadencia de OpenCode | Una intervención por trimestre | Relevado: conteo propio de notas de enero a septiembre de 2026 (A.III.3) | Excede horas y amplía exclusión de RF-05 / E-04 y conteo trimestral |
| S-09a (Negocio) | Un desarrollador ajeno incorpora RIGE sin instrucción externa | ≥ 4 de 5, o ≥ 6 de 10 tras repetir | Estimado: sin usuario externo acreditado (VII.1) | Examinar causas antes de ampliar / E-03 |
| S-09b (Ambos) | Un agente consulta RIGE sin que se le ordene | Sin valor asumido | Estimado: protocolo con consulta instruida separado de uso espontáneo (I.3.4; VII.3) | Uso sujeto a instrucción o integración / Contraste en XI.4 |
| S-10 (Negocio) | El patrocinio voluntario cubre el sostenimiento | USD 44,25 por mes | Estimado: niveles y meta derivados del presupuesto, sin ingresos (X.3) | Conserva versión soportada y advierte / Pivote por hito (E-05) |

*Tabla 57. Supuestos del plan de escalabilidad. Fuente: elaboración propia sobre el Instrumento 39, el presupuesto y la evidencia de `v1.0.0` registrada en el Anexo I, A.I.10.*

### XI.1.2 · Prueba de los diez

El ensayo propio del 15/11/2026 sobre `v1.0.0` mide diez corridas por consulta en el contenedor de referencia sin red, sin control de carga del anfitrión (Anexo I, A.I.10). `2.0.0` conserva la salida de la línea de comandos (VI.5), pero reorganiza el código en capas. Entre una revisión anterior y `v1.0.0`, un cambio de código sin cambio de salida multiplica los tiempos por 1,4 a 1,7 (Anexo I, A.I.10). Por eso la prueba se repite el 12/12/2026 sobre `2.0.0` en el mismo contenedor. Con diez veces más archivos, todas las consultas quedan debajo de 2000 ms y el cociente en 1,95 o menos; con 10 000 reglas, `hallazgos` tarda 23,2 s (VI.5). La Tabla 58 conserva las cifras de `v1.0.0`.

| **Componente** | **Carga actual medida** | **Carga × 10** | **Ventana o capacidad** | **Margen** | **¿Cede?** | **Medida** |
|---|---|---|---|---|---|---|
| Consultas por línea de comandos | 32 archivos; `permiso --explicar`: 84 ms | 311 archivos; misma consulta: 169 ms | 2000 ms | ≈ 11,8 | No | Ninguna; margen suficiente (E-01) |
| `hallazgos`, pocas reglas | 10 reglas: 81 ms | 100 reglas: 90 ms | 2000 ms | ≈ 22,2 | No | Contrastar la carga real |
| `hallazgos`, cota de S-04 | Base: cota estimada de S-04, distinta de la carga del escenario; 1000 reglas por agente: 527 ms | 10 000 reglas: 62 214 ms | 2000 ms | ≈ 0,03 | Sí, cede primero | Perfilar ambas etapas y optimizar la dominante, o declarar una cota soportada |
| Almacén y flujo web | Sin medir | Sin medir | 20 resoluciones por proyecto; < 2000 ms (S-05) | Sin determinar | Sin medir | Se mide en E-02, con el caché de lecturas de `2.0.0` |

*Tabla 58. Prueba de los diez sobre `v1.0.0`; el almacén web, sin medir. Fuente: elaboración propia sobre el ensayo de escala del 15/11/2026 y el almacén descrito en IX.2 (registro de la evidencia, Anexo I, A.I.10).*

Con 9,7 veces más archivos (311 frente a 32), el peor caso de `permiso --explicar` pasa de 84 a 169 ms. Aun si crece en proporción (840 ms), queda dentro de la ventana con margen 2,4. Con la carga actual multiplicada por diez no cede ningún componente medido; cede primero `hallazgos` cuando un agente supera una cantidad de reglas que se ubica entre 1000 y 10 000, sin cruce localizado en `v1.0.0`.

`hallazgos` crece en forma superlineal: de 527 ms con 1000 reglas a 62 214 ms con 10 000 (×118; mediana de 39 920 ms, también fuera de la ventana). Sus medianas por etapa son 3902 ms en lectura y 35 911 ms en resolución (Anexo I, A.I.10). En esa serie quedan sin medir `valores` y `permiso`. La medida es perfilar ambas etapas y optimizar la dominante, o declarar una cota soportada de reglas por agente. Se activa ante un proyecto real con más de 1000 reglas por agente, identificado en la búsqueda de S-03 y S-04. La arquitectura admite cambiar la lectura y la resolución sin cambiar el contrato (IX.1).

En la escalabilidad de negocio cede primero el esfuerzo de readaptación (XI.1.3).

### XI.1.3 · Interdependencia técnica y de negocio

La ejecución local sin red, fijada por L-04 y RNF-05, anula el costo marginal de cómputo y alojamiento por usuario. Esa frontera descarta el servicio alojado pago y deja el retorno al producto sin registro automático (IV.1; VII.4). La versión fija exigida por RF-05 traslada el crecimiento del costo a la readaptación, con independencia del margen de rendimiento. Seguir cada versión de OpenCode con cambios declarados cuesta, según la estimación sobre las notas de enero a septiembre de 2026, entre 1,07 y 9,02 veces el costo del proyecto en el período (Anexo III, A.III.3). Por eso la política agrupa la readaptación por trimestre (S-07, S-08; presupuesto en X.3). La web y la API local de `2.0.0` amplían lo que cada readaptación revisa; su mantenimiento queda sin estimar en el presupuesto (X.3).

El núcleo admite otro adaptador (RNF-03, comprobado con uno ficticio); una segunda herramienta exige separar por herramienta la retención y la deduplicación de resoluciones (IX.2).

La adopción, la readaptación y el financiamiento forman una dependencia circular. E-03 requiere usuarios con una versión soportada; E-04 consume horas antes de acreditar ingresos; E-05 solicita financiar continuidad con adopción aún supuesta. La hoja de ruta la abre con la primera readaptación, previa a E-03 y a cualquier ingreso (XI.4).
