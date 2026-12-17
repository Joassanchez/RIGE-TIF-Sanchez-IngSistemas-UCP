# ADR-118 — Consolidación arquitectónica de RIGE `v2.0.0`, separación en tres paquetes con capas y verificación en cinco niveles

- Estado: aceptado (11/12/2026)
- Fecha: 11/12/2026
- Capítulos afectados: Resumen; Cap. I (I.2, I.5, I.6); Cap. III (III.1, III.3 a III.5); Cap. V (V.1 a V.5); Cap. VI (VI.1 a VI.6); Cap. VII (VII.2, VII.3); Cap. VIII (VIII.1); Cap. IX (IX.1 a IX.4); Cap. X (X.4, X.5); Cap. XI (XI.2, XI.4, XI.5); Cap. XII (XII.6, XII.8); Cap. XIII (XIII.1 a XIII.3); Conclusiones; Anexos I y III; Bibliografía; `src/README.md`, `src/MANUAL.md` y `src/pruebas/README.md`
- Origen: Evolución arquitectónica y de interfaz consolidada tras `v1.0.0` (commits `637941e` y `c94cb84` en `main`) y sesión de revisión del 11/12/2026

### Contexto

Tras el cierre de `v1.0.0` (13–17/11/2026, base congelada de las mediciones experimentales con agentes de OE-4 del 14/11, de `RNF-07` del 15/11, de la búsqueda marcaria del 16/11 y de la validación de tercera parte y referente del 17/11), `ADR-117` introdujo la API JSON `/api/v1/*`, OpenAPI 3.1, SSE en vivo, detección heurística de credenciales literales y una SPA React `19.3.1` offline. Posteriormente, el rediseño consolidado en el commit `c94cb84` reorganizó `src/` para eliminar fricción entre paquetes internos, unificar contratos entre backend y frontend, incorporar caché de lectura en memoria y completar las pruebas E2E en navegador real.

Al iniciar la actualización del informe surgen cuatro desfasajes documentales que requieren consolidación formal antes de redactar:

1. **Asimetría de versión interna:** `paquetes/ui/package.json` declaraba `"2.0.0"` (alineado con `ADR-117`), mientras `src/package.json`, `paquetes/contratos/package.json`, `paquetes/rige/package.json` y `aplicacion/respuestas.ts` conservaban `"1.0.0"`. Además, las rutas HTTP SSR previas (`GET /resolver`, `GET /estilos.css`) fueron retiradas.
2. **Estructura real del monorepo vs. `ADR-058` / `ADR-109`:** `paquetes/nucleo` y `paquetes/opencode` fueron consolidados como capas dentro de `@rige/rige`, dejando tres paquetes por frontera de ejecución/contrato: `@rige/contratos`, `@rige/rige` (6 capas internas: `dominio/`, `opencode/`, `aplicacion/`, `infraestructura/`, `cli/`, `web/` más `arranque.ts`) y `@rige/ui`.
3. **Optimizaciones, seguridad HTTP y verificación añadida sin ADR de cierre:**
   - Caché LRU en memoria sobre lecturas de resoluciones inmutables (`aplicacion/cache-resoluciones.ts`, `conCacheResoluciones`, tope `maxCacheResoluciones = 5`, invalidación por proyecto en `guardar()`), distinta del caché por hash de entradas descartado en `ADR-023` / `ADR-061`.
   - Evolución de `RNF-09`: habilitación de `POST /api/v1/resoluciones` (eliminando escritura en `GET`), validaciones estrictas (`Host`, `Origin`, `Sec-Fetch-Site`, `Content-Type: application/json`, 64 KiB, cero CORS) y CSP `'self'` para la SPA offline embebida en `web/activos-ui.ts`.
   - Pirámide de pruebas de cinco niveles (`test:unidad`, `test:integracion`, `test:aceptacion`, `test:arquitectura`, `test:e2e`) más `test:herramientas`, incorporando `playwright-core` `1.65.2` (Apache-2.0) en `devDependencies` de `src/package.json` para `herramientas/prueba-e2e.ts`.
