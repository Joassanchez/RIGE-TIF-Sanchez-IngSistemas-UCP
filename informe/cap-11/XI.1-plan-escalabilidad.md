## XI.1 · Plan de escalabilidad técnica y de negocio

El rendimiento expresa el tiempo con una carga dada (RNF-07); la escalabilidad examina cómo crecen tiempo y costo al multiplicar la carga, los usuarios o las versiones. La capacidad técnica se examina sobre `v1.0.0`: importa el tiempo de respuesta de una instalación ante proyectos mayores. La continuidad del negocio depende, en cambio, del costo de readaptar esa instalación a OpenCode y del financiamiento disponible. La cantidad de usuarios agrega instalaciones locales, mientras que las versiones del proveedor agregan trabajo de mantenimiento.

### XI.1.1 · Supuestos y alcance de la evidencia

La Tabla 52 distingue lo medido, lo relevado y lo estimado. Un resultado sobre escenarios construidos acredita capacidad en esas condiciones; la representatividad del escenario sigue sujeta al relevamiento de proyectos reales. Los supuestos y sus protocolos completos corresponden al Instrumento 39 (Portafolio Digital, punto a).

| ID | Supuesto | Tipo | Origen | Qué pasa si es falso | Experimento |
|---|---|---|---|---|---|
| S-01 | La invocación completa crece como máximo en proporción al número de archivos | Técnico | Medido: ensayo de escala del 15/11/2026 sobre `v1.0.0`, diez corridas por consulta, de 32 a 311 archivos. Cocientes del peor caso entre 1,62 y 2,02 (Anexo I, A.I.11) | Se reduce el margen y se recalcula con el crecimiento observado | E-01 |
| S-02 | La ventana aplicable a la consulta continúa en 2000 ms | Técnico | Relevado: RNF-07 y validación del 26/09/2026. La revisión con la referente permanece abierta (VI.5) | Cambian los márgenes y los umbrales de los experimentos | Revisión del umbral con la referente |
| S-03 | Los 32 archivos del escenario representan el tamaño relevante de un proyecto real | Ambos | Relevado: doble de openchamber (openchamber, 2026), seleccionado mediante la búsqueda de repositorios descrita en la ficha de RNF-07 del Anexo III. La referente carece del dato (Anexo III, D-29) | Un proyecto mayor desplaza la carga inicial; RNF-07 exige el doble del mayor observado | Repetir la búsqueda con la misma consulta, entre 0 y 3 meses |
| S-04 | Un proyecto real declara menos de 1000 reglas de permiso por agente | Técnico | Estimado: el escenario de referencia contiene tres reglas de permiso. La cota requiere contraste en proyectos reales (Instrumento 39, 39.1) | La detección de reglas sin efecto consume la ventana de respuesta | Contar reglas por agente en la búsqueda de S-03 |
| S-05 | La web responde con tiempos aceptables con 20 resoluciones retenidas y solicitudes simultáneas | Técnico | Estimado: retención de 20 por proyecto en el almacén. Carga sin medir (IX.2) | Se degrada la respuesta web o aparece un error de almacén; las consultas en memoria conservan su independencia | E-02 |
| S-06 | Más usuarios agregan instalaciones locales y conservan la carga por proceso | Ambos | Relevado: L-04. Medido el 15/11/2026: comparación sin diferencias y cero conexiones salientes (Anexo I, A.I.11) | Un servidor compartido exige otro diseño y costo, además de revisar L-04 y RNF-05 | Frontera validada y red medida; sin experimento adicional |
| S-07 | Cada readaptación insume hasta 22 h | Ambos | Estimado: intervalo de 4 a 22 h por intervención y agrupación trimestral (X.3; X.5) | El costo excede el punto de equilibrio presupuestado | E-04 |
| S-08 | La agrupación trimestral alcanza para la cadencia de OpenCode | Ambos | Relevado: conteo y clasificación propios de notas del proveedor, enero a septiembre de 2026. La cantidad de readaptaciones necesarias queda sin determinar (Anexo III, A.III.3) | Se excede la cota de horas y crece el tiempo durante el cual RF-05 excluye versiones nuevas | E-04 y actualización trimestral del conteo |
| S-09a | Un desarrollador ajeno al proyecto adopta RIGE sin instrucción externa: 4 de 5, o 6 de 10 tras repetir | Negocio | Estimado: falta un usuario externo identificado. El uso propio del 11/11/2026 corresponde al desarrollo del proyecto (IV.1; VII.1) | Se examina la causa del abandono antes de ampliar el producto | E-03 |
| S-09b | Un agente consulta RIGE sin que se le ordene | Ambos | Estimado, sin valor asumido: la consulta instruida pertenece al protocolo de medición, separado de la adopción espontánea (I.3.4) | El uso depende de la instrucción del desarrollador o de una integración | Contraste condicionado a la integración de XI.4 |
| S-10 | El patrocinio voluntario cubre USD 44,25 por mes de sostenimiento | Negocio | Estimado: niveles de aporte y meta mensual derivados del presupuesto, sin ingresos acreditados (X.3) | RIGE conserva la versión soportada y advierte la diferencia de versión | E-05 |

*Tabla 52. Supuestos del plan de escalabilidad. Fuente: elaboración propia sobre el Instrumento 39, el presupuesto y la evidencia de `v1.0.0` registrada en el Anexo I, A.I.11.*

S-03, S-06 y S-09b son técnicos y de negocio: el tamaño condiciona la utilidad, la ejecución local determina el costo por usuario y la consulta espontánea condiciona la integración y la adopción. S-07 y S-08 son técnicos y de negocio a la vez: las horas de readaptación constituyen el costo que fija el punto de equilibrio (X.3).

