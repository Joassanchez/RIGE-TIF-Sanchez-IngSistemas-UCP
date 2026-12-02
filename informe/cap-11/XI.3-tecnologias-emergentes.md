## XI.3 · Tecnologías emergentes evaluadas

La Tabla 53 aplica la prueba de necesidad del Instrumento 37: solo se pondera la hipótesis cuyo resultado usa una decisión del dominio de RIGE.

| **Hipótesis** | **Necesidad del dominio** | **Evidencia** | **Decisión del dominio que usa el resultado** | **¿Supera la prueba?** | **Índice** | **Decisión** |
|---|---|---|---|---|---|---|
| H1. Un modelo de lenguaje genera las explicaciones del producto | Comprender la causa de una decisión o hallazgo, ya cubierta por plantillas | Falta un hallazgo o una sesión que acredite una dificultad causada por las plantillas; el núcleo determina el resultado | El modelo solo reescribe la presentación de un resultado resuelto | No, ornamento | Sin ponderar | Se descarta (ornamento); reapertura condicionada en el Anexo III, Tabla A.III.47 |
| H2. Clasificación asistida de notas de versión e incidencias, con confirmación humana y fuera del producto | Seleccionar y ordenar el trabajo de readaptación | Conteo y clasificación propios de las notas de 227 versiones estables de OpenCode, enero a septiembre de 2026: 43 cambios declarados y 23 posibles (Anexo III, A.III.3) y 31 incidencias del relevamiento documental (Anexo I, A.I.6) | Ejecutar o postergar la intervención trimestral y revisar las versiones candidatas | Sí | 3,40 | Postergar hasta medir ahorro y calidad |
| Geoposicionamiento, gamificación, realidad aumentada e Internet de las cosas | Ninguna: RIGE lee archivos de configuración locales, sin ubicación, sin tarea repetitiva que motivar, sin espacio físico ni dispositivos | Ninguna | Ninguna | No | Sin ponderar | Descartadas |
| Ciencia de datos | Sin datos de uso: RIGE prescinde de registrar el uso y de realizar conexiones salientes (RNF-05) | Ninguna | Ninguna | No | Sin ponderar | Descartada |

*Tabla 53. Prueba de necesidad y decisión sobre las tecnologías emergentes evaluadas. Fuente: elaboración propia.*

En H1, las plantillas ya explican la causa que determina el núcleo. La variante remota contradice RNF-05; una variante local que solo redacta agrega variabilidad ante entradas idénticas frente a RF-03. Se conserva la explicación determinista por su necesidad cubierta y su correspondencia con el rastro (Anexo III, D-21). La Tabla 54 detalla la matriz ponderada de H2.

| **Criterio** | **Peso** | **Puntaje de H2** | **Ponderado** | **Fundamento** |
|---|---|---|---|---|
| Valor para el dominio | 25 % | 3 | 0,75 | El ahorro de trabajo de readaptación queda sin medir |
| Disponibilidad y calidad de datos | 20 % | 3 | 0,60 | Las notas de 227 versiones están disponibles y las incidencias tienen un único codificador |
| Requisitos de infraestructura | 15 % | 4 | 0,60 | La suscripción opera fuera de RIGE sin cambiar la arquitectura |
| Competencias del equipo | 15 % | 3 | 0,45 | La evaluación de clasificadores y la concordancia entre codificadores quedan por acreditar |
| Costo total a 24 meses | 10 % | 4 | 0,40 | USD 480 de suscripción en 24 meses (USD 240 por año, X.3), más las horas de confirmación humana y de segundo codificador, sin medir |
| Riesgos éticos, de sesgo y de privacidad | 15 % | 4 | 0,60 | Se exige confirmación humana, tratamiento de nombres de usuario de incidencias (Ley N.º 25.326, 2000) y segundo codificador para el sesgo |
| Índice: 3,40 | 100 % | Suma ponderada | 3,40 | Postergar |

*Tabla 54. Matriz ponderada de H2. Fuente: elaboración propia sobre el Instrumento 37 y la evidencia de la Tabla 53.*

El índice 3,40 cae en la franja de postergar, de 2,50 a 3,49 (Instrumento 37, regla 37.3), a 0,10 del corte de 3,50 y sensible a un punto adicional en cualquier criterio. La suscripción solo compensa si ahorra unas 42 h por año, al dividir USD 240 por USD 5,74 por hora (X.1), cerca de 10 h por intervención trimestral sobre la cota de 22 h. Ante la falta de medición de ese ahorro, H2 se posterga y se activa si E-04 ubica la lectura y clasificación dentro del exceso de horas. Desde Sistemas Inteligentes, su validación exige evaluar el clasificador sobre casos separados, controlar omisiones de cambios relevantes y medir el acuerdo entre codificadores con umbrales previos.

H2 responde a una necesidad del mantenedor de RIGE y resulta ornamental para el desarrollador que consulta su configuración. Se evalúa como apoyo al mantenimiento, fuera del producto.

`v1.0.0` conserva su arquitectura sin incorporar tecnologías emergentes; el Capítulo IX permanece vigente.
