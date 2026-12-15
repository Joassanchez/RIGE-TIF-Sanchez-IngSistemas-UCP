# AGENTS.md — Reglas de programación de RIGE

Reglas para cualquier agente que trabaje en `src/` (OpenCode, Claude Code u otro). **Dentro de `src/` prevalecen sobre las instrucciones globales del agente.** No aplican las reglas de redacción del informe.

RIGE es una herramienta local de **solo lectura** que resuelve y explica la configuración efectiva de OpenCode 1.18.25 y su procedencia.

## 1. Fuentes de verdad

- **Requisitos:** `../03-requisitos/libro/catalogo/` (una ficha por RF/RNF con sus criterios de aceptación CA-n); reglas de negocio en `../03-requisitos/libro/reglas.md` (RD, RR, RE).
- **Arquitectura:** `../00-gestion/decisiones/`, en particular:
  - ADR-058: arquitectura, paquetes, errores y contrato de salida;
  - ADR-060: contrato del adaptador y rastro;
  - ADR-051: interfaces, esquema de salida y explicación por plantillas;
  - ADR-032: stack;
  - ADR-029: oráculo;
  - ADR-054: plataformas;
  - ADR-061: ciclo de vida de la Resolución y modelo de datos del almacén;
  - ADR-062: distribución, web, dependencias, configuración propia, versionado y arnés de pruebas (parcialmente reemplazado por ADR-117 y ADR-118);
  - ADR-101, ADR-102 y ADR-104: worktree sin procesos, detección de versión sin ejecutar y variables que constituyen entrada;
  - ADR-117: API JSON `/api/v1/*`, OpenAPI 3.1 y SPA React sin conexión;
  - ADR-118: versión `2.0.0`, tres paquetes, seis capas y pirámide de pruebas de cinco niveles.
- **Ficha de la tarea (ADR-067):** `../.trabajo/fichas/<incremento>/<tarea>.md`. Es la especificación de lo que hay que hacer: criterios, archivos, interfaces, pruebas, comandos y condiciones de detención. No se amplía ni se reinterpreta: si no alcanza o contradice un ADR, detenete. `odd/tasks/inc0-esqueleto.md` es un antecedente congelado del incremento 0 (ADR-065): consultalo solo si la ficha remite a él y no lo modifiques.
- Nada de esto se contradice sin un ADR nuevo aceptado por el autor. Si una tarea lo exige, **detenete y avisá**.

## 2. Restricciones no negociables

| Requisito | Regla | Cómo se verifica |
|---|---|---|
| RNF-01 | Nunca escribir sobre las entradas de configuración; solo se escribe en el almacén propio | Prueba de resúmenes SHA-256 antes y después |
| RNF-02 | Fidelidad a OpenCode 1.18.25; ante la duda, fallar de forma visible | Resultados de referencia (ADR-029) |
| RNF-03 | `paquetes/rige/dominio` y `paquetes/contratos` no dependen de `opencode/` ni contienen identificaciones de la herramienta (`opencode`, `OPENCODE_`, …) | `pruebas/arquitectura/`; `tsconfig.dominio.json` con `"types": []` |
| RNF-04 | El contenido que una sustitución `{env:…}` o `{file:…}` incorpora solo existe como `ValorSustituido`; se emite su origen y su condición, nunca su contenido: ni en la salida, ni en el canal de error, ni con `--depurar`, ni en el almacén | Prueba de búsqueda textual del valor en todas las salidas y en el archivo SQLite |
| RNF-05 | Sin conexiones salientes; ningún cliente de red en el código | `pruebas/arquitectura/`; `fetch` reemplazado por una función que falla |

## 3. Estructura y dependencias (ADR-058, ADR-118)

Workspaces de Bun 1.3.14 con instalación aislada (`bunfig.toml`: `[install] linker = "isolated"`). Tres paquetes por frontera de ejecución y contrato (ADR-118):

