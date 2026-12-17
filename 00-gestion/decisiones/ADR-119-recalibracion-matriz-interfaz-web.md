# ADR-119 — Recalibración de los puntajes de la matriz de la interfaz web (W1 a W4)

- Estado: aceptado parcialmente (16/12/2026)
- Fecha: 12/12/2026
- Capítulos afectados: Cap. IX (IX.1, Tabla 44); Anexo III (A.III.3); registro D-81
- Origen: crítica del Cap. IX en la actualización del informe a `2.0.0` (12/12/2026)

### Contexto

ADR-118 formaliza la matriz de la interfaz web con los criterios W1 (capacidad interactiva, 35 %), W2 (seguridad HTTP y resguardo de credenciales, 25 %), W3 (desacople y mantenimiento, 25 %) y W4 (operación sin conexión y huella de dependencias, 15 %). Los puntajes vigentes son: HTML en el servidor sin JavaScript 2/3/3/5 (2,95), API y SPA sobre el DOM 4/4/2/5 (3,65), API y SPA en React 5/5/4/4 (4,60).

La matriz se fija después de construir la SPA en React (ADR-117, commit `637941e`). La crítica del Cap. IX observa tres puntajes difíciles de defender ante el tribunal:

1. **W2, DOM (4) frente a React (5).** Las dos SPA usan la misma API, el mismo `POST` acotado y la misma validación de origen; la seguridad HTTP depende del servidor, no de la biblioteca de interfaz.
2. **W1, DOM (4) frente a React (5).** Una interfaz sobre el DOM puede ofrecer la misma interacción; la diferencia es de esfuerzo, que ya puntúa W3. Contarla en W1 es doble cómputo.
3. **W2, HTML en el servidor (3).** El puntaje se justifica porque la variante de `v1.0.0` escribe en el almacén con `GET`. Un formulario HTML puede enviar por `POST` sin JavaScript: es una limitación de la implementación anterior, no de la alternativa.

### Alternativas evaluadas

- **A1 — Conservar los puntajes de ADR-118** y declarar en IX.1 que la matriz confirma una decisión ya ejecutada. Menor trabajo; deja tres puntajes expuestos a la pregunta del tribunal.
- **A2 — Recalibrar:** DOM 5/5/2/5 (4,25); HTML con `POST` 2/4/3/5 (3,20); React sin cambios 5/5/4/4 (4,60). React gana por 0,35, solo por W3 frente al DOM.
- **A3 — Reformular los criterios** (separar W2 en servidor y cliente). Más trabajo y la matriz sigue siendo posterior.

### Análisis (trade-offs)

Sensibilidad calculada (12/12/2026, reescalado proporcional de los demás pesos):

- Con A1, React domina en tres de cuatro criterios y conserva el primer lugar ante desplazamientos individuales o por pares de hasta 20 puntos.
- Con A2, React conserva el primer lugar ante desplazamientos de hasta 10 puntos; el DOM sin biblioteca lo supera si W3 baja 20 puntos, o si se trasladan 15 puntos de W3 a W4.
- Con A2, el resultado depende de una sola razón defendible: separar contrato y vistas reduce el mantenimiento (W3), a cambio de una dependencia más (W4). Eso coincide con el argumento cualitativo de ADR-117.

### Recomendación y fundamento

Se recomienda **A2**: la ventaja es menor (0,35 frente a 0,95), pero cada puntaje tiene un motivo técnico propio y el tribunal no puede leer la matriz como armada a medida. En los dos casos, IX.1 declara que la matriz formaliza una decisión ya ejecutada (ADR-117).

- **Condición que invalidaría la recomendación:** que el autor considere que la interacción de la SPA en React (simulación en vivo, atajos, notificaciones) no es reproducible sobre el DOM con esfuerzo razonable. En ese caso el esfuerzo vuelve a W1 y A1 se sostiene, con ese fundamento escrito.

### Decisión del autor

Aceptado parcialmente por el autor el 16/12/2026. Se adopta solo el primer punto de A2: la SPA sobre el DOM pasa de 4 a 5 en capacidad interactiva (W1), porque el esfuerzo de igualar la interacción ya puntúa en W3. Se conserva W2 = 4 para el DOM, porque React escapa por defecto todo valor y el DOM depende de la disciplina del código. El HTML en el servidor queda en W2 = 5 por la modificación del 15/12/2026 a ADR-118, que reemplaza el 4 propuesto aquí.

Puntajes vigentes: HTML en el servidor 2/5/3/5 (3,45); SPA sobre el DOM 5/4/2/5 (4,00); SPA en React 5/5/4/4 (4,60). React gana por 0,60 sobre el DOM y por 1,15 sobre el HTML. Con el guion de sensibilidad (desplazamientos de hasta 30 puntos), ningún peso solo cambia el ganador; por pares, React empata con el DOM si W3 cede 20 puntos a W4, y el HTML gana con W4 +29 y W1 −29. El DOM alcanza a React con +3 en W3. La ventaja de React descansa en el mantenimiento (W3) y la seguridad por defecto (W2). Las referencias de este ADR a la Tabla 44, A.III.3 y D-81 corresponden hoy a la Tabla 51, A.III.2 y D-29.

### Consecuencias

Si se acepta: IX.1 (Tabla 44 y párrafo de la matriz web) pasa a 4,60, 4,25 y 3,20, con la sensibilidad de A2; A.III.3 incorpora la matriz con los motivos de cada puntaje; D-81 actualiza su criterio de descarte; ADR-118 queda parcialmente reemplazado en el eje 3.

### Evidencia

- `00-gestion/decisiones/ADR-118-consolidacion-arquitectura-v2.md`, eje 3.
- Cálculo de sensibilidad del 12/12/2026 (individual y por pares, de 5 a 20 puntos).
