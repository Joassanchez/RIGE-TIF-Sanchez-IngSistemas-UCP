# ADR-117 — Interfaz web `v2.0.0`: API HTTP JSON `/api/v1/*`, OpenAPI 3.1 y SPA React offline

- Estado: aceptado (07/12/2026)
- Fecha: 02/12/2026
- Capítulos afectados: ninguno del informe entregado (`v1.0.0+ci.1` e `informe/` permanecen congelados). Evolución en la rama `feat/cambios-src` según Hoja de Ruta `XI.4`, Tabla 55.
- Origen: sesión de rediseño UX/UI (`v2.0.0`, Bloque A y Bloque C de `.trabajo/plan-evolucion-v2.md`).

### Contexto

En `v1.0.0+ci.1`, RIGE entregó una interfaz web local basada en HTML renderizado en servidor (SSR) sin JavaScript en el cliente (`ADR-110`, `ADR-113`), con formularios exclusivamente `GET` (`RNF-09 CA-2`) y sin dependencias externas adicionales fuera de `jsonc-parser` 3.3.1 (`ADR-062`, C3). Ese diseño garantizó paridad de contratos, superficie mínima y entrega a tiempo de los 18 requisitos `Must`.

Con la línea base `v1.0.0+ci.1` congelada para la defensa del TIF, el rediseño `v2.0.0` (ítem 1 de la Hoja de Ruta `XI.4`, Tabla 55) requiere resolver tres limitaciones detectadas en el uso real:
1. `GET /resolver` producía escrituras en SQLite como efecto lateral de un `GET`.
2. Las consultas interactivas (simulación de permisos, filtros por clave/origen, comparador de historial y cambio de tema) requerían recarga completa de página y duplicaban estado en formularios ocultos.
3. No existía una API JSON local versionada y autodescriptiva reutilizable por clientes desacoplados.

### Alternativas evaluadas

- **Opción A · Mantener SSR sin JavaScript (`ADR-113` extendido):** seguir agregando hojas CSS y rutas HTML generadas por plantillas en el servidor.
- **Opción B · API JSON `/api/v1/*` + SPA TypeScript/DOM sin dependencias:** sustituir SSR por API REST local y construir los componentes de navegador en TypeScript puro sobre el DOM nativo, compilado offline con `Bun.build`.
- **Opción C · API JSON `/api/v1/*` + SPA React (`19.3.1`) / TypeScript / CSS compilada offline:** sustituir SSR por una API REST local con OpenAPI 3.1 y un cliente React en `src/paquetes/ui/` compilado en tiempo de construcción al módulo embebido `activos-ui.ts` mediante `Bun.build`, servido offline desde `127.0.0.1` sin CDN ni recursos remotos.

### Análisis (trade-offs)