- `paquetes/contratos` (`@rige/contratos`): tipos y esquemas compartidos de salida, HTTP, credenciales y formato;
- `paquetes/rige` (`@rige/rige`): seis capas (`dominio/`, `opencode/`, `aplicacion/`, `infraestructura/sqlite` e `infraestructura/sistema`, `cli/`, `web/`) más `arranque.ts`;
- `paquetes/ui` (`@rige/ui`): SPA React que `bun run build:ui` compila en `paquetes/rige/web/activos-ui.ts` (generado, fuera de git).

| Módulo | Puede depender de |
|---|---|
| `contratos` | solo `contratos` |
| `rige/dominio` | solo `rige/dominio`; ningún módulo del runtime con E/S (`tsconfig.dominio.json` con `"types": []`) |
| `rige/opencode` | `rige/dominio` y `jsonc-parser` 3.3.1 |
| `rige/aplicacion` | `rige/dominio` y `contratos` |
| `rige/infraestructura` | `rige/dominio` y los puertos y límites de `rige/aplicacion` (`puertos`, `limites`). Solo `infraestructura/sistema` importa `node:fs`, y solo funciones de lectura. Única excepción: `infraestructura/sqlite` usa `mkdirSync` para crear su propio directorio (ADR-061). Solo `infraestructura/sqlite` importa `bun:sqlite` y sus guiones `.sql` |
| `rige/cli` y `rige/web` | su propia capa, `contratos` y los módulos públicos de `rige/aplicacion` (`analisis`, `consultas`, `diagnostico`, `historial`, `observacion`, `respuestas`, `errores`); nunca la infraestructura |
| `ui` | `ui`, `contratos`, `react` y `react-dom` 19.3.1 |
| `rige/arranque` | todo; es el único punto de ensamblado. Importa `web/servidor` en forma diferida, solo para `servir` |

**Política de dependencias (ADR-062, ADR-117 y ADR-118):**
- Versiones exactas, sin rangos. `bun.lock` versionado. Instalación con `bun install --frozen-lockfile`, que ejecuta `postinstall` (compila la UI).
- **Ejecución del producto:** solo bibliotecas que OpenCode 1.18.25 usa en la misma versión: `jsonc-parser` 3.3.1, y solo en `paquetes/rige/opencode`.
- **Excepción del paquete `ui` (ADR-117):** `react` y `react-dom` 19.3.1 (con `scheduler` como dependencia transitiva), solo en `paquetes/ui`, compilados sin conexión en `activos-ui.ts` con sus avisos MIT; tipos `@types/react` 19.3.3 y `@types/react-dom` 19.3.0 en desarrollo.
- **Desarrollo:** `typescript` 7.0.2, `@types/bun` 1.3.14 y `playwright-core` 1.65.2 (Apache-2.0), este último solo para `herramientas/prueba-e2e.ts` (ADR-118); nunca lo importa el producto.
- **`tsconfig`:** `"types": ["bun"]` en `paquetes/rige`; `"types": []` en `paquetes/contratos` y en `paquetes/rige/tsconfig.dominio.json`; `"types": ["react", "react-dom"]` en `paquetes/ui`.
- **Runtime:** Bun 1.3.14, la versión que incorpora OpenCode 1.18.25. No se sube a la 1.4.
- Fuera de React en `paquetes/ui`, sin frameworks; sin ORM; sin bibliotecas de prueba distintas de `bun test`, salvo `playwright-core` para la e2e.
- Agregar cualquier otra dependencia requiere autorización del autor y su registro en un ADR.

