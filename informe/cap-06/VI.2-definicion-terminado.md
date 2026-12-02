## VI.2 · Definición de terminado aplicada

Las cuatro condiciones de V.1 se verifican sobre cada incremento de RIGE mediante la integración, las pruebas del catálogo y los registros documentales, según detalla la Tabla 33.

| **Condición (V.1)** | **Verificación aplicada** | **Excepción registrada** |
|---|---|---|
| (a) Código integrado con CI exitosa, regresión nativa y control de dependencias | Integración en `main` con CI en Ubuntu 26.04 y Windows, regresión contra las referencias de OpenCode 1.18.25 y control de dependencias del núcleo | `v3` sin corrida exitosa propia; la corrección posterior `893a309` resulta exitosa el 03/11/2026 (Anexo III, A.III.9) |
| (b) Criterio de aceptación ejecutado | En las tareas con especificación, la prueba precede a la implementación. El commit registra la falla inicial y la aprobación con la suite y `bun run verificar`; procedimientos fuera de la CI para RNF-05 y RNF-07 (VI.5). | Commits iniciales, de gestión y de medición sin esa evidencia. Desde el 09/11, las tareas de solo pruebas registran el estado inicial real. |
| (c) Catálogo y modelo del dominio acordes al comportamiento; archivo de lectura para instalar, ejecutar y verificar | Catálogo y archivo de lectura actualizados | Las cinco ampliaciones de la cuarta iteración se documentan en III.4 y se confirman el 17/11/2026 con pruebas unitarias y de regresión, sin abrir fichas nuevas en el catálogo. Los siete Must antes provisionales quedan validados el 17/11/2026 (III.5; A.III.6). El README y el manual de `v1.0.0` se corrigen en `v1.0.0+docs.1` con el mismo código (XIII.1). |
| (d) Bitácora con la decisión y su fundamento | Decisiones registradas en la bitácora | Entradas del 05/10, del 14/10 y del 19/10 al 04/11 reconstruidas el 05/11/2026 y rotuladas |

*Tabla 33. Aplicación de las condiciones de terminado. Fuente: elaboración propia sobre los registros de integración, pruebas y bitácora.*

La condición de aceptación de V.2 exige que una persona ajena al desarrollo instale y ejecute RIGE siguiendo solo el manual. Tras los ensayos preparatorios del autor (09 y 16/11/2026), el 17/11/2026 un tercero instala y ejecuta `v1.0.0+docs.1` en Windows 11 siguiendo solo el manual y sin intervención del autor. Todos los pasos operan con cuenta estándar sin privilegios de administrador y la suite registra 1665 pruebas aprobadas y cero fallidas, con una observación menor de ubicación en la pantalla. La condición de V.2 queda cumplida (constancia en el registro de la evidencia, Anexo I, A.I.10).
