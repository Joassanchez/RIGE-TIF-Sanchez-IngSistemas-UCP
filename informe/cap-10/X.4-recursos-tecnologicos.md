## X.4 · Recursos tecnológicos

La incorporación del evaluador se fundamenta en I.3.5. La Tabla 63 justifica las asignaciones y los descartes, con la deliberación en el Anexo III, D-42 a D-49 y D-56. El inventario de componentes y licencias de ejecución y desarrollo corresponde a IX.4.

| **Componente** | **Elección y motivo** | **Licencia y versión** | **Alternativa evaluada** | **Criterio de descarte** |
|----------------|----------------------|------------------------|--------------------------|--------------------------|
| Lenguaje | TypeScript, incorpora el evaluador | Apache 2.0; 7.0.2 (Microsoft, s. f.-c) | Python, Go, Rust; TypeScript 5.8.2 | Otros lenguajes exigen portarlo; se prioriza la línea 7 estable con la que OpenCode verifica tipos |
| Ejecución | Bun, mismo motor que el oráculo | 1.3.14; código propio MIT, JavaScriptCore LGPL-2; prerrequisito separado (Oven, s. f.-a) | Node.js 24.21.0; Bun 1.4.2 | Cambian el motor respecto del oráculo |
| Persistencia | SQLite embebido, esquema por guion | Dominio público; integrado en Bun 1.3.14 (Hipp, s. f.) | PostgreSQL; archivos | PostgreSQL agrega servicio y credenciales; los archivos incumplen la exigencia de motor con esquema por guion |
| Permisos | Funciones puras copiadas y atribuidas, firmas adaptadas; reglas nativas como datos | MIT, «Copyright (c) 2025 opencode»; 1.18.25 | Paquete publicado; binario | El paquete hace frágil el acceso al módulo interno; el binario confunde producto y oráculo |
| Interfaz humana | Web local servida por el propio proceso en `127.0.0.1`, sin marco de trabajo | MIT de RIGE al publicar; 1.0.0 | Aplicación de escritorio; solo línea de comandos | El escritorio agrega empaquetado y prerrequisitos sin responder en una dirección; la línea de comandos sola carece del formulario y la vista exigidos (Anexo III, D-43) |
| Oráculo y medición | OpenCode, referencia ejecutable y medición con agentes | MIT; versión fija de OpenCode (1.18.25) (OpenCode, 2026) | Referencias escritas desde la documentación | La documentación describe un mecanismo incompleto, sin ejecución (apartado I.1.1; Anexo I, A.I.3) |
| Entorno Linux | Ubuntu 26.04 en contenedor, aislamiento reproducible | Ubuntu: licencias libres de la distribución (IX.4); Docker Desktop 4.90.0, gratuito personal y educativo; WSL 2.7.10, componente de Windows (Docker, Inc., s. f.; Microsoft, s. f.-d) | WSL dedicado; máquina virtual; arranque dual | Aislamiento por configuración; virtualización adicional; reparticionado del único equipo, respectivamente |
| Repositorio e integración continua | GitHub y Actions, servicio exigido por la consigna sobre el repositorio existente | GitHub Free; `ubuntu-26.04` y `windows-latest`, que sigue la imagen vigente de GitHub (GitHub, s. f.-d) | GitLab CI | Exige replicar el repositorio sin aportar capacidad |
| Gestión | Trello, tablero exigido por la consigna | Servicio web, plan gratuito (Atlassian, s. f.) | GitHub Projects | Se conserva el tablero creado el 30/09/2026 y poblado con las tareas de las iteraciones |
| Revisión y contraste | Claude Code sobre Claude Pro, revisión cruzada | 2.1.286 (Anthropic, 2026); términos de uso no consignados en la bibliografía | Asistente único para escritura y revisión | Pierde el contraste con otro modelo |
| Código y consultas | Codex, `gpt-6.1-sol`, sobre ChatGPT Plus, apoyo verificado | 0.159.3; Apache-2.0 (OpenAI, 2026) | Uso por API con tope de gasto | La API vuelve variable el costo y obliga a recortar la medición por presupuesto (Anexo III, D-48) |
| Figuras | matplotlib, reproducción por guion | 3.11.2; licencia basada en PSF (Matplotlib Development Team, s. f.) | Planilla de cálculo; Mermaid | Se priorizan los guiones de armado en Python sin navegador |

*Tabla 63. Recursos tecnológicos del proyecto. Fuente: elaboración propia sobre las decisiones del Anexo III y los componentes de IX.4.*

La dependencia de ejecución `jsonc-parser` 3.3.1 y los tipos `@types/bun` 1.3.14 se detallan en IX.4. Node.js 22 instala OpenCode 1.18.25 en el trabajo `referencia-nativa` del canal; las acciones y sus licencias constan en ese inventario.

GitHub publica las condiciones de facturación de Actions para repositorios públicos y privados de GitHub Free, consultadas el 28/09/2026 (GitHub, s. f.-c). El plan contempla USD 12 mensuales, equivalentes a 2000 minutos Linux a USD 0,006 por minuto; Windows cuesta USD 0,010 por minuto. El costo cero supone que alcanza la cuota gratuita, sin estimación de minutos por corrida ni consumo registrado.

La función y los artefactos afectados por las herramientas auxiliares se declaran en el archivo de lectura de `v1.0.0` y en la bitácora.