**Invocación y configuración (ADR-062, ADR-118):**
- Scripts: `bun run esquema`, `bun run servir`, `bun run rige -- <subcomando>`, `bun run verificar`, `bun test`, `bun run build:ui` (compila la SPA), `bun run dev:web` (recompila la SPA al cambiar `paquetes/ui`), `bun run test:e2e` (Chrome real) y `bun run paridad` (CLI actual contra la CLI congelada de `v1.0.0`). Los niveles de prueba están en `pruebas/README.md`.
- Configuración propia en `rige.env`, copiada de `rige.env.example` y leída en forma explícita. Solo admite `RIGE_PUERTO` (4747 por defecto) y `RIGE_ALMACEN`. Una variable `OPENCODE_*` en ese archivo es un error visible.
- Nunca se usa un archivo `.env`, porque Bun lo carga solo en el entorno que RIGE analiza.

## 4. Contrato del adaptador y rastro (ADR-060)

- El adaptador declara; el núcleo ejecuta.
  - El adaptador entrega la **secuencia ordenada de aplicaciones** (declaración, ruta de clave, estrategia, código de regla).
  - El núcleo la ejecuta con estrategias intercambiables: reemplazo, fusión profunda que conserva la posición de la primera declaración (RD-02), acumulación con deduplicación, eliminación y derivación. Un adaptador puede aportar una estrategia propia sin tocar el núcleo.
- El **evaluador de permisos** lo aporta el adaptador, como función pura.
- **Orígenes de un valor:**
  - `declarado`, con su vía y su posición;
  - `implicito`, con su código de regla;
  - `nativo`.
- **Rastro de valor** (por agente y ruta de clave): valor efectivo, declaración determinante, motivo de prevalencia, declaraciones desplazadas y posición asignada por la fusión.
- **Rastro de decisión** (por agente y consulta): cadena efectiva con índice y procedencia de cada regla, regla determinante (RD-03), coincidentes desplazadas, heredadas (RD-05) y regla nativa anulada (RD-07).
- Los códigos de regla son **etiquetas opacas** para el núcleo. Sus plantillas de explicación están en el adaptador.
- Toda respuesta incluye el **resumen de entradas leídas** (acuerdo E-02):
  - vías con su resumen SHA-256;
  - vías no observadas (remotas);
  - resumen del conjunto;
  - las variables entran por nombre y condición, nunca por contenido.

## 5. Convenciones

- **Falla visible.** Ningún `catch` devuelve un valor del dominio. Ante un defecto interno se falla; nunca se completa con un valor por defecto.
- **Errores por categorías:**
  - un defecto de la configuración es un hallazgo;
  - un error de uso es un `Resultado<T, E>`;
  - una falla de infraestructura es una excepción que se captura una sola vez, en el borde de cada interfaz.
- **Determinismo (RF-03):**
  - salida idéntica ante entradas idénticas;
  - orden de claves estable;
  - rutas normalizadas;
  - sin fecha ni identificador en la respuesta de la CLI.
- **Posiciones:**
  - línea y columna con base 1;
  - columna en unidades UTF-16;
  - `\r\n` cuenta como un fin de línea;
  - se calculan sobre el texto **original**, nunca sobre el texto con las sustituciones aplicadas.
