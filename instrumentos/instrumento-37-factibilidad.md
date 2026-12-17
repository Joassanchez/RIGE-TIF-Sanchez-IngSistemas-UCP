# Instrumento 37 · Evaluación de factibilidad tecnológica con criterios ponderados

*Momento de aplicación: Clase 27, 12/11/2026. Destino: Capítulo XI, tecnologías emergentes evaluadas; Capítulo IX si la tecnología se incorpora. Portafolio AE4, punto (a).*

Proyecto: RIGE. Base de cada afirmación: [D] dato del repositorio; [G] conocimiento general de ingeniería; [S] suposición. La evidencia se identifica en el registro del Anexo I, A.I.10.

## 37.1 · Prueba de necesidad

| Pregunta | Hipótesis 1 | Hipótesis 2 |
|---|---|---|
| Tecnología y evolución propuesta | Sistemas inteligentes: un modelo de lenguaje genera la explicación de las decisiones de permiso y de los hallazgos, como alternativa a las plantillas deterministas | Sistemas inteligentes, fuera del producto: un modelo de lenguaje clasifica cada nota de versión e incidencia de OpenCode por tipo de cambio (configuración, permisos, agentes u otro) y devuelve una lista de versiones candidatas. Se confirma cada clasificación antes de decidir |
| ¿Qué necesidad del dominio resuelve? | Ninguna verificable. La explicación por plantillas responde el motivo del resultado (I.6) y la referente la valida (III.4, L-13) | Decidir qué versión amerita una intervención de readaptación. El conteo y la clasificación propios de notas de enero a septiembre de 2026 cubren 227 versiones estables, con 43 cambios confirmados y 23 posibles (II.3.4; Anexo I, A.I.4) |
| ¿Qué evidencia la acredita? (hallazgo, dato, validación) | No. El repositorio carece de un hallazgo, una medición o una validación que muestre que las plantillas impiden comprender o corregir una regla | Sí. Cadencia y conteo: II.3.4 y A.I.4. Clasificación propia de 31 incidencias del relevamiento documental del 17/09/2026, por título y con un único codificador, declarada como límite: Anexo I, A.I.4. Costo de 4 a 22 h por intervención (estimado): X.5. Poder del proveedor: IV.3. Acredita la necesidad de decidir; el ahorro de la técnica frente a la lectura manual sigue como hipótesis, porque el costo de clasificar a mano carece de medición |
| ¿Qué decisión del dominio usaría el resultado? | Ninguna: la decisión de permiso y el hallazgo los determina el núcleo; el modelo solo reescribiría su presentación | Si la intervención del trimestre se ejecuta o se posterga, y en qué orden se revisan las versiones candidatas (E-04 del Instrumento 39) |
| ¿Supera la prueba de necesidad? | No: ornamento. No se pondera | Sí |

### Hipótesis 1, fundamento del descarte

La necesidad cubierta por las plantillas fundamenta el descarte actual de H1.

En la variante remota, RNF-05 descarta la conexión a un modelo remoto (III.5, RNF-05).

En la variante que decide o reinterpreta, la decisión de permiso y el hallazgo corresponden al núcleo. La explicación conserva su correspondencia con el rastro (Anexo III, D-17).

El modelo local solo redacta sobre el rastro ya resuelto. La variante conserva RNF-05 y el resultado del núcleo. Queda en pie su costo: agrega variabilidad ante entradas idénticas, frente a RF-03 y L-13, sin beneficio que la compense. Es la variante que la condición de reapertura admite.

H1 permanece fuera del producto (Instrumento 36, 36.3). La reapertura exige una sesión registrada que documente que las plantillas impiden corregir una regla. El modelo debe operar en forma local, con el resultado determinado por el núcleo.


### Otras tecnologías de la consigna

