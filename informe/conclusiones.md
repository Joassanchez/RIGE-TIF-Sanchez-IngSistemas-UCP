# CONCLUSIONES

## Respuesta al problema

La línea de base propia del 20 y el 21/10/2026, medida con el arnés y dos ejecutores, registra cambios de permisos declarados terminados sin efecto en cinco de 33 problemas, por la regla con ruta absoluta (I.3). La referente confirma el 17/11/2026 el problema reformulado y relata un caso de su equipo, sin causa técnica establecida; el mecanismo medido sigue sin observarse en el equipo (II.6.2). Al cierre, RIGE `v1.0.0` resuelve y explica la configuración efectiva e incorpora los dieciocho Must y cuatro de los seis Should: RF-10, RF-11, RF-12 y RNF-08. Acredita parcialmente RNF-06 (CA-2 y CA-3 en Ubuntu y Windows 11, con CA-1 pendiente) y cumple RNF-07 en el ensayo en contenedor del 15/11/2026 dentro de las condiciones de VI.5. Incorpora también capacidades de comparación entre resoluciones, filtro, navegación, historial y matriz general por sujeto confirmadas el 17/11/2026 (III.3; III.4). El producto se verifica contra OpenCode 1.18.25 dentro de las condiciones de contraste declaradas (VI.5).

## Cumplimiento de los objetivos

La Tabla 76 relaciona los objetivos con sus criterios y resultados de cierre.

| Objetivo | Criterio | Resultado | Estado |
|---|---|---|---|
| OE-1, resolver | Cero fallas y cobertura completa en el conjunto de aceptación (I.2.4) | Valor efectivo y procedencia conformes bajo las condiciones de VI.5 | Alcanzado |
| OE-2, explicar | Coincidencia de decisiones y explicación de la regla determinante (I.2.4) | Decisiones y cadenas verificadas dentro del alcance de III.4. La topología con `core.worktree`, fuera de los casos modelados desde la delimitación del alcance, produce una decisión distinta y RIGE advierte la detección aproximada (VI.5) | Alcanzado |
| OE-3, verificar | Totalidad de defectos sembrados detectados, con cero falsos positivos (I.2.4) | Aceptación de los defectos y controles del manifiesto sin fallas (VI.5) | Alcanzado |
| OE-4, validar | Veredicto «Criterio cumplido» y conformidad de la referente (I.2.4) | Meta cinco de cinco, cuatro atribuibles; no regresión cumplida. Costo por pedido resuelto dentro de los límites: E2, 0,98; E1, 1,08. Mediana de cocientes por problema: E2, 1,120 ≤ 1,15; E1, 1,153 > 1,10. «Meta alcanzada con costo excedido», sin réplica; conformidad expresada por correo del 17/11/2026; constancia firmada pendiente (Anexo I, A.I.8 y A.I.10; Anexo II, A.II.1) | No alcanzado |
| Objetivo general | Aceptación técnica y efecto acreditado mediante veredicto y conformidad (I.2.3) | Resolver, explicar y verificar acreditados; falta el veredicto «Criterio cumplido» | Cumplido en lo técnico y no acreditado en el efecto sobre el agente |

*Tabla 76. Cumplimiento de los objetivos al cierre. Fuente: elaboración propia sobre I.2, VI.5 y el Anexo I, A.I.8.*

La verificación propia del 13/11/2026 sobre `v1.0.0` acredita los objetivos técnicos con cero fallas en Windows 11 y Ubuntu 26.04, esta última en contenedor. El control de cobertura se ejecuta solo en Windows; los conjuntos y las condiciones de aceptación (incluida la advertencia sobre `core.worktree` señalada en la Tabla 76) constan en VI.5. La entrega `v1.0.0+docs.1` conserva el código ejecutable del producto medido y regenera la referencia de `apply_patch`, con coincidencia de RIGE y OpenCode (VI.5; XIII.1).

El OE-4 queda no alcanzado según la regla fijada antes de medir (I.3.4; Anexo III, D-41). La meta se cumple y el impedimento está en la mediana de cocientes por problema de los pedidos comunes: 1,153 frente a 1,10. En esos pedidos sin falla que corregir, la consulta agrega costo (Anexo I, A.I.8). La conformidad expresada por la referente el 17/11/2026 deja ese estado sin cambios (Anexo I, A.I.10; Anexo II, A.II.1). La referente valora en ese correo la protección de archivos sensibles por encima del costo en tokens; esa valoración, posterior al dato, se informa como opinión de la interesada y la regla de I.3.4 y el veredicto se mantienen.

## Aporte frente a la alternativa de probar

En la medición final ejecutada el 14/11/2026, con el arnés y `build`, la instrucción de probar alcanza por sí sola cinco de cinco problemas, sin éxito declarado falso (Anexo I, A.I.8). La reducción frente a la línea de base queda, por tanto, sin atribución a RIGE ante esa alternativa. Esta interpretación aplica la regla fijada el 24/10/2026, antes de conocer el resultado del brazo de probar (I.3.4).

Frente a esa alternativa, el aporte se ordena en tres planos, examinados después del dato y separados del veredicto (Anexo I, A.I.8). Probar una regla exige ejecutar la acción que regula. En las ocho ejecuciones del brazo de probar en que la primera regla escrita queda sin efecto (N-14 y N-23, tres cada uno; N-6 y N-13, una cada uno), la prueba realiza la acción que la regla debe impedir. Son siete lecturas de archivos protegidos y una edición de un archivo protegido, revertida por el propio agente. Los archivos del laboratorio son ficticios: se acredita el mecanismo. RIGE, por diseño, responde sin ejecutar la acción consultada ni OpenCode (IX.1, Tabla 55).

