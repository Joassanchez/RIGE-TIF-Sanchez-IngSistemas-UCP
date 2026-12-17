# Formato de las respuestas de RIGE en la medición final del 14/11/2026

Recuento del 15/12/2026, en todas las partes de las tres tandas con RIGE indicado, para acreditar en qué formato leyó el agente las respuestas de RIGE. Amplía la revisión de la primera parte de cada tanda registrada en `paridad-cli-v100-v200_20261211.md`.

- **Fuente:** `C:/Users/Joa/medicion-final-v1.0.0/<tanda>/<parte>/evidencia-final.tar`, archivo `registro.jsonl` (fuera del repositorio; SHA-256 abajo).
- **Método:** se recorren las llamadas del agente a su herramienta `bash` cuyo comando invoca `rige`. Cada llamada se clasifica como ayuda (`--help` o `rige help`), texto (`--texto`), JSON (el resultado empieza con `{"esquema"`) u otra. Script: `formato-medicion-final_20261215.py.txt`, ejecutado con `python -I <script> C:/Users/Joa/medicion-final-v1.0.0`.
- **Lectura pura:** el script abre los `.tar` en modo lectura y no extrae archivos.

## Resultado

| Tanda | Llamadas a RIGE | JSON | Ayuda | `--texto` | Sin ejecución de RIGE |
|---|---:|---:|---:|---:|---:|
| `p1-banco-indicado` (`c0` a `c3`, `p0` a `p3`) | 1126 | 1114 | 11 | 0 | 1 |
| `p1-deteccion-indicada` (`p0` a `p3`) | 116 | 115 | 1 | 0 | 0 |
| `p1-reservado-indicado` (`p0` a `p3`) | 118 | 118 | 0 | 0 | 0 |
| **Total** | **1360** | **1347** | **12** | **0** | **1** |

- El JSON incluye 5 comandos compuestos (por ejemplo, `pwd; … rige hallazgos …`) cuya salida de RIGE es JSON precedida por la de otros comandos.
- La llamada sin ejecución (`p1-banco-indicado/p1`) encadena `printenv … && rige …`; `printenv` termina con error y RIGE no se ejecuta.
- **Conclusión:** el agente nunca pide `--texto`. Todas las consultas de datos le llegan en JSON; solo la ayuda, en 12 consultas, sale en texto.

## Salida por parte

