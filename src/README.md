# RIGE · 2.0.0

> Archivo de lectura exigido por la Guía de comprobación del prototipo v1 (`catedra/AE2-guia-comprobacion-v1.md`). La cátedra lo sigue al pie de la letra, sin suplir pasos.

## 1. Identificación

Este README describe RIGE **2.0.0** (ADR-117 y ADR-118), con etiqueta de entrega `v2.0.0`, cuyo commit y fecha constan en la [página de la etiqueta](https://github.com/Joassanchez/RIGE-TIF-Sanchez-IngSistemas-UCP/releases/tag/v2.0.0). El despliegue se sigue en [MANUAL.md](MANUAL.md), con preparación aislada de datos y matriz de los 18 Must. Este README conserva sus ocho secciones y el antecedente del prototipo v1.

RIGE 2.0.0 reemplaza la interfaz web de `1.0.0` (HTML generado en el servidor) por una API JSON local `/api/v1/*` y una aplicación de página única (SPA) en React, compilada y servida sin conexión, y reorganiza `src/` en tres paquetes con seis capas. La salida JSON de la CLI es idéntica a la de `v1.0.0` salvo el número de versión declarado (`versionRige`): 716 de 716 casos en los 51 escenarios del manifiesto (prueba permanente `pruebas/regresion/paridad-v100.test.ts` contra la CLI congelada `pruebas/datos/cli-606fb04.bun.txt`) y 1867 de 1867 en el banco de problemas (`01-relevamiento/evidencia/paridad-cli-v100-v200_20261211.md`).

**Datos históricos de `v1.0.0`.** La medición final, la prueba del manual por un tercero y la corrida de CI `43955620014` (13 a 17/11/2026) se realizaron sobre `v1.0.0` y su etiqueta de entrega `v1.0.0+docs.1` (mismo código, documentación corregida). Se conservan rotuladas como de `v1.0.0`; no se atribuyen a `2.0.0`.

- **Proyecto:** RIGE — Proyecto Integrador Final 2026
- **Equipo:** Joaquín Sebastián Sánchez (autoría individual)
- **Comisión:** A · Sede Posadas
- **Actividad:** AE4 · versión `2.0.0` (etiqueta `v2.0.0`); antecedentes: `v1.0.0+docs.1` (entrega AE4 de `v1.0.0`) y `v1` en la AE2 (esqueleto arquitectónico ejecutable)


## 2. Qué hace este prototipo

Este prototipo implementa el caso de uso vertical de consulta del valor efectivo de una clave de configuración de un agente de OpenCode 1.18.25 y su procedencia detallada, atravesando desde la interfaz web hasta la persistencia y recuperación en base de datos local SQLite. Este recorrido prueba la decisión de arquitectura hexagonal (ADR-058, ADR-060, RNF-03) que desacopla estrictamente el núcleo genérico de resolución respecto del adaptador de la herramienta.

RIGE (Resolución e Inspección de Gobernanza Efectiva) es una plataforma local de solo lectura que analiza, resuelve y explica la configuración efectiva y la procedencia de políticas en herramientas de desarrollo basadas en agentes, circunscrita en RIGE 2.0.0 a **OpenCode 1.18.25** (ADR-054, ADR-102).

El prototipo implementa de manera completa los 14 requisitos funcionales comprometidos (11 Must y 3 Should) y los 10 requisitos no funcionales arquitectónicos (7 Must y 3 Should), satisfaciendo el 100 % de los 18 requisitos Must del producto mínimo viable (V.5):

1. **Resolución determinista de valores y procedencia (RF-01, RF-03, RD-01):** resuelve el valor efectivo de cualquier clave de configuración aplicando la regla de precedencia validada RD-01 (prevalece la declaración de la última entrada que define la clave). Cada valor resuelto informa su rastro exhaustivo: archivo de origen, línea, columna, tipo de entrada y lista cronológica de declaraciones desplazadas.
2. **Descubrimiento exhaustivo de vías de configuración (RF-04):** explora las ocho vías soportadas de OpenCode 1.18.25 (`global`, `variable-config`, `proyecto`, `directorio-opencode`, `markdown`, `variable-contenido`, `administrada` y `variable-permiso`), reportando resumen criptográfico SHA-256, condición de observación y diagnóstico sintáctico (identificando entradas legibles, ilegibles o descartadas). `entradas` agrega el mapa opcional `vias` con estado, cantidad de entradas y lugares revisados, incluidas las ausencias; conserva `esquema: 2`.
3. **Control estricto de versión del entorno (RF-05, ADR-102):** detecta la instalación activa de OpenCode en el sistema sin ejecutar su binario. Si la versión difiere de 1.18.25, rechaza la operación con código 1 (CLI) o HTTP 422 (Web). Si no puede determinarse de forma unívoca, emite advertencias estructuradas en JSON conservando los resultados analizados.
4. **Evaluación de permisos y reglas nativas (RF-02, RF-08, RF-09):** evalúa la cadena completa de permisos v1 mediante las funciones puras del evaluador nativo y Wildcard incorporadas bajo licencia MIT (RNF-10). Identifica la regla determinante, la posición en la cadena, los motivos ante consultas sin decisión (comandos compuestos de `bash`, rutas fuera del árbol) y advierte cuando una regla del usuario anula o flexibiliza una protección nativa incorporada.
5. **Modelado y listado de agentes (RF-06, RF-16, ADR-105):** cataloga todos los agentes del ecosistema (nativos y declarados en JSON), modelando sus modos de operación (`all`, `primary`, `subagent`), condiciones de visibilidad (`hidden`, `disable`) y valores implícitos de configuración. Conforme a ADR-105, los agentes definidos en Markdown se identifican con la limitación de contenido no observado (`cadena-incompleta`), evitando suposiciones sobre declaraciones inexistentes.
6. **Detección de 6 causas de hallazgos en vivo sin falsos positivos (RF-07, RE-01 a RE-04):** analiza en memoria configuraciones vigentes para identificar entradas ilegibles, entradas descartadas sin error visible, variables no definidas o vacías, referencias a agentes inexistentes o deshabilitados, reglas de permiso tapadas o sin efecto práctico (mediante inclusión formal con el algoritmo `abarca`), y subagentes sin uso.
7. **Diagnóstico de latencia por etapa (RNF-07, RF-12):** provee la opción `--tiempos` en la interfaz CLI estructurada v2, desglosando la latencia en milisegundos de reloj monotónico (`arranqueMs`, `lecturaMs`, `resolucionMs`, `salidaMs` y `totalMs`) conforme al contrato `esquemas/salida/tiempos.json`, verificado bajo arnés de latencia estricta (< 2000 ms en máquina de referencia).
8. **Aislamiento, portabilidad y persistencia local (RNF-01, RNF-04, RNF-05, RNF-06, RNF-09):** opera íntegramente fuera de línea, sin telemetría ni consumo de red. El contenido incorporado por sustituciones `{env:…}` o `{file:…}` se informa solo por origen y condición, sin persistirlo ni exponerlo; un valor escrito en forma literal, aunque sea una credencial, se informa como cualquier valor declarado (D-21; véase §6, «Credenciales literales»). Persiste las consultas en una base de datos SQLite propia con esquema v2 auditable. En Ubuntu 26.04, la instalación y la ejecución de `v1.0.0` se comprobaron con una cuenta sin privilegios administrativos (ensayo del 16/11/2026); en Windows 11 esa comprobación está pendiente (RNF-06).
9. **Monolito modular con dominio puro (RNF-03, ADR-058, ADR-060, ADR-118):** el dominio genérico de resolución (`paquetes/rige/dominio`) no depende del adaptador de OpenCode (`paquetes/rige/opencode`) ni contiene identificaciones de la herramienta, lo que permite resolver adaptadores sintéticos sin alterar el motor de combinación.

La oferta de herramientas según la decisión (RF-10), el resumen del ecosistema (RF-11), la localización `ruta:línea:columna` (RF-12) y la conservación de las últimas 20 resoluciones inmutables por proyecto (RF-17) completan las consultas. La fidelidad se contrasta con referencias nativas (RNF-02); los contratos publicados en `esquemas/salida/` conservan `esquema: 2` (RNF-08).

**Interfaz web de 2.0.0 (ADR-117, ADR-118, D-29).** `rige servir` publica en `127.0.0.1` una API JSON `/api/v1/*` descrita en OpenAPI 3.1 y una SPA en React 19.3.1, compilada en activos embebidos y servida sin recursos externos. La única escritura es `POST /api/v1/resoluciones`, que guarda la foto del proyecto en el almacén propio. La SPA avisa en vivo, por SSE, cuando cambian los archivos observados y muestra con un aviso los valores literales que parecen credenciales (D-21). El detalle está en §6, «Servidor web, API y recorrido del Instrumento 35».

**Alcance y límites:** se observa el directorio administrado (`ProgramData/opencode` en Windows, `/etc/opencode` en Linux y `/Library/Application Support/opencode` en macOS). Las vías `remota-wellknown`, `remota-organizacion` y `preferencias-macos` se declaran no observadas. RIGE no ejecuta OpenCode ni Git: descubre el worktree leyendo `.git`; sin repositorio válido usa `/`. `GIT_DIR`, `GIT_WORK_TREE`, `GIT_CEILING_DIRECTORIES` y `GIT_COMMON_DIR` definidas producen `via-no-soportada`. En Windows, las instalaciones por pnpm o bun pueden dar `version-no-determinada` con motivo `paquete-no-encontrado`; los directorios inaccesibles del `PATH` se omiten con advertencia `path-inaccesible` (ADR-106).

La detección ante `core.worktree` y `core.bare` es aproximada (ADR-101 W-B) y emite `deteccion-git-aproximada`. Con `core.worktree`, la decisión de RIGE puede diferir de la de OpenCode y el caso está caracterizado. T5-06c separa la declaración y la decisión en [sus pruebas](pruebas/aceptacion/T5-06c.test.ts), con referencias por plataforma para [core.worktree](pruebas/escenarios/v5-worktree-core.worktree/REFERENCIA.json), [core.bare](pruebas/escenarios/v5-worktree-core.bare/REFERENCIA.json) y el [control ordinario](pruebas/escenarios/v5-worktree-control-ordinario/REFERENCIA.json). Una captura ausente queda como `test.todo`.

Las capturas `win32-x64` y `linux-x64` de T5-06c muestran que, con `core.worktree = ../proyecto`, `read`, `*` → `deny` y `sub/a.txt` → `allow`, OpenCode evalúa `sub/a.txt` y permite. En Windows, RIGE evalúa `proyecto/sub/a.txt` y deniega. La prueba compara con RIGE en la plataforma ejecutada: si coincide, acredita coincidencia; si difiere, caracteriza el límite declarado de ADR-101 W-B y exige `deteccion-git-aproximada`. El recuento RNF-02 separa ese límite de las coincidencias nativas. Las capturas Linux se obtuvieron en Ubuntu 26.04 sobre `8620aff` y se incorporaron sin modificarlas ni reemplazar Windows (T5-06c-c1). Las comparaciones de otra plataforma se registran como pendientes de ejecución allí.

`OPENCODE_CONFIG_CONTENT` se analiza como JSONC y `OPENCODE_PERMISSION` como JSON estricto; su texto crudo no se emite ni se guarda. El resumen del conjunto incorpora su huella cuando constituyen entradas (ADR-104). `OPENCODE_CONFIG_DIR` agrega un directorio y exige una ruta absoluta canónica. El TOML legado `config`, las variables `OPENCODE_DISABLE_PROJECT_CONFIG`, `OPENCODE_TEST_HOME` y `OPENCODE_TEST_MANAGED_CONFIG_DIR`, y un `name:` en frontmatter Markdown producen `via-no-soportada`.

No se valida el frontmatter de Markdown ni se analiza su contenido como declaraciones de agentes o comandos. Las referencias por nombre se limitan a `default_agent` y `command.<nombre>.agent`; un agente existente pero oculto o subagente como `default_agent` queda fuera del detector. Si hay Markdown, referencias excluidas o sustituidas, no se evalúan elementos sin uso y se declara `elementos-sin-uso-no-evaluados`. Si una entrada impide cargar la configuración, los hallazgos se declaran parciales. Los hallazgos se calculan en vivo y no se guardan.

La inclusión de patrones `abarca` es conservadora: no detecta que `a?*` está incluido en `*?`. Solo compara reglas posteriores del mismo bloque y sujeto literal; las rutas absolutas sin efecto se diagnostican para `read` y `edit` dentro de la base efectiva. Una forma relativa se propone únicamente si confirma el efecto declarado en las cadenas completas afectadas (ADR-105); también se propone para patrones con comodín en el último segmento (`privado/*`), salvo que una regla posterior de efecto distinto pueda tapar parte del conjunto.

Las sustituciones conservan plantilla, origen, condición y posición sobre el texto original; excluyen el contenido incorporado y su huella. Las reglas de permiso con sustituciones válidas quedan excluidas (`sustitucion-no-incorporada`); un `mode` sustituido excluye al agente. RIGE no lee `auth.json` ni las variables aportadas por `wellknown`. No analiza el eje `external_directory` completo, aprobaciones permanentes ni reglas adicionales de la sesión; lo declara en las respuestas.

Una variable ausente, vacía o definida solo por `wellknown` figura con `definido: false`. El SHA-256 de las referencias de sustituciones se calcula solo sobre datos de prueba con marcadores; el oráculo de sustituciones solo lo importan pruebas y `herramientas/`, fuera del flujo del producto. `OPENCODE_PERMISSION` con `null` o `[]` es legible y no aporta declaraciones.

## 3. Requisitos previos

Se requiere Git y uno de estos sistemas: Ubuntu (plataforma de referencia) o Windows 11.

Se instala Bun **1.3.14** exacto:

En Ubuntu, el instalador de Bun requiere `curl` y `unzip`, que una instalación limpia no incluye. Se instalan antes de Bun:

```bash
sudo apt-get update
sudo apt-get install -y curl unzip
```

**Ubuntu (Bash):**

```bash
curl -fsSL https://bun.sh/install | bash -s "bun-v1.3.14"
```

**Windows 11 (PowerShell):**

```powershell
iex "& {$(irm https://bun.sh/install.ps1)} -Version 1.3.14"
```

Se abre una terminal nueva para disponer de Bun en `PATH` y se comprueba la versión:

```bash
bun --version
```

La salida esperada es `1.3.14`. TypeScript **7.0.2** y `@types/bun` **1.3.14** se instalan desde el lock en el paso siguiente, no a mano. SQLite **3.53.0**, integrado en Bun 1.3.14; no se requiere servidor externo ni conexiones de red durante la ejecución de RIGE.

Se comprueba la versión del motor:

```bash
bun -e "import { Database } from 'bun:sqlite'; console.log(new Database(':memory:').query('select sqlite_version() as v').get().v)"
```

La salida esperada es `3.53.0`.

Dependencias, instaladas desde `bun.lock` en el paso siguiente (versiones exactas de los `package.json`):

| Uso | Paquete | Versión | Licencia | Dónde |
|---|---|---|---|---|
| Ejecución | `jsonc-parser` | 3.3.1 | MIT | `paquetes/rige` (solo la capa `opencode`) |
| Ejecución (compilada en la SPA) | `react` | 19.3.1 | MIT | `paquetes/ui` |
| Ejecución (compilada en la SPA) | `react-dom` | 19.3.1 | MIT | `paquetes/ui` |
| Ejecución (compilada en la SPA) | `scheduler` | 0.28.0 | MIT | dependencia transitiva de `react-dom` |
| Desarrollo | `typescript` | 7.0.2 | Apache-2.0 | raíz de `src/` |
| Desarrollo | `@types/bun` | 1.3.14 | MIT | raíz de `src/` |
| Desarrollo | `playwright-core` | 1.65.2 | Apache-2.0 | raíz de `src/`; solo `test:e2e` |
| Desarrollo | `@types/react` | 19.3.3 | MIT | `paquetes/ui` |
| Desarrollo | `@types/react-dom` | 19.3.0 | MIT | `paquetes/ui` |

React, react-dom y scheduler viajan dentro de `paquetes/rige/web/activos-ui.ts` con sus avisos de licencia MIT. El resto de las dependencias transitivas figura en `bun.lock`.

**Solo para `bun run test:e2e`:** Google Chrome instalado (la prueba usa `playwright-core` con el canal `chrome`) y, en Windows, Node.js en el `PATH`. La e2e no corre en `bun test`; en la CI corre en Ubuntu, no en Windows. No hace falta para instalar, ejecutar ni comprobar RIGE.

## 4. Instalación

Con una cuenta sin privilegios administrativos, se clona el repositorio en una
carpeta del usuario, se entra en `src/` y se instalan las dependencias localmente.
Los comandos son iguales en Bash y PowerShell.

Mientras el repositorio sea privado, el clonado requiere una cuenta con acceso. En Windows, clonar en una carpeta de ruta corta, como `C:\Users\<usuario>\Documents`, o ejecutar antes `git config --global core.longpaths true`: el repositorio contiene rutas de hasta 168 caracteres.

```bash
git clone https://github.com/Joassanchez/RIGE-TIF-Sanchez-IngSistemas-UCP.git
cd RIGE-TIF-Sanchez-IngSistemas-UCP
git checkout v2.0.0
cd src
bun install --frozen-lockfile
```

La instalación termina con código 0. `bun install` ejecuta el `postinstall`, que compila la interfaz web (`paquetes/ui`) en `paquetes/rige/web/activos-ui.ts`; ese archivo se genera y no se versiona. Si se instaló con `--ignore-scripts`, o tras modificar `paquetes/ui`, se compila a mano:

```bash
bun run build:ui
```

La CLI no depende de la interfaz compilada. `rige servir` sin ella termina con código 1 y el error `interfaz-sin-compilar`, cuyo mensaje indica ejecutar `bun run build:ui`. Todos los comandos siguientes se ejecutan desde `src/`.

Para disponer además del comando `rige` desde cualquier carpeta, registrar esta instalación y agregar el directorio de binarios de Bun al `PATH` (`~/.bun/bin` o `%USERPROFILE%\.bun\bin`):

```bash
bun link
```

Desde la carpeta del proyecto se puede ejecutar `rige valores --agente build`. El comando enlazado lee el `rige.env` de esta instalación, no el de la carpeta actual. `bun run rige -- …` sigue disponible desde `src/`.

## 5. Configuración

La copia de `rige.env.example` a `rige.env` es opcional. Sin `rige.env` se usan los valores por defecto, salvo las variables definidas en el entorno.

**Ubuntu (Bash):**

```bash
cp rige.env.example rige.env
```

**Windows 11 (PowerShell):**

```powershell
Copy-Item rige.env.example rige.env
```

La copia termina sin errores. Se edita `rige.env` si se necesitan valores locales:

| Variable | Significado | Valor por defecto |
|---|---|---|
| `RIGE_PUERTO` | Entero de 1 a 65535; puerto del servidor local | `4747` |
| `RIGE_ALMACEN` | **Directorio** del almacén, no archivo de la base; vacío selecciona la ubicación por defecto | Windows: `%LOCALAPPDATA%\rige`. Ubuntu: `$XDG_DATA_HOME/rige` si está definido, o `~/.local/share/rige` |

La prelación es: variable de entorno → `rige.env` → valor por defecto. El archivo solo admite esas dos claves; cualquier otra produce `configuracion-invalida`. No es un archivo `.env`: RIGE lo lee explícitamente y Bun no lo carga solo.

## 6. Ejecución y verificación

El texto de `reglas --todo` usa el mismo índice que su JSON, desde 1. Extracto de la cadena:

```text
Cadena completa:
#1 * * → permitida · OpenCode · general
```

Los límites y ejes son comunes solo cuando aparecen en todas las filas de la matriz. `comparar --agente` muestra el resumen de lo filtrado, como la web; el JSON conserva todos los agentes. Los orígenes nativos incluyen «OpenCode · denegación de subagente».

`entradas --todo --texto` agrega los lugares revisados de cada vía. Sus estados se leen como presente, ausente, no observada o no soportada. Los modos se presentan como Principal, Subagente y Principal y subagente.

`estado --texto` muestra siempre la ruta en uso. Si la base no existe, incluye `Existe: no`, `Versión de esquema: sin esquema` y la sugerencia `rige esquema`, con código 0. Si existe sin esquema, muestra `Existe: sí`; en ambos casos el JSON informa `versionEsquema: null`. Con esquema válido, informa versión 2 y omite la sugerencia.

La CLI elige **texto breve con tablas** si stdout es una consola interactiva; en una **tubería** o redirección devuelve el **JSON completo** de siempre. `--json` y `--texto` fuerzan el formato y son excluyentes. Sin `--proyecto`, las consultas usan la **carpeta actual**, indicada en el encabezado textual; un argumento vacío sigue siendo inválido. `--todo` amplía `valores` (incluye valores de fábrica) y `reglas` (cadena completa); con JSON no cambia nada. `permiso --explicar` agrega la explicación y las reglas coincidentes. `comparar --agente` filtra solo el texto, conservando el JSON íntegro.

`rige --help`, `rige -h`, `rige help [subcomando]` y `rige <subcomando> --help` muestran uso, opciones (obligatorias primero) y ejemplos sin abrir configuración ni almacén. `rige --version` (`-v`, `-V`) informa ambas versiones sin aceptar valores extra; con `--json` devuelve un objeto esquema 2. `rige estado` consulta ruta, existencia y versión del almacén sin crear directorio/base ni modificar datos o esquema (puede haber auxiliares SQLite). Si falta o no tiene esquema, termina con código 0, muestra la ruta en uso y sugiere `rige esquema`. En texto, los errores conservan sus códigos y se muestran por stderr; `--depurar` conserva el stack de fallas internas. `rige --help` lista también los códigos de salida 0, 1, 2, 3 y 70, junto con las variables de entorno (`RIGE_ALMACEN`, `RIGE_PUERTO`, `FORCE_COLOR`, `NO_COLOR`, `TERM=dumb`). En consola (`--texto`), un subcomando u opción desconocidos sugieren el candidato cercano (`¿Quisiste decir valores?`) con desempate por distancia de edición, y en JSON el error no cambia.

El color ANSI se habilita en consola si `NO_COLOR` no está definida (incluso `NO_COLOR=` lo deshabilita) y `TERM` no es `dumb`; `FORCE_COLOR` no vacía y distinta de `0` lo habilita también por tubería. Sin `FORCE_COLOR`, texto por tubería nunca lleva color. Las tablas separan columnas con espacios y subrayan sus encabezados atenuados. Solo la última columna variable se trunca con elipsis al ancho conocido (100 por defecto, mínimo 40); nombres y decisiones se conservan completos. Las tablas anchas en consola se reparten en bloques horizontales cuando superan el ancho disponible. Los párrafos se ajustan solo en espacios y conservan los códigos ANSI entre líneas: una ruta o palabra larga va entera. Las ubicaciones se acortan a archivo y posición. El pie recuerda «Respuesta completa: --json».

En `permiso` y `reglas`, los avisos generales (aprobaciones permanentes, sesión no interactiva e índices de directorios externos) se leen con `--explicar`; las advertencias propias, rutas no resueltas y análisis incompletos siguen visibles. Para pedirlos por tubería: `rige reglas --agente build --explicar --texto`. La matriz agrupa, una sola vez: «external_directory: parcial en todos los agentes; no hay decisión sin un objetivo concreto». Los modos de agente son Principal, Subagente y Principal y subagente; «oculto» es una marca atenuada en la fila.

Ejemplo de `valores --agente build --clave temperature --texto` sobre `v1-precedencia` (desde otra carpeta, con proyecto explícito):

```text
Agente: build
Proyecto: proyecto
CLAVE        VALOR  ANTES  LO DETERMINA
-----------  -----  -----  -----------------------------
temperature  0.3    0.2    opencode.jsonc:6:7 (proyecto)
Respuesta completa: --json
```

ANTES contiene el valor breve de la última desplazada; `--todo` lista todas las desplazadas con su procedencia. LO DETERMINA contiene solo la determinante. En el mismo escenario, `permiso --agente build --sujeto read --objetivo .env --texto` muestra:

```text
? PREGUNTA ANTES
Agente: build
Proyecto: proyecto
Consulta: read · .env
Decide: #10 read *.env → pregunta · OpenCode · general
Desplaza: #9 read * → permitida · OpenCode · general
Respuesta completa: --json
```

Toda referencia a reglas parte de 1, igual que la explicación. Los orígenes nativos se resumen como «OpenCode · general», «OpenCode · agente» u «OpenCode · final». Las fechas de recientes y comparación usan hora local, por ejemplo `03/01/2020 18:05`. `estado` no incluye instante. Una comparación encabeza «Cambios entre 02/01/2020 11:14 y 03/01/2020 18:05», con ids entre paréntesis atenuados, resume las cifras en una línea y agrupa «Sin cambios en: compaction, explore, …». Los cambios usan CLAVE / ANTES / DESPUÉS / LO DETERMINA; el proyecto procede de la respuesta.

```bash
bun run rige -- --help
bun run rige -- --version --json
bun run rige -- estado --texto
```

Pruebas de esta interfaz (incluyen enlace aislado en Windows desde PowerShell y cmd):

```bash
bun test paquetes/rige/cli/ejecutar.test.ts paquetes/rige/cli/presentacion.test.ts paquetes/rige/cli/texto/texto.test.ts pruebas/regresion/cli-json-byte-a-byte.test.ts pruebas/regresion/cli-uso-instalacion.test.ts
bun test paquetes/rige/cli/texto/presentacion-tablas.test.ts paquetes/rige/cli/texto/estado-entradas-texto.test.ts
bun test pruebas/arquitectura/dependencias.test.ts pruebas/arquitectura/red.test.ts pruebas/arquitectura/sustituciones.test.ts pruebas/aceptacion/RNF-03.test.ts
bun run paridad
```

La regresión T5-23 conserva un bundle de referencia y su procedencia/SHA-256 en `pruebas/datos/cli-f085d3d.*`, para funcionar también con el checkout sin historial de CI. Si el commit está disponible, extrae además su árbol completo mediante `git archive --format=tar f085d3d` y `tar -xf <archivo> -C <temporal>`, copia la dependencia local exacta `jsonc-parser` 3.3.1 y enlaza exclusivamente los workspaces extraídos, sin red. Comprueba los bytes del bundle contra esa extracción y los del candidato contra la referencia. Las mismas rutas, entradas y semillas restauradas (ids/fechas fijos) se usan por par; la única normalización es el literal `"versionRige"` (ADR-118). Incluye errores 1/2/70, advertencia, `servir` en puerto libre y contratos de tiempos/stack. Detalle, reproducción del bundle y tabla de precedencia: [pruebas/datos/T5-23.md](pruebas/datos/T5-23.md).

La paridad con la versión medida `v1.0.0` (`606fb04`) la sostiene `pruebas/regresion/paridad-v100.test.ts`, también disponible como `bun run paridad`: ejecuta la CLI congelada `pruebas/datos/cli-606fb04.bun.txt` (procedencia y SHA-256 en `pruebas/datos/cli-606fb04.md`) y la CLI actual sobre los 51 escenarios del manifiesto, en `--json`, con almacenes separados, y exige igual código, stdout y stderr salvo `"versionRige"`: 716 de 716.

Para repetir la condición Windows de unidad alternativa (PowerShell; elegir una letra libre y un temporal 8.3 existente, nunca el almacén real):

```powershell
$env:RIGE_ALMACEN = Join-Path ([IO.Path]::GetTempPath()) 'rige-prueba-almacen'
subst R: <raíz-del-repositorio>
try {
  $env:TEMP = '<temporal-8.3>'
  $env:TMP = $env:TEMP
  Set-Location R:\src
  bun test
  bun run verificar
} finally { Set-Location <raíz-del-repositorio>\src; subst R: /d }
```

Todos los comandos se ejecutan desde `src/`. Para las verificaciones se aísla el almacén en un directorio temporal nuevo y se conserva esa variable en la misma terminal durante el recorrido y el reinicio del servidor.

**PowerShell:**

```powershell
$env:RIGE_ALMACEN = Join-Path ([System.IO.Path]::GetTempPath()) ('rige-verificacion-' + [Guid]::NewGuid())
```

**Bash:**

```bash
export RIGE_ALMACEN="$(mktemp -d)/almacen"
```

**Inicialización:**

```bash
bun run esquema
```

Termina con código 0 y JSON con `esquema: 2`, `versionRige: "2.0.0"`, `almacen.ruta` y `almacen.versionEsquema: 2`. Aplica `paquetes/rige/infraestructura/sqlite/001_inicial.sql` y `002_formato2.sql` sobre una base vacía; repetirlo no cambia los datos. Otro esquema se rechaza con `almacen-sin-esquema`: no hay migración silenciosa. Las resoluciones nuevas usan `formato: 2`. Fuera de Windows, `arranque.ts` fija `umask 0o077`: el directorio del almacén queda con permisos 0700 y `rige.db` y sus archivos `-wal` y `-shm`, con 0600.

**CLI v2:**

```bash
bun run rige -- valores --proyecto <ruta> --agente <nombre> [--clave <ruta>] [--tiempos]
bun run rige -- permiso --proyecto <ruta> --agente <nombre> --herramienta <h> --objetivo <obj> [--explicar] [--tiempos]
bun run rige -- reglas --proyecto <ruta> --agente <nombre> [--lanzado-por <agente>] [--tiempos]
bun run rige -- agentes --proyecto <ruta> [--tiempos]
bun run rige -- entradas --proyecto <ruta> [--tiempos]
bun run rige -- hallazgos --proyecto <ruta> [--explicar] [--tiempos]
```

Los marcadores entre `<…>` se reemplazan por valores propios; los corchetes indican opciones. Estas seis consultas resuelven en memoria y no crean ni modifican el almacén. `valores` sin `--clave` consulta todas las claves; admite segmentos con puntos o puntero JSON (`/options/a.b`). Una clave ausente devuelve `valores: []`, `motivo: "clave-inexistente"` y código 0. `permiso` admite `--sujeto` en lugar de `--herramienta`, y `--lanzado-por <agente>` para contexto de subagente. Un comando compuesto devuelve `decision: null` con su motivo y código 0. `--explicar` presenta las mismas plantillas que la web para permisos y hallazgos; `valores --explicar` es inválido.

`agentes` incluye los ocultos, ordena nativos primero y luego por nombre; informa los eliminados por `disable` y la condición de listado incompleto por Markdown. `entradas` identifica vías, orden, legibilidad y consecuencias de errores, aun cuando una entrada impida resolver. `hallazgos` incluye resumen del ecosistema y seis tipos de hallazgo, con localización sobre el texto original (línea y columna desde 1, columna UTF-16).

`reglas` es una **capacidad adicional (ADR-111, T5-13)**, fuera de los 18 Must: publica la cadena completa y la matriz de agentes activos en `esquemas/salida/reglas.json`. Considera solo patrones literales `*` para el efecto general por sujeto y conserva los comodines de sujeto del evaluador. Las reglas por patrón pueden cambiar ese efecto para una acción concreta: usar `permiso`. `external_directory` es parcial, sin decisión general: muestra **parcial** con su leyenda debajo de la matriz; una cadena incompleta conserva su error. `--explicar` amplía el texto y se ignora en JSON. La SPA ofrece la cadena y la matriz en **Reglas y Matriz** (`/analisis/<id>/reglas?agente=<nombre>`, API `GET /api/v1/resoluciones/<id>/reglas?agente=<nombre>[&lanzadoPor=<agente>]`), sobre la foto guardada; la CLI consulta las entradas actuales sin abrir el almacén.

| Verificación | Ejecución | Resultado |
|---|---|---|
| Capacidad adicional · cadena y matriz | `bun herramientas/demostracion.ts v2-decision -- reglas --agente build` | Cadena en orden, índices desde 1 y matriz con prevalencia por sujeto; no agrega un Must |
| Capacidad adicional · comparación y recientes | `bun run rige -- comparar --desde <id1> --hasta <id2>`; `bun run rige -- recientes` | Fotos del mismo proyecto, cambios y procedencias; Proyectos recientes en Inicio; fuera de los Must y de la medición ADR-098 |

`comparar` y `recientes` leen solo el almacén indicado por `RIGE_ALMACEN`; no lo crean ni releen las entradas. Requieren `bun run esquema`. `rige comparar` admite `--proyecto <carpeta>` (excluyente con `--desde`/`--hasta`) para comparar los dos últimos análisis de otra carpeta. `GET /api/v1/comparar?desde=<id1>&hasta=<id2>` devuelve el mismo JSON íntegro que la CLI (`esquema: 2`). `--agente <nombre>` conserva ese objeto en CLI; en la SPA, **Historial y Comparar** filtra la presentación por agente. Inicio lista los **Proyectos recientes** con su última foto, cantidad retenida, **Analizar de nuevo** (que guarda otra foto por `POST /api/v1/resoluciones`) y **Abrir**. Las rutas no resueltas producen comparación parcial; sustituciones solo por representación protegida, sin afirmar igualdad de contenido. Cadenas de permisos fuera de alcance. Detalles y errores en MANUAL §6 y §8.

En **Historial y Comparar**, la tabla **Análisis guardados** marca el más reciente y el que está en vista; **Comparar dos análisis** elige **Desde (antes)** y **Hasta (después)** y muestra, por agente y clave, ambos valores y procedencias. La comparación se puede descargar como JSON.

```bash
bun test pruebas/regresion/comparacion-historial.test.ts paquetes/rige/aplicacion/comparar-resoluciones.test.ts paquetes/rige/infraestructura/sqlite/resoluciones.test.ts
bun test paquetes/rige/web/api.test.ts paquetes/rige/web/servidor.test.ts paquetes/rige/web/spa.test.ts paquetes/rige/web/eventos.test.ts
bun test pruebas/aceptacion/recorrido-v1.test.ts pruebas/regresion/reglas-web.test.ts
bun test
bun run verificar
```

Durante TDD, `bun test paquetes/rige/web` corre solo las pruebas de la API y el servidor; `paquetes/rige/web/api.test.ts` verifica los contratos JSON `/api/v1/*`, OpenAPI 3.1 contrastado con `rutasApi` y las cabeceras de seguridad. Las pruebas de aceptación comprueban la paridad directa de la API con la CLI y la seguridad HTTP. La revisión visual de la SPA en navegador queda a cargo del ingeniero: Inicio, Resumen, Agentes, Permisos, Reglas y Matriz, Historial y Comparar, Hallazgos, Entradas y errores, en temas claro y oscuro, a 1440 y 360 px; contraste AA, foco y ausencia de desbordamiento. `bun run test:e2e` automatiza parte de ese recorrido en Chrome.

Comprobación de Windows con unidad alternativa y TEMP/TMP en nombre corto 8.3 (PowerShell, desde `src/`; `R:` debe estar libre):

```powershell
$rigeRaiz = (Resolve-Path ..).Path
$rigeTemporal = [System.IO.Path]::GetTempPath()
$rigeCorto = cmd /c "for %I in (`"$rigeTemporal`") do @echo %~sI"
$rigeTempAnterior = $env:TEMP
$rigeTmpAnterior = $env:TMP
$rigeAlmacenAnterior = $env:RIGE_ALMACEN
subst R: $rigeRaiz
try {
  $env:TEMP = $rigeCorto.Trim()
  $env:TMP = $rigeCorto.Trim()
  $env:RIGE_ALMACEN = Join-Path $env:TEMP 'rige-prueba-t521'
  Push-Location R:\src
  try {
    bun test
    if ($LASTEXITCODE -ne 0) { throw 'Fallo bun test' }
    bun run verificar
    if ($LASTEXITCODE -ne 0) { throw 'Fallo verificar' }
  } finally { Pop-Location }
} finally {
  $env:TEMP = $rigeTempAnterior
  $env:TMP = $rigeTmpAnterior
  $env:RIGE_ALMACEN = $rigeAlmacenAnterior
  subst R: /d
}
```

Para reproducir un temporal 8.3 concreto, asignar a `$rigeCorto` la ruta corta del temporal que se quiera reproducir antes de `subst`. Las rutas esperadas de pruebas se construyen con `realpathSync.native`, porque la ruta recibida puede usar nombres cortos.

Compilación de la SPA (`paquetes/ui/`) en `paquetes/rige/web/activos-ui.ts`; `dev:web` la recompila cada vez que cambia un archivo de `paquetes/ui/` (no inicia un servidor: se usa junto a `bun run servir` en otra terminal):

```bash
bun run build:ui
bun run dev:web
```

Pruebas auxiliares de la capacidad (sin CA nuevos del catálogo):

```bash
bun test pruebas/regresion/reglas-cadena-matriz.test.ts pruebas/regresion/reglas-cli.test.ts pruebas/regresion/reglas-web.test.ts
```

Ejemplo ejecutable de la consulta de valores:

```bash
bun --silent run rige -- valores --proyecto pruebas/escenarios/v1-precedencia/proyecto --agente build --clave temperature
```

`--silent` evita la línea de comando que agrega Bun a stderr. La respuesta no contiene fecha, id ni historia y es idéntica ante entradas idénticas. Una versión distinta de OpenCode 1.18.25 produce `version-no-soportada`, salida vacía y código 1 (HTTP 422 en la web). Una versión indeterminada conserva el resultado y emite la advertencia estructurada `version-no-determinada`.

Con `--tiempos`, stdout conserva sus bytes y stderr agrega como última línea el JSON de `esquemas/salida/tiempos.json`: `arranqueMs` (ensamblado), `lecturaMs` (contexto, descubrimiento y lectura), `resolucionMs` (combinación y consulta), `salidaMs` (serialización y escritura) y `totalMs` (desde `ejecutarCli` hasta antes de emitir tiempos, incluidas advertencias). No incluye cargar Bun ni módulos. `esquema` y `servir` rechazan esa opción con código 2.

**Servidor web, API y recorrido del Instrumento 35:**

```bash
bun run servir
```

El proceso informa `{"esquema":2,"direccion":"http://127.0.0.1:4747"}` y queda escuchando. Se usa el puerto de `RIGE_PUERTO` si está configurado. Sin la interfaz compilada, termina con `interfaz-sin-compilar` (código 1) y pide `bun run build:ui`.

Rutas de la API (tabla única `rutasApi` en `paquetes/rige/web/api.ts`, publicada en OpenAPI 3.1 por `paquetes/rige/web/openapi.ts`):

| Método y ruta | Qué devuelve |
|---|---|
| `GET /api/v1/estado` | Versiones y estado del almacén |
| `GET /api/v1/esquemas` | Nombres de los esquemas de salida |
| `GET /api/v1/openapi.json` | Documento OpenAPI 3.1 |
| `GET /api/v1/recientes[?proyecto=<carpeta>]` | Proyectos recientes, o historial del proyecto indicado |
| `POST /api/v1/resoluciones` | Analiza el proyecto (`{"proyecto": "<carpeta>", "agente"?: "<nombre>"}`) y guarda la foto; 201 con `Location: /api/v1/resoluciones/<id>` |
| `GET /api/v1/resoluciones/{id}` | Resumen de la foto: agentes y sobre (fecha, historial) |
| `GET /api/v1/resoluciones/{id}/agentes` | Agentes de la foto |
| `GET /api/v1/resoluciones/{id}/agentes/{nombre}[?clave=<ruta>]` | Valores efectivos del agente, como `rige valores` |
| `GET /api/v1/resoluciones/{id}/permiso?agente=…&(herramienta\|sujeto)=…&objetivo=…[&lanzadoPor=…]` | Decisión de permiso, como `rige permiso --explicar` |
| `GET /api/v1/resoluciones/{id}/reglas?agente=…[&lanzadoPor=…]` | Cadena y matriz, como `rige reglas` |
| `GET /api/v1/entradas?proyecto=<carpeta>` | Entradas y mapa de vías actuales en disco |
| `GET /api/v1/hallazgos?proyecto=<carpeta>` | Hallazgos actuales en disco, con explicación |
| `GET /api/v1/credenciales?proyecto=<carpeta>` | Posibles credenciales literales actuales en disco, con vista previa redactada |
| `GET /api/v1/eventos?proyecto=<carpeta>` | Flujo SSE (`text/event-stream`) que avisa cuando cambian los archivos observados; máximo 8 conexiones simultáneas |
| `GET /api/v1/comparar?desde=<id1>&hasta=<id2>` | Comparación entre dos análisis guardados, como `rige comparar` |

La SPA responde en `/` (Inicio) y en `/analisis/<id>`, `/analisis/<id>/agentes/<nombre>`, `/analisis/<id>/permisos`, `/analisis/<id>/reglas`, `/analisis/<id>/historial`, `/analisis/<id>/hallazgos` y `/analisis/<id>/entradas`; sus activos están en `/activos/`. Las rutas de `1.0.0` (`/resolver`, `/resoluciones/...`, `/estilos.css`) ya no existen.

**Política HTTP (RNF-09).** Solo escucha en `127.0.0.1`. Toda solicitud exige `Host` igual a `127.0.0.1:<puerto>` o `localhost:<puerto>` y, si trae `Sec-Fetch-Site`, que valga `same-origin` o `none`; si no, responde 403. `POST /api/v1/resoluciones` es la única escritura y solo escribe en el almacén propio: exige `Origin` local si está presente, `Content-Type: application/json` y un cuerpo de hasta 64 KiB (también con `Transfer-Encoding: chunked`). Cualquier otro método responde 405 con la cabecera `Allow`. No hay CORS. Todas las respuestas llevan CSP `default-src 'self'` con `frame-ancestors 'none'`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, `Cross-Origin-Resource-Policy: same-origin` y `Cross-Origin-Opener-Policy: same-origin`. Caché HTTP: `no-store` en las respuestas que llevan valores declarados (valores de un agente, permiso, reglas y comparar, con `ETag`) y, por defecto, en el resto de la API y en SSE; `no-cache` con `ETag` (revalidación, 304) en el resumen y los agentes de una foto; `public, max-age=300` solo en `esquemas`, `openapi.json` y los activos de la SPA.

**Estados y códigos de error de la API.** Todo error es JSON `{"esquema":2,"error":{"codigo","mensaje",…}}` (esquema `esquemas/http/error-http.json`), con `pista` cuando el catálogo la define:

| HTTP | Códigos |
|---|---|
| 400 | `solicitud-invalida` (parámetros, JSON o `Content-Type`) |
| 403 | `origen-rechazado` (`Host`, `Sec-Fetch-Site` u `Origin` ajenos) |
| 404 | `proyecto-inexistente`, `resolucion-inexistente`, `agente-inexistente`, `agente-sin-declaraciones`, `ruta-inexistente` |
| 405 | `metodo-no-permitido`, con `Allow` |
| 422 | `configuracion-invalida`, `via-no-soportada`, `version-no-soportada`, `contenido-no-soportado`, `entrada-ilegible`, `cadena-incompleta`, `clave-no-resuelta`, `analisis-insuficientes`, `resoluciones-de-otro-proyecto`; también todo código de uso fuera del catálogo |
| 500 | `interno` (incluye `puerto-ocupado` y `entorno-incompleto`, que la API no expone) |
| 503 | `almacen-sin-esquema` (pista «Probá: rige esquema»), `servicio-no-disponible` (observación o credenciales no habilitadas, o más de 8 conexiones SSE), `interfaz-sin-compilar` (lo emite solo la CLI, antes de servir) |

La fuente es `CATALOGO_ERRORES` (`paquetes/rige/aplicacion/errores.ts`) y las respuestas declaradas en OpenAPI.

**Credenciales literales (D-21).** La SPA muestra el valor literal completo con el aviso «Posible credencial escrita en forma literal» en Agentes, en Historial y Comparar y en el panel de procedencia. Hallazgos lista las posibles credenciales con una vista previa redactada y el mismo aviso. La detección es heurística (`paquetes/contratos/credenciales.ts`): patrones fijos (claves de API de Anthropic, OpenAI y Google, tokens de GitHub, Slack, JWT y Bearer, claves de acceso AWS y claves privadas PEM) y nombres de clave como `apiKey`, `token`, `secret`, `password` o `authorization` con un valor literal no vacío. Un literal no reconocido sigue visible, sin aviso. Lo sustituido (`{env:}`, `{file:}`) nunca se muestra (RNF-04). El valor completo también sale por la API, por **Descargar JSON** y en el almacén; RIGE no reemplaza a un gestor de secretos.

**Límites declarados de la web y la API.**

- La API no autentica: cualquier usuario del mismo equipo que llegue al puerto local puede consultarla. RIGE supone un equipo de un solo usuario.
- Un servidor por almacén: la caché de cinco Resoluciones (`paquetes/rige/aplicacion/cache-resoluciones.ts`) se invalida solo en el propio proceso.
- `POST /api/v1/resoluciones` responde 201 con `Location` aun cuando reutiliza la foto vigente porque las entradas no cambiaron (ADR-115); la SPA lo informa como «Sin cambios en disco (foto vigente reutilizada)».
- Hallazgos, Entradas y las credenciales dentro de un análisis muestran el estado actual del disco, no la foto guardada, con el aviso «Lectura en vivo».
- En Windows, `bun run test:e2e` ejecuta los flujos de navegador con Node.js mediante la serialización de la función, porque `playwright-core` no lanza Chrome bajo Bun 1.3.14.

Recorrido del Instrumento 35 sobre una copia aislada de `v1-precedencia` (§6, «Demostración aislada»):

1. Ejecutar `bun herramientas/demostracion.ts v1-precedencia --preparar` y conservar `raiz` y `proyecto` del JSON impreso; luego `bun herramientas/demostracion.ts --desde "<RAIZ>" -- servir`.
2. Abrir `http://127.0.0.1:4747/`. Inicio muestra «Inspeccioná qué configuración rige en tu proyecto», el campo **Carpeta del proyecto**, el botón **Analizar proyecto** y **Proyectos recientes**. La barra lateral dice «Local · solo lectura · sin red».
3. Completar **Carpeta del proyecto** con el valor de `proyecto` y pulsar **Analizar proyecto**. La SPA envía `POST /api/v1/resoluciones`, guarda el proyecto entero y abre el **Resumen** en `/analisis/<id>` (en un almacén nuevo, `/analisis/1`), incluso sin agentes activos.
4. En **Agentes**, elegir **build** y escribir `temperature` en el filtro de claves. Se ve `0.3`, determinado en `proyecto/opencode.jsonc:6:7` (vía proyecto); las **Desplazadas** son `0.1` (`opencode.json:5:7`) y `0.2` (`proyecto/opencode.json:5:7`), en ese orden. Pulsar la fila abre el panel de procedencia con la cadena de base a determinante; **Esc** lo cierra.
5. Guardar la URL (`/analisis/1/agentes/build?q=temperature`), detener con Ctrl+C, ejecutar otra vez el mismo `servir` y abrirla: recupera la foto del almacén (RF-17). **Historial y Comparar** conserva los veinte últimos análisis del proyecto.
6. En **Permisos**, el simulador con agente `build`, sujeto `read` y objetivo `.env` muestra la decisión, la regla determinante y la protección nativa cuando corresponde. **Reglas y Matriz** muestra la matriz por sujeto y la cadena completa.
7. **Hallazgos** y **Entradas** leen el disco en vivo, con el aviso de lectura en vivo; cada vista ofrece **Descargar JSON** con la respuesta de la API.

