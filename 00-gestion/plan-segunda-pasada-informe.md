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

**Extensión: consecuencia, no meta.** Corregido el 12/12/2026, después del Cap. I. Recortar por cumplir una meta de palabras borró contenido que estaba bien: la configuración implícita y nativa de I.1.1, el dato 130 de 138 y la cláusula de las reglas nativas. Las palabras se informan, pero **ninguna decisión se toma para llegar a un número**. Se prefiere **reescribir mejor** antes que eliminar. Se elimina solo lo que está **repetido** o es **historia del proceso**.

**Control de lo que se elimina.** Toda eliminación propuesta pasa cuatro preguntas, y el resultado figura en la propuesta, en la columna «Qué se pierde»:
1. **¿Es el único lugar del informe que lo dice?** Se busca con `grep` en `informe/` y en los anexos. Si es el único, **no sale**: se reescribe o se mueve con su remisión.
2. **¿Lo cita otro lugar?** Se buscan las remisiones entrantes, por ejemplo «(I.1.1)» o «(I.3.2)». Si alguien lo cita, sale solo si se reapunta la remisión en el mismo cambio.
3. **¿Responde la pregunta de la consigna o una pregunta probable del tribunal?** Si responde, queda.
4. **¿Es un concepto básico que el lector necesita para entender lo que sigue?** Si lo es, queda, aunque parezca obvio. Ejemplos: que OpenCode agrega configuración propia, que rige la última regla, que el agente comprueba leyendo.

Solo sale lo que responde «no» a las cuatro. Lo dudoso **queda** y se marca para que decida el autor.

**Prueba del aporte (por párrafo).** Se aplica después del control anterior:
- **Aporta y está bien escrito** → queda tal cual. No se reescribe lo que funciona.
- **Aporta pero se entiende mal o sobreexplica** → se reescribe, conservando cada dato y cada idea.
- **Repite algo que se desarrolla en otro lugar** → queda una línea con la remisión a ese lugar.
- **Es evidencia o detalle de método** → pasa a un anexo con su remisión. Se verifica que el anexo lo contenga.
- **No aporta** (historia del proceso, antecedente sin función) → sale. Ejemplo marcado por el autor: «Antecedente de la delegación» en I.1.3.

**Auditoría de lo eliminado** (después de redactar, antes de dar el capítulo por cerrado). Un subagente compara el texto anterior con el nuevo (`git diff`). Por cada oración que desapareció dice dónde está ahora: en otro apartado del capítulo, en otro capítulo o anexo (con su ubicación), o en ningún lado. Todo lo que quedó «en ningún lado» va al autor con la recomendación de restituirlo o no.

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

**Mostrar lo que mejora:** la propuesta trae, por párrafo, la acción (*queda*, *se reescribe*, *remite*, *pasa a anexo*, *sale*), el motivo y, en *sale* y *remite*, qué se pierde y dónde sigue estando.

## 3. Mapa global de responsabilidades

Se arma una sola vez, antes del Cap. I, recorriendo todo el informe. Para cada concepto o dato que aparece en más de un lugar fija tres cosas:
- dónde se desarrolla (un solo lugar);
- dónde solo se remite;
- dónde sobra.

Archivo: [plan-segunda-pasada-mapa.md](plan-segunda-pasada-mapa.md).

## 4. Ciclo por capítulo (una sesión cada uno)

| Fase | Quién | Resultado |
|---|---|---|
| 1. Diagnóstico | Dos subagentes en paralelo (`critico` y `verificador-consistencia`), solo lectura; `estilo.py` lo corre el ingeniero | Hallazgos crudos |
| 2. Propuesta | Ingeniero | Tabla por párrafo (queda, se reescribe, remite, pasa a anexo, sale), con «qué se pierde» y el control de las cuatro preguntas para cada eliminación; qué responde cada apartado y qué no incluye; cambios de enfoque; decisiones con alternativa y recomendación |
| 3. Decisión | Autor | Qué se aplica |
| 4. Redacción y control | `redactor` con ficha en `.trabajo/fichas-redaccion/`; `wc -w`, `python tools/estilo.py --detalle`; **auditoría de lo eliminado** (§2) hecha por el ingeniero con `git diff`; `critico` sobre el texto nuevo solo si hubo cambios de enfoque | Texto mejorado y lista de lo perdido para el autor |
| 5. Explicación | Ingeniero, en el chat | Capítulo explicado desde cero; preguntas del tribunal en `.trabajo/estudio/estudio-informe.md` |
| 6. Cierre | Ingeniero | Menciones de otros capítulos al §6 de este plan; D-nn a A.III.1; palabras antes y después; borrador de bitácora con declaración de IA; consumo |

