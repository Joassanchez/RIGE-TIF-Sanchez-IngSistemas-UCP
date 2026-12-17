## I.5 · Descripción breve del Sistema de Información

RIGE es una plataforma local que muestra cómo está configurado realmente OpenCode 1.18.25, una herramienta de programación con agentes de inteligencia artificial. Se dirige al desarrollador que configura su entorno de trabajo y a los agentes en los que delega esa tarea. Hoy el resultado de combinar archivos, variables de entorno y reglas propias de la herramienta se deduce a mano o se delega en un agente.

RIGE corre en el equipo del desarrollador y lee la configuración sin modificarla. Para cada valor indica cuál rige y su origen (archivo y línea, variable o valor implícito). Ante una acción concreta, informa si el agente puede realizarla, debe pedir confirmación o la tiene prohibida, y qué regla lo decide. Señala además los defectos de configuración, como una regla sin efecto, y explica su causa.

Las respuestas se obtienen desde la terminal o desde una interfaz web local (apartado I.6.2). La propuesta es que el agente consulte RIGE después de modificar la configuración y compruebe el resultado y sus hallazgos antes de dar el cambio por hecho.
