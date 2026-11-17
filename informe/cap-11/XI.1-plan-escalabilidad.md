## XI.1 · Plan de escalabilidad técnica y de negocio

RIGE escala en tres ejes: tamaño del proyecto (archivos y reglas por agente), cantidad de usuarios (instalaciones locales) y versiones de OpenCode (trabajo de readaptación). El primero es técnico y los otros dos condicionan el costo de sostenimiento.

### XI.1.1 · Supuestos y alcance de la evidencia

La Tabla 64 distingue lo medido, lo relevado y lo estimado. Los supuestos y sus protocolos completos corresponden al Instrumento 39 (Portafolio Digital, punto a).

| ID | Supuesto | Tipo | Valor asumido | Origen | Qué pasa si es falso | Experimento |
|---|---|---|---|---|---|---|
| S-01 | La invocación completa crece como máximo en proporción al número de archivos | Técnico | Cociente ≤ 10 al multiplicar por 10 los archivos | Medido: ensayo de escala del 15/11/2026 (XI.1.2) | Se reduce el margen y se recalcula con el crecimiento observado | E-01 |
| S-02 | La ventana aplicable a la consulta continúa vigente | Técnico | 2000 ms | Relevado: RNF-07 y validación del 26/09/2026, con revisión abierta con la referente (VI.5) | Cambian los márgenes de la Tabla 65 y los umbrales de E-01 y E-02; con una ventana menor que 527 ms, `hallazgos` cede antes de las 1000 reglas por agente | Revisión del umbral con la referente |
| S-03 | El escenario representa el tamaño relevante de un proyecto real | Ambos | 32 archivos | Relevado: doble de openchamber (openchamber, 2026), seleccionado con el criterio de búsqueda de D-57 (Anexo III), sin dato de la referente (Anexo III, D-29) | Eleva la carga base y su múltiplo por diez y reduce los márgenes; RNF-07 exige el doble del mayor observado | Repetir la búsqueda con el criterio de D-57, entre 0 y 3 meses |
| S-04 | La cantidad de reglas de permiso de un proyecto real queda dentro de la cota | Técnico | < 1000 reglas por agente | Estimado: escenario de referencia con tres reglas de permiso, sujeto a contraste en proyectos reales | La detección de reglas sin efecto consume la ventana de respuesta | Contar reglas por agente en la búsqueda de S-03 |
| S-05 | La web responde dentro de la ventana con la retención prevista y solicitudes simultáneas | Técnico | 20 resoluciones retenidas; peor tiempo < 2000 ms | Estimado: retención por proyecto en el almacén, con carga sin medir (IX.2) | Se degrada la respuesta web o aparece un error de almacén; las consultas en memoria conservan su independencia | E-02 |
| S-06 | Más usuarios agregan instalaciones locales y conservan la carga por proceso | Ambos | Una instalación por usuario | Relevado: L-04, con comparación sin diferencias y cero conexiones salientes medidas el 15/11/2026 (Anexo I, A.I.10) | Un servidor compartido exige otro diseño y costo, además de revisar L-04 y RNF-05 | Frontera validada y red medida; sin experimento adicional |
| S-07 | Cada readaptación queda dentro de la cota de esfuerzo | Ambos | ≤ 22 h por intervención | Estimado: intervalo de 4 a 22 h por intervención, con agrupación trimestral presupuestada (X.3; X.5) | El costo excede el punto de equilibrio presupuestado | E-04 |
| S-08 | La agrupación trimestral alcanza para la cadencia de OpenCode | Ambos | Una intervención por trimestre | Relevado: conteo y clasificación propios de notas del proveedor de enero a septiembre de 2026, con readaptaciones necesarias sin determinar (Anexo III, A.III.3) | Se excede la cota de horas y crece el tiempo durante el cual RF-05 excluye versiones nuevas | E-04 y actualización trimestral del conteo |
| S-09a | Un desarrollador ajeno al proyecto adopta RIGE sin instrucción externa | Negocio | 4 o más de 5, o 6 o más de 10 tras repetir | Estimado: falta un usuario externo identificado y el uso propio del 11/11/2026 corresponde al desarrollo del proyecto (IV.1; VII.1) | Se examinan las causas de E-03 antes de ampliar el producto | E-03 |
| S-09b | Un agente consulta RIGE sin que se le ordene | Ambos | Sin valor asumido | Estimado: consulta instruida del protocolo de medición, separado de la adopción espontánea (I.3.4; VII.3) | El uso depende de la instrucción del desarrollador o de una integración | Contraste condicionado a la integración de XI.4 |
| S-10 | El patrocinio voluntario cubre el sostenimiento | Negocio | USD 44,25 por mes | Estimado: niveles de aporte y meta mensual derivados del presupuesto, sin ingresos acreditados (X.3) | RIGE conserva la versión soportada y advierte la diferencia de versión; pivote a patrocinio por hito (E-05) | E-05 |

