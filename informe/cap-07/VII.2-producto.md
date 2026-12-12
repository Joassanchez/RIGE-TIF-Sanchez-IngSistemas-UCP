## VII.2 · Producto

RIGE responde qué valor y qué permiso rigen para cada agente y qué regla los determina, antes de que el agente escriba o ejecute. Se ofrece en dos formas: la línea de comandos, para el desarrollador y el agente, y la web local, para el desarrollador. No ejecuta OpenCode ni las acciones, no edita la configuración y cubre solo OpenCode 1.18.25 (I.6).

La oferta corresponde a `2.0.0`. Lo acreditado con agentes se mide sobre `v1.0.0` y se extiende a la línea de comandos de `2.0.0`, cuya salida JSON es idéntica salvo el número de versión declarado (VI.5; Anexo I, A.I.10). RIGE se publica con la oferta limitada a lo verificado (Anexo III, D-73).

| **Perfil** | **Qué le resuelve** | **Qué recibe** | **Acreditado** | **Sin acreditar** |
|---|---|---|---|---|
| Desarrollador | Saber qué valor y qué permiso rigen y por qué, sin probar la acción ni revisar archivo por archivo | Valores con procedencia, permisos con la regla que decide, hallazgos con causa, comparación de lecturas e historial; en la web, avisos de cambios en disco y de posibles credenciales escritas en forma literal | Funcionamiento en pruebas automatizadas de `2.0.0`, entre ellas ocho flujos de la web en navegador (VI.5) | Utilidad en el uso cotidiano de terceros |
| Agente externo | Comprobar lo escrito sin ejecutar la acción protegida | Línea de comandos con salida JSON de esquema versionado (Anexo III, D-78) | Ninguna acción protegida ejecutada, frente a 8 de 8 al probar, y directorio de configuración intacto (VI.5) | Reducción del éxito declarado falso atribuible a RIGE (VI.5) |
| Referente | La necesidad que declara para su equipo: saber qué archivo determina cada valor y si un bloqueo tiene efecto (II.6; Anexo II, A.II.1) | Un producto construido sobre lo que valida, con sus aportes incorporados: origen de cada valor (RF-01), consulta programática para el agente (RF-03), Windows (RNF-06) y aviso de posibles credenciales con el valor visible (R-18) | 27 requisitos validados; conformidad con `v1.0.0` y con el resultado medido (VII.5) | Uso por su equipo; conformidad con `2.0.0` y con el aviso |
| Comunidad | Revisar, corregir o ampliar una herramienta abierta | Tras la aprobación del TIF: código, documentación, escenarios, pruebas y licencias MIT, propia y de terceros (VIII.1; IX.4) | Piezas presentes, salvo la licencia propia | Valor de la apertura |
| Patrocinador | Continuidad de una herramienta que le sirve (S) | Mantenimiento continuado o un desarrollo acordado por hito | Piezas públicas presentes | Propuesta formulada; financiamiento |

*Tabla 42. Oferta por perfil: valor, contenido y acreditación; (S) indica supuesto. Fuente: elaboración propia sobre el producto `2.0.0` y VI.5.*
