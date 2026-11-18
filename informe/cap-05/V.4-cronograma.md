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
| Fase de cierre posterior al período (estimación) | 48 h efectivas en las semanas 15 y 16, sujetas a la confirmación de las fechas de la AE4 |

*Tabla 33. Presupuesto de horas-persona del proyecto. Fuente: elaboración propia sobre el Instrumento 24.*

### Asignación por iteración

| **Iteración** | **Días** | **Capacidad efectiva (h)** | **Horas asignadas (h)** | **Diferencia (h)** |
|---|---|---|---|---|
| 1 | 11 | 28 | 35 | +7 |
| 2 | 23 | 59 | 60 | +1 |
| 3 | 13 | 33 | 30 | −3 |
| 4 | 6 | 16 | 11 | −5 |
| **Total** | **53** | **136** | **136** | **0** |

*Tabla 34. Asignación de las horas técnicas por iteración, con la capacidad efectiva y la diferencia. Fuente: elaboración propia sobre el Instrumento 24.*

Nota: el reparto de 136 h entre 53 días redondea la cuarta iteración de 15,4 a 16 h. Excluye los domingos 25/10 y 08/11/2026 entre iteraciones.

Las primeras iteraciones exceden su capacidad en 7 h y 1 h, compensadas por holguras posteriores a sus hitos. El plan prevé el recorrido vertical del v1 en la primera iteración.

La reserva distribuye 14 h para AE2, 20 h para la Ventana de Mejora y Cumplimiento y correcciones de AE1, y 13 h para los Capítulos VI y IX. Asigna 7 h de preparación de la medición final a la iteración 4, según el Instrumento 24. Otras 3 h de preparación integran el cierre (apartado I.3.4).

La fase de cierre conserva 48 h aparte. Asigna 15 h a la medición final y el análisis, incluida su preparación, y 24 h a los capítulos de la AE4. Destina 5 h a la constancia y la demostración, y 4 h a holgura. Se estiman dos semanas, sujetas a las fechas de AE4.

Las 12 h de precisiones del 24/10/2026 exceden las 190 h y elevan la previsión a 202 h, fuera de la tabla base de costos (X.3). Estas horas se omiten en la Figura 6; su cálculo consta en el Anexo III, A.III.3. Su valorización usa el valor horario de X.1 y el factor de conversión de X.3. La absorción efectiva queda sin contrastar por falta de registro horario (VI.1).

### Estimación por tareas

Se estima por experiencia de desarrollo (Cohn, 2005), con horas de especificación, construcción, revisión y verificación.

| **Iteración** | **Tarea**                                                                           | **Requisitos**                              | **Horas** |
|---------------|-------------------------------------------------------------------------------------|---------------------------------------------|-----------|
| 1 | Incremento 0 · Repositorio, integración continua y entorno | Condición (a) de la definición de terminado; RNF-03, RNF-09 | 8 |
| 1 | Incremento 1 · Núcleo: resolución con procedencia (RD-01) | RF-01, RNF-03 | 6 |
| 1 | Incremento 2 · Adaptador: tres entradas, posiciones y primeras referencias | RF-01 | 8 |
| 1 | Incremento 3 · Almacén: esquema, escritura y lectura | RF-17, RNF-01 | 4 |
| 1 | Incremento 4 · Interfaz web y recorrido de punta a punta | RF-01, RF-17 | 5 |
| 1 | Incremento 5 · Archivo de lectura, prueba de clonado y etiqueta v1 | Condición de aceptación del v1 (apartado V.2) | 4 |
|               | **Subtotal de la iteración 1**                                                      |                                             | **35**    |
| 2             | Evaluador de OpenCode, con atribución                 | RF-02, RNF-10                               | 10        |
| 2             | Cadena ordenada y reglas de subagentes (RD-03, RD-05)      | RF-02                                       | 10        |
| 2             | Valores implícitos y reglas nativas                                                 | RF-06                                       | 6         |
| 2             | Comando compuesto y protección nativa desactivada                                   | RF-08, RF-09                                | 8         |
| 2             | Explicación mediante plantillas deterministas                                       | RF-02                                       | 5         |
| 2             | Vista web de consulta de permiso                                                    | RF-02                                       | 4         |
| 2             | Línea de comandos: valores, permisos, esquema versionado y explicación a pedido | RF-03                              | 10        |
| 2             | H-18 y oráculo, con regeneración automática de referencias | RNF-02                   | 4         |
| 2             | Agentes declarados y nativos en ambas interfaces                   | RF-16                                       | 3         |
|               | **Subtotal de la iteración 2**                                                      |                                             | **60**    |
| 3             | Descubrimiento y legibilidad de entradas                       | RF-04                                       | 8         |
| 3             | Advertencia ante una versión distinta                                               | RF-05                                       | 2         |
| 3             | Seis tipos de hallazgo con su explicación                                           | RF-07                                       | 12        |
| 3             | Escenarios completos y verificaciones de seguridad                       | RNF-02, RNF-04, RNF-05                      | 4         |
| 3             | Vista web y salida por línea de comandos de los hallazgos                           | RF-07                                       | 4         |
|               | **Subtotal de la iteración 3**                                                      |                                             | **30**    |
| 4             | Defectos, regresión completa, clonado, archivo de lectura y acreditación de RNF-06 y RNF-07 | Requisitos Must; RNF-06 y RNF-07 | 11        |
|               | **Total de la capacidad técnica efectiva**                                          |                                             | **136**   |