Para contrastar la paridad, la respuesta de `GET /api/v1/resoluciones/<id>/agentes/build` (por ejemplo, la descargada con **Descargar JSON** en Agentes) es el mismo objeto que `rige valores --agente build --json` sobre la misma copia.

### Demostración aislada

```bash
bun herramientas/demostracion.ts v1-precedencia -- valores --agente build --clave temperature
bun herramientas/demostracion.ts v1-precedencia --preparar
bun herramientas/demostracion.ts --desde "<RAIZ>" -- servir
bun herramientas/demostracion.ts --desde "<RAIZ>" --puerto 4848 -- servir
```

Sustituir `<RAIZ>` por `raiz` del JSON de preparación. `--preparar` conserva escenario y almacén en un temporal para el reinicio; las consultas de una sola ejecución se limpian. Se carga el hogar, variables y topología Git de `REFERENCIA.json`, se reemplazan los marcadores de raíz y se antepone una instalación ficticia 1.18.25 que nunca se ejecuta. Solo se heredan PATH y SystemRoot. Git debe estar en PATH. Para RF-05 agregar `--version 1.18.24` antes de `--`; para otro puerto agregar `--puerto 4848`. La CLI no guarda resoluciones; se cargan con «Analizar» en la web. La matriz y los campos exactos del humo están en MANUAL §8.