Esquema reducido desde el Cap. III (fijado el 12/12/2026 por el autor, tras el Cap. II, que consumió cerca de la mitad de una cuota con resultados redundantes):
- **`critico`:** argumentos débiles, enfoques que conviene cambiar, preguntas probables del tribunal y afirmaciones técnicas dudosas.
- **`verificador-consistencia`:** contraste con el mapa global (§3); repeticiones, contradicciones y remisiones rotas.
- **Estilo:** `python tools/estilo.py --detalle` y `wc -w`, corridos por el ingeniero; sin subagente `estilo`.
- **`verificador-fuentes`:** solo para cifras nuevas o cambiadas en la redacción, con una misión acotada a esas cifras.
- **Anexos:** solo las partes que el capítulo cita, por verdad y remisiones; sin pasada de estilo.
- **Consumo:** el ingeniero estima el costo antes de lanzar y lo informa al cierre.

Gemini (agy) en modo sin pantalla no lee el repositorio (le falta permiso de terminal); no se usa salvo que el autor autorice otra configuración.

## 5. Orden y tablero

Los anexos se revisan junto con el capítulo que más los usa.

| # | Capítulo | Anexos que lo acompañan | Palabras antes (cuerpo) | Diagnóstico | Propuesta | Redacción | Explicación | Cerrado |
|---|---|---|---|---|---|---|---|---|
| 0 | Mapa global | — | — | Hecho 12/12 (ahorro estimado ≈7400, 16 %; 17 contradicciones en §D) | — | — | — | Sí |
| 1 | I | — | 5626 | Hecho 12/12 | Aprobada «todo lo recomendado» (12/12) | Hecha 12/12: 5626 → 4608 (−18 %); crítico aplicado | No (decisión del autor) | Sí, 12/12, sin auditoría de lo eliminado ni explicación (decisión del autor) |
| 2 | II | Anexo I | 4272 | Hecho 12/12 (sin Gemini: agy headless sin permisos de lectura) | Aprobada «todo lo recomendado» (12/12); D1, constancia conjunta, queda como está (confirmación de la referente) | Hecha 12/12: 4272 → 4908 (+15 %, por agregados aprobados); Anexo I 13 544 → 13 758; auditoría de lo eliminado hecha | No (decisión del autor) | Sí, 13/12: sin crítico final; n.º 38351 queda sin número (decisión del autor) |
| 3 | III | Anexo II; A.III.6 a A.III.8 | 3533 | Hecho 12/12 (esquema reducido: crítico + consistencia, ≈275 000 tokens) | Aprobada «todo lo recomendado» (12/12); T3 opción (c): texto ya, `src/` con `.trabajo/fichas/2.0.1-sin-uso/F-01` | Hecha 12/12: 3533 → 3393 (−4 %); auditoría de lo eliminado hecha (nada único perdido) | No (decisión del autor) | Sí, 13/12: matriz por sujeto declarada como cobertura del CA-2 de RF-15, que sigue Won't; F-01 no se publica |
| 4 | IV | — | 2384 | Mapa (§7) | Autónoma (§7) | Hecha 13/12: 2384 → 1991 (−16 %) | No (§7) | Sí, 13/12, cuota 2: crítico, consistencia y corrección; final 2006 |
| 5 | V | — | 3818 | Mapa (§7) | Autónoma (§7) | Hecha 13/12: 3818 → 3107 (−19 %) | No (§7) | Sí, 13/12, cuota 2: crítico, consistencia y corrección; final 3162 |
| 6 | VI | A.III.9 | 5362 | Mapa (§7) | Autónoma (§7) | Hecha 13/12: 5362 → 5051 (−6 %) | No (§7) | Sí, 13/12, cuota 2: crítico, consistencia y corrección; final 5416 |
| 7 | VII | — | 2206 | Mapa (§7) | Autónoma (§7) | Hecha 13/12: 2206 → 2040 (−8 %) | No (§7) | Sí, 13/12, cuota 2: crítico, consistencia y corrección; final 2158 |
| 8 | VIII | A.III.10 | 1990 | Mapa (§7) | Autónoma (§7) | Hecha 13/12: 1990 → 1826 (−8 %) | No (§7) | Sí, 13/12, cuota 2: crítico, consistencia y corrección; final 1857 |
| 9 | IX | A.III.3 (matriz y datos) | 4752 | Mapa (§7) | Autónoma (§7) | Hecha 13/12: 4752 → 4514 (−5 %) | No (§7) | Sí, 13/12, cuota 2: crítico, consistencia y corrección; final 4728 |
| 10 | X | — | 2955 | Mapa (§7) | Autónoma (§7) | Hecha 13/12: 2955 → 2763 (−6 %) | No (§7) | Sí, 13/12, cuota 2: crítico, consistencia y corrección; final 2828 |
| 11 | XI | — | 4486 | Mapa (§7) | Autónoma (§7) | Hecha 13/12: 4486 → 4386 (−2 %) | No (§7) | Sí, 13/12, cuota 2: crítico, consistencia y corrección; final 4465 |
| 12 | XII | — | 1687 | Mapa (§7) | Autónoma (§7) | Hecha 13/12: 1687 → 1687 (solo verificación de datos) | No (§7) | Sí, 13/12, cuota 2: crítico, consistencia y corrección; final 1687 |
| 13 | XIII | A.III.4, A.III.5, A.III.11 | 1623 | Mapa (§7) | Autónoma (§7) | Hecha 13/12: 1623 → 1542 (−5 %) | No (§7) | Sí, 13/12, cuota 2: crítico, consistencia y corrección; final 1591 |
| 14 | Resumen y Conclusiones | — | 2565 | Mapa (§7) | Autónoma (§7) | Hecha 13/12: 2565 → 1578 (Resumen 558; Conclusiones 1020; −38 %) | No (§7) | Sí, 13/12, cuota 2: crítico, consistencia y corrección; final 1739 (Resumen 574; Conclusiones 1165) |

