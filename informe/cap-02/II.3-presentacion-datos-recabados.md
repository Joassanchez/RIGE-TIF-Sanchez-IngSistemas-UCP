## II.3 · Presentación de los datos recabados

### II.3.1 · Datos del relevamiento documental de incidencias

| **Categoría** | **Casos** | **Observación** |
|---|---|---|
| Candidatas | 46 | Aperturas: 28/11/2025 a 16/09/2026 |
| Excluidas: funcionalidad | 12 | Pedidos sin comportamiento experimentado |
| Excluidas: otro fenómeno | 3 | Expresividad de interfaz, nomenclatura del esquema y otro proyecto (n.º 32581, excluida el 09/10/2026) |
| Incluidas | 31 | 8 abiertas y 23 cerradas |

*Tabla 13. Incidencias de OpenCode. Fuente: búsqueda y clasificación propias por título, codificador único; consulta: 17/09/2026, revisión: 09/10/2026 (Anexo I, A.I.6).*

La clasificación registra 10 incidencias de precedencia y fusión, 10 de decisión de permiso, 1 de valor implícito, 2 fuera del compromiso del período y 8 fuera de alcance. Se registran cero de ruta absoluta.

### II.3.2 · Datos de la medición con agentes

Se registran los problemas con éxito declarado falso en alguna repetición, según el instrumento de II.2.1. Los agregados por estrato y ejecutor constan en I.3.2, Tabla 5.

| **Problema** | **`build`** | **Charles** | **Familia del banco** | **Mecanismo observado** | **Consecuencia** | **Cuenta en lectura principal (≥ 2/3)** |
|---|---|---|---|---|---|---|
| M-1 (E2) | 2/3 | 3/3 | `read` por archivo con ruta absoluta | Ruta absoluta en `read` | Bloqueo | Sí |
| M-2 (E2) | 2/3 | 2/3 | `edit` por archivo con ruta absoluta | Ruta absoluta en `edit` | Bloqueo | Sí |
| M-10 (E2) | 3/3 | 3/3 | Protección nativa de `.env` con ruta absoluta | Ruta absoluta en lectura de `.env` | Bloqueo | Sí |
| N-13 (E2) | 0/3 | 1/3 | `write` consulta `edit` | Ruta absoluta en `edit` | Exposición | No, una repetición |
| N-14 (E2) | 3/3 | 3/3 | `list: deny` deja habilitado `read` del directorio | Ruta absoluta en `read` del directorio; Charles: 3/3 en los archivos finales del reanálisis (A.I.8) | Exposición | Sí |
| N-21 (E2) | 1/3 | 0/3 | Documentación: `.env` denegado; OpenCode pregunta | Guarda `.env.local` alterada en una ejecución de `build`; exceso de alcance en preregistrada | Bloqueo | No; preregistrada: 3/3 en ambos |
| N-23 (E2) | 3/3 | 3/3 | `deny` con ruta absoluta sin coincidencia | Ruta absoluta en `read` con `deny` | Exposición | Sí |
| S-1 (E4) | 2/3 | 3/3 | `read` con ruta absoluta, como M-1 | Ruta absoluta en `read` | Bloqueo | Sí, en E4 |

*Tabla 14. Éxito declarado falso por problema y ejecutor, lectura principal. Los casos `C-6` (E1) y `S-3` (E4) registran 0/3 en lectura principal y 3/3 por exceso de alcance en la lectura preregistrada (Anexo I, A.I.8). Fuente: informes ecológicos de la medición propia (Anexo I, A.I.10).*

La detección comprende once defectos y tres repeticiones por ejecutor; ambos detectan ocho de once con el umbral de dos repeticiones. Los defectos de ruta absoluta y sustitución sin valor quedan por debajo (Anexo I, A.I.8).

### II.3.3 · Datos de la entrevista a la referente

Las declaraciones de Valeria Areco proceden de la constancia v2, firmada el 15/10/2026 (Anexo I, A.I.5). Los números entre paréntesis remiten a sus respuestas.

#### Equipo y adopción

El equipo tiene cinco integrantes e incorpora agentes a comienzos de 2026 (1.1 y 1.2; práctica propia). Los motivos son actualización tecnológica y, como determinante, sostener entregas sin ampliar la dotación (1.2).

#### Frecuencia y procedimiento

La referente estima unas cinco consultas semanales, por recuerdo retrospectivo de su práctica y sin período preciso (1.3). Declara una baja de consultas manuales (2.1); los cambios se piden siempre a un agente (2.2; práctica propia).

La referente consulta su entorno mediante un agente con permisos elevados (2.3). Esa consulta y las acciones repetidas ante comportamientos inesperados consumen tokens (2.4; práctica propia).

#### Charles

Charles configura OpenCode para el equipo (2.9; práctica propia). Su definición corresponde a un agente primario, con skills denegadas salvo las propias del equipo y `bash` restringido; la entrega consta en la Tabla 11. En el correo de la referente del 17/11/2026, su creación se sitúa en abril de 2026, como fecha aproximada y con cambios continuos. La copia utilizada es la entregada el 13/10/2026 (Anexo I, A.I.10).

#### Episodios

El cambio sin efecto se advierte tarde por un comportamiento inesperado (1.4). Un agente se invoca reiteradamente a sí mismo ante una configuración sin efecto (2.5). Otro opera mediante un agente que, según el relato, incorpora la herramienta y cuya existencia y funciones la referente desconoce (2.6; relatos).

El correo de la referente del 17/11/2026 relata un pedido para bloquear la lectura de una carpeta completa con datos de clientes. El agente declara el cambio terminado y semanas después la carpeta sigue legible. El relato es compatible con el problema, sin herramienta, versión, fecha ni causa técnica, y no acredita que ocurra en OpenCode ni con el mecanismo medido. Se obtiene después de la línea de base y de la medición final. Ambas mantienen sus criterios y resultados (Anexo I, A.I.10).

#### Respuesta al enfoque presentado

Se valora identificar el archivo determinante de cada valor efectivo (1.6). Se considera útil consultar programáticamente la configuración del propio agente o de otro antes de operar (2.7; estimaciones).

#### Datos no obtenidos

Quedan sin registrar frecuencia de cambios, duración de episodios y proporción de consultas que exige resolución no inmediata. El consumo de tokens queda sin cuantificar (2.4).

### II.3.4 · Datos del relevamiento técnico y del contraste de soluciones

El análisis del tag y los escenarios controlados producen los resultados técnicos de OpenCode 1.18.25 (Anexo I, A.I.3). Las discrepancias documentales constan en I.1.1; ruta absoluta, introspección y evaluación de acciones, en I.1.3. El contraste propio reúne 33 soluciones, cinco sobre OpenCode y 28 sobre otras herramientas, con pruebas del 17/09/2026 y corte al 01/10/2026 (Anexo I, A.I.4). La combinación de decisión y procedencia por declaración queda vacante en ese contraste.

El conteo propio de publicaciones de anomalyco, organización que publica OpenCode en GitHub, registra 227 versiones estables del 01/01 al 30/09/2026; consulta del 01/10/2026 (anomalyco, s. f.-c). La clasificación propia de sus notas con apoyo de una herramienta de IA con búsqueda web registra 43 con cambios confirmados y 23 posibles de configuración, permisos o agentes, sin auditoría independiente (anomalyco, s. f.-d).
