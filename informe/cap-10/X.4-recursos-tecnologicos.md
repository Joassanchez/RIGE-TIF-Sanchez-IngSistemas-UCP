## X.4 · Recursos tecnológicos

La pila adopta TypeScript `7.0.2`, Bun `1.3.14` (SQLite `3.53.0` integrado), copia atribuida en `vendor/` de OpenCode `1.18.25` y web local en `127.0.0.1` sin marco de trabajo (I.3.5; Anexo III, D-42 a D-49 y D-56). El entorno Linux usa Ubuntu `26.04` en Docker Desktop sobre WSL 2. La entrega y gestión emplean GitHub Actions (`ubuntu-26.04` y `windows-latest`), Trello, `matplotlib`, Claude Code (Claude Pro) y Codex (`gpt-6.1-sol` sobre ChatGPT Plus).

El detalle de versiones, licencias y descartes consta en el Anexo III, A.III.11 (Tabla A.III.46); `jsonc-parser` `3.3.1` integra el inventario de ejecución en IX.4, mientras `@types/bun` `1.3.14` y Node.js `22` constan entre los componentes de desarrollo y verificación no distribuidos en el Anexo III, A.III.11 (Tabla A.III.45).

GitHub publica las condiciones de facturación de Actions para repositorios públicos y privados de GitHub Free, consultadas el 28/09/2026 (GitHub, s. f.-c). El plan contempla USD 12 mensuales, equivalentes a 2000 minutos Linux a USD 0,006 por minuto; Windows cuesta USD 0,010 por minuto. El costo cero supone que alcanza la cuota gratuita, sin estimación de minutos por corrida ni consumo registrado. La función y los artefactos afectados por las herramientas auxiliares se declaran en el archivo de lectura de `v1.0.0` y en la bitácora.
