## V.4 · Cronograma

### Presupuesto de horas-persona

El presupuesto del Instrumento 24 distingue capacidad técnica para los Must y reserva documental, de validación y preparación de mediciones. La reducción del 15 % por exámenes y feriados es un supuesto.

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

La Tabla 28 distribuye las horas técnicas efectivas por iteración junto con su capacidad y diferencia.

| **Iteración** | **Días** | **Capacidad efectiva (h)** | **Horas asignadas (h)** | **Diferencia (h)** |
|---|---|---|---|---|
| 1 | 11 | 28 | 35 | +7 |
| 2 | 23 | 59 | 60 | +1 |
| 3 | 13 | 33 | 30 | −3 |
| 4 | 6 | 16 | 11 | −5 |
| **Total** | **53** | **136** | **136** | **0** |

*Tabla 28. Asignación de las horas técnicas por iteración, con la capacidad efectiva y la diferencia. Fuente: elaboración propia sobre el Instrumento 24.*

Nota: el reparto de 136 h entre 53 días redondea la cuarta iteración de 15,4 a 16 h. Excluye los domingos 25/10 y 08/11/2026 entre iteraciones.

Las primeras iteraciones exceden su capacidad en 7 h y 1 h, compensadas por holguras posteriores a sus hitos. El plan prevé el recorrido vertical de `v1` en la primera iteración.

La reserva distribuye 14 h para AE2, 20 h para la Ventana de Mejora y Cumplimiento y correcciones de AE1, y 13 h para los Capítulos VI y IX. Asigna 7 h de preparación de la medición final a la iteración 4, según el Instrumento 24. Otras 3 h de preparación integran el cierre (apartado I.3.4).

La fase de cierre conserva 48 h aparte. Asigna 15 h a la medición final y el análisis, incluida su preparación, y 24 h a los capítulos de la AE4. Destina 5 h a la constancia y la demostración, y 4 h a holgura. Se estiman dos semanas.

Las 12 h de precisiones del 24/10/2026 exceden las 190 h y elevan la previsión a 202 h, fuera de la tabla base de costos (X.3). Estas horas se omiten en la Figura 6; su cálculo consta en el Anexo III, A.III.3. Su valorización usa el valor horario de X.1 y el factor de conversión de X.3. La absorción efectiva queda sin contrastar por falta de registro horario (VI.1).

### Estimación por tareas

Las 136 h de capacidad técnica estimadas por experiencia (Cohn, 2005) integran especificación, construcción, revisión y verificación en cuatro iteraciones. El reparto asigna 35 h a la iteración 1 (`v1`), 60 h a la iteración 2, 30 h a la iteración 3 y 11 h a la iteración 4 (`RNF-06` y `RNF-07`). Los Should de la iteración 3 se ejecutan solo si los Must liberan horas, y el desglose de las 21 tareas consta en el Anexo III, A.III.11 (Tabla A.III.43).

### Cronograma y dependencias

![Cronograma del proyecto](../figuras/cap-05/figura-cronograma-gantt-v5.png){width="6.2in"}

*Figura 6. Cronograma con dependencias entre tareas consecutivas e hitos de la cadencia, según el Anexo III (Tabla A.III.43). La iteración 1 muestra los incrementos previstos de `v1`. Las barras rayadas representan la fase de cierre estimada. Fuente: elaboración propia sobre el desglose de tareas.*

La ruta crítica enlaza los incrementos 0 a 5 en la primera iteración. En la segunda comprende evaluador, cadena, RF-06/RF-08/RF-09, explicación, vista web, línea de comandos, H-18 y oráculo, y agentes. La tercera enlaza descubrimiento y versión, hallazgos y escenarios completos; la cuarta comprende la estabilización.

La figura omite dos dependencias no consecutivas: núcleo → hallazgos y cadena de reglas → hallazgos. El orden técnico se fundamenta en V.1.

### Cláusula de contingencia

La Tabla 29 posterga tareas hasta liberar 45 h de capacidad técnica y conservar 91 h. El cálculo respecto del presupuesto total consta en el Anexo III, A.III.3.

