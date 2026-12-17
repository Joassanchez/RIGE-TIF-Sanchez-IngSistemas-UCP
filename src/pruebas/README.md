# Mapa de pruebas

Mapa de las pruebas de RIGE 2.0.0 para el desarrollador. Las rutas son relativas a esta carpeta (`src/pruebas/`) y los comandos se ejecutan desde `src/`. La instalación y la verificación básica están en [../README.md](../README.md); el despliegue, en [../MANUAL.md](../MANUAL.md).

## 1. Niveles y arneses

| Nivel | Nombre | Script | Alcance incluido | Límites del nivel |
|---|---|---|---|---|
| 1 | Unidad | `bun run test:unidad` | `paquetes/contratos`, `paquetes/ui`, `paquetes/rige/dominio`, `paquetes/rige/opencode`, `paquetes/rige/aplicacion`, `paquetes/rige/infraestructura`, `paquetes/rige/cli` | Verifica contratos, reglas de dominio, adaptador OpenCode, casos de uso, infraestructura, presentación CLI y utilidades y hooks de UI en aislamiento; no levanta servidor HTTP ni navegador real. |
| 2 | Contrato e integración | `bun run test:integracion` | `pruebas/integracion` y `paquetes/rige/web` | Comprueba contratos JSON `/api/v1/*`, OpenAPI contrastado con `rutasApi`, enrutador HTTP, SSE (tope de 8 conexiones), origen y cabeceras de seguridad, caché HTTP (`no-store` y `no-cache` con `ETag`) y persistencia SQLite integrada; no renderiza la SPA en un motor de navegador. |
| 3 | Oráculos y requisitos | `bun run test:aceptacion` | `pruebas/aceptacion` y `pruebas/regresion` | Acredita los criterios del catálogo (`RF-*`, `RNF-*`), paridad CLI/API, paridad permanente con `v1.0.0` (`regresion/paridad-v100.test.ts`), instalación sin UI compilada (`regresion/instalacion-sin-ui.test.ts`) y regresión contra referencias congeladas y nativas; las mediciones en vivo contra el binario oficial o el contenedor sin red usan arneses dedicados. |
| 4 | Arquitectura e invariantes | `bun run test:arquitectura` | `pruebas/arquitectura` | Impone invariantes estáticas (dependencias entre paquetes y capas, cero clientes de red, sustituciones, licencia MIT y avisos de terceros, contraste WCAG de los tokens, versión coherente en manifiestos y lock, guarda del repositorio y textos exigidos del README y del MANUAL); no sustituye pruebas funcionales en ejecución. |
| 5 | E2E en navegador | `bun run test:e2e` | `herramientas/prueba-e2e.ts` | Ejecuta Chrome real (`playwright-core`, `channel: "chrome", headless: true`) sobre un servidor local efímero (`iniciarServidor(0, ...)`) y SQLite temporal, con 8 flujos: (1) Inicio, análisis y alerta de credenciales literales; (2) Agentes con el valor literal completo y el aviso «Posible credencial escrita en forma literal», ruta absoluta, búsqueda con `/` y panel de procedencia; (3) Permisos (`read .env` y anulación nativa); (4) Reglas y Matriz; (5) Hallazgos con posibles credenciales en vista previa redactada con aviso, aviso de lectura en vivo e Historial; (6) tema claro y oscuro y vista móvil `390×844`; (7) foco visible con `:focus-visible` en ambos temas; (8) un valor con HTML se muestra como texto. Exige 0 errores de consola y 0 respuestas HTTP `>= 400`. Requiere Google Chrome instalado y, en Windows, Node.js en el `PATH`: con Bun 1.3.14, los flujos se ejecutan en Node mediante la serialización de la función (`ejecutarConPuenteNode`). No corre en `bun test`; en la CI corre en Ubuntu, no en Windows. |

**Arneses dedicados:**

- `bun run test:herramientas`: ejecuta las pruebas unitarias de los scripts de `herramientas/` y de las utilidades compartidas de `pruebas/utilidades/`.
- `bun run paridad`: ejecuta la CLI congelada de `v1.0.0` (`datos/cli-606fb04.bun.txt`, con procedencia y SHA-256 en `datos/cli-606fb04.md` y `datos/cli-606fb04.json`) y la CLI actual sobre los 51 escenarios de `escenarios/MANIFIESTO.json`, en `--json`, con almacenes separados y entorno aislado. Exige igualdad de código, stdout y stderr; la única normalización es el literal `"versionRige"` (`utilidades/version-rige.ts`, ADR-118). Resultado registrado: 716 de 716 idénticos. `regresion/paridad-v100.test.ts` llama a la misma comparación dentro de `test:aceptacion`.
- `bun run cobertura`: contrasta el catálogo externo (`03-requisitos/libro/catalogo`), `escenarios/COBERTURA.json` y `escenarios/MANIFIESTO.json` (integridad SHA-256 y vínculos `describe`), sin ejecutar `bun test`. La CI lo ejecuta en cada push, en Ubuntu y Windows.
- `bun run diferencial --raiz <dir-global-npm>`: contrasta en vivo casos límite `v6-*` y aleatorios con semilla fija contra el binario oficial de OpenCode 1.18.25.
- `bun run medir:rnf07` (y `--estricto`): mide la latencia por etapa (`arranqueMs`, `lecturaMs`, `resolucionMs`, `salidaMs`, `totalMs` e `invocacionMs`) en 10 corridas de `valores` y 10 de `permiso` sobre `openchamber-doble`.
- `bun run sin-red` (`--salida`, `--comparar`, `--strace`): verifica la ejecución fuera de línea con intercepción de sockets y trazado opcional `strace` en Linux.
- `bun run verificar`: compila la SPA embebida, ejecuta `tsc --noEmit` estricto por proyecto y arma el bundle de arranque en un temporal, sin dejarlo en `src/`. No ejecuta pruebas.
- `bun run prueba:lenta` (M-3): sobre una copia del proyecto, introduce un error de tipos en `paquetes/rige/aplicacion/puertos.ts`, exige que `verificar` falle con `TS2322` y que, restaurado el archivo, termine con 0; comprueba el SHA-256 del fuente real durante el rojo y el verde.
- `bun run prueba:rapida` (`bun test paquetes`): ciclo rápido de desarrollo con las pruebas junto al código de los tres paquetes (`contratos`, `rige`, incluida su capa `web`, y `ui`). No sustituye la suite completa (`bun test`) ni `bun run verificar`, obligatorias al final.

