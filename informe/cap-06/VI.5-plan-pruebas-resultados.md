## VI.5 · Plan de pruebas y resultados

Las pruebas unitarias acompañan al código de cada paquete. La aceptación comprueba criterios del catálogo en entornos aislados, con copias temporales e inyección del entorno. Las guardas de arquitectura controlan las dependencias del núcleo, el acceso a red y los esquemas de salida. La regresión conserva comportamientos ante los cambios, mientras las salidas nativas de OpenCode 1.18.25 se contrastan con las referencias versionadas.

El inventario propio del manifiesto de `v1.0.0`, del 13/11/2026, comprende 51 escenarios y 22 defectos sembrados, sin retiros respecto del conjunto anterior. Se abandona el corte previsto del 07/11 porque se conserva todo el conjunto; OE-1 a OE-3 se evalúan sobre el manifiesto completo. Se descarta separar base y adiciones al cierre porque esa distinción carece de retiros que resolver (Anexo I, A.I.11).

### Resultados de la verificación de cierre

La verificación propia del 13/11/2026 se ejecuta sobre una copia de `v1.0.0`, con la suite completa y OpenCode 1.18.25. `bun run verificar` termina sin errores en Windows 11 y Ubuntu 26.04, esta última en contenedor. En Windows, `bun test` registra 1661 pruebas aprobadas, cero fallidas, cuatro omitidas y quince pendientes. En Ubuntu se registran 1655 aprobadas, cero fallidas, tres omitidas y veintitrés pendientes (Anexo I, A.I.11).

En Windows se omiten el monitor con `strace` y la resolución del enlace npm de POSIX; en Ubuntu, la prueba de enlace con PowerShell y cmd. En ambas copias extraídas se omiten además dos pruebas del recorrido vertical por `skipIf(!tieneGit)`, al faltar el directorio de Git. Las pendientes corresponden a comparaciones que exigen ejecución en la plataforma de sus capturas. En ambas plataformas coinciden las 37 referencias nativas contrastadas. El control `bun run cobertura`, ejecutado solo en Windows 11 el 13/11/2026, informa cero errores sobre los 70 criterios de los 24 requisitos del alcance. Este control acredita la vinculación de pruebas y criterios, sin sustituir su ejecución. La verificación registra el cumplimiento de OE-1 a OE-3 bajo esas condiciones.

La verificación del 16/11/2026 sobre `4b014df`, de `v1.0.0+docs.1`, registra en Windows 11 1665 pruebas aprobadas, dos omitidas, quince pendientes y cero fallidas con `bun test`; `verificar` termina con código 0. Se ejecuta desde una unidad alternativa con temporales 8.3, que reproduce las condiciones que causan fallas en el CI de Windows. En Ubuntu 26.04, la verificación de la revisión documental `4846f44`, del 16/11/2026, registra 1658 aprobadas y cero fallidas. La corrida n.º 43955620014 del CI sobre la etiqueta resulta exitosa en ambas plataformas (Anexo III, A.III.9).

La Tabla 38 distingue los resultados de la suite de los procedimientos fuera del CI. «Aprobado en suite» expresa ausencia de fallas en las pruebas ejecutadas y conserva los límites de contraste nativo y de plataforma. La validación de la referente sigue el estado descrito en VI.2.

