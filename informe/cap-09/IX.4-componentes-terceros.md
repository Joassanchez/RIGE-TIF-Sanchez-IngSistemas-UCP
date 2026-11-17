## IX.4 · Componentes de terceros

Las dependencias fijan versiones exactas y se instalan con el archivo de bloqueo. Se admiten dependencias de ejecución usadas por OpenCode en igual versión. Las Tablas 44 y 45 recogen el inventario de `v1.0.0`, revisión `606fb04` (registro de la evidencia, Anexo I, A.I.11). Las acciones y Node.js fijan solo la versión mayor; las utilidades del sistema del contenedor siguen las licencias de la distribución, sin versión individual.

| **Componente** | **Versión** | **Licencia** | **Forma de incorporación** | **Motivo de la elección** |
|---|---|---|---|---|
| Evaluador de permisos de OpenCode, seis funciones | 1.18.25 | MIT (OpenCode, 2026) | Extracción en `vendor/`, aviso MIT, firmas adaptadas, cambios y SHA-256 | Coincidencia del evaluador con OpenCode sin ejecutar el binario (Tabla 42) |
| Objetos y descripciones de agentes nativos | 1.18.25 | MIT (OpenCode, 2026) | Extracciones `agentes-nativos.ts` y `textos-agentes.ts` en `vendor/`, con aviso y SHA-256 | Las reglas nativas de cada agente forman parte de la cadena que decide un permiso; transcribirlas a mano abre divergencias con OpenCode |
| Metadatos de agentes nativos | 1.18.25 | MIT (OpenCode, 2026) | Transcripción en `valores-implicitos.ts` | Valores implícitos que OpenCode no escribe en ningún archivo y que RF-06 debe mostrar |
| `jsonc-parser` | 3.3.1 | MIT (Microsoft, s. f.-d) | Dependencia del adaptador | Analizador que determina las posiciones y los errores de análisis de OpenCode |
| Bun | 1.3.14 | Código propio MIT; JavaScriptCore LGPL-2 (Oven, s. f.-a) | Prerrequisito separado | Mismo motor con el que se compila OpenCode (IX.1.2) |
| SQLite integrado en Bun | 3.53.0, Ubuntu y Windows según README y manual | Dominio público (Hipp, s. f.) | Módulo de Bun | Integrado en Bun, sin prerrequisito adicional, con esquema creado por guion, frente a archivos sin esquema o a un motor cliente-servidor |

*Tabla 44. Componentes de terceros incorporados al producto, con versión, licencia, forma de incorporación y motivo. Fuente: elaboración propia sobre los archivos de licencia y el registro de fuentes.*

| **Componente** | **Versión** | **Licencia** | **Uso y motivo de la elección** |
|---|---|---|---|
| TypeScript | 7.0.2 | Apache-2.0 (Microsoft, s. f.-b) | Verificación de tipos y escáner de las guardas de arquitectura, sin herramientas externas |
| `@types/bun` y `bun-types` | 1.3.14 | MIT | Tipos del entorno fijado |
| `@types/node` y `undici-types` | 26.6.3 y 8.9.0 | MIT | Tipos transitivos, sin elección propia |
| checkout, setup-bun y setup-node | Mayores 5, 2 y 5 | MIT (GitHub, s. f.-e; Oven, s. f.-b; GitHub, s. f.-f) | Acciones oficiales para instalar las versiones fijadas |
| Node.js y OpenCode publicado | 22 y 1.18.25 | Node.js: código propio MIT y licencias de bibliotecas externas; OpenCode: MIT (Node.js, s. f.-a; OpenCode, 2026) | Instalación de la referencia nativa |
| Ubuntu y paquetes del contenedor | 26.04 fijada por resumen; ripgrep 15.1.0-1ubuntu1 | Licencias de la distribución | Entorno común del oráculo; ripgrep evita su descarga por OpenCode |

*Tabla 45. Componentes de terceros de desarrollo y verificación, no distribuidos con el producto. Fuente: elaboración propia sobre el archivo de bloqueo y el registro de fuentes.*

`v1.0.0` no incluye los archivos generales `LICENSE` y `NOTICE`; la copia de OpenCode conserva su licencia y avisos en `vendor/` (RNF-10). La licencia propia se agrega al publicar (VIII.1). La licencia MIT exige conservar el aviso de autoría y el texto de la licencia en las copias, como hace `vendor/` (VIII.1).
