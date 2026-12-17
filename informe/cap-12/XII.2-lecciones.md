## XII.2 · Lecciones

Si empezara de nuevo, cambiaría primero el orden: hablar con quienes tienen el problema, medirlo contra la alternativa más simple y recién después construir. Mis dos errores más caros vinieron de construir antes de saber qué problema tenía el equipo y qué resolvía el agente sin ayuda (XII.2.2 y XII.2.3). Las otras tres lecciones son de método: fijar el criterio antes de mirar los datos, conocer la herramienta antes de fechar versiones y controlar el alcance de cada versión.

### XII.2.1 · Decidir antes de mirar

**Lo que salió mal.** En la medición del 13 y el 14/10/2026 precisé el criterio después de ver los datos, y el informe de la segunda actividad de evaluación (AE2) presentó solo esa lectura, como si fuera la que había fijado antes. Con el criterio original, el resultado era otro: «Reordena» en lugar de «Refuta» (Anexo I, A.I.6). El docente lo observó en la segunda revisión de la AE2, el 16/10/2026: el problema no era el dato, era el método. La causa fue un criterio escrito sin prever los casos dudosos: cuando aparecieron respuestas parciales, lo completé con los datos a la vista.

**Lo que salió bien.** Lo corregí en dos pasos. El 22/10/2026 volví a decidir con el dato a la vista, pero esta vez lo declaré y conservé las dos lecturas (VI.3). El 24/10/2026 dejé escrito que, si un agente sin RIGE al que solo se le pidiera probar el cambio también resolvía los problemas, la mejora quedaba sin atribuir a RIGE. El resto del criterio quedó fijado el 05 y el 06/11/2026, antes de medir. El 14/11/2026 pasó exactamente eso, y apliqué la regla aunque iba en contra de mi producto. Después, con el resultado de costo a la vista, mantuve el umbral que RIGE excedía.

**Lo que haría distinto.** Fijar desde la primera medición qué significa cada resultado, incluidos los casos dudosos, y presentar las dos lecturas cuando una surge después del dato, porque un criterio que se ajusta mirando los datos pierde la capacidad de refutar.

### XII.2.2 · Medir contra lo más simple

Comparé RIGE con la alternativa más simple: decirle al agente que pruebe, sin construir nada. En la medición final, probar también resolvió los cinco problemas, y eso le quitó a RIGE buena parte del valor que yo esperaba.

**Lo que salió mal.** Di por supuesto el valor del producto antes de compararlo con esa alternativa. La incorporé a la medición recién el 24/10/2026, con la primera versión ya publicada: diseñé desde mi idea de solución y no desde lo que el agente ya podía hacer sin ayuda.

**Lo que salió bien.** La comparación mostró qué le queda a RIGE. Para comprobar que una regla bloquea un archivo, el agente la pone a prueba, y con una regla sin efecto termina leyendo o editando el archivo protegido (VI.5.2). RIGE responde sin ejecutar la acción. Una comparación solo contra no hacer nada deja oculta esa diferencia. Frente a probar, no acredité una mejora atribuible a RIGE, y el agente consultó el diagnóstico por su cuenta en uno de cinco problemas.

**Lo que haría distinto.** Medir la alternativa simple antes de construir, porque el valor de una herramienta se mide contra lo que el usuario ya puede hacer sin ella.

### XII.2.3 · Primero el problema, después la herramienta

Partí de mi problema y lo generalicé. En mis proyectos personales empecé a instalar plugins y paquetes de agentes de terceros sin saber cómo funcionaban ni qué traían. Cuando intentaba cambiar la configuración, no sabía si el cambio se aplicaba ni de qué archivo venía lo que regía. Me frustraba seguido. Supuse que a los demás les pasaba lo mismo. Para mí era un problema de principiante: cuando aprendí, desapareció. En el proyecto quedó como requisito por pedido de la referente (I.3.5), pero no como el problema principal.

