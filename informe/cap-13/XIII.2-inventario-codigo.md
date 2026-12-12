## XIII.2 · Inventario del código fuente y del despliegue

La Tabla 64 ubica en el repositorio los componentes del código y del despliegue de la etiqueta `v2.0.0`.

| **Elemento** | **Ubicación en el repositorio** | **Versión interna** | **Contenido** |
|---|---|---|---|
| Contratos | `src/paquetes/contratos/` | paquete 2.0.0 | Tipos y esquemas JSON compartidos y detección de posibles credenciales |
| Paquete principal | `src/paquetes/rige/` | paquete 2.0.0 | Seis capas (dominio, adaptador de OpenCode, aplicación, infraestructura, línea de comandos y servidor web), con pruebas unitarias por capa |
| Interfaz web | `src/paquetes/ui/` | paquete 2.0.0 | Aplicación React; la instalación la compila en `src/paquetes/rige/web/activos-ui.ts`, archivo generado fuera de Git |
| Código incorporado de OpenCode | `src/paquetes/rige/opencode/vendor/` | OpenCode 1.18.25 | Código, licencia, avisos y procedencia (IX.4) |
| Esquemas del almacén, de la salida y de la API | `src/esquemas/salida/`, `src/esquemas/http/`, `src/paquetes/rige/infraestructura/sqlite/` | almacén 2, documento 2, salida 2 | Contratos de las respuestas de la línea de comandos y de la API, cuya especificación OpenAPI 3.1 publica el servidor; guiones de creación del almacén |
| Herramientas de verificación y medición | `src/herramientas/` | — | Guiones de comprobación, generación y medición, con la receta del contenedor de medición (IX.3) |
| Pruebas y conjunto de aceptación | `src/pruebas/` | — | Pirámide de cinco niveles de VI.5; 51 escenarios, 48 de ellos con captura nativa (37 de referencia completa y 11 solo de decisiones), y `src/pruebas/escenarios/MANIFIESTO.json`; paridad permanente contra la línea de comandos congelada de `v1.0.0` |
| Dependencias y configuración | `src/package.json`, `src/bun.lock`, `src/bunfig.toml`, `src/tsconfig.json`, `src/tsconfig.base.json`, `src/.gitignore`, `src/.gitattributes`, `src/.dockerignore` | producto 2.0.0 con dependencias fijadas | Versión del producto, dependencias bloqueadas y configuración de Bun y TypeScript |
| Variables de ejemplo | `src/rige.env.example` | — | Variables propias con valores ilustrativos, sin credenciales |
| Archivo de lectura (README) | `src/README.md` | — | Uso del producto y declaración de herramientas e IA |
| Manual de despliegue | `src/MANUAL.md` | — | Once secciones de la Guía 07 de comprobación de la cátedra; describe `2.0.0`; conserva los comandos de instalación, y `bun install` suma la compilación de la interfaz (VI.2) |
| Canal de integración continua | `.github/workflows/ci.yml` | — | Instalación, construcción y pruebas contra `opencode-ai@1.18.25` en las plataformas de IX.3. Suma la prueba diferencial viva y, en Ubuntu, las de extremo a extremo. Corridas exitosas n.º 43504990440 sobre `v1.0.0` y n.º 43955620014 sobre `v1.0.0+docs.1` (Anexo III, A.III.9); la de `v2.0.0`, en XIII.1 |
| Contenedor de referencia de la línea de base | `01-relevamiento/linea-base/vm/` | — | Contexto de construcción con el `Dockerfile` y los guiones que copia; entorno del oráculo y de la línea de base |

*Tabla 64. Inventario del código fuente y del despliegue. Fuente: elaboración propia sobre el árbol de `v2.0.0`.*

La licencia propia y los avisos generales, `src/LICENSE` y `src/NOTICE`, quedan fuera de la etiqueta y se agregan al publicar el repositorio tras la aprobación del TIF (VIII.1). Los avisos MIT de React se incorporan a la interfaz al compilarla en la instalación (IX.4). La prueba diferencial viva del canal se describe en VI.4.