- **Contrato de salida de la CLI:**

  | Situación | JSON por tubería o con `--json` (salida / error) | Consola interactiva (salida / error) | Código |
  |---|---|---|---|
  | Respuesta válida, con o sin hallazgos | JSON / — | texto / — | 0 |
  | Agente existente sin la clave consultada (RF-03 CA-5) | JSON con `valores: []` y `motivo: "clave-inexistente"` / — | texto con clave inexistente / — | 0 |
  | Comando compuesto (RF-08) | JSON con `decision: null` / — | texto sin decisión y su motivo / — | 0 |
  | Versión de OpenCode no determinable (ADR-102) | JSON con la declaración `version-no-determinada` / advertencia JSON | texto / advertencia en texto | 0 |
  | Proyecto o agente inexistente, agente sin declaraciones | vacío / JSON de error | vacío / `Error: …` | 1 |
  | Versión distinta de 1.18.25 (RF-05 CA-2, ADR-102) | vacío / JSON `version-no-soportada` con las versiones esperada y detectada | vacío / `Error: …` con las versiones | 1 |
  | Argumentos inválidos | vacío / JSON de error | vacío / `Error: …` (sin subcomando: ayuda) | 2 |
  | Falla interna | vacío / JSON `interno` | vacío / `Error: …` | 70 |

  `--texto` fuerza texto también por tubería; `--json` fuerza JSON también en consola. El stack solo se emite con `--depurar`.

  Códigos estables de error (fuente: `CATALOGO_ERRORES` en `paquetes/rige/aplicacion/errores.ts`, con su estado HTTP). Errores de uso, código CLI 1:

  | Código | HTTP | Origen |
  |---|---|---|
  | `almacen-sin-esquema` | 503 | ADR-061; pista «Probá: rige esquema» |
  | `configuracion-invalida` | 422 | `rige.env` o configuración que OpenCode 1.18.25 rechaza |
  | `proyecto-inexistente`, `resolucion-inexistente`, `agente-inexistente`, `agente-sin-declaraciones` | 404 | consultas |
  | `analisis-insuficientes`, `resoluciones-de-otro-proyecto` | 422 | comparar (ADR-112) |
  | `clave-no-resuelta`, `contenido-no-soportado`, `entrada-ilegible`, `cadena-incompleta` | 422 | análisis |
  | `via-no-soportada` | 422 | ADR-062 y ADR-101; el mensaje nombra la variable |
  | `version-no-soportada` | 422 | ADR-102 |
  | `solicitud-invalida` | 400 | solo web |
  | `puerto-ocupado`, `entorno-incompleto` | 500 (la API responde `interno`) | arranque y entorno |
  | `interfaz-sin-compilar` | 503 (solo lo emite la CLI, antes de servir) | `rige servir` sin `paquetes/rige/web/activos-ui.ts`; el mensaje pide `bun run build:ui` |

  Códigos propios de la CLI: `argumentos-invalidos` (2) e `interno` (70). Códigos de borde de la API, también en `CATALOGO_ERRORES`: `ruta-inexistente` (404), `origen-rechazado` (403), `metodo-no-permitido` (405, con `Allow`), `servicio-no-disponible` (503) e `interno` (500). Un código de uso que no figura en el catálogo responde HTTP 422. Toda respuesta y todo error declaran `esquema: 2` (`versionEsquemaSalida`); los esquemas publicados están en `esquemas/salida/` (CLI) y `esquemas/http/` (API), y un campo opcional nuevo no cambia el entero (ADR-062, precisión de C5).

- **Paridad:** la CLI y la API devuelven el mismo objeto de respuesta del caso de uso; la SPA no crea datos: solo presenta, filtra, cuenta o agrega lo que traen las respuestas de la API. La salida JSON de la CLI de `2.0.0` es idéntica a la de `v1.0.0` salvo `versionRige` (`pruebas/regresion/paridad-v100.test.ts`, `bun run paridad`): ningún cambio puede alterarla.
- **Web (RNF-09, ADR-117 y ADR-118):**
  - solo `127.0.0.1`; `Host` igual a `127.0.0.1:<puerto>` o `localhost:<puerto>`; sin CORS;
  - se rechazan con 403 las solicitudes con `Sec-Fetch-Site` distinto de `same-origin` o `none`, en todas las rutas;
  - **única escritura:** `POST /api/v1/resoluciones`, que solo escribe en el almacén propio; exige `Content-Type: application/json`, `Origin` local si está presente y cuerpo de hasta 64 KiB (`maxRequestBodySize`, también con `Transfer-Encoding: chunked`). Todo otro método responde 405 con `Allow`;
  - las rutas de la API se declaran una sola vez en `rutasApi` (`web/api.ts`); `web/openapi.ts` las publica en `GET /api/v1/openapi.json` y las pruebas contrastan ambas;
  - `GET /api/v1/eventos` (SSE) admite hasta 8 conexiones simultáneas; la novena recibe 503;
  - cabeceras: CSP `default-src 'self'` con `frame-ancestors 'none'`, `nosniff`, `Referrer-Policy: no-referrer`, `Cross-Origin-Resource-Policy` y `Cross-Origin-Opener-Policy` `same-origin`; `Cache-Control: no-store` en las respuestas que llevan valores declarados y `no-cache` con `ETag` en las demás de las Resoluciones;
  - la SPA (`paquetes/ui`) se sirve sin conexión desde `activos-ui.ts`, sin CDN ni recursos externos; React escapa todo valor: nunca se usa `dangerouslySetInnerHTML` con datos de la configuración analizada;
  - credenciales literales (D-21): la SPA muestra el valor completo con el aviso «Posible credencial escrita en forma literal»; la detección es heurística (`paquetes/contratos/credenciales.ts`) y lo sustituido (`{env:}`, `{file:}`) nunca se muestra (RNF-04).
