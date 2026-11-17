# Metodología de la revisión final: consigna, enfoque y poda

Objetivo: que cada capítulo responda exactamente lo que pide la cátedra, con contenido específico de RIGE, y sin lo que la consigna no pide. Complementa `00-gestion/insumos-capitulos-pendientes.md` (pendientes concretos) y el método por capítulo ya usado (Antigravity diagnostica y critica, Codex redacta por ficha, Claude decide y filtra).

## Las tres pruebas que se aplican a cada párrafo

1. **¿Lo pide la cátedra?** Consigna AE4, guías AE1 y AE2, plantillas y rúbrica. Si nadie lo pide y no sostiene algo que sí se pide, se saca (o va al anexo si es evidencia).
2. **¿Es específico de RIGE?** Prueba de la guía AE1 (§3.4): si el párrafo valdría igual para cualquier otro proyecto, es genérico. Se concreta con un dato propio (cifra, decisión, evidencia del repositorio) o se saca.
3. **¿Cambia algo si se borra?** Regla de implicancia decisoria (guía AE2, §3.1): si al suprimirlo no cambia ninguna decisión ni se pierde una exigencia, sobra.

## Fuentes de la consigna por capítulo

| Cap. | Consigna | Guía y plantilla |
|---|---|---|
| I, II | `catedra/AE1-guia.md` §3 y §4 | — |
| III, IV, V, X | `catedra/AE2-guia.md` §3 a §7 | `catedra/AE2-plantilla-informe.md` |
| VI a XIII, Conclusiones, Resumen | `catedra/AE4/00_Consigna_Oficial_AE4_v02.pdf` | `03_Plantillas_Instrumentos_AE4.pdf`, `06_Rubrica_AE4_Seis_Dimensiones.pdf`, `09_Lista_Verificacion_Formal_AE4.pdf` |

## Ciclo por capítulo

1. **Matriz de exigencias (Antigravity, solo lectura).** Para el capítulo: cada exigencia de la consigna, la guía, la plantilla y la rúbrica → apartado que la cumple → evidencia → estado (cumple, parcial, falta). Más dos listas: **contenido no pedido** (con la exigencia que sostiene, si la hay) y **pasajes genéricos** (que pasarían la prueba 2 en cualquier proyecto), con archivo:línea.
2. **Propuesta (Claude).** Tres listas para el autor, con recomendación firme: **falta** (agregar), **sobra** (sacar o mover al anexo), **genérico** (concretar con dato propio o sacar). Más los **cambios de enfoque** si la estructura del capítulo no responde a la pregunta que la cátedra le asigna. Se pregunta solo lo que es del autor.
3. **Redacción (Codex).** Una ficha por capítulo, sesión nueva por tanda.
4. **Crítica y consistencia (Antigravity).** Claude filtra: se aplica lo que es error o exigencia; se rechaza reponer lo podado.
5. **Verificación y commit.** Palabras, `tools/estilo.py`, marcadores, remisiones (guion de la revisión final), coherencia con `v1.0.0`.

Orden sugerido: primero los capítulos de la AE4 (VI, VII, VIII, IX, XI, XIII, Conclusiones), que no pasaron por esta lente; después una pasada más rápida por I a V y X; el Resumen al final.

## Qué verificar en cada capítulo

| Cap. | La pregunta que debe responder | Verificar especialmente |
|---|---|---|
| I | ¿Por qué existe el proyecto y qué problema medido resuelve? | Desencadenantes jerarquizados con subordinación causal; cinco componentes del problema con línea de base numérica; objetivos SMART falsables; ODS diferencial (prueba de cualquier proyecto); I.5 legible en dos minutos; I.6 con regla incluido/excluido/motivo |
| II | ¿Qué acredita lo que el Cap. I enuncia? | Fuentes con interlocutores; instrumentos con cobertura y qué quedó fuera; II.3 datos sin interpretación; gráficos con variables por eje; PESTEL, cadena y FODA con implicancia decisoria; sector del problema distinto del de los recursos; tres preguntas en cada cifra; escalera de la demanda |
| III | ¿Qué parte del mundo entra en el sistema? | Entorno en cuatro categorías con implicancia; prueba controla o padece; entidades con fuente; reglas por tipo; alcance del sistema distinto del del proyecto y coherente con las horas; límites con validador y estado |
| IV | ¿Por qué es sostenible y frente a qué compite? | El lienzo cambia una decisión de alcance; cada fuerza dice qué decisión cambia; sustituto que ya funciona; mapeo con ejes justificados; flujo de valor con sus tres componentes |
| V | ¿Cuál es el plan y su definición de terminado? | Objetivo verificable por iteración; definición de terminado; entregables con condición de aceptación; presupuesto igual al del Cap. X; contingencia con sus tres partes; MVP por casos incluidos y excluidos |
| VI | ¿Qué marco se aplicó efectivamente? | Consigna AE4, Cap. VI: marco aplicado y su contraste con el plan del V; riesgos; pruebas y resultados por requisito; configuración y trazabilidad; sin reescribir el plan |
| VII | ¿Qué recibe y da cada interesado? | Todo por perfil; base probatoria (observado, inferido, supuesto); métricas accionables; sin repetir IV |
| VIII | ¿Qué se protege y con qué resultado? | Marca y activos; clases internacionales justificadas; búsqueda en el INPI con fecha y constancia; derecho de autor del software frente a marca |
| IX | ¿Cómo está diseñado v1.0.0? | Matriz ponderada con lectura; modelo de datos; entornos; terceros con licencia, versión y motivo; todo verificado contra el código |
| X | ¿Con qué recursos y a qué costo? | Cinco clases con motivo; tres preguntas por cifra; horas iguales al Cap. V; tecnologías con alternativa y descarte |
| XI | ¿Cómo escala y qué se valida después? | Escalabilidad técnica y de negocio con supuestos; experimentos de validación verificables; tecnologías emergentes con la distinción necesidad acreditada frente a ornamento; responsabilidad social |
| XIII | ¿Qué se entrega y dónde está? | Cada elemento con ubicación y etiqueta; nada inventariado que no exista |
| Conclusiones | ¿Se cumplió lo que I.2 e I.3.4 prometieron? | Estado de OE-1 a OE-4 con el criterio preregistrado; aporte frente a «probar»; ODS; sin datos nuevos |
| Resumen | ¿Se entiende el proyecto terminado en 600 palabras? | Hasta 600 palabras, reescrito al final, coherente con las Conclusiones |

## Reglas que siguen vigentes

Un dato una vez (el resto remite); detalle al anexo; presente de `v1.0.0` (versión medida) y `v1.0.0+docs.1` (entregada); resultados de la medición final solo en Conclusiones y A.I.8; sin ADR citados en el cuerpo; sin marcadores; el informe no menciona la estructura de agentes; numeración de tablas y figuras al final; los estados de ADR los cambia el autor con `/aceptar`.
