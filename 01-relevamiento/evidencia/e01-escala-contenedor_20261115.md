# E-01 · Escala de RIGE en el contenedor de referencia sobre `v1.0.0` · 15/11/2026

Medición del ingeniero (Claude Code, Opus 5.5), por delegación del autor. Repite `e01-escala-contenedor_20261105.md`, hecha sobre `c9b6746`.

| Campo | Valor |
|---|---|
| Revisión | `v1.0.0`, commit `606fb04` (el modo `--escala` lo lee con `git rev-parse`; se copió el `.git` de un clon local de la etiqueta al volumen `cob-v1-0-0`) |
| Imagen y red | `rige-medicion:congelada`, Bun 1.3.14, `--network none` |
| Comando | `bun run --silent medir:rnf07 --escala --salida …`: código 0. Salida: `e01-escala-contenedor_20261115.json` |

## Serie de tamaño (10 corridas por consulta, invocación completa, ms)

| Archivos | Consulta | Mínimo | Mediana | Peor | Cociente de mediana | Cociente de peor |
|---|---|---:|---:|---:|---:|---:|
| 32 | `valores` | 72,763 | 76,317 | 83,035 | | |
| 32 | `permiso` | 73,710 | 78,971 | 86,520 | | |
| 32 | `hallazgos` | 76,207 | 80,321 | 85,573 | | |
| 32 | `permiso --explicar` | 75,539 | 79,245 | 83,594 | | |
| 311 | `valores` | 124,199 | 129,714 | 134,597 | 1,700 | 1,621 |
| 311 | `permiso` | 130,779 | 133,613 | 141,069 | 1,692 | 1,630 |
| 311 | `hallazgos` | 137,630 | 145,167 | 154,596 | 1,807 | 1,807 |
| 311 | `permiso --explicar` | 133,181 | 137,846 | 168,854 | 1,739 | 2,020 |

**Resultado de E-01 sin cambios.** (a) Las cuatro consultas quedan debajo de 2000 ms. (b) El cociente queda en 2,02 o menos, frente al umbral de 10. Se persevera sin caché.

## Serie de reglas de `hallazgos` (10 corridas, invocación completa, ms)

| Reglas | Mediana | Peor | Cociente de peor |
|---:|---:|---:|---:|
| 10 | 73,834 | 80,852 | |
| 100 | 86,816 | 89,528 | 1,107 |
| 1000 | 499,498 | 527,205 | 5,889 |
| 10000 | 39919,602 | 62214,474 | 118,008 |

## Comparación con la corrida anterior (`c9b6746`, 05/11/2026)

| Medida | `c9b6746` | `v1.0.0` |
|---|---:|---:|
| Mediana de `valores`, 32 archivos | 44,441 | 76,317 |
| Peor con 311 archivos (máximo de las cuatro consultas) | 107,980 | 168,854 |
| Cociente de peor máximo | 2,149 | 2,020 |
| `hallazgos`, 1000 reglas, peor | 360,317 | 527,205 |
| `hallazgos`, 10000 reglas, mediana | 29247,399 | 39919,602 |

`v1.0.0` tarda entre 1,4 y 1,7 veces más en términos absolutos que `c9b6746`, con el mismo comportamiento de escala. No se repitió la sonda del cruce de 2000 ms (exploratoria, entre 2500 y 3000 reglas el 05/11); con 1000 reglas el peor caso es 527 ms y con 10000, 62 s.

**Corrida descartada.** Una primera corrida sobre el clon montado desde Windows dio tiempos de 4 a 7 veces mayores por la lectura a través del montaje; se conserva fuera del repositorio como `escala-montaje-windows.*` y no se usa.
