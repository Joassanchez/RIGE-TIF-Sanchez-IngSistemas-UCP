# Manual de despliegue de RIGE

## 1. Propósito y versión

RIGE resuelve y explica la configuración efectiva y su procedencia para **OpenCode 1.18.25**. Es local y de solo lectura sobre las entradas: únicamente guarda resoluciones en su almacén SQLite propio. La etiqueta de entrega `v1.0.0+docs.1` corrige la documentación y una referencia de prueba de `v1.0.0`, con el mismo código y la misma versión de producto, RIGE **1.0.0**. La medición final se realizó sobre `v1.0.0`.

## 2. Requisitos previos

Plataformas: **Windows 11** y **Ubuntu 26.04**, esta última de referencia. Runtime: **Bun 1.3.14**. Desarrollo: **TypeScript 7.0.2** y **`@types/bun` 1.3.14**, instalados por `bun install` desde el lock. Motor: **SQLite 3.53.0**, incorporado en Bun, sin servidor de base de datos externo.

Instalar Git y mantenerlo en `PATH`: RIGE busca su ejecutable y descubre el árbol leyendo `.git`, sin ejecutar Git. Su ausencia cambia el descubrimiento y declara `git-no-encontrado`. La instalación de OpenCode 1.18.25 es opcional para usar las referencias nativas; las demostraciones siguientes anteponen una instalación ficticia identificada como tal, que RIGE solo lee y nunca ejecuta. Sin OpenCode detectable, el producto advierte `version-no-determinada`.

Los requisitos del sistema los instala un administrador: `curl`, `unzip` y `git` con `sudo` en Ubuntu, y Git para Windows. Bun se instala en el espacio del usuario; la instalación de RIGE y su ejecución no requieren privilegios administrativos. En Ubuntu 26.04, la instalación y la ejecución se comprobaron con una cuenta sin privilegios administrativos (ensayo del 16/11/2026); en Windows 11 esa comprobación está pendiente (RNF-06).

En Ubuntu, el administrador instala primero los requisitos; luego el usuario instala Bun sin `sudo`:

```bash
sudo apt-get update
sudo apt-get install -y curl unzip git
curl -fsSL https://bun.sh/install | bash -s "bun-v1.3.14"
```

En Windows 11, un administrador instala Git para Windows; luego el usuario instala Bun en su propio espacio, desde PowerShell:

```powershell
iex "& {$(irm https://bun.sh/install.ps1)} -Version 1.3.14"
```

Abrir una terminal nueva y comprobar:

```bash
git --version
bun --version
bun -e "import { Database } from 'bun:sqlite'; console.log(new Database(':memory:').query('select sqlite_version() as v').get().v)"
```

Se espera una versión de Git instalada, `1.3.14` y `3.53.0`, respectivamente. La instalación necesita Internet; el análisis de RIGE no.

## 3. Obtención del código

Desde una carpeta del usuario, en Bash o PowerShell.

Mientras el repositorio sea privado, el clonado requiere una cuenta con acceso. En Windows, clonar en una carpeta de ruta corta, como `C:\Users\<usuario>\Documents`, o ejecutar antes `git config --global core.longpaths true`: el repositorio contiene rutas de hasta 168 caracteres.

```bash
git clone https://github.com/Joassanchez/RIGE-TIF-Sanchez-IngSistemas-UCP.git
cd RIGE-TIF-Sanchez-IngSistemas-UCP
git checkout v1.0.0+docs.1
cd src
bun install --frozen-lockfile
```

Cada comando termina con código **0**. Los pasos restantes parten de `src/`.

## 4. Configuración

Copiar `rige.env.example` a `rige.env`:

```bash
cp rige.env.example rige.env
```

En PowerShell:

```powershell
Copy-Item rige.env.example rige.env
```

Solo `RIGE_PUERTO` y `RIGE_ALMACEN` son asignaciones admitidas en ese archivo; otra clave da `configuracion-invalida`. Los demás ejemplos permanecen **comentados** y, si hacen falta, se establecen en la consola. No crear `.env`. La precedencia de la configuración propia es **entorno → `rige.env` → valores predeterminados** (un valor vacío permite pasar al nivel siguiente). No se admiten comillas en los valores del archivo.

| Variable | Significado y lugar de configuración | Ejemplo |
|---|---|---|
| `RIGE_PUERTO` | Archivo o consola; entero 1–65535, predeterminado 4747 | `4747` |
| `RIGE_ALMACEN` | Archivo o consola; directorio, no archivo. Vacío: LOCALAPPDATA/rige en Windows; XDG_DATA_HOME/rige o HOME/.local/share/rige en Linux | `/tmp/rige-demo/almacen` |
| `HOME` | Consola; hogar Linux | `/tmp/rige-demo/hogar` |
| `USERPROFILE` | Consola; hogar Windows | `C:/Temp/rige-demo/hogar` |
| `LOCALAPPDATA` | Consola; base predeterminada del almacén Windows | `C:/Temp/rige-demo/datos` |
| `XDG_CONFIG_HOME` | Consola; base de configuración global, alternativa HOME/.config | `/tmp/rige-demo/hogar/.config` |
| `XDG_DATA_HOME` | Consola; datos y base del almacén Linux | `/tmp/rige-demo/datos` |
| `TEMP` | Consola; primera ubicación temporal Windows, alternativa Linux | `C:/Temp/rige-demo/tmp` |
| `TMP` | Consola; ubicación temporal alternativa | `/tmp/rige-demo/tmp` |
| `TMPDIR` | Consola; primera ubicación temporal Linux | `/tmp/rige-demo/tmp` |
| `SystemRoot` | Consola; sistema Windows y alternativa de temporales | `C:/Windows` |
| `PATH` | Consola; búsqueda de Git y del primer OpenCode | `/usr/bin` |
| `Path` | Consola; variante Windows si PATH no existe | `C:/Windows/System32` |
| `PATHEXT` | Consola; extensiones de ejecutables Windows | `.COM;.EXE;.BAT;.CMD` |
| `ProgramData` | Consola; base del directorio administrado observado en Windows (`opencode/`) | `C:/ProgramData` |
| `OPENCODE_CONFIG` | Consola; entrada de archivo, exige ruta absoluta | `/tmp/rige-demo/externa/config.json` |
| `OPENCODE_CONFIG_DIR` | Consola; directorio absoluto canónico, agrega entradas | `/tmp/rige-demo/dir-variable` |
| `OPENCODE_CONFIG_CONTENT` | Consola; entrada JSONC, no se conserva el texto crudo | `{"agent":{}}` |
| `OPENCODE_PERMISSION` | Consola; entrada JSON estricto, no se conserva el texto crudo | `{"read":"ask"}` |
| `OPENCODE_DISABLE_PROJECT_CONFIG` | Consola; `via-no-soportada` con true o 1 | `true` |
| `OPENCODE_TEST_HOME` | Consola; `via-no-soportada` si definida, incluso vacía | `/tmp/rige-demo/hogar` |
| `OPENCODE_TEST_MANAGED_CONFIG_DIR` | Consola; `via-no-soportada` si no vacía | `/tmp/rige-demo/gestion` |
| `GIT_DIR` | Consola; directorio Git alternativo; definida produce `via-no-soportada` | `/tmp/rige-demo/.git` |
| `GIT_WORK_TREE` | Consola; árbol alternativo; definida produce `via-no-soportada` | `/tmp/rige-demo/proyecto` |
| `GIT_CEILING_DIRECTORIES` | Consola; techo de búsqueda; definida produce `via-no-soportada` | `/tmp` |
| `GIT_COMMON_DIR` | Consola; directorio común; definida produce `via-no-soportada` | `/tmp/rige-demo/comun` |
| `NOMBRE` | Consola; lectura dinámica `{env:NOMBRE}` de un nombre arbitrario; solo se informa origen y condición | `valor-de-prueba` |
| `APPDATA` | Arnés; aísla referencias nativas, no configura el producto | `C:/Temp/rige-demo/hogar` |
| `XDG_STATE_HOME` | Arnés; aislamiento de estado | `/tmp/rige-demo/hogar` |
| `XDG_CACHE_HOME` | Arnés; aislamiento de caché | `/tmp/rige-demo/hogar` |
| `OPENCODE_DISABLE_EXTERNAL_SKILLS` | Arnés de captura nativa; solo si su referencia lo declara | `true` |
| `RNF07_ESTRICTO` | Arnés `medir:rnf07`; exige peor caso menor que 2000 ms | `1` |

