## VI.6 · Riesgos

El registro cualitativo se consolida al cierre desde los riesgos de los Capítulos I y II y los de la ejecución, sin calificación de probabilidad e impacto porque carece de mantenimiento como registro vivo durante el proyecto. La Tabla 37 reúne sus disparadores, las respuestas aplicadas y el estado al cierre.

| **Riesgo** | **Disparador** | **Respuesta aplicada** | **Estado al cierre** |
|---|---|---|---|
| Obsolescencia por la cadencia de versiones de OpenCode | Cambios de configuración o permisos en versiones posteriores (I.1.4) | Versión fija 1.18.25 y advertencia con rechazo de resultados ante otra versión mediante RF-05 | Compatibilidad acotada a la versión fijada; mantenimiento futuro sujeto a readaptación |
| Divergencia entre RIGE y OpenCode | Diferencia de valor o decisión frente a la ejecución nativa (I.3.5) | Copia atribuida del evaluador, regeneración de referencias y comparación en la CI | La verificación del 13/11 sobre `v1.0.0` y la corrida n.º 43955620014 del 16/11 sobre `v1.0.0+docs.1` registran 37/37 referencias coincidentes en ambas plataformas; persisten las salvedades de VI.5 |
| Reducción del diferencial por corrección nativa o por una instrucción al agente | Cambio nativo o verificación del efecto como alternativa de resolución (I.1.5) | Inclusión del contraste con instrucción de probar en el protocolo | Evaluación del diferencial remitida a VI.5 y Conclusiones |
| Agotamiento de cuota durante la medición | Detención de las herramientas de ejecución | Orden de prioridad de las tandas y recorte desde las prioridades inferiores | Dos prioridades ejecutadas; réplica sin realizar, según el registro de la medición final (Anexo I, A.I.8) |
| Disponibilidad de la referente | Llegada del cierre con cambios pendientes de confirmación | Riesgo materializado y mitigado por correo del 17/11/2026 | Confirmaciones obtenidas; constancia firmada posterior a la entrega (Anexo II, A.II.1) |
| Falla del manual en otro equipo | Instalación o ejecución fuera del entorno de desarrollo | Prueba de humo y ensayo propios del manual, con correcciones integradas en `v1.0.0+docs.1` (VI.2) | Prueba de un tercero del 17/11/2026 en Windows 11, sin fallas y con una observación menor de ubicación en la interfaz web (VI.2) |
| Reproducibilidad de la medición de RNF-07 | Necesidad de reconstruir el contenedor de medición | Registro de la imagen utilizada y de la base fijada | Imagen identificada con resumen abreviado y sin receta versionada para reconstruirla (apartado IX.3) |

*Tabla 37. Registro de riesgos consolidado al cierre. Fuente: elaboración propia sobre los riesgos identificados en el relevamiento y los registros de ejecución de septiembre a noviembre de 2026.*
