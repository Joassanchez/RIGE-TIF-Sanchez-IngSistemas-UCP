## IX.2 · Modelo de datos

### IX.2.1 · Del modelo del dominio al almacén

RF-17 exige recuperar una Resolución fechada con los mismos valores, procedencias y Declaraciones desplazadas. Se aplican contenidos de bases de datos en el modelo híbrido, la transacción de guardado y la retención. Se adopta un modelo híbrido: Proyecto, Resolución y Entrada de configuración leída ocupan tablas; el resto se representa en el documento JSON. La especialización de Agente corresponde al modelo del dominio (III.2).

- Proyecto → `proyecto`; Resolución → `resolucion` y su documento.

- Entrada de configuración leída → `entrada_leida` y `entradas`.

- Elemento → `valores`; Agente se deriva al leer.

- Declaración y procedencia → rastros de `valores` y `eliminadas`; referencias pendientes → `noResueltas`.

- Sustitución → `sustituciones` de las declaraciones.

- Contexto → `contexto`; plantillas explicativas → `reglas`. Regla de permiso se deriva al leer.

- Hallazgo → cálculo en vivo sobre el proyecto actual.

La ruta canónica identifica al Proyecto, cada Resolución registra instante, herramienta, versiones y resumen de Entradas, y el árbol de trabajo se guarda en `contexto.parametros.worktree` para reconstruir consultas guardadas sin releer archivos. La Figura 8 muestra tablas, claves, restricciones SQL e índices del esquema (guiones en el Anexo I, A.I.10).

![](../figuras/cap-09/figura-modelo-datos-v2.png)

*Figura 8. Modelo de datos del almacén: tablas, claves y multiplicidades. Fuente: elaboración propia sobre los guiones de esquema del almacén.*

Los disparadores rechazan actualizaciones de Resoluciones y Entradas leídas; cada entrada admite las condiciones `observada`, `no_observada`, `definida` o `no_definida` (restringida en ejecución a las tres primeras).

### IX.2.2 · Ciclo de vida y versionado

Solo la web guarda Resoluciones al analizar; `comparar` y `recientes` leen las guardadas. La web analiza las Entradas actuales y reutiliza la última Resolución del Proyecto si coinciden el resumen y la serialización canónica del documento completo. En otro caso guarda una nueva. Comparar el documento completo contempla cambios en la instalación de OpenCode detectada con las mismas entradas. Por ejemplo, si OpenCode deja de estar en el `PATH`, la versión pasa a no determinada. La comparación canónica conserva el orden de arreglos y prescinde del orden de propiedades de objetos.

La retención conserva las últimas 20 Resoluciones por Proyecto. En la transacción de guardado se eliminan las restantes, ordenadas por instante y, ante empate, por identificador, de mayor a menor. La comparación entre dos Resoluciones guardadas del mismo Proyecto informa cambios de valor y procedencia por Agente y clave.

Las variables que ubican una vía inciden a través de las Entradas de archivo halladas. `OPENCODE_CONFIG_CONTENT` y `OPENCODE_PERMISSION` constituyen Entradas: aportan la huella de su contenido al resumen conjunto, con resumen individual nulo. Las sustituciones aportan tipo, origen y condición, sin contenido, al documento y al resumen conjunto.

El esquema del almacén y el formato del documento tienen versión 2, con numeraciones independientes de RIGE y del esquema de salida. Se descarta un número de versión único para aislar el contrato de salida que consumen los agentes frente a cambios internos del almacén (Anexo III, A.III.3). `bun run esquema` aplica los guiones explícitamente y es idempotente. Los documentos anteriores requieren repetir el análisis.

Además de `esquema`, las operaciones que usan el almacén son `servir`, `comparar`, `recientes` y `estado`. Las tres primeras abren y verifican el almacén; ante un esquema ausente o incompatible devuelven `almacen-sin-esquema`. La lectura también rechaza documentos de formato incompatible. `estado` por CLI consulta existencia y esquema sin crear la base; si falta el esquema informa `versionEsquema: null` y termina con código 0.

Las seis consultas de proyecto por CLI resuelven en memoria y prescinden del almacén; se descarta persistirlas en SQLite para evitar bloqueos y latencia ante invocaciones paralelas de agentes. En las operaciones de almacén, SQLite activa claves foráneas y concurrencia en modo WAL, que admite lectores simultáneos con la escritura web. Además, `secure_delete = ON` sobrescribe con ceros los documentos JSON eliminados al rotar la retención, como resguardo adicional ante eventuales valores literales declarados (III.4; XI.5.1).

### IX.2.3 · Alternativas descartadas

Se descarta persistir respuestas particulares porque pierden la Resolución recuperable del dominio. El modelo relacional completo duplica la estructura del núcleo y exige migraciones ante cambios del rastro; el híbrido cede consultas de Elementos en SQL y exige versionar el documento (Anexo III, A.III.3). Este diseño responde al aislamiento de `nucleo` (IX.1.1): como el núcleo ignora la persistencia, `rige` serializa el documento JSON versionado sin acoplar tablas relacionales a OpenCode ni condicionar un segundo adaptador. A su vez, la clave por ruta canónica y la retención acotan el historial a resoluciones por proyecto y mantienen fuera las relaciones entre elementos diferidas en `RF-13` (III.4; XI.4).

El límite de retención procede de RF-17 CA-3, validado con la referente. Se descartan la retención ilimitada por su crecimiento y la retención por antigüedad porque deja sin acotar el volumen por Proyecto (Anexo III, A.III.3).