Las cuatro variables GIT producen `via-no-soportada` aun vacías: para el recorrido controlado deben estar ausentes. La utilidad de demostración construye el entorno desde cero y evita heredar estas variables o configuraciones personales.

## 5. Base de datos

Elegir un almacén temporal para la comprobación. Bash:

```bash
export RIGE_ALMACEN="$(mktemp -d)/almacen"
bun run esquema
```

PowerShell:

```powershell
$env:RIGE_ALMACEN = Join-Path ([IO.Path]::GetTempPath()) ('rige-demo-' + [guid]::NewGuid())
bun run esquema
```

Código esperado **0**, JSON con `versionRige: "1.0.0"` y `almacen.versionEsquema: 2`. `bun run esquema` crea el directorio propio y `rige.db`, y aplica `esquemas/almacen/001_inicial.sql` y `002_formato2.sql` en orden. Es idempotente. El esquema de salida sigue en **2**, `user_version` en **2** y `formato_documento` en **2**. No se convierten ni reescriben resoluciones guardadas: un documento formato 2 anterior conserva en SQL su `version_rige`; las nuevas altas usan 1.0.0. Para un esquema incompatible, respaldar el almacén y elegir un directorio nuevo; nunca editarlo a mano ni esperar una migración silenciosa.

Los datos de prueba están en `pruebas/escenarios/`, sus SHA-256 y defectos/control en `MANIFIESTO.json`, y su preparación en cada `REFERENCIA.json`. **No analizar directamente esos archivos para acreditar los resultados**: el hogar global y el repositorio contenedor alterarían las entradas. La utilidad siguiente copia el escenario a un temporal, reemplaza `<RAIZ>` (y la forma relativa a la unidad cuando corresponda), prepara `.git` según `procedencia.git` (por defecto `raiz`), aísla hogar, datos XDG, APPDATA y ProgramData, y carga variables de archivos según la referencia. Hereda solo PATH y SystemRoot, antepone el paquete ficticio opencode-ai 1.18.25 y no ejecuta sus archivos. Git debe seguir disponible en el PATH heredado.

Para una consulta aislada que se limpia al terminar:

```bash
bun herramientas/demostracion.ts v1-precedencia -- valores --agente build --clave temperature
```

Para conservar la copia y su almacén durante el recorrido web:

```bash
bun herramientas/demostracion.ts v1-precedencia --preparar
```

Guardar el objeto JSON que imprime (`raiz`, `proyecto`, `almacen`, `versionFicticia`). En los pasos siguientes, **`<RAIZ>` se sustituye por el valor literal de `raiz`**, entre comillas; **`<PROYECTO>` por `proyecto`**. No son rutas del repositorio. La copia se conserva para reinicios; después de detener el servidor puede eliminarse ese directorio temporal desde el explorador de archivos.

Las consultas de la CLI no escriben la base. Para cargar resoluciones de demostración, iniciar la web sobre la copia conservada y pulsar **«Analizar»** (§6 y RF-17 de §8). Se retienen las últimas 20 por proyecto.

## 6. Ejecución

Ejecutar `bun run servir` en la misma terminal del §5 para conservar `RIGE_ALMACEN`, o ejecutar antes `bun run esquema` con la configuración vigente.

`reglas --todo` comienza en el índice 1, igual que su JSON. Extracto de la cadena:

```text
Cadena completa:
#1 * * → permitida · OpenCode · general
```

Un límite o eje es común solo si aparece en todas las filas de la matriz. `comparar --agente` muestra el resumen de lo filtrado en CLI y web; su JSON permanece completo. La procedencia nativa distingue también «OpenCode · denegación de subagente».

`entradas --todo --texto` muestra los lugares revisados de cada vía; los estados son presente, ausente, no observada y no soportada. Los modos se leen Principal, Subagente y Principal y subagente.

`estado --texto` informa la ruta aunque falte la base: `Existe: no`, `Versión de esquema: sin esquema`, `Probá: rige esquema` y código 0. Si existe sin esquema, dice `Existe: sí`; en ambos casos el JSON devuelve `versionEsquema: null`. Una base correcta muestra versión 2 sin la sugerencia.

La CLI muestra **texto breve con tablas** cuando stdout es una consola; conserva **JSON completo** al redirigir o usar una **tubería**. `--json` y `--texto` fuerzan la elección y no pueden combinarse. Para comparar objetos con la web, pedir siempre `--json`. Las consultas aceptan `--proyecto` optativo: se usa la **carpeta actual** si falta y se indica en el encabezado textual. Un valor vacío sigue siendo inválido.

Para instalar el comando desde `src/`, ejecutar `bun link` y mantener el directorio de binarios de Bun en `PATH` (`~/.bun/bin` o `%USERPROFILE%\.bun\bin`). Después se puede ejecutar `rige valores --agente build` desde cualquier carpeta del proyecto. Se lee el `rige.env` de la instalación; `bun run rige -- …` sigue funcionando desde `src/`.

```bash
bun link
```

```bash
rige valores --agente build
rige valores --agente build --clave temperature --json
rige reglas --agente build --todo --texto
rige permiso --agente build --sujeto read --objetivo .env --explicar
rige hallazgos --estricto
rige estado
rige --help
rige valores --help
rige --version
```

`--todo` incluye los valores implícitos/nativos y todas las desplazadas de `valores`, o la cadena completa de `reglas`; no afecta el JSON ni los casos de uso. Una `--clave` explícita siempre muestra el resultado pedido. Permiso muestra decisión, determinante y última coincidente desplazada, numeradas desde 1 como la explicación. `--explicar` amplía explicación y cadena coincidente. En permiso y reglas, los avisos generales de aprobaciones permanentes, sesión no interactiva e índices de directorios externos se muestran solo con `--explicar`. Por tubería: `rige reglas --agente build --explicar --texto`. Las advertencias propias, rutas no resueltas y análisis incompletos permanecen visibles. La matriz agrupa «external_directory: parcial en todos los agentes; no hay decisión sin un objetivo concreto» y conserva solo las diferencias por agente. `comparar --agente` filtra solo la presentación textual. `hallazgos` admite `--estricto`: si se detecta al menos un hallazgo, sale con código **3**; sin la opción o sin hallazgos sale con 0.

Las tablas separan columnas con espacios y encabezados atenuados con guiones debajo. Usan el ancho de la consola (100 si no se conoce, mínimo 40); en `valores` y `comparar`, ante restricciones de espacio ceden las columnas de valor o antes/después, sin recortar nunca la procedencia. Los párrafos se ajustan en espacios, sin partir rutas ni palabras largas. La consola utiliza una paleta semántica ANSI de 16 colores estructurada por roles (verde para permitida, ámbar para pregunta/advertencia, rojo para denegada/error, cian para procedencia declarada, gris para procedencia nativa y estructura, negrita para rige y pistas). La habilitación de color se determina de forma independiente por canal: `stdout.isTTY` para la salida estándar y `stderr.isTTY` para errores. **NO_COLOR** definida, aunque vacía, o `TERM=dumb` eliminan el color; `FORCE_COLOR` no vacía y distinta de 0 lo habilita fuera de TTY. Texto por tubería no contiene ANSI. El pie indica «Respuesta completa: --json» solo cuando el texto omite datos. Los errores textuales dicen «Error: …» por stderr, con los códigos 1, 2, 3 o 70; `--depurar` agrega stack solo en una falla interna. Las advertencias exitosas aparecen al final por stderr.

Sobre `v1-precedencia`, `valores --agente build --clave temperature --texto`, con proyecto explícito, muestra:

```text
Agente: build
Proyecto: proyecto
CLAVE        VALOR  ANTES  LO DETERMINA
-----------  -----  -----  -----------------------------
temperature  0.3    0.2    opencode.jsonc:6:7 (proyecto)
Respuesta completa: --json
```

LO DETERMINA muestra solo la determinante; ANTES, el valor breve de la última desplazada. `--todo` agrega el detalle completo. El permiso de lectura de `.env` del mismo escenario muestra:

```text
? PREGUNTA ANTES
Agente: build
Proyecto: proyecto
Consulta: read · .env
Decide: #10 read *.env → pregunta · OpenCode · general
Desplaza: #9 read * → permitida · OpenCode · general
Respuesta completa: --json
```

