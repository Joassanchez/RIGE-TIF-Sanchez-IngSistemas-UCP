## VI.4 · Gestión de la configuración y trazabilidad

Un repositorio reúne el código, el catálogo y la documentación versionada. Las ramas de incremento son `inc0-esqueleto`, `v1-recorrido`, `v2-permisos`, `v3-hallazgos` y `v4-estabilizacion`. Las tres primeras se borran tras integrarse. Las tandas posteriores usan `cierre-ae4`, `cierre-src`, `refactor-src` y `mejoras-src`. La incorporación a `main` usa uniones locales; `v4-estabilizacion` y la refactorización entran sin unión separada. El flujo registrado prescinde de solicitudes de integración.

Desde el método por tareas predomina la convención de tipo, ámbito opcional e identificador de tarea. El recuento propio de los 216 asuntos hasta `v1.0.0`, realizado el 16/11/2026, registra 25 excepciones al prefijo de tipo con ámbito opcional. Hay 83 asuntos sin identificador de tarea. Los 216 commits pertenecen a Joaquín Sebastián Sánchez, con tres variantes de nombre. La etiqueta `v1.0.0` y su commit conservan un correo de ejemplo de la configuración local, sin efecto sobre la autoría.

Las etiquetas anotadas `v1`, `v2` y `v3` conservan sus publicaciones. `v1.0.0` identifica la versión final del producto, con numeración semántica; la etiqueta de entrega es `v1.0.0+docs.1` (XIII.1), tras el retiro de la etiqueta congelada descrito en VI.1. Se conserva la denominación de las etiquetas de la cadencia (Anexo III, A.III.3). El criterio de versionado del producto se declara en XIII.1.

En cada envío al repositorio, el CI controla la integración en Ubuntu 26.04 y Windows; ejecuta OpenCode 1.18.25 sobre los escenarios y compara sus salidas con las referencias registradas, mediante los pasos de IX.3. Quedan fuera del CI la comparación de decisiones, el control de cobertura, el análisis sin red con comparación y la medición de RNF-07. Las corridas y sus revisiones constan en A.III.9.

El bloqueo de dependencias conserva las versiones instaladas. El archivo de variables de ejemplo contiene valores ilustrativos y carece de credenciales reales. La bitácora se mantiene fuera de Git y se entrega por separado, como PDF de la carga.

La trazabilidad enlaza evidencia, criterio, escenario y verificación. Por ejemplo, H-24 documenta la evaluación de rutas relativas y fundamenta RF-02, CA-9 (Anexo III, A.III.7). El escenario `v2-ruta-bloqueo` conserva el patrón absoluto defectuoso y su control relativo; el manifiesto registra el defecto sembrado para RF-07. La prueba de aceptación de CA-9 contrasta ambas formas de consulta, decisión y determinante. En la segunda iteración, `072cb21` implementa el objetivo relativo al árbol de trabajo; `21e764c` incorpora el manifiesto y el oráculo de decisiones del binario; `ee7cbf5` ajusta la implementación. Los tres quedan incluidos en `606fb04`, verificado por la corrida exitosa 43504990440 del 13/11/2026 (Anexo III, A.III.9).

La asistencia de herramientas, incluida la IA, se declara en la bitácora y en la sección 8 del archivo de lectura.
