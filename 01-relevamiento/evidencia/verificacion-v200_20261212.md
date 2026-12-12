# Verificación y mediciones de RIGE `2.0.0` · 12/12/2026

Corridas del ingeniero (Claude Code, Opus 5.5) por delegación del autor, al cierre de `src/`. El código es el árbol de trabajo de `src/` sobre `a0c173e`, todavía sin commit: los cambios del cierre (fichas C-01 a C-08 y sus correcciones) los commitea el autor. La etiqueta `v2.0.0` queda pendiente del autor.

## 1. Suites en Windows 11

| Corrida | Condición | Resultado |
|---|---|---|
| `bun run verificar` | Ruta normal | Código 0 (UI compilada, cinco configuraciones de tipos: la raíz y sus cuatro referencias, bundle) |
| `bun test` | Ruta normal, `RIGE_ALMACEN` temporal | 1607 aprobadas, 4 omitidas, 15 pendientes (`todo`), 0 fallidas; 1626 pruebas en 160 archivos |
| `bun test` | Unidad `R:` (`subst`) y `TEMP`/`TMP` en nombre corto 8.3 (condiciones del runner de Windows) | 1607 aprobadas, 4 omitidas, 0 fallidas (tras corregir la prueba H-5, que comparaba rutas 8.3 con rutas largas) |
| `bun run test:e2e` | Google Chrome local, sin cabeza | 8 flujos aprobados |
| `paridad-v100.test.ts` (incluida en `bun test`) | CLI congelada de `606fb04` (`src/pruebas/datos/cli-606fb04.bun.txt`, SHA-256 `5b81013934a7da9d483078ddbfcf9424907eeb9a905a0b49c940a0808ddb7b27`) | 716 de 716 consultas JSON idénticas en los 51 escenarios, normalizando solo `versionRige` |

## 2. Contenedor de referencia (Linux)

| Campo | Valor |
|---|---|
| Imagen | `rige-medicion:congelada` (`sha256:0088bbb1962b…`), la misma de la medición de `v1.0.0` (15/11/2026): base `ubuntu@sha256:da6fc2be…` (Ubuntu 26.04.1 LTS), Bun 1.3.14, strace, Node y `opencode-ai@1.18.25` |
| Código | `src/` de `2.0.0` copiado al volumen Docker `rige-2-0-0`, con las dependencias instaladas en Windows (JavaScript puro) y sus enlaces reescritos a `/trabajo`. `bun install` dentro del contenedor no es posible en este equipo: TLS interceptado (`UNABLE_TO_VERIFY_LEAF_SIGNATURE`) |
| Receta versionada | `src/herramientas/contenedor-medicion/Dockerfile` reproduce la imagen; su construcción local falla por el mismo TLS interceptado al descargar Bun |
| Equipo | Docker Desktop sobre WSL 2, el mismo equipo de las mediciones anteriores |

### RNF-07 CA-1 (`bun run --silent medir:rnf07 --estricto`, `--network none`)

| Consulta | Etapa | Mínimo (ms) | Mediana (ms) | Peor (ms) |
|---|---|---:|---:|---:|
| `valores` | invocación completa | 55,037 | 59,415 | **101,048** |
| `valores` | total interno | 11,897 | 13,853 | 38,782 |
| `permiso` | invocación completa | 55,813 | 59,398 | **65,955** |
| `permiso` | total interno | 13,927 | 15,335 | 19,440 |

**Cumple RNF-07 CA-1**: peor caso 101,05 ms frente a 2000 ms. En `v1.0.0` (15/11): 87,41 ms y 79,24 ms. Salida: `rnf07-medicion-contenedor-v200_20261212.txt`.

### E-01, prueba de los diez (`medir:rnf07 --escala`, `--network none`)

Commit informado por la herramienta: `a0c173e` (más el árbol de trabajo). Resultado completo: `e01-escala-contenedor-v200_20261212.json`.

| Serie | Cantidad | Archivos | Consulta | Mediana (ms) | Peor (ms) | Cociente mediana / peor |
|---|---:|---:|---|---:|---:|---|
| tamaño | 1 | 32 | `valores` | 58,4 | 65,8 | — |
| tamaño | 10 | 311 | `valores` | 80,4 | 114,1 | 1,38 / 1,73 |
| tamaño | 10 | 311 | `permiso` | 81,8 | 93,7 | 1,40 / 1,53 |
| tamaño | 10 | 311 | `hallazgos` | 88,3 | 147,2 | 1,41 / 1,95 |
| tamaño | 10 | 311 | `permiso --explicar` | 79,7 | 91,9 | 1,33 / 1,39 |
| reglas | 1000 | 1 | `hallazgos` | 281,3 | 299,2 | 4,40 / 4,55 (frente a 100) |
| reglas | 10000 | 1 | `hallazgos` | 23166,3 | 23454,2 | 82,35 / 78,40 (frente a 1000) |

Con diez veces más archivos, todas las consultas quedan debajo de 2000 ms y el cociente en 1,95 o menos, frente al umbral de 10: **E-01 persevera sin caché por resumen de entradas sobre `2.0.0`**. Con reglas, el crecimiento sigue superlineal (×82 entre 1000 y 10 000), como en `v1.0.0` (×85; 29 247 ms con 10 000 reglas en el antecedente del 05/11).

### RNF-05 (`herramientas/sin-red.md`)

| Paso | Red | Resultado |
|---|---|---|
| 1. Referencia | `bridge` | 266 subcomandos en 51 escenarios; 253 con código 0 y 13 con código 1 esperado (`rnf05-sin-red-referencia-v200_20261212.json`) |
| 2. Comparación (CA-2) | `none` | `bun run sin-red --comparar`: código 0, **sin diferencias en los 266 subcomandos** |
| 3. Monitor (CA-1) | `none`, `strace` | En los 39 escenarios sin códigos distintos de 0 (205 subcomandos): **`connect`, `sendto` y `sendmsg` en 0** en todas las familias (IPv4 e IPv6 externos y de bucle local, Unix, netlink, otras e indeterminadas). El modo `--strace` sigue deteniéndose ante los 13 subcomandos con código 1 esperado (mismo límite que en `v1.0.0`) |
| 4. Suite | `none`, `CI=true` | `pruebas/aceptacion/RNF-05.test.ts`: 8 aprobadas, 0 fallidas |

**Cumple CA-1 y CA-2 en Linux sobre `2.0.0`.**

### Suite completa en Linux (`--network none`, `CI=true`, `.github` montado)

1598 aprobadas, 3 omitidas, 23 pendientes, 3 fallidas. Las tres fallas son T0-04 (los `tsconfig` detectan errores): el `typescript` 7.0.2 copiado trae solo el binario nativo de Windows; en la CI, `bun install` instala el de Linux. El chequeo de tipos pasa en Windows (`verificar` en 0). Esta corrida detectó un defecto real que la CI de Ubuntu habría mostrado (T3-03 R-6: la prueba exigía que la API JSON no informara la ruta `<script>.md`, que Windows no puede crear); quedó corregido antes de esta corrida.

## Cobertura del catálogo (Windows 11, 12/12/2026, sobre `fb25c4a`)

`bun run cobertura`: 0 errores; 70 criterios de 24 requisitos (sin RF-13, RF-14 ni RF-15), 23 auxiliares, 93 ítems y 51 escenarios del manifiesto, sin retiros. Mismo resultado que en `v1.0.0` (13/11/2026).
