## VI.1 · Marco metodológico aplicado

Se aplica el enfoque incremental con corte por fecha y sin ceremonias establecido en V.1. Cada tarea parte de una especificación con criterios de aceptación, archivos afectados y pruebas exigidas. El trabajo se desarrolla en una rama por incremento, integrada en `main`.

### Ejecución frente al plan

La Tabla 32 contrasta las publicaciones efectivas con las fechas de la Tabla 24, conservadas como línea de base (commits en el Anexo III, A.III.4).

| **Hito** | **Cierre previsto** | **Publicación efectiva** | **Desvío** | **Motivo** |
|---|---|---|---|---|
| `v1` | 01/10/2026 | 15/10/2026 | +14 días | Al hito consta el incremento 0; recorrido vertical integrado el 05/10 y publicado en la Ventana de Mejora y Cumplimiento; el desvío se absorbe con horas de la segunda iteración |
| `v2` | 24/10/2026 | 30/10/2026 | +6 días | Ajuste a otras evaluaciones del cursado, sin motivo técnico |
| `v3` | 07/11/2026 | 03/11/2026 | −4 días | Ajuste a otras evaluaciones del cursado, sin motivo técnico |
| Hito 4: primera etiqueta (versión congelada, retirada el 13/11) | 14/11/2026 | 03/11/2026 | −11 días | Ajuste a otras evaluaciones del cursado, sin motivo técnico |
| Hito 4: versión final `v1.0.0` | 14/11/2026 | 13/11/2026 | −1 día | Versión congelada insatisfactoria en el uso propio; se amplía la cuarta iteración |
| Consolidación `2.0.0` | Fuera del plan | Código del 10 al 12/12/2026; etiqueta en VI.4 | — | Reorganización de la arquitectura y de la web sin requisitos nuevos (ADR-118; V.1) |

*Tabla 32. Entregas planificadas y publicaciones efectivas. Fuente: elaboración propia sobre el historial del repositorio y la Tabla 24, que no prevé la consolidación de `2.0.0`.*

En el plano documental, la instancia de la AE3 (29/10/2026) consiste en un parcial teórico individual sin entrega de `v2` ni de los borradores de los Capítulos VI y IX, que se consolidan al cierre.

La tercera iteración incorpora los cuatro Should condicionados, RF-10, RF-11, RF-12 y RNF-08; la localización de declaraciones, RF-12, se traslada de la segunda a la tercera el 30/10/2026. La condición de V.4, ejecutarlos solo si los Must liberan horas, queda sin constatación por falta de registro horario.

La cuarta iteración, prevista en V.1 como «La iteración estabiliza sin incorporar funcionalidad», incorpora consultas y vistas, cambios en la navegación y en la salida por línea de comandos, con alcance resultante en III.3 y III.4. El desvío responde a la versión congelada insatisfactoria en el uso propio y a la crítica del 13/11 descrita en VI.3 (detalle en el Anexo I, A.I.10).

Se retira la etiqueta congelada. La revalidación de los cambios posteriores se obtiene por correo de la referente del 17/11/2026 (Anexo II, A.II.1), mientras el aviso de posible credencial solicitado se incorpora en `2.0.0` (XI.4, Tabla 62). La constancia firmada correspondiente queda posterior a la entrega (apartado II.6.2).

Sin registro horario en vivo por tarea, el contraste con la Tabla A.III.43 del Anexo III emplea la reconstrucción declarada desde las sesiones de historial (V.4). La misma reconstrucción rige el umbral de activación de la cláusula de contingencia: `45 h` técnicas frente a `63 h` sobre las `190 h` del período (Anexo III, A.III.3). Arroja de `92,7 h` a `138,0 h` en tres ventanas temporales, frente a `184 h` planificadas de trabajo técnico y cierre. Esas `184 h` suman `136 h` técnicas y `48 h` de cierre, dentro de `238 h` totales con las `54 h` de reserva (X.3). El esfuerzo real se concentra en la cuarta iteración, con `21,0 h` a `31,4 h` observadas frente a `11 h` previstas. Las ejecuciones desatendidas de la línea de base y de la medición final quedan fuera de las `190 h` de X.3, y la medición del 14/11/2026 conserva la duración sin consolidar (Anexo I, A.I.8 y A.I.10). La consolidación de `2.0.0` queda fuera de esa reconstrucción (V.4).
