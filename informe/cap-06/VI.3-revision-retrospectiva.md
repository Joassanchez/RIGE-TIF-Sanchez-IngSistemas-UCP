## VI.3 · Ciclo de revisión y retrospectiva

Antes de implementar se revisa la especificación contra el código; después, el diff y las suites; al cierre de incremento, se realiza una revisión de conformidad y crítica. La reflexión se registra por jornada en la bitácora, conforme al enfoque sin ceremonias de V.1. La Tabla 34 resume los hallazgos de revisión, el compromiso o cambio adoptado y su verificación posterior.

| **Revisión** | **Hallazgo** | **Compromiso o cambio** | **Verificación posterior** |
|---|---|---|---|
| Primera iteración, dictamen del 16/10 | Incremento 0 al hito, prueba de clonado sin tercero y bitácora incompleta | Recorrido vertical ya integrado el 05/10 y publicado en `v1` el 15/10 (VI.1); entradas faltantes reconstruidas y rotuladas, y una entrada por jornada; prueba de un tercero antes de la entrega | Reconstrucción del 05/11; prueba de un tercero el 17/11 (VI.2) |
| Segunda iteración | Dos defectos de portabilidad en Windows: raíz de la unidad sin repositorio y caché con nombres cortos 8.3. Decisiones del 22/10 sobre la lectura de la línea de base tomadas después de conocer el dato | Suite repetida desde una unidad alternativa con temporales 8.3 antes de cada unión; criterio de la medición final fijado antes de ejecutarla | Corridas de las Tablas 36 y 38; prerregistro del 05 y el 06/11, anterior a la medición del 14/11 (Anexo I, A.I.8) |
| Tercera iteración | `v3` sin corrida exitosa propia (VI.2) | Etiquetar solo sobre una revisión con corrida exitosa | `v1.0.0` sobre `606fb04`, con la corrida exitosa n.º 43504990440 (Anexo III, A.III.8) |
| Crítica del código asistida por IA del 13/11, declarada en la bitácora | Cinco divergencias de fidelidad reproducidas contra OpenCode 1.18.25; cambios visuales definidos sin maqueta aprobada | Correcciones en `v1.0.0` con cinco escenarios nuevos con referencia nativa; rediseño visual acotado y mejora profunda postergada | Prueba diferencial con esos cinco casos (VI.5); `2.0.0` rediseña la web (IX.1.2) |
| Cierre de `2.0.0` (11 y 12/12), revisión de seguridad y calidad..  | Instalación desde un clon limpio sin la interfaz compilada; valores que parecen credenciales ocultos en la web, contra el pedido de la referente; paridad con `v1.0.0` sin prueba permanente; hallazgos de seguridad de la web y la API | Compilación de la interfaz al instalar; valor visible con aviso (Anexo III, D-21); prueba permanente de paridad; límites de cuerpo y de conexiones, caché del navegador, permisos del almacén (IX.3) y detección de credenciales ampliada (IX.1.3). La falta de autenticación de la API queda declarada (Anexo III, D-30) | Instalación limpia en la CI y 716 de 716 consultas idénticas dentro de la suite (VI.5) |

*Tabla 34. Hallazgos de revisión, compromisos y verificación posterior. Fuente: elaboración propia sobre el dictamen del 16/10/2026, la bitácora, los registros de la CI.*


