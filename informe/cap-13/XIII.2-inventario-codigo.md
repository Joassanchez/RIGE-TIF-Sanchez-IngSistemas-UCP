## XIII.2 · Inventario del código fuente y del despliegue

La Tabla 56 ubica en el repositorio los componentes del código y del despliegue de la etiqueta `v1.0.0+docs.1`.

| **Elemento** | **Ubicación en el repositorio** | **Versión interna** | **Contenido** |
|---|---|---|---|
| Núcleo, adaptador e interfaces | `src/paquetes/nucleo/`, `src/paquetes/opencode/`, `src/paquetes/rige/` | paquetes 1.0.0 | Resolución, adaptación de OpenCode e interfaces de línea de comandos y web local y pruebas unitarias por paquete |
| Código incorporado de OpenCode | `src/paquetes/opencode/vendor/` | OpenCode 1.18.25 | Código, licencia, avisos y procedencia (IX.4) |
| Esquemas del almacén y de la salida | `src/esquemas/almacen/`, `src/esquemas/salida/` | almacén 2, documento 2, salida 2 | Creación y actualización del almacén; contratos de las respuestas |
| Herramientas de verificación y medición | `src/herramientas/` | — | Guiones de comprobación, generación y medición |
| Pruebas y conjunto de aceptación | `src/pruebas/` | — | Pruebas de aceptación, arquitectura y regresión; 51 escenarios, 48 de ellos con captura nativa (37 de referencia completa y 11 solo de decisiones), y `src/pruebas/escenarios/MANIFIESTO.json`; inventario de cobertura |
| Dependencias y configuración | `src/package.json`, `src/bun.lock`, `src/bunfig.toml`, `src/tsconfig.json`, `src/tsconfig.base.json`, `src/.gitignore`, `src/.gitattributes` | producto 1.0.0 con dependencias fijadas | Versión del producto, dependencias bloqueadas y configuración de Bun y TypeScript |
| Variables de ejemplo | `src/rige.env.example` | — | Variables propias con valores ilustrativos, sin credenciales |
| Archivo de lectura (README) | `src/README.md` | — | Uso del producto y declaración de herramientas e IA |
| Manual de despliegue | `src/MANUAL.md` | — | Once secciones de la Guía 07 de comprobación de la cátedra |
| Canal de integración continua | `.github/workflows/ci.yml` | — | Instalación, construcción y pruebas contra `opencode-ai@1.18.25` en las plataformas descritas en IX.3; corridas exitosas n.º 43504990440 sobre `v1.0.0` y n.º 43955620014 sobre `v1.0.0+docs.1` (Anexo III, A.III.9) |
| Contenedor de referencia de la línea de base | `01-relevamiento/linea-base/vm/` | — | Contexto de construcción con el `Dockerfile` y los guiones que copia; entorno del oráculo y de la línea de base |

*Tabla 56. Inventario del código fuente y del despliegue. Fuente: elaboración propia sobre el árbol de `v1.0.0+docs.1`.*

La licencia propia y los avisos generales, `src/LICENSE` y `src/NOTICE`, quedan fuera de la etiqueta y se agregan al publicar el repositorio tras la aprobación del TIF (VIII.1). Con posterioridad al cierre de la etiqueta `v1.0.0+docs.1` (`4b014df`), se incorporan en `src/herramientas/diferencial-nativo.ts` y en `.github/workflows/ci.yml` la prueba diferencial viva permanente (`bun run diferencial`), verificada en local con `25/25` casos aprobados y sin modificar el código ejecutable de `src/paquetes/`, lista para su publicación como `v1.0.0+ci.1` (VI.5).
