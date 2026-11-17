## VI.4 · Gestión de la configuración y trazabilidad

Se utiliza una rama por incremento y por tanda de cierre, integrada en `main` mediante uniones locales, sin solicitudes de integración.

Los commits del período pertenecen al autor; la etiqueta `v1.0.0` y su commit llevan su nombre con un correo de ejemplo de la configuración local, sin efecto sobre la autoría.

Las etiquetas `v1`, `v2` y `v3` conservan sus publicaciones. `v1.0.0` identifica la versión final con numeración semántica y la entrega es `v1.0.0+docs.1` (XIII.1), con corrida exitosa n.º 43955620014 (Anexo III, A.III.9).

En cada envío al repositorio, el CI controla la integración en Ubuntu 26.04 y Windows; ejecuta OpenCode 1.18.25 sobre los escenarios y compara sus salidas con las referencias registradas, mediante los pasos de IX.3. Quedan fuera del CI la comparación de decisiones, el control de cobertura, el análisis sin red con comparación y la medición de RNF-07. Las corridas y sus revisiones constan en A.III.9.

El bloqueo de dependencias conserva las versiones instaladas. El archivo de variables de ejemplo contiene valores ilustrativos y carece de credenciales reales; la bitácora se mantiene fuera de Git y se entrega por separado.

La matriz completa consta en el Anexo III, A.III.7, y `bun run cobertura` controla la vinculación de cada criterio con sus pruebas (VI.5). La Tabla 37 ter muestra la cadena de un criterio.

| Evidencia | Requisito y criterio | Escenario | Prueba de aceptación | Implementación | Verificación |
|---|---|---|---|---|---|
| H-24 (Anexo III, A.III.7) | RF-02, CA-9 | `v2-ruta-bloqueo`, con el patrón absoluto defectuoso y su control relativo; defecto sembrado para RF-07 en el manifiesto | `src/pruebas/aceptacion/RF-02-CA-9.test.ts`: contraste de ambas formas de consulta, decisión y determinante | `072cb21`, `21e764c`, `ee7cbf5` (segunda iteración) | `606fb04`, corrida exitosa n.º 43504990440 del 13/11/2026 (Anexo III, A.III.9) |

*Tabla 37 ter. Trazabilidad de la consulta de rutas. Fuente: elaboración propia.*

La asistencia de herramientas, incluida la IA, se declara en la bitácora y en la sección 8 del archivo de lectura.
