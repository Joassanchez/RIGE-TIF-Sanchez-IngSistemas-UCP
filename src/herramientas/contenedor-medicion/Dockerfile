# Contenedor de medición de RNF-07 y RNF-05.
#
# Procedencia: reproduce la receta con la que se armó, sin Dockerfile, la imagen
# rige-medicion:congelada (sha256:0088bbb1962b…), usada en la medición de v1.0.0
# (01-relevamiento/evidencia/rnf07-medicion-contenedor_20261104.md y _20261115.md).
# Diferencia con aquella receta: la fuente entraba por un tar en la entrada estándar
# (tar -x -C /trabajo --strip-components=1); ahora entra por COPY, con el contexto
# de construcción en src/ y las exclusiones de src/.dockerignore.
#
# Construcción, desde src/:
#   docker build -f herramientas/contenedor-medicion/Dockerfile -t rige-medicion:2.0.0 .
#
# Se fijan la base (resumen exacto, Ubuntu 26.04.1 LTS), Bun 1.3.14 y opencode-ai 1.18.25.
# Las versiones de apt (Node.js y npm incluidos) no se fijan: son las de Ubuntu 26.04
# al momento de construir.

FROM ubuntu@sha256:da6fc2be547864451aa253836dd926da33623312df4a9a243e35dc877c378a78

ENV DEBIAN_FRONTEND=noninteractive

RUN apt-get update \
 && apt-get install -y --no-install-recommends ca-certificates curl unzip git strace nodejs npm

RUN curl -fsSL https://github.com/oven-sh/bun/releases/download/bun-v1.3.14/bun-linux-x64.zip -o /tmp/bun.zip \
 && unzip -q /tmp/bun.zip -d /tmp/bun \
 && mkdir -p /root/.bun/bin \
 && cp /tmp/bun/bun-linux-x64/bun /root/.bun/bin/bun \
 && chmod +x /root/.bun/bin/bun

ENV PATH=/root/.bun/bin:$PATH

RUN npm install -g opencode-ai@1.18.25

WORKDIR /trabajo

COPY . /trabajo

# El postinstall de package.json compila la UI (herramientas/compilar-ui.ts).
RUN bun install --frozen-lockfile
