## XII.1 · Mi aporte

El proyecto es individual: la idea, el problema, el diseño de la medición, los cambios de rumbo y el producto son míos. Delegué parte de la ejecución; qué construir y qué aceptar lo decidí yo.

La idea salió de mi propia experiencia con agentes de programación en proyectos personales (XII.2.3). Después busqué a alguien con un problema parecido en un equipo real y llegué a la referente técnica de Electricidad de Misiones S. A. (EMSA).

Desarrollé RIGE con agentes de programación. Yo partía el trabajo en tareas, definía qué debía cumplir cada una y cómo se probaba, corría las pruebas, revisaba los cambios con ayuda de otra herramienta y decidía qué se integraba y qué volvía a hacerse. La escritura del código la delegué en los agentes. 

El 13/11/2026 decidí que otro modelo criticara el código sin pasarle mis decisiones previas, para que no las diera por buenas. Al comparar sus hallazgos con el binario de OpenCode 1.18.25 aparecieron cinco diferencias que las pruebas no habían detectado (VI.3). En una, RIGE informaba como permitida una acción que OpenCode deniega: el código escrito por un agente invertía la respuesta. Al revés, el mismo modelo propuso un cambio que me pareció dudoso; lo comprobé con el binario, el comportamiento vigente ya era el correcto y lo descarté. En los dos casos, la última palabra la tuvo la herramienta real, no el agente.

Trabajar así me obligó a fijar qué tenía que hacer cada tarea y cómo comprobarlo antes de aceptarla. En el coloquio respondo por cada decisión y por cómo se comprueba cada parte del código.

Otros también aportaron. La referente me mostró cómo trabaja un equipo real con estas herramientas, validó los requisitos iniciales y después delegó en mí la decisión de los cambios. Con Santiago Agustín Nuñez compartí el informe de encuadre común del grupo, y él ejecutó la prueba del manual en Windows 11 el 17/11/2026. El docente me marcó errores que yo no veía, entre ellos el que da origen a la primera lección (XII.2.1).

Antes de este proyecto usaba un asistente para resolver dudas puntuales. Hoy sé partir un desarrollo en tareas, describir cada una para que un agente la ejecute y comprobar lo que entrega antes de aceptarlo. También sé entender una herramienta leyendo su código fuente y convertir un problema en algo medible, con el significado de cada resultado fijado de antemano. Termino el proyecto con más seguridad para empezar uno nuevo: un cambio de rumbo, si se decide con datos y se declara, no es un fracaso.
