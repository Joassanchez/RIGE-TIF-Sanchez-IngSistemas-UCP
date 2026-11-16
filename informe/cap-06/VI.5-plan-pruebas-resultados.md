## VI.5 · Plan de pruebas y resultados

Las pruebas unitarias acompañan al código de cada paquete. La aceptación comprueba criterios del catálogo en entornos aislados, con copias temporales e inyección del entorno. Las guardas de arquitectura controlan las dependencias del núcleo, el acceso a red y los esquemas de salida. La regresión conserva comportamientos ante los cambios, mientras las salidas nativas de OpenCode 1.18.25 se contrastan con las referencias versionadas.

El inventario propio del manifiesto de `v1.0.0`, del 13/11/2026, comprende 51 escenarios y 22 defectos sembrados, sin retiros respecto del conjunto anterior. Se abandona el corte previsto del 07/11 porque se conserva todo el conjunto; OE-1 a OE-3 se evalúan sobre el manifiesto completo. Se descarta separar base y adiciones al cierre porque esa distinción carece de retiros que resolver (Anexo I, A.I.11).

### Resultados de la verificación de cierre

La verificación propia del 13/11/2026 se ejecuta sobre una copia de `v1.0.0`, con la suite completa y OpenCode 1.18.25. `bun run verificar` termina sin errores en Windows 11 y Ubuntu 26.04, esta última en contenedor. En Windows, `bun test` registra 1661 pruebas aprobadas, cero fallidas, cuatro omitidas y quince pendientes. En Ubuntu se registran 1655 aprobadas, cero fallidas, tres omitidas y veintitrés pendientes (Anexo I, A.I.11).

En Windows se omiten el monitor con `strace` y la resolución del enlace npm de POSIX; en Ubuntu, la prueba de enlace con PowerShell y cmd. En ambas copias extraídas se omiten además dos pruebas del recorrido vertical por `skipIf(!tieneGit)`, al faltar el directorio de Git. Las pendientes corresponden a comparaciones que exigen ejecución en la plataforma de sus capturas. En ambas plataformas coinciden las 37 referencias nativas contrastadas; el control de cobertura informa cero errores sobre los 70 criterios de los 24 requisitos del alcance. Este control acredita la vinculación de pruebas y criterios, sin sustituir su ejecución. La verificación registra el cumplimiento de OE-1 a OE-3 bajo esas condiciones.

La Tabla 38 distingue los resultados de la suite de los procedimientos fuera del CI. «Aprobado en suite» expresa ausencia de fallas en las pruebas ejecutadas y conserva los límites de contraste nativo y de plataforma. La validación de la referente sigue el estado descrito en VI.2.

