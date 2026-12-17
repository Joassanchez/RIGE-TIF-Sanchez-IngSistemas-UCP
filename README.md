# RIGE · 2.0.0

**Plataforma local de solo lectura que resuelve y explica la configuración efectiva, los permisos y su procedencia en OpenCode 1.18.25.**

Etiqueta de entrega: `v2.0.0` · Bun `1.3.14` · TypeScript `7.0.2` · React `19.3.1` · SQLite `3.53.0`

**Documentos:** [Manual de despliegue](src/MANUAL.md) · [Archivo de lectura del código](src/README.md) · [Referencia de la CLI, la API y los límites](src/REFERENCIA.md) · [Informe (fuentes)](informe/) · [Entregas](05-entregas/)

## Qué resuelve

La configuración de un agente de OpenCode se reparte entre archivos con distinta prioridad, variables de entorno y reglas nativas que no figuran en disco. RIGE la lee **sin modificarla**, **sin red** y **sin ejecutar OpenCode ni Git**, y responde con la ubicación exacta (`archivo:línea:columna`):

- **qué valor rige** en cada clave de un agente, qué declaración lo determina y cuáles quedaron desplazadas;
- **si un agente puede ejecutar una acción**, debe pedir confirmación o la tiene prohibida, y qué regla lo decide;
- **qué defectos tiene la configuración**: entradas ilegibles, variables indefinidas, referencias rotas, reglas tapadas y subagentes sin uso.

Se usa por línea de comandos (`rige`) o por una aplicación web local en `127.0.0.1`, y guarda los análisis en un almacén SQLite propio.

## Inicio rápido

Requisitos: Git y Bun `1.3.14`, en Ubuntu 26.04 o Windows 11. El procedimiento completo, con la salida esperada de cada paso, está en el [manual de despliegue](src/MANUAL.md).

```bash
git clone https://github.com/Joassanchez/RIGE-TIF-Sanchez-IngSistemas-UCP.git
cd RIGE-TIF-Sanchez-IngSistemas-UCP
git checkout v2.0.0
cd src
bun install --frozen-lockfile   # instala las dependencias y compila la interfaz web
bun run esquema                 # crea el almacén SQLite
bun run servir                  # abre la interfaz en http://127.0.0.1:4747
```

Comprobaciones: `bun run verificar` (tipos, compilación de la interfaz y ensamblado) y `bun test` (suite completa).

## Versiones

| Etiqueta | Estado | Alcance |
|---|---|---|
| `v2.0.0` | **Entrega final** | API JSON local y aplicación web en React; tres paquetes y seis capas. La salida JSON de la CLI es idéntica a la de `v1.0.0` salvo el número de versión (716 de 716 consultas) |
| `v1.0.0+ci.1` | Antecedente | `v1.0.0` con la prueba diferencial permanente en CI, sin cambios en `src/paquetes/` |
| `v1.0.0+docs.1` | Entrega AE4 de `1.0.0` | Mismo código que `v1.0.0`, con la documentación corregida. Sobre ella se hicieron la medición final y la prueba del manual por un tercero |
| `v1.0.0` | Congelada | Código de RIGE 1.0.0: 14 RF y 10 RNF comprometidos, 18 de 18 requisitos Must |
| `v1` · `v2` · `v3` | Completadas | Iteraciones 1, 2 y 3 del desarrollo incremental (`v1`: prototipo de la AE2) |

## Estructura del repositorio

| Carpeta | Contenido |
|---|---|
| [`src/`](src/) | Código de RIGE, pruebas, manual de despliegue, contratos de salida, `LICENSE` y `NOTICE` |
| [`informe/`](informe/) | Informe del Proyecto Integrador Final: Resumen, Capítulos I a XIII, Conclusiones, Bibliografía y Anexos |
| [`05-entregas/`](05-entregas/) | Informes generados y entregados |
| [`00-gestion/`](00-gestion/) | Decisiones de arquitectura (`decisiones/`), estado, pendientes y Anexo III |
| [`01-relevamiento/`](01-relevamiento/) | Evidencia, registro de fuentes, validación con la referente y línea de base |
| [`02-analisis/`](02-analisis/) | Instrumentos 32 y 33 generados |
| [`03-requisitos/`](03-requisitos/) | Libro de trabajo: catálogo de requisitos, trazabilidad, entidades, reglas y glosario |
| [`instrumentos/`](instrumentos/) | Fuente de los instrumentos de la cátedra |
| [`tools/`](tools/) | `sensibilidad_matriz.py`: análisis de sensibilidad de las matrices ponderadas de ADR-109, ADR-118 y ADR-119 |

## Autoría y licencia

Proyecto Integrador Final · Ingeniería en Sistemas de Información · Universidad de la Cuenca del Plata, Sede Posadas · 2026.
**Autor:** Joaquín Sebastián Sánchez · **Docente Titular:** PosDr. Darío Ezequiel Díaz · **Comisión:** A.

El código de `src/` se distribuye bajo licencia MIT ([`src/LICENSE`](src/LICENSE)); los avisos de terceros, incluido el código incorporado de OpenCode (MIT), están en [`src/NOTICE`](src/NOTICE). La licencia no alcanza al informe ni a la documentación del proyecto. El repositorio permanece privado durante la evaluación.
