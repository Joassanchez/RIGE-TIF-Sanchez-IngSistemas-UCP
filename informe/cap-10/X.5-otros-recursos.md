## X.5 · Otros recursos

### Licencias de terceros

La copia de OpenCode conserva su licencia MIT y avisos en `vendor/`. React y react-dom, compilados en la web, conservan su licencia MIT; sus avisos acompañan la publicación (IX.4). La licencia MIT propia de RIGE se incorpora al publicar tras la aprobación del TIF. Las obligaciones de terceros constan en IX.4. Los servicios y suscripciones se declaran en X.4.

### Capacitación

El plan supone experiencia previa en TypeScript y aprovecha el estudio de OpenCode del relevamiento (Anexo I, A.I.3). Se supone que el aprendizaje de Bun, contenedores, WSL y herramientas de medición se absorbe en las tareas que los emplean, sin horas propias de capacitación (apartado V.4). El aprendizaje de React y de la automatización del navegador en `2.0.0` sigue el mismo supuesto.

### Migración de datos

RIGE consulta las entradas de configuración en su lugar y conserva solo sus resoluciones en el almacén propio. La práctica de consulta que RIGE reemplaza carece de datos previos que trasladar. Por eso se presupuestan cero horas de migración. `2.0.0` conserva el esquema del almacén de `v1.0.0`.

### Soporte posterior al período

La readaptación es OPEX posterior: sus cotas de 4 a 22 h por intervención son estimaciones sobre la planificación de V.4. La construcción queda sin contraste horario por falta de registro (VI.1); la readaptación futura conserva el carácter de supuesto. La cota baja regenera y verifica el oráculo (4 h); la alta suma adaptador (8 h) y evaluador (10 h), con valorización y punto de equilibrio en X.3. Las 22 h se limitan a esos componentes porque se supone que los cambios de OpenCode conservan los contratos de las interfaces y del almacén. Si una versión modifica esos contratos, la intervención supera la cota de 22 h y exige recalcular el presupuesto de readaptación o conservar la versión 1.18.25 (E-04, XI.2). La cota excluye la web y la API de `2.0.0`, cuyo mantenimiento queda sin estimar (X.3).
