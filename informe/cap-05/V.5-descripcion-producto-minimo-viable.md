## V.5 · Descripción del producto mínimo viable

El MVP comprende cuatro objetivos del usuario y una subfunción (Cockburn, 2001). Los casos y requisitos transversales de la Tabla 30 satisfacen los dieciocho Must del catálogo (apartado III.5). CU-01 es la subfunción incluida por los demás casos. El desarrollador opera ambas interfaces; el agente externo consume la línea de comandos.

| **Casos de uso que el producto mínimo viable incluye**                                                                                                                                                | **Requisitos que satisface (ID)**      |
|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------|
| CU-01 · Analizar un proyecto: descubrir sus entradas, verificar la versión instalada de OpenCode y obtener la resolución. La web la guarda en el almacén; la línea de comandos resuelve en memoria sin escribir en él. | RF-04, RF-05, RF-17 |
| CU-02 · Consultar el estado efectivo de un agente: el valor de cada clave o de la solicitada, con su procedencia, las declaraciones desplazadas o su condición de implícito (desarrollador y agente externo) | RF-01, RF-06                           |
| CU-03 · Consultar si un agente puede realizar una acción, con la cadena de reglas, la regla determinante y su explicación (desarrollador y agente externo)                                            | RF-02, RF-06, RF-08, RF-09             |
| CU-04 · Revisar los hallazgos del ecosistema, con su localización y su causa (desarrollador y agente externo)                                                                                        | RF-07                                  |
| CU-05 · Explorar los agentes del proyecto, declarados y nativos (desarrollador y agente externo)                                                                             | RF-16                                  |
| Requisitos transversales: salida por línea de comandos estructurada, determinista y versionada; solo lectura y fidelidad; núcleo independiente; contenido de sustituciones protegido; cero conexiones salientes; web local segura; licencia del código incorporado conservada | RF-03, RNF-01, RNF-02, RNF-03, RNF-04, RNF-05, RNF-09, RNF-10 |

*Tabla 30. Casos de uso incluidos en el producto mínimo viable y requisitos que satisfacen. Fuente: elaboración propia sobre el catálogo del apartado III.5.*

RF-05, RF-08 y RF-09 extienden CU-01 y CU-03. Ante otra versión, CU-01 rechaza los resultados con aviso: salida vacía y código 1 por línea de comandos (RF-05, CA-1 y CA-2). CU-03 advierte y omite la decisión ante comandos compuestos. RF-03 es el canal transversal del agente externo. La Tabla 31 detalla los casos de uso excluidos del producto mínimo viable y su iteración prevista.

| **Casos de uso expresamente excluidos del producto mínimo viable**                                 | **Iteración prevista**                                                           |
|----------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------|
| Informar la disponibilidad de la herramienta para el modelo junto con la decisión (RF-10, Should) | Tercera iteración, si los Must liberan horas |
| Consultar el resumen del ecosistema por tipo de elemento y por tipo de hallazgo (RF-11, Should)    | Tercera iteración, si los Must liberan horas |
| Informar la localización de cada declaración en el formato `ruta:línea:columna` (RF-12, Should)   | Tercera iteración, si los Must liberan horas |
| Explorar las relaciones entre los elementos del ecosistema (RF-13, Could)                          | Fuera del período                                                                |
| Consultar por línea de comandos el estado resuelto completo (RF-14, Could)                         | Fuera del período                                                                |
| Consultar la matriz de agentes por tipo de permiso y la consulta inversa por acción (RF-15, Won't) | Fuera del período (III.4) |
| Listar los elementos distintos de los agentes (límite L-06) | Fuera del período |

*Tabla 31. Casos de uso excluidos del producto mínimo viable, con la iteración prevista. Fuente: elaboración propia sobre los apartados III.4 y III.5.*

*Nota.* RNF-06 y RNF-07, acreditados en la estabilización de la cuarta iteración, y RNF-08, condicionado en la tercera, quedan fuera del MVP.

El aprendizaje validado contrasta la reducción del éxito declarado falso y la corrección de la verificación del ecosistema y de la consulta programática (Ries, 2011). Las hipótesis y sus condiciones de contraste constan en I.2.4 y I.3.4.

El prototipo `v1` es un esqueleto arquitectónico ejecutable (Cockburn, 2004) que implementa CU-02 mínimo, precedido por CU-01 mínimo, sobre tres entradas de archivo y una clave. Atraviesa interfaz local, adaptador, núcleo y almacén: aplica RD-01, persiste y recupera la resolución con su procedencia (RR-01, RF-17) y devuelve valor, procedencia y declaraciones desplazadas, coincidentes con el comando nativo por agente (RNF-03). Los permisos, la línea de comandos y los hallazgos corresponden a las iteraciones 2 y 3. La etiqueta `v1` (`a57c26b`) y su corrida exitosa de la CI del 15/10/2026 constan en el Anexo III, A.III.8, y el enlace al repositorio, en XIII.1.
