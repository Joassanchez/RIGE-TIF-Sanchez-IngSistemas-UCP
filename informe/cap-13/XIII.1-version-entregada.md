## XIII.1 · Versión entregada y criterio de versionado

La entrega es la etiqueta anotada `v1.0.0+docs.1` del [repositorio de RIGE](https://github.com/Joassanchez/RIGE-TIF-Sanchez-IngSistemas-UCP), sobre el commit `4b014df`, integrado en la rama principal, del 16/11/2026, con la corrida exitosa n.º 43955620014 del CI (Anexo III, A.III.9). El acceso es privado, con el docente como colaborador (IV.1). Contiene el mismo código que `v1.0.0` (`606fb04`, 13/11/2026), la versión medida, cuyos resultados constan en VI.5. Dentro de `src/` cambian solo `src/README.md`, `src/MANUAL.md`, `src/pruebas/escenarios/v2-ruta-bloqueo/REFERENCIA.json`, regenerada con OpenCode 1.18.25, y su resumen en `src/pruebas/escenarios/MANIFIESTO.json`; se retira `src/20261103_Instrumento35_Sanchez_congelada.md`. La etiqueta se conserva sin modificar tras la prueba del manual en Windows 11 del 17/11/2026 y su observación menor de ubicación (VI.2).

Se usa `+docs.1`, un metadato de compilación de SemVer 2.0.0 que conserva la versión 1.0.0 (Preston-Werner, s. f.), porque el código ejecutable no cambia. `v1.0.1` queda reservada para corregir un defecto del producto; además del manual y del archivo de lectura, cambia una referencia del conjunto de aceptación. La referencia anterior de `v2-ruta-bloqueo` registraba `apply_patch` como herramienta no ofrecida en dos consultas; con el mismo binario, OpenCode la ofrece y decide `deny` y `allow`, igual que `edit` y `write`. `v1.0.0` aprobaba la suite con la referencia anterior, que dejaba esas dos decisiones sin comparar. La referencia regenerada las agrega como comprobaciones y RIGE coincide en ambas (152 aprobadas y 0 fallidas en el escenario). La regeneración amplía las comprobaciones y conserva todas las anteriores (Anexo III, D-64; Anexo I, A.I.10).

Desde 1.0.0 se aplica el criterio MAYOR.MENOR.CORRECCIÓN del apartado 36.4 del Instrumento 36, hoja de ruta del producto. La Tabla 71 distingue sus incrementos con ejemplos de evolución del producto.

| Tipo de cambio | Número que aumenta | Ejemplo de aplicación a RIGE |
|---|---|---|
| Defecto corregido sin cambiar funciones | CORRECCIÓN | v1.0.0 → v1.0.1: corregir la presentación de una explicación sin alterar su contrato |
| Función nueva compatible | MENOR | v1.0.1 → v1.1.0: agregar un filtro opcional que conserve las consultas existentes |
| Cambio incompatible en datos, interfaz o integración | MAYOR | v1.1.0 → v2.0.0: retirar un campo obligatorio de la salida |
| Cambio de la versión admitida de OpenCode | MAYOR | v1.x → v2.0.0: readaptar el producto a otra versión de OpenCode |

*Tabla 71. Criterio de versionado del producto desde 1.0.0. Fuente: elaboración propia sobre el Instrumento 36.4 y SemVer 2.0.0 (Preston-Werner, s. f.).*

El cambio de la versión admitida de OpenCode aumenta la MAYOR porque RF-05 rechaza otras versiones; un cambio incompatible del esquema de salida también, por su efecto sobre las integraciones (RNF-08).

Las etiquetas publicadas se conservan fijas; una corrección se publica con una etiqueta nueva. La única excepción es la etiqueta `congelada`, publicada el 03/11/2026 sobre `0df6cb7` como entrega de la cuarta iteración. El 13/11/2026 se retira por decisión del autor: la iteración 4 se amplía después de esa etiqueta y `v1.0.0` (`606fb04`) pasa a ser la versión final. Una sola etiqueta identifica el producto entregado. Esa etiqueta se mantiene sin recrear, ya que una nueva tendría otra marca temporal (VI.1; Anexo III, A.III.4).
