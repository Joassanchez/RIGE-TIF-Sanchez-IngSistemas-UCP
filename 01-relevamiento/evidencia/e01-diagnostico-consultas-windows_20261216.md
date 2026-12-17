# E-01 · Diagnóstico de las consultas de la línea de comandos en Windows · 16/12/2026

Medición del ingeniero (Claude Code, Opus 5.5), por pedido del autor durante el repaso del Cap. XI. Diagnóstico sin umbral: Windows 11 no es la plataforma de referencia de RNF-07 (Anexo III, D-20). Sirve para comparar consultas entre sí en la misma máquina, no para contrastar la ventana de 2000 ms.

## Pregunta

La prueba de los diez (`medir:rnf07 --escala`) mide cuatro consultas en la serie de tamaño (`valores`, `permiso`, `hallazgos`, `permiso --explicar`) y solo `hallazgos` en la serie de reglas (`src/herramientas/medir-rnf07.ts:37`). La herramienta `--tiempos` separa la lectura del resto: su etapa «resolución» incluye la resolución común de la configuración y el trabajo propio de cada consulta (`src/paquetes/rige/cli/ejecutar.ts:337-338`). El diagnóstico responde si el costo de `hallazgos` con 10 000 reglas está en la resolución común (todas las consultas cederían) o en la detección propia de `hallazgos`, y mide las consultas que la prueba de los diez deja fuera.

## Condiciones

| Campo | Valor |
|---|---|
| Revisión | Commit `a23d55f` más el árbol de trabajo (cambios sin commitear en `src/`: `MANUAL.md`, `README.md`, `resoluciones.ts`, `resoluciones.test.ts`, `vendor/AVISOS.md`, `vendor/PROCEDENCIA.md`, `LICENSE`, `NOTICE`) |
| Plataforma | Windows 11, Bun 1.3.14, invocación directa de `paquetes/rige/arranque.ts` con `--json --tiempos` |
| Entorno | `env -i` con `HOME`, `USERPROFILE`, `LOCALAPPDATA`, `APPDATA`, `XDG_*` y `RIGE_ALMACEN` en un temporal; `PATH` con una instalación falsa de `opencode-ai` 1.18.25 (`pruebas/utilidades/instalacion-opencode.ts`), Bun y `System32`; sin variables `OPENCODE_*` ni `GIT_*`. RIGE emite la advertencia `ejecutable-no-encontrado` (la instalación falsa no es ejecutable) y responde con código 0 |
| Escenarios | Generados con `herramientas/generar-escala.ts` en un temporal: `generarReglas` con 1000 y 10 000 reglas (un archivo, un agente `agent-1`, sujeto `read`), y `openchamber-doble` copiado y multiplicado por 10 con `multiplicarEscenario` (32 y 311 archivos) |
| Carga del anfitrión | Sin controlar |
| Valor informado | Tiempo interno que imprime `--tiempos` (sin el arranque de Bun) |

## Serie de reglas (etapa «resolución», ms)

| Consulta | 1000 reglas | 10 000 reglas (corrida 1 / 2) |
|---|---:|---:|
| `valores --agente agent-1` | 10,7 | 56,4 / 55,2 |
| `permiso --agente agent-1 --sujeto read --objetivo documentos/archivo-N.txt` | 17,6 | 108,6 / 106,9 |
| `reglas --agente agent-1` | 18,3 | 91,7 / 80,4 |
| `hallazgos` | 236,1 | 21 973,6 (una corrida) |

Tiempo interno total con 10 000 reglas: `valores` 113 a 133 ms, `permiso` 155 a 164 ms, `reglas` 138 a 151 ms y `hallazgos` 22 021 ms.

**Resultado.** La resolución común crece en forma lineal (×5 a ×6 de 1000 a 10 000 reglas) y queda debajo de 0,2 s. El costo de `hallazgos` corresponde a su trabajo propio (×93), compatible con la detección de reglas sin efecto, que compara cada regla con las posteriores (`src/paquetes/rige/dominio/hallazgos/detectar.ts:117`).

## Serie de tamaño (tiempo interno total, peor de tres corridas, ms)

Agente `build` donde la consulta lo exige.

| Consulta | 32 archivos | 311 archivos |
|---|---:|---:|
| `agentes` | 45,8 | 110,8 |
| `entradas` | 17,0 | 73,0 |
| `reglas --agente build` | 24,7 | 108,6 |
| `permiso --agente build --sujeto read --objetivo src/x.ts` | 21,3 | 85,8 |
| `valores --agente build --clave model` | 19,4 | 82,8 |
| `hallazgos --explicar` | 24,0 | 96,1 |

**Resultado.** Ninguna consulta supera 0,12 s con 311 archivos.

## Fuera del diagnóstico

`comparar`, `recientes` y la interfaz web leen el almacén: corresponden a E-02. No se repitió la medición en el contenedor de referencia: la diferencia entre `hallazgos` y las demás consultas es de dos órdenes de magnitud.
