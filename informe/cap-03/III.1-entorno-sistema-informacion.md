## III.1 · Entorno del Sistema de Información

El entorno reúne los elementos que quedan fuera del control de RIGE y condicionan sus decisiones de diseño. Un elemento lo integra solo si su supresión modifica alguna decisión del proyecto. La Tabla 17 organiza las cuatro categorías con su fuente e implicancia de diseño.

| **Categoría** | **Elemento** | **Fuente (Cap. II / acta)** | **Implicancia de diseño declarada** |
|---|---|---|---|
| Actores externos | Desarrollador que configura su entorno individual, usuario directo y decisor | II.3.3; acta, L-04 | La consulta se organiza por el agente configurado y la adopción depende del desarrollador (VII.1). |
| Normas | Licencia MIT de OpenCode | Anexo II, A.II.5; extensión del acta del 01/10/2026, constancia del 15/10/2026, punto 3.7 | Se conserva la atribución y la licencia del código incorporado. La normativa aplicable al proyecto se delimita en II.5.2, VIII.1 y el Anexo II, A.II.4. |
| Sistemas vecinos | OpenCode 1.18.25, su esquema y sus modos de ejecución | Anexo I, A.I.3 y A.I.6 | El adaptador sigue el código verificado y rechaza resultados ante otra versión instalada. Si la versión instalada no se puede determinar, presenta los resultados con un aviso de que corresponden a OpenCode 1.18.25. La fidelidad se contrasta con el binario (I.2.4; VI.5). |
| Sistemas vecinos | Comandos de introspección de OpenCode | II.6.1, resultado 3; Anexo I, A.I.10 | La consulta de permisos requiere evaluación estática para conservar la frontera de I.6.5. |
| Sistemas vecinos | Agente de programación que escribe configuración o consume la salida | Acta, E-01; II.3.3; correo de la referente del 17/11/2026 (Anexo II, A.II.1) | Exige salida estructurada y versionada, con el contrato de I.6.4. El límite frente a la modificación delegada (L-07) queda confirmado en ese correo. |
| Sistemas vecinos | Editor de texto del desarrollador | Extensión del acta del 01/10/2026 (RF-12) | La salida debe localizar la declaración para abrirla en el editor (I.6.4). |
| Infraestructura | Sistema de archivos y permisos de lectura del usuario | Acta, sección 2; correo de la referente del 17/11/2026 (Anexo II, A.II.1) | Se observa el directorio administrado accesible. Se excluyen las vías remotas, las preferencias gestionadas de macOS y los archivos que exigen privilegios de lectura elevados (III.4). |
| Infraestructura | Archivos originales de configuración | Acta, L-01 | Se distingue el archivo externo de su representación por resolución (III.2.1). |
| Infraestructura | Rutas dependientes del sistema operativo | Acta, L-11 | El descubrimiento resuelve rutas en Ubuntu 26.04 y Windows 11 (RNF-06). |
| Infraestructura | Variables del proceso de RIGE | Acta, sección 2 | Las diferencias frente a otra sesión se declaran junto a la variable faltante (I.6.4). |
| Infraestructura | Credenciales en variables y archivos sustituidos | Acta, L-03; Anexo III, D-76; correo de la referente del 17/11/2026 (Anexo II, A.II.1) | Se excluye el contenido sustituido. Los valores literales se informan visibles y con aviso (III.4). |
| Infraestructura | Escritura concurrente de las entradas | Acta, E-02 | Cada resultado identifica el conjunto leído (RF-17). |

*Tabla 17. Elementos del entorno del sistema, con su fuente y su implicancia de diseño. Fuente: elaboración propia.*

El agente de programación consumidor de la salida es el elemento más determinante para la arquitectura: exige un resultado estructurado y versionado antes de cualquier presentación (I.6.2). El resumen de las entradas leídas que acompaña cada salida, acordado en E-02, sostiene ese contrato con el agente (Anexo III, D-58). El resultado fechado de RF-17 sirve a la inspección humana por la web, que es la interfaz que lo guarda. La línea de comandos resuelve en memoria y solo lee el almacén para consultar resoluciones guardadas (IX.2.2).
