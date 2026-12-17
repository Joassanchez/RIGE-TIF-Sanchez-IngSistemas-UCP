# Salida de RIGE · esquema 2

Contratos JSON Schema draft 2020-12: `valores.json`, `permiso.json`, `reglas.json`,
`agentes.json`, `entradas.json`, `hallazgos.json`, `comparacion.json`,
`proyectos-recientes.json`, `historial-proyecto.json`, `estado.json`, `error.json`,
`advertencia.json`, `tiempos.json`, `estado-esquema.json` (respuesta de `rige esquema`),
`version.json` (respuesta de `rige --version`) y `servidor.json` (mensaje inicial de
`rige servir`). Cada objeto raíz exige `esquema: 2`.
Los objetos de estructura fija rechazan campos extra; los diccionarios de
reglas y valores JSON admiten nombres libres con contenido tipado.

Estos esquemas son la fuente de verdad de los tipos públicos. El comando
`bun herramientas/tipos-salida.ts` genera `paquetes/contratos/salidas.ts` y
`paquetes/contratos/http.ts` (desde `esquemas/http/*.json`) y
`paquetes/contratos/esquemas-salida.ts` (los esquemas con un `$id` propio, que
OpenAPI publica en `components`); una prueba exige
que los archivos versionados coincidan con la generación. No se editan a mano.

`pruebas/utilidades/validar-esquema.ts` valida el subconjunto utilizado sin
dependencias y lanza ante keywords desconocidas. `$ref` solo admite punteros
locales al mismo documento. `explicacion` en permisos es `null` sin
`--explicar` y una lista de textos al solicitarla. El listado de agentes
declara sus eliminaciones y si es incompleto por vías no observadas.

`advertencia.json` describe cada línea del canal de error con código de salida
0 cuando la versión instalada no es determinable (ADR-102). Contiene
`advertencia: { codigo, mensaje }`. Los códigos y sus textos también figuran
en `declaraciones` y `reglas` de la respuesta de valores, permiso o agentes;
esos contratos conservan su estructura y versión.

En `declaraciones`, el código de motivo sigue inmediatamente a
`version-no-determinada` y es su causa: `ejecutable-no-encontrado`,
`paquete-no-encontrado` o `paquete-ilegible`. Las dos líneas de advertencia
de la CLI conservan ese orden: primero la versión no determinada y despues
su causa. Los códigos no cambian.