La procedencia declarada usa `archivo:línea:columna (vía)` con rutas relativas al proyecto o abreviadas con `~` bajo el hogar para distinguir archivos homónimos; la nativa, «OpenCode · general», «OpenCode · agente» u «OpenCode · final». Agentes muestra Principal, Subagente o Principal y subagente y una marca «oculto» atenuada si corresponde. Recientes y comparación usan fechas locales legibles, como `03/01/2020 18:05`; `estado` no trae instante. Comparar encabeza «Cambios entre 02/01/2020 11:14 y 03/01/2020 18:05» y los ids atenuados entre paréntesis, con cifras en una línea. Agrupa «Sin cambios en: compaction, explore, …» y muestra las diferencias por agente en CLAVE / ANTES / DESPUÉS / LO DETERMINA, con el proyecto de la respuesta.

`--help`, `-h`, `rige help [subcomando]` y `--version` (`-v`, `-V`, sin aceptar valores adicionales) no leen configuración ni almacén. La ayuda siempre es texto; sin subcomando, el texto de ayuda va a stderr y termina en 2; en JSON se conserva el error único. La versión es texto incluso por tubería, salvo `--json`. `rige estado` informa la ruta configurada, existencia y versión de esquema; sin almacén o sin esquema termina en 0 y sugiere `rige esquema`. No crea directorio ni base ni modifica esquema o datos; admite auxiliares SQLite `-wal`/`-shm`. Su JSON propio, esquema 2, se publica en `esquemas/salida/estado.json` y omite la procedencia de la configuración. `rige --help` organiza los subcomandos en tres grupos (**Consultar**, **Historial**, **Almacén y servidor**), encabezados por «Qué configuración rige en OpenCode 1.18.25 y de dónde viene.» y «Empezá por: rige agentes». Las opciones de cada subcomando se presentan primero, marcando las obligatorias con `(obligatoria)`, seguidas de las generales y las variables de entorno (`RIGE_ALMACEN`, `RIGE_PUERTO`, `FORCE_COLOR`, `NO_COLOR`, `TERM=dumb`). La CLI y la web unifican en **«análisis»** el término para las consultas guardadas. `rige --help` lista también los códigos de salida 0, 1, 2, 3 y 70. En consola (`--texto`), los argumentos inválidos indican la opción fallida (`Opción desconocida: --<opcion>.`, `Falta el valor de --<opcion>.`) con sugerencia por cercanía y desempate por distancia de edición; un agente inexistente indica «No existe el agente "<nombre>". Probá: rige agentes»; una clave inexistente en texto indica «<agente> no tiene la clave "<clave>". Probá: rige valores --agente <agente>» (con código 0); y el almacén sin esquema emite una sola pista en voseo: «Probá: rige esquema».

Recorrido final: **Inicio → resumen → agente → permiso / hallazgos**. Los recientes ocupan filas planas y compactas en escritorio: nombre, fecha y cantidad, ruta con elipsis (completa en la ayuda) y **Analizar de nuevo**. En móvil se apilan. El marcador atenuado de **Carpeta del proyecto** usa `C:\proyectos\mi-app` como ejemplo.

**Permiso** ofrece agente, herramienta (sugerencias no exhaustivas), **Acción u objetivo** y **Consultar**. **Opciones avanzadas** agrupa los formularios independientes **Como subagente de…** y **Por sujeto**. Cada envío contiene solo herramienta o sujeto; solo el formulario de subagente envía lanzador. Las consultas rápidas quedan debajo; cuando el agente llega en la ruta (`/resoluciones/<id>/permisos`), no se duplica el selector de agente en la cabecera. El resultado destaca **Permitido**, **Pregunta antes** o **Denegado**, una oración de explicación y **Regla que decide** con patrón, efecto, carácter y ubicación enlazada al editor. **Explicación completa** conserva todas las oraciones. **Ver reglas coincidentes (n)** muestra solo las coincidentes de esa consulta, con determinante y desplazadas e índices desde 1; la cadena completa se enlaza en **Todas las reglas** (que admite `?solo=declaradas` para filtrar solo reglas del proyecto). Se conservan herramienta ofrecida/retirada y advertencias; la anulación de protección nativa se destaca. Sin decisión se muestra «Sin decisión» y el motivo llano; una cadena incompleta mantiene el error 422.

**Hallazgos** (sin agente en las migas de pan) muestra filas agrupadas por tipo con borde lateral de severidad, **Causa**, clave o agente afectado, ubicación enlazada a VS Code y regla relacionada. **Qué hacer** aparece solo para tipos con una acción deducible. Conserva **Estado actual de los archivos**, parcialidad y motivos. Las anclas se asignan antes de agrupar y solo valen dentro del diagnóstico actual. **Todas las reglas** muestra primero la matriz, después la cadena; los límites comunes aparecen una sola vez y cada agente conserva sus límites propios. Los sujetos personalizados y `external_directory` parcial se presentan tal como los informa el caso de uso.

En **Entradas** (también sin agente en las migas de pan), el mapa agrupa **Presentes**, **Ausentes** y **No observadas**, conservando el orden de revisión dentro de cada grupo, con los lugares revisados plegados y las insignias diferenciadas (`observada`, `definida`, `no observada`, `legible`, `ilegible`). Los límites de la matriz completa se consultan en **Reglas**.

En **Todas las reglas**, por debajo de 700 px la matriz presenta una tarjeta por agente con sus sujetos e insignias sin partir; en escritorio mantiene un ancho mínimo por columna y se desplaza dentro de su contenedor. **Regla N** está en la ayuda de la insignia. La cadena reserva espacio para el sujeto y permite cortar patrones de ruta largos. La procedencia nativa se abrevia **OpenCode · general**, **OpenCode · agente** o **OpenCode · final**; la explicación íntegra está en la ayuda. Los ejes parciales comunes se muestran una vez como **Todos los agentes:**; por agente quedan solo diferencias y errores.

El resumen tiene **Analizar de nuevo** junto a los metadatos, como enlace GET a `/resolver?proyecto=…`. Si el último análisis guardado del proyecto tiene el mismo resumen de entradas, `GET /resolver` no genera un análisis duplicado y redirige a la resolución existente. En recientes, la ruta con elipsis ocupa el espacio libre sin superponerse a la acción. Los valores de texto largo se cortan dentro de su celda. En móvil, los encabezados de grupo del mapa de vías quedan separados de los de columna y **Herramienta** aparece encima del campo. La prueba de maquetación verifica HTML y CSS; el ingeniero mide la geometría con Chrome a 360–1920 px.

El encabezado del resumen reúne ruta, fecha y versión en una línea, seguido por la banda de métricas en línea y la cascada visual de capas. Las cifras distinguen el análisis guardado del **Estado actual**; dos bandas con encabezado rotulan sus bloques: **Este análisis (dd/mm hh:mm)** con los datos inmutables del análisis guardado, y **Ahora en disco** con los archivos y hallazgos en vivo. Si se visualiza un análisis anterior, un aviso enlaza directamente al más reciente. La barra secundaria de navegación por análisis ofrece siete accesos directos: **Resumen**, **Agentes**, **Permisos**, **Reglas**, **Entradas**, **Hallazgos** e **Historial**, marcando el destino activo con `aria-current="page"`. El **Historial** se ubica en su propia sección. Cada página incluye el bloque `<details>` **Ver JSON** con la respuesta completa embebida. En el agente y en hallazgos, reglas y entradas, el selector compacto queda junto al título. En el agente, **Buscar clave** forma una barra con **Filtrar**. Primero aparecen las claves declaradas agrupadas entre **Configuración general** y **Permisos**, en orden de clave; **Valores de fábrica (n)** agrupa al final los valores implícitos y nativos, cerrado. **¿Qué significa?** reúne las explicaciones de precedencia e implícitos. Las **Desplazadas** muestran una lista ordenada en atenuado sin tachar (`<del>`), en orden de precedencia. Los **Sujetos de permiso** forman una tabla plana ordenada (`deny`, `ask` y `parcial` primero) con efecto, índice de regla en la ayuda y una leyenda común para **parcial**. **Límites del análisis** reúne las restricciones. **Ver todas las reglas de <agente>**, **Consultar permiso** y **Ver hallazgos** son botones secundarios de tamaño menor que **Analizar** o **Consultar**. **Ver entradas actuales** queda en el resumen del proyecto, accesible por la miga. En el agente, el detalle de **Entradas leídas** de la foto se conserva dentro de **Ver en la consola**.

