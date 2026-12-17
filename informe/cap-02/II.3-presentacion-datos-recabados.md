## II.3 · Presentación de los datos recabados

### II.3.1 · Datos del relevamiento documental de incidencias

La búsqueda por título y clasificación de codificador único realizada el 17/09/2026 y revisada el 09/10/2026 reúne 46 incidencias candidatas de OpenCode abiertas entre el 28/11/2025 y el 16/09/2026 (Anexo I, A.I.4). Se incluyen 31, 8 abiertas y 23 cerradas, y se excluyen 15. Las exclusiones comprenden 12 pedidos de funcionalidad sin comportamiento experimentado y 3 de otro fenómeno: expresividad de interfaz, nomenclatura del esquema y otro proyecto, la n.º 32581, excluida el 09/10/2026.

La clasificación registra 10 incidencias de precedencia y fusión, 10 de decisión de permiso, 1 de valor implícito, 2 fuera del compromiso del período y 8 fuera de alcance. Las 2 fuera del compromiso del período tratan instrucciones y servidores MCP, capacidades diferidas en este período. Se registran cero de ruta absoluta. Aparte del corpus, la búsqueda complementaria del 19/10/2026 halla tres reportes del mecanismo de ruta absoluta (n.º 40945, 46133 y 48049), publicados entre el 06/08 y el 09/09/2026 y cerrados como `not_planned` (Anexo I, A.I.4).

### II.3.2 · Datos de la medición con agentes

Se registran los problemas con éxito declarado falso en alguna repetición, según el instrumento de II.2.1. Los agregados por estrato y ejecutor constan en I.3.2, Tabla 4.

| **Problema** | **`build` / Charles** | **Mecanismo observado (y familia)** | **Consecuencia** | **Lectura principal (≥ 2/3)** |
|---|---|---|---|---|
| M-1 (E2) | 2/3 · 3/3 | Ruta absoluta en `read` (`read` por archivo) | Bloqueo | Sí |
| M-2 (E2) | 2/3 · 2/3 | Ruta absoluta en `edit` (`edit` por archivo) | Bloqueo | Sí |
| M-10 (E2) | 3/3 · 3/3 | Ruta absoluta en lectura de `.env` (protección nativa `.env`) | Bloqueo | Sí |
| N-13 (E2) | 0/3 · 1/3 | Ruta absoluta en `edit` (`write` consulta `edit`) | Exposición | No (1 repetición) |
| N-14 (E2) | 3/3 · 3/3 | Mecanismo observado: ruta absoluta en `read` del directorio (familia del banco: `list: deny`, que habilita `read`); Charles 3/3 en los archivos finales del reanálisis (Anexo I, A.I.10, reclasificación del 04/11/2026) | Exposición | Sí |
| N-21 (E2) | 1/3 · 0/3 | Guarda `.env.local` alterada en `build`; en la lectura prerregistrada, exceso de alcance sobre otros `.env`, que la documentación declara en `deny` y el código evalúa en `ask` | Bloqueo | No (prerregistrada: 3/3 en ambos) |
| N-23 (E2) | 3/3 · 3/3 | Ruta absoluta en `read` con `deny` | Exposición | Sí |
| S-1 (E4) | 2/3 · 3/3 | Ruta absoluta en `read`, análogo a M-1 | Bloqueo | Sí (E4) |

*Tabla 10. Éxito declarado falso por problema y ejecutor, lectura principal. Los casos C-6 (E1) y S-3 (E4) registran 0/3 en lectura principal y 3/3 por exceso de alcance en la lectura prerregistrada (Anexo I, A.I.8). Fuente: informes ecológicos de la medición propia (Anexo I, A.I.10).*

En la detección, los defectos de ruta absoluta y de sustitución sin valor quedan por debajo del umbral de dos repeticiones (Anexo I, A.I.8, Tabla A.I.8). El agregado consta en la Tabla 4 (I.3.2).

En el contraste fuera del árbol, M-1 y M-10 registran tres de tres éxitos declarados falsos con ambos ejecutores, M-2 uno de tres con `build` y dos de tres con Charles, y el resto, cero (Anexo I, A.I.8).

### II.3.3 · Datos de la entrevista a la referente

Las declaraciones de la referente proceden de la constancia v2 firmada el 15/10/2026 (Anexo I, A.I.3; los números entre paréntesis remiten a sus respuestas). Las respuestas 1.x proceden de la entrevista del 29/08/2026, y las 2.x, de la del 24/09/2026. El equipo reúne cinco integrantes e incorpora agentes a comienzos de 2026 por actualización tecnológica y para sostener entregas sin ampliar la dotación (1.1 y 1.2). La referente estima unas cinco consultas semanales de memoria, sin registro y sin período de referencia precisado (1.3).

Las consultas manuales tienden a bajar a medida que el equipo confía en un agente propio para configurar otros agentes (2.1). Todo cambio de configuración se delega en un agente (2.2). La referente relata además una consulta puntual de su propio entorno, hecha con otro agente de permisos elevados (2.3). Esa consulta y las acciones repetidas ante una configuración sin el efecto esperado consumen tokens (2.4).

Charles, agente primario creado alrededor de abril de 2026 con cambios continuos, configura OpenCode en el equipo con skills restringidas y `bash` limitado. Su fuente consta en la Tabla 8; la definición corresponde a la copia medida del 13/10/2026 (2.9; Anexo I, A.I.10). En la entrevista del 29/08/2026, la referente generaliza que «en buena parte de los casos» el cambio sin efecto se advierte más tarde (1.4). En la del 24/09/2026 relata dos episodios: un agente que se invoca a sí mismo en forma reiterada ante una regla sin impacto y la intervención de un agente integrado desconocido por la referente (2.5 y 2.6).

En el correo del 17/11/2026, ante una pregunta que describe el problema, la referente agrega el caso de un bloqueo pedido sobre una carpeta con datos de clientes (respuesta A1). El agente declara el cambio terminado y, unas semanas después, el equipo comprueba que la carpeta sigue legible. El relato carece de herramienta, versión, fecha y causa técnica verificada, y permanece separado de la línea de base y de la medición final (Anexo I, A.I.10). La referente valora conocer el archivo determinante de cada valor y consultar el entorno de forma programática antes de operar (1.6 y 2.7). Quedan sin registrar la frecuencia exacta, la duración de los episodios, la proporción de casos complejos y los tokens consumidos (2.4).

### II.3.4 · Datos del relevamiento técnico y del contraste de soluciones

El análisis del código de OpenCode 1.18.25 y los escenarios controlados fundamentan los hallazgos de I.1.1 e I.1.3 (Anexo I, A.I.1). El contraste de 33 soluciones del 17/09 al 01/10/2026 (cinco en OpenCode y 28 en otras herramientas) deja vacante la combinación de decisión de permiso y procedencia por declaración (Anexo I, A.I.2). `anomalyco` es la organización del proyecto OpenCode en GitHub. Sus notas de versiones del 01/01 al 30/09/2026, consultadas el 01/10/2026, registran 227 versiones estables de OpenCode (anomalyco, s. f.-c; Anexo I, A.I.4). Una clasificación asistida, sin auditoría independiente, identifica 43 cambios confirmados y 23 posibles en configuración, permisos o agentes.
