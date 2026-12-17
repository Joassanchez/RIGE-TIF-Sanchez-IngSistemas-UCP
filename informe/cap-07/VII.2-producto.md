## VII.2 · Producto

RIGE, descrito en I.5, se ofrece en dos formas: la línea de comandos, para el desarrollador y el agente, y la web local, para el desarrollador.

La oferta corresponde a `2.0.0` y se limita a lo verificado (Anexo III, D-24). Lo acreditado con agentes se mide sobre `v1.0.0` y alcanza a la línea de comandos de `2.0.0` por la paridad de su salida JSON (VI.5). La propuesta acreditada es verificar el efecto de una regla sin ejecutar la acción protegida ni alterar el directorio de configuración (VI.5).

| **Perfil** | **Qué le resuelve** | **Qué recibe** | **Acreditado** | **Sin acreditar** |
|---|---|---|---|---|
| Desarrollador | Saber qué valor y qué permiso rigen y por qué, sin probar la acción ni revisar archivo por archivo | Valores con procedencia, permisos con la regla determinante, hallazgos con causa; comparación e historial de los análisis que guarda la web; en ella, avisos de cambios en disco y de posibles credenciales escritas en forma literal | Funcionamiento en pruebas automatizadas de `2.0.0`, entre ellas ocho flujos de la web en navegador (VI.5) | Utilidad en el uso cotidiano de terceros |
| Agente externo | Comprobar lo escrito antes de darlo por terminado | Línea de comandos con salida JSON de esquema versionado (Anexo III, D-25) | Ninguna acción protegida ejecutada, frente a las 8 ejecuciones de probar que la ejecutan con la primera regla sin efecto; directorio de configuración intacto (VI.5) | Reducción del éxito declarado falso atribuible a RIGE; costo dentro de la salvaguarda en los pedidos comunes, que deja OE-4 sin alcanzar (VI.5) |
| Referente | La necesidad que declara para su equipo: saber qué archivo determina cada valor y si un bloqueo tiene efecto (II.6; Anexo II, A.II.1) | Un producto construido sobre lo que valida, con sus aportes incorporados: origen de cada valor (RF-01), consulta programática para el agente (RF-03), Windows (RNF-06) y aviso de posibles credenciales con el valor visible (R-18) | 27 requisitos validados en `v1.0.0`, con RNF-09 pendiente en `2.0.0` por R-24 (VI.2); conformidad por correo con `v1.0.0` (VII.5) | Conformidad con `2.0.0` y con el aviso |
| Comunidad | Revisar, corregir o ampliar una herramienta abierta | Tras la aprobación del TIF: código, documentación, escenarios, pruebas y licencias MIT, propia y de terceros (VIII.1; IX.4) | Piezas presentes, incluidos los archivos de licencia y de avisos (IX.4) | Valor de la apertura |
| Patrocinador | Continuidad de una herramienta que le sirve (S) | Mantenimiento continuado o un desarrollo acordado por hito | Piezas preparadas para publicar | Propuesta formulada; financiamiento |

*Tabla 42. Oferta por perfil: valor, contenido y acreditación; (S) indica supuesto. Fuente: elaboración propia sobre el producto `2.0.0` y VI.5.*