El aviso de agentes dice «Este proyecto no define agentes nuevos: usa los de OpenCode» solo con una lista completa, no vacía y sin agentes declarados. Hallazgos muestra cifras solo para tipos presentes; los demás van en una línea «Sin hallazgos de: …». Agentes, comandos y entradas se cuentan en una línea; un conteo desconocido dice «sin dato». En permiso, la frase de decisión enlaza al editor con el nombre corto del archivo y la ruta completa en la ayuda. La advertencia de protección nativa aparece destacada una vez; su texto equivalente se conserva en **Notas del análisis**, y las demás advertencias siguen visibles. **Ver la cadena completa en Todas las reglas** es un botón secundario junto a **Ver reglas coincidentes**.

**Lo determina** muestra vía y ubicación; los archivos locales con posición enlazan a **VS Code**, con ruta completa en la ayuda. Las referencias sin archivo permanecen como texto.

El resumen usa el nombre del proyecto y fecha local absoluta. Si no se puede obtener el sobre porque no hay agentes o sus valores no son consultables, abre los demás bloques con «Fecha no disponible» y «Historial no disponible para este análisis» atenuados; la cifra de análisis dice «sin dato» y se omiten enlaces de historial y comparación. Una lista vacía dice «Sin agentes activos» y conserva los eliminados. El aviso sobre agentes de fábrica solo aparece con lista completa, no vacía y sin declarados. «Sin hallazgos» verde requiere análisis completo; en caso parcial se muestran los motivos.

La web adopta un diseño plano tipo inspector con superficies blancas sobre fondo neutro claro, tema oscuro carbón automático y un acento índigo. La tipografía del sistema parte de 16 px; las tablas pasan a bloques apilados en móvil. El encabezado muestra **RIGE** y migas de proyecto, agente y vista. El pie dice «Local · solo lectura · sin red · RIGE 1.0.0» e incluye la huella del análisis cuando existe.

Inicio pregunta «¿Qué configuración rige en tu proyecto?», pide **Carpeta del proyecto** y ofrece **Analizar**. Toda la fila de **Proyectos recientes** abre la última foto; **Analizar de nuevo** relee las entradas. Las fotos se nombran «proyecto · fecha», con fecha local absoluta `dd/mm/aaaa hh:mm` en las vistas guardadas para que el HTML siga estable al reiniciar. Si una consulta de Agentes, Permisos o Reglas no puede obtener el sobre por valores pendientes o sin declaraciones, conserva su respuesta y avisa **Fecha no disponible** sin inventar metadatos; en Permisos y Reglas se conserva también el código técnico. Solo Inicio usa «hoy hh:mm» o «ayer hh:mm»; para otras fechas usa la absoluta. Los identificadores quedan en las direcciones y en el JSON. La ayuda larga está en **¿Qué significa?**, cerrado. Un proyecto inexistente sugiere revisar que la ruta corresponda a esta máquina. Los rechazos de origen o método no muestran migas, ruta ni versión; los errores internos mantienen un mensaje fijo.


Capacidades adicionales **comparar y recientes** (ADR-112, T5-14, ampliadas en T6-19; fuera de los 18 Must y de la medición ADR-098):

```bash
bun run rige -- comparar --desde <id-anterior> --hasta <id-abierto> [--agente <nombre>]
bun run rige -- comparar [--proyecto <carpeta>] [--agente <nombre>]
bun run rige -- recientes
bun run rige -- recientes --proyecto <carpeta>
```

Usan exclusivamente los análisis retenidos en `RIGE_ALMACEN`, sin releer entradas ni guardar: requieren el esquema creado explícitamente con `bun run esquema`. No crean un almacén ausente. `rige recientes --proyecto <carpeta>` lista todos los análisis guardados de ese proyecto en orden cronológico inverso (id, fecha, resumen de entradas), con su esquema validado. `rige comparar` sin `--desde` ni `--hasta` compara automáticamente los dos últimos análisis del proyecto en la carpeta actual o de `--proyecto <carpeta>` (con menos de dos análisis devuelve error de uso claro). En **Historial** del resumen, cada análisis enlaza con **Comparar con el anterior**, siempre de la foto anterior a la de esa fila. `/comparar?desde=<id>&hasta=<id>[&agente=<nombre>]` muestra antes → después, ambas procedencias, agentes agregados o quitados y cantidades de claves cambiadas, nuevas, quitadas y sin cambio. El filtro de agente afecta la presentación y sus conteos, conservando el JSON completo e idéntico al de la CLI; `--agente` en la CLI conserva ese objeto íntegro.

Las rutas de claves son arreglos de segmentos: no se confunden puntos o barras dentro de un nombre. Un cambio puede ser de valor, de procedencia o de ambos. Las rutas no resueltas y las presencias inciertas quedan fuera de los conteos confirmados; se informa **comparación parcial**. Las sustituciones solo se comparan por su representación protegida, sin afirmar igualdad del contenido. No se comparan cadenas ni decisiones de permisos. `desde` es antes y `hasta` después, sin reordenar; un mismo id produce cero diferencias. Proyecto distinto o id inexistente: código CLI 1 (web 422 o 404); argumentos inválidos: CLI 2 (web 400); falla interna: CLI 70, stack solo con `--depurar`. No admiten `--tiempos` ni `--explicar`. Contratos esquema 2: `comparacion.json` y `proyectos-recientes.json`.

En Inicio, **Proyectos recientes** aparece debajo del formulario si hay fotos: hasta diez proyectos, última foto e instante y cantidad retenida (máximo veinte). El enlace abre esa foto y **Analizar de nuevo** usa `/resolver?proyecto=…`, el recorrido existente que lee las entradas actuales y guarda otra foto.

En recientes, toda la fila abre la última foto; **Analizar de nuevo** es el enlace secundario. El instante se presenta como hoy, ayer o fecha absoluta. La ayuda de **Analizar** queda en el plegable cerrado **¿Qué significa?** debajo del botón.

En **Comparar**, las cantidades aparecen como insignias neutras. Las fotos **Antes** y **Después** indican proyecto y fecha local absoluta; sus valores y procedencias están en columnas lado a lado en escritorio y apiladas en móvil. La ruta se lee como `temperature` o `a › b`, con el arreglo literal en `title`. Los agentes sin diferencias se reúnen en una línea **Sin cambios:**, y el filtro por agente usa la barra de pestañas desplazable del panel.

Capacidad adicional **reglas** (ADR-111, T5-13; fuera de los 18 Must):

```bash
bun run rige -- reglas --proyecto <ruta> --agente <nombre> [--lanzado-por <agente>] [--tiempos]
bun herramientas/demostracion.ts v2-decision -- reglas --agente build
```

Desde **Permisos**, abrir **Ver cadena completa y matriz de permisos** (`/reglas?id=<id>&agente=<nombre>[&lanzadoPor=<agente>]`). La cadena muestra todas las reglas en orden, índices desde 1, efecto, procedencia y localización. La matriz incluye agentes activos y ocultos y el efecto general de cada sujeto de permiso, con enlace al formulario por sujeto y objetivo vacío; conserva el lanzador. Solo considera patrones literales `*`, con la coincidencia de sujetos del evaluador. Las reglas específicas pueden cambiar el resultado: consultar `permiso` para la acción concreta. `external_directory` es parcial, sin decisión general: muestra **parcial** y una sola leyenda explicativa debajo de la matriz. Una cadena incompleta conserva su error y celdas sin efecto; los agentes Markdown no observados y los motivos del listado incompleto se declaran aparte. La CLI resuelve una vez en memoria sin abrir el almacén; la web conserva la foto guardada aunque cambien archivos, entorno o worktree. `--explicar` amplía el texto y se ignora en JSON; `--tiempos` mide por stderr sin cambiar el JSON. Esquema de salida 2 propio, `esquemas/salida/reglas.json`.

Para el uso local con la configuración de §4 y el almacén de §5:

```bash
bun run servir
```