### XI.1.2 · Prueba de los diez

Se mide la invocación completa mediante el arnés, con diez corridas por consulta, en el contenedor de referencia sin red, el 15/11/2026. Se comparan escenarios construidos de 32 y 311 archivos y una serie separada de reglas de permiso. La sesión carece de control de la carga del anfitrión; la profundidad de directorios y el contenido por elemento permanecen constantes (Anexo I, A.I.11).

| Componente | Carga actual medida | Carga × 10 | Ventana o capacidad | Margen | ¿Cede? | Medida |
|---|---|---|---|---|---|---|
| Consultas por línea de comandos | 32 archivos; `permiso --explicar`: 83,594 ms | 311 archivos; misma consulta: 168,854 ms | 2000 ms, ventana adoptada para el experimento | ≈ 11,8 | No | Se persevera sin caché |
| `hallazgos`, pocas reglas | 3 reglas en el escenario; medido con 10: 80,852 ms | 100 reglas: 89,528 ms | 2000 ms | ≈ 22,3 | No | Contrastar la carga real |
| `hallazgos`, cota de S-04 | 1000 reglas por agente: 527,205 ms | 10 000 reglas: 62 214,474 ms | 2000 ms | ≈ 0,03 | Sí, primero entre los componentes medidos | Perfilar por etapa y optimizar resolución y lectura, o declarar una cota soportada |
| Almacén y flujo web | Sin carga medida; 20 resoluciones por proyecto, cantidad de proyectos sin acotar | Sin medir | Retención por proyecto | Sin determinar | Fuera del ranking | E-02 |

*Tabla 53. Prueba de los diez sobre `v1.0.0`. Fuente: elaboración propia sobre el ensayo de escala del 15/11/2026 y el almacén descrito en IX.2. La serie de reglas usa un archivo sintético (registro de la evidencia, Anexo I, A.I.11).*

Del lado del negocio cede primero la readaptación (XI.1.3).

La carga multiplicada está medida: la extrapolación lineal de la misma consulta da 2000 ÷ 835,94 ≈ 2,4 de margen, también dentro de la ventana. El crecimiento de `hallazgos` entre 1000 y 10 000 reglas tiene un cociente de 118. Hasta la cota de S-04, el peor caso es 527,205 ms, dentro de la ventana.

La serie usa un archivo, un agente y un sujeto (`read`), solo mide `hallazgos` y deja `valores` y `permiso` sin medir con reglas en `v1.0.0`; el cruce de 2000 ms queda entre 1000 y 10 000 reglas.

En ese ensayo, las medianas de lectura y resolución son 56 y 380 ms con 1000 reglas, y 3902 y 35 911 ms con 10 000. La etapa «resolución» incluye la detección y la preparación de la respuesta de `hallazgos`. La búsqueda compara cada regla con las posteriores del mismo agente y sujeto; agrupar solo por ambos conserva el costo del escenario medido.

Se posterga el perfilado de la resolución por etapa y la optimización de la que domine. En la detección, la medida compara cada regla solo con las posteriores que pueden abarcarla, agrupadas por patrón. Con 10 000 reglas, la lectura sola supera la ventana: la evolución abarca también su optimización o una cota declarada de reglas por agente soportadas.

La activa un proyecto real con más de 1000 reglas por agente, identificado en la búsqueda de S-03 y S-04. La arquitectura admite modificar la lectura del adaptador y la resolución y detección del núcleo sin cambiar el contrato del adaptador (IX.1). La caché deja intacto el costo de la primera lectura de cada configuración.

### XI.1.3 · Interdependencia técnica y de negocio

La ejecución local sin red, fijada por L-04 y RNF-05, anula el costo marginal de infraestructura por usuario. Esa frontera descarta el servicio alojado pago y deja el retorno al producto sin registro automático (IV.1; VII.4). La versión fija exigida por RF-05 traslada el crecimiento del costo a la readaptación, con independencia del margen de rendimiento. Seguir cada versión con cambios declarados representa entre 1,07 y 9,02 veces el costo del proyecto del período, según la estimación propia sobre las notas de enero a septiembre de 2026 (Anexo III, A.III.3). La política trimestral agrupa ese trabajo y su presupuesto se desarrolla en X.3. Las horas estimadas por intervención constan en X.5.

En sentido inverso, el patrocinio por hito delimita la ampliación a otra herramienta prevista en el modelo de negocio (IV.2). El núcleo independiente admite un adaptador distinto; RNF-03 comprueba esa sustitución con uno ficticio, sin cambios en el núcleo. El modelo de datos introduce otra restricción: la identidad del proyecto depende de su ruta y la retención elimina resoluciones por proyecto, sin distinguir herramienta (IX.2). Dos adaptadores sobre la misma ruta comparten el cupo y desalojan sus resoluciones entre sí. La tabla de resoluciones ya registra la herramienta. La ampliación requiere filtrar por proyecto y herramienta en retención, listados y selección para deduplicar, además del adaptador financiado. Un índice adicional, si resulta necesario al medir, requiere su guion de actualización del esquema.

La adopción, la readaptación y el financiamiento forman una dependencia circular. E-03 requiere usuarios con una versión soportada; E-04 consume horas antes de acreditar ingresos; E-05 solicita financiar continuidad con adopción aún supuesta. El intercambio con patrocinadores conserva los límites de cobertura de VII.5. Si falta financiamiento, la capacidad técnica disponible conserva utilidad solo dentro de la versión soportada.
