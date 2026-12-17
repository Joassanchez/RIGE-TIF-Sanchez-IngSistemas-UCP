# Referencia de RIGE · 2.0.0

Referencia para el usuario avanzado: presentación y códigos de la CLI, API local, política HTTP, credenciales literales y límites declarados del análisis. La instalación y la verificación están en [README.md](README.md) y el despliegue paso a paso, en [MANUAL.md](MANUAL.md). Todos los comandos se ejecutan desde `src/`.

## 1. Interfaz de línea de comandos

### 1.1 Subcomandos de consulta

La sintaxis de `valores`, `permiso`, `reglas`, `agentes`, `entradas` y `hallazgos` está en README §6. Los marcadores entre `<…>` se reemplazan por valores propios; los corchetes indican opciones. Con `bun link` (README §4), `rige <subcomando>` equivale a `bun run rige -- <subcomando>` desde cualquier carpeta; el comando enlazado lee el `rige.env` de la instalación, no el de la carpeta actual.

- Estas seis consultas resuelven en memoria y no crean ni modifican el almacén. Sin `--proyecto` usan la carpeta actual, indicada en el encabezado textual; un argumento vacío es inválido.
- `valores` sin `--clave` consulta todas las claves; admite segmentos con puntos o puntero JSON (`/options/a.b`). Una clave ausente devuelve `valores: []`, `motivo: "clave-inexistente"` y código 0. `valores --explicar` es inválido.
- `permiso` admite `--sujeto` en lugar de `--herramienta`, y `--lanzado-por <agente>` para el contexto de subagente. Un comando compuesto devuelve `decision: null` con su motivo y código 0.
- `--explicar` presenta las mismas plantillas que la web para permisos y hallazgos.
- `agentes` incluye los ocultos, ordena nativos primero y luego por nombre; informa los eliminados por `disable` y la condición de listado incompleto por Markdown.
- `entradas` identifica vías, orden, legibilidad y consecuencias de errores, aun cuando una entrada impida resolver.
- `hallazgos` incluye el resumen del ecosistema y seis tipos de hallazgo, con localización sobre el texto original (línea y columna desde 1, columna UTF-16). Admite `--estricto`: si detecta al menos un hallazgo sale con código 3; sin la opción o sin hallazgos, con 0.

La respuesta no contiene fecha, id ni historia y es idéntica ante entradas idénticas. Una versión distinta de OpenCode 1.18.25 produce `version-no-soportada`, salida vacía y código 1 (HTTP 422 en la web). Una versión indeterminada conserva el resultado y emite la advertencia estructurada `version-no-determinada`. `--silent` evita la línea de comando que agrega Bun a stderr:

```bash
bun --silent run rige -- valores --proyecto pruebas/escenarios/v1-precedencia/proyecto --agente build --clave temperature
```

Para acreditar resultados no se analizan directamente los escenarios del repositorio, sino una copia aislada (MANUAL §5).

### 1.2 Formato de salida

- La CLI elige **texto breve con tablas** si stdout es una consola interactiva; en una **tubería** o redirección devuelve el **JSON completo**. `--json` y `--texto` fuerzan el formato y son excluyentes. Para comparar objetos con la web, pedir siempre `--json`.
- `--todo` amplía `valores` (valores implícitos o de fábrica y todas las desplazadas con su procedencia) y `reglas` (cadena completa); no afecta el JSON ni los casos de uso. Una `--clave` explícita siempre muestra el resultado pedido.
- `permiso` muestra decisión, determinante y última coincidente desplazada, numeradas desde 1 como la explicación. `permiso --explicar` agrega la explicación y las reglas coincidentes.
- En `permiso` y `reglas`, los avisos generales (aprobaciones permanentes, sesión no interactiva e índices de directorios externos) se muestran solo con `--explicar`; por tubería, `rige reglas --agente build --explicar --texto`. Las advertencias propias, las rutas no resueltas y los análisis incompletos siguen visibles.
- La matriz de `reglas` agrupa, una sola vez, «external_directory: parcial en todos los agentes; no hay decisión sin un objetivo concreto» y conserva solo las diferencias por agente. Un límite o eje es común solo si aparece en todas las filas de la matriz.
- `comparar --agente` filtra solo la presentación textual y muestra el resumen de lo filtrado, como la web; el JSON conserva todos los agentes.
- El texto de `reglas --todo` usa el mismo índice que su JSON, desde 1:

  ```text
  Cadena completa:
  #1 * * → permitida · OpenCode · general
  ```

