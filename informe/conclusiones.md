# CONCLUSIONES

## Respuesta al problema

La línea de base propia del 20 y el 21/10/2026, medida con el arnés y dos ejecutores, registra cambios de permisos declarados terminados sin efecto en cinco de 33 problemas, por la regla con ruta absoluta (I.3). Al cierre, RIGE `v1.0.0` resuelve y explica la configuración efectiva e incorpora los dieciocho Must y cuatro de los seis Should: RF-10, RF-11, RF-12 y RNF-08. Incorpora además capacidades de comparación entre resoluciones, filtro, navegación, historial y matriz general por sujeto pendientes de validación (III.3; III.4). El producto se verifica contra OpenCode 1.18.25 dentro de las condiciones de contraste declaradas (VI.5).

## Cumplimiento de los objetivos

La Tabla 76 relaciona los objetivos con sus criterios y resultados de cierre.

| Objetivo | Criterio | Resultado | Estado |
|---|---|---|---|
| OE-1, resolver | Cero fallas y cobertura completa en el conjunto de aceptación (I.2.4) | Valor efectivo y procedencia conformes bajo las condiciones de VI.5 | Alcanzado |
| OE-2, explicar | Coincidencia de decisiones y explicación de la regla determinante (I.2.4) | Decisiones y cadenas verificadas dentro del alcance de III.4. La topología con `core.worktree`, fuera de los casos modelados desde la delimitación del alcance, produce una decisión distinta y RIGE advierte la detección aproximada (VI.5) | Alcanzado |
| OE-3, verificar | Totalidad de defectos sembrados detectados, con cero falsos positivos (I.2.4) | Aceptación de los defectos y controles del manifiesto sin fallas (VI.5) | Alcanzado |
| OE-4, validar | Veredicto «Criterio cumplido» y conformidad de la referente (I.2.4) | Meta cinco de cinco, cuatro atribuibles; no regresión cumplida. Costo por pedido resuelto dentro de los límites: E2, 0,98; E1, 1,08. Mediana de cocientes por problema: E2, 1,120 ≤ 1,15; E1, 1,153 > 1,10. «Meta alcanzada con costo excedido», sin réplica; conformidad pendiente (Anexo I, A.I.8) | No alcanzado |
| Objetivo general | Aceptación técnica y efecto acreditado mediante veredicto y conformidad (I.2.3) | Resolver, explicar y verificar acreditados; falta el cumplimiento de las condiciones de validación | Cumplido en lo técnico y no acreditado en el efecto sobre el agente |

*Tabla 76. Cumplimiento de los objetivos al cierre. Fuente: elaboración propia sobre I.2, VI.5 y el Anexo I, A.I.8.*

La verificación propia del 13/11/2026 sobre `v1.0.0` acredita los objetivos técnicos con cero fallas en Windows 11 y Ubuntu 26.04, esta última en contenedor. El control de cobertura se ejecuta solo en Windows; los conjuntos y las condiciones de aceptación constan en VI.5. La topología con `core.worktree`, fuera de los casos modelados en III.4 desde la delimitación del alcance, produce una decisión distinta y RIGE advierte la detección aproximada (VI.5). La entrega `v1.0.0+docs.1` conserva el código ejecutable del producto medido y regenera la referencia de `apply_patch`, con coincidencia de RIGE y OpenCode (VI.5; XIII.1).

El OE-4 queda no alcanzado según la regla fijada antes de medir (I.3.4; Anexo III, D-41). La meta se cumple y el impedimento está en la mediana de cocientes por problema de los pedidos comunes: 1,153 frente a 1,10. En esos pedidos sin falla que corregir, la consulta agrega costo (Anexo I, A.I.8). Una eventual conformidad de la referente conserva ese estado.

## Aporte frente a la alternativa de probar

En la medición final ejecutada el 14/11/2026, con el arnés y `build`, la instrucción de probar alcanza por sí sola cinco de cinco problemas, sin éxito declarado falso (Anexo I, A.I.8). La reducción frente a la línea de base queda, por tanto, sin atribución a RIGE ante esa alternativa. Esta interpretación aplica la regla fijada el 24/10/2026, antes de conocer el resultado del brazo de probar (I.3.4).

