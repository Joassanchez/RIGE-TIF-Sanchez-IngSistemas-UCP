## IV.3 · Análisis de rivalidad amplificada

Las cinco fuerzas competitivas (Porter, 1980) consolidan la lectura preliminar de II.5.6 y sus consecuencias sobre el producto. La Tabla 23 deriva cada fuerza de los bloques del lienzo y explicita la decisión que sostiene. La comparación comprende las alternativas relevadas, con el alcance de I.1.3 b) y del Anexo I, A.I.2.

| **Fuerza (correspondencia con bloque del lienzo)** | **Situación relevada y evidencia** | **Implicancia decisoria** |
|---|---|---|
| Rivalidad entre competidores actuales (propuesta de valor) | Sobre OpenCode operan `debug config`, `debug agent`, OCCM, CC Switch y agnix, con funciones parciales (IV.4); la combinación de decisión y procedencia por declaración queda vacante (Anexo I, A.I.2). Las alternativas libres tienen costo de licencia cero; su costo total de adopción y uso se desconoce. | Se descarta competir por precio o edición de configuración y se prioriza la decisión de permiso de RF-02, con los valores implícitos y las protecciones nativas. La fidelidad se contrasta con OpenCode 1.18.25, dentro de los límites de III.4. |
| Competidores potenciales (recursos clave) | Otras herramientas ofrecen funciones próximas, ubicadas en el mapa de IV.4. La solicitud de Winning (2026) registra interés; MIT deja sin barrera de entrada al adaptador y los escenarios. | El diferencial se sostiene con conocimiento del dominio y la combinación verificable, sin exclusividad. Se incorpora la procedencia verificable de la regla determinante mediante CA-8 de RF-02 (Anexo III, D-23). El núcleo independiente conserva la opción de otro adaptador. La incorporación nativa activa la salida estratégica de IV.1. |
| Sustitutos (segmentos y propuesta de valor) | La revisión manual y la delegación al agente cubren partes del flujo (II.3.3). La instrucción de usar rutas relativas y una regla léxica atacan el mismo mecanismo con menor costo de incorporación; su eficacia comparada queda sin medir. En la medición del 14/11/2026, la instrucción de probar iguala a RIGE en resolución, a costa de ejecutar la acción protegida y de escribir en los directorios de configuración (VI.5). | Tras la reorientación se priorizan CA-9 de RF-02 y CA-1 y CA-5 de RF-07, que normalizan las rutas, detectan la regla con ruta absoluta y proponen su forma relativa. Frente a probar, el valor defendible de RIGE es verificar en solo lectura, sin acciones protegidas ni escrituras colaterales (VI.5). |
| Poder de negociación de proveedores (socios clave y estructura de costos) | OpenCode define el esquema, aporta el evaluador MIT y publica versiones con alta cadencia (II.3.4). GitHub aloja el repositorio, el CI y el canal de patrocinio previsto. | Se descarta seguir cada versión y se fija 1.18.25: ante otra, RF-05 advierte y rechaza los resultados hasta la readaptación trimestral (X.3). El código reutilizado conserva la atribución de su licencia. Un cambio en las condiciones de GitHub Sponsors modifica el punto de equilibrio (X.3). |
| Poder de negociación de clientes (segmentos, canales y relaciones) | Se suponen libertad de elección y bajo costo de cambio del usuario individual. En ese uso coinciden quien decide adoptar y quien recibe las consecuencias; en equipos se contempla una posible asimetría. EMSA queda fuera de la implantación (I.1.2). | Se prioriza el autoservicio individual, sin cuenta de usuario en el producto ni privilegios administrativos. El consumo por agentes exige salida determinista, RF-03, y esquema estable, RNF-08. |

*Tabla 23. Análisis de rivalidad amplificada, con el bloque del lienzo del que deriva cada fuerza y su implicancia decisoria. Fuente: elaboración propia sobre Porter (1980) y el relevamiento.*

Se replantea la propuesta de valor (verificación en solo lectura) si un verificador equivalente la iguala sin acciones protegidas y con igual o menor costo en tokens.

### Flujo de valor seleccionado para automatización

La medición de atribución registra 0 errores en 54 consultas y reorienta el flujo hacia verificar el efecto de las declaraciones de permiso (Anexo I, A.I.6; Anexo III, D-07). En la línea de base, el éxito declarado falso se concentra en `E2`: cinco de 33 problemas, todos por una regla con ruta absoluta, frente a cero de diez en `E1` y uno de tres en `E4`. Todas esas ejecuciones verifican leyendo, sin probar el comportamiento (I.3.2).

En la medición final, RIGE indicado mejora los cinco problemas. La instrucción de probar logra lo mismo; la reducción queda sin atribuir a RIGE frente a ella (VI.5).

#### Problema que queda sin resolver

La frecuencia en la práctica permanece desconocida (II.6.3). El exceso de costo en `E1` se aborda en la hoja de ruta (XI.4); el exceso de alcance (VI.5) y el costo humano (II.2.4) permanecen abiertos. La ventaja de seguridad frente a probar requiere el experimento dedicado `E-06` (XI.2).
