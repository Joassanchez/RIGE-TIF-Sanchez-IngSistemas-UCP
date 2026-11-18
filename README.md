# RIGE · 1.0.0

**Plataforma local de solo lectura para resolver y explicar la configuración efectiva, los permisos y su procedencia en OpenCode 1.18.25.**

> **Etiqueta de entrega:** `v1.0.0+docs.1` (`4b014df`) · **Runtime:** Bun `1.3.14` · **Lenguaje:** TypeScript `7.0.2` · **Almacén:** SQLite `3.53.0`

**Accesos directos:** [Manual de despliegue](src/MANUAL.md) · [Guía técnica del prototipo](src/README.md) · [Informe final AE4](05-entregas/20261117_InformeAE4_Sanchez_v1.docx) · [Bitácora](00-gestion/bitacora.md)

---

## Qué problema resuelve

La configuración de un agente de programación se reparte entre múltiples archivos con distinta prioridad, variables de entorno y reglas nativas implícitas que no figuran en disco. Determinar qué rige realmente obliga a cruzar esas capas a mano.

RIGE lee la configuración **sin modificarla**, funciona **sin conexión a internet** y **nunca ejecuta OpenCode ni Git**. Responde con trazabilidad exacta (`archivo:línea:columna`):

- **Qué valor rige** en cada clave de un agente, qué entrada lo determina y qué declaraciones quedaron desplazadas.
- **Si un agente puede ejecutar una acción**, debe pedir confirmación o la tiene prohibida, y qué regla de la cadena lo decide.
- **Qué defectos tiene la configuración** en vivo: entradas ilegibles, variables indefinidas, referencias rotas, reglas tapadas sin efecto y subagentes sin uso.

---

## Capacidades principales (`RIGE 1.0.0`)

- **Descubrimiento de 8 vías de configuración (`RF-04`):** `global`, `variable-config`, `proyecto`, `directorio-opencode`, `markdown`, `variable-contenido`, `administrada` y `variable-permiso`, con huella SHA-256 y diagnóstico sintáctico.
- **Resolución determinista y procedencia (`RF-01`, `RF-03`, `RD-01`):** aplica la regla de precedencia validada y conserva las declaraciones desplazadas en orden cronológico.
- **Evaluación de permisos y reglas nativas (`RF-02`, `RF-08`, `RF-09`):** reproduce la cadena de evaluación de OpenCode 1.18.25, advierte cuando una regla del usuario flexibiliza una protección nativa y señala casos sin decisión (`bash` compuesto, rutas fuera del árbol).
- **Detección de 6 causas de hallazgos (`RF-07`):** incluye análisis formal de inclusión de reglas (`abarca`) para detectar reglas tapadas sin falsos positivos.
- **Control estricto de versión (`RF-05`):** detecta la versión de OpenCode instalada sin ejecutar el binario y rechaza versiones distintas de `1.18.25`.
- **Doble interfaz y persistencia local:** interfaz web local en `127.0.0.1`, CLI con salida JSON (`esquema: 2`) y diagnóstico de latencia por etapa (`--tiempos`), más almacenamiento SQLite auditable de las últimas 20 resoluciones por proyecto (`RF-17`).
- **Arquitectura hexagonal (`RNF-03`):** núcleo de resolución desacoplado del adaptador específico de OpenCode.

---

## Inicio rápido

Requisitos previos: **Bun `1.3.14`** y **Git** en `PATH` (Ubuntu 26.04 o Windows 11). El procedimiento completo paso a paso está en [`src/MANUAL.md`](src/MANUAL.md).

```bash
cd src
bun install --frozen-lockfile
bun run verificar   # tipo, pruebas unitarias y de aceptación (1665 pruebas)
bun run servir      # inicia la interfaz web local en 127.0.0.1
```

---

## Estado de versiones

| Etiqueta | Estado | Alcance |
|---|---|---|
| `v1.0.0+docs.1` (`4b014df`) | **Entregada (AE4)** | Versión final `RIGE 1.0.0` (14 RF y 10 RNF comprometidos; 18/18 Must del MVP; 1665 pruebas en `bun test`; CI en Ubuntu y Windows). |
| `v1.0.0` | Congelada | Código de la versión final (idéntico al de `v1.0.0+docs.1`; esta última corrige documentación y una referencia de prueba). |
| `v1` · `v2` · `v3` · `congelada` | Completadas | Iteraciones 1 a 4 del desarrollo incremental. |

---

## Estructura del repositorio

| Carpeta | Contenido |
|---|---|
| [`src/`](src/) | Código fuente de RIGE 1.0.0, suite de pruebas, `MANUAL.md`, `README.md` y contratos de salida. |
| [`informe/`](informe/) | Capítulos I–XIII, Resumen, Conclusiones, Bibliografía (APA) y Anexos del Proyecto Integrador Final. |
| [`05-entregas/`](05-entregas/) | Informes consolidados entregados (`AE2` y `AE4`). |
| [`00-gestion/`](00-gestion/) | Bitácora individual, registros de decisiones de arquitectura (`decisiones/`), estado y actas. |
| [`01-relevamiento/`](01-relevamiento/) | Evidencia de campo, validaciones con la referente y mediciones de línea base. |
| [`02-analisis/`](02-analisis/) · [`03-requisitos/`](03-requisitos/) · [`04-diseno/`](04-diseno/) | Análisis estratégico, libro de trabajo (catálogo de requisitos, entidades, reglas) y diseño. |
| [`instrumentos/`](instrumentos/) · [`tools/`](tools/) | Instrumentos de cátedra (24–40) y scripts de armado/exportación en Python + Pandoc. |

---

## Autoría y licencia

**Proyecto Integrador Final** · Ingeniería en Sistemas de Información · Universidad de la Cuenca del Plata, Sede Posadas · 2026.  
**Autor:** Joaquín Sebastián Sánchez · **Docente Titular:** PosDr. Darío Ezequiel Díaz · **Comisión:** A.

El repositorio permanece privado durante la evaluación. Se publicará bajo **licencia MIT** tras la aprobación; incorpora código de OpenCode bajo licencia MIT con su atribución correspondiente.