4. **Inscripciones obsoletas en ADRs previos:** `ADR-117` aún cita `@rige/nucleo`, `interfaces/web/`, `adaptadores/sistema/` y la nota de `informe/` congelado; y varios ADRs del ciclo `v1.0.0` (`ADR-110`, `ADR-113`, `ADR-058`, `ADR-062`, `ADR-109`, `ADR-115`) siguen listados como vigentes sin marcar su reemplazo total o parcial.

### Alternativas evaluadas

**Eje 1 · Versionado y relación con el corte medido (`v1.0.0`)**
- **A1.1 — Mantener `1.0.0` (o usar metadato `1.0.0+...`) y dejar la UI en `2.0.0`:** evita tocar `versionRige` y la prueba byte-a-byte, pero contradice SemVer 2.0.0 tras eliminar rutas SSR (`GET /resolver`) y deja dos versiones incompatibles dentro del mismo monorepo.
- **A1.2 — Declarar `v1.1.0`:** exige ajustar manifiestos y bajar `@rige/ui` de `2.0.0` a `1.1.0`, siendo impreciso bajo SemVer ante el retiro de rutas HTTP públicas de `v1.0.0`.
- **A1.3 — Unificar `src/` en `v2.0.0` separando explícitamente dos cortes en el informe (`v1.0.0` medida el 13–17/11/2026 y `v2.0.0` consolidada con paridad CLI `--json` `esquema: 2`):** unifica los cuatro manifiestos (`package.json` raíz, `contratos`, `rige`, `ui`), `bun.lock` y `versionRige`, manteniendo en `cli-json-byte-a-byte.test.ts` la comparación byte-a-byte contra `f085d3d` tras normalizar únicamente el literal `"versionRige"`.

**Eje 2 · Estilo arquitectónico y aislamiento del dominio (Matriz 2 de IX.1)**
- **A2.1 — Capas acopladas:** organización tradicional por capas sin barreras de compilación ni guardas estáticas entre el dominio y las demás partes, por lo que las importaciones hacia `opencode/`, `node:sqlite` o red no se bloquean por construcción (`RNF-03`).
- **A2.2 — Procesos separados:** ejecución del evaluador/motor en un proceso independiente comunicado por IPC o HTTP local con la aplicación y la interfaz; maximiza la separación de procesos pero introduce complejidad de despliegue, latencia entre procesos y mayor esfuerzo en máquinas ajenas.
- **A2.3 — Monolito modular con núcleo puro (`@rige/contratos`, `@rige/rige` en 6 capas internas y `@rige/ui`):** ejecuta en un único proceso local con tres paquetes por frontera real de ejecución y aplica un doble cerrojo sobre `dominio/`: compilador TypeScript estricto (`paquetes/rige/tsconfig.dominio.json` con `"types": []` y `"composite": true`) y guardas léxicas sobre `typescript/unstable/ast` (`dependencias.test.ts`, `identificaciones.test.ts`, `red.test.ts`).

**Eje 3 · Interfaz web local (formaliza `ADR-117` como segundo bloque de la Matriz 3 en IX.1 con criterios `W1`–`W4`: Capacidad interactiva 35 %, Seguridad HTTP 25 %, Desacople y mantenimiento 25 %, Operación offline y huella de dependencias 15 %)**
- **A3.1 — HTML generado en servidor (SSR) sin JavaScript y solo `GET` (`ADR-110`/`ADR-113`):** cero dependencias externas (`W4 = 5`), pero obliga a mutar el almacén SQLite en `GET`, recarga página completa en cada simulación de permisos y acopla las pruebas de UI al HTML textual (`2,95`).
- **A3.2 — API REST `/api/v1/*` + SPA en TypeScript sobre DOM sin librerías:** evita dependencias de UI (`W4 = 5`), pero exige implementar manualmente estado sincronizado, atajos accesibles, enmascarado reactivo de credenciales y limpieza de efectos/abortos (`W3 = 2`, índice `3,65`).
- **A3.3 — API REST `/api/v1/*` + OpenAPI 3.1 + SPA React `19.3.1` compilada offline (`activos-ui.ts`):** cede un punto en compilación y huella de dependencias (`W3 = 4`, `W4 = 4`), a cambio de separar contratos y presentación, habilitar `POST /api/v1/resoluciones` seguro, `ETag`, SSE en vivo (`/api/v1/eventos`), enmascarado reactivo de credenciales (`/api/v1/credenciales`) y contraste AA con atajos verificados en Chrome headless (`test:e2e`), alcanzando índice `4,60`.