Anexos al inicio: I 13 544; II 5852; III 13 563 + 6521 (`00-gestion/anexo-III.md`). Cuerpo + Resumen y Conclusiones: 47 252. A.III.1 a A.III.3 se actualizan a medida que cambien D-nn.

## 6. Pendientes cruzados

Menciones que hay que ajustar en otro capítulo. Se anotan con su capítulo de destino y no se arreglan fuera de turno.

**Desde el Cap. I (12/12/2026):**

**Cap. II** (aplicados el 12/12/2026; en II.2.4 se quitó la remisión en lugar de autorremitir)
- II.3.3: atribuir cada episodio a su entrevista (1.4 al 29/08; 2.5 y 2.6 al 24/09).
- II.6 (l. 27): «(I.1.5)», por el mecanismo sin observar en EMSA, pasa a remitir a II.6.3.
- II.2.4 (l. 53): «(I.3.2)», por la familia incluida conociendo la falla, pasa a remitir a II.2.4. I.3.2 ya no lo dice.
- II.2.1: deja de remitir a «I.3.2, Tabla 4» por la composición del banco y remite a A.I.1.

**Caps. III, IV y XI**
- III.4: la Tabla 20 deja de citar «(I.6.5)» como motivo (l. 11, 17 y 18).
- III.1 (l. 13): las exclusiones remotas y gestionadas ya figuran en I.6.5; verificarlo.
- IV.3 (l. 21): «(I.3.2)» por la familia conocida pasa a remitir a II.2.4.
- XI.4 (l. 18): «(I.3.1; II.6.3)» pasa a «(II.6.3)».