*Tabla 35. Estimación de horas por tarea e iteración. Fuente: elaboración propia.*

Los Should de la iteración 3 se ejecutan solo si los Must liberan horas respecto de su estimación. RNF-06 y RNF-07 integran sus 11 h y se postergan primero si estas se reducen.

### Cronograma y dependencias

![Cronograma del proyecto](../figuras/cap-05/figura-cronograma-gantt-v5.png){width="6.2in"}

*Figura 6. Cronograma con dependencias entre tareas consecutivas e hitos de la cadencia, según la Tabla 35. La iteración 1 muestra los incrementos previstos del v1. Las barras rayadas representan la fase de cierre estimada. Fuente: elaboración propia sobre la Tabla 35.*

La ruta crítica enlaza los incrementos 0 a 5 en la primera iteración. En la segunda comprende evaluador, cadena, RF-06/RF-08/RF-09, explicación, vista web, línea de comandos, H-18 y oráculo, y agentes. La tercera enlaza descubrimiento y versión, hallazgos y escenarios completos; la cuarta comprende la estabilización.

La figura omite dos dependencias no consecutivas: núcleo → hallazgos y cadena de reglas → hallazgos. El orden técnico se fundamenta en V.1.

### Cláusula de contingencia

La Tabla 36 posterga tareas hasta liberar 45 h de capacidad técnica y conservar 91 h. El cálculo respecto del presupuesto total consta en el Anexo III, A.III.3.

| **Orden** | **Qué se posterga**                                                                                                       | **Horas liberadas** | **Acumulado** |
|-----------|---------------------------------------------------------------------------------------------------------------------------|---------------------|---------------|
| 1         | Should RF-10, RF-11, RF-12 y RNF-08, sin horas propias; acreditaciones de RNF-06 en Windows 11 y RNF-07, incluidas en estabilización y computadas en el orden 7 | 0 | 0 |
| 2         | Regeneración automática de referencias; se conserva la manual registrada en bitácora | 2                   | 2             |
| 3         | Vista web de permisos; se conserva la decisión por línea de comandos, con incumplimiento de la paridad de RF-02 y RF-03 | 4                   | 6             |
| 4         | Explicación de permisos mediante plantillas y a pedido (RF-02)         | 5                   | 11            |
| 5         | RF-04 · descubrimiento completo, que sale del MVP; se conservan las entradas de archivo del v1 | 8 | 19 |
| 6         | RF-07 · hallazgos en ambas interfaces (CU-04); sale del MVP y deja incompleta la verificación | 16 | 35 |
| 7         | Estabilización, reducida de 11 h a 1 h                                                                                    | 10                  | 45            |

*Tabla 36. Cláusula de contingencia ante una caída de un tercio de la capacidad técnica. Fuente: elaboración propia sobre la Tabla 35.*

Se posterga primero lo ajeno a la medición y al riesgo principal. Entre esas capacidades, se difiere antes la que menos debilita un objetivo específico. Se redefine el MVP y se actualiza el catálogo: los Must postergados salen del compromiso. La redistribución traslada trabajo a otra iteración si se recupera capacidad. Cada postergación se registra en bitácora y tablero; su efecto consta en el Anexo III, A.III.3.

El orden 6 conserva la consulta de decisión y pierde el diagnóstico de la regla sin efecto: deja OE-3 sin acreditar y la detección sin evaluar. La cobertura se evalúa según I.3.4.

Se conservan en todos los órdenes:

- Trazabilidad del catálogo y ejecutabilidad de cada etiqueta, condiciones de cómputo.

- Fidelidad respecto de OpenCode 1.18.25 (RNF-02), mitigación del riesgo principal.

- La seguridad de RNF-01, RNF-04 y RNF-05.

- Análisis mínimo con advertencia de versión, consulta de valores y permisos (apartado V.5, Tabla 37).

- La decisión de RF-02, incluido CA-9, con RF-06, RF-08 y RF-09; su explicación en prosa queda sujeta al orden 4.

- RF-03 para consultar valores y permisos por línea de comandos, canal de la medición final.

Estas capacidades sostienen la consulta del flujo de valor del apartado IV.3; su verificación completa requiere conservar los hallazgos.