| Requisito | Criterios | Verificación | Resultado en `v1.0.0` | Límite |
|---|---|---|---|---|
| RF-01 | CA-1 y CA-2 | CI automatizada | Aprobado en suite | Valores incorporados por sustitución contrastados internamente o por resumen, sin exponer contenido |
| RF-02 | CA-1 a CA-9 | CI automatizada | Aprobado en suite | CA-3 usa oráculo derivado, sin ejecución nativa de `task` |
| RF-03 | CA-1 a CA-5 | CI automatizada | Aprobado en suite | Paridad de datos en los entornos controlados |
| RF-04 | CA-1 y CA-2 | CI automatizada | Aprobado en suite | Vías locales delimitadas en III.4 |
| RF-05 | CA-1 y CA-2 | CI automatizada | Aprobado en suite | Instalación no determinable informada como advertencia |
| RF-06 | CA-1 y CA-2 | CI automatizada | Aprobado en suite | Valores implícitos de OpenCode 1.18.25 |
| RF-07 | CA-1 a CA-5 | CI automatizada | Aprobado en suite | Defectos y controles del manifiesto |
| RF-08 | CA-1 a CA-3 | CI automatizada | Aprobado en suite | Formas del comando compuesto delimitadas por el catálogo |
| RF-09 | CA-1 a CA-3 | CI automatizada | Aprobado en suite | Protecciones nativas contrastadas en los escenarios |
| RF-16 | CA-1 a CA-3 | CI automatizada | Aprobado en suite | Agentes de la versión fijada |
| RF-17 | CA-1 a CA-3 | CI automatizada | Aprobado en suite | Persistencia y retención en el almacén propio |
| RNF-01 | CA-1 a CA-3 | CI automatizada | Aprobado en suite | Inventario de copias temporales; almacén propio separado |
| RNF-02 | CA-1 y CA-2 | CI automatizada (valores y cadenas) y comparación de decisiones fuera del CI | Aprobado en suite | Oráculo derivado, divergencia aceptada con `core.worktree` y comparaciones de captura pendientes en la otra plataforma |
| RNF-03 | CA-1 a CA-3 | CI automatizada | Aprobado en suite | Dependencias y sustitución por adaptador ficticio |
| RNF-04 | CA-1 a CA-3 | CI automatizada | Aprobado en suite | Marcadores controlados en salidas y archivos de SQLite |
| RNF-05 | CA-1 y CA-2 | Contenedor fuera del CI; controles parciales automatizados | Cumple el procedimiento del 15/11/2026 | Linux, análisis por línea de comandos; monitor sobre escenarios sin error esperado (Anexo I, A.I.11) |
| RNF-09 | CA-1 a CA-3 | CI automatizada | Aprobado en suite | Solicitudes HTTP técnicas al servidor local |
| RNF-10 | CA-1 a CA-3 | CI automatizada | Aprobado en suite | Integridad contra los resúmenes registrados, sin autenticación del origen |

*Tabla 38. Verificación de los dieciocho requisitos Must sobre `v1.0.0`. Fuente: elaboración propia sobre el inventario de cobertura, el manifiesto, las pruebas de aceptación y la verificación del 13/11/2026; RNF-05 incorpora el procedimiento del 15/11/2026; la referencia de `apply_patch` incorpora la regeneración de `v1.0.0+docs.1` del 16/11/2026 (Anexo I, A.I.11).*

El contraste con `core.worktree` caracteriza una decisión distinta de la nativa y exige la advertencia de detección aproximada. La salvedad de `apply_patch` identificada en la verificación del 13/11 corresponde a la referencia anterior (Anexo I, A.I.11). En `v1.0.0+docs.1` se regenera con OpenCode 1.18.25 la referencia de `v2-ruta-bloqueo`; las 37 referencias nativas y la comparación de decisiones coinciden, incluida `apply_patch` (XIII.1; Anexo III, A.III.9).

El procedimiento propio de RNF-05 del 15/11/2026 cumple la comparación con y sin red y registra cero conexiones en el monitor de la línea de comandos. Este excluye subcomandos con código de error esperado, que el análisis con `strace` admite solo con código cero; los conteos detallados constan en A.I.11.

La tabla distingue los Should implementados y los límites de portabilidad y rendimiento.

| Requisito | Verificación | Resultado en `v1.0.0` |
|---|---|---|
| RF-10 | CI automatizada, CA-1 a CA-3 | Aprobado en suite |
| RF-11 | CI automatizada, CA-1 | Aprobado en suite |
| RF-12 | CI automatizada, CA-1 y CA-2 | Aprobado en suite |
| RNF-08 | CI automatizada, CA-1 y CA-2 | Aprobado en suite |
| RNF-06 | CA-2 automatizado; CA-3 en Ubuntu 26.04 mediante el ensayo del manual del 16/11/2026 | Mitad Linux de CA-3 acreditada: instalación de Bun y RIGE, ejecución y suite con cuenta sin privilegios; pendientes CA-3 en Windows 11 con cuenta común y el contraste entre plataformas de CA-1 |
| RNF-07 | Contenedor, diez corridas por consulta sobre `openchamber-doble`, 32 archivos, el 15/11/2026 | Cumple en esa sesión: peor caso de 87,41 ms frente al umbral de 2000 ms, en revisión con la referente |

*Tabla 38 bis. Verificación de los seis requisitos Should sobre `v1.0.0`. Fuente: elaboración propia sobre el inventario de cobertura, las pruebas de aceptación y la medición de RNF-07 del 15/11/2026 y el ensayo del manual del 16/11/2026 para RNF-06 (Anexo I, A.I.11).*

El manual de despliegue de la versión entregada `v1.0.0+docs.1` emplea `bun test`, el mismo comando del recuento de cierre, junto con `verificar` y `cobertura`. Consigna el recuento de `v1.0.0+docs.1` en Windows 11 y conserva el del ensayo sobre `v1.0.0` en Ubuntu 26.04. Los resultados del 13/11 corresponden a la verificación de la versión medida `v1.0.0`.
