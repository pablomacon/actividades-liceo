# Laboratorio de bidones: subfase 1B

## Ejecución local
Desde la raíz del repositorio:

```powershell
python -m http.server 8765 --bind 127.0.0.1 --directory frontend
```

Abrir `http://127.0.0.1:8765/2026/cc7/ape/bidones/index.html`. Para detener el servidor, usar Ctrl+C en su consola. La ficha está disponible desde el laboratorio o en `ficha.html`.

## Alcance y decisiones

Es una demostracion local sin identificacion de estudiantes ni conexion al backend. No cargar datos personales reales. Cada carga crea una sesion vacia en memoria. Las pruebas, respuestas y versiones se conservan solo mientras la pagina permanezca abierta. La exportacion es provisional y no entrega informacion al docente.

La configuracion local de modalidad es independiente y no contiene evidencias. La recarga o cierre descartan el trabajo de la sesion. Hay limites de 200 instrucciones, 100 pruebas y 4000 caracteres por respuesta.

El contrato de exportacion es version 3. La integracion real aun debe validar los datos, recalcular el resultado, verificar inscripciones y habilitaciones, e implementar idempotencia y control atomico de entregas.

## Incidencia pendiente para 1C
El SQL inicial versionado no contiene varias columnas que ya consumen los endpoints, mientras que la migración de Bucles presupone columnas existentes. No se verificó el esquema de la base desplegada ni se aplicaron migraciones. Antes de diseñar la integración se debe inspeccionar de forma controlada el esquema efectivo y sus restricciones, sin modificar producción. La selección de un nombre tampoco autentica la autoría; se prevé supervisión presencial y deberán considerarse credenciales o códigos en una fase posterior.

## Pruebas
`node --test tests/bidones.test.cjs tests/laboratorio.test.cjs tests/sesion-laboratorio.test.cjs`. Las pruebas de navegador, el recorrido completo con teclado, recarga/exportación reales, la presentación a 1366×768 y la impresión requieren verificación manual en un navegador. La disponibilidad del servidor se puede comprobar solicitando la URL anterior.


## Auditoría de solo lectura y revisión 1C/1D

El 5 de diciembre de 2026 se consultó el catálogo de Neon del proyecto denominado `actividades-liceo`, rama `production`, base `neondb`, sin leer registros de estudiantes ni credenciales y sin modificar datos. Las tablas `estudiantes`, `grupos`, `inscripciones`, `juegos`, `juegos_grupos` e `intentos_juego` existen. `intentos_juego.evidencia_json` es JSONB NOT NULL con valor inicial `{}`; existen claves foráneas hacia estudiante, grupo, inscripción y juego. Las inscripciones tienen unicidad por estudiante y grupo, y las habilitaciones por juego y grupo. No se observó una restricción de unicidad para intentos por estudiante y juego ni un identificador idempotente de entrega. La actividad `ape-bidones-01` no estaba registrada; `bucles-edublocks-01` sí. El nombre del proyecto coincide con el repositorio, pero no se ha comprobado qué base utiliza efectivamente el despliegue de Vercel. El SQL inicial versionado no refleja todas las columnas existentes.

Se agregó la tarjeta APE al hub, pero está deliberadamente cerrada mientras no exista la integración de identificación, entrega y consulta docente: no habilitarla solo modificando la base. No se creó ni aplicó migración. La implementación real requiere un mecanismo de idempotencia y un control atómico del límite de entregas, validación y recálculo en servidor, pruebas de concurrencia y comprobación en una base de pruebas aislada antes de considerar su despliegue.

La exportación local sigue siendo provisional y usa esquema 3. Las dos preguntas finales nuevas se guardan en `preguntas_finales.que_hiciste` y `preguntas_finales.que_aprendiste`; las preguntas de la revisión anterior se conservan en `preguntas_revisadas.consiguio` y `preguntas_revisadas.revision`. Las respuestas de la primera versión permanecen en `respuestas_originales` y `primeras_respuestas_originales`. No se copian automáticamente textos entre preguntas de significado distinto. Las claves antiguas del borrador se invalidan al cargar el laboratorio.

## Aislamiento de sesiones APE

Desde esta revisión, cada carga de Bidones crea una sesión vacía en memoria. Navegar entre pantallas conserva el trabajo mientras la página siga abierta. La aplicación no almacena respuestas, algoritmos ni pruebas en localStorage, sessionStorage o IndexedDB. Al iniciar, elimina exclusivamente las claves antiguas `laboratorio:v1:ape-bidones-01:grupo:*` de localStorage y sessionStorage; si no puede hacerlo, informa al usuario. La configuración de modalidad de desarrollo se conserva por separado y no contiene evidencias. La exportación provisional no es una entrega al docente. Si hay trabajo sin entregar, se solicita al navegador advertir antes de abandonar o recargar; el navegador decide cómo mostrar la advertencia. Una recarga confirmada inicia un trabajo vacío. No existe recuperación del trabajo después de cerrar o recargar.

Este mismo aislamiento es obligatorio para los futuros laboratorios APE de robot, ascensor, tanque y transferencia. Cuando se implemente la identificación real, cambiar de estudiante debe crear una sesión vacía asociada a actividad, grupo, estudiante e inscripción, sin recuperar entregas previas en el editor. La entrega deberá conservarse y reintentarse en memoria con identificador idempotente hasta recibir confirmación del servidor. La presente subfase no implementa todavía identificación, entrega, recuperación tras fallo de envío ni consulta docente; no se han modificado datos históricos en la base.

Las indicaciones anteriores de esta página relativas a recuperación de borradores o guardado automático de trabajo del estudiante quedan sustituidas por esta sección.