*Tabla 64. Supuestos del plan de escalabilidad. Fuente: elaboración propia sobre el Instrumento 39, el presupuesto y la evidencia de `v1.0.0` registrada en el Anexo I, A.I.10.*

### XI.1.2 · Prueba de los diez

El ensayo propio del 15/11/2026 mide diez corridas por consulta en el contenedor de referencia sin red, sin control de carga del anfitrión (Anexo I, A.I.10).

| Componente | Carga actual medida | Carga × 10 | Ventana o capacidad | Margen | ¿Cede? | Medida |
|---|---|---|---|---|---|---|
| Consultas por línea de comandos | 32 archivos; `permiso --explicar`: 84 ms | 311 archivos; misma consulta: 169 ms | 2000 ms | ≈ 11,8 | No | Se persevera sin caché |
| `hallazgos`, pocas reglas | 10 reglas: 81 ms | 100 reglas: 90 ms | 2000 ms | ≈ 22,2 | No | Contrastar la carga real |
| `hallazgos`, cota de S-04 | Base: cota estimada de S-04, distinta de la carga del escenario; 1000 reglas por agente: 527 ms | 10 000 reglas: 62 214 ms | 2000 ms | ≈ 0,03 | Sí, cede primero | Perfilar ambas etapas y optimizar la dominante, o declarar una cota soportada |
| Almacén y flujo web | Sin medir | Sin medir | 20 resoluciones por proyecto; < 2000 ms (S-05) | Sin determinar | Sin medir | Se mide en E-02 |

*Tabla 65. Prueba de los diez sobre `v1.0.0`. Fuente: elaboración propia sobre el ensayo de escala del 15/11/2026 y el almacén descrito en IX.2 (registro de la evidencia, Anexo I, A.I.10).*

Con 9,7 veces más archivos (311 frente a 32), el peor caso pasa de 84 a 169 ms. Aun si crece en proporción (840 ms), queda dentro de la ventana con margen 2,4.

Con 10 000 reglas en un agente, tanto la lectura como la resolución superan la ventana (Anexo I, A.I.10). Se propone perfilar ambas etapas y optimizar la dominante, o declarar una cota de reglas por agente soportada. La medida se activa ante un proyecto real con más de 1000 reglas por agente, identificado en la búsqueda de S-03 y S-04. La arquitectura admite modificar la lectura del adaptador y la resolución del núcleo sin cambiar el contrato (IX.1).

Del lado del negocio cede primero la readaptación (XI.1.3).

### XI.1.3 · Interdependencia técnica y de negocio

La ejecución local sin red, fijada por L-04 y RNF-05, anula el costo marginal de infraestructura por usuario. Esa frontera descarta el servicio alojado pago y deja el retorno al producto sin registro automático (IV.1; VII.4). La versión fija exigida por RF-05 traslada el crecimiento del costo a la readaptación, con independencia del margen de rendimiento. Seguir cada versión de OpenCode con cambios declarados representa un costo estimado de entre 1,07 y 9,02 veces el costo del proyecto en el período, según la estimación sobre las notas de enero a septiembre de 2026 (Anexo III, A.III.3). Por eso la política agrupa la readaptación por trimestre (S-07, S-08; presupuesto en X.3).

El núcleo admite otro adaptador y RNF-03 lo comprueba con uno ficticio. Una segunda herramienta exige separar por herramienta la retención y la deduplicación de resoluciones, porque con el diseño actual dos adaptadores sobre la misma ruta comparten el cupo (IX.2).

La adopción, la readaptación y el financiamiento forman una dependencia circular. E-03 requiere usuarios con una versión soportada; E-04 consume horas antes de acreditar ingresos; E-05 solicita financiar continuidad con adopción aún supuesta. El intercambio con patrocinadores conserva los límites de cobertura de VII.5.