## 2. Mapa de carpetas

- `aceptacion/`: criterios del catálogo y recorridos de las interfaces, un archivo por requisito.
- `regresion/`: regresiones contra versiones y referencias congeladas (`paridad-v100.test.ts`, `instalacion-sin-ui.test.ts`, T5-23, CLI byte a byte, comparar e historial, reglas).
- `arquitectura/`: recorridos únicos del repositorio, regresiones sintéticas de las guardas y textos exigidos del README y del MANUAL.
- `integracion/`: resiliencia de la API, de SQLite y del sistema de archivos, y estructura de la CLI.
- `escenarios/`: entradas controladas y referencias nativas; los casos que escriben usan copias temporales.
- `datos/`: CLI congeladas, con su procedencia y SHA-256.
- `utilidades/`: aislamiento, dobles, copia de escenarios, subprocesos y cliente HTTP local del arnés.
- `../paquetes/`: unitarias junto al código; cada regla se verifica en su capa y los casos de uso comprueban su integración con los puertos.

**Batería de aceptación (`aceptacion/`):**

- `RF-01.test.ts`: precedencia y resolución de entradas (CA-1, CA-2); conserva además las comparaciones estructuradas con las referencias nativas.
- `recorrido-v1.test.ts`: recorrido vertical completo de punta a punta por la API (RF-01, RF-17, RNF-01 y RNF-09).
- `RF-02.test.ts`, `RF-02-explicacion.test.ts`, `RF-02-CA-9.test.ts`: evaluación determinista de permisos, explicaciones y resolución contextual de worktrees.
- `RF-03.test.ts`: consulta de valores efectivos y contratos JSON.
- `RF-04.test.ts`: mapa de las ocho vías soportadas, precedencia de los siete tipos sembrados en `v3-entradas` y diagnóstico de legibilidad.
- `RF-05.test.ts`: detección estricta de la versión 1.18.25 y motivos indeterminados.
- `RF-06.test.ts`: modelado de agentes y valores implícitos.
- `RF-07.test.ts`: detección de las 6 causas de hallazgos sin falsos positivos.
- `RF-08.test.ts`: delimitación y lexer de comandos en herramientas de acción.
- `RF-09.test.ts`: detección de reglas nativas y protecciones anuladas.
- `RF-10.test.ts`: efecto de la decisión sobre la oferta de herramientas de acción.
- `RF-11.test.ts`: resumen del ecosistema y conteos de hallazgos.
- `RF-12.test.ts`: localización precisa (archivo, línea, columna) de declaraciones y hallazgos.
- `RF-16.test.ts`: listado de agentes del proyecto.
- `RF-17.test.ts`: persistencia inmutable de resoluciones y retención de las últimas 20 (CA-1 a CA-3).
- `RNF-01.test.ts`: entradas sin modificar tras el análisis.
- `RNF-02.test.ts`: paridad con resultados oficiales de referencia.
- `RNF-03.test.ts`: independencia arquitectónica del dominio respecto del adaptador.
- `RNF-04.test.ts`: protección de secretos en sustituciones.
- `RNF-05.test.ts`: aislamiento sin red ni conexiones externas.
- `RNF-06.test.ts`: portabilidad Linux/Windows y ejecución sin privilegios de administración.
- `RNF-07.test.ts`: latencia y tiempos de respuesta por etapa.
- `RNF-08.test.ts`: compatibilidad y versionado de los esquemas de salida.
- `RNF-09.test.ts`: aislamiento de la interfaz web local: `Host`, `Sec-Fetch-Site`, `Origin`, método (405 con `Allow`) y ausencia de CORS.
- `RNF-10.test.ts`: licencia MIT y atribución del evaluador incorporado.
- `arranque.test.ts`, `fusion-permisos.test.ts`, `T2-11b.test.ts`, `T2-12.test.ts`, `T5-06b.test.ts`, `T5-06c.test.ts` y `T6-04.test.ts`: arranque, composición de permisos, consultas guardadas con paridad CLI/API y worktrees.

## 3. Correspondencia entre criterios y pruebas

