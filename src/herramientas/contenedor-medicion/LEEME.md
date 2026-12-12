# Contenedor de medición de RNF-07 y RNF-05

`Dockerfile` reproduce la receta con la que se armó, sin Dockerfile, la imagen
`rige-medicion:congelada` (`sha256:0088bbb1962b…`) usada en la medición de
`v1.0.0` (`01-relevamiento/evidencia/rnf07-medicion-contenedor_20261104.md` y
`_20261115.md`). La única diferencia es la entrada de la fuente: antes un `tar`
por la entrada estándar; ahora `COPY` con el contexto de construcción en `src/`.
`src/.dockerignore` excluye `node_modules`, `paquetes/rige/web/activos-ui.ts`
(lo regenera el `postinstall`), `rige.env` y `*.tsbuildinfo`.

## Versiones

| Componente | Fijación |
|---|---|
| Base | `ubuntu@sha256:da6fc2be547864451aa253836dd926da33623312df4a9a243e35dc877c378a78` (Ubuntu 26.04.1 LTS) |
| Bun | 1.3.14, binario `bun-linux-x64.zip` de la versión publicada |
| OpenCode | `opencode-ai@1.18.25`, con `npm install -g` |
| Paquetes de `apt` | **Sin fijar**: `ca-certificates`, `curl`, `unzip`, `git`, `strace`, `nodejs` y `npm` toman la versión de Ubuntu 26.04 al construir |
| Dependencias de RIGE | `bun.lock`, con `bun install --frozen-lockfile` |

## Construcción

Desde `src/`, con red:

```bash
docker build -f herramientas/contenedor-medicion/Dockerfile -t rige-medicion:2.0.0 .
```

La imagen copia la fuente al construir: si cambia el código, se construye de nuevo.

## RNF-07 · Medición estricta sin red

```bash
docker run --rm --network none rige-medicion:2.0.0 bun run --silent medir:rnf07 --estricto
```

Diez corridas consecutivas por consulta sobre `openchamber-doble`; código 0 si cumple CA-1.

## RNF-07 · Prueba de escala (E-01)

`medir:rnf07 --escala` también hace diez corridas por consulta y por escenario,
pero lee el commit con `git rev-parse --short HEAD` en `/trabajo`. La imagen no
contiene `.git` (la fuente entra por `COPY`), así que hay que montar el `.git`
del repositorio en solo lectura e indicarlo con `GIT_DIR`. La variable solo la
ve el proceso de medición: las CLI medidas reciben un entorno aislado. Desde `src/`:

```bash
repo="$(cd .. && pwd)"
salida="$(mktemp -d)"
docker run --rm --network none \
  --mount "type=bind,src=$repo/.git,dst=/repo.git,readonly" \
  --mount "type=bind,src=$salida,dst=/salida" \
  --env GIT_DIR=/repo.git \
  --env GIT_CONFIG_COUNT=1 --env GIT_CONFIG_KEY_0=safe.directory --env GIT_CONFIG_VALUE_0='*' \
  rige-medicion:2.0.0 \
  bun run --silent medir:rnf07 --escala --salida /salida/escala.json
```

El commit informado es el `HEAD` del repositorio montado: debe coincidir con la
fuente copiada en la imagen.

## RNF-05 · Sin conexiones salientes (strace)

`herramientas/sin-red.ts` con `--strace` traza cada CLI con
`strace -f -yy -e trace=connect,sendto,sendmsg`. Dentro del contenedor, strace
necesita `--cap-add SYS_PTRACE` y `--security-opt seccomp=unconfined`. Primero se
genera la referencia y después se compara sin red y con traza, en la misma imagen
y raíz temporal (detalle del procedimiento y de los conteos en `herramientas/sin-red.md`):

```bash
evidencia="$(mktemp -d)"
docker run --rm --network bridge \
  --mount "type=bind,src=$evidencia,dst=/evidencia" \
  --env RIGE_ALMACEN=/tmp/rige-almacen --env TMPDIR=/tmp \
  rige-medicion:2.0.0 \
  bun run sin-red --salida /evidencia/sin-red.json

docker run --rm --network none --cap-add SYS_PTRACE \
  --security-opt seccomp=unconfined \
  --mount "type=bind,src=$evidencia,dst=/evidencia,readonly" \
  --env RIGE_ALMACEN=/tmp/rige-almacen --env TMPDIR=/tmp \
  rige-medicion:2.0.0 \
  bun run sin-red --comparar /evidencia/sin-red.json --strace
```

La segunda corrida debe terminar en 0, sin diferencias, con `externoIPv4: 0`,
`externoIPv6: 0` e `indeterminados: 0` en el objeto JSON de cada llamada.

## Corrida del 12/12/2026

En el equipo de medición, el TLS interceptado (`UNABLE_TO_VERIFY_LEAF_SIGNATURE`)
impide construir esta receta (falla al descargar Bun) y ejecutar `bun install`
dentro del contenedor. Por eso se usó la imagen `rige-medicion:congelada`, la
misma de la medición de `v1.0.0`, con el código de `2.0.0` copiado a un volumen
Docker. El procedimiento y los resultados de RNF-07, E-01 y RNF-05 están en
`01-relevamiento/evidencia/verificacion-v200_20261212.md`.

El modo `--strace` de `sin-red` sigue exigiendo código 0 en cada subcomando: se
detiene ante los 13 subcomandos con código 1 esperado. Por eso se trazaron los
39 escenarios sin códigos 1 esperados (205 subcomandos), y la comparación sin
red de los 266 subcomandos se hizo sin traza.
