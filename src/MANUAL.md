# Manual de despliegue de RIGE

## 1. Propósito y versión

RIGE resuelve y explica la configuración efectiva y su procedencia para **OpenCode 1.18.25**. Es local y de solo lectura sobre las entradas: únicamente guarda resoluciones en su almacén SQLite propio. Este manual describe RIGE **2.0.0** (ADR-117 y ADR-118), con etiqueta de entrega `v2.0.0` (commit y fecha en la [página de la etiqueta](https://github.com/Joassanchez/RIGE-TIF-Sanchez-IngSistemas-UCP/releases/tag/v2.0.0)): CLI sin cambios de comportamiento, API JSON local `/api/v1/*` y una interfaz web en React servida sin conexión.

La salida JSON de la CLI de `2.0.0` es idéntica a la de `v1.0.0` salvo el número de versión declarado (`versionRige`): 716 de 716 casos en los 51 escenarios del manifiesto (prueba permanente `pruebas/regresion/paridad-v100.test.ts` contra `pruebas/datos/cli-606fb04.bun.txt`) y 1867 de 1867 en el banco de problemas (`01-relevamiento/evidencia/paridad-cli-v100-v200_20261211.md`). La medición final, la prueba de este manual por un tercero y la corrida de CI `43955620014` (13 a 17/11/2026) se realizaron sobre `v1.0.0` y su etiqueta de entrega `v1.0.0+docs.1`; se conservan como datos históricos de `v1.0.0`.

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

Dependencias, instaladas por `bun install` desde el lock: de ejecución, `jsonc-parser` 3.3.1 (MIT) y, compiladas en la interfaz web, `react` y `react-dom` 19.3.1 con `scheduler` 0.28.0 (MIT); de desarrollo, `typescript` 7.0.2 (Apache-2.0), `@types/bun` 1.3.14 (MIT), `playwright-core` 1.65.2 (Apache-2.0), `@types/react` 19.3.3 y `@types/react-dom` 19.3.0 (MIT). El detalle por paquete está en README §3.

Solo la prueba en navegador (`bun run test:e2e`) requiere además Google Chrome instalado y, en Windows, Node.js en el `PATH`. No corre en `bun test`; en la CI corre en Ubuntu, no en Windows. No hace falta para instalar, ejecutar ni comprobar RIGE con este manual.

## 3. Obtención del código

Desde una carpeta del usuario, en Bash o PowerShell.

Mientras el repositorio sea privado, el clonado requiere una cuenta con acceso. En Windows, clonar en una carpeta de ruta corta, como `C:\Users\<usuario>\Documents`, o ejecutar antes `git config --global core.longpaths true`: el repositorio contiene rutas de hasta 168 caracteres.

```bash
git clone https://github.com/Joassanchez/RIGE-TIF-Sanchez-IngSistemas-UCP.git
cd RIGE-TIF-Sanchez-IngSistemas-UCP
git checkout v2.0.0
cd src
bun install --frozen-lockfile
```

Cada comando termina con código **0**. `bun install` ejecuta el `postinstall`, que compila la interfaz web en `paquetes/rige/web/activos-ui.ts` (archivo generado, fuera de git). Si se instaló con `--ignore-scripts`, compilarla antes de servir:

```bash
bun run build:ui
```

Sin la interfaz compilada, la CLI funciona igual, pero `bun run servir` termina con código 1 y el error `interfaz-sin-compilar`, que indica ejecutar `bun run build:ui`. Los pasos restantes parten de `src/`.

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

Código esperado **0**, JSON con `versionRige: "2.0.0"` y `almacen.versionEsquema: 2`. `bun run esquema` crea el directorio propio y `rige.db`, y aplica `paquetes/rige/infraestructura/sqlite/001_inicial.sql` y `002_formato2.sql` en orden. Es idempotente. Fuera de Windows, `arranque.ts` fija `umask 0o077`: el directorio del almacén queda con permisos 0700 y `rige.db` y sus archivos `-wal` y `-shm`, con 0600. El esquema de salida sigue en **2**, `user_version` en **2** y `formato_documento` en **2**. No se convierten ni reescriben resoluciones guardadas: un documento formato 2 anterior conserva en SQL su `version_rige`; las nuevas altas usan 2.0.0. Para un esquema incompatible, respaldar el almacén y elegir un directorio nuevo; nunca editarlo a mano ni esperar una migración silenciosa.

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

Las consultas de la CLI no escriben la base. Para cargar resoluciones de demostración, iniciar la web sobre la copia conservada y pulsar **Analizar proyecto** (§6 y RF-17 de §8). Se retienen las últimas 20 por proyecto.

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


Capacidades adicionales **comparar y recientes** (ADR-112, T5-14, ampliadas en T6-19; fuera de los 18 Must y de la medición ADR-098):

```bash
bun run rige -- comparar --desde <id-anterior> --hasta <id-abierto> [--agente <nombre>]
bun run rige -- comparar [--proyecto <carpeta>] [--agente <nombre>]
bun run rige -- recientes
bun run rige -- recientes --proyecto <carpeta>
```

Usan exclusivamente los análisis retenidos en `RIGE_ALMACEN`, sin releer entradas ni guardar: requieren el esquema creado explícitamente con `bun run esquema`. No crean un almacén ausente. `rige recientes --proyecto <carpeta>` lista todos los análisis guardados de ese proyecto en orden cronológico inverso (id, fecha, resumen de entradas), con su esquema validado. `rige comparar` sin `--desde` ni `--hasta` compara automáticamente los dos últimos análisis del proyecto en la carpeta actual o de `--proyecto <carpeta>` (con menos de dos análisis devuelve error de uso claro). La comparación muestra antes → después, ambas procedencias, agentes agregados o quitados y cantidades de claves cambiadas, nuevas, quitadas y sin cambio. `--agente` filtra solo la presentación textual; el JSON conserva el objeto íntegro.

Las rutas de claves son arreglos de segmentos: no se confunden puntos o barras dentro de un nombre. Un cambio puede ser de valor, de procedencia o de ambos. Las rutas no resueltas y las presencias inciertas quedan fuera de los conteos confirmados; se informa **comparación parcial**. Las sustituciones solo se comparan por su representación protegida, sin afirmar igualdad del contenido. No se comparan cadenas ni decisiones de permisos. `desde` es antes y `hasta` después, sin reordenar; un mismo id produce cero diferencias. Proyecto distinto o id inexistente: código CLI 1 (web 422 o 404); argumentos inválidos: CLI 2 (web 400); falla interna: CLI 70, stack solo con `--depurar`. No admiten `--tiempos` ni `--explicar`. Contratos esquema 2: `comparacion.json` y `proyectos-recientes.json`.

En la interfaz web, **Historial y Comparar** reúne la tabla **Análisis guardados** (marca el más reciente y el que está en vista) y **Comparar dos análisis**, con **Desde (antes)** y **Hasta (después)** y filtro por agente. `GET /api/v1/comparar?desde=<id>&hasta=<id>` devuelve el mismo JSON íntegro que la CLI; el filtro de agente afecta solo la presentación. En Inicio, **Proyectos recientes** lista los proyectos con su última foto, fecha y cantidad de análisis (máximo veinte); **Abrir** muestra esa foto y **Analizar de nuevo** lee las entradas actuales y guarda otra foto por `POST /api/v1/resoluciones`.

Capacidad adicional **reglas** (ADR-111, T5-13; fuera de los 18 Must):

```bash
bun run rige -- reglas --proyecto <ruta> --agente <nombre> [--lanzado-por <agente>] [--tiempos]
bun herramientas/demostracion.ts v2-decision -- reglas --agente build
```

En la interfaz web, **Reglas y Matriz** (`/analisis/<id>/reglas?agente=<nombre>`; API `GET /api/v1/resoluciones/<id>/reglas?agente=<nombre>[&lanzadoPor=<agente>]`) muestra la matriz general por sujeto y la cadena completa, con filtro por sujeto, patrón u origen y la opción **Solo declaradas**. La cadena muestra todas las reglas en orden, índices desde 1, efecto, procedencia y localización. La matriz incluye agentes activos y ocultos y el efecto general de cada sujeto de permiso; cada celda abre el simulador de **Permisos** precargado. Solo considera patrones literales `*`, con la coincidencia de sujetos del evaluador. Las reglas específicas pueden cambiar el resultado: consultar `permiso` para la acción concreta. `external_directory` es parcial, sin decisión general: muestra **parcial** y una sola leyenda explicativa. Una cadena incompleta conserva su error y celdas sin efecto; los agentes Markdown no observados y los motivos del listado incompleto se declaran aparte. La CLI resuelve una vez en memoria sin abrir el almacén; la web conserva la foto guardada aunque cambien archivos, entorno o worktree. `--explicar` amplía el texto y se ignora en JSON; `--tiempos` mide por stderr sin cambiar el JSON. Esquema de salida 2 propio, `esquemas/salida/reglas.json`.

Para el uso local con la configuración de §4 y el almacén de §5:

```bash
bun run servir
```

Debe informar `{"esquema":2,"direccion":"http://127.0.0.1:4747"}`. `RIGE_PUERTO` cambia el puerto; si se modifica, abrir `http://127.0.0.1:<puerto>`. Detener con **Ctrl+C**. Sin la interfaz compilada informa `interfaz-sin-compilar` (§3).

**Interfaz web (SPA).** Abrir `http://127.0.0.1:4747/`. Inicio muestra «Inspeccioná qué configuración rige en tu proyecto», el campo **Carpeta del proyecto**, el botón **Analizar proyecto** y **Proyectos recientes**. Analizar envía `POST /api/v1/resoluciones`, guarda el proyecto entero y abre el **Resumen** en `/analisis/<id>`, incluso sin agentes activos. La barra lateral agrupa la foto guardada (**Resumen**, **Agentes**, **Permisos**, **Reglas y Matriz**, **Historial y Comparar**) y la lectura en vivo del disco (**Hallazgos**, **Entradas**); **Ctrl+K** abre la paleta rápida y el pie dice «Local · solo lectura · sin red». El tema claro u oscuro se elige con el selector y parte de la preferencia del sistema.

- **Resumen** (`/analisis/<id>`): cifras de la foto, agentes con modo, origen y visibilidad, capas observadas por precedencia (las inferiores prevalecen) y hallazgos en vivo. **Analizar de nuevo** reutiliza la foto vigente si las entradas no cambiaron («Sin cambios en disco (foto vigente reutilizada)») o guarda una nueva.
- **Agentes** (`/analisis/<id>/agentes/<nombre>`): tabla **Clave**, **Valor vigente**, **Lo determina** y **Desplazadas**, con filtro por clave o valor (`/` lo enfoca) y por grupo; la ubicación declarada enlaza a VS Code. Pulsar una fila abre el panel de procedencia con la cadena de base a determinante; **Esc** lo cierra.
- **Permisos**: simulador con agente, forma de consulta (**Sujeto** o **Herramienta**), **Acción u objetivo**, **Como subagente de (opcional)** y **Pruebas rápidas**. El resultado muestra la decisión, la **Regla determinante** con patrón, efecto y origen, la protección nativa anulada cuando corresponde, declaraciones y advertencias, y ofrece copiar el comando CLI o el diagnóstico en Markdown.
- **Hallazgos** y **Entradas**: leen el disco en vivo, con el aviso «Lectura en vivo»; Entradas incluye el **Mapa de vías por precedencia** con las ocho vías soportadas y las tres no observadas (`remota-wellknown`, `remota-organizacion`, `preferencias-macos`).
- Cada vista ofrece **Descargar JSON** con la respuesta de la API.

**API local.** Las rutas están en la tabla única `rutasApi` (`paquetes/rige/web/api.ts`) y se publican en OpenAPI 3.1 en `GET /api/v1/openapi.json`:

| Método y ruta | Qué devuelve |
|---|---|
| `GET /api/v1/estado` | Versiones y estado del almacén |
| `GET /api/v1/esquemas` | Nombres de los esquemas de salida |
| `GET /api/v1/openapi.json` | Documento OpenAPI 3.1 |
| `GET /api/v1/recientes[?proyecto=<carpeta>]` | Proyectos recientes, o historial del proyecto |
| `POST /api/v1/resoluciones` | Analiza y guarda la foto (`{"proyecto": "<carpeta>", "agente"?: "<nombre>"}`); 201 con `Location` |
| `GET /api/v1/resoluciones/{id}` | Resumen de la foto |
| `GET /api/v1/resoluciones/{id}/agentes` | Agentes de la foto |
| `GET /api/v1/resoluciones/{id}/agentes/{nombre}[?clave=<ruta>]` | Valores efectivos, como `rige valores` |
| `GET /api/v1/resoluciones/{id}/permiso?agente=…&(herramienta\|sujeto)=…&objetivo=…[&lanzadoPor=…]` | Decisión, como `rige permiso --explicar` |
| `GET /api/v1/resoluciones/{id}/reglas?agente=…[&lanzadoPor=…]` | Cadena y matriz, como `rige reglas` |
| `GET /api/v1/entradas?proyecto=<carpeta>` | Entradas y mapa de vías actuales |
| `GET /api/v1/hallazgos?proyecto=<carpeta>` | Hallazgos actuales, con explicación |
| `GET /api/v1/credenciales?proyecto=<carpeta>` | Posibles credenciales literales actuales, con vista previa redactada |
| `GET /api/v1/eventos?proyecto=<carpeta>` | Flujo SSE de avisos de cambio en disco; máximo 8 conexiones simultáneas |
| `GET /api/v1/comparar?desde=<id1>&hasta=<id2>` | Comparación, como `rige comparar` |

Las rutas de la interfaz son `/` y `/analisis/<id>[/agentes/<nombre>|/permisos|/reglas|/historial|/hallazgos|/entradas]`. Las de `1.0.0` (`/resolver`, `/resoluciones/...`, `/estilos.css`) ya no existen.

**Política HTTP (RNF-09).** Escucha solo en `127.0.0.1`. Exige `Host` igual a `127.0.0.1:<puerto>` o `localhost:<puerto>` y, si llega `Sec-Fetch-Site`, que valga `same-origin` o `none` (si no, 403). `POST /api/v1/resoluciones` es la única escritura y solo escribe en el almacén propio; exige `Origin` local si está presente, `Content-Type: application/json` y cuerpo de hasta 64 KiB. Todo otro método responde 405 con `Allow`. Sin CORS. Cabeceras: CSP `default-src 'self'` con `frame-ancestors 'none'`, `nosniff`, `Referrer-Policy: no-referrer`, `Cross-Origin-Resource-Policy: same-origin` y `Cross-Origin-Opener-Policy: same-origin`. Caché: `no-store` en las respuestas con valores declarados (valores, permiso, reglas, comparar) y, por defecto, en el resto de la API; `no-cache` con `ETag` en el resumen y los agentes de una foto; `public, max-age=300` solo en esquemas, OpenAPI y activos.

**Estados y códigos de error de la API** (JSON `{"esquema":2,"error":{"codigo","mensaje",…}}`; fuente: `CATALOGO_ERRORES` en `paquetes/rige/aplicacion/errores.ts` y OpenAPI):

| HTTP | Códigos |
|---|---|
| 400 | `solicitud-invalida` |
| 403 | `origen-rechazado` |
| 404 | `proyecto-inexistente`, `resolucion-inexistente`, `agente-inexistente`, `agente-sin-declaraciones`, `ruta-inexistente` |
| 405 | `metodo-no-permitido` (con `Allow`) |
| 422 | `configuracion-invalida`, `via-no-soportada`, `version-no-soportada`, `contenido-no-soportado`, `entrada-ilegible`, `cadena-incompleta`, `clave-no-resuelta`, `analisis-insuficientes`, `resoluciones-de-otro-proyecto`, y todo código de uso fuera del catálogo |
| 500 | `interno` (también para `puerto-ocupado` y `entorno-incompleto`) |
| 503 | `almacen-sin-esquema` (pista «Probá: rige esquema»), `servicio-no-disponible` (incluido el tope de 8 conexiones SSE), `interfaz-sin-compilar` (solo lo emite la CLI, antes de servir) |

**Credenciales literales (D-21).** La interfaz muestra el valor literal completo con el aviso «Posible credencial escrita en forma literal» en Agentes, en Historial y Comparar y en el panel de procedencia; Hallazgos lista las posibles credenciales con una vista previa redactada y el aviso. La detección es heurística: patrones fijos y nombres de clave como `apiKey`, `token`, `secret`, `password` o `authorization` con valor literal no vacío. Un literal no reconocido sigue visible, sin aviso. Lo sustituido (`{env:}`, `{file:}`) nunca se muestra. El valor completo también sale por la API, por **Descargar JSON** y en el almacén; RIGE no reemplaza a un gestor de secretos.

**Límites declarados.** La API no autentica: cualquier usuario del mismo equipo que llegue al puerto local puede consultarla (§7). Un servidor por almacén: la caché de cinco Resoluciones se invalida solo en el propio proceso. `POST /api/v1/resoluciones` responde 201 con `Location` aun cuando reutiliza la foto vigente sin cambios. Hallazgos, Entradas y Credenciales dentro de un análisis muestran el estado actual del disco, con aviso.

Recorrido `v1-precedencia`: detener primero cualquier servidor y usar la copia de §5:

```bash
bun herramientas/demostracion.ts --desde "<RAIZ>" -- servir
```

La utilidad ejecuta `esquema` antes de servir, imprime proyecto y almacén para completar la pantalla y publica la misma dirección local. Puede usar otro puerto con `--puerto 4848` antes de `--`; en pruebas se elige uno libre, nunca el 4747. Ctrl+C detiene el subproceso; al reiniciar con la misma `raiz` conserva la base.

Completar **Carpeta del proyecto** con `<PROYECTO>` y pulsar **Analizar proyecto**. En **Agentes**, elegir **build** y escribir `temperature` en el filtro. Comprobar `0.3`, **Lo determina** `proyecto/opencode.jsonc:6:7` (vía proyecto) y las desplazadas `0.1` y `0.2` en ese orden; pulsar la fila para ver la cadena en el panel de procedencia. Guardar `/analisis/<id>/agentes/build?q=temperature`; detener y reiniciar con la misma copia y abrir esa URL: conserva los valores de la foto. Para contrastar con la CLI, `GET /api/v1/resoluciones/<id>/agentes/build` (o **Descargar JSON** en Agentes) corresponde a `valores --agente build --json` completo, y `GET /api/v1/resoluciones/<id>/agentes/build?clave=temperature` a la consulta con `--clave temperature`.

## 7. Usuario de demostración

RIGE **no tiene usuario de demostración ni acceso con credenciales**. Es local, de solo lectura sobre las entradas y escucha solo en **127.0.0.1**. La API no autentica: cualquier usuario del mismo equipo que llegue al puerto local puede consultar los datos, incluidos los valores literales guardados. RIGE supone un equipo de un solo usuario; no hay rol ni contraseña que configurar.

## 8. Verificación

Para comprobar las dos salidas en una copia temporal, consultar la misma clave con `--texto` y `--json`; comparar los datos y pedir `--todo` para ver los valores de fábrica. En una consola, comprobar color y repetir con NO_COLOR definida incluso vacía, o con TERM=dumb; verificar FORCE_COLOR=1 por tubería. Redirigir stdout y comprobar que el formato automático vuelve a JSON. `--texto` por tubería debe carecer de ANSI. Probar `rige estado` antes y después de crear el esquema, `hallazgos --estricto` comprobando el código de salida 3 ante hallazgos y 0 sin ellos, y la ayuda/versión con configuración inválida: ambas deben funcionar. Las pruebas T5-23 y la condición `R:\src`/TEMP 8.3 se ejecutan con los comandos del README §6; el enlace Windows se prueba aislado en PowerShell y cmd desde un temporal con espacios.

Al contrastar paridad o guardar resultados completos, agregar `--json` a las consultas siguientes. La prueba de regresión contra `f085d3d` compara stdout/stderr como buffers y códigos, con las mismas rutas absolutas, cwd, entradas y estado inicial restaurado; la única normalización es el literal `"versionRige"` (ADR-118). No sustituye rutas ni reserializa el resultado. Tiempos y stacks se verifican por contrato por ser variables. La paridad con la versión medida `v1.0.0` se comprueba con `bun run paridad` (o `bun test pruebas/regresion/paridad-v100.test.ts`): la CLI congelada `pruebas/datos/cli-606fb04.bun.txt` y la actual, sobre los 51 escenarios del manifiesto en `--json`, deben coincidir en código, stdout y stderr salvo `"versionRige"` (716 de 716).

Los escenarios `v6-*` verifican la fidelidad de normalización por archivo contra las referencias oficiales de OpenCode 1.18.25: `v6-permiso-cadena-fusion` comprueba la normalización previa de `permission: "allow"` antes de fusionar entre global y proyecto evitando inversiones de decisión; `v6-clave-duplicada` verifica que la última ocurrencia en el mismo objeto reemplaza a las anteriores; `v6-bom-vacio` comprueba que un archivo de 0 bytes se trata como `{}` con cero declaraciones sin error y que el BOM UTF-8 se ignora manteniendo las posiciones exactas de línea y columna; `v6-plurales-v2` comprueba que `agents`, `commands` y `model` objeto se declaran no resueltos con motivo `forma-v2-no-incorporada`; y `v6-config-invalida` verifica el rechazo visible con `configuracion-invalida` de las configuraciones inválidas que OpenCode rechaza.

Recorrer en la interfaz **Inicio → Resumen → Agentes → Permisos / Hallazgos** en ambos temas y a 390 px (y 360 px). Comprobar la barra lateral con la foto guardada y la lectura en vivo, el aviso «Lectura en vivo» en Hallazgos y Entradas, **Descargar JSON** en cada vista y que repetir **Analizar de nuevo** sin cambios en disco informe «Sin cambios en disco (foto vigente reutilizada)» sin guardar un análisis duplicado. Consultar `read .env` en **Permisos**: comprobar decisión, **Regla determinante** y protección nativa, y contrastar la explicación con la CLI. Probar la forma **Herramienta**, **Como subagente de (opcional)** y un comando compuesto sin decisión. Revisar **Reglas y Matriz** (celda que abre el simulador, **Solo declaradas**), **Historial y Comparar** y **Entradas** con el mapa de vías. En un proyecto con un valor literal que parezca credencial, comprobar el aviso «Posible credencial escrita en forma literal» junto al valor completo. Las capturas en ambos temas y a 360–390 px corresponden a la revisión visual del ingeniero; `bun run test:e2e` automatiza ocho flujos en Chrome y las pruebas de `pruebas/arquitectura/contraste-wcag.test.ts` verifican los contrastes AA de los tokens.

Probar una carpeta inexistente: Inicio debe mostrar el error `proyecto-inexistente` sin guardar.

Las capacidades adicionales se verifican sobre una misma copia temporal conservada: analizar, cambiar `temperature` y analizar de nuevo; abrir **Historial y Comparar** o ejecutar `bun run rige -- comparar --desde <id1> --hasta <id2>`. Contrastar ambos valores y procedencias, volver a Inicio y comprobar **Proyectos recientes** frente a `bun run rige -- recientes`. No se atribuyen a estas capacidades resultados de productividad de ADR-098.

En las verificaciones de RF-03 y RF-17, abrir **Agentes → build** y escribir `temperature` en el filtro. El filtro solo oculta filas y conserva la respuesta completa de valores: para compararla con la CLI usar `valores --agente build`, sin `--clave`. Revisar **Historial y Comparar**, las marcas del análisis en vista y del más reciente, y las comparaciones consecutivas. Comprobar ambos temas, foco y ancho de 360 px en navegador.

Prueba de humo (desde `src/`, idéntica en Bash y PowerShell):

```bash
bun herramientas/demostracion.ts v1-precedencia -- valores --agente build --clave temperature
```

Esperar código **0**, stderr vacío y un objeto esquema 2, versión RIGE 2.0.0. Comparar `valores[0].rastro.valor` = **0.3**; `determinante.referencia` termina en **`/proyecto/opencode.jsonc`**, posición **línea 6, columna 7**, vía `proyecto`; `desplazadas` contiene **0.1 y 0.2, en ese orden**, de `opencode.json:5:7` y `proyecto/opencode.json:5:7`. Hay tres entradas observadas. La prueba automatizada normaliza `\` a `/` y sustituye la raíz temporal por `<RAIZ>` al comparar las referencias. **No se promete igualdad literal del JSON entre máquinas o copias temporales distintas**: rutas y resúmenes pueden variar. Repetir sobre una misma copia conservada sí permite comprobar determinismo byte a byte.

En la matriz, `demo E -- COMANDO` abrevia **`bun herramientas/demostracion.ts E -- COMANDO`**; `demo --desde "<RAIZ>" -- COMANDO` usa la copia conservada de §5. Cada comando de respaldo se ejecuta desde `src/` como `bun test <archivo>`. Las filas RNF son controles técnicos, no inferencias a partir de una pantalla.

| Requisito | Preparación | Comando o pantalla | Resultado observable | Prueba automatizada |
|---|---|---|---|---|
| Capacidad adicional · ADR-111 (sin Must nuevo) | Copia aislada `v2-decision` | `demo v2-decision -- reglas --agente build`; en Permisos, abrir cadena y matriz | Cadena completa, prevalencia general por sujeto, limitaciones y JSON idéntico en CLI y web; foto guardada inmutable | `pruebas/regresion/reglas-cadena-matriz.test.ts`; `reglas-cli.test.ts`; `reglas-web.test.ts` |
| Capacidad adicional · ADR-112 (sin Must nuevo) | Dos fotos de una copia `v1-precedencia` | `bun run rige -- comparar --desde <id1> --hasta <id2>`; `bun run rige -- recientes` | Cambio y ambas procedencias, Proyectos recientes, consultas sin escrituras, paridad CLI/web | `pruebas/regresion/comparacion-historial.test.ts` |
| RF-01 | Copia aislada `v1-precedencia` | `demo v1-precedencia -- valores --agente build --clave temperature`; repetir sin `--clave temperature` | 0.3, origen proyecto/opencode.jsonc:6:7, desplazadas 0.1 y 0.2; sin clave aparece el mismo rastro junto a las demás claves | `pruebas/aceptacion/RF-01.test.ts` |
| RF-02 | `v2-decision`, hogar y Git de su referencia | `demo v2-decision -- permiso --agente build --herramienta read --objetivo .env --explicar` | allow, regla declarada `*.env` determinante sobre ask nativo, cadena, procedencia y explicación de prevalencia | `pruebas/aceptacion/RF-02.test.ts`; `RF-02-explicacion.test.ts` |
| RF-03 | Preparar `v1-precedencia` una sola vez con `--preparar` | Repetir dos veces `demo --desde "<RAIZ>" -- valores --agente build --clave temperature`; servir esa copia, pulsar **Analizar proyecto** y comparar `GET /api/v1/resoluciones/<id>/agentes/build?clave=temperature` | Salidas CLI idénticas en la misma copia; objeto de valores igual al de la API, esquema 2. Para permiso y hallazgos repetir sus consultas con y sin `--explicar` sobre la misma copia | `pruebas/aceptacion/RF-03.test.ts` |
| RF-04 | `v3-entradas` y `v3-entradas-ilegible`, variables cargadas desde sus referencias | `demo v3-entradas -- entradas`; `demo v3-entradas-ilegible -- entradas` | Siete tipos de vía sembrados en el escenario (la vía administrada no se siembra), con orden y legibilidad; solo la entrada sembrada proyecto/.opencode/opencode.json es ilegible en el segundo caso | `pruebas/aceptacion/RF-04.test.ts` |
| RF-05 | Paquete ficticio 1.18.24, sin tocar la instalación real | `bun herramientas/demostracion.ts v1-precedencia --version 1.18.24 -- valores --agente build` | stdout vacío, stderr con version-no-soportada (esperada 1.18.25, detectada 1.18.24), código 1 | `pruebas/aceptacion/RF-05.test.ts` |
| RF-06 | `v2-decision`, build sin descripción declarada | `demo v2-decision -- valores --agente build --clave description`; consultar además el permiso read .env de RF-02 | description implícita, sin entrada atribuida ni desplazadas; cadena distingue nativo de declarado | `pruebas/aceptacion/RF-06.test.ts` |
| RF-07 | Defectos y controles de MANIFIESTO.defectos: entradas-ilegible/entradas, permiso-invalido/control-permiso, sustituciones/control-sustituciones, referencias/control-referencias, sin-efecto/control-sin-efecto, sin-uso/control-sin-uso (todos con prefijo v3-) | Para cada par: `demo <escenario> -- hallazgos --explicar`; servir la copia preparada, analizarla y abrir **Hallazgos** (o `GET /api/v1/hallazgos?proyecto=<PROYECTO-codificado>`) para contrastar con la web | Seis tipos sembrados, causa y ubicación; cada defecto desaparece en su control. Los hallazgos parciales se declaran, sin confundirlos con cero defectos | `pruebas/aceptacion/RF-07.test.ts` |
| RF-08 | `v2-decision` | `demo v2-decision -- permiso --agente build --herramienta bash --objetivo "ls \| cat"` (escribir la barra sin la contrabarra de escape de esta tabla) | decision null, motivo de comando compuesto, código 0 | `pruebas/aceptacion/RF-08.test.ts` |
| RF-09 | `v3-proteccion-env`, Git en proyecto | `demo v3-proteccion-env -- permiso --agente build --herramienta read --objetivo .env --explicar` | allow y advertencia proteccion-nativa-anulada; se identifican la regla nativa y la declarada | `pruebas/aceptacion/RF-09.test.ts` |
| RF-16 | `v2-agentes` | `demo v2-agentes -- agentes` | Incluye zeta como subagente y registra explore eliminado por disable; nativos primero y nombres ordenados | `pruebas/aceptacion/RF-16.test.ts` |
| RF-17 | Copia `v1-precedencia` conservada de §5; servidor aislado de §6 | En Inicio: **Carpeta del proyecto** = ruta `proyecto` impresa, **Analizar proyecto**. Abrir **Agentes → build**, filtrar `temperature`; verificar desplazadas 0.1 y 0.2. Guardar la URL `/analisis/<id>/agentes/build?q=temperature`; Ctrl+C, reiniciar con la misma raiz, abrir esa URL | Recupera 0.3 y procedencia de la foto guardada sin releer las entradas; **Historial y Comparar** disponible. La retención de 20 se comprueba técnicamente | `pruebas/aceptacion/recorrido-v1.test.ts`; `paquetes/rige/infraestructura/sqlite/resoluciones.test.ts` |
| RNF-01 | Escenarios temporales; resúmenes SHA-256 antes y después de consultar y guardar | `bun test pruebas/aceptacion/RF-01.test.ts pruebas/aceptacion/recorrido-v1.test.ts` | Mismos bytes de entradas; solo cambia el almacén propio | `pruebas/aceptacion/RF-01.test.ts`; `pruebas/aceptacion/recorrido-v1.test.ts` |
| RNF-02 | Capturas por plataforma, derivaciones y límites declarados separados | `bun test pruebas/aceptacion/RNF-02.test.ts pruebas/aceptacion/T5-06c.test.ts` | Coincidencia de valores y decisiones utilizables con OpenCode 1.18.25; 37 referencias nativas en ok (incluidos los escenarios v6-*); recuento explícito de evidencia, pendientes y límite core.worktree de ADR-101 W-B según comparación en esa plataforma | `pruebas/aceptacion/RNF-02.test.ts`; `pruebas/aceptacion/T5-06c.test.ts` |
| RNF-03 | Análisis de dependencias y adaptador ficticio | `bun test pruebas/aceptacion/RNF-03.test.ts` | Cero dependencias del núcleo hacia OpenCode, cero identificadores de herramienta; adaptador ficticio resuelto sin cambiar el núcleo | `pruebas/aceptacion/RNF-03.test.ts` |
| RNF-04 | Sustituciones de entorno, archivo y entrada de variable con marcadores conocidos | `bun test pruebas/aceptacion/RNF-04.test.ts` | Cero apariciones del contenido en CLI, web, diagnóstico, depuración y SQLite; origen y condición conservados | `pruebas/aceptacion/RNF-04.test.ts` |
| RNF-05 | Arnés con fetch bloqueado y comparación sin red; Ubuntu con strace para monitor | `bun test pruebas/aceptacion/RNF-05.test.ts`; procedimiento `herramientas/sin-red.md` | Cero conexiones salientes de análisis y mismo resultado sin red. La prueba strace se omite en Windows; no acredita allí el monitor Linux | `pruebas/aceptacion/RNF-05.test.ts` |
| RNF-09 | Subproceso web en puerto libre y solicitudes HTTP técnicas | `bun test pruebas/aceptacion/RNF-09.test.ts` | Host ajeno y Sec-Fetch-Site u Origin ajenos rechazados con 403; todo método distinto de GET (y de POST en `/api/v1/resoluciones`) rechazado con 405 y `Allow`; cero cabeceras CORS | `pruebas/aceptacion/RNF-09.test.ts` |
| RNF-10 | Copia MIT incorporada en vendor y sus hashes de procedencia | `bun test pruebas/aceptacion/RNF-10.test.ts` | Copyright, LICENSE y AVISOS presentes; resúmenes coinciden con PROCEDENCIA.md | `pruebas/aceptacion/RNF-10.test.ts` |
| Capacidad de `2.0.0` · credenciales literales (D-21) | Proyecto temporal con un token sintético en un valor declarado | `bun run test:e2e` (flujos 1, 2 y 5); en la web, Agentes y Hallazgos | Valor completo con el aviso «Posible credencial escrita en forma literal» en Agentes; vista previa redactada con aviso en Hallazgos | `herramientas/prueba-e2e.ts`; `paquetes/contratos/credenciales.test.ts` |

Para escribir el comando de RF-08 sin escape de tabla:

```bash
bun herramientas/demostracion.ts v2-decision -- permiso --agente build --herramienta bash --objetivo "ls | cat"
```

En RF-03, contrastar la respuesta de la API (o el archivo de **Descargar JSON**) con la consulta CLI equivalente en `--json`: el resumen (`GET /api/v1/resoluciones/<id>`) trae los **agentes** de la foto; los valores de un agente, el mismo objeto que `valores`. **Entradas** y **Hallazgos** responden con el estado actual del disco.

En **Agentes**, cada valor muestra **Lo determina** y las **Desplazadas**; el panel de procedencia presenta la cadena de base a determinante. **Historial y Comparar** conserva veinte análisis, marca el más reciente y el que está en vista y permite comparar dos de ellos.

Las ubicaciones locales con posición estructurada son enlaces a **VS Code** (`vscode://file/`): muestran el nombre corto y línea/columna, y la ruta completa en la ayuda. No muestran contenido ni fragmentos del archivo. Variables, referencias remotas y rutas relativas permanecen como texto.

Para la revisión visual en navegador, capturar claro y oscuro, comprobar contraste AA, foco de teclado y ancho de 360 px. Las pruebas automatizadas no acreditan esa revisión.

## 9. Pruebas automatizadas

```bash
bun run verificar
bun test
bun run cobertura
bun run paridad
```

Niveles y scripts (`test:unidad`, `test:integracion`, `test:aceptacion`, `test:arquitectura`, `test:herramientas`, `test:e2e`) en [pruebas/README.md](pruebas/README.md). `bun run test:e2e` requiere Google Chrome y, en Windows, Node.js en el `PATH` (§2).

**Verificación de `2.0.0` (12/12/2026, cierre de `src/`; `01-relevamiento/evidencia/verificacion-v200_20261212.md`):**

- Windows 11, ruta normal: `bun run verificar` con código 0; `bun test` con **1607 aprobadas, 4 omitidas, 15 pendientes y 0 fallidas** (1626 pruebas, 160 archivos).
- Windows 11 con unidad `R:` (`subst`) y `TEMP`/`TMP` en nombre corto 8.3: `bun test` con **1607 aprobadas, 4 omitidas y 0 fallidas**.
- `bun run test:e2e`: 8 flujos aprobados en Google Chrome sin cabeza.
- Paridad con la CLI congelada de `606fb04`: **716 de 716** consultas JSON idénticas en 51 escenarios, normalizando solo `versionRige`.
- Linux, contenedor de referencia `rige-medicion:congelada` (Ubuntu 26.04.1, Bun 1.3.14), sin red: **RNF-07** CA-1 con peor caso 101,05 ms en `valores` y 65,96 ms en `permiso` (en `v1.0.0`, el 15/11/2026: 87,41 ms y 79,24 ms); **E-01** con diez veces más archivos, todas las consultas debajo de 2000 ms y cociente ≤ 1,95 frente al umbral de 10; **RNF-05** sin diferencias en los 266 subcomandos de 51 escenarios y, con `strace`, cero `connect`, `sendto` y `sendmsg` en los 205 subcomandos trazados (39 escenarios); `RNF-05.test.ts` con 8 aprobadas. La suite completa en el contenedor registró 1598 aprobadas, 3 omitidas, 23 pendientes y 3 fallidas, las tres de T0-04 por el `typescript` copiado desde Windows con solo su binario nativo de Windows; en la CI, `bun install` instala el de Linux.

**Histórico de `v1.0.0`.** Verificación del **16/11/2026**, RIGE **1.0.0**, revisión de entrega `v1.0.0+docs.1`: Claude Code ejecutó `bun test` en Windows 11 y registró **1665 aprobadas, 2 omitidas, 15 pendientes y 0 fallidas** (1682 pruebas, 160 archivos). `bun run verificar` terminó con código 0, `bun run cobertura` informó `errores: []` y `bun run decisiones` no encontró diferencias. El ensayo en Ubuntu 26.04 del 16/11/2026 sobre `v1.0.0` registró **1656 aprobadas, 2 omitidas, 23 pendientes y 0 fallidas**; la corrida de CI de `v1.0.0+docs.1` es la n.º `43955620014`. Las omitidas y pendientes varían con la plataforma y con la presencia de `.git`. `cobertura` informa la trazabilidad de requisitos, escenarios, CA y oráculos; no es porcentaje de líneas.

Consultar la [corrida de CI sobre la etiqueta publicada `v2.0.0`](https://github.com/Joassanchez/RIGE-TIF-Sanchez-IngSistemas-UCP/actions?query=branch%3Av2.0.0), con su número y fecha, y comprobar que ambos sistemas terminen en verde. El canal usa Bun 1.3.14, instalación desde el lock, verificar, pruebas, prueba lenta y control de cobertura en Ubuntu y Windows, y `test:e2e` solo en Ubuntu. El README §6 documenta también referencias nativas, prueba lenta y arneses de red y latencia; la receta del contenedor de medición de RNF-07 y RNF-05 está en [herramientas/contenedor-medicion/LEEME.md](herramientas/contenedor-medicion/LEEME.md).

## 10. Problemas frecuentes

Mientras el repositorio sea privado, el clonado requiere una cuenta con acceso. En Windows, clonar en una carpeta de ruta corta, como `C:\Users\<usuario>\Documents`, o ejecutar antes `git config --global core.longpaths true`: el repositorio contiene rutas de hasta 168 caracteres.

- **Puerto ocupado:** detener el servidor anterior con Ctrl+C o cambiar RIGE_PUERTO en consola/rige.env; en la utilidad usar `--puerto 4848` antes de `--`. Abrir la nueva dirección.
- **`almacen-sin-esquema`:** comprobar el directorio de RIGE_ALMACEN y ejecutar `bun run esquema` con la misma configuración. Para un formato incompatible, conservar la base anterior como respaldo y seleccionar un directorio nuevo. No se migra ni se reescribe en silencio.
- **`version-no-soportada`:** el primer OpenCode de PATH no es 1.18.25. Instalar la versión admitida para el uso real o usar el paquete ficticio de la demostración. No suprimir el error ni presentar resultados de otra versión como válidos.
- **`version-no-determinada` en Windows con pnpm o bun:** un lanzador puede impedir ubicar el package.json de opencode-ai sin ejecutar procesos. La consulta continúa con advertencia. Para referencias nativas usar la instalación npm 1.18.25 del README §6; para la matriz, usar la utilidad aislada. No inferir la versión desde el nombre del ejecutable.
- **Resultados afectados por configuración global propia:** no consultar directamente los escenarios del repositorio. Usar `demostracion.ts`, que copia a temporales, carga el hogar y variables de la referencia y excluye OPENCODE_* y GIT_* ajenas. En una copia conservada reutilizar `--desde` para comparar determinismo.
- **Git ausente de PATH:** RIGE no lo ejecuta, pero declara `git-no-encontrado` y cambia la base del árbol. Instalar Git y abrir una terminal nueva antes de repetir el recorrido.
- **Valores literales sensibles (D-21):** un valor escrito en forma literal en una declaración, aunque sea una credencial, **se informa y se guarda como cualquier valor declarado**, también por la API y en el almacén. La interfaz web agrega el aviso heurístico «Posible credencial escrita en forma literal» junto al valor visible; un literal no reconocido no lleva aviso. RNF-04 excluye el contenido incorporado por sustituciones `{env:…}` o `{file:…}`. Los escenarios solo contienen datos de prueba.
- **Archivo vacío o con BOM UTF-8:** un archivo de configuración de 0 bytes se procesa con éxito como `{}` (cero declaraciones, sin emitir `entrada-ilegible`). Si el archivo comienza con BOM UTF-8 (`\uFEFF`), este se descarta al inicio conservando las posiciones exactas de línea y columna que muestra el editor. Un archivo que contenga exclusivamente espacios en blanco sigue considerándose `entrada-ilegible`.
- **Configuración inválida (`configuracion-invalida`):** RIGE valida un subconjunto crítico que OpenCode 1.18.25 rechaza al inicio: `permissions` en plural (en raíz o en agente), claves de permiso solo-acción (`webfetch`, `websearch`, `todowrite`, `question`, `doom_loop`) configuradas como objeto, acciones inválidas literales en cualquier permiso (p. ej. `"maybe"`), y tipos inválidos de agente (`temperature` no numérico, `steps` entero negativo). En estos casos responde con código CLI 1 (HTTP 422 en web) y mensaje `Configuración inválida en <ruta> (<archivo>:<línea>:<columna>).`, en lugar de responder con éxito o calcular reglas inexistentes.
- **Formas v2 de OpenCode no incorporadas (`forma-v2-no-incorporada`):** el uso de `agents` o `commands` en plural, o `model` como objeto `{providerID, model}`, no se normaliza en silencio sino que se excluye con el motivo `forma-v2-no-incorporada`. La consulta de agentes declara la lista como incompleta (`incompleta: true`) y advierte sobre la no resolución, evitando afirmar erróneamente que un agente declarado en `agents` no existe o que uno deshabilitado sigue activo.
- **`interfaz-sin-compilar` al servir:** falta `paquetes/rige/web/activos-ui.ts`, por ejemplo tras `bun install --ignore-scripts`. Ejecutar `bun run build:ui` y volver a servir. La CLI no se ve afectada.
- **`test:e2e` falla al lanzar el navegador:** instalar Google Chrome; en Windows, además, Node.js en el `PATH`. No afecta a `bun test` ni al uso de RIGE.
- **`servicio-no-disponible` (503) en los avisos de cambio:** se alcanzó el máximo de 8 conexiones SSE; cerrar pestañas abiertas de la interfaz.

## 11. Terceros e inteligencia artificial

Los componentes de terceros, versiones y licencias se detallan en el **Capítulo IX** del informe y en README §3. El evaluador de permisos v1 y Wildcard de OpenCode 1.18.25 está incorporado bajo MIT; se incluyen LICENSE, AVISOS.md y PROCEDENCIA.md en `paquetes/rige/opencode/vendor/`. React, react-dom y scheduler (MIT) se incorporan compilados en `paquetes/rige/web/activos-ui.ts` con sus avisos de licencia. La declaración de IA que sigue reproduce exactamente README §8 y resume los usos sobre `src/` registrados en la bitácora.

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
| Versión 2.0.0 · API y SPA (ADR-117) | Antigravity (Gemini) | API JSON `/api/v1/*`, OpenAPI 3.1, SPA React sin conexión, SSE y detección de credenciales | `637941e` (10/12/2026) | Verificación posterior en el cierre del 12/12/2026: suite completa, `bun run verificar`, `bun run test:e2e` y `bun run paridad` (716 de 716) |
| Versión 2.0.0 · arquitectura en capas | Antigravity (Gemini) | Tres paquetes y seis capas, endurecimiento de CLI, web, UI y herramientas | `c94cb84` (11/12/2026) | Verificación posterior en el cierre del 12/12/2026: suite completa, `bun run verificar`, `bun run test:e2e` y `bun run paridad` (716 de 716) |
| Versión 2.0.0 · unificación de versión (ADR-118) | Claude Code (Claude Opus 5.5) | Manifiestos, lock y pruebas de versión en `2.0.0` | `143fad9` (12/12/2026) | Suite completa, `bun run paridad` (716 de 716) y revisión del autor antes del commit |
| Cierre de `src/` · 2.0.0 (12/12/2026) | Claude Code (Opus 5.5) como ingeniero; subagentes de Claude como revisores y escritores | Revisión de seguridad, conformidad y crítica; correcciones de instalación, API, UI, CLI, paridad permanente y documentación de `src/` | `fb25c4a` (12/12/2026) | `bun test`, `bun run verificar`, `bun run test:e2e` y paridad 716/716 |

El detalle por sesión, la revisión de cada diff y el uso de herramientas en documentación y gestión constan en la bitácora individual.

El diseño, los requisitos y las decisiones (ADR) son del autor; las herramientas escriben y revisan código bajo esas decisiones.

Uso conforme al Protocolo de Uso Autorizado, en los períodos declarados en la tabla.

### Licencia del evaluador incorporado

RIGE incorpora las funciones puras del evaluador de permisos v1 y Wildcard de
OpenCode 1.18.25, Copyright (c) 2025 opencode, bajo licencia MIT. Se distribuyen
el texto completo en [LICENSE](paquetes/rige/opencode/vendor/LICENSE) y el archivo de
[avisos](paquetes/rige/opencode/vendor/AVISOS.md). La
[procedencia](paquetes/rige/opencode/vendor/PROCEDENCIA.md) registra los orígenes,
los cambios de envoltorio y los SHA-256. Esta copia no es el oráculo de las
pruebas de aceptación.
