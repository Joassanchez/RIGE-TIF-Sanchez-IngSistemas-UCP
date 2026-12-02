## I.5 · Descripción breve del Sistema de Información

RIGE es una plataforma local que muestra cómo está configurado realmente OpenCode 1.18.25, una herramienta de programación con agentes de inteligencia artificial. Se dirige al desarrollador que configura su entorno de trabajo y a los agentes en los que delega esa tarea. La configuración se reparte entre varios archivos, variables de entorno y reglas propias de la herramienta (apartado I.1.1). Hoy el resultado de combinarlas se deduce a mano o se delega en un agente (apartado I.3).

RIGE corre en el equipo del desarrollador y lee la configuración sin modificarla. Para cada valor indica cuál rige y su origen (archivo y línea, variable o carácter implícito). Ante una acción concreta, informa si el agente puede realizarla, debe pedir confirmación o la tiene prohibida, y qué regla lo decide. Señala además los defectos de configuración, como una regla de permiso sin efecto, y explica su causa.

Las respuestas se obtienen desde la terminal o desde una interfaz web local (apartado I.6.2). La propuesta busca que, después de modificar la configuración, el agente consulte RIGE y compruebe el resultado y sus hallazgos antes de dar el cambio por hecho; la acreditación de ese cambio conductual y su ventaja frente a probar permanecen abiertas según lo evaluado en VI.5 y XI.2.
