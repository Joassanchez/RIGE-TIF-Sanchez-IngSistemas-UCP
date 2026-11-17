## XIII.1 · Versión entregada y criterio de versionado

El código y la documentación versionada se reúnen en el [repositorio de RIGE](https://github.com/Joassanchez/RIGE-TIF-Sanchez-IngSistemas-UCP). Durante el período, el acceso es privado, con el docente como colaborador (IV.1). La etiqueta de entrega `v1.0.0+docs.1` es anotada sobre el commit de la revisión de entrega, integrado en la rama principal antes del vencimiento de la carga. La etiqueta anotada `v1.0.0+docs.1` apunta al commit `4b014df` de la rama principal, creada el 16/11/2026, con corrida exitosa del canal sobre la etiqueta (Anexo III, A.III.9).

Se distinguen dos referencias:

1. `v1.0.0` identifica el producto medido y verificado, sobre `606fb04`, con etiqueta anotada del 13/11/2026. Los resultados corresponden a esa versión (VI.5).
2. `v1.0.0+docs.1` conserva, dentro del código fuente, `paquetes/`, `esquemas/`, `herramientas/`, `package.json` y `bun.lock`. Cambian `README.md` y `MANUAL.md` tras el ensayo del manual del 16/11/2026 sobre `v1.0.0`, y la referencia `REFERENCIA.json` de `v2-ruta-bloqueo` y su resumen en `MANIFIESTO.json`. Se retira `20261103_Instrumento35_Sanchez_congelada.md`.

Fuera del código fuente, la etiqueta incluye el estado del repositorio a la fecha del commit: evidencia de cierre, Libro de trabajo y fuentes del informe. El informe entregado corresponde al PDF de la carga (XIII.3).

Se adopta `+docs.1` porque el código ejecutable y la versión 1.0.0 de `package.json` se conservan; CORRECCIÓN se reserva para defectos del producto. La referencia regenerada es un dato de prueba obtenido de OpenCode 1.18.25. Se descarta `v1.0.1` para esta revisión documental por ese alcance.

El sufijo `+docs.1` es un metadato de compilación y conserva la precedencia de 1.0.0, conforme al apartado 10 de SemVer 2.0.0 (Preston-Werner, s. f.). Los metadatos no establecen orden entre sí; el orden entre revisiones `+docs.N` lo da la fecha de la etiqueta en Git. Las ubicaciones de esos elementos constan en XIII.2.

Desde 1.0.0 se aplica el criterio MAYOR.MENOR.CORRECCIÓN del Instrumento 36.4. La Tabla 58 distingue sus incrementos con ejemplos de evolución del producto.

| Tipo de cambio | Número que aumenta | Ejemplo de aplicación a RIGE |
|---|---|---|
| Defecto corregido sin cambiar funciones | CORRECCIÓN | v1.0.0 → v1.0.1: corregir la presentación de una explicación sin alterar su contrato |
| Función nueva compatible | MENOR | v1.0.1 → v1.1.0: agregar un filtro opcional que conserve las consultas existentes |
| Cambio incompatible en datos, interfaz o integración | MAYOR | v1.1.0 → v2.0.0: retirar un campo obligatorio de la salida |
| Cambio de la versión admitida de OpenCode | MAYOR | v1.x → v2.0.0: readaptar el producto a otra versión de OpenCode |

*Tabla 58. Criterio de versionado del producto desde 1.0.0. Fuente: elaboración propia sobre el Instrumento 36.4 y SemVer 2.0.0 (Preston-Werner, s. f.).*

El campo `version` de `package.json` omite el prefijo `v` de las etiquetas.

El cambio de versión admitida de OpenCode aumenta la MAYOR porque RF-05 rechaza otras versiones. El esquema de salida tiene versión propia, actualmente 2; un cambio incompatible incrementa esa versión y también la MAYOR de RIGE por su efecto sobre las integraciones (IX.1; RNF-08, Anexo III, A.III.6). El esquema del almacén y el formato del documento guardado tienen numeraciones propias, ambas en versión 2; se rechazan las versiones incompatibles y los documentos anteriores requieren repetir el análisis (IX.2).

Las etiquetas publicadas se conservan fijas; una corrección se publica con una etiqueta nueva.

Los hitos `v1`, `v2` y `v3` y el retiro de la etiqueta de la versión congelada constan en VI.1; los datos del etiquetador de `v1.0.0`, con correo de ejemplo, constan en VI.4.