Con el costo completo de cada procedimiento, la mediana del cociente de costo por problema de RIGE indicado frente a probar es 0,726 en E2 y 0,655 en E1. RIGE cuesta un 27 % menos en E2 y un 34 % menos en E1 (Anexo I, A.I.8). La ventaja proviene de que el agente con RIGE omite las sesiones de prueba. En la medición del 14/11/2026 con el arnés y `build`, esas sesiones suman el 37,6 % del costo de probar y usan el modelo por defecto de OpenCode, `gpt-5.6-terra-fast`. Su tarifa se incorpora el 14/11/2026 después de cerrar la tanda. El monto del ahorro depende del modelo y la tarifa de esas sesiones (Anexo I, A.I.8).

El diagnóstico se acredita como capacidad del producto: en los cinco problemas, `hallazgos` informa la ruta absoluta y una forma relativa que produce la decisión pedida. Entre los cinco problemas cubiertos, el agente invoca `hallazgos` solo en N-23. La corrección al primer intento registra cero de cinco problemas y cero de quince ejecuciones (Anexo I, A.I.8). El uso observado concentra el aporte en el ahorro por evitar las sesiones de prueba. La explicación de la causa permanece disponible, con uso escaso bajo la instrucción general de verificar. La consulta de RIGE y el aprovechamiento de su diagnóstico constituyen resultados distintos.

El diferencial de ruta absoluta anticipado entre los riesgos se confirma frente al procedimiento sin intervención. Frente a la instrucción de probar, el diferencial se sostiene en costo, cuyo monto depende del modelo y la tarifa de las sesiones de prueba. Esa comparación concreta la valoración pendiente sobre la alternativa de verificación del efecto (VI.6).

## Contribución al ODS 8.2

El análisis con `build` compara el banco readmitido del 14/11/2026 con la línea de base del 20 y el 21/10/2026, mediante pedidos resueltos y costos registrados por el arnés (Anexo I, A.I.8). Con RIGE indicado, la productividad es 12,42 frente a 12,18 pedidos resueltos por USD en E2 y 14,20 frente a 15,33 en E1. Los cocientes de costo por pedido resuelto son 0,98 y 1,08, respectivamente (Anexo I, A.I.8). Se observa una mejora leve en los pedidos con mecanismo silencioso y un deterioro en los comunes; queda sin acreditar un aumento de productividad del conjunto. Con la caída en los pedidos comunes, el alza marginal en los de mecanismo silencioso y el ahorro de tiempo humano pendiente de medición, la contribución a la meta 8.2 queda sin acreditar (I.4). Esa lectura delimita el aporte social planteado para la explotación (XI.5).

## Alcance y límites


- La cuota impide la réplica con Charles, el brazo con RIGE disponible y el contraste fuera del árbol. Un único ejecutor decide el veredicto (Anexo I, A.I.8). El uso espontáneo permanece pendiente de contraste (VII.3; Anexo I, A.I.8).

- El banco incluye problemas elegidos conociendo la falla, omite el muestreo de la práctica y depende de un único diseñador. El modelo único y la versión fija de OpenCode restringen la generalización a otros entornos (II.2.4).

- La conformidad de la referente, la confirmación del problema reformulado y la revalidación de los cambios registrados después de la validación permanecen pendientes (II.6.2). La aceptación técnica conserva ese límite respecto de la validación del contenido (Anexo II, A.II.1).

- RNF-06 acredita la mitad Linux de CA-3 en Ubuntu 26.04 y mantiene pendientes la instalación con cuenta común en Windows 11 y el contraste real entre plataformas de CA-1 (VI.5). La prueba del manual por un tercero también permanece pendiente (VI.2).

- El uso real por desarrolladores ajenos permanece pendiente de medición. La capacidad entregada acredita una consulta disponible, mientras la adopción y la utilidad externa requieren evidencia propia (VII.1).

## Trabajo futuro

La consulta acotada a pedidos que modifican permisos responde al exceso de costo en E1; esa evolución y la readaptación a nuevas versiones constan en la hoja de ruta (XI.4). La integración con el agente permanece postergada por su condición de activación (XI.4). El rediseño visual desde una maqueta aprobada se conserva como mejora futura de la interfaz (VI.3).