Debe informar `{"esquema":2,"direccion":"http://127.0.0.1:4747"}`. Abrir esa dirección: el inicio muestra **RIGE** y «¿Qué configuración rige en tu proyecto?». Completar **Carpeta del proyecto** y pulsar **Analizar**. Se guarda el proyecto entero y se abre el **Resumen del proyecto**, incluso sin agentes activos. El pie dice «Local · solo lectura · sin red · RIGE 1.0.0». `RIGE_PUERTO` cambia el puerto; si se modifica, abrir `http://127.0.0.1:<puerto>`. Detener con **Ctrl+C**. Las respuestas incorporan cabeceras de aislamiento `Cross-Origin-Resource-Policy: same-origin` y `Cross-Origin-Opener-Policy: same-origin`.

El **Resumen del proyecto** (`/resoluciones/<id>`) presenta cifras en una banda de métricas en línea, cascada visual de capas, agentes de la foto, hallazgos actuales y **Archivos y cambios**. **Archivos leídos** y **Historial** se organizan como vistas y plegables propios. Archivos y hallazgos indican «Estado actual de los archivos»: se releen y pueden cambiar aunque la foto sea la misma. Solo los archivos locales observados entran en el conteo; las variables y las vías no observadas quedan fuera. Una legibilidad desconocida se informa «sin dato».

**Entradas** abre con el **Mapa de vías**: ocho vías soportadas (incluida `administrada`) y tres no observadas (`remota-wellknown`, `remota-organizacion`, `preferencias-macos`). Cada fila muestra estado, cantidad de entradas e insignias diferenciadas (`observada`, `definida`, `no observada`, `legible`, `ilegible`), con el detalle de lugares revisados plegado dentro de la fila en orden de comprobación. **Presente** (neutro) significa que aportó alguna entrada, incluso ilegible o sin declaraciones; **ausente** (neutro), que se revisó sin resultado; **no observada** (gris con borde punteado), que no se revisa. Las variables vacías son ausentes; sus contenidos no aparecen en los lugares revisados. Debajo permanece la tabla de entradas y legibilidad. El JSON de CLI y web incluye el mismo campo opcional `vias`, sin cambiar `entradas`, `resumenEntradas` ni el esquema 2. Si una respuesta anterior carece del mapa, se muestra «Mapa de vías no disponible». El mapa consulta archivos actuales y no se guarda en la resolución.

Desde el resumen, elegir un agente abre `/resoluciones/<id>/agentes/<nombre>`. Su encabezado muestra modo y origen; un nativo informa cuántas claves tienen determinante declarado. **Buscar clave** es el único campo: **Filtrar** busca subcadenas sin distinguir mayúsculas, solo oculta filas y conserva el JSON íntegro. La tabla agrupa claves declaradas entre **Configuración general** y **Permisos**, y muestra **Clave**, **Valor**, **Lo determina** y **Desplazadas**; estas últimas aparecen como lista atenuada en orden. **¿Qué significa?** conserva RD-01 y las demás explicaciones en plegables. La consulta exacta queda en la CLI; las URL anteriores con `clave` siguen siendo compatibles.

La página del agente conserva selector y contexto de búsqueda. Debajo de sus valores muestra la tabla plana ordenada de **Sujetos de permiso** (`deny`, `ask` y `parcial` primero), con su efecto general, parcialidad y límites. Cada fila enlaza al formulario con ese sujeto precargado y objetivo vacío; hay que completar la acción para consultar. **Ver todas las reglas de <agente>** abre la cadena y la matriz completas en `/reglas` (con filtro opcional `?solo=declaradas`).

Recorrido `v1-precedencia`: pulsar **Analizar** con la ruta `proyecto` de la copia aislada de §5. En el **Resumen del proyecto**, abrir **build**. Escribir `temperature` en **Buscar clave** y pulsar **Filtrar**. Comprobar `0.3`, **Lo determina** `Proyecto · opencode.jsonc:6:7`, las desplazadas `0.1` y `0.2` en ese orden y RD-01 en **¿Qué significa?**. Guardar `/resoluciones/<id>/agentes/build?q=temperature`; detener y reiniciar con la misma copia y abrir esa URL: conserva los valores de la foto. El JSON de esa página corresponde a `valores --agente build` completo; para contrastar una consulta CLI con `--clave temperature`, usar la URL compatible `/resoluciones/<id>?agente=build&clave=temperature`.

**Permisos** reúne **Consultar permiso**, consultas como subagente o por sujeto y **Consultas rápidas**, sin duplicar el selector de agente en la cabecera cuando el agente viene en la ruta. La página de formularios no representa una consulta ejecutada. Los resultados muestran la decisión y **Ver reglas coincidentes (n)**, con la determinante resaltada y las desplazadas atenuadas. Cada resultado incluye el plegable **Ver en la consola**, con variantes Bash y PowerShell 7.3+. La aclaración es: «No recupera esta foto; coincide si las entradas y el contexto no cambiaron». Permiso incluye siempre `--explicar`; el filtro visual no se agrega al comando.

El tema claro u oscuro sigue la preferencia del sistema. Los detalles se abren sin JavaScript y los estilos son locales en `/estilos.css`. El diseño es plano tipo inspector, sin tarjetas anidadas; los hallazgos se presentan como filas agrupadas con borde lateral de severidad. Hasta 640 px, valores efectivos, cadena de permiso y entradas pasan de tablas a bloques apilados con etiquetas y el mismo contenido y orden; los comandos largos tienen desplazamiento propio.

Para el recorrido aislado, detener primero ese servidor y usar la copia de §5:

```bash
bun herramientas/demostracion.ts --desde "<RAIZ>" -- servir
```

La utilidad ejecuta `esquema` antes de servir, imprime proyecto y almacén para completar la pantalla, y publica la misma dirección local. Puede usar otro puerto con `--puerto 4848` antes de `--`; en pruebas se elige uno libre, nunca el 4747. Ctrl+C detiene el subproceso; al reiniciar con la misma `raiz` conserva la base. Solo admite GET local, verifica Host y rechaza Sec-Fetch-Site cross-site y same-site. No ofrece CORS ni JavaScript ejecutable en el cliente.

## 7. Usuario de demostración

RIGE **no tiene usuario de demostración ni acceso con credenciales**. Es local, de solo lectura sobre las entradas y escucha solo en **127.0.0.1**. Cualquier persona con acceso a esa sesión local puede consultar los datos; no hay rol ni contraseña que configurar.

## 8. Verificación

Para comprobar las dos salidas en una copia temporal, consultar la misma clave con `--texto` y `--json`; comparar los datos y pedir `--todo` para ver los valores de fábrica. En una consola, comprobar color y repetir con NO_COLOR definida incluso vacía, o con TERM=dumb; verificar FORCE_COLOR=1 por tubería. Redirigir stdout y comprobar que el formato automático vuelve a JSON. `--texto` por tubería debe carecer de ANSI. Probar `rige estado` antes y después de crear el esquema, `hallazgos --estricto` comprobando el código de salida 3 ante hallazgos y 0 sin ellos, y la ayuda/versión con configuración inválida: ambas deben funcionar. Las pruebas T5-23 y la condición `R:\src`/TEMP 8.3 se ejecutan con los comandos del README §6; el enlace Windows se prueba aislado en PowerShell y cmd desde un temporal con espacios.

Al contrastar paridad o guardar resultados completos, agregar `--json` a las consultas siguientes. La prueba de regresión contra `f085d3d` compara stdout/stderr como buffers y códigos, con las mismas rutas absolutas, cwd, entradas y estado inicial restaurado. No sustituye rutas ni reserializa el resultado. Tiempos y stacks se verifican por contrato por ser variables.

Los escenarios `v6-*` verifican la fidelidad de normalización por archivo contra las referencias oficiales de OpenCode 1.18.25: `v6-permiso-cadena-fusion` comprueba la normalización previa de `permission: "allow"` antes de fusionar entre global y proyecto evitando inversiones de decisión; `v6-clave-duplicada` verifica que la última ocurrencia en el mismo objeto reemplaza a las anteriores; `v6-bom-vacio` comprueba que un archivo de 0 bytes se trata como `{}` con cero declaraciones sin error y que el BOM UTF-8 se ignora manteniendo las posiciones exactas de línea y columna; `v6-plurales-v2` comprueba que `agents`, `commands` y `model` objeto se declaran no resueltos con motivo `forma-v2-no-incorporada`; y `v6-config-invalida` verifica el rechazo visible con `configuracion-invalida` de las configuraciones inválidas que OpenCode rechaza.

