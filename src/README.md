# RIGE · 2.0.0

> Archivo de lectura de RIGE 2.0.0. El despliegue paso a paso está en [MANUAL.md](MANUAL.md); la referencia de la CLI, la API y los límites declarados, en [REFERENCIA.md](REFERENCIA.md); el mapa de pruebas y los procedimientos de desarrollador, en [pruebas/README.md](pruebas/README.md).

## 1. Identificación

- **Proyecto:** RIGE — Proyecto Integrador Final 2026
- **Equipo:** Joaquín Sebastián Sánchez (autoría individual)
- **Comisión:** A · Sede Posadas
- **Actividad:** AE4 · versión `2.0.0` (etiqueta `v2.0.0`); antecedentes: `v1.0.0+docs.1` (entrega AE4 de `v1.0.0`) y `v1` en la AE2 (esqueleto arquitectónico ejecutable)

RIGE (Resolución e Inspección de Gobernanza Efectiva) es una plataforma local de solo lectura que analiza, resuelve y explica la configuración efectiva y la procedencia de políticas en herramientas de desarrollo basadas en agentes, circunscrita en RIGE 2.0.0 a **OpenCode 1.18.25** (ADR-054, ADR-102).

Este README describe RIGE **2.0.0** (ADR-117 y ADR-118), con etiqueta de entrega `v2.0.0`, cuyo commit y fecha constan en la [página de la etiqueta](https://github.com/Joassanchez/RIGE-TIF-Sanchez-IngSistemas-UCP/releases/tag/v2.0.0).

RIGE 2.0.0 reemplaza la interfaz web de `1.0.0` (HTML generado en el servidor) por una API JSON local `/api/v1/*` y una aplicación de página única (SPA) en React, compilada y servida sin conexión, y reorganiza `src/` en tres paquetes con seis capas. La salida JSON de la CLI es idéntica a la de `v1.0.0` salvo el número de versión declarado (`versionRige`): 716 de 716 casos en los 51 escenarios del manifiesto (prueba permanente `pruebas/regresion/paridad-v100.test.ts` contra la CLI congelada `pruebas/datos/cli-606fb04.bun.txt`) y 1867 de 1867 en el banco de problemas (`01-relevamiento/evidencia/paridad-cli-v100-v200_20261211.md`).

**Datos históricos de `v1.0.0`.** La medición final, la prueba del manual por un tercero y la corrida de CI `43955620014` (13 a 17/11/2026) se realizaron sobre `v1.0.0` y su etiqueta de entrega `v1.0.0+docs.1` (mismo código, documentación corregida). Se conservan rotuladas como de `v1.0.0`; no se atribuyen a `2.0.0`.

## 2. Qué hace este prototipo

Este prototipo implementa el caso de uso vertical de consulta del valor efectivo de una clave de configuración de un agente de OpenCode 1.18.25 y su procedencia detallada, desde la interfaz web hasta la persistencia y recuperación en una base de datos SQLite local. Este recorrido prueba la decisión de arquitectura hexagonal (ADR-058, ADR-060, RNF-03), que desacopla el núcleo genérico de resolución del adaptador de la herramienta.

Implementa los 14 requisitos funcionales comprometidos (11 Must y 3 Should) y los 10 requisitos no funcionales arquitectónicos (7 Must y 3 Should): el 100 % de los 18 requisitos Must del producto mínimo viable (V.5).

1. **Valor efectivo y procedencia (RF-01, RF-03, RD-01):** aplica la precedencia validada RD-01 (prevalece la declaración de la última entrada que define la clave) e informa archivo, línea, columna, tipo de entrada y declaraciones desplazadas en orden.
2. **Vías de configuración (RF-04):** explora las ocho vías soportadas (`global`, `variable-config`, `proyecto`, `directorio-opencode`, `markdown`, `variable-contenido`, `administrada` y `variable-permiso`) con resumen SHA-256, condición de observación y legibilidad; `entradas` agrega el mapa opcional `vias` (estado, cantidad de entradas y lugares revisados, incluidas las ausencias) y conserva `esquema: 2`.
3. **Versión del entorno (RF-05, ADR-102):** detecta OpenCode sin ejecutar su binario; otra versión que 1.18.25 se rechaza con código 1 (CLI) o HTTP 422 (web) y una versión no determinable emite advertencias estructuradas y conserva los resultados.
4. **Permisos y reglas nativas (RF-02, RF-08, RF-09):** evalúa la cadena de permisos con las funciones puras del evaluador nativo y Wildcard incorporadas bajo licencia MIT (RNF-10); identifica la regla determinante y su posición, los motivos sin decisión (comandos compuestos de `bash`, rutas fuera del árbol) y las protecciones nativas anuladas o flexibilizadas.
5. **Agentes (RF-06, RF-16, ADR-105):** cataloga agentes nativos y declarados en JSON con modo (`all`, `primary`, `subagent`), visibilidad (`hidden`, `disable`) y valores implícitos; los definidos en Markdown se declaran con la limitación de contenido no observado (`cadena-incompleta`).
6. **Hallazgos en vivo (RF-07, RE-01 a RE-04):** seis causas sin falsos positivos: entradas ilegibles, entradas descartadas sin error visible, variables no definidas o vacías, referencias a agentes inexistentes o deshabilitados, reglas tapadas o sin efecto (inclusión formal `abarca`) y subagentes sin uso.
7. **Tiempos por etapa (RNF-07, RF-12):** `--tiempos` desglosa la latencia en `arranqueMs`, `lecturaMs`, `resolucionMs`, `salidaMs` y `totalMs` (`esquemas/salida/tiempos.json`), verificada bajo arnés estricto (< 2000 ms en la máquina de referencia).
8. **Aislamiento y persistencia local (RNF-01, RNF-04, RNF-05, RNF-06, RNF-09):** sin red ni telemetría; lo incorporado por `{env:…}` o `{file:…}` se informa solo por origen y condición, y un literal, aunque sea una credencial, se informa como cualquier valor declarado (D-21); las consultas se guardan en un SQLite propio con esquema v2.
9. **Monolito modular con dominio puro (RNF-03, ADR-058, ADR-060, ADR-118):** `paquetes/rige/dominio` no depende de `paquetes/rige/opencode` ni contiene identificaciones de la herramienta, y resuelve adaptadores sintéticos sin alterar el motor de combinación.
10. **Consultas complementarias (RF-10, RF-11, RF-12, RF-17, RNF-02, RNF-08):** oferta de herramientas según la decisión, resumen del ecosistema, localización `ruta:línea:columna`, últimas 20 resoluciones inmutables por proyecto, contraste con referencias nativas y contratos de `esquemas/salida/` con `esquema: 2`.
11. **Interfaz web (ADR-117, ADR-118, D-29):** `rige servir` publica en `127.0.0.1` una API JSON `/api/v1/*` (OpenAPI 3.1) y una SPA React 19.3.1 sin recursos externos; la única escritura es `POST /api/v1/resoluciones`, avisa por SSE los cambios en disco y marca los literales que parecen credenciales.

**Límites.** RIGE no ejecuta OpenCode ni Git; las vías `remota-wellknown`, `remota-organizacion` y `preferencias-macos` no se observan; la detección ante `core.worktree` y `core.bare` es aproximada (ADR-101 W-B); el Markdown no se analiza como declaraciones; la inclusión `abarca` es conservadora; la API no autentica. Una variable ausente, vacía o definida solo por `wellknown` figura con `definido: false`; el SHA-256 de las referencias de sustituciones se calcula solo sobre datos de prueba con marcadores; el oráculo de sustituciones solo lo importan pruebas y `herramientas/`; `OPENCODE_PERMISSION` con `null` o `[]` es legible y no aporta declaraciones. El detalle está en [REFERENCIA.md](REFERENCIA.md), §2.6 y §3.

## 3. Requisitos previos

Git y uno de estos sistemas: Ubuntu 26.04 (plataforma de referencia) o Windows 11.

En Ubuntu, el instalador de Bun requiere `curl` y `unzip`, que una instalación limpia no incluye. Instalarlos, junto con Git, antes de Bun:

```bash
sudo apt-get update
sudo apt-get install -y curl unzip git
```

Instalar Bun **1.3.14** exacto.

**Ubuntu (Bash):**

```bash
curl -fsSL https://bun.sh/install | bash -s "bun-v1.3.14"
```

**Windows 11 (PowerShell):**

```powershell
iex "& {$(irm https://bun.sh/install.ps1)} -Version 1.3.14"
```

Abrir una terminal nueva para disponer de Bun en `PATH` y comprobar la versión:

```bash
bun --version
```

La salida esperada es `1.3.14`. TypeScript **7.0.2** y `@types/bun` **1.3.14** se instalan desde el lock en el paso siguiente, no a mano. El motor es SQLite **3.53.0**, integrado en Bun 1.3.14; no se requiere servidor externo ni conexiones de red durante la ejecución de RIGE. Comprobar la versión del motor:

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

Con una cuenta sin privilegios administrativos, clonar el repositorio en una carpeta del usuario, entrar en `src/` e instalar las dependencias localmente. Los comandos son iguales en Bash y PowerShell.

Mientras el repositorio sea privado, el clonado requiere una cuenta con acceso. En Windows, clonar en una carpeta de ruta corta, como `C:\Users\<usuario>\Documents`, o ejecutar antes `git config --global core.longpaths true`: el repositorio contiene rutas de hasta 168 caracteres.

```bash
git clone https://github.com/Joassanchez/RIGE-TIF-Sanchez-IngSistemas-UCP.git
cd RIGE-TIF-Sanchez-IngSistemas-UCP
git checkout v2.0.0
cd src
bun install --frozen-lockfile
```

La instalación termina con código 0. `bun install` ejecuta el `postinstall`, que compila la interfaz web (`paquetes/ui`) en `paquetes/rige/web/activos-ui.ts`; ese archivo se genera y no se versiona. Si se instaló con `--ignore-scripts`, o tras modificar `paquetes/ui`, compilarla a mano:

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

La copia termina sin errores. Editar `rige.env` si se necesitan valores locales:

| Variable | Significado | Valor por defecto |
|---|---|---|
| `RIGE_PUERTO` | Entero de 1 a 65535; puerto del servidor local | `4747` |
| `RIGE_ALMACEN` | **Directorio** del almacén, no archivo de la base; vacío selecciona la ubicación por defecto | Windows: `%LOCALAPPDATA%\rige`. Ubuntu: `$XDG_DATA_HOME/rige` si está definido, o `~/.local/share/rige` |

La prelación es: variable de entorno → `rige.env` → valor por defecto. El archivo solo admite esas dos claves; cualquier otra produce `configuracion-invalida`. No es un archivo `.env`: RIGE lo lee explícitamente y Bun no lo carga solo. Las variables del entorno que RIGE lee al analizar están en MANUAL §4.

## 6. Ejecución y verificación

Todos los comandos se ejecutan desde `src/`. Para la verificación, aislar el almacén en un directorio temporal nuevo y conservar esa variable en la misma terminal durante el recorrido y el reinicio del servidor.

**PowerShell:**

```powershell
$env:RIGE_ALMACEN = Join-Path ([System.IO.Path]::GetTempPath()) ('rige-verificacion-' + [Guid]::NewGuid())
```

**Bash:**

```bash
export RIGE_ALMACEN="$(mktemp -d)/almacen"
```

**Inicialización del almacén:**

```bash
bun run esquema
```

Termina con código 0 y JSON con `esquema: 2`, `versionRige: "2.0.0"`, `almacen.ruta` y `almacen.versionEsquema: 2`. Aplica `paquetes/rige/infraestructura/sqlite/001_inicial.sql` y `002_formato2.sql` sobre una base vacía; repetirlo no cambia los datos. Otro esquema se rechaza con `almacen-sin-esquema`: no hay migración silenciosa. Las resoluciones nuevas usan `formato: 2`. Fuera de Windows, `arranque.ts` fija `umask 0o077`: el directorio del almacén queda con permisos 0700 y `rige.db` y sus archivos `-wal` y `-shm`, con 0600.

**Prueba de humo por CLI** (sobre una copia aislada de `v1-precedencia` que se limpia al terminar):

```bash
bun herramientas/demostracion.ts v1-precedencia -- valores --agente build --clave temperature
```

Termina con código 0 y un objeto esquema 2 con el valor `0.3`, determinado en `proyecto/opencode.jsonc:6:7` (vía `proyecto`), y las desplazadas `0.1` y `0.2`, en ese orden. Los campos exactos que se comparan están en MANUAL §8.

**Servidor web y recorrido del Instrumento 35.** Para uso local con el almacén de esta sección:

```bash
bun run servir
```

El proceso informa `{"esquema":2,"direccion":"http://127.0.0.1:4747"}` y queda escuchando; se detiene con Ctrl+C. Se usa el puerto de `RIGE_PUERTO` si está configurado. Sin la interfaz compilada, termina con `interfaz-sin-compilar` (código 1) y pide `bun run build:ui`.

El recorrido usa una copia aislada de `v1-precedencia` (demostración aislada). `<RAIZ>` se sustituye por `raiz` del JSON de preparación. `--preparar` conserva escenario y almacén en un temporal para el reinicio; las consultas de una sola ejecución se limpian. La utilidad carga el hogar, las variables y la topología Git de `REFERENCIA.json`, reemplaza los marcadores de raíz y antepone una instalación ficticia 1.18.25 que nunca se ejecuta. Solo se heredan PATH y SystemRoot; Git debe estar en PATH. Para RF-05, agregar `--version 1.18.24` antes de `--`; para otro puerto, `--puerto 4848`. La CLI no guarda resoluciones; se cargan con «Analizar» en la web.

1. Ejecutar `bun herramientas/demostracion.ts v1-precedencia --preparar` y conservar `raiz` y `proyecto` del JSON impreso; luego `bun herramientas/demostracion.ts --desde "<RAIZ>" -- servir`.
2. Abrir `http://127.0.0.1:4747/`. Inicio muestra «Inspeccioná qué configuración rige en tu proyecto», el campo **Carpeta del proyecto**, el botón **Analizar proyecto** y **Proyectos recientes**. La barra lateral dice «Local · solo lectura · sin red».
3. Completar **Carpeta del proyecto** con el valor de `proyecto` y pulsar **Analizar proyecto**. La SPA envía `POST /api/v1/resoluciones`, guarda el proyecto entero y abre el **Resumen** en `/analisis/<id>` (en un almacén nuevo, `/analisis/1`), incluso sin agentes activos.
4. En **Agentes**, elegir **build** y escribir `temperature` en el filtro de claves. Se ve `0.3`, determinado en `proyecto/opencode.jsonc:6:7` (vía proyecto); las **Desplazadas** son `0.1` (`opencode.json:5:7`) y `0.2` (`proyecto/opencode.json:5:7`), en ese orden. Pulsar la fila abre el panel de procedencia con la cadena de base a determinante; **Esc** lo cierra.
5. Guardar la URL (`/analisis/1/agentes/build?q=temperature`), detener con Ctrl+C, ejecutar otra vez el mismo `servir` y abrirla: recupera la foto del almacén (RF-17). **Historial y Comparar** conserva los veinte últimos análisis del proyecto.
6. En **Permisos**, el simulador con agente `build`, sujeto `read` y objetivo `.env` muestra la decisión, la regla determinante y la protección nativa cuando corresponde. **Reglas y Matriz** muestra la matriz por sujeto y la cadena completa.
7. **Hallazgos** y **Entradas** leen el disco en vivo, con el aviso de lectura en vivo; cada vista ofrece **Descargar JSON** con la respuesta de la API.

Para contrastar la paridad, la respuesta de `GET /api/v1/resoluciones/<id>/agentes/build` (por ejemplo, la descargada con **Descargar JSON** en Agentes) es el mismo objeto que `rige valores --agente build --json` sobre la misma copia. Las rutas de la API, la política HTTP y los códigos de error están en [REFERENCIA.md](REFERENCIA.md) §2.

**Consultas por CLI:**

```bash
bun run rige -- valores --proyecto <ruta> --agente <nombre> [--clave <ruta>] [--tiempos]
bun run rige -- permiso --proyecto <ruta> --agente <nombre> --herramienta <h> --objetivo <obj> [--explicar] [--tiempos]
bun run rige -- reglas --proyecto <ruta> --agente <nombre> [--lanzado-por <agente>] [--tiempos]
bun run rige -- agentes --proyecto <ruta> [--tiempos]
bun run rige -- entradas --proyecto <ruta> [--tiempos]
bun run rige -- hallazgos --proyecto <ruta> [--explicar] [--tiempos]
bun run rige -- --help
bun run rige -- --version --json
bun run rige -- estado --texto
```

La CLI devuelve texto con tablas en una consola y el JSON completo por tubería o redirección; `--json` y `--texto` fuerzan el formato. Sin `--proyecto` se usa la carpeta actual. `--todo` amplía `valores` y `reglas`; `--explicar` agrega la explicación. `--help` y `--version` no abren configuración ni almacén, y `rige estado` informa ruta, existencia y versión del almacén sin crearlo. `NO_COLOR` desactiva el color. La presentación, los códigos de salida y los mensajes están en [REFERENCIA.md](REFERENCIA.md) §1.

**Capacidades adicionales**, fuera de los 18 Must y de la medición ADR-098:

| Verificación | Ejecución | Resultado |
|---|---|---|
| Capacidad adicional · cadena y matriz | `bun herramientas/demostracion.ts v2-decision -- reglas --agente build` | Cadena en orden, índices desde 1 y matriz con prevalencia por sujeto; no agrega un Must |
| Capacidad adicional · comparación y recientes | `bun run rige -- comparar --desde <id1> --hasta <id2>`; `bun run rige -- recientes` | Fotos del mismo proyecto, cambios y procedencias; Proyectos recientes en Inicio; fuera de los Must y de la medición ADR-098 |

`reglas` (ADR-111) considera solo patrones literales `*` para el efecto general por sujeto; `external_directory` es parcial, sin decisión general. `comparar` y `recientes` (ADR-112) leen solo el almacén de `RIGE_ALMACEN`, sin crearlo, y requieren `bun run esquema`. Detalle en [REFERENCIA.md](REFERENCIA.md) §1.7 y §1.8.

**Verificación completa:**

```bash
bun run verificar
bun test
```

Ambos terminan con código 0. `bun run verificar` compila la SPA, ejecuta `tsc --noEmit` por proyecto y arma el bundle de arranque; `bun test` ejecuta la suite. La matriz de verificación por requisito está en MANUAL §8 y el mapa de pruebas, en [pruebas/README.md](pruebas/README.md).

Comandos de desarrollador, documentados en [pruebas/README.md](pruebas/README.md) §6: `test:unidad`, `test:integracion`, `test:aceptacion`, `test:arquitectura`, `test:herramientas`, `test:e2e`, `prueba:rapida`, `prueba:lenta`, `cobertura`, `paridad`, `medir:rnf07`, `referencias`, `diferencial`, `decisiones`, `sin-red`, `dev:web`, la regresión T5-23, la comprobación Windows con `R:` y TEMP 8.3 y la auditoría de clonado (`herramientas/auditoria-clonado.ps1`).

### Verificación de RNF-06 (T4-02)

La instalación local usa `bun install --frozen-lockfile`, con Bun y el repositorio en el espacio del usuario. En Ubuntu 26.04, la instalación y la ejecución se comprobaron con una cuenta sin privilegios administrativos (ensayo del 16/11/2026). En Windows 11, esa comprobación manual, prevista por ADR-054, no se realizó; `bun test pruebas/aceptacion/RNF-06.test.ts` compara entradas y valores con rutas Linux/Windows, contrasta las referencias Windows y verifica scripts y almacenes propios, y la CI la ejecuta en Windows Server.

## 7. Estado del canal de construcción

El archivo `.github/workflows/ci.yml` ejecuta en cada push, sobre entornos limpios `ubuntu-26.04` y `windows-latest` con Bun 1.3.14, los pasos `bun install --frozen-lockfile`, `bun run verificar`, `bun test`, `bun run prueba:lenta` y `bun run cobertura`, que controla la integridad del manifiesto de escenarios y su vínculo con el catálogo. Solo en Ubuntu instala Google Chrome si falta y ejecuta `bun run test:e2e`. El trabajo `referencia-nativa` compara las capturas con OpenCode 1.18.25 real y ejecuta `bun run diferencial` en ambas plataformas. La batería de aceptación (`pruebas/aceptacion/`, un archivo por requisito) y su correspondencia con los criterios están en [pruebas/README.md](pruebas/README.md).

El [registro de corridas](https://github.com/Joassanchez/RIGE-TIF-Sanchez-IngSistemas-UCP/actions/workflows/ci.yml) permite consultar la ejecución en ambas plataformas. La corrida de CI sobre la etiqueta `v2.0.0`, con su número y fecha, se consulta en [GitHub Actions, filtrada por la etiqueta](https://github.com/Joassanchez/RIGE-TIF-Sanchez-IngSistemas-UCP/actions?query=branch%3Av2.0.0). La primera corrida exitosa documentada es del **30/09/2026, 22:26 (UTC−3)**, commit `11c852e`: [corrida 36801042650](https://github.com/Joassanchez/RIGE-TIF-Sanchez-IngSistemas-UCP/actions/runs/36801042650).

- **Al cierre de la entrega (17/12/2026)**, Windows 11, ruta normal: `bun test` con **1609 aprobadas, 4 omitidas, 15 pendientes y 0 fallidas** (1628 pruebas, 161 archivos). La diferencia con la verificación del 12/12 son las dos pruebas de `pruebas/arquitectura/manual.test.ts`.

**Verificación de `2.0.0` (12/12/2026, cierre de `src/`; `01-relevamiento/evidencia/verificacion-v200_20261212.md`):**

- Windows 11, ruta normal: `bun run verificar` con código 0; `bun test` con **1607 aprobadas, 4 omitidas, 15 pendientes y 0 fallidas** (1626 pruebas, 160 archivos).
- Windows 11 en las condiciones del runner (unidad `R:` con `subst` y `TEMP`/`TMP` en nombre corto 8.3): `bun test` con **1607 aprobadas, 4 omitidas y 0 fallidas**.
- `bun run test:e2e`: 8 flujos aprobados en Google Chrome sin cabeza.
- Paridad con la CLI congelada de `606fb04`: **716 de 716** consultas JSON idénticas en 51 escenarios, normalizando solo `versionRige`.
- Linux, contenedor de referencia `rige-medicion:congelada` (Ubuntu 26.04.1, Bun 1.3.14), sin red: **RNF-07** CA-1 con peor caso 101,05 ms en `valores` y 65,96 ms en `permiso`; **E-01** con diez veces más archivos, todas las consultas debajo de 2000 ms y cociente ≤ 1,95 frente al umbral de 10; **RNF-05** sin diferencias en los 266 subcomandos de 51 escenarios y, con `strace`, cero `connect`, `sendto` y `sendmsg` en los 205 subcomandos trazados (39 escenarios); `RNF-05.test.ts` con 8 aprobadas. La suite completa en el contenedor registró 1598 aprobadas, 3 omitidas, 23 pendientes y 3 fallidas, las tres de T0-04 por el `typescript` copiado desde Windows con solo su binario nativo de Windows; en la CI, `bun install` instala el de Linux.

**Histórico de `v1.0.0`.** Verificación del **16/11/2026**, RIGE **1.0.0**, revisión de entrega `v1.0.0+docs.1`: Claude Code ejecutó `bun test` en Windows 11 y registró **1665 aprobadas, 2 omitidas, 15 pendientes y 0 fallidas** (1682 pruebas, 160 archivos). `bun run verificar` terminó con código 0, `bun run cobertura` informó `errores: []` y `bun run decisiones` no encontró diferencias. El ensayo en Ubuntu 26.04 del 16/11/2026 sobre `v1.0.0` registró **1656 aprobadas, 2 omitidas, 23 pendientes y 0 fallidas**. La medición de RNF-07 sobre `v1.0.0` (15/11/2026) registró un peor caso de 87,41 ms en `valores` y 79,24 ms en `permiso`. La corrida de CI de `v1.0.0+docs.1` es la n.º `43955620014`. Las omitidas y pendientes varían con la plataforma y con la presencia de `.git`.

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
| Evolución post-entrega · `feat/cambios-src` | Antigravity (Gemini 4 Hydrogen) | Optimización y limpieza del núcleo/adaptadores (`CORE-1..5`), mejoras de ergonomía y ayuda en CLI (`CLI-1..5`), rediseño plano tipo inspector de la interfaz web (`UI-1..5`) con verificación visual en navegador y sincronización documental | rama `feat/cambios-src`, integrada en `2.0.0` | `bun run verificar`, `bun test` (0 fallas), `bun run cobertura`, paridad JSON `T5-23` e inspección visual en navegador (Claro, Oscuro y 390 px) |
| Versión 2.0.0 · API y SPA (ADR-117) | Antigravity (Gemini) | API JSON `/api/v1/*`, OpenAPI 3.1, SPA React sin conexión, SSE y detección de credenciales | `637941e` (10/12/2026) | Verificación posterior en el cierre del 12/12/2026: suite completa, `bun run verificar`, `bun run test:e2e` y `bun run paridad` (716 de 716) |
| Versión 2.0.0 · arquitectura en capas | Antigravity (Gemini) | Tres paquetes y seis capas, endurecimiento de CLI, web, UI y herramientas | `c94cb84` (11/12/2026) | Verificación posterior en el cierre del 12/12/2026: suite completa, `bun run verificar`, `bun run test:e2e` y `bun run paridad` (716 de 716) |
| Versión 2.0.0 · unificación de versión (ADR-118) | Claude Code (Claude Opus 5.5) | Manifiestos, lock y pruebas de versión en `2.0.0` | `143fad9` (12/12/2026) | Suite completa, `bun run paridad` (716 de 716) y revisión del autor antes del commit |
| Cierre de `src/` · 2.0.0 (12/12/2026) | Claude Code (Opus 5.5) como ingeniero; subagentes de Claude como revisores y escritores | Revisión de seguridad, conformidad y crítica; correcciones de instalación, API, UI, CLI, paridad permanente y documentación de `src/` | `fb25c4a` (12/12/2026) | `bun test`, `bun run verificar`, `bun run test:e2e` y paridad 716/716 |
| Documentación de `src/` · 2.0.0 (17/12/2026) | Claude Code (Claude Opus 5.5) y subagente de Claude | Reorganización de `README.md`, `MANUAL.md`, `REFERENCIA.md` y del mapa de pruebas, sin cambios de código | commit de la entrega `v2.0.0` | Pruebas de documentos (34 aprobadas), `bun test` en Windows 11 (1609 aprobadas, 0 fallidas) y revisión del diff por Claude Code |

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

La licencia de RIGE (MIT) consta en [LICENSE](LICENSE) y los avisos de todos los
componentes de terceros, en [NOTICE](NOTICE). La licencia alcanza solo al código
de `src/`.
