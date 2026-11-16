## VI.6 · Riesgos

El registro cualitativo se consolida al cierre desde los riesgos de los capítulos I y II y los de la ejecución, sin calificación de probabilidad e impacto porque carece de mantenimiento como registro vivo durante el proyecto. La Tabla 39 reúne sus disparadores, las respuestas aplicadas y el estado al cierre.

| Riesgo | Disparador | Respuesta aplicada | Estado al cierre |
|---|---|---|---|
| Obsolescencia por la cadencia de versiones de OpenCode | Cambios de configuración o permisos en versiones posteriores (I.1.4) | Versión fija 1.18.25 y advertencia ante otra versión mediante RF-05 | Compatibilidad acotada a la versión fijada; mantenimiento futuro sujeto a readaptación |
| Divergencia entre RIGE y OpenCode | Diferencia de valor o decisión frente a la ejecución nativa (I.3.5) | Copia atribuida del evaluador, regeneración de referencias y comparación en el CI | La verificación del 13/11 sobre `v1.0.0` registra 37/37 referencias coincidentes en ambas plataformas; persisten las salvedades de VI.5 |
| Reducción del diferencial por corrección nativa o por una instrucción al agente | Cambio nativo o verificación del efecto como alternativa de resolución (I.1.5) | Inclusión del contraste con instrucción de probar en el protocolo | Evaluación del diferencial remitida a Conclusiones |
| Agotamiento de cuota durante la medición | Detención de las herramientas de ejecución | Orden de prioridad de las tandas y recorte desde las prioridades inferiores | Dos prioridades ejecutadas; réplica sin realizar, según el registro de la medición final (Anexo I, A.I.8) |
| Disponibilidad de la referente | Llegada del cierre con cambios pendientes de confirmación | Preparación de una constancia conjunta antes de la defensa | Constancia pendiente (apartado II.6.2) |
| Falla del manual en otro equipo | Instalación o ejecución fuera del entorno de desarrollo | Prueba de humo del manual sobre copia limpia, registrada el 09/11/2026. Ensayo del manual del 16/11/2026 en Ubuntu 26.04 y Windows 11, con correcciones integradas en `v1.0.0+docs.1` | Prueba por un tercero pendiente |
| Reproducibilidad de la medición de RNF-07 | Necesidad de reconstruir el contenedor de medición | Registro de la imagen utilizada y de la base fijada | Imagen identificada con resumen abreviado y sin receta versionada para reconstruirla (apartado IX.3) |

*Tabla 39. Registro de riesgos consolidado al cierre. Fuente: elaboración propia sobre los riesgos identificados en el relevamiento y los registros de ejecución de septiembre a noviembre de 2026.*
