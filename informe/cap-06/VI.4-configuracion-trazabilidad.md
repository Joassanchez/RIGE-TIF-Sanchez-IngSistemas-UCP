## VI.4 · Gestión de la configuración y trazabilidad

Se utiliza una rama por incremento y por tanda de cierre, integrada en `main` mediante uniones locales, sin solicitudes de integración.

Los commits y las etiquetas del período pertenecen al autor.

Las etiquetas `v1`, `v2` y `v3` conservan sus publicaciones. `v1.0.0` identifica la versión final con numeración semántica y la entrega es `v1.0.0+docs.1` (XIII.1), con corrida exitosa n.º 43955620014 (Anexo III, A.III.9). La versión consolidada lleva la etiqueta `v2.0.0` [DATO PENDIENTE: fecha y commit de la etiqueta v2.0.0], y el criterio de numeración consta en XIII.1.

En cada envío al repositorio, la CI controla la integración en Ubuntu 26.04 y Windows; ejecuta OpenCode 1.18.25 sobre los escenarios y compara sus salidas con las referencias registradas, mediante los pasos de IX.3. En Ubuntu suma las pruebas de extremo a extremo en navegador (IX.3.2). Desde el 02/12/2026 corre la prueba diferencial viva contra el binario de OpenCode, y la paridad permanente con `v1.0.0` se ejecuta dentro de `bun test`. Quedan fuera de la CI la comparación de decisiones, el control de cobertura, el análisis sin red con comparación y la medición de RNF-07. La corrida sobre `v2.0.0` corresponde a [DATO PENDIENTE: corrida de la CI sobre la etiqueta v2.0.0]. Las corridas y sus revisiones constan en A.III.9.

El bloqueo de dependencias conserva las versiones instaladas. El archivo de variables de ejemplo contiene valores ilustrativos y carece de credenciales reales; la bitácora se mantiene fuera de Git y se entrega por separado.

La matriz completa consta en el Anexo III, A.III.7, y `bun run cobertura` controla la vinculación de cada criterio con sus pruebas (VI.5). Como cadena ilustrativa completa, el hallazgo técnico H-24 (Anexo III, A.III.7) deriva en RF-02 CA-9. Ese criterio se ejercita en el escenario `v2-ruta-bloqueo` (patrón absoluto defectuoso y control relativo) mediante la prueba de aceptación `src/pruebas/aceptacion/RF-02-CA-9.test.ts`. La prueba se implementa en las revisiones `072cb21`, `21e764c` y `ee7cbf5` de la segunda iteración y verificada en la corrida exitosa n.º 43504990440 sobre `606fb04` el 13/11/2026 (Anexo III, A.III.9).

La asistencia de herramientas, incluida la IA, se declara en la bitácora y en la sección 8 del archivo de lectura.