- `entradas --todo --texto` agrega los lugares revisados de cada vía; sus estados se leen como presente, ausente, no observada o no soportada.
- Los modos de agente se presentan como Principal, Subagente y Principal y subagente; «oculto» es una marca atenuada en la fila.

### 1.3 Tablas, color y ejemplos

Las tablas separan columnas con espacios y subrayan con guiones sus encabezados atenuados. Usan el ancho de la consola (100 si no se conoce, mínimo 40). Solo la última columna variable se trunca con elipsis; en `valores` y `comparar` ceden las columnas de valor o de antes y después, sin recortar nunca la procedencia; nombres y decisiones se conservan completos. Las tablas anchas en consola se reparten en bloques horizontales cuando superan el ancho disponible. Los párrafos se ajustan solo en espacios y conservan los códigos ANSI entre líneas: una ruta o palabra larga va entera. Las ubicaciones se acortan a archivo y posición. El pie «Respuesta completa: --json» aparece cuando el texto omite datos.

El color usa una paleta semántica ANSI de 16 colores por roles: verde para permitida, ámbar para pregunta o advertencia, rojo para denegada o error, cian para procedencia declarada, gris para procedencia nativa y estructura, negrita para lo que rige y las pistas. Se decide por canal (`stdout.isTTY` para la salida, `stderr.isTTY` para los errores). `NO_COLOR` definida, aunque vacía (`NO_COLOR=`), o `TERM=dumb` eliminan el color; `FORCE_COLOR` no vacía y distinta de `0` lo habilita también por tubería. Sin `FORCE_COLOR`, el texto por tubería nunca lleva ANSI.

La procedencia declarada usa `archivo:línea:columna (vía)`, con rutas relativas al proyecto o abreviadas con `~` bajo el hogar para distinguir archivos homónimos; la nativa se resume como «OpenCode · general», «OpenCode · agente», «OpenCode · final» u «OpenCode · denegación de subagente». Toda referencia a reglas parte de 1, igual que la explicación.

Ejemplo de `valores --agente build --clave temperature --texto` sobre `v1-precedencia`, desde otra carpeta y con proyecto explícito:

```text
Agente: build
Proyecto: proyecto
CLAVE        VALOR  ANTES  LO DETERMINA
-----------  -----  -----  -----------------------------
temperature  0.3    0.2    opencode.jsonc:6:7 (proyecto)
Respuesta completa: --json
```

ANTES contiene el valor breve de la última desplazada y LO DETERMINA, solo la determinante. En el mismo escenario, `permiso --agente build --sujeto read --objetivo .env --texto` muestra:

```text
? PREGUNTA ANTES
Agente: build
Proyecto: proyecto
Consulta: read · .env
Decide: #10 read *.env → pregunta · OpenCode · general
Desplaza: #9 read * → permitida · OpenCode · general
Respuesta completa: --json
```

Las fechas de recientes y comparación usan hora local legible, por ejemplo `03/01/2020 18:05`; `estado` no incluye instante. Una comparación encabeza «Cambios entre 02/01/2020 11:14 y 03/01/2020 18:05», con los ids entre paréntesis atenuados, resume las cifras en una línea, agrupa «Sin cambios en: compaction, explore, …» y muestra los cambios por agente en CLAVE / ANTES / DESPUÉS / LO DETERMINA, con el proyecto que trae la respuesta.

### 1.4 Ayuda, versión y estado

