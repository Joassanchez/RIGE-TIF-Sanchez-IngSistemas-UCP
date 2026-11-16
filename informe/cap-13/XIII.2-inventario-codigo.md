## XIII.2 · Inventario del código fuente y del despliegue

La Tabla 59 ubica los componentes de la entrega identificada en XIII.1.

| Elemento | Ubicación en el repositorio | Etiqueta y versión | Contenido |
|---|---|---|---|
| Núcleo, adaptador e interfaces | `src/paquetes/nucleo/`, `src/paquetes/opencode/`, `src/paquetes/rige/` | `v1.0.0+docs.1`; paquetes 1.0.0 | Resolución, adaptación de OpenCode e interfaces de línea de comandos y web local |
| Código incorporado de OpenCode | `src/paquetes/opencode/vendor/` | `v1.0.0+docs.1`; OpenCode 1.18.25 | Código, licencia, avisos y procedencia (IX.4) |
| Esquemas del almacén y de la salida | `src/esquemas/almacen/`, `src/esquemas/salida/` | `v1.0.0+docs.1`; almacén 2, documento 2, salida 2 | Creación y actualización del almacén; contratos de las respuestas |
| Herramientas de verificación y medición | `src/herramientas/` | `v1.0.0+docs.1` | Guiones de comprobación, generación y medición |
| Pruebas y conjunto de aceptación | `src/pruebas/` | `v1.0.0+docs.1` | Escenarios, `src/pruebas/escenarios/MANIFIESTO.json`, referencia regenerada `src/pruebas/escenarios/v2-ruta-bloqueo/REFERENCIA.json` y cobertura; resultados en VI.5 |
| Dependencias y configuración | `src/package.json`, `src/bun.lock`, `src/bunfig.toml`, `src/tsconfig.json`, `src/tsconfig.base.json`, `src/.gitignore`, `src/.gitattributes` | `v1.0.0+docs.1`; producto 1.0.0; dependencias fijadas en `package.json` y `bun.lock` | Versión del producto, dependencias bloqueadas y configuración de Bun y TypeScript |
| Variables de ejemplo | `src/rige.env.example` | `v1.0.0+docs.1` | Variables propias con valores ilustrativos, sin credenciales |
| Archivo de lectura | `src/README.md` | `v1.0.0+docs.1` | Uso del producto y declaración de herramientas e IA |
| Manual de despliegue | `src/MANUAL.md` | `v1.0.0+docs.1` | Once secciones de la Guía 07; carga como `AE4_Sanchez_Manual.pdf`, copia exacta del archivo de la etiqueta |
| Canal de integración continua | `.github/workflows/ci.yml` | `v1.0.0+docs.1` | Instalación, construcción y pruebas en las plataformas descritas en IX.3 |
| Contenedor de referencia de la línea de base | `01-relevamiento/linea-base/vm/` | `v1.0.0+docs.1` | Contexto de construcción con el `Dockerfile` y los guiones que copia; entorno del oráculo y de la línea de base |

*Tabla 59. Inventario del código fuente y del despliegue. Fuente: elaboración propia sobre el árbol de `v1.0.0` y la revisión documental de entrega.*

La corrida exitosa del CI de `v1.0.0` (43504990440, 13/11/2026) y la de la etiqueta de entrega constan en el Anexo III, A.III.9.

Los archivos generales `LICENSE` y `NOTICE` y los componentes de terceros se tratan en VIII.1 y IX.4.