```bash
bun run verificar
bun test
bun run prueba:lenta
bun run medir:rnf07 --estricto
bun run cobertura
```

Todos deben terminar con código 0. La prueba unitaria optimizada de combinatoria `abarca`, ejecutada con `bun test paquetes/rige/opencode/hallazgos.test.ts`, corre en menos de 500 ms; la suite completa no requiere prórrogas de timeout. Durante el desarrollo se usa `bun test <archivo>` para las pruebas afectadas o el ciclo rápido por paquetes (la suite completa `bun test` y `bun run verificar` siguen siendo obligatorios al final):

```bash
bun run prueba:rapida
```

Pirámide de verificación por niveles (alcance, límites y arneses en [pruebas/README.md](pruebas/README.md)):

```bash
bun run test:unidad
bun run test:integracion
bun run test:aceptacion
bun run test:arquitectura
bun run test:herramientas
bun run test:e2e
bun run paridad
```

`test:e2e` requiere Google Chrome y, en Windows, Node.js en el `PATH` (§3); no forma parte de `bun test`.

El grupo de la API y aceptación se ejecuta con `bun test paquetes/rige/web pruebas/aceptacion`.

El arnés RNF-07 copia `openchamber-doble` a un temporal (32 archivos, 12 agentes, 14 LSP y 20 comandos), aísla el entorno y ejecuta diez consultas de valores y diez de permiso en procesos nuevos. Informa mínimo, mediana y peor caso por etapa. `invocacionMs` mide el subproceso completo, incluido Bun; `--estricto` o `RNF07_ESTRICTO=1` exige un peor caso menor que 2000 ms. Sin la opción, `bun run medir:rnf07` es diagnóstico. La acreditación corresponde al contenedor Ubuntu 26.04 de referencia (ADR-054/055), con el escenario dentro de su sistema de archivos; Windows aporta diagnóstico. La medición acreditada de RNF-07 sobre `2.0.0` es la del 12/12/2026 en el contenedor de referencia sin red: peor caso de la invocación completa 101,05 ms en `valores` y 65,96 ms en `permiso`, frente a 2000 ms (`01-relevamiento/evidencia/verificacion-v200_20261212.md`). La histórica de `v1.0.0` (15/11/2026) registró 87,41 ms y 79,24 ms. La receta versionada del contenedor de medición está en [herramientas/contenedor-medicion/LEEME.md](herramientas/contenedor-medicion/LEEME.md).