**Anexos**
- A.II.6: la columna «Fuente» de banco, brazo base, éxito declarado falso, guarda, lecturas y no regresión pasa de I.3.2 a A.I.8 o D-41.
- A.II.6, «Lectura prerregistrada»: «24/10 y 05/11» frente a «regla previa al 22/10»; verificarlo con A.I.8.
- A.III.11, trazabilidad del Cap. I (l. 460-479): revisar las 16 filas contra el Cap. I nuevo. La l. 469 («adopción… (I.1.3)») pasa a II.3.3; la l. 468, por la respuesta 1.4, ya queda cubierta en I.1.3 a).
- RF-09 (fichas A.III.6, l. 101 y 103, y `03-requisitos/libro/catalogo/RF-09.md`): el motivo de la prioridad cita «el efecto de seguridad más grave acreditado en el apartado I.1.3» (una línea de permiso amplio que anula la restricción), y el Cap. I ya no lo contiene. Hay que remitir a A.I.3 o a II.6.1.
- A.III.11 (l. 466): resuelta el 12/12, porque I.1.1 vuelve a nombrar los valores implícitos y las reglas nativas. Antes: ya no nombra los «valores implícitos y reglas nativas» de I.1.1; pasa a remitir a A.I.3. La l. 477 («el error queda oculto en el costo», I.3.1) se queda sin destino.
- A.I.5 (l. 254): remite a I.3.1 por las cinco consultas semanales, que salieron; pasa a II.3.3.
- A.I.4, n.º 1: «cuatro de las cuales no son archivos» no tiene respaldo en `config.ts`; según el criterio son cinco o seis.
- A.I.3, resultado 9, y A.I.10: sin cambios.

**Fuera del informe**
- `01-relevamiento/opencode/como-funciona.md` (l. 28) dice «en la 1.18.25 decide v2», y es incorrecto: v1 sigue vivo.

**Desde el Cap. II (12/12/2026):**

**Caps. VI, VIII, X, XI y Conclusiones**
- X.3 (l. 38): «43 versiones con cambios declarados» pasa a «43 cambios confirmados en las notas» (II.3.4; D.6 del mapa).
- `00-gestion/anexo-III.md` (l. 187), XI.3 (l. 8) y XI.4 (l. 20): «declarados» pasa a «confirmados», como en la fuente (`fuentes.md`, l. 94).
- VI.1 (l. 26): «La constancia firmada correspondiente queda posterior a la entrega (apartado II.6.2)»; II.6.2 no lo dice. Reapuntar o quitar.
- VIII.1 (l. 22) y XI.5 (l. 7): citan II.6.2 por la Ley N.º 25.326; pasa a II.5.2 (Tabla 11) y Anexo II, A.II.4.
- Conclusiones (l. 5): «(II.6.2)» por el mecanismo sin observar en el equipo pasa a «(II.6.3)».

**Anexos**
- A.III.42 (l. 475): «(I.3.1)» por la introspección que lista reglas pasa a «(I.1.3 a)».
- A.I.8 desde «Informe de la medición final» y A.I.9 (tarifas): se revisan con el Cap. VI. La Tabla A.I.7 (preguntas → funciones de `v1.0.0`) se revisa con el Cap. III; evaluar si es dato relevado o producto.

**Fuera del informe**
- `01-relevamiento/opencode/incidencias.md` (l. 33 y 72): «Anexo VI, A.VI.6» pasa a «Anexo I, A.I.6».

**Desde el Cap. III (12/12/2026):**