| Criterio o regla | Prueba (archivo y `describe`) |
|---|---|
| RF-01 CA-1 | `aceptacion/recorrido-v1.test.ts` — `RF-01 CA-1 · recorrido del README (guía, paso 8)`; `aceptacion/RF-01.test.ts` — `RF-01 CA-1` (referencia nativa y rastro como objeto) |
| RF-01 CA-2 | `aceptacion/recorrido-v1.test.ts` — `RF-01 CA-2; RNF-01 CA-1 CA-2`; `aceptacion/RF-01.test.ts` — `RF-01 CA-2` (referencia nativa y rastros de todas las claves) |
| RF-02 CA-1, CA-2 (decisión), CA-5, CA-8 (decisión) | `aceptacion/RF-02.test.ts` (decisión, cadena, origen, declaraciones y referencia independiente) |
| RF-02 CA-2 (cadena) y CA-8 | `aceptacion/RF-02.test.ts` (cuatro referencias del binario, cadenas completas por subproceso, sensibilidad y ubicación original) |
| RF-02 CA-3 (a)-(d) | `aceptacion/RF-02.test.ts` (decisión, índices, cadena propia, origen y declaraciones de exclusión) |
| RF-02 CA-3 (e) | `aceptacion/RF-02.test.ts` (una sola regla `todowrite` de `general` y agregado para el agente sin ella) |
| RF-02 CA-3 (f) | `aceptacion/RF-02.test.ts` (advertencia solo con `primary_tools`, sin incorporar su `deny`) |
| RF-02 CA-3 · lanzador inexistente (S-1 de T2-07) | `aceptacion/RF-02.test.ts` (`agente-inexistente`) |
| RF-02 CA-3 · agente primary | `aceptacion/RF-02.test.ts` (se evalúa e informa que no es invocable como subagente) |
| RF-02 CA-9 (filas a-j) | `aceptacion/RF-02-CA-9.test.ts` (consultas absolutas y relativas, decisión y regla determinante, alias `write`/`apply_patch`, directorios y salida sin decisión fuera del árbol; en Windows repite las reglas absolutas con `/` y con separadores nativos) |
| RF-03 CA-1 (valores) | `aceptacion/RF-03.test.ts` — `RF-03 CA-1 (valores)` (dos escenarios, consulta completa y puntual, igualdad byte a byte y sin sobre) |
| RF-03 CA-3 (valores) | `aceptacion/RF-03.test.ts` — `RF-03 CA-3 (valores)` (ruta absoluta y posición comprobada sobre el texto original) |
| RF-03 CA-5 | `aceptacion/RF-03.test.ts` — `RF-03 CA-5` (clave ausente exitosa, agente o proyecto inexistentes y argumentos inválidos) |
| RF-06 CA-2 | `aceptacion/RF-06.test.ts` (bloques nativos y declarados de `v2-cadena`, contrastados con la captura) |
| RF-08 CA-1 a CA-3 | `aceptacion/RF-08.test.ts`, una prueba por criterio; CA-3 cubre el caso de uso y la CLI pública |
| RF-08 · lexer (L-1 a L-3) | `../paquetes/rige/opencode/comando.test.ts` (46 casos: comillas, escapes, operadores, sustituciones anidadas y entradas no analizables) |
| RF-09 CA-1, CA-2 | `aceptacion/RF-09.test.ts` (anulación nativa de plan, build sin `edit` declarado y `bash` deny) |
| RF-17 CA-1 | `aceptacion/RF-17.test.ts` — `RF-17 CA-1` (recuperación tras reiniciar) |
| RF-17 CA-2 | `aceptacion/RF-17.test.ts` — `RF-17 CA-2` (resumen distinto y resolución anterior intacta) |
| RF-17 CA-3 | `aceptacion/RF-17.test.ts` — `RF-17 CA-3` (últimas veinte) |
| RNF-01 CA-1 y CA-2 | `aceptacion/recorrido-v1.test.ts` — `RF-01 CA-2; RNF-01 CA-1 CA-2` (SHA-256, marcas de modificación y árbol antes y después) |
| RNF-02 CA-1 | `arquitectura/referencias-nativas.test.ts` — `RN-1` a `RN-6` (comparación y guion con dobles); trabajo CI `referencia-nativa` — `bun run referencias --raiz "$(npm root -g)"` (OpenCode 1.18.25 real contra las referencias, junto con RF-01) |
| RNF-03 CA-1 | `aceptacion/RNF-03.test.ts` — `RNF-03 CA-1` (único recorrido de toda la matriz de dependencias) |
| RNF-03 CA-2 | `aceptacion/RNF-03.test.ts` — `RNF-03 CA-2` (único recorrido de identificaciones) |
| RNF-03 CA-3 | `aceptacion/RNF-03.test.ts` — `RNF-03 CA-3` (adaptador ficticio) |
| RNF-09 CA-1, CA-2 y CA-3 | `aceptacion/RNF-09.test.ts` — `RNF-09 CA-1`, `RNF-09 CA-2`, `RNF-09 CA-2 (H-4, W-19) método antes que origen`, `RNF-09 CA-3`; `aceptacion/recorrido-v1.test.ts` — `V-7 RNF-09 ADR-062 C7` (defensas en resolver y recuperar, sin guardar ante rechazo) |
| RNF-10 CA-1, CA-2 y CA-3 | `aceptacion/RNF-10.test.ts` — `RNF-10 CA-1`, `RNF-10 CA-2`, `RNF-10 CA-3` (cabeceras, licencia exacta, avisos y SHA-256) |
| Paridad de la CLI con `v1.0.0` (S-01) | `regresion/paridad-v100.test.ts` — `S-01 paridad --json de la CLI actual con la CLI congelada de v1.0.0 en todos los escenarios` |
| Instalación sin UI compilada (S-10) | `regresion/instalacion-sin-ui.test.ts` — `S-10 sin activos-ui.ts: --version y esquema terminan con 0; servir pide bun run build:ui` |
| RD-01 | `../paquetes/rige/dominio/resolucion/resolver.test.ts` — `N-1 RD-01` (reemplazo y procedencia); `../paquetes/rige/opencode/ubicador.test.ts` — `U-5` (orden de archivos declarado por el adaptador) |
| T2-02 S-1 | `aceptacion/RF-03.test.ts` — `S-1` (servidor por subproceso, respuesta del caso de uso web igual en profundidad a la CLI en ambos escenarios) |
| T2-02 S-2 ADR-061 | `aceptacion/RF-03.test.ts` — `S-2 ADR-061`; `../paquetes/rige/infraestructura/sqlite/resoluciones.test.ts` — `S-2 ADR-061` (versión 1 rechazada al servir y consultar, sin modificar bytes) |
| T2-02 S-3 ADR-061 | `../paquetes/rige/infraestructura/sqlite/resoluciones.test.ts` — `R-4` (formato SQL y formato del documento incompatibles como error de uso) |
| T2-02 S-4 ADR-058 | `../paquetes/rige/aplicacion/errores.test.ts` — `S-4 ADR-058` (código desconocido con categoría uso: 1; categoría ausente o inválida: 70); `../paquetes/rige/web/intermedios/errores.test.ts` — `W-9` (código nuevo como HTTP 422) |
| T2-02 S-5 | `aceptacion/RF-03.test.ts` — `S-5` (valores sin crear el almacén ni modificar uno existente) |
| T2-03 V-1 a V-5 | `../paquetes/rige/opencode/vendor/permiso.test.ts` — `V-1 evaluate`, `V-2 match`, `V-3 fromConfig`, `V-4 Object.entries`, `V-5 disabled` |
| T2-03 G-1 | `arquitectura/vendor.test.ts` — `G-1 no circularidad del oraculo` (recorrido transitivo y regresión sintética) |
| T2-04 F-1 y F-2 RD-02 | `../paquetes/rige/dominio/resolucion/fusion.test.ts` — `T2-04 F-1 RD-02`, `T2-04 F-2`; `../paquetes/rige/opencode/fusion.test.ts` — `T2-04 F-1 F-2`; `../paquetes/rige/opencode/secuenciador.test.ts` — `T2-04 F-1 F-2 secuencia` (ambos sentidos, objetos vacíos e historia de subárbol) |
| T2-04 F-3 y F-5 | `../paquetes/rige/opencode/fusion.test.ts` — `T2-04 F-3`, `T2-04 F-5` (consulta de permiso del agente con procedencia y segmento con punto) |
| T2-04 F-4 | `../paquetes/rige/dominio/resolucion/fusion.test.ts` — `T2-04 F-4` (preorden, índices enteros, límite y claves similares) |
| T2-04 F-6 | `../paquetes/rige/opencode/fusion.test.ts` — `T2-04 F-6` (`tools` bloquea su ámbito completo, sin afectar otros agentes ni claves) |
| T2-04 F-7 | `../paquetes/rige/dominio/resolucion/fusion.test.ts` — `T2-04 F-7` (retirada del ficticio, rastro eliminado, causa y recreación al final) |
| T2-04 F-8 | `aceptacion/RF-01.test.ts` — `RF-01 CA-1 v1-vias` (`options.a` resuelta contra la referencia, mismas entradas y procedencia) |
| T2-04 aceptación RF-01 CA-1 CA-2 | `aceptacion/fusion-permisos.test.ts` — `T2-04 F-1 F-3 F-4 F-5 RF-01 CA-1 CA-2` (escenario `v2-fusion-permisos` en memoria, posiciones, puntero JSON, orden, determinismo y SHA-256) |
| T2-04 menores 1 a 5 | `../paquetes/rige/dominio/resolucion/fusion.test.ts` — `A4-6`; `../paquetes/rige/dominio/resolucion/contrato.test.ts` — `C1-2 RD-02`; `../paquetes/rige/opencode/fusion.test.ts` — `T2-04 menor 4` (índices solo en el resolver, origen copiado, `z` antes de `b`/`a`; la web delega el análisis de ruta al caso de uso) |
| T2-05 K-1 RD-07, K-2, K-3 RNF-03 | `../paquetes/rige/opencode/cadena.test.ts` (orden, excepción deny exacto, expansión, temporales, errores y otro vocabulario) |
| T2-05 K-4 | `aceptacion/RF-02.test.ts` (intercambia declaraciones de la cadena de RIGE); `../herramientas/referencias-nativas/comparar.test.ts` (comparación profunda y marcadores) |
| T2-05 oráculo | `arquitectura/referencias-nativas.test.ts` (aislamiento declarativo, escenario desconocido, comparar sin escribir y regeneración con doble del binario) |
| T2-05 aislamiento (reanudación) | `arquitectura/referencias-nativas.test.ts` (git init, worktree, hogar aislado sin flags y rechazo antes de guardar); `../herramientas/referencias-nativas/aislamiento.test.ts` (fuga del HOME real, separadores y límites de ruta) |
| T2-06 D-1 | `../paquetes/rige/aplicacion/consultar-permiso.test.ts` (ficticio sin reglas: ask); `../paquetes/rige/dominio/permisos/decidir.test.ts` (defecto opaco) |
| T2-06 D-2 | `aceptacion/RF-02.test.ts` CA-5; `../paquetes/rige/dominio/permisos/decidir.test.ts` (eje parcial) |
| T2-06 D-3 | `aceptacion/RF-02.test.ts`, `aceptacion/RF-09.test.ts` (las mismas aserciones rechazan la primera coincidencia) |
| T2-06 D-4 RNF-03 | `../paquetes/rige/dominio/permisos/decidir.test.ts`, `../paquetes/rige/aplicacion/consultar-permiso.test.ts` (otro vocabulario y orden de efectos) |
| T2-06 D-5 | `../paquetes/rige/opencode/permisos.test.ts` (win32 y linux, sin cambiar `process.env`) |
| ADR-061: preparación explícita y esquema incompatible | `../paquetes/rige/infraestructura/sqlite/esquema.test.ts` — `T0-09 preparacion explicita SQLite`, `AL-1`; `aceptacion/arranque.test.ts` — `A-6` (rechazo sin crear ni migrar) |
| ADR-061: documento, retención e inmutabilidad | `../paquetes/rige/infraestructura/sqlite/resoluciones.test.ts` — `R-1 RF-17 CA-1`, `R-2 RF-17 CA-3`, `R-3`, `R-4` (persistencia, transacción, retención por proyecto, UPDATE prohibido y esquema exigido) |