- **Almacén (ADR-061):**
  - la Resolución es inmutable;
  - se conservan las últimas 20 por Proyecto;
  - el esquema se crea con `bun run esquema` desde `paquetes/rige/infraestructura/sqlite/` (`001_inicial.sql` y `002_formato2.sql`);
  - RIGE nunca migra en silencio: el esquema vigente es `user_version = 2` (`002_formato2.sql`) y el documento usa `formato: 2`; con otro valor falla con `almacen-sin-esquema`;
  - fuera de Windows, `arranque.ts` fija `process.umask(0o077)`: el directorio del almacén queda en 0700 y la base y sus `-wal`/`-shm`, en 0600;
  - la caché de lectura (`aplicacion/cache-resoluciones.ts`, cinco Resoluciones) se invalida solo en el propio proceso: un servidor por almacén.
- **Vías del adaptador (ADR-062 C8, ADR-101, ADR-102 y ADR-104):**
  - se observan todas las vías locales de archivo y el directorio administrado;
  - el worktree sigue el criterio de descubrimiento de git leyendo `.git`, sin ejecutar procesos (ADR-101): `"/"` sin repositorio, con un `.git` archivo inválido o sin `git` en `PATH` (declaración `git-no-encontrado`);
  - `GIT_DIR`, `GIT_WORK_TREE`, `GIT_CEILING_DIRECTORIES` y `GIT_COMMON_DIR` definidas → `via-no-soportada`;
  - `OPENCODE_CONFIG_CONTENT` (JSONC) y `OPENCODE_PERMISSION` (JSON estricto) son vías definidas (`variable-contenido` y `variable-permiso`): se analizan, su texto crudo no se emite ni se guarda y su huella entra en el resumen del conjunto cuando constituyen entradas (ADR-104);
  - el TOML legado `config`, `OPENCODE_DISABLE_PROJECT_CONFIG`, `OPENCODE_TEST_HOME`, `OPENCODE_TEST_MANAGED_CONFIG_DIR` y un `name:` en frontmatter Markdown → `via-no-soportada`;
  - la versión de OpenCode se lee del `package.json` del paquete `opencode-ai` del primer `opencode` del `PATH`, sin ejecutarlo (ADR-102);
  - las vías remotas (`remota-wellknown`, `remota-organizacion`) y `preferencias-macos` figuran como no observadas.
- **Idioma:** los identificadores del dominio, las carpetas y los casos de uso van en español, sin tildes ni ñ.
- **Copia del evaluador de OpenCode:** extracción en `paquetes/rige/opencode/vendor/` con el **cuerpo literal y la firma adaptada**: `plataforma` reemplaza a `process.platform` y `hogar` a `os.homedir()`, para mantener la determinación. Lleva `LICENSE` MIT, `AVISOS.md` y `PROCEDENCIA.md` con el hash del original, la lista exacta de cambios y el hash de la versión propia.