- VI.2 (l. 9): «Las cinco ampliaciones» pasa a «las seis» con remisión a III.3; «Los siete Must antes provisionales quedan validados el 17/11/2026» contradice III.5 (27 validados el 26/09 y el 01/10): reescribir (D.13 del mapa).
- Conclusiones (l. 5): enumerar las seis ampliaciones (falta `reglas`) o decir «seis» (D.2).
- `03-requisitos/libro/catalogo/RF-17.md` (CA-1) y `RNF-07.md` (CA-1): precisar que guarda la web; la línea de comandos resuelve en memoria.
- Anexo I (l. 137 aprox.): «(I.6.5; III.4)» por las exclusiones de privilegios elevados pasa a «(III.4)».
- A.III.7, H-01 (l. 297): «cuatro de las cuales no son archivos», igual que A.I.4 n.º 1.
- `src/`: F-01 (hallazgo «sin uso», opción A) implementada y verificada el 12/12/2026 (1612 pass, 0 fail; decisiones de `task` confirmadas con el binario 1.18.25). **Decisión del autor (13/12/2026): no se publica.** El autor la guarda en la rama `feat/f01-sin-uso` y `src/` vuelve a `2.0.0` en esta rama. El informe describe `2.0.0`: RE-03, III.2.4 y III.4 quedan con «sin referencia declarada» y el límite de `task`. **XI.4:** registrar F-01 como próxima evolución (criterio, verificación hecha y efecto sobre la paridad: 6 de 740 casos).
- III.5: resuelto el 13/12/2026 (la matriz por sujeto cubre la presentación del CA-2 de RF-15, sin prueba propia; RF-15 sigue Won't por el CA-1).

**Decisiones modificadas el 12/12/2026 (A.III.1)**
- D-07: nuevo motivo del descarte de la meta 9.5.
- D-69: suma la exigencia normativa y la obsolescencia tecnológica.

## 7. Cierre de los Caps. IV a XIII, Resumen y Conclusiones (fijado el 13/12/2026)

Decisión del autor: cerrar todo lo que falta en **dos cuotas de 5 horas**, en conversaciones nuevas, en forma **autónoma** (sin preguntar; ante cada elección se aplica lo que recomienda el mapa; lo que exige al autor de verdad se marca `[DECISIÓN PENDIENTE]` o `[DATO PENDIENTE]` y se lista al final). Sin diagnóstico nuevo por capítulo: el mapa global (§3) ya lo tiene. No se toca `src/`, `catedra/` ni `05-entregas/`; ningún git que modifique. Sin fase de explicación.

### Cuota 1 · Redacción (≈650 000 tokens)

1. **Ficha única** (ingeniero, sin subagentes), en `.trabajo/fichas-redaccion/cierre-IV-XIII.md`, que reúne:
   - los recortes del mapa (`plan-segunda-pasada-mapa.md`, §C) de los Caps. IV a XIII, Resumen y Conclusiones, con el control de las cuatro preguntas (§2);
   - las contradicciones abiertas de la §D del mapa (D.1 entrega, D.2 ampliaciones, D.4 instalación, D.5 versión del tercero, D.6 cadencia, D.9 versión final, D.12 ajuste del criterio, D.13 Must, y las demás que sigan abiertas);
   - todos los pendientes del §6 de este plan que no son de los Caps. I a III, incluido F-01 en XI.4 como próxima evolución.
2. **Tres redactores en paralelo**, cada uno con archivos disjuntos:
   - A: IV, V y VI;
   - B: VII, VIII, IX y X;
   - C: XI, XII (solo correcciones de dato; primera persona, sin reescritura), XIII, Resumen, Conclusiones y pendientes de anexos.
3. **Control del ingeniero:** `wc -w` antes y después, `python tools/estilo.py`, búsqueda de marcas pendientes y auditoría de lo eliminado con `git diff`.
4. Tablero (§5): Redacción «Hecha» en cada fila. El autor commitea al terminar.

### Resultado de la cuota 1 (13/12/2026)

- Ficha única en `.trabajo/fichas-redaccion/cierre-IV-XIII.md` y ficha residual `cierre-IV-XIII-residual.md`. Tres subagentes `redactor` en paralelo (A, B y C) y uno residual. El ingeniero incorporó a A.III.3 los parámetros de SQLite (salen de IX.2.2) y cambió en A.III.3 «43 cambios declarados» por «confirmados en las notas».
- Cuerpo IV-XIII + Resumen y Conclusiones: 33 828 → 30 485 palabras (−10 %); tras la cuota 2, 31 637 (−6 % neto). Anexo I 13 763 → 13 990 (recibe detalle de VI.5 e IX.3); `00-gestion/anexo-III.md` 6575 → 7057 (horas de V.4 y VI.1, D-59, SQLite).
- `estilo.py`: sin E1, E2, E5 ni E6 nuevas; R8 de 4 a 1; F20 +2 es un falso positivo (viñetas de Conclusiones). Marcas pendientes: solo trasladadas, ninguna nueva.
- Auditoría de lo eliminado (`git diff`, cifras y términos entre comillas invertidas): nada quedó sin lugar en el informe. Falta la auditoría por oración sin cifras: la cubre el crítico de la cuota 2.

**Para la cuota 2 (ronda de corrección):**
- X.5 (l. 9): remisión a V.4 por la capacitación, rota desde antes. Resuelta en la cuota 2.
- V.1 (l. 18): oración de 66 palabras (anterior a esta pasada).
- Anexo II, A.II.6, «Lectura prerregistrada»: A.I.8 respalda el 05/11 pero no el 24/10; recomendación: «criterio previo al 22/10/2026, conservado en el prerregistro del 05/11/2026», sin el 24/10.
- A.III.6 y libro, RNF-07: «no informa» frente a «omite informar» el tamaño del proyecto; unificar.
- A.III.11, fila de la delegación: «(I.1.3 a; II.3.3)» puede quedar en «(I.1.3 a)».
- Anexo I, A.I.3, fila 20: remite a I.6.5; verificar.
- RF-17 y RNF-07 (CA-1) cambiaron de texto (precisión: guarda la web, la línea de comandos resuelve en memoria): sumar al registro acumulado de validación con la referente.
- Conclusiones: el costo exploratorio queda sin cifras (−27 % y −34 % siguen en VI.5).
- Cap. XII: no se aplicaron los recortes de XII.3 y XII.8 del mapa (primera persona, solo datos). D.10 y D.12 verificadas sin cambios.
- Fuera del informe, sin aplicar (fuera de la zona de escritura del ingeniero): `01-relevamiento/opencode/como-funciona.md` (l. 28) e `incidencias.md` (l. 33 y 72).

### Resultado de la cuota 2 (13/12/2026)

- `critico` por grupo (IV-VI: 22 hallazgos; VII-X: 16; XI-XIII, Resumen y Conclusiones: 19) y `verificador-consistencia` sobre el informe completo (9; numeración de tablas y figuras correlativa, cifras clave coincidentes). Ficha de corrección `cierre-IV-XIII-cuota2.md`, tres redactores en paralelo y dos rondas residuales de estilo.
- Descartados por la evidencia: fecha de la segunda revisión de la AE2 (el dictamen es del 16/10/2026) y la «regla del 24/10/2026» de la instrucción de probar (A.I.8 la respalda).
- Cuerpo IV-XIII + Resumen y Conclusiones: 31 637 palabras (33 828 al inicio de §7; −6 %). La cuota 2 agrega ≈1150 por las precisiones pedidas por el crítico. Resumen 574 (≤ 600).
- `estilo.py` frente al inicio de §7: E1, E2, E5, E6 y R8 en cero; F20 +2 es falso positivo (viñetas de Conclusiones).
- Armado de prueba: `build/20261213_InformeAE4_Sanchez_v3.docx`, sin errores.

**Decisiones que quedan para el autor:**
- IX.1, matriz web, W2 (seguridad): React 5 frente a HTML en el servidor 3 no se sostiene con hechos propios de la alternativa (también puede separar `GET` y `POST` y escapar). Cambiar el puntaje cambia los totales.
- VIII.4: presentar la solicitud de marca antes de la exposición pública (hoy se posterga hasta publicar; el riesgo quedó declarado). VIII.2 cita el art. 26 de la Ley 22.362 sin la reforma de la Ley 27.444: hace falta registrar la fuente.
- `LICENSE` y `NOTICE` ausentes en la entrega: dar el motivo o agregarlos en una versión de corrección.
- XII.5 atribuye el desvío de `v1` a no entender OpenCode; VI.1 da otro motivo (primera persona, sin tocar).
- XI.4, F-01: el denominador de «seis casos» de paridad (el plan dice 740; VI.5 informa 716 consultas) no consta en el informe.

### Cuota 2 · Verificación y cierre (≈550 000 tokens)

1. **`critico` por grupo**, en paralelo: IV-V-VI; VII-VIII-IX-X; XI-XII-XIII-Resumen-Conclusiones.
2. **`verificador-consistencia` sobre el informe completo**, una vez: remisiones, cifras, versión entregada y coherencia con los Caps. I a III ya cerrados.
3. **Ronda de corrección** con un redactor por grupo, solo con lo que surja de 1 y 2.
4. **Armado de prueba** con `tools/armar.py` en una carpeta temporal (no en `05-entregas/`), para confirmar que compila.
5. **Cierre:** tablero completo, `00-gestion/estado.md` y `pendientes.md`, borrador de bitácora con declaración de IA y consumo, mensaje de commit propuesto (sin `Co-Authored-By`).