- `rige --help`, `rige -h`, `rige help [subcomando]` y `rige <subcomando> --help` muestran uso, opciones (obligatorias primero, marcadas `(obligatoria)`, seguidas de las generales) y ejemplos sin abrir configuración ni almacén; funcionan aun con configuración inválida. La ayuda siempre es texto. Sin subcomando, la ayuda va a stderr y termina con código 2; en JSON se conserva el error único.
- `rige --help` agrupa los subcomandos en **Consultar**, **Historial** y **Almacén y servidor**, encabezados por «Qué configuración rige en OpenCode 1.18.25 y de dónde viene.» y «Empezá por: rige agentes», y lista los códigos de salida 0, 1, 2, 3 y 70 y las variables de entorno (`RIGE_ALMACEN`, `RIGE_PUERTO`, `FORCE_COLOR`, `NO_COLOR`, `TERM=dumb`). La CLI y la web llaman **«análisis»** a las consultas guardadas.
- `rige --version` (`-v`, `-V`) informa ambas versiones sin aceptar valores extra; es texto incluso por tubería, salvo con `--json`, que devuelve un objeto esquema 2.
- `rige estado` consulta ruta, existencia y versión del almacén sin crear directorio ni base ni modificar datos o esquema (puede haber auxiliares SQLite `-wal`/`-shm`). Su JSON, esquema 2, se publica en `esquemas/salida/estado.json` y omite la procedencia de la configuración. `estado --texto` muestra siempre la ruta en uso. Si la base no existe, incluye `Existe: no`, `Versión de esquema: sin esquema` y la sugerencia «Probá: rige esquema», con código 0; si existe sin esquema, `Existe: sí`. En ambos casos el JSON informa `versionEsquema: null`. Con esquema válido informa versión 2 y omite la sugerencia.
- En consola (`--texto`), los argumentos inválidos indican la opción fallida (`Opción desconocida: --<opcion>.`, `Falta el valor de --<opcion>.`) y sugieren el candidato cercano (`¿Quisiste decir valores?`), con desempate por distancia de edición; en JSON el error no cambia. Un agente inexistente indica «No existe el agente "<nombre>". Probá: rige agentes»; una clave inexistente, «<agente> no tiene la clave "<clave>". Probá: rige valores --agente <agente>» (código 0); el almacén sin esquema emite una sola pista: «Probá: rige esquema».

### 1.5 Tiempos por etapa (`--tiempos`)

Con `--tiempos`, stdout conserva sus bytes y stderr agrega como última línea el JSON de `esquemas/salida/tiempos.json`: `arranqueMs` (ensamblado), `lecturaMs` (contexto, descubrimiento y lectura), `resolucionMs` (combinación y consulta), `salidaMs` (serialización y escritura) y `totalMs` (desde `ejecutarCli` hasta antes de emitir tiempos, incluidas advertencias), en milisegundos de reloj monotónico. No incluye cargar Bun ni módulos. `esquema` y `servir` rechazan la opción con código 2.

### 1.6 Códigos de salida y errores

| Código CLI | Situación | stdout | stderr |
|---|---|---|---|
| 0 | Respuesta válida, con o sin hallazgos o decisión | JSON | Advertencias si corresponden; tiempos si se solicitan |
| 1 | Error de uso o configuración | Vacío | JSON de error |
| 2 | Argumentos inválidos | Vacío | JSON `argumentos-invalidos` |
| 3 | Hallazgos detectados con `--estricto` | JSON | Advertencias si corresponden; tiempos si se solicitan |
| 70 | Falla interna | Vacío | JSON `interno`; stack solo con `--depurar` |

Todos los errores declaran `esquema: 2`. En texto, los errores dicen «Error: …» por stderr y conservan sus códigos; las advertencias de una respuesta exitosa aparecen al final por stderr; `--depurar` agrega el stack solo en una falla interna. Al servir, sin esquema se informa `almacen-sin-esquema` y se pide `bun run esquema`; con el puerto ocupado, `puerto-ocupado`; sin la interfaz compilada, `interfaz-sin-compilar`, que pide `bun run build:ui` (los tres con código 1). La versión de RIGE es `2.0.0`.

