## VI.2 · Definición de terminado aplicada

Las cuatro condiciones de V.1 se verifican sobre cada incremento de RIGE mediante la integración, las pruebas del catálogo y los registros documentales.

| Condición (V.1) | Verificación aplicada | Excepción registrada |
|---|---|---|
| (a) Código integrado con CI exitosa, regresión nativa y control de dependencias | Integración en `main` con CI en Ubuntu 26.04 y Windows, regresión contra las referencias de OpenCode 1.18.25 y control de dependencias del núcleo | `v3` sin corrida exitosa propia; la corrección posterior `893a309` resulta exitosa el 03/11/2026 (Anexo III, A.III.9) |
| (b) Criterio de aceptación ejecutado | En las tareas con especificación, la prueba precede a la implementación. El mensaje del commit registra su falla inicial y su aprobación con la suite y `bun run verificar`; procedimientos fuera del CI para RNF-05 y RNF-07 (VI.5) | Commits iniciales y de gestión o medición sin esa evidencia. Desde el 09/11, las tareas que solo agregan pruebas registran el estado inicial real, sin forzar una falla artificial |
| (c) Catálogo y modelo del dominio acordes al comportamiento; archivo de lectura para instalar, ejecutar y verificar | Catálogo y archivo de lectura actualizados | Los siete Must con criterios antes provisionales quedan validados el 17/11/2026 (III.5; A.III.6). Los marcadores, las expresiones de versión, los códigos de salida y la afirmación de RNF-06 del README y del manual de `v1.0.0` se corrigen en `v1.0.0+docs.1`, con el mismo código (XIII.1) |
| (d) Bitácora con la decisión y su fundamento | Decisiones registradas en la bitácora | Entradas del 05/10, del 14/10 y del 19/10 al 04/11 reconstruidas el 05/11/2026 y rotuladas |

*Tabla 40. Aplicación de las condiciones de terminado. Fuente: elaboración propia sobre los registros de integración, pruebas y bitácora.*

La condición de aceptación de V.2 exige que una persona ajena al desarrollo instale y ejecute RIGE siguiendo solo el manual. La prueba de humo del 09/11/2026 y el ensayo del manual del 16/11/2026 la preparan sin cumplirla, porque los ejecuta el autor. El 17/11/2026, una persona ajena al desarrollo instala y ejecuta `v1.0.0+docs.1` en su equipo con Windows 11 y una cuenta estándar, siguiendo solo el manual, mientras el autor observa sin intervenir. Ningún paso requiere privilegios de administrador y la suite registra 1665 pruebas aprobadas y ninguna fallida. La única dificultad es de ubicación: el manual sitúa la explicación de la regla dentro de «¿Qué significa?» y la pantalla la muestra debajo del filtro; el paso se completa y la diferencia queda como observación del manual. La condición de V.2 queda cumplida (constancia en el registro de la evidencia, Anexo I, A.I.10).
