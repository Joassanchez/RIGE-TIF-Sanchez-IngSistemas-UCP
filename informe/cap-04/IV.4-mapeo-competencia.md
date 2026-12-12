## IV.4 · Mapeo de competencia

Los ejes expresan la combinación de decisión con regla determinante y procedencia por declaración. Se descarta diferenciarse solo por explicar la decisión, función ya presente en Amp y Codex (Anexo III, D-59).

La profundidad de la explicación responde a la insuficiencia de los comandos nativos para evaluar una acción (Anexo I, A.I.3, resultado 9). El eje horizontal (H) mide la profundidad de la explicación en cuatro niveles:

0. Declaraciones o validación, sin resolución del estado efectivo.
1. Resultado efectivo o fusionado.
2. Valores o reglas en orden de evaluación.
3. Decisión para una acción con su regla determinante.

La granularidad de la procedencia responde a la demanda declarada por la referente (Anexo I, A.I.5). El eje vertical (V) mide la granularidad de la procedencia en tres niveles:

0. Sin procedencia.
1. Alcance o capa.
2. Declaración, con su entrada, archivo y posición.

La asignación horizontal sigue la salida documentada; la vertical exige acreditar el origen con el detalle de cada nivel. La procedencia se distingue de la verificación del efecto conforme al diagnóstico de I.3.3.

El relevamiento documental propio del 01/10/2026 clasifica 33 soluciones por contraste de documentación oficial, README y páginas de paquetes, ubicadas en la Figura 5 (Anexo I, A.I.4). Ese universo difiere de los 33 problemas del banco E2 descritos en I.3.2.

![Mapa de posicionamiento de las soluciones relevadas](../figuras/cap-04/figura-mapeo-competencia-v2.png){width="5.625in" height="4.21875in"}

*Figura 5. Mapa de posicionamiento según explicación y procedencia, con RIGE en (3, 2). El círculo identifica soluciones sobre OpenCode y el cuadrado, sobre otras herramientas; las posiciones compartidas se agrupan con su cantidad. Fuente: elaboración propia sobre el relevamiento del 01/10/2026 (Anexo I, A.I.4).*

RIGE (capacidades de `v1.0.0`; `2.0.0` no cambia su posición en los ejes) ocupa (3, 2): decisión con procedencia por declaración. El contraste documental deja esa combinación sin alternativa acreditada en el universo relevado (Anexo I, A.I.4).

Sobre OpenCode, `debug config`, `debug agent`, OCCM, CC Switch y agnix ocupan posiciones parciales respecto de esa combinación. La vacancia corresponde a la celda (3, 2). La detección de declaraciones sin efecto, RF-07, queda fuera de los ejes. La ejecución de una herramienta mediante `opencode debug agent --tool` queda fuera del criterio de evaluación estática (Anexo I, A.I.3).

Las soluciones sobre otras herramientas exigen cambiar de herramienta al usuario de OpenCode. Amp se aproxima por la decisión con procedencia por alcance; Codex `execpolicy check`, por la decisión sin procedencia (`(3, 0)`), y Codex `app-server config/read`, por la capa sin posición ni decisión (`(1, 1)`). Su cercanía expresa similitud funcional, con presión competitiva desconocida.

Claude Code Config Manager se aproxima a V = 2 para valores por su navegación a la línea JSON (Onufriichuk, 2026). La lectura conservadora lo sitúa en V = 1 porque la cadena entre decisión y declaración queda sin acreditar; conserva la vacancia en la celda (3, 2) (Anexo I, A.I.4).

Una alternativa sobre OpenCode que combine decisión y declaración determinante, o un sustituto que iguale el diagnóstico, invalida la vacancia atribuida a RIGE. Los precedentes de otros dominios quedan fuera del mapa y se conservan como antecedentes de diseño (Anexo I, A.I.4). Los sustitutos del flujo se analizan en IV.3.

Se descarta el precio como eje por las licencias libres verificadas y los precios sin determinar en otras soluciones. La cobertura de herramientas mide amplitud de compatibilidad y discrimina en contra de RIGE; su límite y la sostenibilidad de ampliarlo constan en IV.2.
