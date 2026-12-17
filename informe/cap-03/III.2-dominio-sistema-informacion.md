## III.2 · Dominio del Sistema de Información

### III.2.1 · Frontera entre el entorno y el dominio

El dominio representa el recorte del mundo sobre cuyo estado responde el sistema. La frontera aplica una prueba: si RIGE controla el estado de un objeto o lo padece. El archivo original pertenece al entorno; al dominio pertenece la representación que RIGE construye de él.

El agente configurado pertenece al dominio y el agente externo, al entorno. Entrada, Declaración, Sustitución y Regla de permiso se registran por resolución. Los hallazgos se calculan en vivo sobre las entradas actuales y quedan fuera de las resoluciones guardadas (IX.2.1).

### III.2.2 · Entidades del dominio

El modelado identifica sustantivos del esquema, el código y la documentación de OpenCode 1.18.25 (Larman, 2004), con el contraste del vocabulario con la referente (Evans, 2003), que adopta «entrada de configuración» frente a *source*, capa, alcance, nivel y fuente. El vocabulario procede de la herramienta porque el proyecto carece de implantación organizacional. Cada candidata ingresa si tiene identidad, datos y reglas propios y pertenece al recorte. Hallazgo ingresa con identidad propia, fijada por su tipo, el objeto sobre el que recae y su localización; ante entradas idénticas, RIGE produce la misma explicación (RF-07, CA-2). La Consulta de permiso carece de esa identidad porque depende de una acción arbitraria, y se descarta como producto transitorio del sistema. La Tabla 18 reúne las entidades del dominio.

| **Entidad**              | **Definición operativa**                                                                             | **Fuente que la acredita**       | **Relaciones principales**                                                      |
|--------------------------|------------------------------------------------------------------------------------------------------|----------------------------------|---------------------------------------------------------------------------------|
| Proyecto analizado       | Contexto de la configuración analizada, con el árbol de trabajo empleado para relativizar las acciones                                                               | Anexo I, A.I.1, resultados 1 y 9 | Se resuelve en estados sucesivos |
| Resolución               | Estado efectivo del ecosistema obtenido en un momento determinado                                    | A.I.1, resultados 1 y 3          | Lee entradas y comprende elementos |
| Entrada de configuración | Representación de una vía de incorporación de configuración, registrada por resolución, sea o no un archivo | A.I.1, resultado 1               | Contiene declaraciones |
| Declaración              | Representación de una asignación escrita dentro de una entrada, registrada en una resolución                                                    | A.I.1, resultados 3 y 6          | Compone elementos; desplaza declaraciones, contiene sustituciones y origina reglas de permiso |
| Sustitución              | Representación del reemplazo de una variable de entorno o de un archivo dentro de una declaración, registrada en una resolución                       | A.I.1, resultado 13              | Pertenece a una declaración; recibe hallazgos |
| Elemento                 | Unidad identificable de configuración, como un agente, un comando o una skill, que RIGE resuelve y relaciona por nombre      | A.I.1, resultado 1; I.6.1, Tabla 6 | Se compone de declaraciones y se relaciona con elementos |
| Agente                   | Especialización de Elemento sobre la cual se manifiesta el efecto de toda la configuración           | A.I.1, resultados 5 y 12         | Evalúa reglas y lanza subagentes mediante `task` |
| Regla de permiso         | Representación registrada en una resolución de una regla nativa o declarada que produce una decisión de permiso | A.I.1, resultados 5, 7 y 8 | Rige sobre agentes; procede de una declaración si es declarada |
| Hallazgo                 | Defecto detectado en el ecosistema, con su localización                                              | A.I.1, resultados 3, 5, 13 y 14      | Recae sobre objetos del estado actual; se detecta en vivo |


*Tabla 18. Entidades del dominio, con su fuente y sus relaciones principales. Fuente: elaboración propia sobre el relevamiento técnico del Anexo I, A.I.1.*

Agente es la única especialización de Elemento, por su comportamiento propio; los restantes tipos comparten resolución y relación (Anexo III, D-14). Los atributos y las candidatas descartadas, con su reclasificación, constan en el Anexo II, A.II.8.

### III.2.3 · Modelo del dominio

![Modelo del dominio de RIGE](../figuras/cap-03/figura-modelo-dominio.png){width="6in"}

*Figura 4. Modelo del dominio de RIGE. Entidades, relaciones y multiplicidades. Fuente: elaboración propia sobre el relevamiento del Anexo I, A.I.1 y el acta de validación del 26/09/2026.*

La Figura 4 enlaza entradas y declaraciones con los elementos resueltos; la relación conceptual con Hallazgo expresa su detección en vivo. Las trece relaciones, sus multiplicidades y su validación constan en el Anexo II, A.II.8.

### III.2.4 · Reglas de negocio y glosario

El registro comprende catorce reglas: ocho de derivación, tres de restricción y tres de existencia. La referente valida trece en la sesión y sus extensiones. RD-08, incorporada después, y las precisiones de RD-05, RD-07 y RE-02 se confirman por delegación; RD-05 y RD-08 se verifican además contra el binario (Anexo II, A.II.1). Las derivaciones se verifican mediante escenarios controlados o lectura del código de OpenCode 1.18.25 (Anexo I, A.I.1). La Tabla 19 ejemplifica los tres tipos de reglas.

| **Cód.** | **Tipo** | **Enunciado verificable** | **Fuente** | **Estado** | **Requisito derivado** |
|---|---|---|---|---|---|
| RD-01 | Derivación | Prevalece la declaración de la última entrada que declara la clave en su orden de precedencia, salvo `instructions`, que OpenCode 1.18.25 concatena sin duplicados y RIGE deja fuera del alcance | H-01; acta | Validada | RF-01 |
| RR-01 | Restricción | La escritura se limita al almacén propio | Acta, L-01 | Validada | RNF-01 |
| RE-03 | Existencia | Un elemento declarado se marca sin uso, en el sentido de sin referencia declarada, si ninguna declaración de un agente ni de un comando lo nombra | I.6.3; acta y extensiones | Validada | RF-07 |

*Tabla 19. Ejemplos de los tres tipos de reglas de negocio. Registro completo en el Anexo II, A.II.7. Fuente: elaboración propia.*

El glosario fija los términos del informe (Anexo II, A.II.6).