Los casos del analizador se conservan en tablas: una prueba compara todos los resultados e identifica cada entrada en el diff.

## 4. Oráculos, manifiesto y cobertura

**Manifiesto (ADR-080).** `escenarios/MANIFIESTO.json` y `escenarios/COBERTURA.json` registran cada directorio con el SHA-256 de todos sus archivos y de la referencia, agentes, claves, consultas y comprobaciones con archivo, `describe` y fuente. La integridad SHA-256 del manifiesto y los vínculos con `describe` los comprueba `bun run cobertura` (`../herramientas/cobertura.ts`). El manifiesto está en la iteración 3: todo ítem de esa iteración o anterior exige una comprobación, salvo los `aplazados` explícitos; los ítems de iteraciones posteriores se informan aparte, sin comprobación exigida. RNF-05 CA-1/CA-2 se vinculan a T3-09 R-3/R-1 en los tres escenarios representativos; R-3 requiere Linux con `strace` y se omite en Windows. RF-10 CA-1 a CA-3, RF-11 CA-1 y RNF-08 CA-1/CA-2 se vinculan a T3-10. `corte: null` y `retiros: []` no declaran resultados del corte ni del conjunto congelado.

**Defectos sembrados (RF-07 CA-1, T3-08 R-1).** `defectosSembrados` es la única fuente de esperados: se recorre todo escenario con referencia, incluidos los ilegibles inventariados, y se exige exactamente su conjunto de hallazgos. Cada defecto registra tipo, causa, localización, clave (nula para entradas ilegibles y descartadas), parámetros comprobables y control con evidencia del binario. Solo los tres colaterales heredados (`zeta`, `vacio` y la regla `h/read/privado/`) admiten control nulo. R-2 compara los SHA-256 de las entradas no declaradas en `control.cambios` y los controles relativos del v2. `v3-sin-efecto` y `v3-sin-uso` separan reglas tapadas y subagentes sin uso. Los controles `v3-control-*` conservan las entradas salvo el cambio declarado. Las capturas verifican cadenas, resúmenes de sustituciones, agentes con modo, comandos y decisiones nativas. R-5 comprueba el descarte de `OPENCODE_PERMISSION`: código 0, diagnóstico invisible y aviso en el registro de `hogar/opencode/log`, capturado sin `--print-logs`.

