## III.1 · Entorno del Sistema de Información

El entorno reúne los elementos que quedan fuera del control de RIGE y condicionan sus decisiones de diseño. Un elemento lo integra solo si su supresión modifica alguna decisión del proyecto. La Tabla 17 organiza las cuatro categorías con su fuente e implicancia de diseño.

| **Categoría** | **Elemento** | **Fuente (Cap. II / acta)** | **Implicancia de diseño declarada** |
|---|---|---|---|
| Actores externos | Desarrollador que configura su entorno individual, usuario directo y decisor | II.3.3; acta, L-04 | La consulta se organiza por el agente configurado y la adopción depende del desarrollador (VII.1). |
| Normas | Licencia MIT de OpenCode | Anexo II, A.II.5; extensión del acta del 01/10/2026, constancia del 15/10/2026, punto 3.7 | Se conserva la atribución y la licencia del código incorporado (RNF-10). La normativa aplicable al proyecto se delimita en II.5.2, VIII.1 y el Anexo II, A.II.4. |
| Sistemas vecinos | OpenCode 1.18.25, su esquema y sus modos de ejecución | Anexo I, A.I.1 y A.I.4 | El adaptador sigue el código verificado y rechaza resultados ante otra versión instalada. Si la versión no se puede determinar, los presenta con un aviso, porque bloquearlos impediría el uso sin una instalación detectable (Anexo III, D-19). La fidelidad se contrasta con el binario (I.2.4; VI.5). |
| Sistemas vecinos | Comandos de introspección de OpenCode | II.6.1, resultado 3; Anexo I, A.I.10 | La consulta de permisos requiere evaluación estática para conservar la frontera de I.6.5. |
| Sistemas vecinos | Agente de programación que escribe configuración o consume la salida | Acta, AC-01 y AC-02; II.3.3; correo de la referente del 17/11/2026 (Anexo II, A.II.1) | Exige salida estructurada y versionada (I.6.4). Como puede escribir mientras RIGE lee, cada resultado identifica el conjunto leído (RF-17); ese resumen permite comparar resultados, aunque no aísla una lectura de una escritura simultánea. |
| Sistemas vecinos | Editor de texto del desarrollador | Extensión del acta del 01/10/2026 (RF-12) | La salida localiza cada declaración para abrirla en el editor (I.6.4). |
| Infraestructura | Equipo del desarrollador con Ubuntu 26.04 o Windows 11 y permisos de lectura de usuario | Acta, sección 2, y L-11 | Instalación y lectura sin privilegios, con rutas resueltas en ambos sistemas (RNF-06). Se observa el directorio administrado accesible (III.4). |
| Infraestructura | Operación local y sin conexión | Acta, L-04; I.6.4 | El análisis no abre conexiones salientes (RNF-05) y la web atiende solo la dirección local (RNF-09). |
| Infraestructura | Archivos de configuración, que pueden contener credenciales | Acta, L-01 y L-03; Anexo III, D-21; correo de la referente del 17/11/2026 (Anexo II, A.II.1) | Se leen sin modificarlos (RNF-01). Se excluye el contenido incorporado por sustitución (RNF-04) y los valores literales se informan visibles y con aviso (III.4). |
| Infraestructura | Variables del proceso de RIGE | Acta, sección 2 | RIGE evalúa las variables de su propio proceso, que pueden diferir de las de una sesión de OpenCode: la sustitución sin valor se informa como hallazgo (RF-07) y el entorno de la sesión queda fuera (III.4). |

*Tabla 17. Elementos del entorno del sistema, con su fuente y su implicancia de diseño. Fuente: elaboración propia.*

El agente de programación que consume la salida es el elemento más determinante para la arquitectura. Como la respuesta la lee un programa, el núcleo produce primero un resultado estructurado, determinista y versionado, que la línea de comandos y la web presentan después (I.6.2).
