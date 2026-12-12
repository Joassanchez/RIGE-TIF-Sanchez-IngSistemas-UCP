# RNF-04

| Campo | Valor |
|---|---|
| ID | RNF-04 |
| Enunciado | RIGE excluye de sus salidas y de su almacén el contenido incorporado a una declaración mediante sustitución. Su representación pública informa el origen (nombre de la variable de entorno o ruta del archivo) y la condición de definido o no definido. |
| Tipo | No funcional |
| Categoría (si es no funcional) | Seguridad |
| Prioridad | Must |
| Motivo de la prioridad | El compromiso cubre el contenido que una sustitución incorpora desde una variable de entorno o desde un archivo, que pueden contener credenciales. Un valor escrito en forma literal en una declaración, aunque sea una credencial, se informa y se conserva como cualquier otro valor declarado. El manual de despliegue advierte este alcance. |
| Criterio de aceptación | CA-1: Definida una variable con un valor conocido y referenciada por una sustitución en una declaración, la búsqueda textual registra cero apariciones de ese valor en las salidas del sistema (interfaz, línea de comandos, diagnóstico y almacén propio). CA-2: La misma condición se cumple para el contenido de un archivo incorporado por sustitución y para una sustitución contenida en una variable de entorno que constituye una entrada de configuración. CA-3: Para el 100 % de las sustituciones, la representación pública del valor sustituido informa exclusivamente su origen y su condición de definido o no definido. La coincidencia con OpenCode se verifica por igualdad interna o por resumen, con el contenido excluido de las salidas de la verificación. |
| Trazabilidad | Acta del 26/09/2026, decisión L-03; extensión del acta del 01/10/2026 (constancia firmada el 15/10/2026). Redacción validada el 01/10/2026; precisión del 24/10/2026 confirmada por delegación el 17/11/2026 (R-11); precisión del 09/11/2026 corregida por la referente el 17/11/2026 (R-18): pide un aviso cuando un valor literal parece una credencial, aunque siga visible; `v1.0.0` no lo incorpora y `2.0.0` lo agrega en la web sin cambiar el compromiso (Anexo III, D-76; XI.4) |
| Estado de validación | Validado en su criterio de aceptación; el motivo de la prioridad queda corregido por la referente el 17/11/2026 (R-18), con su pedido de aviso para credenciales literales incorporado en `2.0.0` (D-76; XI.4) |
| Iteración prevista | 3 |
| ¿Integra el MVP? | Sí |

<!-- Migrado de Cap. III, Anexo III, A.III.6. «Categoría» de la Tabla 6; «Iteración prevista» de la Tabla 16 (Cap. V);
«¿Integra el MVP?» por la regla del III.5 (los requisitos Must constituyen el MVP del V.5). -->
