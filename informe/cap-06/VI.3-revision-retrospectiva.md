## VI.3 · Ciclo de revisión y retrospectiva

Antes de implementar se revisa la especificación de cada tarea y se contrasta con el código existente. Después se examinan el diff y los resultados de las suites. El cierre de incremento incorpora revisión de conformidad y crítica, con constancias en la tercera iteración, el cierre del código del 11/11 y la refactorización del 12/11/2026.

La revisión de la primera iteración registra únicamente el incremento 0 al 01/10 y la prueba de clonado sin tercero, observada en el dictamen del 16/10. La segunda registra fallas del CI de Windows corregidas antes de etiquetar `v2`.

La revisión externa del 13/11 comprende la línea de comandos, la web y el núcleo. La bitácora de esa fecha registra 50 hallazgos en esas tres pasadas y cinco divergencias de fidelidad reproducidas contra OpenCode 1.18.25. Las correcciones de comportamiento y de interfaz integran `v1.0.0`. El informe se revisa por capítulo, con control de evidencia, coherencia y estilo.

La reflexión se registra por jornada en la bitácora, con la decisión, los desacuerdos y la herramienta utilizada, conforme al enfoque sin ceremonias de V.1. De esa revisión surgen ajustes en la verificación de las pruebas y una propuesta de mejora visual.

Las fallas de Windows por nombres cortos 8.3 originan una corrección de las guardas de rutas. En las tandas de cierre, las pruebas se repiten en una ruta corta con temporales 8.3, condición que vuelve a revelar defectos y queda incorporada a la verificación. El registro de las fallas iniciales consta en A.III.9.

La reflexión del 13/11 identifica el límite de definir cambios visuales sin una maqueta aprobada previamente. Se registra como trabajo futuro el rediseño desde una maqueta visual aprobada. Las actas de revisión y retrospectiva de las iteraciones 1 a 3 se reconstruyen el 16/11/2026 desde la bitácora, el estado del proyecto, el historial y el registro del CI. Se rotulan como reconstrucción y constan en el Portafolio Digital, punto (b).