### Análisis (trade-offs)

- **Paridad con la medición del 14/11/2026:** Unificar a `2.0.0` conserva intacto `esquema: 2` y el comportamiento completo de cálculo de valores, permisos, reglas, hallazgos y entradas de la CLI. En `cli-json-byte-a-byte.test.ts`, solo se normaliza el valor de la propiedad `"versionRige"` (`"2.0.0"` → `"1.0.0"`), garantizando verificación byte-a-byte del resto de los campos frente a `f085d3d`.
- **Aislamiento verificable sin fragmentación excesiva:** En `A2.3`, `dominio/` no pierde rigor frente a un paquete npm separado porque `tsconfig.dominio.json` impone `"types": []` en tiempo de compilación (imposibilitando usar APIs de Node/Bun), mientras `identificaciones.test.ts` y `dependencias.test.ts` bloquean cualquier referencia a `opencode`, `infraestructura/`, `aplicacion/`, `cli/` o `web/`.
- **Caché LRU vs. `ADR-023`:** `conCacheResoluciones` nunca reemplaza al evaluador ni evita analizar entradas en disco (como sí hacía el caché descartado por hash de entradas de `ADR-023`); solo guarda en RAM hasta 5 fotos inmutables ya persistidas en SQLite (`leer(id)`), e invalida por proyecto ante cada `guardar()` para reflejar la política de retención de 20 resoluciones.
- **Dependencias nuevas y licencia:** Sumar `react@19.3.1` y `react-dom@19.3.1` (ambos MIT, embebidos en `activos-ui.ts`) y `playwright-core@1.65.2` (Apache-2.0, solo desarrollo/E2E) exige inventariarlos explícitamente en `IX.4`, `X.4` y `Anexo III`, manteniendo compatibilidad total con la licencia MIT de RIGE.

### Recomendación y fundamento

Se recomienda **adoptar A1.3 (`v2.0.0` con narrativa explícita de dos cortes en el informe), A2.3 (monolito modular con núcleo puro en tres paquetes por frontera de ejecución y seis capas internas) y A3.3 (API `/api/v1/*` + SPA React `19.3.1` offline + `ADR-117`)**, junto con el caché LRU de lecturas inmutables y la pirámide de cinco niveles con `test:e2e`.

- **Condición que invalidaría esta recomendación:** que la cátedra exigiera mantener literalmente una etiqueta `v1.0.0*` como versión final del software entregado o prohibiera dependencias MIT fuera del adaptador OpenCode en la SPA de navegador (ninguna de esas restricciones figura en `00-gestion/reglas-catedra.md`).

### Decisión del autor

Aceptado por el autor el 11/12/2026.

### Consecuencias

1. **Versión en `src/`:** `package.json` raíz, `paquetes/contratos/package.json`, `paquetes/rige/package.json`, `paquetes/ui/package.json`, `bun.lock` y `aplicacion/respuestas.ts` (`versionRige`) unificados en `"2.0.0"`. `version.test.ts` verifica los tres paquetes del workspace.
2. **Actualización del registro de decisiones (al aceptarse este ADR):**
   - `ADR-110` y `ADR-113` pasan a `reemplazado por ADR-117 / ADR-118`.
   - `ADR-058`, `ADR-062`, `ADR-109` (Matriz 2), `ADR-115` (mecanismo `GET` superado por `POST /api/v1/resoluciones`, manteniendo deduplicación) y `ADR-117` (rutas y congelamiento de informe) quedan parcialmente reemplazados/actualizados por este ADR.
