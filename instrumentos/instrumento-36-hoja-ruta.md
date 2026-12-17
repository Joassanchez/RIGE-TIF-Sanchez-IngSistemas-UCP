# Instrumento 36 · Hoja de ruta del producto

*Momento de aplicación: Clase 27, 12/11/2026. Destino: Capítulo XI, apartado de evolución y oportunidades; Capítulo XIII, versiones. Portafolio AE4, punto (a).*

Proyecto: RIGE. La evidencia se identifica en el registro del Anexo I, A.I.10.

## 36.1 · Punto de partida: la versión entregada

| Campo | Contenido |
|---|---|
| Etiqueta de versión | Entrega final: `v2.0.0`, con commit y corrida de la CI en XIII.1. La versión medida sigue siendo `v1.0.0`, commit `606fb04`. La entrega original de la AE4 corresponde a `v1.0.0+docs.1`, commit `4b014df`, con el mismo código que `v1.0.0` (XIII.1) |
| Fecha de la etiqueta | Entrega final, `v2.0.0`: XIII.1. Versión medida: 13/11/2026. Entrega original de la AE4: 16/11/2026 |
| Alcance entregado (requisitos «Must» cubiertos) | Alcance de III.3, con los Should RF-10, RF-11, RF-12 y RNF-08 incorporados según VI.1, más las evoluciones incorporadas en `2.0.0` (36.2). `package.json` declara 2.0.0. La acreditación y sus límites constan en VI.5 |
| Alcance comprometido no entregado y motivo | RF-13, RF-14 y RF-15 quedan fuera desde la delimitación del alcance (III.4 y III.5). Las ampliaciones postergadas se distinguen de las funciones disponibles pendientes de validación en 36.3. Los resultados de la medición final constan en las Conclusiones |

## 36.2 · Los tres horizontes

El rediseño de la interfaz y el aviso de credenciales, previstos en el horizonte inmediato de `v1.0.0`, quedan incorporados en `2.0.0` junto con el caché de lecturas.

| Evolución | Necesidad y evidencia | Verificación en `2.0.0` |
|---|---|---|
| Aviso de posibles credenciales escritas en forma literal, con el valor visible | Pedido de la referente por correo del 17/11/2026 (RNF-04, R-18; Anexo II, A.II.1; Anexo III, D-21) | Agentes, procedencia e Historial muestran el valor completo con el aviso; Hallazgos, una vista previa abreviada. La línea de comandos conserva su salida; flujos en navegador lo comprueban (VI.5) |
| Interfaz web rediseñada (aplicación en el navegador sobre una API local, sin red) y salida de texto de la línea de comandos | Fricciones de identificación, búsqueda y presentación en el uso propio del 11/11/2026, sin usuario externo (Anexo I, A.I.10), y cambios visuales definidos sin maqueta (VI.3). La conformidad con una maqueta, prevista en `v1.0.0`, se reemplaza por los criterios W1 a W4 (IX.1) | Ocho flujos en navegador y contraste AA en dos temas (VI.5; XI.5.2); salida JSON idéntica salvo el número de versión declarado y texto con cambios solo de presentación (A.I.10) |
| Caché en memoria de lecturas de Resoluciones guardadas | Optimización sin necesidad medida: lecturas repetidas de una misma Resolución en la web. Distinto del caché por resumen de entradas, postergado en 36.3 (IX.2) | Prueba unitaria de la invalidación por proyecto al guardar, para no servir Resoluciones eliminadas por la retención (IX.2); efecto en los tiempos, en E-02 (Instrumento 39) |

Los horizontes son rangos desde la entrega final, sujetos a las condiciones de cada evolución. «Ahora» se ordena por usuarios afectados. La readaptación alcanza a todo usuario de una versión posterior a 1.18.25, y E-03 depende de ella; los agentes en Markdown, a quien define agentes en ese formato, como la referente; el falso positivo, a quien configura subagentes. La prevalencia, descriptiva, cierra el horizonte. Los experimentos E-01 a E-06, incluido el pareado de seguridad E-06, corresponden al Instrumento 39.