| **Orden** | **Qué se posterga**                                                                                                       | **Horas liberadas** | **Acumulado** |
|-----------|---------------------------------------------------------------------------------------------------------------------------|---------------------|---------------|
| 1         | Should RF-10, RF-11, RF-12 y RNF-08, sin horas propias; acreditaciones de RNF-06 en Windows 11 y RNF-07, incluidas en estabilización y computadas en el orden 7 | 0 | 0 |
| 2         | Regeneración automática de referencias; se conserva la manual registrada en bitácora | 2                   | 2             |
| 3         | Vista web de permisos; se conserva la decisión por línea de comandos, con incumplimiento de la paridad de RF-02 y RF-03 | 4                   | 6             |
| 4         | Explicación de permisos mediante plantillas y a pedido (RF-02)         | 5                   | 11            |
| 5         | RF-04 · descubrimiento completo, que sale del MVP; se conservan las entradas de archivo de `v1` | 8 | 19 |
| 6         | RF-07 · hallazgos en ambas interfaces (CU-04); sale del MVP y deja incompleta la verificación | 16 | 35 |
| 7         | Estabilización, reducida de 11 h a 1 h                                                                                    | 10                  | 45            |

*Tabla 29. Cláusula de contingencia ante una caída de un tercio de la capacidad técnica. Fuente: elaboración propia sobre el desglose de tareas del Anexo III (Tabla A.III.43).*

Se posterga primero lo ajeno a la medición y al riesgo principal, con los invariantes mínimos del MVP (V.5, Tabla 30). Cada postergación se registra en bitácora y tablero; el orden 6 libera hallazgos dejando OE-3 diferido (Anexo III, A.III.3).

### Reconstrucción declarada de horas desde sesiones de historial y lección aprendida

Durante la ejecución del período técnico se registran los tokens de los agentes, aunque falta un registro horario personal sistemático por tarea. Para dimensionar el desvío efectivo frente a la asignación planificada de la Tabla 28, se construye una reconstrucción declarada posterior a partir de las marcas temporales de los 251 commits del repositorio (del `24/09/2026` al `19/11/2026`). Se agrupan commits consecutivos en sesiones continuas bajo tres ventanas paramétricas (corte por inactividad entre commits y margen de arranque previo al primer commit):

- Escenario conservador (60 min de corte, 30 min de arranque): 92,7 h en 78 sesiones (`31,7 h` en iteración 1, `19,1 h` en iteración 2, `8,2 h` hasta versión congelada, `21,0 h` en iteración 4 hasta `v1.0.0`, `12,7 h` en cierre al `19/11/2026`).

- Escenario intermedio (90 min de corte, 45 min de arranque): 117,4 h en 66 sesiones (`40,9 h` en iteración 1, `23,8 h` en iteración 2, `10,2 h` en iteración 3, `25,5 h` en iteración 4, `17,1 h` en cierre; la suma por etapas difiere en `0,1 h` por redondeo independiente).

- Escenario amplio (120 min de corte, 60 min de arranque): 138,0 h en 60 sesiones (`48,0 h` en iteración 1, `27,1 h` en iteración 2, `11,5 h` en iteración 3, `31,4 h` en iteración 4, `20,0 h` en cierre).

Esta reconstrucción subestima las horas de lectura técnica, entrevistas con la referente, planillas y edición del informe fuera de commits frecuentes. También puede sobreestimar intervalos entre commits con ejecución de agentes y excluye las corridas desatendidas del arnés (X.2; Anexo III, A.III.3) así como el trabajo de la reserva (54 h) ajeno a commits. La comparación toma como referencia 184 h combinadas (136 h técnicas de la Tabla 28 más 48 h de cierre, antes de las 12 h del 24/10 y dentro de 238 h totales con la reserva según X.3). Frente a ese total, el intervalo 92,7 h a 138,0 h confirma el desplazamiento de esfuerzo hacia la estabilización de la cuarta iteración (21,0 h a 31,4 h observadas frente a 11 h previstas).

La consolidación de `2.0.0` queda fuera de esta reconstrucción. Se concentra en dos commits de código. El agrupamiento por sesiones no la mide [DATO PENDIENTE: horas y desembolso de la consolidación de `2.0.0`].

Lección aprendida: en desarrollos asistidos por agentes, el registro automático de tokens mide consumo de cómputo y omite el esfuerzo humano de diseño, revisión y verificación. Todo plan por iteraciones exige registrar las horas reales invertidas al cierre de cada sesión en un archivo versionado junto con cada hito, condición indispensable para juzgar productividad y presupuestos futuros.
