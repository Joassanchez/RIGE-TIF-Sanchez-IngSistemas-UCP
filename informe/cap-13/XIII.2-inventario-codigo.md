## XIII.2 · Inventario del código fuente y del despliegue

La Tabla 63 ubica en el repositorio los componentes del código y del despliegue de la etiqueta `v2.0.0`.

| **Elemento** | **Ubicación en el repositorio** | **Versión** | **Contenido** |
|---|---|---|---|
| Contratos | `src/paquetes/contratos/` | `v2.0.0`; paquete 2.0.0 | Tipos y esquemas JSON compartidos y detección de posibles credenciales |
| Paquete principal | `src/paquetes/rige/` | `v2.0.0`; paquete 2.0.0 | Seis capas (dominio, adaptador de OpenCode, aplicación, infraestructura, línea de comandos y servidor web), con pruebas unitarias por capa |
| Interfaz web | `src/paquetes/ui/` | `v2.0.0`; paquete 2.0.0 | Aplicación React; la instalación la compila en `src/paquetes/rige/web/activos-ui.ts`, archivo generado fuera de Git |
| Código incorporado de OpenCode | `src/paquetes/rige/opencode/vendor/` | `v2.0.0`; OpenCode 1.18.25 | Código, licencia, avisos y procedencia (IX.4) |
| Esquemas del almacén, de la salida y de la API | `src/esquemas/salida/`, `src/esquemas/http/`, `src/paquetes/rige/infraestructura/sqlite/` | `v2.0.0`; almacén, documento y salida 2 | Contratos de las respuestas de la línea de comandos y de la API, cuya especificación OpenAPI 3.1 publica el servidor; guiones de creación del almacén |
| Herramientas de verificación y medición | `src/herramientas/` | `v2.0.0` | Guiones de comprobación, generación y medición, con la receta del contenedor de medición (IX.3) |
| Pruebas y conjunto de aceptación | `src/pruebas/` | `v2.0.0` | Niveles 2 a 4 de la pirámide de VI.5 (Tabla 35); el nivel 1 va junto al código de cada paquete y el 5, en `src/herramientas/`. 51 escenarios con su manifiesto |
| Dependencias y configuración | `src/package.json`, `src/bun.lock`, `src/bunfig.toml`, `src/tsconfig.json`, `src/tsconfig.base.json`, `src/.gitignore`, `src/.gitattributes`, `src/.dockerignore` | `v2.0.0`; producto 2.0.0 con dependencias fijadas | Versión del producto, dependencias bloqueadas y configuración de Bun y TypeScript |
| Variables de ejemplo | `src/rige.env.example` | `v2.0.0` | Variables propias con valores ilustrativos, sin credenciales |
| Licencia y avisos | `src/LICENSE`, `src/NOTICE` | `v2.0.0` | Licencia MIT propia, limitada al código, y avisos de los componentes de terceros (IX.4) |
| Presentación del repositorio | `README.md` | `v2.0.0` | Descripción, estado de versiones, estructura y licencia |
| Archivo de lectura (README) | `src/README.md` | `v2.0.0` | Uso del producto y declaración de herramientas e IA |
| Manual de despliegue | `src/MANUAL.md` | `v2.0.0` | Once secciones de la Guía 07 de comprobación de la cátedra |
| Canal de integración continua | `.github/workflows/ci.yml` | `v2.0.0` | Instalación, construcción y pruebas contra `opencode-ai@1.18.25` en las plataformas de IX.3, con la prueba diferencial viva y, en Ubuntu, las de extremo a extremo |
| Contenedor de referencia de la línea de base | `01-relevamiento/linea-base/vm/` | `v2.0.0` | Contexto de construcción con el `Dockerfile` y los guiones que copia; entorno del oráculo y de la línea de base |

*Tabla 63. Inventario del código fuente y del despliegue. Fuente: elaboración propia sobre el árbol de `v2.0.0`.*