Recorrer **Inicio → resumen → agente → permiso / hallazgos** en ambos temas y a 390 px (y 360 px). Comprobar el diseño plano sin tarjetas anidadas, la banda de métricas en línea y la cascada visual de capas, la barra secundaria de navegación por análisis (Resumen · Agentes · Permisos · Reglas · Entradas · Hallazgos · Historial), las bandas **Este análisis** y **Ahora en disco** en el Resumen del proyecto, el aviso de análisis anterior con enlace al último, el bloque **Ver JSON** en cada página, y que repetir **Analizar de nuevo** sin cambios en disco no guarde análisis duplicados. Consultar `read .env`: comprobar decisión, **Regla que decide**, enlace al editor y **Ver reglas coincidentes** cerrado; abrir **Explicación completa** y contrastar todas las oraciones con la CLI. Probar los tres formularios de **Opciones avanzadas**, incluido un agente con barras, y un comando compuesto sin decisión. Abrir Hallazgos desde el resumen: el ancla debe llevar a la fila agrupada correspondiente y conservar **Estado actual de los archivos**, parcialidad y motivos. Revisar matriz antes de cadena con celda fija `th[scope="row"]`, filtro `?solo=declaradas`, límites sin repetición, tabla ordenada de sujetos de permiso en el agente, comparación con tres columnas y entradas por precedencia con lugares revisados plegados. Las capturas en ambos temas y a 360–390 px corresponden a la revisión visual del ingeniero; las pruebas automatizadas comprueban CSS, contraste y estructura, sin acreditar una captura de navegador.

Comprobar que las migas de pan sitúan proyecto, agente y vista; que Inicio usa fechas «hoy/ayer» y las fotos guardadas usan `dd/mm/aaaa hh:mm`; y que el pie dice «Local · solo lectura · sin red». Probar una carpeta inexistente: debe sugerir revisar la ruta de esta máquina y mostrar el código en pequeño. La inspección con capturas a 360 px y en ambos temas queda a cargo del ingeniero; las pruebas de CSS verifican los tokens y sus contrastes AA.


Las capacidades adicionales se verifican sobre una misma copia temporal conservada: analizar, cambiar `temperature` y analizar de nuevo; abrir **Historial → Comparar con el anterior** o ejecutar `bun run rige -- comparar --desde <id1> --hasta <id2>`. Contrastar ambos valores y procedencias, volver a Inicio y comprobar **Proyectos recientes** frente a `bun run rige -- recientes`. No se atribuyen a estas capacidades resultados de productividad de ADR-098.

En las verificaciones de RF-03 y RF-17, abrir **Resumen del proyecto → build**, escribir `temperature` en **Buscar clave** y pulsar **Filtrar**. El filtro conserva el JSON completo de valores: para compararlo con CLI usar `valores --agente build`, sin `--clave`. Revisar **Historial**, las marcas de la foto consultada y la más reciente, y las comparaciones consecutivas. Comprobar ambos temas, foco y ancho de 360 px en navegador.

Prueba de humo (desde `src/`, idéntica en Bash y PowerShell):

```bash
bun herramientas/demostracion.ts v1-precedencia -- valores --agente build --clave temperature
```

