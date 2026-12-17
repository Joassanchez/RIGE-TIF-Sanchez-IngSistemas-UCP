## V.4 · Cronograma

### Presupuesto de horas-persona

La Tabla 27 resume el presupuesto del Instrumento 24, que distingue capacidad técnica para los Must y reserva documental, de validación y preparación de mediciones. La reducción del 15 % por exámenes y feriados es un supuesto.

| **Presupuesto de horas-persona**                 | **Valor declarado**                                                                      |
|--------------------------------------------------|------------------------------------------------------------------------------------------|
| Integrantes del equipo                           | 1, de autoría individual                                                                 |
| Horas semanales reales por integrante            | 28 h: 20 técnicas y 8 de reserva documental y de validación                                              |
| Presupuesto total del período                    | 224 h en ocho semanas, del 21/09 al 14/11/2026: 160 técnicas y 64 de reserva             |
| Reducción prevista de disponibilidad          | 15 %, equivalente a 34 h: 24 técnicas y 10 de reserva                                    |
| **Presupuesto efectivo resultante**              | **190 h: 136 técnicas y 54 de reserva**                                                  |
| Fase de cierre posterior al período (estimación) | 48 h efectivas en las semanas 15 y 16 |

*Tabla 27. Presupuesto de horas-persona del proyecto. Fuente: elaboración propia sobre el Instrumento 24.*

### Asignación por iteración

La Tabla 28 distribuye las horas técnicas efectivas por iteración junto con su capacidad y diferencia. El redondeo del reparto por días consta en el Anexo III, A.III.2.

| **Iteración** | **Días** | **Capacidad efectiva (h)** | **Horas asignadas (h)** | **Diferencia (h)** |
|---|---|---|---|---|
| 1 | 11 | 28 | 35 | +7 |
| 2 | 23 | 59 | 60 | +1 |
| 3 | 13 | 33 | 30 | −3 |
| 4 | 6 | 16 | 11 | −5 |
| **Total** | **53** | **136** | **136** | **0** |

*Tabla 28. Asignación de las horas técnicas por iteración, con la capacidad efectiva y la diferencia. Fuente: elaboración propia sobre el Instrumento 24.*

Las primeras iteraciones exceden su capacidad en 7 h y 1 h, compensadas por holguras posteriores a sus hitos. El plan prevé el recorrido vertical de `v1` en la primera iteración. La Tabla 28 conserva la estimación del 02/10/2026: las 12 h de precisiones del 24/10 y la protección nativa de confirmación de RF-09 (CA-3), del 30/10, quedan fuera de ella (Anexo III, A.III.2; VI.1).

La reserva distribuye 14 h para la AE2, 20 h para la Ventana de Mejora y Cumplimiento y las correcciones de la AE1, incluida la línea de base con agentes, y 13 h para los Capítulos VI y IX. Asigna 7 h de preparación de la medición final a la iteración 4, y otras 3 h de preparación integran el cierre.

La fase de cierre conserva 48 h aparte. Asigna 15 h a la medición final y el análisis, incluida su preparación, y 24 h a los capítulos de la AE4. Destina 5 h a la constancia y la demostración, y 4 h a holgura. Se estiman dos semanas.

### Estimación por tareas

Las 136 h de capacidad técnica, estimadas por experiencia (Cohn, 2005), integran especificación, construcción, revisión y verificación. Los Should de la iteración 3 se ejecutan solo si los Must liberan horas, y el desglose de las 21 tareas consta en el Anexo III, A.III.10 (Tabla A.III.15).

### Cronograma y dependencias

La Figura 6 ordena en el tiempo las tareas técnicas y de reserva, con sus dependencias y los hitos de la cadencia.

![Cronograma del proyecto](../figuras/cap-05/figura-cronograma-gantt-v6.png){width="6.2in"}

*Figura 6. Cronograma con dependencias entre tareas consecutivas e hitos de la cadencia, según el Anexo III (Tabla A.III.15), con las 21 tareas técnicas agrupadas en 18 barras. Fuente: elaboración propia sobre el desglose de tareas.*

*Nota.* La iteración 1 muestra los incrementos previstos de `v1`. Las barras rayadas representan la fase de cierre estimada.

Con una sola persona, las tareas técnicas son secuenciales: la ruta crítica recorre la secuencia completa de la Figura 6, del incremento 0 a la estabilización. La reserva corre en paralelo, porque se reparte por semana.

La figura omite dos dependencias no consecutivas: núcleo → hallazgos y cadena de reglas → hallazgos. El orden técnico se fundamenta en V.1.

### Cláusula de contingencia

La Tabla 29 posterga tareas hasta liberar 45 h de capacidad técnica y conservar 91 h. El cálculo respecto del presupuesto efectivo consta en el Anexo III, A.III.2 (D-28).

| **Orden** | **Qué se posterga**                                                                                                       | **Horas liberadas** | **Acumulado** |
|-----------|---------------------------------------------------------------------------------------------------------------------------|---------------------|---------------|
| 1         | Should RF-10, RF-11, RF-12 y RNF-08, sin horas propias; acreditaciones de RNF-06 en Windows 11 y RNF-07, incluidas en estabilización y computadas en el orden 7 | 0 | 0 |
| 2         | Regeneración automática de referencias; se conserva la manual | 2                   | 2             |
| 3         | Vista web de permisos; se conserva la decisión por línea de comandos, con incumplimiento de la paridad de RF-02 y RF-03 | 4                   | 6             |
| 4         | Explicación de permisos mediante plantillas y a pedido (RF-02)         | 5                   | 11            |
| 5         | RF-04 · descubrimiento completo, que sale del MVP; se conservan las entradas de archivo de `v1` | 8 | 19 |
| 6         | RF-07 · hallazgos en ambas interfaces (CU-04); sale del MVP y deja incompleta la verificación | 16 | 35 |
| 7         | Estabilización, reducida de 11 h a 1 h                                                                                    | 10                  | 45            |

*Tabla 29. Cláusula de contingencia ante una caída de un tercio de la capacidad técnica. Fuente: elaboración propia sobre el desglose de tareas del Anexo III (Tabla A.III.15).*

Se posterga primero lo ajeno a la medición y al riesgo principal. Desde el orden 3 se incumplen criterios Must de RF-02 y RF-03, y los órdenes 5 y 6 sacan RF-04 y RF-07 del MVP de V.5 (Tabla 30), con OE-3 diferido. La reserva conserva su asignación, porque financia entregables de fecha fija. En ningún caso se sacrifican la trazabilidad del catálogo, la ejecutabilidad de cada etiqueta, la fidelidad respecto de OpenCode 1.18.25 (RNF-02) ni las restricciones de seguridad RNF-01, RNF-04 y RNF-05. Tampoco se sacrifican CU-01 mínimo con el rechazo ante otra versión, CU-02, la decisión de CU-03 (RF-02, RF-06, RF-08 y RF-09) ni RF-03 por línea de comandos (Instrumento 24).

La ejecución efectiva del plan y sus desvíos constan en el Capítulo VI.