### 1.7 Capacidad adicional: comparar y recientes (ADR-112)

Fuera de los 18 Must y de la medición ADR-098 (T5-14, ampliada en T6-19).

```bash
bun run rige -- comparar --desde <id-anterior> --hasta <id-abierto> [--agente <nombre>]
bun run rige -- comparar [--proyecto <carpeta>] [--agente <nombre>]
bun run rige -- recientes
bun run rige -- recientes --proyecto <carpeta>
```

- Leen solo los análisis retenidos en el almacén de `RIGE_ALMACEN`, sin releer entradas ni guardar; requieren el esquema creado con `bun run esquema` y no crean un almacén ausente.
- `rige recientes --proyecto <carpeta>` lista todos los análisis guardados de ese proyecto en orden cronológico inverso (id, fecha, resumen de entradas), con su esquema validado.
- `rige comparar` sin `--desde` ni `--hasta` compara los dos últimos análisis del proyecto de la carpeta actual o de `--proyecto <carpeta>` (excluyente con `--desde`/`--hasta`); con menos de dos análisis devuelve un error de uso.
- La comparación muestra antes → después, ambas procedencias, agentes agregados o quitados y cantidades de claves cambiadas, nuevas, quitadas y sin cambio. `desde` es antes y `hasta` después, sin reordenar; un mismo id produce cero diferencias.
- Las rutas de claves son arreglos de segmentos: no se confunden puntos o barras dentro de un nombre. Un cambio puede ser de valor, de procedencia o de ambos. Las rutas no resueltas y las presencias inciertas quedan fuera de los conteos confirmados y se informa **comparación parcial**. Las sustituciones se comparan solo por su representación protegida, sin afirmar igualdad de contenido. No se comparan cadenas ni decisiones de permisos.
- Errores: proyecto distinto o id inexistente, código CLI 1 (web 422 o 404); argumentos inválidos, CLI 2 (web 400); falla interna, CLI 70, stack solo con `--depurar`. No admiten `--tiempos` ni `--explicar`.
- Contratos esquema 2: `comparacion.json` y `proyectos-recientes.json`. `GET /api/v1/comparar?desde=<id1>&hasta=<id2>` devuelve el mismo JSON íntegro que la CLI.

### 1.8 Capacidad adicional: reglas (ADR-111)

Fuera de los 18 Must (T5-13). Publica la cadena completa y la matriz de agentes activos y ocultos en `esquemas/salida/reglas.json` (esquema de salida 2 propio).

- La cadena muestra todas las reglas en orden, con índices desde 1, efecto, procedencia y localización.
- La matriz da el efecto general de cada sujeto de permiso. Considera solo patrones literales `*` y conserva la coincidencia de sujetos (comodines) del evaluador. Las reglas por patrón pueden cambiar el efecto de una acción concreta: para ella, usar `permiso`.
- `external_directory` es parcial, sin decisión general: muestra **parcial** con una sola leyenda debajo de la matriz.
- Una cadena incompleta conserva su error y celdas sin efecto; los agentes Markdown no observados y los motivos del listado incompleto se declaran aparte.
- La CLI resuelve una vez en memoria sin abrir el almacén; la web trabaja sobre la foto guardada aunque cambien archivos, entorno o worktree. `--explicar` amplía el texto y se ignora en JSON; `--tiempos` mide por stderr sin cambiar el JSON.

## 2. Interfaz web y API local

`rige servir` (`bun run servir`) publica en `127.0.0.1` una API JSON `/api/v1/*` descrita en OpenAPI 3.1 y una SPA en React 19.3.1, compilada en activos embebidos (`paquetes/rige/web/activos-ui.ts`) y servida sin recursos externos (ADR-117, ADR-118, D-29). La SPA avisa en vivo, por SSE, cuando cambian los archivos observados.

### 2.1 Vistas de la SPA