| Tecnología | Motivo del descarte |
|---|---|
| Geoposicionamiento | RIGE lee archivos locales; el relevamiento carece de una necesidad de ubicación |
| Gamificación | Falta una tarea repetitiva cuya motivación requiera ese recurso |
| Realidad aumentada | Falta un espacio físico que intervenga en la consulta de configuración |
| Internet de las cosas | Los dispositivos quedan fuera del dominio relevado |
| Ciencia de datos | Faltan datos de uso: RIGE no registra uso ni hace conexiones salientes (RNF-05) |

La integración con el agente permanece postergada, con las condiciones de 36.3 del Instrumento 36.

## 37.2 · Matriz ponderada

Los pesos de la cátedra se conservan sin ajuste. Los puntajes constituyen juicio adoptado el 05/11/2026; Competencias y Costo se cierran ese día con la sensibilidad a la vista. Un punto adicional en cualquiera de ambos cambia la franja de decisión. H1 queda sin puntuar por la prueba de necesidad.

| Criterio | Peso (%) | Qué se evalúa | H1 (1-5) | H1 × peso | H2 (1-5) | H2 × peso |
|---|---:|---|---:|---:|---:|---:|
| 1 · Valor para el dominio | 25 | Magnitud del problema que resuelve y beneficio medible | — | — | 3 | 75 |
| 2 · Disponibilidad y calidad de datos | 20 | Existencia de los datos que la técnica necesita, en cantidad y calidad | — | — | 3 | 60 |
| 3 · Requisitos de infraestructura | 15 | Cómputo, almacenamiento, conectividad y compatibilidad con la arquitectura actual | — | — | 4 | 60 |
| 4 · Competencias del equipo | 15 | Dominio actual de la técnica por parte del equipo | — | — | 3 | 45 |
| 5 · Costo total a 24 meses | 10 | Licencias, servicios y horas de trabajo | — | — | 4 | 40 |
| 6 · Riesgos éticos, de sesgo y de privacidad | 15 | Ley N.º 25.326, sesgo de los datos, explicabilidad de la decisión | — | — | 4 | 60 |
| Total | 100 | Índice = suma de (peso × puntaje) ÷ 100 | — | Sin índice | | 340 ÷ 100 = 3,40 |

Cuenta de H2. 75 + 60 + 60 + 45 + 40 + 60 = 340; 340 ÷ 100 = 3,40.

### Fundamento de cada puntaje

| Criterio | Puntaje | Fundamento | Base |
|---|---:|---|---|
| Valor | 3 | El ahorro de trabajo de readaptación queda sin medir. El costo anual presupuestado es USD 530,88 a 531,06 (X.3). La comparación mide horas de clasificación frente a la lectura manual | [D] X.3; [S] magnitud de la reducción, sin medir |
| Datos | 3 | Las notas de 227 versiones del conteo propio de enero a septiembre de 2026 están disponibles. El relevamiento documental del 17/09/2026 incluye 31 de 46 incidencias candidatas, clasificadas por título con un único codificador, sin concordancia medida | [D] A.I.4 |
| Infraestructura | 4 | Corre fuera del producto y deja intacta la arquitectura local (RNF-05). Requiere conexión solo en esa tarea de desarrollo | [D] RNF-05; [S] sin medir el cómputo |
| Competencias | 3 | La evaluación de clasificadores y la concordancia entre codificadores quedan por acreditar. Un 4 requiere práctica registrada en esas tareas | [D] XI.3; [S] nivel |
| Costo | 4 | Sin licencia nueva. Una suscripción de USD 20 por mes suma USD 480 a 24 meses (USD 240 por año, X.3). Se agregan horas de confirmación humana y de segundo codificador, sin medir; esa incógnita impide puntuar 5 | [D] X.3; [S] puntaje |
| Riesgos | 4 | Datos públicos, sin datos del relevamiento con la referente. Se exige confirmación humana, tratamiento de nombres de usuario según la Ley N.º 25.326 y segundo codificador para contrastar el sesgo | [D] A.I.4; [G] |

## 37.3 · Regla de decisión

