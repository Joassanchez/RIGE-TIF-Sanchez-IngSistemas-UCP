## IX.4 · Componentes de terceros

Las dependencias fijan versiones exactas mediante archivo de bloqueo. La política de incorporación admite en el paquete principal (`@rige/rige`) las dependencias de ejecución usadas por OpenCode en igual versión y acota las dependencias de interfaz al paquete `@rige/ui`, cuya compilación genera activos embebidos sin conexión. La Tabla 53 reúne el código atribuido, las dependencias de ejecución incorporadas al producto en la versión 2.0.0 y el entorno prerrequisito necesario para ejecutarlo (Anexo I, A.I.10). En contraste, las herramientas de compilación, tipado y verificación que quedan fuera del artefacto ejecutado (entre ellas TypeScript 7.0.2, las definiciones de tipos y `playwright-core` 1.65.2) constan en el Anexo III (A.III.11, Tabla A.III.45).

| **Componente** | **Versión** | **Licencia** | **Forma de incorporación** | **Motivo de la elección** |
|---|---|---|---|---|
| Evaluador de permisos y agentes nativos de OpenCode | 1.18.25 | MIT (OpenCode, 2026) | Copia atribuida en carpeta de terceros, con aviso MIT y verificación de integridad por SHA-256 | Coincidencia exacta del evaluador y de las reglas nativas con OpenCode sin ejecutar el binario (Anexo III, Tabla A.III.44) |
| Metadatos de agentes nativos | 1.18.25 | MIT (OpenCode, 2026) | Transcripción tipada dentro del adaptador | Valores implícitos definidos en el código fuente de OpenCode (ausentes de los archivos de configuración del usuario) que RF-06 debe mostrar |
| `jsonc-parser` | 3.3.1 | MIT (Microsoft, s. f.-b) | Dependencia del adaptador de OpenCode en `@rige/rige` | Analizador que determina las posiciones y los errores de análisis de OpenCode |
| `react` y `react-dom`[^1] | 19.3.1 | MIT (Meta Platforms, s. f.) | Dependencia de `@rige/ui`, compilada en activos embebidos sin conexión | Interfaz local reactiva y mantenible frente a DOM manual y HTML sin JavaScript (IX.1.2); habilitada fuera de la regla de dependencias usadas por OpenCode solo en `@rige/ui` (Anexo III, D-81) |
| Bun | 1.3.14 | Código propio MIT; JavaScriptCore LGPL-2 (Oven, s. f.-a) | Prerrequisito separado (instalado por el usuario) | Mismo motor con el que se compila OpenCode (IX.1.2) |
| SQLite integrado en Bun | 3.53.0 | Dominio público (Hipp, s. f.) | Módulo integrado en el entorno de ejecución | Motor embebido sin prerrequisito adicional (IX.1.3) |

*Tabla 53. Componentes de terceros de ejecución y entorno prerrequisito de RIGE, con versión, licencia, forma de incorporación y motivo. Fuente: elaboración propia sobre los archivos de licencia y el registro de fuentes.*

Bun se instala por separado como prerrequisito y queda fuera de la distribución de RIGE. Como Bun no se redistribuye, la licencia LGPL-2 de JavaScriptCore no impone obligaciones de distribución al producto. En la entrega técnica actual, la atribución exigida por RNF-10 se cumple con la carpeta atribuida de OpenCode, que conserva el aviso de autoría y el texto MIT. La raíz del proyecto carece todavía de archivo de licencia y de avisos; ambos se incorporan al publicar (VIII.1). La compilación de la interfaz antepone al código generado los avisos MIT de `react`, `react-dom` y `scheduler`, que viajan dentro de RIGE. `jsonc-parser` conserva su licencia en el árbol de instalación. Los avisos de React y el de `jsonc-parser` se consolidan en el archivo de avisos al publicar.

[^1]: `react-dom` 19.3.1 incorpora como dependencia transitiva interna `scheduler` 0.28.0, también bajo licencia MIT.
