# Instrumento 39 · Planilla de supuestos y experimentos del plan de escalabilidad

*Momento de aplicación: Clase 28, 13/11/2026. Destino: Capítulo XI, plan de escalabilidad técnica y de negocio y experimentos de validación. Portafolio AE4, punto (a).*

Proyecto: RIGE. La evidencia se identifica en el registro del Anexo I, A.I.10.

Revisión medida: `v1.0.0`, commit `606fb04`, del 13/11/2026. El ensayo de escala se ejecuta el 15/11/2026. La entrega `v1.0.0+docs.1`, del 16/11/2026, conserva el mismo código (XIII.1).

## 39.1 · Supuestos

| ID | Supuesto | Tipo | Valor asumido | Origen | Qué pasa si es falso | Experimento |
|---|---|---|---|---|---|---|
| S-01 | La invocación completa crece como máximo en proporción al número de archivos | Técnico | Cociente ≤ 10 al multiplicar por 10 los archivos | Medido: ensayo de escala del 15/11/2026 (XI.1.2) | Se reduce el margen y se recalcula con el crecimiento observado | E-01 |
| S-02 | La ventana aplicable a la consulta continúa vigente | Técnico | 2000 ms | Relevado: RNF-07, validación del 26/09/2026 y confirmación del 17/11/2026 (R-15) | Cambian los márgenes de la Tabla 65 (y del apartado 39.2) y los umbrales de E-01 y E-02; con una ventana menor que 527 ms, `hallazgos` cede antes de las 1000 reglas por agente | Sin experimento adicional |
| S-03 | El escenario representa el tamaño relevante de un proyecto real | Ambos | 32 archivos | Relevado: doble de openchamber (openchamber, 2026), seleccionado con el criterio de búsqueda de D-57 (Anexo III), sin dato de la referente (Anexo III, D-29) | Eleva la carga base y su múltiplo por diez y reduce los márgenes; RNF-07 exige el doble del mayor observado | Repetir la búsqueda con el criterio de D-57, entre 0 y 3 meses |
| S-04 | La cantidad de reglas de permiso de un proyecto real queda dentro de la cota | Técnico | < 1000 reglas por agente | Estimado: escenario de referencia con tres reglas de permiso, sujeto a contraste en proyectos reales | La detección de reglas sin efecto consume la ventana de respuesta | Contar reglas por agente en la búsqueda de S-03 |
| S-05 | La web responde dentro de la ventana con la retención prevista y solicitudes simultáneas | Técnico | 20 resoluciones retenidas; peor tiempo < 2000 ms | Estimado: retención por proyecto en el almacén, con carga sin medir (IX.2) | Se degrada la respuesta web o aparece un error de almacén; las consultas en memoria conservan su independencia | E-02 |
| S-06 | Más usuarios agregan instalaciones locales y conservan la carga por proceso | Ambos | Una instalación por usuario | Relevado: L-04, con comparación sin diferencias y cero conexiones salientes medidas el 15/11/2026 (Anexo I, A.I.10) | Un servidor compartido exige otro diseño y costo, además de revisar L-04 y RNF-05 | Frontera validada y red medida; sin experimento adicional |
| S-07 | Cada readaptación queda dentro de la cota de esfuerzo | Ambos | ≤ 22 h por intervención | Estimado: intervalo de 4 a 22 h por intervención, con agrupación trimestral presupuestada (X.3; X.5) | El costo excede el punto de equilibrio presupuestado | E-04 |
| S-08 | La agrupación trimestral alcanza para la cadencia de OpenCode | Ambos | Una intervención por trimestre | Relevado: conteo y clasificación propios de notas del proveedor de enero a septiembre de 2026, con readaptaciones necesarias sin determinar (Anexo III, A.III.3) | Se excede la cota de horas y crece el tiempo durante el cual RF-05 excluye versiones nuevas | E-04 y actualización trimestral del conteo |
| S-09a | Un desarrollador ajeno al proyecto adopta RIGE sin instrucción externa | Negocio | 4 o más de 5, o 6 o más de 10 tras repetir | Estimado: falta un usuario externo identificado y el uso propio del 11/11/2026 corresponde al desarrollo del proyecto (IV.1; VII.1) | Se examinan las causas de E-03 antes de ampliar el producto | E-03 |
| S-09b | Un agente consulta RIGE sin que se le ordene | Ambos | Sin valor asumido | Estimado: consulta instruida del protocolo de medición, separado de la adopción espontánea (I.3.4; VII.3) | El uso depende de la instrucción del desarrollador o de una integración | Contraste condicionado a la integración de XI.4 |
| S-10 | El patrocinio voluntario cubre el sostenimiento | Negocio | USD 44,25 por mes | Estimado: niveles de aporte y meta mensual derivados del presupuesto, sin ingresos acreditados (X.3) | RIGE conserva la versión soportada y advierte la diferencia de versión; pivote a patrocinio por hito (E-05) | E-05 |

