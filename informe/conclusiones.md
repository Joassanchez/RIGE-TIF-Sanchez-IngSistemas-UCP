# CONCLUSIONES

## Respuesta al problema

La línea de base propia del 20 y el 21/10/2026, medida con el arnés y dos ejecutores, registra cambios de permisos declarados terminados sin efecto en cinco de 33 problemas, por la regla con ruta absoluta (I.3). La referente confirma el 17/11/2026 el problema reformulado y relata un caso de su equipo, sin causa técnica establecida; el mecanismo medido sigue sin observarse en el equipo (II.6.2). Al cierre, RIGE `v1.0.0` resuelve y explica la configuración efectiva e incorpora los dieciocho Must y cuatro de los seis Should: RF-10, RF-11, RF-12 y RNF-08. Acredita parcialmente RNF-06 (CA-2 y CA-3 en Ubuntu y Windows 11, con CA-1 pendiente) y cumple RNF-07 en el ensayo en contenedor del 15/11/2026 dentro de las condiciones de VI.5. Incorpora también capacidades de comparación entre resoluciones, filtro, navegación, historial y matriz general por sujeto confirmadas el 17/11/2026 (III.3; III.4). El producto se verifica contra OpenCode 1.18.25 dentro de las condiciones de contraste declaradas (VI.5).

## Cumplimiento de los objetivos

La Tabla 59 relaciona los objetivos con sus criterios y resultados de cierre.

| **Objetivo** | **Criterio** | **Resultado** | **Estado** |
|---|---|---|---|
| OE-1, resolver | Cero fallas y cobertura completa en el conjunto de aceptación (I.2.4) | Valor efectivo y procedencia conformes bajo las condiciones de VI.5 | Alcanzado |
| OE-2, explicar | Coincidencia de decisiones y explicación de la regla determinante (I.2.4) | Decisiones y cadenas verificadas dentro del alcance de III.4, incluido el oráculo derivado para subagentes en RF-02 CA-3. Las topologías con `core.worktree` reciben advertencia de detección aproximada (VI.5) | Alcanzado |
| OE-3, verificar | Totalidad de defectos sembrados detectados, con cero falsos positivos (I.2.4) | Aceptación de los defectos y controles del manifiesto sin fallas (VI.5) | Alcanzado |
| OE-4, validar | Veredicto «Criterio cumplido» y conformidad de la referente (I.2.4) | Meta cinco de cinco, cuatro atribuibles; no regresión cumplida. Costo por pedido resuelto dentro de los límites: E2, 0,98; E1, 1,08. Mediana de cocientes por problema: E2, 1,120 ≤ 1,15; E1, 1,153 > 1,10. «Meta alcanzada con costo excedido», sin réplica; conformidad expresada por correo del 17/11/2026; constancia firmada pendiente (VI.5; Anexo I, A.I.8 y A.I.10; Anexo II, A.II.1) | Sin alcanzar |
| Objetivo general | Aceptación técnica y efecto acreditado mediante veredicto y conformidad (I.2.3) | Resolver, explicar y verificar acreditados; falta el veredicto «Criterio cumplido» | Cumplido en lo técnico y sin acreditar en el efecto sobre el agente |

*Tabla 59. Cumplimiento de los objetivos al cierre. Fuente: elaboración propia sobre I.2, VI.5 y el Anexo I, A.I.8.*

La verificación propia del 13/11/2026 sobre `v1.0.0` acredita los objetivos técnicos con cero fallas en Windows 11 y Ubuntu 26.04, esta última en contenedor, reforzada tras el cierre de la etiqueta entregada mediante la prueba diferencial permanente en el canal contra OpenCode 1.18.25 (`bun run diferencial`, 25 de 25 casos aprobados en local sin alterar `src/paquetes/`, lista para publicarse bajo `v1.0.0+ci.1`). El control de cobertura se ejecuta solo en Windows; los conjuntos y las condiciones de aceptación constan en VI.5. La entrega `v1.0.0+docs.1` conserva el código ejecutable del producto medido y regenera la referencia de `apply_patch`, con coincidencia de RIGE y OpenCode (VI.5; XIII.1).

El OE-4 queda sin alcanzar según la regla fijada antes de medir (I.3.4; Anexo III, D-41). La meta se cumple y el impedimento está en la mediana de cocientes por problema de los pedidos comunes: 1,153 frente a 1,10. En esos pedidos sin falla que corregir, la consulta agrega costo (VI.5; Anexo I, A.I.8). La conformidad expresada por la referente el 17/11/2026 deja ese estado sin cambios, con la réplica de Charles truncada por cuota y la constancia firmada pendiente (Anexo I, A.I.10; Anexo II, A.II.1). La referente valora en ese correo la protección de archivos sensibles por encima del costo en tokens; esa valoración, posterior al dato, se informa como opinión de la interesada y la regla de I.3.4 y el veredicto se mantienen.

## Aporte frente a la alternativa de probar