| Requisito | Criterios | Verificación | Resultado en `v1.0.0` | Límite |
|---|---|---|---|---|
| RF-01 | CA-1 y CA-2 | CI automatizada | Aprobado en suite | Valores incorporados por sustitución contrastados internamente o por resumen, sin exponer contenido |
| RF-02 | CA-1 a CA-9 | CI automatizada | Aprobado en suite | CA-3 usa oráculo derivado, sin ejecución nativa de `task`; CA-9 conserva la salvedad de `apply_patch` descrita debajo |
| RF-03 | CA-1 a CA-5 | CI automatizada | Aprobado en suite | Paridad de datos en los entornos controlados |
| RF-04 | CA-1 y CA-2 | CI automatizada | Aprobado en suite | Vías locales delimitadas en III.4 |
| RF-05 | CA-1 y CA-2 | CI automatizada | Aprobado en suite | Instalación no determinable informada como advertencia |
| RF-06 | CA-1 y CA-2 | CI automatizada | Aprobado en suite | Valores implícitos de OpenCode 1.18.25 |
| RF-07 | CA-1 a CA-5 | CI automatizada | Aprobado en suite | Defectos y controles del manifiesto; salvedad de referencia de `apply_patch` |
| RF-08 | CA-1 a CA-3 | CI automatizada | Aprobado en suite | Formas del comando compuesto delimitadas por el catálogo |
| RF-09 | CA-1 a CA-3 | CI automatizada | Aprobado en suite | Protecciones nativas contrastadas en los escenarios |
| RF-16 | CA-1 a CA-3 | CI automatizada | Aprobado en suite | Agentes de la versión fijada |
| RF-17 | CA-1 a CA-3 | CI automatizada | Aprobado en suite | Persistencia y retención en el almacén propio |
| RNF-01 | CA-1 a CA-3 | CI automatizada | Aprobado en suite | Inventario de copias temporales; almacén propio separado |
| RNF-02 | CA-1 y CA-2 | CI automatizada (valores y cadenas) y comparación de decisiones fuera del CI | Aprobado en suite | Oráculo derivado, captura de `apply_patch` sin regenerar, divergencia aceptada con `core.worktree` y comparaciones de captura pendientes en la otra plataforma |
| RNF-03 | CA-1 a CA-3 | CI automatizada | Aprobado en suite | Dependencias y sustitución por adaptador ficticio |
| RNF-04 | CA-1 a CA-3 | CI automatizada | Aprobado en suite | Marcadores controlados en salidas y archivos de SQLite |
| RNF-05 | CA-1 y CA-2 | Contenedor fuera del CI; controles parciales automatizados | Cumple el procedimiento del 15/11/2026 | Linux, análisis por línea de comandos; monitor sobre escenarios sin error esperado (Anexo I, A.I.11) |
| RNF-09 | CA-1 a CA-3 | CI automatizada | Aprobado en suite | Solicitudes HTTP técnicas al servidor local |
| RNF-10 | CA-1 a CA-3 | CI automatizada | Aprobado en suite | Integridad contra los resúmenes registrados, sin autenticación del origen |

*Tabla 38. Verificación de los dieciocho requisitos Must sobre `v1.0.0`. Fuente: elaboración propia sobre el inventario de cobertura, el manifiesto, las pruebas de aceptación y la verificación del 13/11/2026; RNF-05 incorpora el procedimiento del 15/11/2026 (Anexo I, A.I.11).*

El contraste con `core.worktree` caracteriza una decisión distinta de la nativa y exige la advertencia de detección aproximada. La comparación de decisiones fuera del CI detecta otra salvedad: en `v2-ruta-bloqueo`, la referencia de `apply_patch` conserva «herramienta no ofrecida». El binario ofrece actualmente esa herramienta y produce `deny` y `allow`; la regeneración en la copia acredita coincidencia de RIGE. La referencia del repositorio conserva su estado anterior (Anexo I, A.I.11).

El procedimiento propio de RNF-05 del 15/11/2026 cumple la comparación con y sin red y registra cero conexiones en el monitor de la línea de comandos. Este excluye subcomandos con código de error esperado, que el análisis con `strace` admite solo con código cero; los conteos detallados constan en A.I.11.

La tabla distingue los Should implementados y los límites de portabilidad y rendimiento.

| Requisito | Verificación | Resultado en `v1.0.0` |
|---|---|---|
| RF-10 | CI automatizada, CA-1 a CA-3 | Aprobado en suite |
| RF-11 | CI automatizada, CA-1 | Aprobado en suite |
| RF-12 | CI automatizada, CA-1 y CA-2 | Aprobado en suite |
| RNF-08 | CI automatizada, CA-1 y CA-2 | Aprobado en suite |
| RNF-06 | CA-2 automatizado; apoyo simulado y estático para CA-1 y CA-3 | Sin acreditar CA-1 y CA-3: contraste real entre plataformas e instalación con cuenta común pendientes |
| RNF-07 | Contenedor, diez corridas por consulta sobre `openchamber-doble`, 32 archivos, el 15/11/2026 | Cumple en esa sesión: peor caso de 87,41 ms frente al umbral de 2000 ms, en revisión con la referente |

*Tabla 38 bis. Verificación de los seis requisitos Should sobre `v1.0.0`. Fuente: elaboración propia sobre el inventario de cobertura, las pruebas de aceptación y la medición de RNF-07 del 15/11/2026 (Anexo I, A.I.11).*

El manual de despliegue emplea `bun test`, el mismo comando del recuento de cierre, junto con `verificar` y `cobertura`. Conserva los totales del 10/11; la evidencia del 13/11 sustenta los resultados de este apartado.
