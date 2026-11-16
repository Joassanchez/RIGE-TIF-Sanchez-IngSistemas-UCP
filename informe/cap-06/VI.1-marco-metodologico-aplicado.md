## VI.1 · Marco metodológico aplicado

Se aplica el enfoque incremental con definición de terminado y corte por fecha, sin ceremonias, establecido en V.1. Cada tarea parte de una especificación que delimita los criterios de aceptación, los archivos afectados y las pruebas exigidas. El trabajo se desarrolla en una rama por incremento o tanda, se verifica después de cada tarea y se integra en la rama principal.

El seguimiento opera como control de cambios frente a una línea de base conservada de fechas, alcance comprometido y Should condicionados. La definición de terminado actúa como aseguramiento de calidad.

### Ejecución frente al plan

Las publicaciones efectivas se contrastan con las fechas de la Tabla 29, conservadas como línea de base. Al 01/10/2026 consta únicamente el incremento 0; el recorrido vertical se integra el 05/10. La etiqueta `v1` se publica el 15/10, durante la Ventana de Mejora y Cumplimiento, con catorce días de atraso (Anexo III, A.III.4).

La publicación de `v2` corresponde al 30/10, seis días después del cierre previsto. `v3` se publica el 03/11, cuatro días antes; la revisión `0df6cb7` se publica ese día como versión congelada, once días antes del cierre previsto. La versión final `v1.0.0`, revisión `606fb04`, se publica el 13/11, con un día de adelanto. Las fechas de `v2`, `v3` y la versión congelada se ajustan a otras evaluaciones del cursado, sin motivo técnico (Anexo III, A.III.4).

El cierre de la tercera iteración incorpora los cuatro Should condicionados: RF-10, RF-11, RF-12 y RNF-08. La localización de declaraciones, RF-12, se traslada de la segunda a la tercera el 30/10/2026. La liberación de horas de los Must, condición para ejecutar esos Should en V.4, queda sin constatación registrada.

Entre el 09 y el 13/11, la cuarta iteración corrige defectos y amplía el alcance. Las correcciones de fidelidad con OpenCode y los nuevos escenarios de la revisión externa del 13/11 caben en la estabilización prevista; la revisión se cuantifica en VI.3. Las capacidades nuevas exceden el plan: se agregan consultas y vistas, junto con cambios en la navegación y en la salida por línea de comandos; el alcance resultante consta en III.3. Sus límites se precisan en III.4. RNF-06, de prioridad Should, queda sin acreditar en esa iteración.

La versión congelada resulta insatisfactoria en el uso propio y se amplía con ese uso y con la revisión externa del 13/11. Se descarta conservarla como entrega final y se retira su etiqueta (Anexo III, A.III.4). Los cambios posteriores requieren revalidación con la referente, mediante los registros R-17 a R-22 (Anexo II, A.II.1). La constancia conjunta permanece pendiente (apartado II.6.2).

### Actividad registrada y límites de dedicación

La dedicación real por iteración queda sin registro horario. El recuento propio del 16/11/2026 usa el historial completo hasta `v1.0.0`, entre el 24/09 y el 13/11, con conteo de commits por tramo y de fechas de autor distintas. Hasta `v1` se cuentan 84 commits en doce días con actividad; hasta `v2`, otros 43 en nueve días. De `v2` a `v3` se cuentan 19 en tres días; hasta la versión congelada, otros siete en un día. Desde esa revisión hasta `v1.0.0` se cuentan 63 en diez días. El total es de 216 commits; los días de distintos tramos pueden coincidir. De ese total, 136 modifican el código de `src/`; el resto corresponde a informe, gestión y medición.

Este indicador registra actividad y carece de equivalencia con horas trabajadas. La falta de registro horario impide contrastar la construcción con las horas estimadas por tarea en la Tabla 34 de V.4. La absorción de las 12 h de precisiones del 24/10 queda sin registro; su imputación permanece abierta.

La contingencia permanece sin activación, aunque el traslado de 7 h supera su umbral de 6 h y el recorrido vertical se absorbe en la segunda iteración. Las 18 h sin cobertura definida conservan ese límite al quedar la cláusula sin aplicar (Anexo III, A.III.3).

La ausencia de registro horario deja indeterminado si el equilibrio de capacidad se logra por mayor dedicación, por eficiencia o por compresión de la estabilización. La evaluación de la cláusula ante el atraso de `v1` queda sin constancia.

Las ejecuciones desatendidas de la línea de base y de la medición final quedan fuera de las 190 h y del cómputo de dedicación. La suma propia de las franjas activas de las seis tandas del 20 y el 21/10/2026 da 12 h 39 min de ejecución de la línea de base (Anexo I, A.I.2). Las marcas registradas de la medición final son parciales y carecen de total acumulado en su informe de verificación (Anexo I, A.I.11). La valorización de X.3 conserva las 190 h presupuestadas en X.1, por falta de registro horario para recalcularla. El tablero enlazado en A.III.4 refleja lo comprometido y lo entregado hasta `v1.0.0`.