## 6. Pruebas

- **Una prueba por criterio de aceptación**, en `pruebas/aceptacion/`, con el ID en el nombre (`RF-01.test.ts`, `describe("RF-01 CA-2", …)`).
- **Las pruebas unitarias** van junto al código (`*.test.ts`, `*.test.tsx` en `paquetes/ui`).
- **Niveles:** `test:unidad`, `test:integracion`, `test:aceptacion`, `test:arquitectura`, `test:herramientas` y `test:e2e` (detalle en `pruebas/README.md`). La e2e usa `playwright-core` con Google Chrome instalado (y Node.js en el `PATH` en Windows); no corre en `bun test`.
- **Aislamiento obligatorio (ADR-062, C6):**
  - las pruebas unitarias reciben el entorno por el puerto, como objeto de prueba, y nunca modifican `process.env`;
  - las pruebas de aceptación de la CLI y de la web lanzan la CLI o el servidor como **subproceso**; las demás llaman al caso de uso en proceso, con el entorno construido como objeto. En ambos casos el entorno se arma desde cero:
    - `HOME`, `USERPROFILE`, `XDG_*`, `LOCALAPPDATA`, `APPDATA` y `RIGE_ALMACEN` apuntan a un directorio temporal;
    - las variables `OPENCODE_*` y `GIT_*` quedan vacías;
    - del entorno real se heredan solo `PATH` y `SystemRoot`. Desde la iteración 3 (T3-01, ADR-102), al `PATH` se le antepone un directorio de prueba con un paquete `opencode-ai` falso en la versión 1.18.25, para que el resultado no dependa del OpenCode de la máquina ni del CI. Las pruebas de RF-05 reemplazan ese directorio por uno con otra versión o sin paquete;
  - la precarga de `bun test` (`pruebas/preparar-entorno.ts`) redirige esas variables y falla si alguna apunta al HOME real;
  - nunca se lee la configuración real del usuario (`~/.config/opencode`);
  - los escenarios viven en `pruebas/escenarios/` y se copian a un temporal antes de analizarse;
  - entre `pruebas/escenarios/` y la raíz del repositorio no puede haber ningún `opencode.json`, `opencode.jsonc` ni `.opencode/`. Nunca crees esos archivos en `src/`.
  - el puerto de las pruebas se obtiene libre en cada corrida; nunca se usa el 4747.
- **Las pruebas se escriben antes que el código**, a partir del criterio de aceptación.

## 7. Forma de trabajo

- **Una tarea por ejecución (ADR-067).** Hacé solo lo que pide la ficha, vos mismo, sin subagentes. Si la ficha no alcanza o algo contradice un ADR, no escribas código: detenete y dejá la pregunta, con su fundamento, en tu respuesta final.
- **TDD estricto**, ejecutor `bun test`. Por cada criterio: prueba primero y verla fallar, mínimo código para que pase, refactorización. Mientras trabajás corré solo las pruebas de los archivos que tocás; la suite completa y `bun run verificar`, una vez, antes del commit. Recortá las salidas largas (últimas líneas) para no llenar el contexto.
- **Evidencia en el mensaje del commit:** una línea por criterio con el comando de la prueba y su resultado en rojo y en verde, y el resultado final de la suite y de `verificar`.
- **Commits solo en la rama del incremento**, uno por tarea (salvo que la ficha pida otro), con Conventional Commits en español. Agregá solo rutas explícitas dentro de `src/`; nunca `git add -A` ni `git add .`. **Nunca** subir, unir con `main` ni crear etiquetas: eso lo hace el autor después de la revisión.
- **Todo comando** necesario para instalar, configurar, ejecutar o probar figura en `src/README.md`.
- **No se escriben archivos del repositorio fuera de `src/`.** Los datos de ejecución van a temporales del sistema; en toda ejecución del agente, `RIGE_ALMACEN` apunta a un temporal (ADR-066).