3. **Actualización documental:** Permite actualizar en la rama `docs/actualizacion-informe` el informe completo (con foco central en Caps. VI, VII, IX, XI, XIII, Conclusiones y Anexos I/III), así como sincronizar `src/README.md`, `src/MANUAL.md` y `src/pruebas/README.md` manteniendo separados los datos históricos medidos de `v1.0.0` (13–17/11/2026) respecto de las capacidades entregadas en `v2.0.0`.
4. **Sincronización de `04-diseno/README.md`:** Documentar la nueva arquitectura en 3 paquetes, 6 capas y diagramas actualizados (`figura-arquitectura-v4.png`, manteniendo `figura-modelo-datos-v2.png` vigente).

### Evidencia

- Commits `637941e` y `c94cb84` integrados en `main` (`src/`):
  - Manifiestos y configuración estricta: `src/package.json`, `src/paquetes/{contratos,rige,ui}/package.json`, `src/paquetes/rige/tsconfig.dominio.json`.
  - Caché LRU: `src/paquetes/rige/aplicacion/{cache-resoluciones.ts,cache-resoluciones.test.ts,limites.ts}`.
  - Seguridad HTTP, OpenAPI, SSE y credenciales: `src/paquetes/rige/web/{api.ts,openapi.ts,eventos.ts,respuesta.ts,intermedios/origen.ts}` y `src/paquetes/contratos/credenciales.ts`.
  - Pirámide de pruebas verificada tras `c94cb84`: `bun run verificar`, `test:unidad` (692 pass, 1 skip), `test:arquitectura` (140 pass), `test:integracion` (51 pass), `test:herramientas` (193 pass), `test:aceptacion` (446 pass, 1 skip, 15 todo `linux-x64`) y `test:e2e` (6 flujos en Chrome headless).

## Modificación del 15/12/2026 (aceptada por el autor el 15/12/2026)

En la Matriz 3 (A3.1), el HTML generado en servidor pasa de `W2 = 3` a `W2 = 5`: el puntaje castigaba la escritura en `GET` propia de `v1.0.0`, que no es inherente a la alternativa, porque el HTML en servidor también puede separar `GET` de `POST` y escapa en las plantillas. Su índice pasa de `2,95` a `3,45` y el margen de A3.3 sobre A3.1, de `1,65` a `1,15`. El ganador no cambia: con `tools/sensibilidad_matriz.py`, ampliado a desplazamientos de pesos de hasta 30 puntos, el primer cambio aparece con un par de 29 puntos (`W4 +29`, `W1 -29`). Donde este ADR dice «`2,95`» y «obliga a mutar el almacén SQLite en `GET`», rige esta modificación (IX.1.2; Anexo III, A.III.2).

## Modificación del 16/12/2026 (ADR-119, aceptado parcialmente por el autor el 16/12/2026)

En la Matriz 3, la SPA sobre el DOM pasa de 4 a 5 en W1 (índice 3,65 → 4,00); el margen de React sobre el DOM baja de 0,95 a 0,60. El ganador no cambia. Detalle y sensibilidad en ADR-119.

## Nota del 12/12/2026 (cierre de `src/`; no cambia el estado)

El comportamiento de credenciales sigue a D-76 (Anexo III) y a S-06, aprobada por el autor: la web muestra el valor literal completo con un aviso ante posibles credenciales, sin enmascarado por defecto; Hallazgos las lista con una vista previa redactada y el aviso. Donde este ADR dice «enmascarado reactivo», rige esa conducta. El cierre agrega además: instalación con `postinstall` y error `interfaz-sin-compilar`; paridad permanente contra la CLI de `606fb04`; e2e en la CI de Ubuntu (8 flujos); `no-store`/`no-cache` en lugar de `max-age=3600`; tope de 8 conexiones SSE; almacén 0700/0600 fuera de Windows. Evidencia: `01-relevamiento/evidencia/verificacion-v200_20261212.md`.
