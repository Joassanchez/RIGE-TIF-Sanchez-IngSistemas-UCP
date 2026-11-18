## VI.5 · Plan de pruebas y resultados

Las pruebas unitarias acompañan al código de cada paquete. La aceptación comprueba criterios del catálogo en entornos aislados, con copias temporales e inyección del entorno. Las guardas de arquitectura controlan las dependencias del núcleo, el acceso a red y los esquemas de salida. La regresión conserva comportamientos ante los cambios, mientras las salidas nativas de OpenCode 1.18.25 se contrastan con las referencias versionadas.

El manifiesto de `v1.0.0` comprende 51 escenarios y 22 defectos sembrados, sin retiros; OE-1 a OE-3 se evalúan sobre el conjunto completo (Anexo I, A.I.10).

### Resultados de la verificación de cierre

La verificación propia ejecuta `bun test` y los controles de cierre sobre las revisiones y plataformas de la Tabla 43 (Anexo I, A.I.10).

| Versión | Fecha | Plataforma | Aprobadas | Fallidas | Omitidas | Pendientes |
|---|---|---|---|---|---|---|
| `v1.0.0` | 13/11/2026 | Windows 11 | 1661 | 0 | 4 | 15 |
| `v1.0.0` | 13/11/2026 | Ubuntu 26.04 en contenedor | 1655 | 0 | 3 | 23 |
| `v1.0.0+docs.1` (`4b014df`) | 16/11/2026 | Windows 11 desde una unidad alternativa con temporales 8.3 | 1665 | 0 | 2 | 15 |
| Revisión documental `4846f44` | 16/11/2026 | Ubuntu 26.04 | 1658 | 0 | — | — |

*Tabla 43. Resultados de la suite en las verificaciones de cierre. Fuente: elaboración propia sobre las verificaciones del 13 y el 16/11/2026. La revisión documental `4846f44` registra solo aprobadas y fallidas en Ubuntu 26.04. Las omitidas dependen de la plataforma o de la ausencia del directorio de Git en las copias extraídas, y las pendientes son comparaciones que exigen la plataforma de sus capturas (Anexo I, A.I.10).*

`bun run verificar` termina sin errores y las 37 referencias nativas coinciden en ambas plataformas; la corrida n.º 43955620014 del CI sobre la etiqueta `v1.0.0+docs.1` es exitosa en ambas. `bun run cobertura`, ejecutado solo en Windows 11 el 13/11/2026, informa cero errores sobre 70 criterios de 24 requisitos y acredita su vinculación con las pruebas, sin sustituir su ejecución.

Salvo RNF-02 y RNF-05, los Must se verifican mediante pruebas automatizadas del CI y resultan aprobados en la suite. RNF-02 aprueba en la suite los valores y las cadenas, y su comparación de decisiones, fuera del CI, coincide en `v1.0.0+docs.1`; RNF-05 cumple el procedimiento en contenedor del 15/11/2026. La tabla registra el límite de cada verificación.

| Requisito | Criterios | Límite |
|---|---|---|
| RF-01 | CA-1 y CA-2 | Valores incorporados por sustitución contrastados internamente o por resumen, sin exponer contenido |
| RF-02 | CA-1 a CA-9 | CA-3 usa oráculo derivado, sin ejecución nativa de `task` |
| RF-03 | CA-1 a CA-5 | Paridad de datos en los entornos controlados |
| RF-04 | CA-1 y CA-2 | Vías locales delimitadas en III.4 |
| RF-05 | CA-1 y CA-2 | Instalación no determinable informada como advertencia |
| RF-06 | CA-1 y CA-2 | Valores implícitos de OpenCode 1.18.25 |
| RF-07 | CA-1 a CA-5 | Defectos y controles del manifiesto |
| RF-08 | CA-1 a CA-3 | Formas del comando compuesto delimitadas por el catálogo |
| RF-09 | CA-1 a CA-3 | Protecciones nativas contrastadas en los escenarios |
| RF-16 | CA-1 a CA-3 | Agentes de la versión fijada |
| RF-17 | CA-1 a CA-3 | Persistencia y retención en el almacén propio |
| RNF-01 | CA-1 a CA-3 | Inventario de copias temporales; almacén propio separado |
| RNF-02 | CA-1 y CA-2 | Comparación de decisiones fuera del CI. Oráculo derivado, divergencia aceptada con `core.worktree` y comparaciones de captura pendientes en la otra plataforma |
| RNF-03 | CA-1 a CA-3 | Dependencias y sustitución por adaptador ficticio |
| RNF-04 | CA-1 a CA-3 | Marcadores controlados en salidas y archivos de SQLite |
| RNF-05 | CA-1 y CA-2 | Procedimiento fuera del CI, con controles parciales automatizados. Linux, análisis por línea de comandos; monitor sobre escenarios sin error esperado (Anexo I, A.I.10) |
| RNF-09 | CA-1 a CA-3 | Solicitudes HTTP técnicas al servidor local |
| RNF-10 | CA-1 a CA-3 | Integridad contra los resúmenes registrados, sin autenticación del origen |

*Tabla 44. Verificación de los dieciocho requisitos Must sobre `v1.0.0`. Fuente: elaboración propia sobre el inventario de cobertura, el manifiesto, las pruebas de aceptación y la verificación del 13/11/2026; RNF-05 incorpora el procedimiento del 15/11/2026; la referencia de `apply_patch` incorpora la regeneración de `v1.0.0+docs.1` del 16/11/2026 (Anexo I, A.I.10).*

En la clave de configuración de Git `core.worktree`, la comparación con el oráculo acepta una divergencia conocida respecto de OpenCode y advierte su detección aproximada.

Los Should implementados y los límites de portabilidad y rendimiento se verifican según la Tabla 45.

| Requisito | Verificación | Resultado en `v1.0.0` |
|---|---|---|
| RF-10 | CI automatizada, CA-1 a CA-3 | Aprobado en suite |
| RF-11 | CI automatizada, CA-1 | Aprobado en suite |
| RF-12 | CI automatizada, CA-1 y CA-2 | Aprobado en suite |
| RNF-08 | CI automatizada, CA-1 y CA-2 | Aprobado en suite |
| RNF-06 | CA-2 automatizado; CA-3 en Ubuntu 26.04 mediante el ensayo del manual del 16/11/2026 y en Windows 11 mediante la prueba de un tercero del 17/11/2026 | CA-2 aprobado en suite; CA-3 acreditado en las dos plataformas, con cuenta estándar y sin pedidos de privilegios: Ubuntu 26.04 en el ensayo del 16/11/2026 y Windows 11 en la prueba de un tercero del 17/11/2026; pendiente solo el contraste real entre plataformas de CA-1 |
| RNF-07 | Contenedor, diez corridas por consulta sobre `openchamber-doble`, 32 archivos, el 15/11/2026 | Cumple en esa sesión: peor caso de 87,41 ms en `valores` y 79,24 ms en `permiso` frente al umbral de 2000 ms, confirmado por la referente el 17/11/2026 (R-15). Las consultas `hallazgos` y `--explicar` fuera de la serie de RNF-07, medidos el mismo día en el ensayo de escala (XI.1.2); carga del anfitrión sin controlar |

*Tabla 45. Verificación de los seis requisitos Should sobre `v1.0.0`. Fuente: elaboración propia sobre el inventario de cobertura, las pruebas de aceptación, la medición de RNF-07 del 15/11/2026, el ensayo del manual del 16/11/2026 y la prueba de un tercero del 17/11/2026 para RNF-06 (Anexo I, A.I.10).*