Inicio (`/`) muestra «Inspeccioná qué configuración rige en tu proyecto», el campo **Carpeta del proyecto**, el botón **Analizar proyecto** y **Proyectos recientes** (proyectos con su última foto, fecha y cantidad de análisis, máximo veinte; **Abrir** muestra esa foto y **Analizar de nuevo** lee las entradas actuales y guarda otra foto por `POST /api/v1/resoluciones`). Analizar guarda el proyecto entero y abre el **Resumen**, incluso sin agentes activos. Una carpeta inexistente muestra `proyecto-inexistente` sin guardar.

La barra lateral agrupa la foto guardada (**Resumen**, **Agentes**, **Permisos**, **Reglas y Matriz**, **Historial y Comparar**) y la lectura en vivo del disco (**Hallazgos**, **Entradas**); **Ctrl+K** abre la paleta rápida y el pie dice «Local · solo lectura · sin red». El tema claro u oscuro se elige con el selector y parte de la preferencia del sistema.

- **Resumen** (`/analisis/<id>`): cifras de la foto, agentes con modo, origen y visibilidad, capas observadas por precedencia (las inferiores prevalecen) y hallazgos en vivo. **Analizar de nuevo** reutiliza la foto vigente si las entradas no cambiaron («Sin cambios en disco (foto vigente reutilizada)») o guarda una nueva.
- **Agentes** (`/analisis/<id>/agentes/<nombre>`): tabla **Clave**, **Valor vigente**, **Lo determina** y **Desplazadas**, con filtro por clave o valor (`/` lo enfoca) y por grupo. El filtro solo oculta filas: la respuesta de valores sigue completa. Pulsar una fila abre el panel de procedencia con la cadena de base a determinante; **Esc** lo cierra.
- **Permisos** (`/analisis/<id>/permisos`): simulador con agente, forma de consulta (**Sujeto** o **Herramienta**), **Acción u objetivo**, **Como subagente de (opcional)** y **Pruebas rápidas**. El resultado muestra la decisión, la **Regla determinante** con patrón, efecto y origen, la protección nativa anulada cuando corresponde, declaraciones y advertencias, y ofrece copiar el comando CLI o el diagnóstico en Markdown.
- **Reglas y Matriz** (`/analisis/<id>/reglas?agente=<nombre>`): matriz general por sujeto y cadena completa (§1.8), con filtro por sujeto, patrón u origen y la opción **Solo declaradas**; cada celda abre el simulador de **Permisos** precargado.
- **Historial y Comparar** (`/analisis/<id>/historial`): la tabla **Análisis guardados** (hasta veinte por proyecto) marca el más reciente y el que está en vista; **Comparar dos análisis** elige **Desde (antes)** y **Hasta (después)**, con filtro por agente que afecta solo la presentación, y muestra por agente y clave ambos valores y procedencias. La comparación se descarga como JSON.
- **Hallazgos** (`/analisis/<id>/hallazgos`) y **Entradas** (`/analisis/<id>/entradas`): leen el disco en vivo, con el aviso «Lectura en vivo»; Entradas incluye el **Mapa de vías por precedencia** con las ocho vías soportadas y las tres no observadas (`remota-wellknown`, `remota-organizacion`, `preferencias-macos`).
- Cada vista ofrece **Descargar JSON** con la respuesta de la API.

Las ubicaciones locales con posición estructurada son enlaces a **VS Code** (`vscode://file/`): muestran el nombre corto y línea y columna, y la ruta completa en la ayuda, sin contenido ni fragmentos del archivo. Variables, referencias remotas y rutas relativas permanecen como texto. Los activos de la SPA están en `/activos/`. Las rutas de `1.0.0` (`/resolver`, `/resoluciones/...`, `/estilos.css`) ya no existen.

### 2.2 Rutas de la API

Tabla única `rutasApi` en `paquetes/rige/web/api.ts`, publicada en OpenAPI 3.1 por `paquetes/rige/web/openapi.ts`:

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

