## XI.4 · Hoja de ruta

El punto de partida medido es `v1.0.0`, commit `606fb04`, del 13/11/2026. La versión entregada y el criterio de versionado corresponden al Capítulo XIII. La construcción cubre los 18 Must de III.3 y los Should incorporados según VI.1. RNF-06 queda por acreditar en la instalación con cuenta común; su estado consta en VI.5.

La instalación con cuenta común de RNF-06 queda por acreditar, junto con el contraste real entre plataformas; su estado consta en VI.5. Los requisitos RF-13, RF-14 y RF-15 quedan fuera desde la delimitación del alcance (III.4 y III.5).

Los horizontes de la Tabla 56 son rangos desde la publicación y dependen de las condiciones indicadas. La comparación de resoluciones guardadas pertenece al producto actual; la evolución se concentra en las necesidades que permanecen abiertas.

| Horizonte | Evolución | Necesidad y evidencia | Perfil | Condición de activación o dependencia | Métrica de éxito |
|---|---|---|---|---|---|
| Ahora, v1.x, 0 a 3 meses | Completar la acreditación de RNF-06 con cuenta común | Plataformas del equipo de la referente (RNF-06) y alcance de L-11 | Desarrollador en Windows | Equipo y cuenta común disponibles; completar el contraste entre plataformas | Coincidencia completa entre plataformas y con OpenCode en Windows; instalación sin privilegios en ambas plataformas |
| Ahora, v1.x, 0 a 3 meses | Completar escala web y Windows 11; buscar proyectos y contar reglas por agente | E-01 mide el contenedor; quedan S-03, S-04 y S-05 por contrastar | Desarrollador y agente externo | E-02 y repetición de la búsqueda | Umbrales de E-02 cumplidos; mayor tamaño y cantidad de reglas observados; peores tiempos en Windows |
| Ahora, v1.x, 0 a 3 meses | Publicar el repositorio con licencia MIT | Acceso externo necesario para E-03 y E-05 | Comunidad, desarrollador y patrocinador | Aprobación del TIF, conforme a IV.1 | Repositorio público con licencia y manual accesibles |
| Próximo, v2.0, 3 a 9 meses | Readaptación trimestral a una versión posterior de OpenCode | RF-05 restringe el uso a la versión soportada | Desarrollador que actualiza OpenCode | E-04, sostenido por E-05 | Referencia nativa aprobada, documentación y hasta 22 h por intervención |
| Próximo, v2.0, 3 a 9 meses | Guía de invocación acotada a pedidos que modifican permisos (manual y, si se integra, la habilidad) | Evolución del procedimiento de uso para reducir el costo de consulta en los pedidos que no tocan permisos | Agente externo y desarrollador | Nueva medición con ese protocolo que conserve la meta y cumpla la salvaguarda de costo de I.3.4 | Meta, no regresión y salvaguarda con las métricas y reglas de I.3.4 |
| Después, 9 a 18 meses | Adaptador de otra herramienta; consultas de retención, listados y deduplicación por proyecto y herramienta; índice adicional con guion si la medición lo exige | Independencia del núcleo y límite de retención descritos en XI.1 | Desarrollador de otra herramienta y patrocinador | Patrocinio por hito efectivo y cobertura del mantenimiento agregado | Oráculo del adaptador sin diferencias, cero cambios en el núcleo y retención separada |

*Tabla 56. Horizontes de evolución del producto. Fuente: elaboración propia sobre el Instrumento 36, actualizado al alcance y la evidencia de `v1.0.0`.*

«Desarrollador en Windows» y «que actualiza OpenCode» son variantes del desarrollador de VII.1; el desarrollador de otra herramienta queda fuera del segmento vigente hasta un patrocinio efectivo.

La integración con el agente exige un resultado desfavorable de E-03 atribuido a la falta de incorporación al procedimiento y el veredicto «Criterio cumplido» de la medición final. El veredicto informado en las Conclusiones deja esa condición sin satisfacer; la integración permanece postergada. Su contraste mide consultas sin orden sobre oportunidades definidas, con umbral fijado antes de construirla. Una vez integrada, la evaluación mide además la reducción del éxito declarado falso sin instrucción, según el Instrumento 36.2, como efecto práctico previsto en VII.5. La hipótesis de consulta acotada de la Tabla 56 requiere su propia medición y conserva esa separación respecto de la adopción espontánea.

La Tabla 57 mantiene explícitas las condiciones de reapertura del Instrumento 36 (Portafolio Digital, punto a). Cada ampliación exige evidencia de necesidad o recursos, además del trabajo técnico.

| Evolución | Motivo | Condición de reapertura |
|---|---|---|
| RF-13, vínculos entre elementos | Excede el período y las consultas que originan el problema. Agrega relaciones al documento y exige formato 3 | Consulta de usuario o hallazgo nuevo que requiera vínculos. Resolver compatibilidad: repetir análisis pierde acceso a documentos anteriores; conservarlo exige mantener lectores de formatos 2 y 3 |
| RF-14, estado resuelto completo por línea de comandos | Fuera del alcance del período | Un agente necesita el estado completo y se mide el costo de las invocaciones actuales |
| RF-15, ampliaciones pendientes | La matriz general por sujeto está disponible y pendiente de validación; permanecen fuera la matriz de decisiones para una acción concreta y la consulta inversa | Consulta relevada que requiera identificar los agentes que pueden realizar una acción |
| macOS | Equipo de comprobación y uso real sin acreditar | Equipo y usuario disponibles; acreditación según RNF-06 |
| Seguir cada versión de OpenCode con cambios declarados | Costo superior a la política trimestral de XI.1 | Ingreso recurrente suficiente o un conteo menor de cambios |
| Pruebas metamórficas de procedencia | El oráculo contra el binario cubre RNF-02 en el período | Versión o plataforma donde ese oráculo deja de estar disponible |
| H1, explicación generada | Necesidad sin acreditar; variabilidad y restricción de red | Sesión registrada que documente que las plantillas impiden corregir una regla; modelo local y resultado determinado por el núcleo |
| H2, clasificación asistida | Ahorro y calidad sin medir; índice 3,40 | Las tres condiciones y los umbrales previos de XI.3 |
| Caché por resumen de entradas | E-01 conserva margen suficiente y deja sin resolver el costo inicial por reglas | Proyectos reales acercan consultas a 2000 ms y dominan lectura o resolución |
| Comandos compuestos | Reproducir el análisis sintáctico excede L-02; RF-08 advierte el límite | Medición que acredite que la advertencia impide resolver consultas frecuentes |
| Perfilado y optimización de resolución y lectura | Evolución postergada de XI.1; agrupar por agente y sujeto conserva la concentración de reglas del ensayo | Proyecto real con más de 1000 reglas por agente en la búsqueda de S-03 y S-04 |
| Integración con el agente mediante habilidad o servidor MCP local | Postergada por la condición de este apartado | Resultado desfavorable de E-03 por incorporación al procedimiento y veredicto «Criterio cumplido»; operación local conforme a RNF-05 |
| Consultas históricas por elemento | La comparación entre dos estados existe, pendiente de validación (III.5); recorrer la historia exige abrir cada documento | Demanda acreditada de consulta histórica por elemento; para acceso directo en SQL, tabla nueva y migración explícita del esquema |

*Tabla 57. Evoluciones postergadas y condiciones de reapertura. Fuente: elaboración propia sobre los Instrumentos 36 y 37 y los límites de arquitectura y datos de IX.1 y IX.2.*