| Índice | Decisión |
|---|---|
| 3,50 o más, y ningún criterio en 1 | Incorporar: al sistema, si el alcance lo permite, o al horizonte «Próximo» de la hoja de ruta |
| De 2,50 a 3,49 | Postergar con condición de activación explícita (Instrumento 36, apartado 36.3) |
| Menos de 2,50, o algún criterio en 1 | Descartar, con el motivo escrito |

### Resultado

H1 es ornamento y queda sin ponderar, con reapertura condicionada en 36.3. H2 alcanza 3,40, dentro de la franja de postergar y sin criterios en 1.

Su activación exige todas las condiciones siguientes.

| Condición | Comprobación requerida |
|---|---|
| Causa del exceso de horas | E-04 identifica lectura y clasificación de notas como parte del exceso |
| Ahorro y calidad | Casos separados de los empleados para diseñarla; ahorro total frente a lectura manual, sin omitir cambios relevantes |
| Referencia contrastada | Segundo codificador y concordancia con las etiquetas de referencia |
| Umbrales previos | Antes de medir se fijan ahorro mínimo, cambios omitidos admitidos y concordancia exigida |

### Robustez de la decisión

| Criterio | Puntaje + 1 | Índice | Puntaje − 1 | Índice |
|---|---:|---:|---:|---:|
| Valor | 4 | 3,65 | 2 | 3,15 |
| Datos | 4 | 3,60 | 2 | 3,20 |
| Infraestructura | 5 | 3,55 | 3 | 3,25 |
| Competencias | 4 | 3,55 | 2 | 3,25 |
| Costo | 5 | 3,50 | 3 | 3,30 |
| Riesgos | 5 | 3,55 | 3 | 3,25 |

Subir cualquier criterio un punto lleva el índice a 3,50 o más; bajar cualquiera lo mantiene en la franja de postergar. El índice excluye descartar y deja sin separar con solidez postergar de incorporar. La decisión de postergar se sostiene en la falta de medición del ahorro. Los datos que resuelven la duda son los de la condición de activación.

Lo que enseña el criterio más débil. La condición ataca el Valor y los Datos: mide el ahorro en horas y mejora las etiquetas. La evolución arranca, si se activa, como apoyo a la lectura de notas con confirmación humana, sin modelo entrenado.

## 37.4 · Requisitos que la tecnología impone

Corresponde a la Hipótesis 2, la única que supera la prueba de necesidad.

| Dimensión | Qué exige | Cómo se satisface o qué falta |
|---|---|---|
| Datos | Notas de versión e incidencias de OpenCode, con etiquetas confiables por tipo de cambio | Existen notas de 227 versiones del conteo propio de enero a septiembre de 2026 (II.3.4; Anexo I, A.I.4). El relevamiento documental del 17/09/2026 incluye 31 de 46 incidencias candidatas, clasificadas por título con un único codificador (Anexo I, A.I.4). Falta un segundo codificador, una muestra con concordancia y casos separados para comparar con la lectura manual |
| Infraestructura | Acceso a un modelo o a un entorno de cómputo durante la tarea, fuera de la distribución de RIGE | Una suscripción de USD 20 por mes suma USD 480 a 24 meses (USD 240 por año, X.3). Se agregan las horas de confirmación humana y de segundo codificador, sin medir. RIGE conserva RNF-05 porque la tarea queda fuera del producto |
| Competencias del equipo | Diseño de la evaluación, métricas de clasificación y concordancia entre codificadores | Articulación con Sistemas Inteligentes. Falta práctica registrada en concordancia y evaluación de clasificadores (37.2, Competencias) |
| Consideraciones éticas, de sesgo y de privacidad | Datos públicos; sin datos personales del relevamiento (Ley N.º 25.326); declaración del uso de la herramienta; revisión humana de cada decisión | La tarea usa fuentes públicas, con datos del relevamiento con la referente excluidos. Falta tratar los nombres de usuario según la Ley N.º 25.326 y contrastar el sesgo con segundo codificador |

La suscripción compensa si ahorra unas 42 h al año, al dividir USD 240 por USD 5,74 por hora (X.1). Son unas 10 h por intervención trimestral, cerca de la mitad de la cota de 22 h (XI.3).
