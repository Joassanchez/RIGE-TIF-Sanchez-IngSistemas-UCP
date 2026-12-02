## IX.4 · Componentes de terceros

Las dependencias fijan versiones exactas y se instalan con el archivo de bloqueo. Se admiten dependencias de ejecución usadas por OpenCode en igual versión. La Tabla 46 recoge el inventario de componentes incorporados al producto en `v1.0.0` (revisión `606fb04`, Anexo I, A.I.10), mientras el Anexo III (A.III.11, Tabla A.III.45) lista los componentes de desarrollo y verificación no distribuidos.

| **Componente** | **Versión** | **Licencia** | **Forma de incorporación** | **Motivo de la elección** |
|---|---|---|---|---|
| Evaluador de permisos de OpenCode, seis funciones | 1.18.25 | MIT (OpenCode, 2026) | Extracción en `vendor/`, aviso MIT, firmas adaptadas, cambios y SHA-256 | Coincidencia del evaluador con OpenCode sin ejecutar el binario (Anexo III, Tabla A.III.44) |
| Objetos y descripciones de agentes nativos | 1.18.25 | MIT (OpenCode, 2026) | Extracciones `agentes-nativos.ts` y `textos-agentes.ts` en `vendor/`, con cabecera de aviso MIT y SHA-256 en `PROCEDENCIA.md` | Las reglas nativas de cada agente forman parte de la cadena que decide un permiso; transcribirlas a mano abre divergencias con OpenCode |
| Metadatos de agentes nativos | 1.18.25 | MIT (OpenCode, 2026) | Transcripción en `valores-implicitos.ts` | Valores implícitos ausentes de los archivos de OpenCode que RF-06 debe mostrar |
| `jsonc-parser` | 3.3.1 | MIT (Microsoft, s. f.-b) | Dependencia del adaptador | Analizador que determina las posiciones y los errores de análisis de OpenCode |
| Bun | 1.3.14 | Código propio MIT; JavaScriptCore LGPL-2 (Oven, s. f.-a) | Prerrequisito separado | Mismo motor con el que se compila OpenCode (IX.1.2) |
| SQLite integrado en Bun | 3.53.0, Ubuntu y Windows según README y manual | Dominio público (Hipp, s. f.) | Módulo de Bun | Integrado en Bun, sin prerrequisito adicional, con esquema creado por guion, frente a archivos sin esquema o a un motor cliente-servidor |

*Tabla 46. Componentes de terceros incorporados al producto, con versión, licencia, forma de incorporación y motivo. Fuente: elaboración propia sobre los archivos de licencia y el registro de fuentes.*

`v1.0.0` excluye los archivos generales `LICENSE` y `NOTICE`; la copia de OpenCode conserva su licencia y avisos en `vendor/` (RNF-10). La licencia propia se agrega al publicar (VIII.1). La licencia MIT exige conservar el aviso de autoría y el texto de la licencia en las copias, como hace `vendor/` (VIII.1).