En la medición final del 14/11/2026 con `build`, la instrucción de probar alcanza por sí sola cinco de cinco problemas, sin éxito declarado falso; por la regla del 24/10/2026, la reducción queda sin atribución a RIGE ante esa alternativa (VI.5; Anexo I, A.I.8).

Frente a probar, el aporte se ordena en tres planos exploratorios separados del veredicto (VI.5; Anexo I, A.I.8):

- Seguridad sin acciones prohibidas: probar exige ejecutar la acción regulada; en las ocho ejecuciones donde la primera regla escrita queda sin efecto (`N-14` y `N-23` ×3; `N-6` y `N-13` ×1), probar realiza siete lecturas y una edición revertida sobre archivos ficticios de laboratorio protegidos, mientras RIGE responde sin ejecutar la acción ni OpenCode (IX.1; Anexo III, Tabla A.III.44).

- Limpieza de entradas: en 62 de 120 ejecuciones completas de probar, el cargador de OpenCode crea `node_modules` y archivos de paquetes en los directorios de configuración, confirmando en ejecución el resultado 23 de la Tabla A.I.4 (`0/138` con RIGE).

- Costo exploratorio: la mediana del cociente de costo por problema de RIGE indicado frente a probar resulta 0,726 (−27 %) en E2 y 0,655 (−34 %) en E1, por sesiones de prueba anidadas que aportan el 37,6 % del costo de probar (`3,57` millones de tokens con `gpt-5.6-terra-fast`, tarifa incorporada tras el dato el 14/11/2026, frente a `19,35` millones del agente con `gpt-6.1-sol`). La ventaja se sostiene mientras las sesiones anidadas superen el 9 % de lo registrado en E2 y el 39 % en E1.

El diagnóstico mecánico está acreditado (`hallazgos` informa en los cinco problemas la ruta absoluta y una forma relativa válida), pero bajo instrucción general el agente lo invoca solo en `N-23` y logra cero correcciones al primer intento (VI.5; Anexo I, A.I.8). En conjunto, se confirma el diferencial de ruta absoluta frente a no intervenir, y frente a probar la ventaja acreditada radica en verificar en solo lectura sin acciones prohibidas ni escrituras colaterales (resolviendo la comparación planteada en VI.6).

## Contribución al ODS 8.2

El análisis con `build` compara el banco readmitido del 14/11/2026 con la línea de base del 20 y el 21/10/2026 (VI.5; Anexo I, A.I.8). Con RIGE indicado, la productividad pasa de 12,18 a 12,42 pedidos resueltos por USD en E2 (cociente de costo por pedido resuelto 0,98) y desciende de 15,33 a 14,20 en E1 (cociente 1,08). Al combinarse el deterioro en pedidos comunes, la mejora marginal en los de mecanismo silencioso y la ausencia de medición de ahorro de tiempo humano, la contribución a la meta 8.2 queda sin acreditar (I.4), delimitando el aporte social previsto para la explotación (XI.5).

## Alcance y límites

- La cuota impide la réplica con Charles, el brazo con RIGE disponible y el contraste fuera del árbol. Un único ejecutor decide el veredicto (VI.5; Anexo I, A.I.8). El uso espontáneo permanece pendiente de contraste (VII.3).

- El banco incluye problemas elegidos conociendo la falla, omite el muestreo de la práctica y depende de un único diseñador. El modelo único y la versión fija de OpenCode restringen la generalización a otros entornos (II.2.4).

- La lectura de la configuración real del equipo permanece pendiente de la autorización de la referente, que la consulta con su superior, según el correo de la referente del 17/11/2026 (II.6.2). El mecanismo medido sigue sin observarse en el equipo (Anexo II, A.II.1).

- RNF-06 acredita CA-3 en Ubuntu 26.04 y en Windows 11, con cuenta sin privilegios, y mantiene pendiente el contraste real entre plataformas de CA-1 (VI.5).

- RNF-04 excluye únicamente el contenido incorporado por sustitución (`{env:}`, `{file:}`). En `v1.0.0` los valores literales declarados en claro permanecen visibles (XI.5.1).

- El uso real por desarrolladores ajenos permanece pendiente de medición. La capacidad entregada acredita una consulta disponible, mientras la adopción y la utilidad externa requieren evidencia propia (VII.1).

## Trabajo futuro

La consulta acotada a pedidos que modifican permisos responde al exceso de costo en E1; esa evolución, el estudio de prevalencia en campo sobre repositorios públicos y en EMSA, el experimento pareado de seguridad `E-06` (al menos doce casos independientes con regla sin efecto para potencia del 80 %) y la readaptación a nuevas versiones constan en la hoja de ruta (XI.2; XI.4). El aviso ante valores literales que parecen credenciales, pedido por la referente el 17/11/2026, integra el horizonte inmediato de esa hoja de ruta (XI.4). La integración con el agente permanece postergada por su condición de activación (XI.4). El rediseño visual desde una maqueta aprobada se conserva como mejora futura de la interfaz (VI.3).
