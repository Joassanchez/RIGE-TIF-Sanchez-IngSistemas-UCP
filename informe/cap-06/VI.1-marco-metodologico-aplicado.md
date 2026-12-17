## VI.1 · Marco metodológico aplicado

Se aplica el enfoque incremental sin ceremonias establecido en V.1, con hitos fechados cuyos desvíos reúne la Tabla 32. Las tareas de programación parten de una especificación con criterios de aceptación, archivos afectados y pruebas exigidas. El trabajo se desarrolla en una rama por incremento, integrada en `main`.

### VI.1.1 · Ejecución frente al plan

La Tabla 32 contrasta las publicaciones efectivas y las horas con las fechas de la Tabla 24 y la estimación de la Tabla 28, conservadas como referencia del plan (commits en el Anexo III, A.III.3).

| **Hito** | **Cierre previsto** | **Publicación efectiva** | **Desvío** | **Horas estimadas; reconstruidas** | **Motivo** |
|---|---|---|---|---|---|
| `v1` | 01/10/2026 | 15/10/2026 | +14 días | 35 h; 31,7 a 48,0 h | Al hito consta solo el incremento 0; el recorrido vertical se integra el 05/10 y se publica en la Ventana de Mejora y Cumplimiento, con horas de la segunda iteración |
| `v2` | 24/10/2026 | 30/10/2026 | +6 días | 60 h; 19,1 a 27,1 h | Reprogramación por otras obligaciones del cursado |
| `v3` | 07/11/2026 | 03/11/2026 | −4 días | 30 h; 8,2 a 11,5 h | Cierre adelantado dentro de la misma reprogramación |
| Hito 4 · versión congelada | 14/11/2026 | `v1.0.0`, 13/11/2026 | −1 día | 11 h; 21,0 a 31,4 h | Primera publicación el 03/11 (`congelada`, `0df6cb7`), insatisfactoria en el uso propio; se retira el 13/11, única excepción a la regla de no mover lo publicado, y la cuarta iteración se amplía hasta `v1.0.0` |
| Consolidación `2.0.0` | Fuera del plan | 10 al 12/12/2026; etiqueta en XIII.1 | — | Sin estimación; 7,6 a 10,6 h, como cota inferior | Reorganización de la arquitectura y de la web sin requisitos nuevos (Anexo III, D-29) |

*Tabla 32. Entregas planificadas, publicaciones efectivas y horas. Fuente: elaboración propia sobre el historial del repositorio, las Tablas 24 y 28 y la reconstrucción del Anexo III, A.III.2, en sus escenarios conservador y amplio. La Tabla 24 no prevé la consolidación de `2.0.0`.*

La tercera iteración incorpora los cuatro Should condicionados, RF-10, RF-11, RF-12 y RNF-08; la localización de declaraciones, RF-12, se traslada de la segunda a la tercera el 30/10/2026, cambio que la Tabla 24 ya refleja.

La cuarta iteración, prevista en V.1 como «La iteración estabiliza sin incorporar funcionalidad», incorpora consultas y vistas, cambios en la navegación y en la salida por línea de comandos, con alcance resultante en III.3 y III.4. La ampliación parte del uso propio de la versión congelada (XII.2.5) y suma las correcciones de la crítica del 13/11 descrita en VI.3. La revalidación de los cambios posteriores consta en el correo de la referente del 17/11/2026 (Anexo II, A.II.1).

Sin registro horario en vivo por tarea, las horas reconstruidas agrupan en sesiones las marcas temporales de los commits. Entre el 24/09 y el 19/11/2026 suman de `92,7 h` a `138,0 h`, con `12,7 h` a `20,0 h` de la fase de cierre (Anexo III, A.III.2). La referencia comparable es de `184 h`: las 136 h técnicas de la Tabla 28 y las 48 h de la fase de cierre, sin las 54 h de reserva. Los commits del período incluyen también documentación de la reserva; el contraste vale como orden de magnitud. La reconstrucción subestima la lectura técnica, las entrevistas y la edición del informe, ajenas a commits frecuentes, y puede sobreestimar los intervalos con ejecuciones automáticas en curso. Por eso las cifras bajas de las iteraciones 2 y 3 no acreditan un esfuerzo menor; el exceso de la cuarta iteración, de dos a tres veces lo estimado, coincide con su ampliación. Las ejecuciones desatendidas de la línea de base y de la medición final quedan fuera de las `190 h` (X.2; Anexo III, A.III.2).

Las 12 h de precisiones del 24/10/2026 quedan fuera de la referencia de 184 h y de la Figura 6. Sumadas a las 190 h del presupuesto efectivo, elevan la previsión a 202 h, fuera de la tabla base de costos (X.3); su composición consta en el Anexo III, A.III.2, y su absorción efectiva queda sin contrastar. Las horas de `2.0.0` resultan de la misma agrupación por sesiones, aplicada a los dos commits de código del 10 y el 11/12 y a los registros de las sesiones de trabajo hasta el cierre del 12/12/2026 (Anexo III, A.III.2).