Esperar código **0**, stderr vacío y un objeto esquema 2, versión RIGE 1.0.0. Comparar `valores[0].rastro.valor` = **0.3**; `determinante.referencia` termina en **`/proyecto/opencode.jsonc`**, posición **línea 6, columna 7**, vía `proyecto`; `desplazadas` contiene **0.1 y 0.2, en ese orden**, de `opencode.json:5:7` y `proyecto/opencode.json:5:7`. Hay tres entradas observadas. La prueba automatizada normaliza `\` a `/` y sustituye la raíz temporal por `<RAIZ>` al comparar las referencias. **No se promete igualdad literal del JSON entre máquinas o copias temporales distintas**: rutas y resúmenes pueden variar. Repetir sobre una misma copia conservada sí permite comprobar determinismo byte a byte.

En la matriz, `demo E -- COMANDO` abrevia **`bun herramientas/demostracion.ts E -- COMANDO`**; `demo --desde "<RAIZ>" -- COMANDO` usa la copia conservada de §5. Cada comando de respaldo se ejecuta desde `src/` como `bun test <archivo>`. Las filas RNF son controles técnicos, no inferencias a partir de una pantalla.

| Requisito | Preparación | Comando o pantalla | Resultado observable | Prueba automatizada |
|---|---|---|---|---|
| Capacidad adicional · ADR-111 (sin Must nuevo) | Copia aislada `v2-decision` | `demo v2-decision -- reglas --agente build`; en Permisos, abrir cadena y matriz | Cadena completa, prevalencia general por sujeto, limitaciones y JSON idéntico en CLI y web; foto guardada inmutable | `pruebas/regresion/reglas-cadena-matriz.test.ts`; `reglas-cli.test.ts`; `reglas-web.test.ts` |
| Capacidad adicional · ADR-112 (sin Must nuevo) | Dos fotos de una copia `v1-precedencia` | `bun run rige -- comparar --desde <id1> --hasta <id2>`; `bun run rige -- recientes` | Cambio y ambas procedencias, Proyectos recientes, consultas sin escrituras, paridad CLI/web | `pruebas/regresion/comparacion-historial.test.ts` |
| RF-01 | Copia aislada `v1-precedencia` | `demo v1-precedencia -- valores --agente build --clave temperature`; repetir sin `--clave temperature` | 0.3, origen proyecto/opencode.jsonc:6:7, desplazadas 0.1 y 0.2; sin clave aparece el mismo rastro junto a las demás claves | `pruebas/aceptacion/RF-01.test.ts` |
| RF-02 | `v2-decision`, hogar y Git de su referencia | `demo v2-decision -- permiso --agente build --herramienta read --objetivo .env --explicar` | allow, regla declarada `*.env` determinante sobre ask nativo, cadena, procedencia y explicación de prevalencia | `pruebas/aceptacion/RF-02.test.ts`; `RF-02-explicacion.test.ts` |
| RF-03 | Preparar `v1-precedencia` una sola vez con `--preparar` | Repetir dos veces `demo --desde "<RAIZ>" -- valores --agente build --clave temperature`; servir esa copia, pulsar Analizar, abrir build y comparar el JSON `id="respuesta"` de la página | Salidas CLI idénticas en la misma copia; objeto de valores igual al JSON no ejecutable de la web, esquema 2. Para permiso y hallazgos repetir sus consultas con y sin `--explicar` sobre la misma copia | `pruebas/aceptacion/RF-03.test.ts` |
| RF-04 | `v3-entradas` y `v3-entradas-ilegible`, variables cargadas desde sus referencias | `demo v3-entradas -- entradas`; `demo v3-entradas-ilegible -- entradas` | Siete tipos de vía sembrados en el escenario (la vía administrada no se siembra), con orden y legibilidad; solo la entrada sembrada proyecto/.opencode/opencode.json es ilegible en el segundo caso | `pruebas/aceptacion/RF-04.test.ts` |
| RF-05 | Paquete ficticio 1.18.24, sin tocar la instalación real | `bun herramientas/demostracion.ts v1-precedencia --version 1.18.24 -- valores --agente build` | stdout vacío, stderr con version-no-soportada (esperada 1.18.25, detectada 1.18.24), código 1 | `pruebas/aceptacion/RF-05.test.ts` |
| RF-06 | `v2-decision`, build sin descripción declarada | `demo v2-decision -- valores --agente build --clave description`; consultar además el permiso read .env de RF-02 | description implícita, sin entrada atribuida ni desplazadas; cadena distingue nativo de declarado | `pruebas/aceptacion/RF-06.test.ts` |
| RF-07 | Defectos y controles de MANIFIESTO.defectos: entradas-ilegible/entradas, permiso-invalido/control-permiso, sustituciones/control-sustituciones, referencias/control-referencias, sin-efecto/control-sin-efecto, sin-uso/control-sin-uso (todos con prefijo v3-) | Para cada par: `demo <escenario> -- hallazgos --explicar`; servir la copia preparada y abrir `/hallazgos?proyecto=<PROYECTO-codificado>` para contrastar con la web | Seis tipos sembrados, causa y ubicación; cada defecto desaparece en su control. Los hallazgos parciales se declaran, sin confundirlos con cero defectos | `pruebas/aceptacion/RF-07.test.ts` |
| RF-08 | `v2-decision` | `demo v2-decision -- permiso --agente build --herramienta bash --objetivo "ls \| cat"` (escribir la barra sin la contrabarra de escape de esta tabla) | decision null, motivo de comando compuesto, código 0 | `pruebas/aceptacion/RF-08.test.ts` |
| RF-09 | `v3-proteccion-env`, Git en proyecto | `demo v3-proteccion-env -- permiso --agente build --herramienta read --objetivo .env --explicar` | allow y advertencia proteccion-nativa-anulada; se identifican la regla nativa y la declarada | `pruebas/aceptacion/RF-09.test.ts` |
| RF-16 | `v2-agentes` | `demo v2-agentes -- agentes` | Incluye zeta como subagente y registra explore eliminado por disable; nativos primero y nombres ordenados | `pruebas/aceptacion/RF-16.test.ts` |
| RF-17 | Copia `v1-precedencia` conservada de §5; servidor aislado de §6 | En inicio: Carpeta del proyecto = ruta `proyecto` impresa, **Analizar**. Abrir **build**, **Buscar clave** = temperature, **Filtrar**; verificar RD-01 y desplazadas 0.1 y 0.2. Guardar la URL `/resoluciones/<id>/agentes/build?q=temperature`; Ctrl+C, reiniciar con la misma raiz, abrir esa URL | Recupera 0.3 y procedencia sin releer las entradas, con «Página armada con la resolución leída del almacén de RIGE.»; historial disponible. La retención de 20 se comprueba técnicamente | `pruebas/aceptacion/recorrido-v1.test.ts`; `paquetes/rige/adaptadores/almacen-sqlite/resoluciones.test.ts` |
| RNF-01 | Escenarios temporales; resúmenes SHA-256 antes y después de consultar y guardar | `bun test pruebas/aceptacion/RF-01.test.ts pruebas/aceptacion/recorrido-v1.test.ts` | Mismos bytes de entradas; solo cambia el almacén propio | `pruebas/aceptacion/RF-01.test.ts`; `pruebas/aceptacion/recorrido-v1.test.ts` |
| RNF-02 | Capturas por plataforma, derivaciones y límites declarados separados | `bun test pruebas/aceptacion/RNF-02.test.ts pruebas/aceptacion/T5-06c.test.ts` | Coincidencia de valores y decisiones utilizables con OpenCode 1.18.25; 37 referencias nativas en ok (incluidos los escenarios v6-*); recuento explícito de evidencia, pendientes y límite core.worktree de ADR-101 W-B según comparación en esa plataforma | `pruebas/aceptacion/RNF-02.test.ts`; `pruebas/aceptacion/T5-06c.test.ts` |
| RNF-03 | Análisis de dependencias y adaptador ficticio | `bun test pruebas/aceptacion/RNF-03.test.ts` | Cero dependencias del núcleo hacia OpenCode, cero identificadores de herramienta; adaptador ficticio resuelto sin cambiar el núcleo | `pruebas/aceptacion/RNF-03.test.ts` |
| RNF-04 | Sustituciones de entorno, archivo y entrada de variable con marcadores conocidos | `bun test pruebas/aceptacion/RNF-04.test.ts` | Cero apariciones del contenido en CLI, web, diagnóstico, depuración y SQLite; origen y condición conservados | `pruebas/aceptacion/RNF-04.test.ts` |
| RNF-05 | Arnés con fetch bloqueado y comparación sin red; Ubuntu con strace para monitor | `bun test pruebas/aceptacion/RNF-05.test.ts`; procedimiento `herramientas/sin-red.md` | Cero conexiones salientes de análisis y mismo resultado sin red. La prueba strace se omite en Windows; no acredita allí el monitor Linux | `pruebas/aceptacion/RNF-05.test.ts` |
| RNF-09 | Subproceso web en puerto libre y solicitudes HTTP técnicas | `bun test pruebas/aceptacion/RNF-09.test.ts` | Host ajeno, métodos distintos de GET y Sec-Fetch-Site ajeno rechazados; cero cabeceras CORS | `pruebas/aceptacion/RNF-09.test.ts` |
| RNF-10 | Copia MIT incorporada en vendor y sus hashes de procedencia | `bun test pruebas/aceptacion/RNF-10.test.ts` | Copyright, LICENSE y AVISOS presentes; resúmenes coinciden con PROCEDENCIA.md | `pruebas/aceptacion/RNF-10.test.ts` |

Para escribir el comando de RF-08 sin escape de tabla:

```bash
bun herramientas/demostracion.ts v2-decision -- permiso --agente build --herramienta bash --objetivo "ls | cat"
```

En RF-03, obtener el JSON del código fuente entre `<script type="application/json" id="respuesta">` y `</script>`. Comparar objetos completos: el resumen embebe **agentes** de la foto; la página del agente, **valores**. Las rutas antiguas redirigen con 303 y conservan el contexto que corresponda. **Entradas** y **Hallazgos** siguen disponibles por URL y desde el resumen, y embeben sus propias respuestas actuales.

En la página del agente, **Valores efectivos** asocia cada valor con **Lo determina** y las declaraciones **Desplazadas**. Abrir **Claves no incorporadas por RIGE** y, dentro de **Ver en la consola**, **Entradas leídas** para el detalle de la foto. El **Historial** está en el resumen: conserva veinte análisis, marca la foto consultada y la más reciente y permite **Ver** y **Comparar con el anterior**.

Las ubicaciones locales con posición estructurada son enlaces a **VS Code** (`vscode://file/`): muestran el nombre corto y línea/columna, y la ruta completa en la ayuda «Abrir en VS Code». No muestran contenido ni fragmentos del archivo. Variables, referencias remotas y rutas relativas permanecen como texto; un hallazgo sin archivo mantiene el enlace a su entrada. Las anclas de hallazgos son posiciones en la respuesta actual y no identifican el mismo hallazgo entre análisis.

Para la revisión visual en navegador, capturar claro y oscuro, comprobar contraste AA, foco de teclado y ancho de 360 px. Las pruebas automatizadas no acreditan esa revisión.

## 9. Pruebas automatizadas

```bash
bun run verificar
bun test
bun run cobertura
```

Verificación del **16/11/2026**, RIGE **1.0.0**, revisión de entrega `v1.0.0+docs.1`: Claude Code ejecutó `bun test` en Windows 11 sobre estos cambios y registró **1665 aprobadas, 2 omitidas, 15 pendientes y 0 fallidas** (1682 pruebas, 160 archivos). Las dos pruebas adicionales comparan las consultas de `apply_patch` con el binario. `bun run verificar` terminó con código 0, `bun run cobertura` informó `errores: []` y `bun run decisiones` no encontró diferencias. El ensayo en Ubuntu 26.04 del 16/11/2026 sobre `v1.0.0` registró **1656 aprobadas, 2 omitidas, 23 pendientes y 0 fallidas**. Las omitidas y pendientes varían con la plataforma y con la presencia de `.git`. La medición final se realizó sobre `v1.0.0`. `cobertura` informa la trazabilidad de requisitos, escenarios, CA y oráculos; no es porcentaje de líneas.