| Horizonte | Evolución | Necesidad y evidencia | Perfil | Condición de activación o dependencia | Métrica de éxito |
|---|---|---|---|---|---|
| Ahora, 0 a 3 meses | Actualizar RIGE a la última versión estable de OpenCode (primera readaptación); número de versión según XIII.1 | RF-05 excluye a quien usa una versión posterior a 1.18.25; E-03 necesita una versión soportada | Desarrollador que actualiza OpenCode | Repositorio publicado tras la aprobación del TIF (IV.1); la intervención es E-04 | Referencia nativa aprobada y documentación dentro de 22 h (S-07) |
| Ahora, 0 a 3 meses | Resolver los permisos de los agentes definidos en archivos Markdown | `2.0.0` lista esos agentes con sus permisos sin resolver (I.6; III.4); la referente define a Charles en ese formato, y seis de los once problemas de E2 excluidos del contraste dependen de agentes en Markdown (Anexo I, A.I.5 y A.I.8) | Desarrollador que define agentes en Markdown y referente de EMSA | Decisiones contrastadas con el binario 1.18.25; deja de conservar la paridad total con `v1.0.0` y exige una versión nueva según XIII.1 | Decisiones de permiso de los agentes en Markdown idénticas a las de OpenCode 1.18.25 en los escenarios de referencia y cero agentes en Markdown listados sin resolver |
| Ahora, 0 a 3 meses | Corregir el falso positivo del hallazgo de subagente sin uso | `2.0.0` marca como sin uso subagentes que OpenCode 1.18.25 ofrece por la herramienta `task` (III.4) | Desarrollador que configura subagentes | Implementado y verificado el 12/12/2026 fuera de la etiqueta entregada; se publica en la versión siguiente (XIII.1) | Cero hallazgos sobre subagentes invocables y coincidencia con la evaluación de `task` de OpenCode 1.18.25 |
| Ahora, 0 a 3 meses | Medir la prevalencia real del problema en campo | Frecuencia en proyectos reales desconocida y mecanismo aún sin observación en el equipo de EMSA (II.6.3) | Investigador y referente de EMSA | Criterio de muestreo D-20 (Anexo III) para GitHub y autorización jerárquica D2 de EMSA, consultada por la referente desde el 17/11/2026, para el piloto interno (Anexo II, A.II.1). En configuraciones de versiones posteriores a 1.18.25, depende de la primera readaptación (RF-05) | Proporción medida de configuraciones de OpenCode con reglas inertes en la muestra pública y en EMSA; medición descriptiva completa con el criterio de D-20, sin umbral de decisión (Anexo III, D-26) |
| Próximo, 3 a 9 meses | Readaptación trimestral sostenida | RF-05 excluye las versiones posteriores; 43 cambios confirmados y 23 posibles en las notas de enero a septiembre de 2026 (II.3.4; Anexo I, A.I.4); esfuerzo y cadencia en S-07 y S-08 | Desarrollador que actualiza OpenCode | E-04 dentro de la cota y E-05 que la financie | Una intervención por trimestre dentro de la cota |
| Próximo, 3 a 9 meses | Reducir el costo de consultar RIGE en los pedidos que no modifican permisos | La medición final excede la salvaguarda de costo en los pedidos comunes de E1 (Conclusiones); la hipótesis a probar es consultar RIGE solo cuando el pedido modifica permisos | Agente externo y desarrollador | Definir la regla de consulta acotada y repetir la medición con el protocolo de I.3.4 | Meta y no regresión conservadas, con la salvaguarda de costo de I.3.4 cumplida |
| Después, 9 a 18 meses | Adaptador de otra herramienta | Hipótesis sin demanda relevada: núcleo independiente (RNF-03) y separación de la retención por herramienta (XI.1.3) | Desarrollador de otra herramienta y patrocinador | Patrocinio por hito efectivo | Oráculo del adaptador sin diferencias y cero cambios en la capa `dominio`; retención y deduplicación separadas por herramienta |

La prevalencia es una medición descriptiva de la hoja de ruta, sin regla de perseverar o pivotar, y queda fuera de los experimentos del Instrumento 39 (Anexo III, D-26).

La consulta acotada se contrasta aparte de la integración con el agente. Los resultados de la medición final constan en las Conclusiones.

La capacidad disponible queda sin acreditar; los horizontes expresan rangos condicionales. La continuidad depende del esfuerzo medido en E-04 y del financiamiento de E-05.

## 36.3 · Lo que queda fuera

