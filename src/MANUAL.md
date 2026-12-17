# Manual de despliegue de RIGE

## 1. Propósito y versión

RIGE resuelve y explica la configuración efectiva y su procedencia para **OpenCode 1.18.25**. Es local y de solo lectura sobre las entradas: únicamente guarda resoluciones en su almacén SQLite propio. Este manual describe RIGE **2.0.0** (ADR-117 y ADR-118), con etiqueta de entrega `v2.0.0` (commit y fecha en la [página de la etiqueta](https://github.com/Joassanchez/RIGE-TIF-Sanchez-IngSistemas-UCP/releases/tag/v2.0.0)): CLI sin cambios de comportamiento, API JSON local `/api/v1/*` y una interfaz web en React servida sin conexión. La referencia completa de la CLI, la API y los límites declarados está en [REFERENCIA.md](REFERENCIA.md).

La salida JSON de la CLI de `2.0.0` es idéntica a la de `v1.0.0` salvo el número de versión declarado (`versionRige`): 716 de 716 casos en los 51 escenarios del manifiesto (prueba permanente `pruebas/regresion/paridad-v100.test.ts` contra `pruebas/datos/cli-606fb04.bun.txt`) y 1867 de 1867 en el banco de problemas (`01-relevamiento/evidencia/paridad-cli-v100-v200_20261211.md`). La medición final, la prueba de este manual por un tercero y la corrida de CI `43955620014` (13 a 17/11/2026) se realizaron sobre `v1.0.0` y su etiqueta de entrega `v1.0.0+docs.1`; se conservan como datos históricos de `v1.0.0`.

## 2. Requisitos previos

Plataformas: **Windows 11** y **Ubuntu 26.04**, esta última de referencia. Runtime: **Bun 1.3.14**. Desarrollo: **TypeScript 7.0.2** y **`@types/bun` 1.3.14**, instalados por `bun install` desde el lock. Motor: **SQLite 3.53.0**, incorporado en Bun, sin servidor de base de datos externo.

Git debe estar instalado y en `PATH`: RIGE busca su ejecutable y descubre el árbol leyendo `.git`, sin ejecutar Git. Su ausencia cambia el descubrimiento y declara `git-no-encontrado`. La instalación de OpenCode 1.18.25 es opcional y solo se usa para las referencias nativas; las demostraciones siguientes anteponen una instalación ficticia identificada como tal, que RIGE solo lee y nunca ejecuta. Sin OpenCode detectable, el producto advierte `version-no-determinada`.

Los requisitos del sistema los instala un administrador: `curl`, `unzip` y `git` con `sudo` en Ubuntu, y Git para Windows. Bun se instala en el espacio del usuario; la instalación de RIGE y su ejecución no requieren privilegios administrativos. En Ubuntu 26.04, la instalación y la ejecución se comprobaron con una cuenta sin privilegios administrativos (ensayo del 16/11/2026). En Windows 11, la instalación sin privilegios administrativos no se comprobó en forma manual; la CI y `RNF-06.test.ts` cubren rutas y scripts (RNF-06).

1. En Ubuntu, instalar los requisitos como administrador y luego Bun como usuario, sin `sudo`:

   ```bash
   sudo apt-get update
   sudo apt-get install -y curl unzip git
   curl -fsSL https://bun.sh/install | bash -s "bun-v1.3.14"
   ```

2. En Windows 11, instalar Git para Windows como administrador y luego Bun como usuario, desde PowerShell:

   ```powershell
   iex "& {$(irm https://bun.sh/install.ps1)} -Version 1.3.14"
   ```

3. Abrir una terminal nueva y comprobar:

   ```bash
   git --version
   bun --version
   bun -e "import { Database } from 'bun:sqlite'; console.log(new Database(':memory:').query('select sqlite_version() as v').get().v)"
   ```

   Salida esperada: una versión de Git instalada, `1.3.14` y `3.53.0`, respectivamente. La instalación necesita Internet; el análisis de RIGE no.

Dependencias, instaladas por `bun install` desde el lock: de ejecución, `jsonc-parser` 3.3.1 (MIT) y, compiladas en la interfaz web, `react` y `react-dom` 19.3.1 con `scheduler` 0.28.0 (MIT); de desarrollo, `typescript` 7.0.2 (Apache-2.0), `@types/bun` 1.3.14 (MIT), `playwright-core` 1.65.2 (Apache-2.0), `@types/react` 19.3.3 y `@types/react-dom` 19.3.0 (MIT). La tabla por paquete está en README §3.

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

Salida esperada: cada comando termina con código **0**. `bun install` ejecuta el `postinstall`, que compila la interfaz web en `paquetes/rige/web/activos-ui.ts` (archivo generado, fuera de git). Si se instaló con `--ignore-scripts`, compilarla antes de servir:

```bash
bun run build:ui
```

Sin la interfaz compilada, la CLI funciona igual, pero `bun run servir` termina con código 1 y el error `interfaz-sin-compilar`, que indica ejecutar `bun run build:ui`. Los pasos restantes parten de `src/`.

## 4. Configuración

Copiar `rige.env.example` a `rige.env`. En Bash:

```bash
cp rige.env.example rige.env
```

En PowerShell:

```powershell
Copy-Item rige.env.example rige.env
```

Salida esperada: la copia termina sin errores. No crear `.env`: Bun lo cargaría solo en el entorno que RIGE analiza.

**Configuración propia.** Solo `RIGE_PUERTO` y `RIGE_ALMACEN` son asignaciones admitidas en `rige.env`; otra clave da `configuracion-invalida`. Las variables del sistema, de OpenCode o de Git se establecen en la consola, nunca en ese archivo. La precedencia es **entorno → `rige.env` → valores predeterminados** (un valor vacío permite pasar al nivel siguiente). No se admiten comillas en los valores del archivo.

| Nombre | Significado | Ejemplo |
|---|---|---|
| `RIGE_PUERTO` | Puerto del servidor local, en el archivo o la consola; entero 1–65535, predeterminado 4747 | `4747` |
| `RIGE_ALMACEN` | Directorio del almacén (no archivo), en el archivo o la consola. Vacío: `LOCALAPPDATA/rige` en Windows; `XDG_DATA_HOME/rige` o `HOME/.local/share/rige` en Linux | `/tmp/rige-demo/almacen` |

**Variables del entorno que RIGE lee.** Se establecen en la consola, nunca en `rige.env`. Las de OpenCode y Git constituyen entradas del análisis.

| Nombre | Significado | Ejemplo |
|---|---|---|
| `HOME`, `USERPROFILE` | Hogar en Linux y en Windows | `/tmp/rige-demo/hogar`; `C:/Temp/rige-demo/hogar` |
| `XDG_CONFIG_HOME` | Base de la configuración global; alternativa `HOME/.config` | `/tmp/rige-demo/hogar/.config` |
| `LOCALAPPDATA`, `XDG_DATA_HOME` | Base predeterminada del almacén en Windows; datos y base del almacén en Linux | `C:/Temp/rige-demo/datos`; `/tmp/rige-demo/datos` |
| `TEMP`, `TMP`, `TMPDIR` | Temporales: `TEMP` es la primera ubicación en Windows y alternativa en Linux; `TMP`, alternativa; `TMPDIR`, primera en Linux | `C:/Temp/rige-demo/tmp`; `/tmp/rige-demo/tmp` |
| `SystemRoot` | Sistema Windows y alternativa de temporales | `C:/Windows` |
| `PATH`, `Path`, `PATHEXT` | Búsqueda de Git y del primer OpenCode; `Path` es la variante Windows si `PATH` no existe; `PATHEXT`, extensiones de ejecutables Windows | `/usr/bin`; `C:/Windows/System32`; `.COM;.EXE;.BAT;.CMD` |
| `ProgramData` | Base del directorio administrado observado en Windows (`opencode/`) | `C:/ProgramData` |
| `OPENCODE_CONFIG` | Entrada de archivo; exige ruta absoluta | `/tmp/rige-demo/externa/config.json` |
| `OPENCODE_CONFIG_DIR` | Directorio absoluto canónico que agrega entradas | `/tmp/rige-demo/dir-variable` |
| `OPENCODE_CONFIG_CONTENT`, `OPENCODE_PERMISSION` | Entradas JSONC y JSON estricto; no se conserva el texto crudo | `{"agent":{}}`; `{"read":"ask"}` |
| `OPENCODE_DISABLE_PROJECT_CONFIG`, `OPENCODE_TEST_HOME`, `OPENCODE_TEST_MANAGED_CONFIG_DIR` | Producen `via-no-soportada`: la primera con `true` o `1`; la segunda si está definida, incluso vacía; la tercera si no está vacía | `true`; `/tmp/rige-demo/hogar`; `/tmp/rige-demo/gestion` |
| `GIT_DIR`, `GIT_WORK_TREE`, `GIT_CEILING_DIRECTORIES`, `GIT_COMMON_DIR` | Directorio Git alternativo, árbol alternativo, techo de búsqueda y directorio común; definidas, aun vacías, producen `via-no-soportada` | `/tmp/rige-demo/.git`; `/tmp/rige-demo/proyecto`; `/tmp`; `/tmp/rige-demo/comun` |
| `NOMBRE` (cualquiera) | Lectura dinámica `{env:NOMBRE}` de un nombre arbitrario; solo se informan origen y condición | `valor-de-prueba` |

Para el recorrido controlado, las cuatro variables `GIT_*` deben estar ausentes. La utilidad de demostración construye el entorno desde cero y evita heredar estas variables o configuraciones personales. El color de la salida de texto se controla con `NO_COLOR`, `FORCE_COLOR` y `TERM` ([REFERENCIA.md](REFERENCIA.md) §1.3). Las variables que solo usan los arneses de prueba están en [pruebas/README.md](pruebas/README.md) §7.

## 5. Base de datos

1. Elegir un almacén temporal para la comprobación y crear el esquema. En Bash:

   ```bash
   export RIGE_ALMACEN="$(mktemp -d)/almacen"
   bun run esquema
   ```

   En PowerShell:

   ```powershell
   $env:RIGE_ALMACEN = Join-Path ([IO.Path]::GetTempPath()) ('rige-demo-' + [guid]::NewGuid())
   bun run esquema
   ```

   Salida esperada: código **0**, JSON con `versionRige: "2.0.0"` y `almacen.versionEsquema: 2`.

`bun run esquema` crea el directorio propio y `rige.db`, y aplica `paquetes/rige/infraestructura/sqlite/001_inicial.sql` y `002_formato2.sql` en orden. Es idempotente. Fuera de Windows, `arranque.ts` fija `umask 0o077`: el directorio del almacén queda con permisos 0700 y `rige.db` y sus archivos `-wal` y `-shm`, con 0600. El esquema de salida sigue en **2**, `user_version` en **2** y `formato_documento` en **2**. No se convierten ni reescriben resoluciones guardadas: un documento formato 2 anterior conserva en SQL su `version_rige`; las nuevas altas usan 2.0.0. Para un esquema incompatible, respaldar el almacén y elegir un directorio nuevo; nunca editarlo a mano ni esperar una migración silenciosa.

Los datos de prueba están en `pruebas/escenarios/`, sus SHA-256 y defectos/control en `MANIFIESTO.json`, y su preparación en cada `REFERENCIA.json`. **No analizar directamente esos archivos para acreditar los resultados**: el hogar global y el repositorio contenedor alterarían las entradas. La utilidad `herramientas/demostracion.ts` copia el escenario a un temporal, reemplaza `<RAIZ>` (y la forma relativa a la unidad cuando corresponda), prepara `.git` según `procedencia.git` (por defecto `raiz`), aísla hogar, datos XDG, APPDATA y ProgramData, y carga variables de archivos según la referencia. Hereda solo PATH y SystemRoot, antepone el paquete ficticio opencode-ai 1.18.25 y no ejecuta sus archivos. Git debe seguir disponible en el PATH heredado.

2. Para una consulta aislada que se limpia al terminar:

   ```bash
   bun herramientas/demostracion.ts v1-precedencia -- valores --agente build --clave temperature
   ```

3. Para conservar la copia y su almacén durante el recorrido web:

   ```bash
   bun herramientas/demostracion.ts v1-precedencia --preparar
   ```

   Salida esperada: un objeto JSON con `raiz`, `proyecto`, `almacen` y `versionFicticia`. Guardarlo. En los pasos siguientes, **`<RAIZ>` se sustituye por el valor literal de `raiz`**, entre comillas, y **`<PROYECTO>` por `proyecto`**. No son rutas del repositorio. La copia se conserva para reinicios; después de detener el servidor puede eliminarse ese directorio temporal.

Las consultas de la CLI no escriben la base. Para cargar resoluciones de demostración, iniciar la web sobre la copia conservada y pulsar **Analizar proyecto** (§6 y RF-17 de §8). Se retienen las últimas 20 por proyecto.

## 6. Ejecución

**Arranque y detención.** Ejecutar en la misma terminal del §5, para conservar `RIGE_ALMACEN`, o ejecutar antes `bun run esquema` con la configuración vigente:

```bash
bun run servir
```

Salida esperada: `{"esquema":2,"direccion":"http://127.0.0.1:4747"}`. `RIGE_PUERTO` cambia el puerto; si se modifica, abrir `http://127.0.0.1:<puerto>`. Detener con **Ctrl+C**. Sin la interfaz compilada informa `interfaz-sin-compilar` (§3).

**Recorrido web sobre `v1-precedencia`.** Detener primero cualquier servidor y usar la copia de §5:

```bash
bun herramientas/demostracion.ts --desde "<RAIZ>" -- servir
```

La utilidad ejecuta `esquema` antes de servir, imprime proyecto y almacén para completar la pantalla y publica la misma dirección local. Admite otro puerto con `--puerto 4848` antes de `--`; las pruebas eligen uno libre, nunca el 4747. Ctrl+C detiene el subproceso; al reiniciar con la misma `raiz` conserva la base.

1. Abrir `http://127.0.0.1:4747/`. Inicio muestra «Inspeccioná qué configuración rige en tu proyecto», el campo **Carpeta del proyecto**, el botón **Analizar proyecto** y **Proyectos recientes**. La barra lateral dice «Local · solo lectura · sin red».
2. Completar **Carpeta del proyecto** con `<PROYECTO>` y pulsar **Analizar proyecto**. La interfaz envía `POST /api/v1/resoluciones`, guarda el proyecto entero y abre el **Resumen** en `/analisis/<id>`, incluso sin agentes activos.
3. En **Agentes**, elegir **build** y escribir `temperature` en el filtro. Comprobar `0.3`, **Lo determina** `proyecto/opencode.jsonc:6:7` (vía proyecto) y las **Desplazadas** `0.1` y `0.2`, en ese orden. Pulsar la fila para ver la cadena en el panel de procedencia; **Esc** lo cierra.
4. Guardar `/analisis/<id>/agentes/build?q=temperature`; detener, reiniciar con la misma copia y abrir esa URL: conserva los valores de la foto (RF-17).
5. Para contrastar con la CLI, `GET /api/v1/resoluciones/<id>/agentes/build` (o **Descargar JSON** en Agentes) corresponde a `valores --agente build --json` completo, y `GET /api/v1/resoluciones/<id>/agentes/build?clave=temperature`, a la consulta con `--clave temperature`.

Las vistas de la interfaz, las rutas de la API, la política HTTP (RNF-09), los códigos de error, las credenciales literales (D-21) y los límites de la web están en [REFERENCIA.md](REFERENCIA.md) §2.

**Uso de la CLI.** Para instalar el comando desde `src/`, ejecutar `bun link` y mantener el directorio de binarios de Bun en `PATH` (`~/.bun/bin` o `%USERPROFILE%\.bun\bin`). Después se puede ejecutar `rige valores --agente build` desde cualquier carpeta del proyecto. Se lee el `rige.env` de la instalación; `bun run rige -- …` sigue funcionando desde `src/`.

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

La CLI muestra **texto breve con tablas** cuando stdout es una consola y conserva el **JSON completo** al redirigir o usar una **tubería**. `--json` y `--texto` fuerzan la elección y no pueden combinarse; para comparar objetos con la web, pedir siempre `--json`. Las consultas aceptan `--proyecto` optativo: si falta, se usa la **carpeta actual**. `--todo` incluye los valores implícitos y todas las desplazadas de `valores`, o la cadena completa de `reglas`. `--help` y `--version` no leen configuración ni almacén. `rige estado` informa ruta, existencia y versión de esquema sin crear nada. `NO_COLOR` definida, aunque vacía, elimina el color. `hallazgos --estricto` sale con código 3 si detecta al menos un hallazgo. La sintaxis de cada subcomando está en README §6, y la presentación y los códigos de salida, en [REFERENCIA.md](REFERENCIA.md) §1.

**Capacidades adicionales**, fuera de los 18 Must y de la medición ADR-098. Comparar y recientes (ADR-112, T5-14, ampliadas en T6-19):

```bash
bun run rige -- comparar --desde <id-anterior> --hasta <id-abierto> [--agente <nombre>]
bun run rige -- comparar [--proyecto <carpeta>] [--agente <nombre>]
bun run rige -- recientes
bun run rige -- recientes --proyecto <carpeta>
```

Leen solo los análisis retenidos en `RIGE_ALMACEN`, sin releer entradas ni guardar, y requieren el esquema creado con `bun run esquema`. `rige comparar` sin `--desde` ni `--hasta` compara los dos últimos análisis del proyecto. En la interfaz web, **Historial y Comparar** reúne la tabla **Análisis guardados** y **Comparar dos análisis**; en Inicio, **Proyectos recientes** lista los proyectos con su última foto. Detalle en [REFERENCIA.md](REFERENCIA.md) §1.7.

Reglas (ADR-111, T5-13):

```bash
bun run rige -- reglas --proyecto <ruta> --agente <nombre> [--lanzado-por <agente>] [--tiempos]
bun herramientas/demostracion.ts v2-decision -- reglas --agente build
```

En la interfaz web, **Reglas y Matriz** (`/analisis/<id>/reglas?agente=<nombre>`) muestra la matriz general por sujeto y la cadena completa. `external_directory` es parcial, sin decisión general. Detalle en [REFERENCIA.md](REFERENCIA.md) §1.8.

## 7. Usuario de demostración

RIGE **no tiene usuario de demostración ni acceso con credenciales**. Es local, de solo lectura sobre las entradas y escucha solo en **127.0.0.1**. La API no autentica: cualquier usuario del mismo equipo que llegue al puerto local puede consultar los datos, incluidos los valores literales guardados. RIGE supone un equipo de un solo usuario; no hay rol ni contraseña que configurar.

## 8. Verificación

**Prueba de humo** (desde `src/`, idéntica en Bash y PowerShell):

```bash
bun herramientas/demostracion.ts v1-precedencia -- valores --agente build --clave temperature
```

Salida esperada: código **0**, stderr vacío y un objeto esquema 2, versión RIGE 2.0.0. Comparar `valores[0].rastro.valor` = **0.3**; `determinante.referencia` termina en **`/proyecto/opencode.jsonc`**, posición **línea 6, columna 7**, vía `proyecto`; `desplazadas` contiene **0.1 y 0.2, en ese orden**, de `opencode.json:5:7` y `proyecto/opencode.json:5:7`. Hay tres entradas observadas. La prueba automatizada normaliza `\` a `/` y sustituye la raíz temporal por `<RAIZ>` al comparar las referencias. **No se promete igualdad literal del JSON entre máquinas o copias temporales distintas**: rutas y resúmenes pueden variar. Repetir sobre una misma copia conservada sí permite comprobar determinismo byte a byte.

**Matriz por requisito.** `demo E -- COMANDO` abrevia **`bun herramientas/demostracion.ts E -- COMANDO`**; `demo --desde "<RAIZ>" -- COMANDO` usa la copia conservada de §5. Cada comando de respaldo se ejecuta desde `src/` como `bun test <archivo>`. Al contrastar paridad o guardar resultados completos, agregar `--json` a las consultas. Las filas RNF son controles técnicos, no inferencias a partir de una pantalla.

| Requisito | Preparación | Comando o pantalla | Resultado observable | Prueba automatizada |
|---|---|---|---|---|
| Capacidad adicional · ADR-111 (sin Must nuevo) | Copia aislada `v2-decision` | `demo v2-decision -- reglas --agente build`; en Reglas y Matriz, abrir cadena y matriz | Cadena completa, prevalencia general por sujeto, limitaciones y JSON idéntico en CLI y web; foto guardada inmutable | `pruebas/regresion/reglas-cadena-matriz.test.ts`; `reglas-cli.test.ts`; `reglas-web.test.ts` |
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
| RNF-02 | Capturas por plataforma, derivaciones y límites declarados separados | `bun test pruebas/aceptacion/RNF-02.test.ts pruebas/aceptacion/T5-06c.test.ts` | Coincidencia de valores y decisiones utilizables con OpenCode 1.18.25; 37 referencias nativas en ok (incluidos los escenarios v6-*); recuento explícito de evidencia, comparaciones de otra plataforma no ejecutadas y límite core.worktree de ADR-101 W-B según la comparación en esa plataforma | `pruebas/aceptacion/RNF-02.test.ts`; `pruebas/aceptacion/T5-06c.test.ts` |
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

En RF-03, contrastar la respuesta de la API (o el archivo de **Descargar JSON**) con la consulta CLI equivalente en `--json`: el resumen (`GET /api/v1/resoluciones/<id>`) trae los **agentes** de la foto; los valores de un agente, el mismo objeto que `valores`. En RF-03 y RF-17, el filtro de **Agentes** solo oculta filas y conserva la respuesta completa de valores: para compararla con la CLI, usar `valores --agente build`, sin `--clave`. **Entradas** y **Hallazgos** responden con el estado actual del disco.

**Recorrido de verificación en la interfaz.**

1. Recorrer **Inicio → Resumen → Agentes → Permisos / Hallazgos** en ambos temas. Comprobar la barra lateral con la foto guardada y la lectura en vivo, el aviso «Lectura en vivo» en Hallazgos y Entradas y **Descargar JSON** en cada vista.
2. Repetir **Analizar de nuevo** sin cambios en disco: debe informar «Sin cambios en disco (foto vigente reutilizada)» sin guardar un análisis duplicado.
3. En **Permisos**, consultar `read .env`: comprobar decisión, **Regla determinante** y protección nativa, y contrastar la explicación con la CLI. Probar la forma **Herramienta**, **Como subagente de (opcional)** y un comando compuesto sin decisión.
4. Revisar **Reglas y Matriz** (celda que abre el simulador, **Solo declaradas**), **Historial y Comparar** (marcas del análisis en vista y del más reciente, comparaciones consecutivas) y **Entradas** con el mapa de vías.
5. Capacidades adicionales, sobre una misma copia conservada: analizar, cambiar `temperature` y analizar de nuevo; abrir **Historial y Comparar** o ejecutar `bun run rige -- comparar --desde <id1> --hasta <id2>`. Contrastar ambos valores y procedencias, volver a Inicio y comprobar **Proyectos recientes** frente a `bun run rige -- recientes`. No se atribuyen a estas capacidades resultados de productividad de ADR-098.
6. En un proyecto con un valor literal que parezca credencial, comprobar el aviso «Posible credencial escrita en forma literal» junto al valor completo.
7. Probar una carpeta inexistente: Inicio debe mostrar el error `proyecto-inexistente` sin guardar.

**Recorrido de verificación en la CLI.** Sobre una copia temporal, consultar la misma clave con `--texto` y con `--json` y comparar los datos; pedir `--todo` para ver los valores de fábrica. En una consola, comprobar el color y repetir con `NO_COLOR` definida, incluso vacía, o con `TERM=dumb`; verificar `FORCE_COLOR=1` por tubería. Redirigir stdout y comprobar que el formato automático vuelve a JSON y que `--texto` por tubería carece de ANSI. Probar `rige estado` antes y después de crear el esquema, `hallazgos --estricto` (código 3 ante hallazgos y 0 sin ellos) y la ayuda y la versión con configuración inválida: ambas deben funcionar.

**Revisión visual.** Para la revisión visual en navegador, capturar los temas claro y oscuro a 360 y 390 px y comprobar contraste AA, foco de teclado y ausencia de desbordamiento en Inicio, Resumen, Agentes, Permisos, Reglas y Matriz, Historial y Comparar, Hallazgos y Entradas. `bun run test:e2e` automatiza ocho flujos en Chrome, con la vista móvil a 390 px, y `pruebas/arquitectura/contraste-wcag.test.ts` verifica los contrastes AA de los tokens; las pruebas automatizadas no sustituyen la revisión visual.

La regresión T5-23, la paridad con `v1.0.0`, la condición `R:\src`/TEMP 8.3 y el enlace Windows se comprueban con los procedimientos de [pruebas/README.md](pruebas/README.md) §6.

## 9. Pruebas automatizadas

```bash
bun run verificar
bun test
bun run cobertura
bun run paridad
```

Resultado esperado: los cuatro terminan con código 0. `bun run verificar` compila la SPA, ejecuta `tsc --noEmit` por proyecto y arma el bundle de arranque; `bun test` ejecuta la suite, sin fallidas (las omitidas y pendientes varían con la plataforma y con la presencia de `.git`); `bun run cobertura` informa `errores: []` y la trazabilidad de requisitos, escenarios, CA y oráculos, no un porcentaje de líneas; `bun run paridad` informa 716 de 716 consultas idénticas a `v1.0.0`. Los resultados registrados de `2.0.0` y el histórico de `v1.0.0` están en README §7.

Niveles y scripts (`test:unidad`, `test:integracion`, `test:aceptacion`, `test:arquitectura`, `test:herramientas`, `test:e2e`), referencias nativas, prueba lenta y arneses de red y latencia, en [pruebas/README.md](pruebas/README.md). `bun run test:e2e` requiere Google Chrome y, en Windows, Node.js en el `PATH` (§2). La receta del contenedor de medición de RNF-07 y RNF-05 está en [herramientas/contenedor-medicion/LEEME.md](herramientas/contenedor-medicion/LEEME.md).

Consultar la [corrida de CI sobre la etiqueta publicada `v2.0.0`](https://github.com/Joassanchez/RIGE-TIF-Sanchez-IngSistemas-UCP/actions?query=branch%3Av2.0.0), con su número y fecha, y comprobar que ambos sistemas terminen en verde. El canal usa Bun 1.3.14, instalación desde el lock, verificar, pruebas, prueba lenta y control de cobertura en Ubuntu y Windows, y `test:e2e` solo en Ubuntu.

## 10. Problemas frecuentes

- **Puerto ocupado:** detener el servidor anterior con Ctrl+C o cambiar `RIGE_PUERTO` en la consola o en `rige.env`; en la utilidad, usar `--puerto 4848` antes de `--`. Abrir la nueva dirección.
- **`almacen-sin-esquema`:** comprobar el directorio de `RIGE_ALMACEN` y ejecutar `bun run esquema` con la misma configuración. Para un formato incompatible, conservar la base anterior como respaldo y seleccionar un directorio nuevo. No se migra ni se reescribe en silencio.
- **`version-no-soportada`:** el primer OpenCode de PATH no es 1.18.25. Instalar la versión admitida para el uso real o usar el paquete ficticio de la demostración. No suprimir el error ni presentar resultados de otra versión como válidos.
- **`version-no-determinada` en Windows con pnpm o bun:** un lanzador puede impedir ubicar el package.json de opencode-ai sin ejecutar procesos. La consulta continúa con advertencia. Para referencias nativas, usar la instalación npm 1.18.25 de [pruebas/README.md](pruebas/README.md) §6; para la matriz, la utilidad aislada. No inferir la versión desde el nombre del ejecutable.
- **Resultados afectados por configuración global propia:** no consultar directamente los escenarios del repositorio. Usar `demostracion.ts`, que copia a temporales, carga el hogar y las variables de la referencia y excluye `OPENCODE_*` y `GIT_*` ajenas. En una copia conservada, reutilizar `--desde` para comparar determinismo.
- **Git ausente de PATH:** RIGE no lo ejecuta, pero declara `git-no-encontrado` y cambia la base del árbol. Instalar Git y abrir una terminal nueva antes de repetir el recorrido.
- **`interfaz-sin-compilar` al servir:** falta `paquetes/rige/web/activos-ui.ts`, por ejemplo tras `bun install --ignore-scripts`. Ejecutar `bun run build:ui` y volver a servir. La CLI no se ve afectada.
- **`test:e2e` falla al lanzar el navegador:** instalar Google Chrome; en Windows, además, Node.js en el `PATH`. No afecta a `bun test` ni al uso de RIGE.
- **`servicio-no-disponible` (503) en los avisos de cambio:** se alcanzó el máximo de 8 conexiones SSE; cerrar pestañas abiertas de la interfaz.

Los comportamientos del producto ante valores literales sensibles, archivos vacíos o con BOM, `configuracion-invalida` y formas v2 no incorporadas están en [REFERENCIA.md](REFERENCIA.md) §2.5 y §4.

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
