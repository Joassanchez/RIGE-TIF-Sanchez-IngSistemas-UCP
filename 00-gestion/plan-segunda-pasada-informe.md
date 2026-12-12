# Plan de la segunda pasada del informe (mejorar, reducir y comprender)

- **Rama:** `docs/actualizacion-informe`. Antes de empezar, el autor hace un commit del estado actual, para que `git diff` muestre solo lo que cambia en esta pasada.
- **Fijado:** 12/12/2026, a pedido del autor.
- **Base:** se reusa el método de seis pasos de [plan-actualizacion-informe-v2.md](plan-actualizacion-informe-v2.md), §2, y sus criterios de contenido. Este plan agrega el foco y el tablero.
- **Modo:** intermediado. El autor decide cada propuesta antes de redactar.
- **Para retomar en una sesión nueva:** «seguimos con el plan de la segunda pasada». Leer este archivo, el mapa global (§3) y la fila del capítulo siguiente en el tablero (§5).

## 1. Objetivo

Tres cosas, en este orden:
1. **Mejorar:** que el informe diga solo lo necesario, sea cierto y se entienda.
2. **Explicar:** que el autor entienda cada concepto y cada remisión del capítulo ya mejorado.
3. **Cerrar:** el capítulo queda cerrado y se pasa al siguiente en otra sesión.

## 2. Criterios de esta pasada

**Extensión: menos es mejor.** La meta es bajar palabras en todos los apartados. Ningún apartado crece salvo que cubra un hueco que pide la consigna.

**Prueba del aporte (por párrafo).** Cada párrafo se somete a una pregunta: *si se quita, ¿el capítulo deja de responder algo que pide la consigna, o el tribunal pierde un fundamento que necesita?*
- **Sí** → queda, en la forma más corta posible.
- **No, pero es evidencia o detalle que respalda** → pasa a un anexo y el cuerpo remite en una línea.
- **No** → sale. Ejemplo marcado por el autor: «Antecedente de la delegación» en I.1.3.

**Qué va en el cuerpo:** lo que responde la pregunta de la consigna para ese apartado. Contexto, historia del proceso, salvedades repetidas, cifras secundarias y detalles de método van al anexo o salen.

**Sin sobreexplicar:**
- una idea por frase;
- sin salvedades repetidas, porque cada limitación se declara una vez, donde está la medición;
- sin cadenas de remisiones entre paréntesis cuando alcanza con una.

**Un concepto, un lugar:** cada concepto se desarrolla en el apartado que fija el mapa global (§3). Los demás remiten sin repetir.

**Verdad:** cada afirmación se contrasta con alguna de estas fuentes:
- la evidencia (`01-relevamiento/evidencia/`, Anexo I);
- el código (`src/` en `2.0.0`);
- el tag `opencode-1.18.25` (`.trabajo/opencode-1.18.25/`).

Lo que no se sostiene se corrige o sale.

**Enfoque:** si un apartado responde mal a la consigna, o se defiende mejor con otro eje, se propone el cambio de enfoque con su alternativa.

**Mostrar lo que mejora:** la propuesta trae, por párrafo, una de cuatro acciones (*queda*, *se acorta*, *pasa a anexo*, *sale*), con las palabras antes y la meta después.

## 3. Mapa global de responsabilidades

Se arma una sola vez, antes del Cap. I, recorriendo todo el informe. Para cada concepto o dato que aparece en más de un lugar fija tres cosas:
- dónde se desarrolla (un solo lugar);
- dónde solo se remite;
- dónde sobra.

Archivo: [plan-segunda-pasada-mapa.md](plan-segunda-pasada-mapa.md).

## 4. Ciclo por capítulo (una sesión cada uno)

| Fase | Quién | Resultado |
|---|---|---|
| 1. Diagnóstico | Cuatro subagentes en paralelo, solo lectura | Hallazgos crudos |
| 2. Propuesta | Ingeniero | Tabla por párrafo (queda, se acorta, pasa a anexo, sale) con palabras antes y meta; qué responde cada apartado y qué no incluye; cambios de enfoque; decisiones con alternativa y recomendación |
| 3. Decisión | Autor | Qué se aplica |
| 4. Redacción y control | `redactor` con ficha en `.trabajo/fichas-redaccion/`; `wc -w`, `python tools/estilo.py --detalle`; `critico` sobre el texto nuevo | Texto mejorado |
| 5. Explicación | Ingeniero, en el chat | Capítulo explicado desde cero; preguntas del tribunal en `.trabajo/estudio/estudio-informe.md` |
| 6. Cierre | Ingeniero | Menciones de otros capítulos al §6 de este plan; D-nn a A.III.1; palabras antes y después; borrador de bitácora con declaración de IA; consumo |

Los cuatro subagentes del diagnóstico:
- **`critico`:** argumentos débiles, enfoques que conviene cambiar, preguntas probables del tribunal.
- **`estilo`:** sobreexplicación, frases largas, jerga, párrafos que no pasan la prueba del aporte y meta de palabras.
- **`verificador-consistencia`:** contraste con el mapa global (§3); repeticiones, contradicciones y remisiones rotas.
- **`verificador-fuentes`:** cifras contra la evidencia, más el contraste técnico contra `src/` y el tag de OpenCode.

Gemini (agy) se usa solo para verificar hechos en los Caps. II y VI.

## 5. Orden y tablero

Los anexos se revisan junto con el capítulo que más los usa.

| # | Capítulo | Anexos que lo acompañan | Palabras antes (cuerpo) | Diagnóstico | Propuesta | Redacción | Explicación | Cerrado |
|---|---|---|---|---|---|---|---|---|
| 0 | Mapa global | — | — | | | | | |
| 1 | I | — | 5626 | | | | | |
| 2 | II | Anexo I | 4265 | | | | | |
| 3 | III | Anexo II; A.III.6 a A.III.8 | 3533 | | | | | |
| 4 | IV | — | 2384 | | | | | |
| 5 | V | — | 3818 | | | | | |
| 6 | VI | A.III.9 | 5362 | | | | | |
| 7 | VII | — | 2206 | | | | | |
| 8 | VIII | A.III.10 | 1990 | | | | | |
| 9 | IX | A.III.3 (matriz y datos) | 4752 | | | | | |
| 10 | X | — | 2955 | | | | | |
| 11 | XI | — | 4486 | | | | | |
| 12 | XII | — | 1687 | | | | | |
| 13 | XIII | A.III.4, A.III.5, A.III.11 | 1623 | | | | | |
| 14 | Resumen y Conclusiones | — | 2565 | | | | | |

Anexos al inicio: I 13 544; II 5852; III 13 563 + 6521 (`00-gestion/anexo-III.md`). Cuerpo + Resumen y Conclusiones: 47 252. A.III.1 a A.III.3 se actualizan a medida que cambien D-nn.

## 6. Pendientes cruzados

Menciones que hay que ajustar en otro capítulo. Se anotan con su capítulo de destino y no se arreglan fuera de turno.

- (vacío)
