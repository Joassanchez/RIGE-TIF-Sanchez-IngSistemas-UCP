## XI.3 · Tecnologías emergentes evaluadas

La Tabla 55 aplica la prueba de necesidad del Instrumento 37: solo se pondera la hipótesis cuyo resultado usa una decisión del dominio de RIGE.

| Hipótesis | Necesidad del dominio | Evidencia | Decisión del dominio que usa el resultado | ¿Supera la prueba? | Índice | Decisión |
|---|---|---|---|---|---|---|
| H1. Un modelo de lenguaje genera las explicaciones del producto | Comprender la causa de una decisión o hallazgo, ya cubierta por plantillas | Falta un hallazgo o una sesión que acredite una dificultad causada por las plantillas; el núcleo determina el resultado | El modelo solo reescribe la presentación de un resultado resuelto | No, ornamento | Sin ponderar | No se incorpora (ornamento); reapertura condicionada en la Tabla 57 |
| H2. Clasificación asistida de notas de versión e incidencias, con confirmación humana y fuera del producto | Seleccionar y ordenar el trabajo de readaptación | Conteo y clasificación propios de las notas de 227 versiones estables de OpenCode, enero a septiembre de 2026: 43 cambios declarados y 23 posibles (Anexo III, A.III.3) y 31 incidencias del relevamiento documental (Anexo I, A.I.6) | Ejecutar o postergar la intervención trimestral y revisar las versiones candidatas | Sí | 3,40 | Postergar hasta medir ahorro y calidad |
| Geoposicionamiento, gamificación, realidad aumentada e Internet de las cosas | Ninguna: RIGE lee archivos de configuración locales, sin ubicación, sin tarea repetitiva que motivar, sin espacio físico ni dispositivos | Ninguna | Ninguna | No | Sin ponderar | Descartadas |
| Ciencia de datos | Sin datos de uso: RIGE no registra uso ni hace conexiones salientes (RNF-05) | Ninguna | Ninguna | No | Sin ponderar | Descartada |

*Tabla 55. Prueba de necesidad y decisión sobre sistemas inteligentes. Fuente: elaboración propia sobre el Instrumento 37; evidencia documental de versiones e incidencias registrada en los Anexos III, A.III.3, y I, A.I.6.*

En H1, las plantillas ya explican la causa que determina el núcleo. La variante remota contradice RNF-05; una variante local que solo redacta agrega variabilidad ante entradas idénticas frente a RF-03. Se conserva la explicación determinista por su necesidad cubierta y su correspondencia con el rastro (Anexo III, D-21).

| Criterio | Peso | Puntaje de H2 | Ponderado | Fundamento |
|---|---|---|---|---|
| Valor para el dominio | 25 % | 3 | 0,75 | El ahorro de trabajo de readaptación queda sin medir |
| Disponibilidad y calidad de datos | 20 % | 3 | 0,60 | Las notas de 227 versiones están disponibles y las incidencias tienen un único codificador |
| Requisitos de infraestructura | 15 % | 4 | 0,60 | La suscripción opera fuera de RIGE sin cambiar la arquitectura |
| Competencias del equipo | 15 % | 3 | 0,45 | La evaluación de clasificadores y la concordancia entre codificadores quedan por acreditar |
| Costo total a 24 meses | 10 % | 4 | 0,40 | USD 480 de suscripción en 24 meses (USD 240 por año, X.3), más las horas de confirmación humana y de segundo codificador, sin medir |
| Riesgos éticos, de sesgo y de privacidad | 15 % | 4 | 0,60 | Se exige confirmación humana, tratamiento de nombres de usuario de incidencias según la Ley N.º 25.326 y segundo codificador para el sesgo |
| Índice: 3,40 | 100 % | Suma ponderada | 3,40 | Postergar |

*Tabla 55 bis. Matriz ponderada de H2. Fuente: elaboración propia sobre el Instrumento 37 y la evidencia de la Tabla 55.*

El índice 3,40 cae en la franja de postergar, de 2,50 a 3,49 (Instrumento 37, regla 37.3). La suscripción solo compensa si ahorra unas 42 h por año, al dividir USD 240 por USD 5,74 por hora (X.1). Son unas 10 h por intervención trimestral, cerca de la mitad de la cota de 22 h; por eso se posterga hasta medir. Se activa si E-04 identifica lectura y clasificación como parte del exceso de horas y una evaluación acredita ahorro sin omitir cambios relevantes. Esa evaluación exige casos separados, segundo codificador y umbrales fijados antes.

H2 responde a una necesidad del mantenedor de RIGE y resulta ornamental para el desarrollador que consulta su configuración. Se evalúa como apoyo al mantenimiento, fuera del producto.

`v1.0.0` conserva su arquitectura sin incorporar tecnologías emergentes; el Capítulo IX permanece vigente.
