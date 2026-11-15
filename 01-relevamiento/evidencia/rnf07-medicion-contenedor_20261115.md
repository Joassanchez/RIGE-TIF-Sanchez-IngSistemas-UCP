# RNF-07 · Medición de RIGE en el contenedor de referencia sobre `v1.0.0` · 15/11/2026

Medición del ingeniero (Claude Code, Opus 5.5), por delegación del autor, bajo las condiciones de RNF-07 CA-1. Repite `rnf07-medicion-contenedor_20261104.md`, hecha sobre `congelada`.

| Campo | Valor |
|---|---|
| Revisión | `v1.0.0`, commit `606fb04cad2b4656ad6d7633d1703d21e11241c4`, extraída con `git archive` en el volumen Docker `cob-v1-0-0` |
| Imagen | `rige-medicion:congelada` (`sha256:0088bbb1962b…`), base `ubuntu@sha256:da6fc2be…` que fija el CA-1, Bun 1.3.14 |
| Red | Desactivada (`--network none`) |
| Escenario | `openchamber-doble`: 32 archivos de configuración |
| Comando | `bun run --silent medir:rnf07 --estricto`: código 0 |
| Protocolo | Diez corridas consecutivas por consulta, cada una un subproceso completo |

| Consulta | Etapa | Mínimo (ms) | Mediana (ms) | Peor (ms) |
|---|---|---:|---:|---:|
| `valores` | invocación completa | 68,713 | 71,235 | **87,410** |
| `valores` | total interno | 14,335 | 16,025 | 22,677 |
| `permiso` | invocación completa | 67,857 | 73,698 | **79,239** |
| `permiso` | total interno | 16,425 | 18,501 | 21,166 |

**Resultado: cumple RNF-07 CA-1**, con el peor caso en 87,41 ms frente al límite de 2000 ms.

**Comparación con la corrida anterior.** `congelada` (04/11/2026): peor caso de 147,82 ms en `valores` y 74,41 ms en `permiso`. `v1.0.0`: 87,41 ms y 79,24 ms.

El umbral de 2 s sigue en revisión con la referente (VER-03). Salida completa: `C:/Users/Joa/rnf-v1.0.0-20261115/rnf07.txt`.
