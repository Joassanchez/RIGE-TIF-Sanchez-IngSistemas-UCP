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

RF-05, RF-08 y RF-09 extienden CU-01 y CU-03. Ante otra versión, CU-01 advierte y entrega salida vacía y código 1 por línea de comandos (RF-05, CA-1 y CA-2). CU-03 advierte y omite la decisión ante comandos compuestos. RF-03 es el canal transversal del agente externo. La Tabla 31 detalla los casos de uso excluidos del producto mínimo viable y su iteración prevista.

| **Casos de uso expresamente excluidos del producto mínimo viable**                                 | **Iteración prevista**                                                           |
|----------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------|
| Informar la disponibilidad de la herramienta para el modelo junto con la decisión (RF-10, Should) | Tercera iteración; excluido del MVP del plan e incorporado en `v1.0.0` (apartado III.3) |
| Consultar el resumen del ecosistema por tipo de elemento y por tipo de hallazgo (RF-11, Should)    | Tercera iteración; excluido del MVP del plan e incorporado en `v1.0.0` (apartado III.3) |
| Informar la localización de cada declaración en el formato `ruta:línea:columna` (RF-12, Should)   | Tercera iteración; excluido del MVP del plan e incorporado en `v1.0.0` (apartado III.3) |
| Explorar las relaciones entre los elementos del ecosistema (RF-13, Could)                          | Fuera del período                                                                |
| Consultar por línea de comandos el estado resuelto completo (RF-14, Could)                         | Fuera del período                                                                |
| Consultar la matriz de agentes por tipo de permiso y la consulta inversa por acción (RF-15, Won't) | Fuera del período; evaluado al cierre en la hoja de ruta (XI.4)                  |
| Listar por línea de comandos los elementos distintos de los agentes (decisión L-06) | Fuera del período |

*Tabla 31. Casos de uso excluidos del producto mínimo viable, con la iteración prevista. Fuente: elaboración propia sobre los apartados III.3 y III.4.*

Nota: RNF-06, RNF-07 y RNF-08 quedan excluidos del MVP del plan; RNF-08 se incorpora en `v1.0.0` durante la tercera iteración (III.3; VI.1).

El aprendizaje validado contrasta la reducción del éxito declarado falso y la corrección de la verificación del ecosistema y de la consulta programática (Ries, 2011/2017). Las hipótesis y sus condiciones de contraste constan en I.3.4.

El prototipo `v1` es un esqueleto arquitectónico ejecutable (Cockburn, 2004): implementa CU-02 mínimo, precedido por CU-01 mínimo, con tres entradas de archivo y una clave. La interfaz local recibe el proyecto y la consulta; adaptador y núcleo aplican RD-01, con prevalencia de la última declaración. El almacén escribe y recupera resolución, valores y procedencia según RR-01 y RF-17. La interfaz devuelve valor, procedencia y declaraciones desplazadas. El recorrido acredita RNF-03 y la coincidencia con el comando nativo por agente. Permisos y línea de comandos corresponden a la segunda iteración (apartado V.1).

El prototipo `v1` deja sin probar el evaluador de permisos incorporado, la cadena de reglas y los subagentes, el contrato de la línea de comandos y la detección de hallazgos.

La revisión etiquetada [v1](https://github.com/Joassanchez/RIGE-TIF-Sanchez-IngSistemas-UCP/releases/tag/v1), commit `a57c26b`, tiene una corrida exitosa de integración continua, n.º 38822464930 del 15/10/2026. Comprueba Ubuntu y Windows e incluye la comparación con OpenCode 1.18.25 (Anexo III, A.III.9).