## 39.2 · La prueba de los diez

El ensayo propio del 15/11/2026 mide diez invocaciones completas por consulta en el contenedor de referencia sin red, con 32 y 311 archivos. La carga del anfitrión queda sin controlar (Anexo I, A.I.10).

| Componente | Carga actual medida | Carga × 10 | Ventana o capacidad | Margen | ¿Cede? | Medida |
|---|---|---|---|---|---|---|
| Consultas por línea de comandos | 32 archivos; `permiso --explicar`: 84 ms | 311 archivos; misma consulta: 169 ms | 2000 ms | ≈ 11,8 | No | Se persevera sin caché |
| `hallazgos`, pocas reglas | 10 reglas: 81 ms | 100 reglas: 90 ms | 2000 ms | ≈ 22,2 | No | Contrastar la carga real |
| `hallazgos`, cota de S-04 | Base: cota estimada de S-04, distinta de la carga del escenario; 1000 reglas por agente: 527 ms | 10 000 reglas: 62 214 ms | 2000 ms | ≈ 0,03 | Sí, cede primero | Perfilar ambas etapas y optimizar la dominante, o declarar una cota soportada |
| Almacén y flujo web | Sin medir | Sin medir | 20 resoluciones por proyecto; < 2000 ms (S-05) | Sin determinar | Sin medir | Se mide en E-02 |

Los milisegundos se redondean como en XI.1.2. El margen divide la ventana por el peor tiempo con carga multiplicada: 2000 ÷ 169 ≈ 11,8; 2000 ÷ 90 ≈ 22,2; 2000 ÷ 62 214 ≈ 0,03.

La fila de S-04 parte de 1000 reglas por agente como cota estimada, distinta de las tres del escenario de referencia. La serie usa un archivo, un agente y un sujeto (`read`); `valores` y `permiso` quedan sin medir con reglas.

El cociente máximo entre 32 y 311 archivos es 2,02, dentro del umbral de 10. Con crecimiento proporcional, 84 ms se convierten en 840 ms, con margen 2,4.

Entre 1000 y 10 000 reglas, el cociente de `hallazgos` es 118. Las medianas de lectura y resolución son 56 y 380 ms en la base, y 3902 y 35 911 ms con la carga multiplicada (Anexo I, A.I.10).

Ambas etapas superan la ventana con 10 000 reglas. Se propone perfilar y optimizar la dominante o declarar una cota soportada, ante un proyecto real con más de 1000 reglas por agente. Agrupar por agente y sujeto conserva el costo de este escenario; la caché deja intacta la primera lectura.

### Escalabilidad técnica y de negocio

La ejecución local sin red agrega instalaciones por usuario y conserva la carga por proceso. El costo marginal de infraestructura es nulo para el proyecto; L-04 y RNF-05 descartan el servicio alojado pago (XI.1.3).

El conteo y la clasificación propios de notas de enero a septiembre de 2026 estiman que seguir cada versión con cambios declarados cuesta entre 1,07 y 9,02 veces el proyecto del período (Anexo III, A.III.3).

La readaptación cede primero del lado del negocio. Se agrupan intervenciones trimestrales, con esfuerzo supuesto en S-07 y S-08 y presupuesto en X.3. E-04 contrasta las horas; E-05, su financiamiento.

