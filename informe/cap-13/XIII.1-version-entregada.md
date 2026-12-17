## XIII.1 · Versión entregada y criterio de versionado

La versión de la entrega final es la etiqueta anotada `v2.0.0` del [repositorio de RIGE](https://github.com/Joassanchez/RIGE-TIF-Sanchez-IngSistemas-UCP), con commit y fecha [DATO PENDIENTE: fecha y commit de la etiqueta v2.0.0]. Su corrida de la CI es [DATO PENDIENTE: corrida de la CI sobre la etiqueta v2.0.0]. Consolida la arquitectura y la web descritas en IX.1 y conserva la salida JSON de la línea de comandos de `v1.0.0`. Sobre `2.0.0` se verifican de nuevo los tiempos y RNF-05 el 12/12/2026; esa verificación y sus límites constan en VI.2 y VI.5.

La versión medida sigue siendo `v1.0.0` (`606fb04`, 13/11/2026). La entrega original de la AE4 es `v1.0.0+docs.1` (`4b014df`, 16/11/2026), con el mismo código que `v1.0.0` y la corrida exitosa n.º 43955620014 (Anexo III, A.III.8).

La numeración sigue SemVer 2.0.0 (Preston-Werner, s. f.; Instrumento 36, apartado 36.4). MAYOR aumenta ante un cambio incompatible de datos, interfaz o integración y ante cada readaptación a otra versión de OpenCode, porque RF-05 rechaza las demás. `2.0.0` es MAYOR porque retira las rutas de la web de `v1.0.0` (Anexo III, D-29).

Las etiquetas publicadas permanecen fijas y cada corrección recibe una nueva; la única excepción es el retiro de `congelada` (`0df6cb7`), descrito en VI.1. `v1.0.0`, `v1.0.0+docs.1` y `v1.0.0+ci.1` permanecen publicadas junto a `v2.0.0`; esta última suma la prueba diferencial en la CI con el mismo código de los paquetes (VI.4).