La respuesta de `GET /api/v1/resoluciones/<id>/agentes/build` (o el archivo de **Descargar JSON** en Agentes) es el mismo objeto que `rige valores --agente build --json` sobre la misma copia, y la de `…/agentes/build?clave=temperature`, el de la consulta con `--clave temperature`.

### 2.3 Política HTTP (RNF-09)

- Solo escucha en `127.0.0.1`. Toda solicitud exige `Host` igual a `127.0.0.1:<puerto>` o `localhost:<puerto>` y, si trae `Sec-Fetch-Site`, que valga `same-origin` o `none`; si no, responde 403.
- `POST /api/v1/resoluciones` es la única escritura y solo escribe en el almacén propio: exige `Origin` local si está presente, `Content-Type: application/json` y un cuerpo de hasta 64 KiB (también con `Transfer-Encoding: chunked`). Cualquier otro método responde 405 con la cabecera `Allow`. No hay CORS.
- Todas las respuestas llevan CSP `default-src 'self'` con `frame-ancestors 'none'`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, `Cross-Origin-Resource-Policy: same-origin` y `Cross-Origin-Opener-Policy: same-origin`.
- Caché HTTP: `no-store` en las respuestas que llevan valores declarados (valores de un agente, permiso, reglas y comparar, con `ETag`) y, por defecto, en el resto de la API y en SSE; `no-cache` con `ETag` (revalidación, 304) en el resumen y los agentes de una foto; `public, max-age=300` solo en `esquemas`, `openapi.json` y los activos de la SPA.

### 2.4 Estados y códigos de error de la API

Todo error es JSON `{"esquema":2,"error":{"codigo","mensaje",…}}` (esquema `esquemas/http/error-http.json`), con `pista` cuando el catálogo la define. La fuente es `CATALOGO_ERRORES` (`paquetes/rige/aplicacion/errores.ts`) y las respuestas declaradas en OpenAPI.

| HTTP | Códigos |
|---|---|
| 400 | `solicitud-invalida` (parámetros, JSON o `Content-Type`) |
| 403 | `origen-rechazado` (`Host`, `Sec-Fetch-Site` u `Origin` ajenos) |
| 404 | `proyecto-inexistente`, `resolucion-inexistente`, `agente-inexistente`, `agente-sin-declaraciones`, `ruta-inexistente` |
| 405 | `metodo-no-permitido`, con `Allow` |
| 422 | `configuracion-invalida`, `via-no-soportada`, `version-no-soportada`, `contenido-no-soportado`, `entrada-ilegible`, `cadena-incompleta`, `clave-no-resuelta`, `analisis-insuficientes`, `resoluciones-de-otro-proyecto`; también todo código de uso fuera del catálogo |
| 500 | `interno` (incluye `puerto-ocupado` y `entorno-incompleto`, que la API no expone) |
| 503 | `almacen-sin-esquema` (pista «Probá: rige esquema»), `servicio-no-disponible` (observación o credenciales no habilitadas, o más de 8 conexiones SSE), `interfaz-sin-compilar` (lo emite solo la CLI, antes de servir) |

### 2.5 Credenciales literales (D-21)

Un valor escrito en forma literal en una declaración, aunque sea una credencial, **se informa y se guarda como cualquier valor declarado**: sale por la CLI, por la API, por **Descargar JSON** y en el almacén. RIGE no reemplaza a un gestor de secretos.

La SPA muestra el valor completo con el aviso «Posible credencial escrita en forma literal» en Agentes, en Historial y Comparar y en el panel de procedencia; Hallazgos lista las posibles credenciales con una vista previa redactada y el mismo aviso. La detección es heurística (`paquetes/contratos/credenciales.ts`): patrones fijos (claves de API de Anthropic, OpenAI y Google, tokens de GitHub, Slack, JWT y Bearer, claves de acceso AWS y claves privadas PEM) y nombres de clave como `apiKey`, `token`, `secret`, `password` o `authorization` con un valor literal no vacío. Un literal no reconocido sigue visible, sin aviso. Lo sustituido (`{env:}`, `{file:}`) nunca se muestra (RNF-04). Los escenarios del repositorio solo contienen datos de prueba.

