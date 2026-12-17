## X.5 · Otros recursos

### Licencias de terceros

Las licencias y avisos del código de terceros, junto con la licencia MIT propia, incorporada en la versión 2.0.0, constan en IX.4.

### Capacitación

El plan supone experiencia previa en TypeScript y aprovecha el estudio de OpenCode del relevamiento (Anexo I, A.I.1). Se supone que el aprendizaje de Bun, contenedores, WSL y herramientas de medición se absorbe en las tareas que los emplean, sin horas propias de capacitación. El aprendizaje de React y de la automatización del navegador en `2.0.0` sigue el mismo supuesto. La ejecución contradice ese supuesto en OpenCode: el tiempo que exige comprender su configuración demora catorce días la primera versión (XII.2.4).

### Migración de datos

RIGE consulta las entradas de configuración en su lugar y conserva solo sus resoluciones en el almacén propio. La práctica de consulta que RIGE reemplaza carece de datos previos que trasladar. Por eso se presupuestan cero horas de migración. `2.0.0` conserva el esquema del almacén de `v1.0.0`.

### Soporte posterior al período

Las cotas de readaptación, de 4 a 22 h por intervención, son estimaciones sobre la planificación de V.4. La construcción carece de registro horario en vivo y su reconstrucción por sesiones vale como orden de magnitud (VI.1); la readaptación futura conserva el carácter de supuesto. La cota baja regenera y verifica el oráculo (4 h); la alta suma adaptador (8 h) y evaluador (10 h), con valorización en el Anexo III, A.III.2, y punto de equilibrio en X.3. Las 22 h se limitan a esos componentes porque se supone que los cambios de OpenCode conservan los contratos de las interfaces y del almacén. Si una versión modifica esos contratos, la intervención supera la cota de 22 h y exige recalcular el presupuesto de readaptación o conservar la versión 1.18.25 (E-04, XI.2). La cota excluye la web y la API de `2.0.0`, cuyo mantenimiento queda sin estimar.