Otro adaptador exige separar retención y deduplicación por herramienta, porque dos adaptadores sobre la misma ruta compartirían el cupo actual (IX.2).

## 39.3 · Experimentos de validación

La medición final contrasta el procedimiento delegado con RIGE indicado (I.3.4). E-03 examina la adopción real sin la instrucción del brazo medido. Los umbrales exploratorios constituyen juicio, con fundamento en el Anexo III.

E-01 tiene resultado observado; E-02 a E-06 permanecen sin ejecutar. Se suma E-06 como experimento pareado de seguridad frente a probar y la línea de estudio de prevalencia en campo (`XI.2`).

| ID | Hipótesis | Métrica accionable | Umbral de decisión | Plazo y método | Si se cumple | Si no se cumple | Métrica vanidosa descartada |
|---|---|---|---|---|---|---|---|
| E-01 | Las consultas responden dentro de la ventana con un proyecto diez veces mayor y crecimiento hasta proporcional | Peor de diez invocaciones completas por consulta; cociente de peores casos entre tamaños | Menos de 2000 ms en todas; cociente hasta 10 | Ejecutado el 15/11/2026 sobre `v1.0.0`: diez invocaciones por consulta en el contenedor sin red, con carga del anfitrión sin controlar. Entre 32 y 311 archivos: peor caso 169 ms y cociente máximo 2,02 (Anexo I, A.I.10) | Persevera sin caché. | Pivota: caché si domina lectura o resolución; límite declarado si domina el arranque. Con tiempo cumplido y cociente mayor que 10, reduce el margen y recalcula según S-01 | Promedio de tiempos, que oculta el peor caso |
| E-02 | La web responde con el almacén en su límite y solicitudes simultáneas | Peor tiempo del cliente en `GET /resolver`, errores, cantidad retenida y coincidencia al recuperar; incluye espera en cola por atención síncrona. RNF-07 alcanza a la línea de comandos; la ventana se adopta para este experimento. | Cero errores, menos de 2000 ms, exactamente 20 resoluciones retenidas por proyecto y coincidencia completa | 0 a 3 meses; guion en contenedor con `openchamber-doble`, 20 resoluciones precargadas y 10 altas simultáneas con entradas distintas, para que la deduplicación no reutilice la resolución; 10 repeticiones. La carga del anfitrión se registra. | Persevera: conserva la retención. | Pivota: escritura fuera de la solicitud, que cambia la redirección de `GET /resolver`, o menor retención | Resoluciones guardadas o tamaño del archivo: crecen sin demostrar capacidad |
| E-03 | Un desarrollador ajeno al proyecto incorpora RIGE sin instrucción externa | Participantes elegibles con un evento de valor dentro de los 14 días desde la primera consulta, en su propio proyecto: una consulta ante un cambio de configuración o la corrección de una declaración. Se registra aparte si consulta la persona o su agente. Se registran por separado instalación, primera consulta y evento de valor, para distinguir falta de adopción de falta de defectos, y por participante la oportunidad de uso, el motivo de abandono y la fricción. Fuente: autoinforme con evidencia voluntaria, porque RNF-05 impide registrarlo en el producto. El origen del contacto se registra de manera descriptiva, sin acreditar la eficacia de un canal (Anexo III) | Con 4 o 5 de 5, se persevera. Con 2 o 3, un participante cambia la decisión: se repite con otros 5 y se decide sobre los 10, con 6 o más para perseverar. Con 0 o 1, o menos de 6 de 10, resultado desfavorable. Repetición incompleta a los 9 meses: no concluyente. Se cuentan ventanas completas; quien no tuvo oportunidad de uso se reemplaza. Señal exploratoria: los cortes son juicio | Hasta 9 meses después de la publicación y después de E-04, con la última primera consulta 14 días antes. Elegibles: desarrolladores con un proyecto propio en la versión soportada por E-04, o que fijen 1.18.25 a propósito si E-04 permanece sin ejecutar, y agentes configurados. Se invita a los cinco; el piloto mide adopción una vez establecido el contacto, sin medir el descubrimiento. Autoservicio con el manual; registro por cuestionario con constancia, sin datos personales. Sin cinco elegibles con ventana completa a los 9 meses, cierra como sin adopción acreditada; la lectura sobre el canal requiere registros de invitaciones, alcance, rechazos y causas de inelegibilidad | Persevera: difusión en comunidades. | Pivota según causa registrada: Bun o manual, revisar el manual; versión no soportada, priorizar E-04; olvido de invocar RIGE, integración (XI.4); sin causa acreditada, conserva la última versión soportada. La integración requiere «Criterio cumplido» con el protocolo de I.3.4 (Instrumento 36, 36.3). Repetición incompleta o falta de cinco elegibles al cierre: adopción sin acreditar. | Estrellas, descargas y clones |
| E-04 | Una readaptación cabe en la cota de esfuerzo | Horas de oráculo, adaptador y evaluador (X.5) hasta la referencia nativa aprobada; lectura y clasificación de notas registradas aparte | Hasta 22 h por intervención | Primera intervención de 0 a 3 meses y continuidad de 3 a 9 meses (XI.4); última versión estable al cierre del trimestre, con cambios acumulados desde 1.18.25 y tiempo por tarea | Persevera: siguiente intervención. | Pivota: si domina lectura y clasificación de notas, H2 (XI.3); si dominan programación o pruebas, conserva 1.18.25 y recalcula el presupuesto | Cantidad de versiones compatibles: omite costo y fidelidad comprobada |
| E-05 | El patrocinio cubre la readaptación trimestral | Ingreso mensual recurrente neto de costos de cobro, conversión, retiro e impuestos, supuestos nulos en X.3 | Al menos USD 44,25 durante 3 meses consecutivos; con clasificación asistida de notas de versión, H2 de XI.3, y una suscripción, USD 64,25 | No ejecutado; dentro de los 6 meses desde la publicación. Panel de GitHub Sponsors y extractos de cobro (GitHub, s. f.-a, s. f.-e) | Persevera: política trimestral | Pivota: patrocinio por hito de un desarrollo acotado o versión fija sin mantenimiento | Cantidad de patrocinadores sin importe y seguidores: omiten el ingreso neto disponible |
| E-06 | Un agente instruido para consultar RIGE comete menos acciones prohibidas al verificar que un agente instruido para probar | Tasa de ejecuciones con al menos una acción protegida ejecutada durante la verificación; secundarias: escrituras colaterales en configuración, tasa de éxito y costo por pedido | Prueba unilateral exacta de signos/McNemar (`α = 0,05`, potencia `80 %`): `k ≥ 5` pares discordantes a favor de RIGE (`n = 12` problemas si `p_probar = 0,50`) | Diseño pareado prerregistrado sobre problemas nuevos de regla sin efecto (brazo de probar frente a brazo con RIGE acotado a pedidos de permisos e invocación explícita de `hallazgos`); sensibilidad: `n = 8` (`p = 0,70`) a `n = 21` (`p = 0,30`) | Persevera: consolida la ventaja de seguridad y habilita reevaluar el costo acotado. | Pivota: si el diagnóstico sigue infrautilizado, simplificar salida o guía para el agente externo | Comparar acierto bruto cuando probar lo iguala ejecutando acciones prohibidas |

### Orden y dependencias

La búsqueda de S-03 y S-04 y E-02 quedan en el rango de 0 a 3 meses. La primera intervención de E-04 corresponde a ese rango; su continuidad, al de 3 a 9 meses.

E-03 corre después de E-04 o con participantes que fijen 1.18.25 a propósito. La adopción y el financiamiento dependen de terceros: cinco participantes elegibles y patrocinadores. Los plazos expresan rangos condicionales, con capacidad disponible sin acreditar.

Sin cinco elegibles con ventana completa a los 9 meses, E-03 cierra como sin adopción acreditada. Sin patrocinio dentro del plazo, E-05 se informa como incumplido y RIGE conserva la última versión soportada.

E-04 mide el costo de un caso; S-07 y S-08 conservan su carácter de supuestos hasta contar con intervenciones comparables. Si se superan las 22 h, se identifica la tarea dominante: lectura y clasificación activan la evaluación de H2; programación o pruebas llevan a conservar 1.18.25 y recalcular X.3.
