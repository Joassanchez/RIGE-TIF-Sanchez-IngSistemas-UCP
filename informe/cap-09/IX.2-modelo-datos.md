## IX.2 · Modelo de datos

### IX.2.1 · Del modelo del dominio al almacén

RF-17 exige recuperar una Resolución fechada con los mismos valores, procedencias y Declaraciones desplazadas. Se adopta un modelo híbrido que reparte los conceptos del dominio (III.2) según su soporte:

- Tablas relacionales en SQLite: `proyecto` (Proyecto, identificado por ruta canónica), `resolucion` (Resolución con instante, herramienta, versiones y huella SHA-256 conjunta de Entradas) y `entrada_leida` (Entrada de configuración leída).

- Documento JSON versionado dentro de `resolucion`: agrupa `entradas` (detalle de Entradas), `valores` y `eliminadas` (Elementos, Declaraciones y procedencias) y `noResueltas` (claves que quedan sin resolver, distintas del Hallazgo de Referencia no resuelta). Cada Declaración lleva sus `sustituciones` (tipo, origen y condición, sin contenido literal), y el documento incluye además `contexto` (con `worktree` para reconstruir consultas sin releer el disco) y `reglas` (plantillas de explicación de precedencia). Agente y Regla de permiso se derivan al leer el documento.

- Cálculo en vivo sin persistir en SQLite: Hallazgos y posibles credenciales literales sobre el Proyecto actual.

Desde Gestión de Bases de Datos, el esquema impone sus invariantes en el motor: claves foráneas con borrado en cascada, restricciones de dominio sobre huellas y documentos, e índices por Proyecto e instante y por huella. La Figura 8 muestra el esquema completo (guiones en el Anexo I, A.I.10). Los disparadores bloquean actualizaciones sobre `resolucion` y `entrada_leida` para preservar la inmutabilidad histórica de cada instantánea guardada.

![](../figuras/cap-09/figura-modelo-datos-v2.png)

*Figura 8. Modelo de datos del almacén: tablas, claves y multiplicidades. Fuente: elaboración propia sobre los guiones de esquema del almacén.*

### IX.2.2 · Ciclo de vida y versionado

El acceso al almacén queda acotado por operación. Solo la ruta `POST` de la API web escribe Resoluciones al analizar, y el comando `esquema` crea la base. Los comandos `servir`, `comparar`, `recientes` y `estado` consultan el almacén, mientras las seis consultas de Proyecto por CLI resuelven en memoria sin abrir SQLite. En `v1.0.0`, versión medida, la web guarda la Resolución al resolver mediante `GET`, con verificación de origen; `2.0.0` traslada la escritura a `POST` (Anexo III, D-29). El caso de uso de análisis lee las Entradas actuales y reutiliza la última Resolución del Proyecto si coinciden la huella SHA-256 conjunta y la serialización canónica del documento completo. En otro caso inserta una nueva Resolución. Comparar el documento completo detecta cambios en la instalación de OpenCode con las mismas Entradas, como una versión que pasa a no determinada al salir del `PATH`. La comparación canónica conserva el orden de los arreglos y prescinde del orden de propiedades en los objetos.

El almacén omite el contenido que incorporan las sustituciones y el texto de las variables de entorno que constituyen Entradas. En cambio, guarda los valores resueltos, incluidas las credenciales escritas en forma literal (IX.3.1). Las variables de entorno que ubican un Archivo de configuración entran a la huella mediante las Entradas halladas. `OPENCODE_CONFIG_CONTENT` y `OPENCODE_PERMISSION` constituyen Entradas de configuración que aportan la huella de su contenido al conjunto sin guardar su texto. Las Sustituciones aportan únicamente tipo, origen y condición al documento y a la huella conjunta.

La retención conserva las últimas 20 Resoluciones por Proyecto. En la transacción de guardado se eliminan las restantes según su orden de alta, con independencia del reloj del sistema. La comparación entre dos Resoluciones guardadas del mismo Proyecto informa cambios de valor y procedencia por Agente y clave.

El esquema del almacén y el formato del documento llevan versión 2, con numeraciones independientes de RIGE y del esquema de salida. El esquema y el formato 2 son idénticos en `v1.0.0` y `2.0.0`, sin migración. El comando `esquema` aplica los guiones en forma explícita e idempotente. Las operaciones de almacén rechazan esquemas o documentos incompatibles sin migración automática; `estado` por CLI informa esa situación sin crear la base.

Para servir lecturas reiteradas de Resoluciones guardadas en la sesión web, la capa `aplicacion` mantiene un caché LRU en memoria con hasta cinco Resoluciones leídas, por identificador. El análisis lee igualmente las Entradas, y este caché es distinto del caché por resumen de entradas, descartado; su efecto en los tiempos se mide en E-02 (XI.2). Cada guardado invalida las lecturas en caché de ese Proyecto después de confirmar la escritura y la rotación, para impedir que sirva Resoluciones eliminadas por la retención. Los parámetros de SQLite constan en el Anexo III, A.III.2.

### IX.2.3 · Alternativas descartadas

Se descarta persistir respuestas particulares porque pierden la Resolución recuperable del dominio. El modelo relacional completo duplica la estructura del dominio y exige migraciones ante cambios del rastro; el híbrido cede consultas de Elementos en SQL y exige versionar el documento. Como `dominio` ignora la persistencia (IX.1.1), el documento JSON versionado evita acoplar tablas relacionales a OpenCode; incorporar un segundo adaptador sobre el mismo Proyecto exige diferenciar la herramienta en la retención, la deduplicación, los listados y la comparación (XI.1.3).

Se descartan un número de versión único, que acoplaría el contrato de salida CLI a cambios del almacén, y persistir las consultas de Proyecto por CLI, que introduciría bloqueos ante invocaciones paralelas de agentes (IX.3.3). Queda descartado igual el caché por resumen de entradas en reemplazo del análisis directo en disco. El límite de 20 Resoluciones procede de RF-17 CA-3, validado con la referente; se descartan la retención ilimitada por su crecimiento y la retención por antigüedad porque deja sin acotar el volumen por Proyecto (Anexo III, A.III.2).
