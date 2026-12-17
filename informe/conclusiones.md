# CONCLUSIONES

## Respuesta al problema

La medición responde la pregunta de I.3 con cuatro hallazgos. El primero es que la falla existe y se concentra en un mecanismo: en la línea de base del 20 y el 21/10/2026, cinco de 33 problemas registran cambios de permisos declarados terminados sin efecto, los cinco corresponden a reglas con ruta absoluta y los 28 restantes registran cero (I.3). La referente confirma el 17/11/2026 el problema reformulado, aunque el mecanismo medido sigue sin observarse en su equipo (II.6.2 y II.6.3).

El segundo hallazgo explica la falla: ninguna de las 276 ejecuciones prueba el efecto. La hipótesis de I.3 la atribuye a esa forma de verificar, en la que el agente toma la regla listada como prueba de que funciona. El tercero es que toda intervención que obliga a contrastar el efecto corrige la falla observada. Con la indicación de consultar RIGE, la medición final resuelve los cinco problemas, cuatro atribuibles frente al control contemporáneo, sin regresiones, y la detección de defectos sembrados pasa de 8 a 10 de 11, sin falsos positivos; la instrucción de probar también resuelve los cinco (VI.5). El cuarto delimita lo propio de RIGE: contrastar sin ejecutar la acción y a menor costo que probar, con un diagnóstico que el agente consulta poco por su cuenta.

La versión medida, `v1.0.0`, implementa los dieciocho Must y los seis Should, con los límites de verificación de VI.5, y suma seis ampliaciones fuera del catálogo (III.3). La versión entregada, `2.0.0`, conserva ese alcance y la salida JSON de la línea de comandos, idéntica salvo el número de versión declarado. Por esa paridad, la suite sostiene sobre `2.0.0` el resultado de OE-1 a OE-3, y el veredicto de la medición alcanza lo que el agente lee en JSON (VI.5).

## Cumplimiento de los objetivos

La Tabla 66 relaciona los objetivos con sus criterios y resultados de cierre.

| **Objetivo** | **Criterio** | **Resultado** | **Estado** |
|---|---|---|---|
| OE-1, resolver | Cero fallas y cobertura completa en el conjunto de aceptación (I.2.4) | Valor efectivo y procedencia conformes bajo las condiciones de VI.5 | Alcanzado |
| OE-2, explicar | Coincidencia de decisiones y explicación de la regla determinante (I.2.4) | Decisiones y cadenas verificadas dentro del alcance de III.4, incluido el oráculo derivado para subagentes en RF-02 CA-3. Las topologías con `core.worktree` reciben advertencia (III.4) | Alcanzado |
| OE-3, verificar | Totalidad de defectos sembrados detectados, con cero falsos positivos (I.2.4) | Aceptación de los defectos y controles del manifiesto sin fallas (VI.5) | Alcanzado |
| OE-4, validar | Veredicto «Criterio cumplido» y conformidad de la referente (I.2.4) | Medido sobre `v1.0.0`. Veredicto «Meta alcanzada con costo excedido», sin réplica (VI.5). Conformidad expresada por correo, con constancia firmada pendiente (VI.6; Anexo II, A.II.1) | Sin alcanzar |
| Objetivo general | Aceptación técnica y efecto acreditado mediante veredicto y conformidad (I.2.3) | Resolver, explicar y verificar acreditados; falta el veredicto «Criterio cumplido» | Cumplido en lo técnico y sin acreditar en el efecto sobre el agente |

*Tabla 66. Cumplimiento de los objetivos al cierre. Fuente: elaboración propia sobre I.2, III.4, VI.5, VI.6, el Anexo I, A.I.8, y el Anexo II, A.II.1.*

El OE-4 queda sin alcanzar según la regla fijada antes de medir (I.3.4). La meta se cumple, pero en E1, el estrato de pedidos comunes sin falla previa, la mediana del cociente de costo llega a 1,153 frente al tope de 1,10, aunque el costo por pedido resuelto, 1,08, queda dentro (VI.5). Sin una falla que corregir, la consulta solo agrega costo. La referente antepone la protección de archivos sensibles al costo en tokens; esa valoración es posterior al dato y deja la regla y el veredicto sin cambios (VII.5).

## Aporte frente a la alternativa de probar

En la medición final, la instrucción de probar también resuelve cinco de cinco problemas. Por la regla del 24/10/2026, la reducción del éxito declarado falso queda sin atribución a RIGE, y el aporte se contrasta en costo y en diagnóstico mecánico (I.3.4; Anexo I, A.I.8). En costo, consultar RIGE cuesta menos que probar en ambos estratos, con una mediana del cociente de 0,726 en E2 y 0,655 en E1, porque probar abre sesiones de prueba anidadas. Como esas sesiones usan otro modelo, la ventaja se mantiene mientras su precio supere el 9 % (E2) y el 39 % (E1) del de lista (VI.5). En diagnóstico mecánico, `hallazgos` informa en los cinco problemas la ruta absoluta y una forma relativa válida, pero bajo instrucción general el agente lo invoca en uno solo (VI.5).

Fuera de la regla, la medición registra dos diferencias a favor de RIGE. Probar exige ejecutar la acción regulada y, ante una regla sin efecto, lee o edita archivos protegidos, mientras RIGE responde sin ejecutar la acción ni OpenCode. Al probar, además, el cargador de OpenCode crea paquetes en los directorios de configuración en 62 de 120 ejecuciones, y con RIGE esos directorios quedan intactos (resultado 23 de la Tabla A.I.1). La ventaja acreditada frente a probar es verificar en solo lectura y a menor costo; el uso espontáneo del diagnóstico queda por lograr.

## Alcance y límites

La validez de la medición queda acotada por la cuota, que impide la réplica con Charles, el brazo con RIGE disponible y el contraste fuera del árbol, y por un único ejecutor que decide el veredicto (VI.5; Anexo I, A.I.8). Los límites del banco y del diseño, junto con el modelo único y la versión fija de OpenCode que restringen la generalización, constan en II.2.4. Los pedidos resueltos por USD pasan de 12,18 a 12,42 en E2 y de 15,33 a 14,20 en E1, sin mejora neta del conjunto. Sin medición del tiempo humano ahorrado, la contribución a la meta 8.2 queda sin acreditar (I.4.3; VI.5).

En cuanto al producto, los agentes definidos en Markdown, formato de la definición de Charles (Anexo I, A.I.10), se listan con sus permisos sin resolver (III.4). OE-3 se cumple sobre los defectos sembrados y con la definición de RE-03, que considera sin uso al elemento sin referencia declarada; un subagente sin referencia puede seguir disponible para el agente primario por la herramienta `task` (III.4). La API local carece de autenticación y RIGE supone un equipo de un solo usuario (Anexo III, D-30).

## Trabajo futuro

El exceso de costo en E1 y la consulta del diagnóstico en uno de cinco problemas orientan la hoja de ruta hacia la consulta acotada a los pedidos que modifican permisos (XI.4). La integración con el agente mediante una skill o un servidor MCP local depende de alcanzar antes el veredicto «Criterio cumplido» y de un resultado de E-03 que muestre que los usuarios omiten la consulta (XI.4). E-03 mide la adopción con cualquiera de las dos interfaces, y E-06, la seguridad frente a probar (XI.2). La prevalencia en campo, sobre repositorios públicos y en EMSA, es una medición descriptiva de la hoja de ruta. Cada readaptación a otra versión de OpenCode implica una versión MAYOR (XIII.1), y la corrección del falso positivo de subagente sin uso, ya implementada fuera de la etiqueta entregada, espera una versión nueva (XI.4).