- **Opción A:** mantiene cero dependencias nuevas y solo `GET`, pero perpetúa el acoplamiento entre presentación HTML y enrutamiento de datos, impide simular permisos o buscar claves al instante sin recargar la página y obliga a pruebas frágiles por expresiones regulares sobre HTML.
- **Opción B:** conserva estrictamente la política de cero dependencias nuevas (`ADR-062` C3), pero exige gestionar manualmente actualizaciones parciales del DOM, preservación de foco y ciclo de vida de drawers/modales a medida que crece la interfaz.
- **Opción C:**
  - *Ventajas:* separa definitivamente el plano de datos (`/api/v1/*`, con respuestas puras validadas por esquema JSON y cabeceras `ETag`/`Cache-Control`) del plano visual (SPA React siguiendo la maqueta aprobada); permite simulación de permisos en vivo con `AbortController`, búsqueda instantánea (`/`) sin pérdida de foco, paleta `Ctrl+K`, drawer lateral (`Esc`) y selector de tema Claro/Oscuro sin recargas.
  - *Costos y ajustes controlados respecto de `v1.0.0`:*
    1. Relaja `ADR-062` C3 **exclusivamente** para el paquete de navegador `src/paquetes/ui/`, fijando versiones exactas (`react@19.3.1`, `react-dom@19.3.1`, `@types/react@19.3.3`, `@types/react-dom@19.3.0`) y manteniendo `@rige/nucleo`, `@rige/opencode` y `@rige/rige` sin dependencias nuevas.
    2. Evoluciona `RNF-09 CA-2` en `v2.0.0`: habilita `POST` únicamente sobre `/api/v1/resoluciones` (creación idempotente de análisis en SQLite), exigiendo `Host` local, `Sec-Fetch-Site` (`same-origin` o `none`), `Origin` local cuando está presente y `Content-Type: application/json`, mientras cualquier otro método o ruta `POST` sigue devolviendo `405`.
    3. Reemplaza la CSP `default-src 'none'` de SSR por una CSP estricta sin código inline (`default-src 'self'; script-src 'self'; style-src 'self'; connect-src 'self'; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'`) y habilita `fetch(...)` y `EventSource` únicamente en `paquetes/ui/api/cliente.ts` hacia rutas relativas `"/api/v1/*"`, manteniendo `RNF-05` (cero conexiones salientes).
    4. En Fase 2 incorpora observabilidad local en vivo sin romper la inmutabilidad ni `RNF-04`: `GET /api/v1/eventos` (stream SSE respaldado por `PuertoObservador` y `watch` de solo lectura en `paquetes/rige/adaptadores/sistema/`, que avisa cambios sin re-analizar ni sobrescribir la foto automáticamente) y `GET /api/v1/credenciales` (detección heurística de posibles literales de credenciales con vista previa redactada, omitiendo `{env:...}`/`{file:...}` y mostrando los valores enmascarados por defecto en la UI con botón Revelar/Ocultar).

### Recomendación y fundamento

Adoptar la **Opción C** (`API JSON /api/v1/*` + `SPA React 19.3.1 / TypeScript / CSS` compilada offline). Demuestra en la práctica la arquitectura hexagonal de `RNF-03` y `ServicioRige`, al reemplazar toda la interfaz web heredada sin modificar `@rige/nucleo`, `@rige/opencode` ni los casos de uso existentes.

**Condición que invalidaría la decisión:** que la distribución offline o las guardas estáticas no puedan verificar el aislamiento del paquete `ui` (cero acceso a disco, cero `node:*`, cero URLs externas en `fetch`) o que la compilación con `Bun.build` rompa el arranque en una sola pasada de `bun run verificar`.

### Decisión del autor

Aceptado por el autor el 07/12/2026.

### Consecuencias

- Se incorpora el workspace `src/paquetes/ui/` y el script `src/herramientas/compilar-ui.ts` (`bun run build:ui`, `bun run dev:web`).
- `src/paquetes/rige/interfaces/web/` expone la API `/api/v1/*` (incluidos `GET /api/v1/eventos` y `GET /api/v1/credenciales`), `GET /api/v1/openapi.json` y el shell HTML SPA + activos embebidos en `activos-ui.ts`, retirando las vistas SSR heredadas (`paginas/`, `diseno.ts`, `estilos.ts`, `plantillas.ts`, `panel.ts`).
- `src/paquetes/rige/adaptadores/sistema/observador-entradas.ts` encapsula `fs.watch` de solo lectura detrás de `PuertoObservador` (`aplicacion/puertos/observador.ts`).
- `src/pruebas/utilidades/analisis-arquitectura.ts` y `src/pruebas/arquitectura/red.test.ts` se actualizan para auditar las fronteras de `@rige/ui` (versiones exactas y `fetch`/`EventSource` restringidos a rutas relativas `"/api/v1/"`) y `watch` solo dentro de `adaptadores/sistema/`.
- La línea base congelada `v1.0.0+ci.1` e `informe/` permanecen intactos.

### Evidencia

- Plan de evolución `v2.0.0`: `.trabajo/plan-evolucion-v2.md`.
- Maqueta visual aprobada: `.trabajo/maqueta-v2/`.
- Implementación en `feat/cambios-src`: `src/paquetes/ui/`, `src/paquetes/rige/interfaces/web/api.ts`, `src/paquetes/rige/interfaces/web/openapi.ts`, `src/herramientas/compilar-ui.ts`.