| Evolución | Motivo | Condición de reapertura |
|---|---|---|
| RF-13, vínculos entre elementos | Excede el período y las consultas que originan el problema. Agrega relaciones al documento y exige formato 3 | Consulta de usuario o hallazgo nuevo que requiera vínculos. Resolver compatibilidad: repetir análisis pierde acceso a documentos anteriores; conservarlo exige mantener lectores de formatos 2 y 3 |
| RF-14, estado resuelto completo por línea de comandos | Fuera del alcance del período | Un agente necesita el estado completo y se mide el costo de las invocaciones actuales |
| RF-15, ampliaciones diferidas | La matriz general por sujeto está disponible y confirmada por la referente el 17/11/2026 (C9); permanecen fuera la matriz de decisiones para una acción concreta y la consulta inversa | Consulta relevada que requiera identificar los agentes que pueden realizar una acción |
| macOS | Equipo de comprobación y uso real sin acreditar | Equipo con macOS y usuario disponibles para acreditar RNF-06 |
| H1, explicación generada | Necesidad sin acreditar; variabilidad y restricción de red | Sesión registrada que documente que las plantillas impiden corregir una regla; modelo local y resultado determinado por el núcleo |
| H2, clasificación asistida | Costo adicional de suscripción (~USD 20/mes sobre la meta de E-05) y clasificación manual suficiente en el período (XI.3) | Lectura y clasificación de notas trimestrales superan la capacidad manual en E-04 y patrocinio cubre el umbral ampliado en E-05 (XI.2; XI.3) |
| Caché por resumen de entradas | Margen suficiente en XI.1.2; E-01 persevera sin caché y la caché deja intacta la primera lectura | Proyectos reales de S-03 y S-04 acercan las consultas a 2000 ms y domina la lectura o la resolución |
| Comandos compuestos | Reproducir el análisis sintáctico excede L-02; RF-08 advierte el límite | Medición que acredite que la advertencia impide resolver consultas frecuentes |
| Optimización de la resolución de reglas | Ver XI.1.2 | Ver XI.1.2 |
| Integración con el agente | Postergada por la condición de este apartado; la API local de `2.0.0` sirve solo a la web y el contrato del agente sigue siendo la línea de comandos en JSON (Anexo III, D-25) | E-03 desfavorable por falta de incorporación al procedimiento y veredicto «Criterio cumplido» con el protocolo de I.3.4 |
| Consultas históricas por elemento | La comparación entre dos estados existe y queda confirmada por la referente el 17/11/2026 (C9; III.5); recorrer la historia exige abrir cada documento | Demanda acreditada de consulta histórica por elemento; para acceso directo en SQL, tabla nueva y migración explícita del esquema |

La integración mediante una habilidad o un servidor MCP local (protocolo de contexto de modelos) permanece postergada. Exige un resultado desfavorable de E-03 atribuido a que los usuarios no incorporan la consulta a su procedimiento. El veredicto «Criterio cumplido» en una medición con el protocolo de I.3.4 constituye otra condición, que la medición final no alcanza (Conclusiones). Integrada, su contraste mide consultas sin orden sobre oportunidades definidas, con umbral fijado antes (VII.4).


H2 exige que E-04 identifique lectura y clasificación de notas como parte del exceso de horas. Su evaluación acredita ahorro sin omitir cambios relevantes, con casos separados, segundo codificador y umbrales fijados antes (Instrumento 37, 37.3).

La optimización de la resolución se activa ante un proyecto real con más de 1000 reglas por agente en la búsqueda de S-03 y S-04. Reemplaza la comparación entre pares de reglas, que concentra el tiempo de `hallazgos`, o declara una cota soportada (XI.1.2).

## 36.4 · Criterio de versionado

Desde 1.0.0 se aplica MAYOR.MENOR.CORRECCIÓN, conforme a SemVer 2.0.0 (Preston-Werner, s. f.). El criterio y la entrega constan en XIII.1.

| Tipo de cambio | Número que aumenta | Ejemplo de aplicación a RIGE |
|---|---|---|
| Defecto corregido sin cambiar funciones | CORRECCIÓN | v2.0.0 → v2.0.1: corregir la presentación de una explicación sin alterar su contrato |
| Función nueva compatible | MENOR | v2.0.0 → v2.1.0: agregar un filtro opcional que conserve las consultas existentes |
| Cambio incompatible en datos, salida, interfaz o integración, incluido el retiro de rutas o del contrato de la API y de la interfaz web local | MAYOR | v2.x → v3.0.0: retirar un campo obligatorio de la salida |
| Cambio de la versión admitida de OpenCode | MAYOR | v2.x → v3.0.0: readaptar el producto a otra versión de OpenCode |

El cambio de la versión admitida de OpenCode aumenta la MAYOR porque RF-05 rechaza otras versiones. Un cambio incompatible del esquema de salida también aumenta la MAYOR por su efecto sobre las integraciones (RNF-08).

`v1.0.0 → v2.0.0` es MAYOR porque retira las rutas de la web de `v1.0.0`, con la salida de la línea de comandos idéntica salvo el número de versión declarado (XIII.1).

En la entrega original de la AE4, `+docs.1` es un metadato de compilación que conserva la versión 1.0.0 de `v1.0.0`, porque el código ejecutable permanece igual.

Las etiquetas publicadas se conservan fijas; cada corrección se publica con una etiqueta nueva. Los hitos de iteración anteriores se distinguen del criterio semántico vigente (V.2).