**Decisiones nativas.** `arquitectura/decisiones-nativas.test.ts` cubre O-1 a O-4 con un doble del binario solo en un subproceso: múltiples logs `evaluated`, comparación y regeneración, procedencia, hash y versión, aislamiento, limpieza ante fallas, caché externo, ausencia de evaluación y proveedor SSE local. No ejecuta OpenCode real ni instala paquetes. `utilidades/decision-nativa.test.ts` verifica la preferencia frente a una decisión derivada contradictoria, el respaldo derivado, el contexto de lanzador, las referencias incompletas y el respaldo derivado ante otra plataforma (Linux inyectado). X-1 compara cada derivada con su captura nativa disponible, incluida la determinante. Los títulos indican el oráculo usado. RF-02 CA-1/2/3/9 usan ese selector. Las consultas de subagentes registran `nativa: false`: requieren `task` del lanzador; `run` directo no equivale.

**Cobertura (T5-04).** `bun run cobertura` imprime la vinculación por ítem, escenarios y retiros; no reemplaza los resultados de `bun test` ni ejecuta pruebas. Inventaría 24 requisitos y 70 CA (RF-01 a RF-12, RF-16, RF-17 y RNF-01 a RNF-10); RF-13 a RF-15 quedan excluidos. Los auxiliares del manifiesto no se cuentan como CA. El comando lee las definiciones de la fila «Criterio de aceptación» del catálogo externo; importar su módulo no lo lee. La vinculación de una prueba y la modalidad automática, manual o de contenedor no acreditan por sí solas un criterio; los procedimientos de las modalidades no automáticas están en `escenarios/COBERTURA.json`. Después del corte, los retiros o cambios conservan la obligación probada y llevan evidencia y autorización del autor según ADR-080. Una falla del producto nunca es causa de retiro.

**RNF-02 CA-2.** Publica por consulta y plataforma la captura compatible, la derivación documentada o la ausencia de evidencia, y cuenta aparte las herramientas no ofrecidas. Compara decisión, sujeto, patrón y efecto de la determinante nativa. Con cero comparaciones informa «sin acreditación nativa en esta plataforma». Las cuatro decisiones de subagente son derivadas de `escenarios/v2-subagente/DERIVACION.md`; sus cadenas base conservan el oráculo nativo. Las exclusiones efectivamente usadas por los comparadores de valores se registran en `utilidades/exclusiones-valores.ts`, con motivo y denominador.

**RNF-01 CA-1 a CA-3.** Inventaría toda la copia temporal de tres escenarios, incluidos los archivos incorporados por lectura, y contrasta SHA-256, mtime y altas y bajas tras el análisis por la CLI. El almacén queda en otro temporal. RF-16 CA-1 y RNF-10 CA-3 reutilizan sus pruebas; esta última verifica la integridad contra `PROCEDENCIA.md`, sin autenticar su origen.