### Verificación de RNF-06 (T4-02)

La instalación local usa `bun install --frozen-lockfile`, con Bun y el repositorio en el espacio del usuario. En Ubuntu 26.04, la instalación y la ejecución se comprobaron con una cuenta sin privilegios administrativos (ensayo del 16/11/2026); en Windows 11 esa comprobación está pendiente (RNF-06). `bun test pruebas/aceptacion/RNF-06.test.ts` compara entradas y valores con rutas Linux/Windows, contrasta las referencias Windows y verifica scripts y almacenes propios. La simulación de rutas y Windows Server de CI no sustituyen la comprobación manual en Windows 11 exigida por ADR-054.

**Auditoría local de clonado limpio (PowerShell):**

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File herramientas/auditoria-clonado.ps1
```

Clona la revisión confirmada de la rama local actual en un temporal, exige Bun 1.3.14, instala desde el lock, verifica tipos y construcción, copia `rige.env.example`, crea el esquema y ejecuta la prueba optimizada con límite de 500 ms. Aísla hogar, variables y almacén; antepone un paquete OpenCode 1.18.25 falso de prueba, sin ejecutarlo. Consulta `temperature` por CLI y comprueba HTTP 200 en un puerto libre. Detiene el servidor y borra sus temporales, normalizando antes los atributos de solo lectura. No incluye cambios sin commit; la autocomprobación por un tercero en otra máquina y la consulta de la etiqueta publicada y de GitHub Actions corresponden a la matriz del Instrumento 35.

**Referencias nativas:**

Con Node 22 y npm disponibles, se instala el paquete oficial y se compara sin regenerar capturas:

```bash
npm i -g opencode-ai@1.18.25
bun run referencias --raiz <dir-global-npm>
```

En Bash, la última línea es `bun run referencias --raiz "$(npm root -g)"`. En PowerShell:

```powershell
$raizNpm = npm.cmd root -g
bun run referencias --raiz $raizNpm
```

El arnés verifica versión y SHA-256 del binario, usa copias temporales aisladas y termina con código 0 si coinciden las referencias. En Windows acepta los binarios oficiales x64 y x64-baseline. Ejecuta OpenCode solo como oráculo de pruebas; RIGE no lo ejecuta durante el análisis. Para decisiones nativas, cobertura y reglas de regeneración/retiro (ADR-080), consultar [pruebas/README.md](pruebas/README.md).

Otras herramientas de comprobación:

```bash
bun run diferencial --raiz <dir-global-npm>
bun run decisiones --raiz <dir-global-npm> --cache <directorio-temporal-externo>
bun run sin-red --salida <archivo-temporal>
bun run sin-red --comparar <archivo-temporal>
```

`diferencial` contrasta en vivo los cinco casos límite hallados el 13/11/2026 (`v6-*`) y veinte casos límite generados con semilla fija (`20261202`) contra el binario oficial 1.18.25 (en Ubuntu y Windows, sin mutar `src/paquetes/`). Los esquemas publicados generan los tipos de respuesta con `bun herramientas/tipos-salida.ts`, que escribe también `paquetes/contratos/esquemas-salida.ts` (los esquemas de salida, con su `$id`, que usa el documento OpenAPI). `decisiones` compara contra el binario oficial y puede instalar el proveedor auxiliar; es una herramienta de desarrollo. La comprobación Linux sin red y `--strace` se documentan en [herramientas/sin-red.md](herramientas/sin-red.md). Las pruebas automatizadas construyen su entorno desde cero, heredan solo PATH y SystemRoot y no leen la configuración real del usuario.

`decisiones` admite `--escenario <id>` repetible. Sin `--regenerar` compara; con esa opción reemplaza solo las capturas de la plataforma actual y conserva las demás. Para capturar T5-06c en PowerShell, con el paquete oficial ya instalado y su SDK integrado:

```powershell
$env:RIGE_ALMACEN = Join-Path ([IO.Path]::GetTempPath()) 'rige-T5-06-almacen'
$raizNpm = npm.cmd root -g
$cache = Join-Path ([IO.Path]::GetTempPath()) 'rige-decisiones-T5-06'
bun run decisiones --raiz $raizNpm --cache $cache --regenerar --escenario v5-worktree-control-ordinario --escenario v5-worktree-core.worktree --escenario v5-worktree-core.bare
bun run decisiones --raiz $raizNpm --cache $cache --escenario v5-worktree-control-ordinario --escenario v5-worktree-core.worktree --escenario v5-worktree-core.bare
```

Tras regenerar, se actualizan los SHA-256 de `REFERENCIA.json` en `pruebas/escenarios/MANIFIESTO.json`. La comparación del capturador comprueba la estabilidad del binario; `bun test pruebas/aceptacion/T5-06c.test.ts` contrasta las decisiones de RIGE. En Linux se usan los mismos selectores con `bun run decisiones --raiz "$(npm root -g)" --cache "${TMPDIR:-/tmp}/rige-decisiones-T5-06" --regenerar`, con `RIGE_ALMACEN` temporal. Las tres capturas Linux se incorporaron en T5-06c-c1.

| Código CLI | Situación | stdout | stderr |
|---|---|---|---|
| 0 | Respuesta válida, con o sin hallazgos o decisión | JSON | Advertencias si corresponden; tiempos si se solicitan |
| 1 | Error de uso o configuración | Vacío | JSON de error |
| 2 | Argumentos inválidos | Vacío | JSON `argumentos-invalidos` |
| 3 | Hallazgos detectados con `--estricto` | JSON | Advertencias si corresponden; tiempos si se solicitan |
| 70 | Falla interna | Vacío | JSON `interno`; stack solo con `--depurar` |

Todos los errores declaran `esquema: 2`. Sin esquema, el servidor informa `almacen-sin-esquema` y pide `bun run esquema`; si el puerto está ocupado informa `puerto-ocupado`; sin la interfaz compilada informa `interfaz-sin-compilar` y pide `bun run build:ui` (los tres con código 1). Los estados HTTP de la API están en la tabla «Estados y códigos de error de la API» de esta sección. La versión de RIGE es `2.0.0`.

## 7. Estado del canal de construcción

El archivo `.github/workflows/ci.yml` ejecuta en cada push, sobre entornos limpios `ubuntu-26.04` y `windows-latest` con Bun 1.3.14, los pasos `bun install --frozen-lockfile`, `bun run verificar`, `bun test`, `bun run prueba:lenta` y `bun run cobertura`, que controla la integridad del manifiesto de escenarios y su vínculo con el catálogo. Solo en Ubuntu instala Google Chrome si falta y ejecuta `bun run test:e2e`. El trabajo `referencia-nativa` compara las capturas con OpenCode 1.18.25 real y ejecuta `bun run diferencial` en ambas plataformas.

**Verificación de `2.0.0` (12/12/2026, cierre de `src/`; `01-relevamiento/evidencia/verificacion-v200_20261212.md`):**

- Windows 11, ruta normal: `bun run verificar` con código 0; `bun test` con **1607 aprobadas, 4 omitidas, 15 pendientes y 0 fallidas** (1626 pruebas, 160 archivos).
- Windows 11 en las condiciones del runner (unidad `R:` con `subst` y `TEMP`/`TMP` en nombre corto 8.3): `bun test` con **1607 aprobadas, 4 omitidas y 0 fallidas**.
- `bun run test:e2e`: 8 flujos aprobados en Google Chrome sin cabeza.
- Paridad con la CLI congelada de `606fb04`: **716 de 716** consultas JSON idénticas en 51 escenarios, normalizando solo `versionRige`.
- Linux, contenedor de referencia `rige-medicion:congelada` (Ubuntu 26.04.1, Bun 1.3.14), sin red: **RNF-07** CA-1 con peor caso 101,05 ms en `valores` y 65,96 ms en `permiso`; **E-01** con diez veces más archivos, todas las consultas debajo de 2000 ms y cociente ≤ 1,95 frente al umbral de 10; **RNF-05** sin diferencias en los 266 subcomandos de 51 escenarios y, con `strace`, cero `connect`, `sendto` y `sendmsg` en los 205 subcomandos trazados (39 escenarios); `RNF-05.test.ts` con 8 aprobadas. La suite completa en el contenedor registró 1598 aprobadas, 3 omitidas, 23 pendientes y 3 fallidas, las tres de T0-04 por el `typescript` copiado desde Windows con solo su binario nativo de Windows; en la CI, `bun install` instala el de Linux.

La corrida de CI sobre la etiqueta `v2.0.0`, con su número y fecha, se consulta en [GitHub Actions, filtrada por la etiqueta](https://github.com/Joassanchez/RIGE-TIF-Sanchez-IngSistemas-UCP/actions?query=branch%3Av2.0.0).

**Histórico de `v1.0.0`.** Verificación del **16/11/2026**, RIGE **1.0.0**, revisión de entrega `v1.0.0+docs.1`: Claude Code ejecutó `bun test` en Windows 11 y registró **1665 aprobadas, 2 omitidas, 15 pendientes y 0 fallidas** (1682 pruebas, 160 archivos). `bun run verificar` terminó con código 0, `bun run cobertura` informó `errores: []` y `bun run decisiones` no encontró diferencias. El ensayo en Ubuntu 26.04 del 16/11/2026 sobre `v1.0.0` registró **1656 aprobadas, 2 omitidas, 23 pendientes y 0 fallidas**. La corrida de CI de `v1.0.0+docs.1` es la n.º `43955620014`. Las omitidas y pendientes varían con la plataforma y con la presencia de `.git`.

La batería de aceptación verifica el cumplimiento estricto de los criterios del catálogo:

- `pruebas/aceptacion/RF-01.test.ts`: Precedencia y resolución de entradas (CA-1, CA-2).
- `pruebas/aceptacion/recorrido-v1.test.ts`: Recorrido vertical completo de punta a punta por la API (RF-01, RF-17, RNF-01 y RNF-09).
- `pruebas/aceptacion/RF-02.test.ts`, `RF-02-explicacion.test.ts`, `RF-02-CA-9.test.ts`: Evaluación determinista de permisos, explicaciones y resolución contextual de worktrees.
- `pruebas/aceptacion/RF-03.test.ts`: Consulta de valores efectivos y contratos JSON.
- `pruebas/aceptacion/RF-04.test.ts`: Mapa de las ocho vías soportadas, precedencia de los siete tipos sembrados en `v3-entradas` y diagnóstico de legibilidad.
- `pruebas/aceptacion/RF-05.test.ts`: Detección estricta de versión 1.18.25 y motivos indeterminados.
- `pruebas/aceptacion/RF-06.test.ts`: Modelado de agentes y valores implícitos.
- `pruebas/aceptacion/RF-07.test.ts`: Detección de las 6 causas de hallazgos sin falsos positivos.
- `pruebas/aceptacion/RF-08.test.ts`: Delimitación y lexer de comandos en herramientas de acción.
- `pruebas/aceptacion/RF-09.test.ts`: Detección de reglas nativas y protecciones anuladas.
- `pruebas/aceptacion/RF-10.test.ts`: Efecto de la decisión sobre la oferta de herramientas de acción.
- `pruebas/aceptacion/RF-11.test.ts`: Resumen del ecosistema y conteos de hallazgos.
- `pruebas/aceptacion/RF-12.test.ts`: Localización precisa (archivo, línea, columna) de declaraciones y hallazgos.
- `pruebas/aceptacion/RF-16.test.ts`: Listado de agentes del proyecto.
- `pruebas/aceptacion/RF-17.test.ts`: Persistencia inmutable de resoluciones y retención de las últimas 20 (CA-1 a CA-3).
- `pruebas/aceptacion/RNF-01.test.ts`: Entradas sin modificar tras el análisis.
- `pruebas/aceptacion/RNF-02.test.ts`: Paridad con resultados oficiales de referencia.
- `pruebas/aceptacion/RNF-03.test.ts`: Independencia arquitectónica del dominio respecto del adaptador.
- `pruebas/aceptacion/RNF-04.test.ts`: Protección de secretos en sustituciones.
- `pruebas/aceptacion/RNF-05.test.ts`: Aislamiento sin red ni conexiones externas.
- `pruebas/aceptacion/RNF-06.test.ts`: Portabilidad Linux/Windows y ejecución sin privilegios de administración.
- `pruebas/aceptacion/RNF-07.test.ts`: Latencia y tiempos de respuesta por etapa.
- `pruebas/aceptacion/RNF-08.test.ts`: Compatibilidad y versionado de los esquemas de salida.
- `pruebas/aceptacion/RNF-09.test.ts`: Aislamiento de la interfaz web local: `Host`, `Sec-Fetch-Site`, `Origin`, método (405 con `Allow`) y ausencia de CORS.
- `pruebas/aceptacion/RNF-10.test.ts`: Licencia MIT y atribución de evaluador incorporado.

También existen `arranque.test.ts`, `fusion-permisos.test.ts`, `T2-11b.test.ts`, `T2-12.test.ts`, `T5-06b.test.ts`, `T5-06c.test.ts` y `T6-04.test.ts` en `pruebas/aceptacion/`, que verifican arranque, composición de permisos, consultas guardadas con paridad CLI/API y worktrees. En `pruebas/regresion/`, `paridad-v100.test.ts` sostiene la paridad con `v1.0.0` e `instalacion-sin-ui.test.ts` comprueba la instalación sin interfaz compilada.

El [registro de corridas](https://github.com/Joassanchez/RIGE-TIF-Sanchez-IngSistemas-UCP/actions/workflows/ci.yml) permite consultar la ejecución en ambas plataformas. La primera corrida exitosa documentada es del **30/09/2026, 22:26 (UTC−3)**, commit `11c852e`: [corrida 36801042650](https://github.com/Joassanchez/RIGE-TIF-Sanchez-IngSistemas-UCP/actions/runs/36801042650).

## 8. Declaración de herramientas auxiliares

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
