## XI.4 · Hoja de ruta

El punto de partida es `v1.0.0`, del 13/11/2026, con el alcance de III.3 y los Should incorporados según VI.1; la versión entregada y el criterio de versionado corresponden a XIII.1.

Los requisitos RF-13, RF-14 y RF-15 quedan fuera desde la delimitación del alcance (III.4 y III.5).

| Horizonte | Evolución | Necesidad y evidencia | Perfil | Condición de activación o dependencia | Métrica de éxito |
|---|---|---|---|---|---|
| Ahora, v2.0, 0 a 3 meses | Actualizar RIGE a la última versión estable de OpenCode (primera readaptación) | RF-05 excluye a quien usa una versión posterior a 1.18.25; E-03 necesita una versión soportada | Desarrollador que actualiza OpenCode | Repositorio publicado tras la aprobación del TIF (IV.1); la intervención es E-04 | Referencia nativa aprobada y documentación dentro de 22 h (S-07) |
| Ahora, v1.x, 0 a 3 meses | Rediseñar la interfaz web y de línea de comandos desde una maqueta aprobada | Fricciones de identificación, búsqueda y presentación en el uso propio del 11/11/2026 (Anexo I, A.I.10) y cambios visuales definidos sin maqueta (VI.3) | Desarrollador | Maqueta aprobada por el autor antes de programar | Conformidad con la maqueta y pruebas de contraste y accesibilidad sin regresión (XI.5.2) |
| Ahora, v1.x, 0 a 3 meses | Avisar cuando un valor literal parece una credencial, con el valor visible | Pedido de la referente por correo del 17/11/2026 (RNF-04, R-18; Anexo I, A.I.10) | Desarrollador | Definir y verificar el criterio de detección antes de incorporarlo; `v1.0.0` conserva su comportamiento | Ante un literal que cumple el criterio, se muestra el aviso y se conserva el valor visible |
| Próximo, v2.x y siguientes MAYOR, 3 a 9 meses | Readaptación trimestral sostenida | RF-05 excluye las versiones posteriores; 43 cambios declarados y 23 posibles en las notas de enero a septiembre de 2026 (Anexo III, A.III.3); esfuerzo y cadencia en S-07 y S-08 | Desarrollador que actualiza OpenCode | E-04 dentro de la cota y E-05 que la financie | Una intervención por trimestre dentro de la cota |
| Próximo, 3 a 9 meses | Reducir el costo de consultar RIGE en los pedidos que no modifican permisos | La medición final excede la salvaguarda de costo en los pedidos comunes de E1 (Conclusiones); la hipótesis a probar es consultar RIGE solo cuando el pedido modifica permisos | Agente externo y desarrollador | Definir la regla de consulta acotada y repetir la medición con el protocolo de I.3.4 | Meta y no regresión conservadas, con la salvaguarda de costo de I.3.4 cumplida |
| Después, 9 a 18 meses | Adaptador de otra herramienta | Núcleo independiente (RNF-03) y separación de la retención por herramienta (XI.1.3) | Desarrollador de otra herramienta y patrocinador | Patrocinio por hito efectivo | Oráculo del adaptador sin diferencias y cero cambios en el núcleo; retención y deduplicación separadas por herramienta |

*Tabla 69. Horizontes de evolución del producto. Fuente: elaboración propia sobre el Instrumento 36, actualizado al alcance y la evidencia de `v1.0.0`.*

La integración mediante una habilidad o un servidor MCP local (protocolo de contexto de modelos) permanece postergada. Exige un resultado desfavorable de E-03 atribuido a que los usuarios omiten la consulta a su procedimiento. El veredicto «Criterio cumplido» en una medición con el protocolo de I.3.4 constituye otra condición, que la medición final no alcanza (Conclusiones). Integrada, su contraste mide consultas sin orden sobre oportunidades definidas, con umbral fijado antes (VII.4). Se mide la reducción del éxito declarado falso sin instrucción como efecto práctico (VII.5).

La hipótesis de consulta acotada de la Tabla 69 se mide aparte de ese contraste.

La Tabla 70 registra las evoluciones postergadas y su condición de reapertura (Instrumento 36, Portafolio Digital, punto a).

| Evolución | Motivo | Condición de reapertura |
|---|---|---|
| RF-13, vínculos entre elementos | Excede el período y las consultas que originan el problema. Agrega relaciones al documento y exige formato 3 | Consulta de usuario o hallazgo nuevo que requiera vínculos. Resolver compatibilidad: repetir análisis pierde acceso a documentos anteriores; conservarlo exige mantener lectores de formatos 2 y 3 |
| RF-14, estado resuelto completo por línea de comandos | Fuera del alcance del período | Un agente necesita el estado completo y se mide el costo de las invocaciones actuales |
| RF-15, ampliaciones diferidas | La matriz general por sujeto está disponible y confirmada por la referente el 17/11/2026 (C9); permanecen fuera la matriz de decisiones para una acción concreta y la consulta inversa | Consulta relevada que requiera identificar los agentes que pueden realizar una acción |
| macOS | Equipo de comprobación y uso real sin acreditar | Equipo con macOS y usuario disponibles para acreditar RNF-06 |
| H1, explicación generada | Necesidad sin acreditar; variabilidad y restricción de red | Sesión registrada que documente que las plantillas impiden corregir una regla; modelo local y resultado determinado por el núcleo |
| H2, clasificación asistida | Ver XI.3 | Ver XI.3 |
| Caché por resumen de entradas | Margen suficiente en XI.1.2; E-01 persevera sin caché y la caché deja intacta la primera lectura | Proyectos reales de S-03 y S-04 acercan las consultas a 2000 ms y domina la lectura o la resolución |
| Comandos compuestos | Reproducir el análisis sintáctico excede L-02; RF-08 advierte el límite | Medición que acredite que la advertencia impide resolver consultas frecuentes |
| Perfilado y optimización de resolución y lectura | Ver XI.1.2 | Ver XI.1.2 |
| Integración con el agente | Postergada por la condición de este apartado | E-03 desfavorable por falta de incorporación al procedimiento y veredicto «Criterio cumplido» con el protocolo de I.3.4 |
| Consultas históricas por elemento | La comparación entre dos estados existe y queda confirmada por la referente el 17/11/2026 (C9; III.5); recorrer la historia exige abrir cada documento | Demanda acreditada de consulta histórica por elemento; para acceso directo en SQL, tabla nueva y migración explícita del esquema |

*Tabla 70. Evoluciones postergadas y condiciones de reapertura. Fuente: elaboración propia sobre los Instrumentos 36 y 37 y los límites de arquitectura y datos de IX.1 y IX.2.*