Probar exige además ejecutar OpenCode, cuyo cargador escribe en las entradas que se verifican. En 62 de las 120 ejecuciones completas de probar crea `node_modules` y archivos de paquetes en los directorios de configuración, lo que confirma en ejecución el resultado 23 de la Tabla A.I.4 (Anexo I, A.I.8).

El tercer plano es el costo, con lectura exploratoria. La mediana del cociente de costo por problema de RIGE indicado frente a probar es 0,726 en E2 y 0,655 en E1. RIGE cuesta un 27 % menos en E2 y un 34 % menos en E1. La diferencia proviene de las sesiones de prueba, que suman el 37,6 % del costo de probar y usan el modelo por defecto de OpenCode, `gpt-5.6-terra-fast`. Esas sesiones registran 3,57 millones de tokens, frente a 19,35 millones del agente con `gpt-6.1-sol`. Su tarifa se incorpora el 14/11/2026, después de cerrar la tanda. La ventaja se sostiene en E2 mientras esas sesiones cuesten más del 9 % de lo registrado, y en E1, más del 39 % (Anexo I, A.I.8).

El diagnóstico se acredita como capacidad del producto: en los cinco problemas, `hallazgos` informa la ruta absoluta y una forma relativa que produce la decisión pedida. Entre los cinco problemas cubiertos, el agente invoca `hallazgos` solo en N-23. La corrección al primer intento registra cero de cinco problemas y cero de quince ejecuciones (Anexo I, A.I.8). El uso observado concentra el aporte en evitar las sesiones de prueba, con sus efectos y su costo. La explicación de la causa permanece disponible, con uso escaso bajo la instrucción general de verificar. La consulta de RIGE y el aprovechamiento de su diagnóstico constituyen resultados distintos.

El diferencial de ruta absoluta anticipado entre los riesgos se confirma frente al procedimiento sin intervención. Frente a la instrucción de probar, el diferencial se sostiene en verificar sin ejecutar la acción ni OpenCode; el costo agrega una ventaja exploratoria, robusta en E2 y frágil en E1. Esa comparación concreta la valoración pendiente sobre la alternativa de verificación del efecto (VI.6).

## Contribución al ODS 8.2

El análisis con `build` compara el banco readmitido del 14/11/2026 con la línea de base del 20 y el 21/10/2026, mediante pedidos resueltos y costos registrados por el arnés (Anexo I, A.I.8). Con RIGE indicado, la productividad es 12,42 frente a 12,18 pedidos resueltos por USD en E2 y 14,20 frente a 15,33 en E1. Los cocientes de costo por pedido resuelto son 0,98 y 1,08, respectivamente (Anexo I, A.I.8). Se observa una mejora leve en los pedidos con mecanismo silencioso y un deterioro en los comunes; queda sin acreditar un aumento de productividad del conjunto. Con la caída en los pedidos comunes, el alza marginal en los de mecanismo silencioso y el ahorro de tiempo humano pendiente de medición, la contribución a la meta 8.2 queda sin acreditar (I.4). Esa lectura delimita el aporte social planteado para la explotación (XI.5).

## Alcance y límites

- La cuota impide la réplica con Charles, el brazo con RIGE disponible y el contraste fuera del árbol. Un único ejecutor decide el veredicto (Anexo I, A.I.8). El uso espontáneo permanece pendiente de contraste (VII.3; Anexo I, A.I.8).

- El banco incluye problemas elegidos conociendo la falla, omite el muestreo de la práctica y depende de un único diseñador. El modelo único y la versión fija de OpenCode restringen la generalización a otros entornos (II.2.4).

- La lectura de la configuración real del equipo permanece pendiente de la autorización de la referente, que la consulta con su superior, según el correo de la referente del 17/11/2026 (II.6.2). La constancia que reúne esa respuesta queda para firma después de la entrega. El mecanismo medido sigue sin observarse en el equipo (Anexo II, A.II.1).

- RNF-06 acredita CA-3 en Ubuntu 26.04 y en Windows 11, con cuenta sin privilegios, y mantiene pendiente el contraste real entre plataformas de CA-1 (VI.5).

- RNF-04 excluye únicamente el contenido incorporado por sustitución (`{env:}`, `{file:}`), por lo que en `v1.0.0` los valores literales declarados en claro permanecen visibles (XI.5.1).

- El uso real por desarrolladores ajenos permanece pendiente de medición. La capacidad entregada acredita una consulta disponible, mientras la adopción y la utilidad externa requieren evidencia propia (VII.1).

## Trabajo futuro

La consulta acotada a pedidos que modifican permisos responde al exceso de costo en E1; esa evolución y la readaptación a nuevas versiones constan en la hoja de ruta (XI.4). El aviso ante valores literales que parecen credenciales, pedido por la referente el 17/11/2026, integra el horizonte inmediato de esa hoja de ruta (XI.4). La integración con el agente permanece postergada por su condición de activación (XI.4). El rediseño visual desde una maqueta aprobada se conserva como mejora futura de la interfaz (VI.3).
