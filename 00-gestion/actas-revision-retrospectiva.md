# Actas de revisión y retrospectiva de las iteraciones 1 a 3

**Reconstrucción del 16/11/2026.** Estas actas no se labraron al cierre de cada iteración: el plan (apartado V.1) descarta las ceremonias de Scrum por la autoría individual. Se reconstruyen para el Portafolio Digital, punto (b), a partir de registros fechados del repositorio: la bitácora individual, `00-gestion/estado.md`, el historial de git, el registro de corridas del CI (Anexo III, A.III.8) y `00-gestion/metodo-programacion.md`. No agregan hechos que no consten en esas fuentes. Los compromisos de mejora se infieren de la práctica posterior registrada, que figura en la columna de verificación. «Los tres sprints» se leen como las iteraciones 1 a 3 del período técnico, a falta de otra indicación de la cátedra.

Participante en todas: Joaquín Sebastián Sánchez (autor, proyecto individual). La asistencia de herramientas, incluida la IA, consta en la tabla de declaración de la bitácora.

---

## Iteración 1 · plan del 21/09 al 01/10/2026 · `v1` publicada el 15/10/2026

### Revisión

| Aspecto | Registro |
|---|---|
| Objetivo verificable (V.1) | Valor efectivo de una clave en tres entradas, con archivo, línea y declaraciones desplazadas; persistencia y retorno a la interfaz; coincidencia con el comando nativo; núcleo sin dependencias hacia el adaptador |
| Entregado al cierre planificado (01/10) | Solo el incremento 0: repositorio, CI y entorno, unido a `main` en `b1432eb` (corrida exitosa `36810950028`) |
| Entregado después | Recorrido vertical V1-01 a V1-11 unido el 05/10 (`b6657ba`), 375 pruebas; referencia nativa de OpenCode 1.18.25 verificada en el CI desde el 09/10 (`7233fd0`); etiqueta `v1` el 15/10 sobre `a57c26b` (corrida exitosa `38822464930`) |
| Desvío | +14 días en la publicación. El recorrido vertical se absorbe con horas de la segunda iteración y se publica durante la Ventana de Mejora y Cumplimiento (A.III.3) |
| Criterios no cumplidos | Prueba de clonado por un tercero (V.2): no se realizó; lo observa el dictamen del 16/10 |

### Retrospectiva

| Qué ocurrió | Compromiso de mejora | Verificación posterior |
|---|---|---|
| La bitácora queda sin entradas en parte del período; lo observa el dictamen del 16/10 | Reconstruir las entradas faltantes rotuladas como tales y registrar una entrada por jornada | Reconstrucción del 05/11/2026; desde esa fecha, entrada por jornada de trabajo |

---

## Iteración 2 · plan del 02/10 al 24/10/2026 · `v2` publicada el 30/10/2026

### Revisión

| Aspecto | Registro |
|---|---|
| Objetivo verificable (V.1) | Decisión de permiso con cadena, regla determinante y explicación; salida estructurada por línea de comandos; paridad con la web; coincidencia con OpenCode 1.18.25 en los escenarios de la iteración |
| Entregado | Tareas T2-01 a T2-19: evaluador incorporado con atribución (`49a0459`), oráculo de decisiones contra el binario (`21e764c`, `ee67136`); 761 pruebas; H-18 verificado. Unión de `v2-permisos` y etiqueta `v2` el 30/10 sobre `be010cf`, con CI en verde en Ubuntu y Windows |
| Desvío | +6 días en la publicación, ajustada a otras evaluaciones del cursado. RF-12 se traslada a la iteración 3 el 30/10 |
| Otros hechos del período | Medición de la línea de base del 19 al 21/10. Las decisiones del 22/10 sobre su lectura se toman después de conocer el dato y se declaran así. Se descartan las pruebas metamórficas durante el período, porque el oráculo contra el binario ya cubre RNF-02 |

### Retrospectiva

| Qué ocurrió | Compromiso de mejora | Verificación posterior |
|---|---|---|
| Dos fallas del CI de Windows (raíz de la unidad sin repositorio y caché con nombres cortos 8.3), corregidas con T2-19 (`8862069`, `5007e4c`) | Repetir las pruebas locales de Windows en una ruta corta con temporales 8.3 antes de integrar | Bitácora del 12/11: suite en ruta corta con temporales 8.3; nuevas fallas detectadas por esa condición se corrigen antes de unir |
| Decisiones sobre la lectura de la línea de base tomadas después de conocer el dato (22/10) | Fijar por escrito el criterio de la medición final antes de ejecutarla | Preregistro del 05 y 06/11/2026, anterior a la medición del 14/11 |

---

## Iteración 3 · plan del 26/10 al 07/11/2026 · `v3` publicada el 03/11/2026

### Revisión

| Aspecto | Registro |
|---|---|
| Objetivo verificable (V.1) | Descubrimiento de las vías de configuración, advertencia ante otra versión y seis tipos de hallazgo sin falsos positivos, iguales en ambas interfaces |
| Entregado | Tareas T3-01 a T3-12; los Should RF-10, RF-11, RF-12 y RNF-08 se incorporan al cierre. Unión con `main` (`d8fa23e`) y etiqueta `v3` el 03/11. 1000 pruebas aprobadas, 2 omitidas, 0 fallas; 31 escenarios de referencia nativa coincidentes en ambas plataformas |
| Revisión de cierre del incremento | Revisión de conformidad sin hallazgos y crítica sin bloqueantes, con cuatro preguntas para la defensa (P-45 a P-48) |
| Desvío | −4 días en la publicación, ajustada a otras evaluaciones del cursado |
| Criterios con salvedad | `v3` carece de corrida exitosa propia: la exitosa (`41720793417`) corresponde a `893a309`, corrección posterior a la etiqueta (A.III.8) |

### Retrospectiva

| Qué ocurrió | Compromiso de mejora | Verificación posterior |
|---|---|---|
| Falla del CI en Linux por la ventana de 1000 ms del registro nativo, corregida después de etiquetar (T3-12, `893a309`) | Etiquetar solo sobre una revisión con corrida exitosa propia | `v1.0.0` se etiqueta el 13/11 sobre `606fb04`, con la corrida exitosa `43504990440` |
| Una cifra de RNF-07 (14,4 ms) registrada sin respaldo se retira el 04/11 | Toda cifra de medición con su archivo de evidencia fechado | RNF-05 y RNF-07 medidos el 04/11 y el 15/11 con archivos en `01-relevamiento/evidencia/` |
| RNF-06 queda con pruebas simuladas, sin ejecución real en Windows 11 y Ubuntu con cuenta común | Acreditarlo en la estabilización | Sin cumplir al 16/11/2026: RNF-06 permanece sin acreditar |