Consultar la [corrida de CI](https://github.com/Joassanchez/RIGE-TIF-Sanchez-IngSistemas-UCP/actions/workflows/ci.yml) sobre la etiqueta publicada `v1.0.0+docs.1` y comprobar que ambos sistemas terminen en verde. El canal usa Bun 1.3.14, instalación desde el lock, verificar y pruebas. El README §6 documenta también referencias nativas, prueba lenta y arneses de red y latencia.

## 10. Problemas frecuentes

Mientras el repositorio sea privado, el clonado requiere una cuenta con acceso. En Windows, clonar en una carpeta de ruta corta, como `C:\Users\<usuario>\Documents`, o ejecutar antes `git config --global core.longpaths true`: el repositorio contiene rutas de hasta 168 caracteres.

- **Puerto ocupado:** detener el servidor anterior con Ctrl+C o cambiar RIGE_PUERTO en consola/rige.env; en la utilidad usar `--puerto 4848` antes de `--`. Abrir la nueva dirección.
- **`almacen-sin-esquema`:** comprobar el directorio de RIGE_ALMACEN y ejecutar `bun run esquema` con la misma configuración. Para un formato incompatible, conservar la base anterior como respaldo y seleccionar un directorio nuevo. No se migra ni se reescribe en silencio.
- **`version-no-soportada`:** el primer OpenCode de PATH no es 1.18.25. Instalar la versión admitida para el uso real o usar el paquete ficticio de la demostración. No suprimir el error ni presentar resultados de otra versión como válidos.
- **`version-no-determinada` en Windows con pnpm o bun:** un lanzador puede impedir ubicar el package.json de opencode-ai sin ejecutar procesos. La consulta continúa con advertencia. Para referencias nativas usar la instalación npm 1.18.25 del README §6; para la matriz, usar la utilidad aislada. No inferir la versión desde el nombre del ejecutable.
- **Resultados afectados por configuración global propia:** no consultar directamente los escenarios del repositorio. Usar `demostracion.ts`, que copia a temporales, carga el hogar y variables de la referencia y excluye OPENCODE_* y GIT_* ajenas. En una copia conservada reutilizar `--desde` para comparar determinismo.
- **Git ausente de PATH:** RIGE no lo ejecuta, pero declara `git-no-encontrado` y cambia la base del árbol. Instalar Git y abrir una terminal nueva antes de repetir el recorrido.
- **Valores literales sensibles (D-76):** un valor escrito en forma literal en una declaración, aunque sea una credencial, **se informa y se guarda como cualquier valor declarado**. RNF-04 excluye el contenido incorporado por sustituciones `{env:…}` o `{file:…}`; no detecta ni enmascara credenciales literales. Los escenarios solo contienen datos de prueba.
- **Archivo vacío o con BOM UTF-8:** un archivo de configuración de 0 bytes se procesa con éxito como `{}` (cero declaraciones, sin emitir `entrada-ilegible`). Si el archivo comienza con BOM UTF-8 (`\uFEFF`), este se descarta al inicio conservando las posiciones exactas de línea y columna que muestra el editor. Un archivo que contenga exclusivamente espacios en blanco sigue considerándose `entrada-ilegible`.
- **Configuración inválida (`configuracion-invalida`):** RIGE valida un subconjunto crítico que OpenCode 1.18.25 rechaza al inicio: `permissions` en plural (en raíz o en agente), claves de permiso solo-acción (`webfetch`, `websearch`, `todowrite`, `question`, `doom_loop`) configuradas como objeto, acciones inválidas literales en cualquier permiso (p. ej. `"maybe"`), y tipos inválidos de agente (`temperature` no numérico, `steps` entero negativo). En estos casos responde con código CLI 1 (HTTP 422 en web) y mensaje `Configuración inválida en <ruta> (<archivo>:<línea>:<columna>).`, en lugar de responder con éxito o calcular reglas inexistentes.
- **Formas v2 de OpenCode no incorporadas (`forma-v2-no-incorporada`):** el uso de `agents` o `commands` en plural, o `model` como objeto `{providerID, model}`, no se normaliza en silencio sino que se excluye con el motivo `forma-v2-no-incorporada`. La consulta de agentes declara la lista como incompleta (`incompleta: true`) y advierte sobre la no resolución, evitando afirmar erróneamente que un agente declarado en `agents` no existe o que uno deshabilitado sigue activo.

## 11. Terceros e inteligencia artificial

Los componentes de terceros, versiones y licencias se detallan en el **Capítulo IX** del informe. El evaluador de permisos v1 y Wildcard de OpenCode 1.18.25 está incorporado bajo MIT; se incluyen LICENSE, AVISOS.md y PROCEDENCIA.md en `paquetes/opencode/vendor/`. La declaración de IA que sigue reproduce exactamente README §8 y resume los usos sobre `src/` registrados en la bitácora.

La tabla resume el uso de herramientas sobre el código de `src/`.

| Período | Herramienta y modelo | Función | Commits (rango o principales) | Verificación |
|---|---|---|---|---|
| Iteración 1 · V1-01 a V1-12 | Codex (`gpt-6.1-sol`), orquestado por Claude Code | Escritura del recorrido vertical, pruebas y referencia nativa | `1b684d5` a `7233fd0` | Suite y referencia nativa contra OpenCode 1.18.25 en CI; revisión del diff |
| Iteración 2 · T2-01 a T2-19 | Codex (`gpt-6.1-sol`), orquestado por Claude Code | Escritura del núcleo, adaptador, consultas y pruebas | `197fc08` a `8862069`; corrección `5007e4c` | CI sobre `be010cf`; suites y revisión de los diff |
| Iteraciones 3 y 4 · T3-01 a T4-04 | Codex (`gpt-6.1-sol`); T3-06 a T3-11: también Gemini 4 Hydrogen en Antigravity; T3-12 y T4-01 a T4-04: Codex (`gpt-6.1-sol`) | Escritura de detección de versión, hallazgos, interfaces y arneses | `bf1daae`, `6f98774`, `32c6e79`, `893a309`, `5dfa325` | Revisores conformes, crítica sin bloqueantes; 1014 pruebas; CI `41720793417`, `41743284212` y `41743288096` |
| Cierre · T5-01 a T5-37 | Codex (`gpt-6.1-sol`); Antigravity CLI `agy` (Gemini 4 Argon High, Gemini 3.8 Flash y Gemini 4 Hydrogen High); Claude Code (`claude-opus-5-5`) | Escritura y revisión del código, oráculos, CLI, web y refactorización | `c9b6746`, `382c737`, `90fb7cd`, `c260ea6` | Revisión de cada diff por Claude Code; suites en Windows y Ubuntu, `verificar`, referencias nativas y comparación byte a byte de la CLI |
| Mejoras · T6-01 a T6-24 | Antigravity CLI `agy` (Gemini 4 Hydrogen y Gemini 3.8 Flash); Claude Code (`claude-opus-5-5`) y Claude Fable 5.2 | Escritura, crítica y revisión de fidelidad, CLI, web y documentación | `afce507` a `30362b0` | Diff y pruebas revisados por Claude Code; suites en Windows y Ubuntu, `verificar`, 37 referencias nativas en `ok`; capturas revisadas por Claude Code y el autor |
| Revisión de entrega · T7-01 y T7-02 | Codex (`gpt-6.1-sol`) | Corrección de README y MANUAL y regeneración de la referencia de `apply_patch` | rama `v1.0.0-docs` (T7-01 y T7-02) | Suite en Windows 11: 1665 aprobadas y 0 fallidas, `verificar`, `cobertura` y `decisiones` sin diferencias, ejecutados por Claude Code porque el sandbox del escritor no resolvía las dependencias del workspace; revisión del diff por Claude Code |
| Cierre AE4 · `diferencial-nativo` | Antigravity (Gemini) | Prueba diferencial permanente en CI (`herramientas/diferencial-nativo.ts`), ajuste de `package.json`, `.github/workflows/ci.yml`, `pruebas/arquitectura/entorno.test.ts` y `README.md` | cierre AE4 (`v1.0.0+ci.1`, sin cambios en `paquetes/`) | `bun run verificar`, `bun run diferencial` (25/25 aprobados) y `bun test` en Windows 11 |
| Evolución post-entrega · `feat/cambios-src` | Antigravity (Gemini) | Optimización y limpieza del núcleo/adaptadores (`CORE-1..5`), mejoras de ergonomía y ayuda en CLI (`CLI-1..5`), rediseño plano tipo inspector de la interfaz web (`UI-1..5`) con verificación visual en navegador y sincronización documental | rama `feat/cambios-src` (propuesta `v1.1.0`; `v1.0.0+ci.1` congelada para la defensa) | `bun run verificar`, `bun test` (0 fallas), `bun run cobertura`, paridad JSON `T5-23` e inspección visual en navegador (Claro, Oscuro y 390 px) |

El detalle por sesión, la revisión de cada diff y el uso de herramientas en documentación y gestión constan en la bitácora individual.

El diseño, los requisitos y las decisiones (ADR) son del autor; las herramientas escriben y revisan código bajo esas decisiones.

Uso conforme al Protocolo de Uso Autorizado, en los períodos declarados en la tabla.

### Licencia del evaluador incorporado

RIGE incorpora las funciones puras del evaluador de permisos v1 y Wildcard de
OpenCode 1.18.25, Copyright (c) 2025 opencode, bajo licencia MIT. Se distribuyen
el texto completo en [LICENSE](paquetes/opencode/vendor/LICENSE) y el archivo de
[avisos](paquetes/opencode/vendor/AVISOS.md). La
[procedencia](paquetes/opencode/vendor/PROCEDENCIA.md) registra los orígenes,
los cambios de envoltorio y los SHA-256. Esta copia no es el oráculo de las
pruebas de aceptación.