**CLI por subproceso.** `utilidades/consultas-cli.ts` ejecuta la CLI real en subprocesos aislados. `aceptacion/RF-03.test.ts` cubre determinismo, esquemas, cuatro mutaciones independientes por contrato, procedencia y códigos 0/1/2/70 por consulta; la falla de infraestructura se inyecta en la lectura de archivos del subproceso, sin modificar el entorno del proceso de pruebas. `aceptacion/RF-16.test.ts` cubre nativos, declarados, ocultos, eliminación, reactivación con `disable: false`, lista vacía y listado incompleto por Markdown; los nombres y modos se contrastan con las referencias del binario en `v2-cadena` y `v2-agentes`, cuyo generador captura `opencode agent list` además de las cadenas. `aceptacion/RF-08.test.ts` consulta el caso de uso por subproceso aislado, por herramienta y por sujeto `bash`, sobre la copia temporal de `escenarios/v2-bash/`: comprueba ausencia de decisión y de rastro determinante, motivos ordenados sin repetición, plantillas de advertencia y decisiones normales sobre comandos simples recortados.

**Arnés de cadenas en proceso (T2-15 K-5).** Consulta cadenas, valores y permisos en el mismo proceso, siempre con el entorno aislado inyectado por el puerto de entorno. G-1 controla la procedencia de los esperados y exige comando del binario o `DERIVACION.md` para cadenas y decisiones. La CLI de producto se comprueba en RF-03, RF-08 CA-3 y RF-16; las pruebas de arranque y seguridad conservan sus subprocesos de interfaz.

**Escenarios de decisión.** `v2-decision/REFERENCIA.json` tiene cadenas del binario y decisiones derivadas a mano documentadas en `DERIVACION.md`. El modo `primera` del arnés sustituye solo la selección de la determinante para comprobar sensibilidad. El arnés admite `lanzadoPor`: `v2-subagente/REFERENCIA.json` registra las cuatro decisiones de RF-02 CA-3 y su procedencia del tag y de ADR-081, C-3f. Las variantes `v2-subagente-comodin` y `v2-subagente-task` conservan el nombre `general` y cambian solo su permiso: `* allow` o `task ask`. Las cadenas base se regeneran con el binario; la regeneración no recalcula las decisiones. `primary.json` se copia a `opencode.jsonc` solo en el temporal del arnés.

**Rutas (CA-9, ADR-088).** `v2-ruta-bloqueo`, `v2-ruta-env` y `v2-ruta-exposicion` guardan los esperados de CA-9 en `decisiones`, verificados con el binario (win32-x64, T2-14b); sus cadenas base de build se capturaron del binario. `<RAIZ>` solo se sustituye en las copias temporales, con escape JSON. No se necesita que exista el archivo objetivo para consultar su permiso. La consulta por sujeto conserva el recurso literal.

**Worktree.** `v2-worktree-valido`, `v2-worktree-sintetico` y `v2-worktree-sin-vcs` conservan cadenas completas build/plan de OpenCode 1.18.25 y la lectura real `debug agent build --tool read`: deny, allow y allow, respectivamente. El worktree se comprobó en `message.data.path.root` del SQLite temporal creado por ese comando: proyecto, `/` y `/`. No se usa vendor como oráculo. Las capturas excluyen skills externos para evitar que la subida sin VCS alcance el hogar real; se declara en `procedencia.skillsExternosExcluidos`. Las unitarias `../paquetes/rige/opencode/worktree.test.ts` cubren el criterio de ADR-101: HEAD, objects/refs, gitdir, commondir, presencia de git en PATH, variables rechazadas y variantes declaradas. `../paquetes/rige/opencode/objetivo.test.ts` comprueba recursos Linux/Windows y proyectos anidados con entorno por puerto, sin modificar `process.env`. `utilidades/escenario.test.ts` verifica la sustitución nativa completa y la inmutabilidad de la fuente. El arnés de referencias respeta `procedencia.git`: `proyecto` inicializa en el proyecto; `sintetico` y `ninguno` no ejecutan `git init`. El marcador `<hogar-relativo-raiz>` conserva la regla de plan relativa a `/` sin guardar rutas reales del temporal.

**Escenarios `v6-*`.** Verifican la fidelidad de la normalización por archivo contra las referencias oficiales de OpenCode 1.18.25: `v6-permiso-cadena-fusion` comprueba la normalización previa de `permission: "allow"` antes de fusionar entre global y proyecto, sin inversiones de decisión; `v6-clave-duplicada`, que la última ocurrencia en el mismo objeto reemplaza a las anteriores; `v6-bom-vacio`, que un archivo de 0 bytes se trata como `{}` con cero declaraciones sin error y que el BOM UTF-8 se ignora manteniendo las posiciones de línea y columna; `v6-plurales-v2`, que `agents`, `commands` y `model` objeto se declaran no resueltos con motivo `forma-v2-no-incorporada`; y `v6-config-invalida`, el rechazo visible con `configuracion-invalida` de las configuraciones que OpenCode rechaza.

**Esquemas de salida.** El validador de `utilidades/validar-esquema.ts` admite solo las keywords de los esquemas publicados y lanza ante otras, incluso en ramas no recorridas; su unitaria cubre referencias locales, arreglos, tipos, enum y uniones. `../herramientas/tipos-salida.test.ts` impide divergencias entre JSON Schema y los tipos generados. `bun herramientas/tipos-salida.ts` genera los tipos y también `../paquetes/contratos/esquemas-salida.ts`, con los esquemas de salida y su `$id` para el documento OpenAPI.

## 5. Límites conocidos

- El rastro de una declaración desplazada no conserva su ruta original (A4-2 omitido). RF-03 CA-3 usa la clave fija `b` en `v1-vias` para comprobar la posición de ese caso; no generaliza la comprobación de la ruta.
- Los 4 registros con `herramientaNoOfrecida` no tienen contraste nativo de su decisión derivada. La ausencia de una evaluación nativa no valida esa derivada.
- Las capturas de worktree excluyen skills externos; ese eje queda parcialmente observado en RIGE.
- La prueba con `strace` (RNF-05, T3-09 R-3) se omite en Windows y no acredita allí el monitor Linux.

