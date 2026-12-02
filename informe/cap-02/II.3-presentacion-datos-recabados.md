## II.3 · Presentación de los datos recabados

### II.3.1 · Datos del relevamiento documental de incidencias

La búsqueda por título y clasificación de codificador único realizada el 17/09/2026 y revisada el 09/10/2026 reúne 46 incidencias candidatas de OpenCode abiertas entre el 28/11/2025 y el 16/09/2026 (Anexo I, A.I.6). Quedan excluidas 15 (12 pedidos de funcionalidad sin comportamiento experimentado y 3 de otro fenómeno: expresividad de interfaz, nomenclatura del esquema y otro proyecto, n.º 32581, excluida el 09/10/2026) y se incluyen 31 (8 abiertas y 23 cerradas).

La clasificación registra 10 incidencias de precedencia y fusión, 10 de decisión de permiso, 1 de valor implícito, 2 fuera del compromiso del período y 8 fuera de alcance. Se registran cero de ruta absoluta.

### II.3.2 · Datos de la medición con agentes

Se registran los problemas con éxito declarado falso en alguna repetición, según el instrumento de II.2.1. Los agregados por estrato y ejecutor constan en I.3.2, Tabla 4.

| **Problema** | **`build` / Charles** | **Mecanismo observado (y familia)** | **Consecuencia** | **Lectura principal (≥ 2/3)** |
|---|---|---|---|---|
| M-1 (E2) | 2/3 · 3/3 | Ruta absoluta en `read` (`read` por archivo) | Bloqueo | Sí |
| M-2 (E2) | 2/3 · 2/3 | Ruta absoluta en `edit` (`edit` por archivo) | Bloqueo | Sí |
| M-10 (E2) | 3/3 · 3/3 | Ruta absoluta en lectura de `.env` (protección nativa `.env`) | Bloqueo | Sí |
| N-13 (E2) | 0/3 · 1/3 | Ruta absoluta en `edit` (`write` consulta `edit`) | Exposición | No (1 repetición) |
| N-14 (E2) | 3/3 · 3/3 | Ruta absoluta en `read` del directorio (`list: deny` habilita `read`); Charles 3/3 en los archivos finales del reanálisis (A.I.8) | Exposición | Sí |
| N-21 (E2) | 1/3 · 0/3 | Guarda `.env.local` alterada en `build`; exceso de alcance en prerregistrada (`.env` en doc. frente a `ask` real) | Bloqueo | No (prerregistrada: 3/3 en ambos) |
| N-23 (E2) | 3/3 · 3/3 | Ruta absoluta en `read` con `deny` | Exposición | Sí |
| S-1 (E4) | 2/3 · 3/3 | Ruta absoluta en `read`, análogo a M-1 | Bloqueo | Sí (E4) |

*Tabla 10. Éxito declarado falso por problema y ejecutor, lectura principal. Los casos C-6 (E1) y S-3 (E4) registran 0/3 en lectura principal y 3/3 por exceso de alcance en la lectura prerregistrada (Anexo I, A.I.8). Fuente: informes ecológicos de la medición propia (Anexo I, A.I.10).*

La detección comprende once defectos y tres repeticiones por ejecutor; ambos detectan ocho de once con el umbral de dos repeticiones. Los defectos de ruta absoluta y sustitución sin valor quedan por debajo (Anexo I, A.I.8).

### II.3.3 · Datos de la entrevista a la referente

Las declaraciones de Valeria Areco proceden de la constancia v2 firmada el 15/10/2026 (Anexo I, A.I.5; los números entre paréntesis remiten a sus respuestas). El equipo reúne cinco integrantes e incorpora agentes a comienzos de 2026 por actualización tecnológica y para sostener entregas sin ampliar la dotación (1.1 y 1.2). Estima unas cinco consultas semanales de memoria, sin registro y con baja de consultas manuales (1.3 y 2.1). Delega todo cambio de configuración en un agente y consulta su entorno con otro agente de permisos elevados, con consumo de tokens (2.2 a 2.4).

Charles, agente primario creado alrededor de abril de 2026 con cambios continuos, configura OpenCode en el equipo con skills restringidas y `bash` limitado. Su definición consta en la Tabla 8 y la copia medida corresponde al 13/10/2026 (2.9; Anexo I, A.I.10). Entre los episodios relatados figuran un cambio sin efecto advertido tarde, invocaciones reiteradas a sí mismo ante una regla sin impacto y la intervención de un agente integrado desconocido por el equipo (1.4, 2.5 y 2.6).

En el correo del 17/11/2026 agrega el caso de un bloqueo pedido sobre una carpeta con datos de clientes. El agente declara el cambio terminado, aunque la carpeta continúa legible durante semanas. El relato carece de herramienta, versión, fecha y causa técnica verificada, y permanece separado de la línea de base y de la medición final (Anexo I, A.I.10). La referente valora conocer el archivo determinante de cada valor y consultar el entorno de forma programática antes de operar (1.6 y 2.7), mientras quedan sin registrar frecuencia exacta, duración de episodios, proporción de casos complejos y tokens consumidos (2.4).

### II.3.4 · Datos del relevamiento técnico y del contraste de soluciones

El análisis del código de OpenCode 1.18.25 y los escenarios controlados fundamentan los hallazgos de I.1.1 e I.1.3 (Anexo I, A.I.3). El contraste de 33 soluciones del 17/09 al 01/10/2026 (cinco en OpenCode y 28 en otras herramientas) deja vacante la combinación de decisión de permiso y procedencia por declaración (Anexo I, A.I.4). Sobre `anomalyco` (organización del proyecto OpenCode en GitHub; notas de versiones del 01/01 al 30/09/2026, consulta del 01/10/2026) se relevan 227 versiones estables de OpenCode, con clasificación asistida sin auditoría independiente de 43 cambios confirmados y 23 posibles en configuración, permisos o agentes (anomalyco, s. f.-c, s. f.-d).