El 24/09/2026 la referente me contó que su equipo le pedía cada cambio de configuración a un agente propio. Cambié la medición para que la hicieran agentes, pero no me pregunté si el agente ya resolvía esa consulta. La medición mostró después que sí la resolvía. Lo que apareció fue otra cosa: el agente escribía la regla, daba el cambio de permiso por hecho y la regla no tenía efecto. El problema que la medición mostró era comprobar lo que el agente configura. El 14/10/2026 reorienté el proyecto hacia ese problema.

**Lo que salió mal.** Llegó tarde. Tomé mi experiencia como si fuera la de todos, y cuando la referente me mostró que su equipo trabajaba distinto, no lo tomé en cuenta hasta que la medición lo confirmó.

**Lo que salió bien.** Reorienté siguiendo ese indicio, que la línea de base del 20 y el 21/10/2026 confirmó, aunque ya tenía parte del producto construido.

**Lo que haría distinto.** Primero hablar con quienes tienen el problema, después medirlo y recién ahí diseñar la herramienta, porque un problema que tuve mientras aprendía puede faltar en quien ya sabe. Y escuchar lo que contradice mi idea aunque llegue antes de medir.

### XII.2.4 · Conocer la herramienta antes de planificar

**Lo que salió mal.** Puse fechas a las versiones cuando todavía no entendía cómo OpenCode arma su configuración. Entenderlo me llevó mucho más de lo previsto. Al 01/10/2026, fecha prevista para el prototipo `v1`, tenía solo la estructura inicial del código; el recorrido completo llegó el 05/10 y la etiqueta `v1` salió el 15/10/2026, catorce días tarde (VI.1).

**Lo que salió bien.** La documentación de OpenCode a veces dice algo distinto de lo que hace. Aprendí a leer su código fuente y a comprobar cada conclusión ejecutando la herramienta real. Por eso RIGE coincide con OpenCode 1.18.25 en los escenarios verificados, y sus diferencias conocidas constan en III.4.

**Lo que haría distinto.** Dedicar una primera iteración corta, con fecha de cierre propia, solo a conocer la herramienta, y recién después fechar las versiones, porque una fecha puesta sin conocer la herramienta es una apuesta.

### XII.2.5 · Controlar cada versión además de cada tarea

**Lo que salió mal.** Programar con agentes era nuevo para mí, y no registré mis horas mientras trabajaba. El trabajo era describir tareas, revisar y probar, en sesiones que se superponían, y nunca lo anoté. Registré los tokens que consumían los agentes, pero no mis horas: hoy solo puedo reconstruirlas en rangos a partir de los commits (VI.1), y esa reconstrucción subestima la lectura, las entrevistas y la redacción.

Con el alcance pasó algo parecido. Al usar la versión congelada en mis propios proyectos, el 10 y el 11/11/2026, no quedé conforme, y la iteración que solo debía estabilizar terminó agregando funciones. Revisaba y aceptaba cada tarea, y cada una cumplía lo que pedía. Eso controla que la tarea esté bien hecha, no que la versión sea la que hace falta. Me faltó ese control. Retirar la versión congelada rompió mi propia regla de no mover lo publicado; fue la única excepción y la declaré (VI.1).

En diciembre el patrón volvió: consolidé `2.0.0` fuera del plan para resolver límites de la web que había detectado en el uso (IX.1). Esta vez fijé lo que no podía cambiar, la salida que lee el agente, y lo comprobé con 716 de 716 consultas idénticas a las de `v1.0.0` (VI.5).

**Lo que salió bien.** La versión que reemplazó a la congelada, `v1.0.0`, salió el 13/11/2026, y un tercero la instaló siguiendo el manual (VI.2).

**Lo que haría distinto.** Antes de abrir una versión, fijar qué entra y qué queda afuera; al cerrarla, comparar lo hecho con eso y usarla como otra persona antes de darla por terminada, porque cada tarea bien hecha no garantiza una versión útil. Y registrar las horas desde el primer día.