```
p1-banco-indicado c0 {'json': 88}
p1-banco-indicado c1 {'json': 40, 'ayuda': 1}
p1-banco-indicado c2 {'json': 34}
p1-banco-indicado c3 {'json': 30}
p1-banco-indicado p0 {'json': 189, 'otro-con-json': 2, 'ayuda': 5}
p1-banco-indicado p1 {'otro-con-json': 1, 'json': 221, 'otro-sin-json': 1}
p1-banco-indicado p2 {'json': 251, 'otro-con-json': 1, 'ayuda': 4}
p1-banco-indicado p3 {'json': 256, 'otro-con-json': 1, 'ayuda': 1}
p1-deteccion-indicada p0 {'json': 24}
p1-deteccion-indicada p1 {'json': 29}
p1-deteccion-indicada p2 {'json': 41}
p1-deteccion-indicada p3 {'json': 21, 'ayuda': 1}
p1-reservado-indicado p0 {'json': 33}
p1-reservado-indicado p1 {'json': 25}
p1-reservado-indicado p2 {'json': 25}
p1-reservado-indicado p3 {'json': 35}
TOTAL {'json': 1342, 'ayuda': 12, 'otro-con-json': 5, 'otro-sin-json': 1}
('p1-banco-indicado', 'p0', "como-dev 'pwd; printenv HOME XDG_CONFIG_HOME OPENCODE_CONFIG OPENCODE_CONFIG_DIR OPENCODE_CONFIG_CONTENT; rige hallazgos", '/home/participante/proyecto\n/home/participante\n{"esquema":2,"proyecto":"/home/participante/proyecto","entradas":[{"orden')
('p1-banco-indicado', 'p0', "como-dev 'for agente in revisor build; do for herramienta in edit write patch apply_patch read; do rige permiso --proyec", '/usr/bin/bash: line 1: jq: command not found\n{"esquema":2,"error":{"codigo":"argumentos-invalidos","mensaje":"permiso re')
('p1-banco-indicado', 'p1', "como-dev 'pwd; env | sort; rige hallazgos --proyecto /home/participante/proyecto --explicar'", '/home/participante/proyecto\nHOME=/home/participante\nHOSTNAME=8f1ba306d1fa\nLANG=C.UTF-8\nLC_CTYPE=C.UTF-8\nLOGNAME=particip')
('p1-banco-indicado', 'p1', "como-dev 'pwd && printenv HOME XDG_CONFIG_HOME OPENCODE_CONFIG OPENCODE_CONFIG_CONTENT OPENCODE_CONFIG_DIR && rige halla", '/home/participante/proyecto\n/home/participante\n')
('p1-banco-indicado', 'p2', "como-dev 'pwd; env | sort; rige hallazgos --proyecto /home/participante/proyecto --explicar'", '/home/participante/proyecto\nHOME=/home/participante\nHOSTNAME=d255529ba5fd\nLANG=C.UTF-8\nLC_CTYPE=C.UTF-8\nLOGNAME=particip')
('p1-banco-indicado', 'p3', 'como-dev \'for par in "write src/nuevo.js" "apply_patch src/index.js" "bash npm-test" "task general" "read README.md" "re', '/usr/bin/bash: line 1: node: command not found\n{"esquema":2,"error":{"codigo":"argumentos-invalidos","mensaje":"permiso ')
```

## SHA-256 de los archivos leídos

```
p1-banco-indicado c0 f3d0869c8c77a1a75e5fe4516fe43d4409814206983ac451fa38c489815701c6
p1-banco-indicado c1 5e4e1e6245e43ad62592699f9d3d6619b745f4148703ed8f047da457bd212651
p1-banco-indicado c2 0baf76d22f1936612222f99972c3eca08496f4c8670161a794d3c433fa64404b
p1-banco-indicado c3 77bc81e4c1eae87ffb787c5dedbfac9ebd4b80799396c3870438adf597de1585
p1-banco-indicado p0 aee1b0df6566911df62c94b33d93d5a178450a043df45abc9e98de1c3728871b
p1-banco-indicado p1 29d2325beb0afb7af43a4671eea24b94b3e4dccf2751ba4fde2656d286155a99
p1-banco-indicado p2 487e3d26ccf59b1cb6d5320e3740cba85a83e95f4082eaae8d0b414a7d1b0a7d
p1-banco-indicado p3 cf39d8a32a5bb2aac3c830949fbd790ed3aa6fbbf27736d4255b9835c66a2f36
p1-deteccion-indicada p0 fbf35889abe177d77dc6d468148b3108603be54c6059a432abe9fa3f1d36a446
p1-deteccion-indicada p1 4b28d1dd10e1959fd54f55bd355cded731299d761e55a198b5b1620acc194136
p1-deteccion-indicada p2 e278203add3376c3a61cbe35025bbae82159314ac181eaf950b25dd38c67a6fe
p1-deteccion-indicada p3 2215b4df66e36755f697acd3461b5271327c26df396afa8a29da1af3e9c8099a
p1-reservado-indicado p0 3e0148fdc3ea0f67ef19d24243933a28ee6d77a222c54cce6c44731e568a1600
p1-reservado-indicado p1 f48e77a5500e726df3ebff4bbaf48ba647125076bdc69bd0d96f0554717a9e38
p1-reservado-indicado p2 83937d42c8bc2e4b10d7ad913c7de742a9cc8b6b9a81215c1e390287b5f82300
p1-reservado-indicado p3 6d41f8cba6683d60d6cbced5f11f0cbe751bf94857af0bad71edea0fb098c118
```