### 2.6 Límites de la web y la API

- La API no autentica: cualquier usuario del mismo equipo que llegue al puerto local puede consultarla, incluidos los valores literales guardados. RIGE supone un equipo de un solo usuario.
- Un servidor por almacén: la caché de cinco Resoluciones (`paquetes/rige/aplicacion/cache-resoluciones.ts`) se invalida solo en el propio proceso.
- `POST /api/v1/resoluciones` responde 201 con `Location` aun cuando reutiliza la foto vigente porque las entradas no cambiaron (ADR-115); la SPA lo informa como «Sin cambios en disco (foto vigente reutilizada)».
- Hallazgos, Entradas y las credenciales dentro de un análisis muestran el estado actual del disco, no la foto guardada, con el aviso «Lectura en vivo».
- En Windows, `bun run test:e2e` ejecuta los flujos de navegador con Node.js mediante la serialización de la función, porque `playwright-core` no lanza Chrome bajo Bun 1.3.14.

## 3. Límites declarados del análisis

**Vías observadas.** Se observa el directorio administrado (`ProgramData/opencode` en Windows, `/etc/opencode` en Linux y `/Library/Application Support/opencode` en macOS). Las vías `remota-wellknown`, `remota-organizacion` y `preferencias-macos` se declaran no observadas. En Windows, las instalaciones por pnpm o bun pueden dar `version-no-determinada` con motivo `paquete-no-encontrado`; los directorios inaccesibles del `PATH` se omiten con la advertencia `path-inaccesible` (ADR-106).

**Worktree.** RIGE no ejecuta OpenCode ni Git: descubre el worktree leyendo `.git`; sin repositorio válido usa `/`. `GIT_DIR`, `GIT_WORK_TREE`, `GIT_CEILING_DIRECTORIES` y `GIT_COMMON_DIR` definidas producen `via-no-soportada`. La detección ante `core.worktree` y `core.bare` es aproximada (ADR-101 W-B) y emite `deteccion-git-aproximada`. Con `core.worktree`, la decisión de RIGE puede diferir de la de OpenCode y el caso está caracterizado. T5-06c separa la declaración y la decisión en [sus pruebas](pruebas/aceptacion/T5-06c.test.ts), con referencias por plataforma para [core.worktree](pruebas/escenarios/v5-worktree-core.worktree/REFERENCIA.json), [core.bare](pruebas/escenarios/v5-worktree-core.bare/REFERENCIA.json) y el [control ordinario](pruebas/escenarios/v5-worktree-control-ordinario/REFERENCIA.json). Una captura ausente queda como `test.todo`.

Las capturas `win32-x64` y `linux-x64` de T5-06c muestran que, con `core.worktree = ../proyecto`, `read`, `*` → `deny` y `sub/a.txt` → `allow`, OpenCode evalúa `sub/a.txt` y permite. En Windows, RIGE evalúa `proyecto/sub/a.txt` y deniega. La prueba compara con RIGE en la plataforma ejecutada: si coincide, acredita coincidencia; si difiere, caracteriza el límite declarado de ADR-101 W-B y exige `deteccion-git-aproximada`. El recuento RNF-02 separa ese límite de las coincidencias nativas. Las capturas Linux se obtuvieron en Ubuntu 26.04 sobre `8620aff` y se incorporaron sin modificarlas ni reemplazar las de Windows (T5-06c-c1). Las comparaciones que corresponden a otra plataforma no se ejecutan en la plataforma actual y se registran como tales.

**Variables de OpenCode.** `OPENCODE_CONFIG_CONTENT` se analiza como JSONC y `OPENCODE_PERMISSION` como JSON estricto; su texto crudo no se emite ni se guarda. El resumen del conjunto incorpora su huella cuando constituyen entradas (ADR-104). `OPENCODE_CONFIG_DIR` agrega un directorio y exige una ruta absoluta canónica. El TOML legado `config`, las variables `OPENCODE_DISABLE_PROJECT_CONFIG`, `OPENCODE_TEST_HOME` y `OPENCODE_TEST_MANAGED_CONFIG_DIR`, y un `name:` en frontmatter Markdown producen `via-no-soportada`.

