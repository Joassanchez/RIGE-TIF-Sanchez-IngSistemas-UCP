## VI.3 · Ciclo de revisión y retrospectiva

Antes de implementar se revisa la especificación contra el código; después, el diff y las suites; al cierre de incremento, se realiza una revisión de conformidad y crítica. La reflexión se registra por jornada en la bitácora, conforme al enfoque sin ceremonias de V.1. La Tabla 34 resume los hallazgos de revisión y los cambios adoptados.

| **Revisión** | **Hallazgo** | **Cambio adoptado** |
|---|---|---|
| Primera iteración, dictamen del 16/10 | Incremento 0 al hito y prueba de clonado sin tercero | Absorción del recorrido vertical en la segunda iteración (VI.1); prueba por un tercero en VI.2 |
| Segunda iteración | Fallas de la CI de Windows por nombres cortos 8.3 | Corrección de las guardas de rutas y repetición de las pruebas en una ruta corta con temporales 8.3, incorporada a la verificación (Anexo III, A.III.9) |
| Crítica de `src/` asistida por IA, declarada en la bitácora, del 13/11 | 50 hallazgos en tres pasadas (línea de comandos, web y núcleo) y cinco divergencias de fidelidad reproducidas contra OpenCode 1.18.25 | Correcciones integradas en `v1.0.0`: las cinco divergencias, con cinco escenarios nuevos con referencia nativa, y las mejoras de presentación de la línea de comandos y la web |
| Reflexión del 13/11 | Cambios visuales definidos sin maqueta aprobada | Rediseño postergado en `v1.0.0`; `2.0.0` rediseña la web con los criterios W1 a W4 y descarta la conformidad con una maqueta (IX.1.2; XI.4) |
| Cierre de `2.0.0` (11 y 12/12), revisión de seguridad de la web y la API y crítica del código asistidas por IA, declaradas en la bitácora | Instalación desde un clon limpio sin la interfaz compilada; valores que parecen credenciales ocultos en la web, contra el pedido de la referente; paridad con `v1.0.0` sin prueba permanente; seis hallazgos de seguridad de la web y la API | Compilación de la interfaz al instalar; valor visible con aviso (D-76, D-82); prueba permanente de paridad contra la versión medida; límites de cuerpo y de conexiones, caché del navegador y permisos del almacén (IX.3). La falta de autenticación de la API queda declarada (D-83) |

*Tabla 34. Hallazgos de revisión y cambios adoptados. Fuente: elaboración propia sobre el dictamen del 16/10/2026, la bitácora, los registros de la CI y las revisiones del 11 y 12/12/2026.*

Las actas de revisión y retrospectiva de las iteraciones 1 a 3 se reconstruyen el 16/11/2026 desde la bitácora, el historial y la CI, rotuladas como reconstrucción (Portafolio Digital, punto b).
