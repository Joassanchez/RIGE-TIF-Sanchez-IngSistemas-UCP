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

La ruta canónica identifica al Proyecto. Cada Resolución registra instante, herramienta, versiones de la herramienta y de RIGE, resumen de Entradas y formato del documento. El árbol de trabajo se guarda en `contexto.parametros.worktree`, sin columna propia, para reconstruir consultas guardadas de permisos y reglas. Las consultas guardadas recuperan el documento y derivan sus respuestas sin releer las Entradas. La Figura 8 muestra las tablas, claves y multiplicidades.

![](../figuras/cap-09/figura-modelo-datos-v2.png)

*Figura 8. Modelo de datos del almacén: tablas, claves y multiplicidades. Fuente: elaboración propia sobre los guiones de esquema del almacén.*

Los guiones establecen las siguientes restricciones (registro de la evidencia, Anexo I, A.I.10):

- Proyecto y Resolución tienen claves primarias enteras; la ruta del Proyecto es obligatoria y única.

- Cada Resolución pertenece a un Proyecto y cada Entrada leída, a una Resolución, con borrado en cascada.

- El resumen del conjunto contiene 64 caracteres hexadecimales y el documento debe ser JSON válido.

- La clave de Entrada leída combina Resolución y orden. Su vía es obligatoria y distinta del texto vacío; la referencia es obligatoria.

- La condición admite `observada`, `no_observada`, `definida` o `no_definida`; la resolución en ejecución emite solo las tres primeras. El resumen individual admite un valor solo para `observada`.

Los índices ordenan por Proyecto e instante y por resumen de Entradas. Los disparadores rechazan actualizaciones de Resoluciones y Entradas leídas. Estas últimas registran su condición, mientras las consultas recuperan las entradas del documento JSON.

### IX.2.2 · Ciclo de vida y versionado

Solo la web guarda Resoluciones al analizar; `comparar` y `recientes` leen las guardadas. La web analiza las Entradas actuales y reutiliza la última Resolución del Proyecto si coinciden el resumen y la serialización canónica del documento completo. En otro caso guarda una nueva. Comparar el documento completo contempla cambios en la instalación de OpenCode detectada con las mismas entradas. Por ejemplo, si OpenCode deja de estar en el `PATH`, la versión pasa a no determinada. La comparación canónica conserva el orden de arreglos y prescinde del orden de propiedades de objetos.

La retención conserva las últimas 20 Resoluciones por Proyecto. En la transacción de guardado se eliminan las restantes, ordenadas por instante y, ante empate, por identificador, de mayor a menor. La comparación entre dos Resoluciones guardadas del mismo Proyecto informa cambios de valor y procedencia por Agente y clave.

Las variables que ubican una vía inciden a través de las Entradas de archivo halladas. `OPENCODE_CONFIG_CONTENT` y `OPENCODE_PERMISSION` constituyen Entradas: aportan la huella de su contenido al resumen conjunto, con resumen individual nulo. Las sustituciones aportan tipo, origen y condición, sin contenido, al documento y al resumen conjunto.

El esquema del almacén y el formato del documento tienen versión 2, con numeraciones independientes de RIGE y del esquema de salida. Se descarta un número de versión único para que un cambio interno del almacén no altere el contrato de salida que consumen los agentes (Anexo III, A.III.3). `bun run esquema` aplica los guiones explícitamente y es idempotente. Los documentos anteriores requieren repetir el análisis.

Las operaciones que usan el almacén son `servir`, `comparar`, `recientes` y `estado`. Las tres primeras abren y verifican el almacén; ante un esquema ausente o incompatible devuelven `almacen-sin-esquema`. La lectura también rechaza documentos de formato incompatible. `estado` por CLI consulta existencia y esquema sin crear la base; si falta el esquema informa `versionEsquema: null` y termina con código 0.

Las seis consultas de proyecto por CLI resuelven en memoria, sin abrir ni verificar el almacén. SQLite activa claves foráneas, escritura anticipada y `secure_delete = ON`; este último sobrescribe con ceros los documentos JSON eliminados al rotar la retención, como defensa adicional sobre eventuales valores literales declarados respecto del resguardo de IX.1.1.

### IX.2.3 · Alternativas descartadas

Se descarta persistir respuestas particulares porque pierden la Resolución recuperable del dominio. El modelo relacional completo duplica la estructura del núcleo y exige migraciones ante cambios del rastro; el híbrido cede consultas de Elementos en SQL y exige versionar el documento (Anexo III, A.III.3).

El límite de retención procede de RF-17 CA-3, validado con la referente. Se descartan la retención ilimitada por su crecimiento y la retención por antigüedad porque tampoco acota el volumen por Proyecto (Anexo III, A.III.3).