## 6. Procedimientos de desarrollador

Todos los comandos se ejecutan desde `src/`, con `RIGE_ALMACEN` apuntando a un temporal.

**Verificación completa.** Todos deben terminar con código 0:

```bash
bun run verificar
bun test
bun run prueba:lenta
bun run medir:rnf07 --estricto
bun run cobertura
```

La prueba unitaria optimizada de combinatoria `abarca` (`bun test paquetes/rige/opencode/hallazgos.test.ts`) corre en menos de 500 ms; la suite completa no requiere prórrogas de timeout. Durante el desarrollo se usa `bun test <archivo>` para las pruebas afectadas o `bun run prueba:rapida`; la suite completa y `bun run verificar` siguen siendo obligatorias al final.

**Niveles:**

```bash
bun run test:unidad
bun run test:integracion
bun run test:aceptacion
bun run test:arquitectura
bun run test:herramientas
bun run test:e2e
bun run paridad
```

`test:e2e` requiere Google Chrome y, en Windows, Node.js en el `PATH`; no forma parte de `bun test`. El grupo de la API y aceptación se ejecuta con `bun test paquetes/rige/web pruebas/aceptacion`; `bun test paquetes/rige/web` corre solo las pruebas de la API y el servidor.

**Grupos de pruebas por tema:**

```bash
bun test paquetes/rige/cli/ejecutar.test.ts paquetes/rige/cli/presentacion.test.ts paquetes/rige/cli/texto/texto.test.ts pruebas/regresion/cli-json-byte-a-byte.test.ts pruebas/regresion/cli-uso-instalacion.test.ts
bun test paquetes/rige/cli/texto/presentacion-tablas.test.ts paquetes/rige/cli/texto/estado-entradas-texto.test.ts
bun test pruebas/arquitectura/dependencias.test.ts pruebas/arquitectura/red.test.ts pruebas/arquitectura/sustituciones.test.ts pruebas/aceptacion/RNF-03.test.ts
bun test pruebas/regresion/comparacion-historial.test.ts paquetes/rige/aplicacion/comparar-resoluciones.test.ts paquetes/rige/infraestructura/sqlite/resoluciones.test.ts
bun test paquetes/rige/web/api.test.ts paquetes/rige/web/servidor.test.ts paquetes/rige/web/spa.test.ts paquetes/rige/web/eventos.test.ts
bun test pruebas/aceptacion/recorrido-v1.test.ts pruebas/regresion/reglas-web.test.ts
bun test pruebas/regresion/reglas-cadena-matriz.test.ts pruebas/regresion/reglas-cli.test.ts pruebas/regresion/reglas-web.test.ts
```

Las pruebas de la interfaz de línea de comandos incluyen el enlace aislado (`bun link`) en Windows desde PowerShell y cmd, desde un temporal con espacios. `paquetes/rige/web/api.test.ts` verifica los contratos JSON `/api/v1/*`, el documento OpenAPI 3.1 contrastado con `rutasApi` y las cabeceras de seguridad; las pruebas de aceptación comprueban la paridad directa de la API con la CLI y la seguridad HTTP. Las pruebas de `reglas` son auxiliares de la capacidad adicional, sin CA nuevos del catálogo.

**Interfaz web en desarrollo.** `build:ui` compila la SPA (`paquetes/ui/`) en `paquetes/rige/web/activos-ui.ts`; `dev:web` la recompila cada vez que cambia un archivo de `paquetes/ui/` (no inicia un servidor: se usa junto a `bun run servir` en otra terminal):

```bash
bun run build:ui
bun run dev:web
```

**Regresión T5-23.** Conserva un bundle de referencia y su procedencia y SHA-256 en `datos/cli-f085d3d.*`, para funcionar también con el checkout sin historial de CI. Si el commit está disponible, extrae además su árbol completo mediante `git archive --format=tar f085d3d` y `tar -xf <archivo> -C <temporal>`, copia la dependencia local exacta `jsonc-parser` 3.3.1 y enlaza exclusivamente los workspaces extraídos, sin red. Comprueba los bytes del bundle contra esa extracción y los del candidato contra la referencia. Por par se usan las mismas rutas absolutas, cwd, entradas y semillas restauradas (ids y fechas fijos); stdout y stderr se comparan como buffers junto con los códigos, sin sustituir rutas ni reserializar, y la única normalización es el literal `"versionRige"` (ADR-118). Incluye errores 1/2/70, advertencia, `servir` en puerto libre y contratos de tiempos y stack, que se verifican por contrato por ser variables. Detalle, reproducción del bundle y tabla de precedencia: [datos/T5-23.md](datos/T5-23.md).

**Paridad con `v1.0.0`.** `bun run paridad` (o `bun test pruebas/regresion/paridad-v100.test.ts`) ejecuta la CLI congelada `datos/cli-606fb04.bun.txt` (procedencia y SHA-256 en `datos/cli-606fb04.md`) y la CLI actual sobre los 51 escenarios del manifiesto, en `--json`, con almacenes separados, y exige igual código, stdout y stderr salvo `"versionRige"`: 716 de 716.

**Comprobación de Windows con unidad alternativa y TEMP/TMP en nombre corto 8.3** (PowerShell, desde `src/`; `R:` debe estar libre; nunca usar el almacén real):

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

Para reproducir un temporal 8.3 concreto, asignar a `$rigeCorto` la ruta corta de ese temporal antes de `subst`. Las rutas esperadas de las pruebas se construyen con `realpathSync.native`, porque la ruta recibida puede usar nombres cortos.

**Referencias nativas.** Con Node 22 y npm disponibles, instalar el paquete oficial y comparar sin regenerar capturas:

```bash
npm i -g opencode-ai@1.18.25
bun run referencias --raiz "$(npm root -g)"
```

