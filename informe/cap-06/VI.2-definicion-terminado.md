## VI.2 · Definición de terminado aplicada

Las condiciones (a) a (d) de V.1 se aplican mediante la integración del código, la ejecución de criterios de aceptación, la actualización documental y el registro de decisiones. En las tareas con especificación previa, la prueba precede a la implementación y el mensaje del commit registra su falla inicial y su aprobación, junto con el resultado de la suite y de `bun run verificar`. Los commits iniciales y los de gestión o medición carecen de esa evidencia.

La integración continua comprueba el código en Ubuntu 26.04 y Windows. La verificación de cierre sobre `v1.0.0` acredita el análisis estático y la suite completa en Windows 11 y Ubuntu 26.04; sus resultados se detallan en VI.5. El catálogo y el archivo de lectura reciben las actualizaciones de comportamiento, mientras la bitácora conserva el fundamento de las decisiones.

La aplicación presenta excepciones documentadas. La etiqueta `v3` carece de corrida exitosa propia; la registrada corresponde a una revisión posterior (Anexo III, A.III.9). La bitácora contiene entradas del 05/10, del 14/10 y del tramo del 19/10 al 04/11 reconstruidas el 05/11/2026 y rotuladas como tales. Las demás entradas previas al 16/10 provienen de la bitácora de la AE2. Desde el 09/11, las tareas dedicadas solo a agregar pruebas registran el estado inicial real, sin forzar una falla artificial.

Las excepciones documentales del archivo de lectura y del manual de `v1.0.0`, incluidos los marcadores, las expresiones de versión, los códigos de salida y la afirmación de RNF-06, se corrigen en `v1.0.0+docs.1`, con el mismo código (XIII.1).

Seis Must conservan la condición de «terminados» con criterios provisionales y quedan pendientes de validación en III.5. Las precisiones por requisito constan en A.III.6. La bitácora registra el seguimiento de la prueba de humo del manual sobre una copia limpia del repositorio el 09/11/2026. Esa prueba antecede a los cambios de línea de comandos, web y manual del 10 al 13/11.