**Markdown y referencias.** No se valida el frontmatter de Markdown ni se analiza su contenido como declaraciones de agentes o comandos; conforme a ADR-105, los agentes definidos en Markdown se identifican con la limitación de contenido no observado (`cadena-incompleta`). Las referencias por nombre se limitan a `default_agent` y `command.<nombre>.agent`; un agente existente pero oculto o subagente como `default_agent` queda fuera del detector. Si hay Markdown, referencias excluidas o sustituidas, no se evalúan elementos sin uso y se declara `elementos-sin-uso-no-evaluados`. Si una entrada impide cargar la configuración, los hallazgos se declaran parciales. Los hallazgos se calculan en vivo y no se guardan.

**Inclusión de patrones (`abarca`).** Es conservadora: no detecta que `a?*` está incluido en `*?`. Solo compara reglas posteriores del mismo bloque y sujeto literal; las rutas absolutas sin efecto se diagnostican para `read` y `edit` dentro de la base efectiva. Una forma relativa se propone únicamente si confirma el efecto declarado en las cadenas completas afectadas (ADR-105); también se propone para patrones con comodín en el último segmento (`privado/*`), salvo que una regla posterior de efecto distinto pueda tapar parte del conjunto.

**Sustituciones.** Conservan plantilla, origen, condición y posición sobre el texto original; excluyen el contenido incorporado y su huella. Las reglas de permiso con sustituciones válidas quedan excluidas (`sustitucion-no-incorporada`); un `mode` sustituido excluye al agente. RIGE no lee `auth.json` ni las variables aportadas por `wellknown`. No analiza el eje `external_directory` completo, las aprobaciones permanentes ni las reglas adicionales de la sesión; lo declara en las respuestas.

Una variable ausente, vacía o definida solo por `wellknown` figura con `definido: false`. El SHA-256 de las referencias de sustituciones se calcula solo sobre datos de prueba con marcadores; el oráculo de sustituciones solo lo importan pruebas y `herramientas/`, fuera del flujo del producto. `OPENCODE_PERMISSION` con `null` o `[]` es legible y no aporta declaraciones.

## 4. Comportamiento ante entradas particulares

- **Archivo vacío o con BOM UTF-8:** un archivo de configuración de 0 bytes se procesa como `{}` (cero declaraciones, sin `entrada-ilegible`). Un BOM UTF-8 inicial (`\uFEFF`) se descarta conservando las posiciones de línea y columna que muestra el editor. Un archivo con solo espacios en blanco sigue siendo `entrada-ilegible`.
- **Configuración inválida (`configuracion-invalida`):** RIGE valida un subconjunto crítico que OpenCode 1.18.25 rechaza al inicio: `permissions` en plural (en raíz o en agente), claves de permiso solo de acción (`webfetch`, `websearch`, `todowrite`, `question`, `doom_loop`) configuradas como objeto, acciones literales inválidas en cualquier permiso (por ejemplo, `"maybe"`) y tipos inválidos de agente (`temperature` no numérico, `steps` entero negativo). Responde con código CLI 1 (HTTP 422 en la web) y el mensaje `Configuración inválida en <ruta> (<archivo>:<línea>:<columna>).`, sin calcular reglas inexistentes.
- **Formas v2 de OpenCode no incorporadas (`forma-v2-no-incorporada`):** `agents` o `commands` en plural, o `model` como objeto `{providerID, model}`, no se normalizan en silencio: se excluyen con ese motivo. La consulta de agentes declara la lista como incompleta (`incompleta: true`) y advierte la no resolución, sin afirmar que un agente declarado en `agents` no existe ni que uno deshabilitado sigue activo.