En PowerShell:

```powershell
$raizNpm = npm.cmd root -g
bun run referencias --raiz $raizNpm
```

El arnés verifica versión y SHA-256 del binario, usa copias temporales aisladas y termina con código 0 si coinciden las referencias. En Windows acepta los binarios oficiales x64 y x64-baseline. Ejecuta OpenCode solo como oráculo de pruebas; RIGE no lo ejecuta durante el análisis. Las reglas de regeneración y retiro siguen ADR-080 (§4).

**Diferencial, decisiones y sin red:**

```bash
bun run diferencial --raiz <dir-global-npm>
bun run decisiones --raiz <dir-global-npm> --cache <directorio-temporal-externo>
bun run sin-red --salida <archivo-temporal>
bun run sin-red --comparar <archivo-temporal>
```

`diferencial` contrasta en vivo los cinco casos límite hallados el 13/11/2026 (`v6-*`) y veinte casos límite generados con semilla fija (`20261202`) contra el binario oficial 1.18.25, en Ubuntu y Windows, sin mutar `src/paquetes/`. `decisiones` compara contra el binario oficial y puede instalar el proveedor auxiliar; es una herramienta de desarrollo. Admite `--escenario <id>` repetible; sin `--regenerar` compara y con esa opción reemplaza solo las capturas de la plataforma actual y conserva las demás. La comprobación Linux sin red y `--strace` se documentan en [../herramientas/sin-red.md](../herramientas/sin-red.md). Las pruebas automatizadas construyen su entorno desde cero, heredan solo PATH y SystemRoot y no leen la configuración real del usuario.

**Captura de T5-06c** (PowerShell, con el paquete oficial ya instalado y su SDK integrado):

```powershell
$env:RIGE_ALMACEN = Join-Path ([IO.Path]::GetTempPath()) 'rige-T5-06-almacen'
$raizNpm = npm.cmd root -g
$cache = Join-Path ([IO.Path]::GetTempPath()) 'rige-decisiones-T5-06'
bun run decisiones --raiz $raizNpm --cache $cache --regenerar --escenario v5-worktree-control-ordinario --escenario v5-worktree-core.worktree --escenario v5-worktree-core.bare
bun run decisiones --raiz $raizNpm --cache $cache --escenario v5-worktree-control-ordinario --escenario v5-worktree-core.worktree --escenario v5-worktree-core.bare
```

Tras regenerar, actualizar los SHA-256 de `REFERENCIA.json` en `escenarios/MANIFIESTO.json`. La comparación del capturador comprueba la estabilidad del binario; `bun test pruebas/aceptacion/T5-06c.test.ts` contrasta las decisiones de RIGE. En Linux se usan los mismos selectores con `bun run decisiones --raiz "$(npm root -g)" --cache "${TMPDIR:-/tmp}/rige-decisiones-T5-06" --regenerar`, con `RIGE_ALMACEN` temporal. Las tres capturas Linux están incorporadas (T5-06c-c1).

**Tipos de salida.** Los esquemas publicados generan los tipos de respuesta con `bun herramientas/tipos-salida.ts`, que escribe también `paquetes/contratos/esquemas-salida.ts`.

**Latencia (RNF-07).** El arnés copia `openchamber-doble` a un temporal (32 archivos, 12 agentes, 14 LSP y 20 comandos), aísla el entorno y ejecuta diez consultas de valores y diez de permiso en procesos nuevos. Informa mínimo, mediana y peor caso por etapa. `invocacionMs` mide el subproceso completo, incluido Bun; `--estricto` o `RNF07_ESTRICTO=1` exige un peor caso menor que 2000 ms. Sin la opción, `bun run medir:rnf07` es diagnóstico. La acreditación corresponde al contenedor Ubuntu 26.04 de referencia (ADR-054/055), con el escenario dentro de su sistema de archivos; Windows aporta diagnóstico. Las mediciones registradas están en [../README.md](../README.md) §7 y la receta versionada del contenedor de medición, en [../herramientas/contenedor-medicion/LEEME.md](../herramientas/contenedor-medicion/LEEME.md).

**Auditoría local de clonado limpio** (PowerShell):

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File herramientas/auditoria-clonado.ps1
```

Clona la revisión confirmada de la rama local actual en un temporal, exige Bun 1.3.14, instala desde el lock, verifica tipos y construcción, copia `rige.env.example`, crea el esquema y ejecuta la prueba optimizada con límite de 500 ms. Aísla hogar, variables y almacén; antepone un paquete OpenCode 1.18.25 falso de prueba, sin ejecutarlo. Consulta `temperature` por CLI y comprueba HTTP 200 en un puerto libre. Detiene el servidor y borra sus temporales, normalizando antes los atributos de solo lectura. No incluye cambios sin commit; la comprobación por un tercero en otra máquina y la consulta de la etiqueta publicada y de GitHub Actions corresponden a la matriz del manual ([../MANUAL.md](../MANUAL.md) §8 y §9).

## 7. Variables de los arneses

Estas variables no configuran el producto; solo las usan los arneses de prueba.

| Nombre | Significado | Ejemplo |
|---|---|---|
| `APPDATA` | Aísla las referencias nativas en Windows | `C:/Temp/rige-demo/hogar` |
| `XDG_STATE_HOME` | Aislamiento de estado | `/tmp/rige-demo/hogar` |
| `XDG_CACHE_HOME` | Aislamiento de caché | `/tmp/rige-demo/hogar` |
| `OPENCODE_DISABLE_EXTERNAL_SKILLS` | Arnés de captura nativa; solo si su referencia lo declara | `true` |
| `RNF07_ESTRICTO` | Arnés `medir:rnf07`; exige un peor caso menor que 2000 ms | `1` |
