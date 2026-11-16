## XI.3 · Tecnologías emergentes evaluadas

La prueba de necesidad exige identificar qué decisión del dominio utiliza el resultado de la tecnología. Se ponderan únicamente las hipótesis que la superan. La Tabla 55 aplica ese filtro antes de interpretar el índice del Instrumento 37 (Portafolio Digital, punto a).

| Hipótesis | Necesidad del dominio | Evidencia | Decisión del dominio que usa el resultado | ¿Supera la prueba? | Índice | Decisión |
|---|---|---|---|---|---|---|
| H1. Un modelo de lenguaje genera las explicaciones del producto | Comprender la causa de una decisión o hallazgo, ya cubierta por plantillas | Falta un hallazgo o una sesión que acredite una dificultad causada por las plantillas; el núcleo determina el resultado | El modelo solo reescribe la presentación de un resultado resuelto | No, ornamento | Sin ponderar | Se descarta su incorporación; reapertura condicionada en XI.4 |
| H2. Clasificación asistida de notas de versión e incidencias, con confirmación humana y fuera del producto | Seleccionar y ordenar el trabajo de readaptación | Conteo y clasificación propios de las notas de 227 versiones estables de OpenCode, enero a septiembre de 2026: 43 cambios declarados y 23 posibles (Anexo III, A.III.3). Las incidencias tienen un único codificador (Anexo I, A.I.6) | Ejecutar o postergar la intervención trimestral y revisar las versiones candidatas | Sí | 3,40 | Postergar hasta medir ahorro y calidad |

*Tabla 55. Prueba de necesidad y decisión sobre sistemas inteligentes. Fuente: elaboración propia sobre el Instrumento 37; evidencia documental de versiones e incidencias registrada en los Anexos III, A.III.3, y I, A.I.6.*

En H1, las plantillas ya explican la causa que determina el núcleo. La variante remota contradice RNF-05; una variante local que solo redacta agrega variabilidad ante entradas idénticas frente a RF-03. Se conserva la explicación determinista por su necesidad cubierta y su correspondencia con el rastro (Anexo III, D-21).

Para H2 se aplican los pesos de la cátedra. Valor del dominio pesa 25 % y datos, 20 %. Infraestructura, competencias y riesgos pesan 15 % cada uno; costo pesa 10 %. Los puntajes respectivos de valor, datos, infraestructura, competencias, costo y riesgos son 3, 3, 4, 3, 4 y 4. Los fundamentos de cada puntaje corresponden al Instrumento 37 (Portafolio Digital, punto a). Constituyen juicios adoptados en el instrumento; su suma ponderada da 3,40, dentro de la franja de postergar. Un punto adicional en cualquier criterio alcanza la franja de incorporación: la falta de ahorro medido sostiene la postergación.

La activación exige que E-04 identifique lectura y clasificación como parte del exceso de horas. Sobre casos separados de los usados para diseñar la asistencia, se exige ahorro de tiempo sin omitir cambios relevantes y concordancia de un segundo codificador. Los umbrales de ahorro, omisiones y concordancia se fijan antes de medir. La evaluación exige ese segundo codificador, casos separados y una suscripción fuera de RIGE. La práctica registrada en evaluación de clasificadores y concordancia entre codificadores queda por acreditar (Instrumento 37.4). Se exige tratar los nombres de usuario de las incidencias conforme a la Ley N.º 25.326. El costo de la suscripción queda fuera de la base del sostenimiento (X.3).

La suscripción de H2 cuesta USD 240 por año (X.3). Con el valor hora del presupuesto, solo compensa si ahorra alrededor de 42 h anuales, unas 10 h por intervención trimestral, cerca de la mitad de la cota de 22 h. Esa exigencia refuerza la postergación hasta medir.

USD 240/año ÷ USD 5,74/h ≈ 42 h/año; 42 ÷ 4 ≈ 10 h por intervención (X.1).

H2 responde a una necesidad de readaptación del mantenedor de RIGE y resulta ornamental para el desarrollador que consulta su configuración, que permanece ajeno a esa tarea. Se evalúa como apoyo al mantenimiento fuera del producto. Una habilidad o un servidor local mediante el protocolo de contexto de modelos (MCP, por su sigla en inglés) se evalúa como evolución posible para el agente externo de VII.1, sin necesidad acreditada. Constituye una vía de integración, fuera del filtro de tecnologías de la consigna, y se trata en XI.4. El desarrollador que consulta por línea de comandos dispone de su interfaz.

Se descartan geoposicionamiento, gamificación, realidad aumentada e Internet de las cosas por falta de necesidad relevada en la lectura local de archivos de configuración. La ciencia de datos carece de datos de uso para analizar: RIGE opera sin registro de uso ni conexiones salientes por diseño (RNF-05; VII.4). Las notas de versión y las incidencias disponibles ya constituyen la base de H2. `v1.0.0` conserva su arquitectura sin incorporar tecnologías emergentes; el Capítulo IX permanece vigente.
