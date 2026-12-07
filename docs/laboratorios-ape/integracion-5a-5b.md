# Fases 5A y 5B — Consolidación y diseño de integración APE

**Fecha:** 6 de diciembre de 2026. **Rama:** `feature/laboratorios-ape-2026`.  
**Alcance:** auditoría de solo lectura y diseño. No se implementan endpoints ni se aplican migraciones en esta fase.

## 1. Estado y alcance de la evidencia

Los cuatro laboratorios están en el repositorio como vistas previas locales. No disponen todavía de identificación real, entrega oficial ni consulta docente integrada. El hub ofrece accesos locales de revisión; no constituyen habilitaciones para producción. Las exportaciones JSON son provisionales. Cada recarga inicia una sesión vacía; navegar dentro de la página conserva el trabajo en memoria. La declaración de explicación oral la hace el estudiante y no equivale a confirmación docente.

La auditoría previa identificó en Neon un proyecto llamado `actividades-liceo`, base `neondb`, rama `production`. En esta fase se consultaron sus metadatos de esquema, índices y un registro de catálogo no personal; no se consultaron nombres ni evidencias de estudiantes. La API publicada y la base auditada devolvieron para «Bucles en EduBlocks» el mismo ID 9, slug, título, descripción, categoría, año, estado y límite de intentos. **Esto es evidencia consistente, no prueba de identidad:** una copia podría devolver los mismos datos. El proyecto local de Vercel está enlazado por metadatos al nombre `backend-actividades-liceo`, pero no se verificó la conexión de su despliegue: la CLI no encontró credenciales y ofreció iniciar sesión; no se hizo. No se leyeron ni mostraron secretos de archivos de entorno. Por tanto, en este informe «base auditada» no significa «base de producción del despliegue confirmada».

## 2. Contratos actuales de exportación

| Laboratorio | Identificador y versión | Evidencia actual | Observaciones |
| --- | --- | --- | --- |
| Bidones | `ape-bidones-01`, `schema_version: 3`, `actividad_version: 1` | Comprensión, análisis, primeras respuestas, reflexión, declaración oral, modalidad y modo; algoritmo actual y entregado provisional, historial con instantáneas, estados y resultado. | `algoritmo_entregado` no confirma una entrega; el resultado resumido se refiere a la última ejecución completada, que puede no corresponder al algoritmo actual. Puede exportarse una ejecución en curso parcial. |
| Robot | `ape-robot-01`, `version: 3` | Respuestas y oral; etapas con espacio Blockly, primera versión ejecutada, ejecuciones, escenarios, trazas, errores, uso de estructuras y resultado. | En etapas 3 y 4 el logro general requiere una misma estructura en los tres escenarios obligatorios. Una ejecución detenida conserva los estados observados y también un resultado precalculado completo: no interpretarlo como ejecución completada. |
| Ascensor | `ape-ascensor-01`, `version: 1` | Respuestas y oral; por etapa: espacio Blockly, primera versión ejecutada, casos, valores iniciales, trazas, eventos, salidas, errores y resultados. | Se comprueba existencia de salida textual, no su significado. Los casos propios son adicionales. Una ejecución detenida puede contener un resultado completo precalculado. |
| Tanque | `ape-tanque-01`, `version: 2` | Respuestas y oral; espacio Blockly, primera versión ejecutada, versiones, casos, estados, eventos, operaciones, salidas, errores y resultados separados. | Los casos obligatorios actuales son A–D. Los archivos anteriores versión 1 pueden contener E y F; conservar su versión y semántica original. La ejecución en curso puede exportar estados observados. |

Los tres laboratorios con bloques almacenan un espacio Blockly y un árbol de instrucciones estructurado. Bidones usa identificadores de instrucciones en una lista. Las marcas de fecha e identificadores de ejecución del navegador son declaraciones del cliente. Las respuestas vacías y programas incompletos son evidencias posibles; un workspace incompleto o con bloques desconectados no siempre puede convertirse en un árbol ejecutable. La arquitectura debe conservar el workspace original aun cuando no exista AST ejecutable. No asumir que un resumen o la última ejecución refleja el programa actualmente editado.

## 3. Propuesta de contrato común, versión 1

Este contrato es **de diseño**, no un endpoint implementado. Es una envoltura que conserva el documento específico original con su versión. Los campos calculados por el servidor y la valoración docente no se aceptan como afirmaciones del estudiante.

```json
{
  "contrato_version": 1,
  "entrega_id": "UUID generado para esta entrega",
  "actividad": {"slug": "ape-...", "version_contenido": 1},
  "contexto": {"grupo_id": 1, "estudiante_id": 2, "inscripcion_id": 3},
  "declarado": {
    "formato_origen": "identificador y versión del formato local",
    "modalidad": "estandar",
    "modo": "aprendizaje",
    "explicacion_oral_declarada": false,
    "respuestas": {},
    "contenido_original": {}
  },
  "verificado_servidor": {
    "version_validador": "identificador inmutable",
    "estado": "pendiente | verificado | parcial | no_ejecutable",
    "resultados": []
  },
  "recepcion": {"fecha_servidor": "fecha asignada por servidor"}
}
```

`contenido_original` incluye, sin descartar, espacios Blockly, árbol si existe, versiones y ejecuciones con sus trazas y metadatos. `resultados` identifica versión, caso, estados recalculados, acciones inválidas, finalización y cumplimiento funcional; cuando una ejecución no pueda reconstruirse, se registra el motivo y no se presenta una conjetura como hecho. Se conserva el original aunque los resultados declarados difieran de los recalculados; la política de rechazo o aceptación de discrepancias debe definirse por tipo de error antes de implementar. El cliente no envía `verificado_servidor` ni `recepcion` como autoridad. El servidor deriva identidad autorizada de la sesión y contrasta los IDs; nunca confía en ellos sin comprobación.

La valoración docente se almacena por separado: autor, fecha y versión, comprensión y análisis, construcción algorítmica, comprobación y revisión, ayuda recibida, confirmación oral, observaciones y próximos pasos. La eventual acreditación es una decisión humana independiente. Versionar la envoltura, el formato de origen, el contenido de la actividad y el validador; definir adaptadores explícitos por par de versiones. No traducir una respuesta antigua a otra pregunta ni sobrescribir evidencia. Antes de fijar el esquema definitivo deben acordarse tamaños máximos por texto, workspace, AST, número de pruebas y payload, además de mensajes de límite y estrategia de preservación sin pérdida silenciosa.

## 4. Esquema auditado y diferencias

Se consultó `information_schema` y `pg_constraint` en la base auditada:

| Tabla | Columnas y relaciones relevantes |
| --- | --- |
| `estudiantes` | `id bigint` PK, código único, nombre, activo. |
| `grupos` | `id bigint` PK, nombre, año, nivel, activo; único por nombre y año. |
| `inscripciones` | `id bigint` PK, estudiante y grupo con FK, número de lista y activo; únicos estudiante/grupo y grupo/número. |
| `juegos` | `id bigint` PK, `slug` único, título, categoría, activo, año, nivel, tipo de resultado, visibilidad, máximo de intentos y mensaje de cierre. |
| `juegos_grupos` | `id bigint` PK, FK de juego y grupo, habilitado y fecha; único por juego/grupo. |
| `intentos_juego` | `id bigint` PK; FK separadas a juego, estudiante, grupo e inscripción —esta última nullable—; número de intento, fecha, tres métricas numéricas no negativas, completado y `evidencia_json jsonb NOT NULL DEFAULT '{}'`. |
| `docentes` | PK, email único, rol, activo y campos de autenticación; no se consultaron sus valores. |

Los índices consultados incluyen los de claves primarias y unicidades anteriores. Para `intentos_juego` solo se observó el índice de la clave primaria: no hay unicidad de idempotencia ni de número de intento por estudiante/juego, ni índice específico de consulta por esos campos. Las FK individuales de inscripción, estudiante y grupo **no garantizan entre sí** que pertenezcan a la misma inscripción; el servidor debe comprobarlo y conviene estudiar una restricción compuesta compatible.

El SQL inicial versionado crea el núcleo de tablas, pero no describe las columnas de configuración de `juegos`, `juegos_grupos` ni `evidencia_json` como aparecen en la base auditada. La migración `20261010_bucles_edublocks_01.sql` agrega `evidencia_json` y da de alta Bucles, pero presupone columnas anteriores que no están reconstruidas en una cadena completa de migraciones. En el catálogo auditado aparece Bucles; no aparecen slugs `ape-*`. No se ha verificado si esto coincide con la base conectada a Vercel.

## 5. Flujo actual y brechas

`GET /api/estudiantes?grupo_id=…` lista estudiantes e inscripción activa de un grupo, sin autenticación individual; escoger un nombre es **identificación, no autenticación**. `GET /api/juego` informa estado global; `GET /api/estado-intento` consulta estado del juego, grupo y cantidad de intentos, pero no acredita por sí mismo que el estudiante pertenezca al grupo. El hub consulta globalmente y la habilitación por grupo se decide después de seleccionar al estudiante; la vista local APE no es la habilitación real.

`POST /api/intentos` comprueba juego activo, habilitación de grupo y un conteo de intentos, pero su propio código indica que falta validar correspondencia de inscripción y hacer atómico el conteo con la inserción. Las consultas y la inserción están separadas: dos solicitudes concurrentes pueden observar el mismo conteo. No hay clave de reintento; si la respuesta se pierde, repetir puede duplicar o consumir otro intento. Tampoco valida evidencia APE: solo `bucles-edublocks-01` recibe y valida su `evidencia_json`; las demás ramas insertan las métricas heredadas. No usar ese endpoint tal como está para aceptar JSON APE arbitrario.

El panel docente comprueba token y roles `admin`/`practicante`, filtra y presenta métricas traducidas por slug; Bucles tiene tratamiento específico de evidencia. El endpoint de habilitaciones usa el año, actividades visibles y grupos activos; un GET también asegura combinaciones faltantes en `juegos_grupos`, por lo que no es estrictamente de solo lectura. La API usa actualmente métricas heredadas de juegos y resúmenes temporales: no deben presentarse como notas ni rellenarse con significados ambiguos para APE.

## 6. Arquitectura propuesta

1. Mantener el catálogo y la selección de grupo/inscripción existentes, con una **sesión individual autorizada** y verificación de juego activo, grupo activo, inscripción activa y habilitación antes de permitir trabajo y al entregar. Mantener roles docentes existentes.
2. Implementar un servicio común de entregas APE, no cuatro sistemas independientes. El servidor elige el validador por slug y versión, aplica límites de tamaño/profundidad/cantidad y comprueba tipos y formas permitidas sin `eval` ni ejecución de código suministrado.
3. Conservar la evidencia original y generar una sección separada verificada por servidor. Para algoritmos incompletos o workspace con bloques desconectados, conservar el workspace y respuestas, marcar `no_ejecutable` o `parcial` y aceptar la entrega si el formato y la seguridad son válidos. Permitir resultados incorrectos; no confundirlos con solicitudes malformadas o no autorizadas.
4. Reutilizar motores puros solo después de separar empaquetado y dependencias de navegador, fijar versiones y demostrar paridad con fixtures. No confiar en trazas, fechas, contadores, `cumple` o salidas del cliente. Una ejecución detenida debe recalcularse **solo hasta el número de pasos observado** y conservarse como detenida; una ejecución en curso no es completada. El workspace no es código ejecutable de confianza.
5. En una futura fase, implementar adaptadores y migración graduales, con pruebas sobre una base aislada y comparación contra actividades existentes. No publicar la tarjeta APE hasta que identificación, permisos, envío y consulta estén probados de extremo a extremo.

### Validadores específicos

- **Bidones:** seis instrucciones, límite de longitud y trazas; reiniciar A=0/B=0, recalcular cada paso, detectar acciones sin efecto y verificar A=5 solo al final. Conservar respuestas y versión actual aunque no se haya ejecutado.
- **Robot:** validar AST permitido por etapa y condiciones, profundidad, número de bloques y límite de ejecución; reconstruir escenarios autorizados, detectar acciones inválidas, estados y uso efectivo y pertinente de repetición. Verificar los escenarios obligatorios con la misma versión, sin contar ejecuciones detenidas como éxito.
- **Ascensor:** validar AST tipado, restricciones de etapa y `destino` de solo lectura; reconstruir casos, evaluar expresiones, movimientos de un piso, límites del edificio, terminación y existencia de salida textual cuando corresponda. No evaluar el significado del mensaje.
- **Tanque:** validar AST y versiones de contenido; para la versión vigente usar solo A=65, B=90, C=99 y D=100; recalcular incrementos permitidos, desborde, disminuciones y salida numérica tras cada operación. Preservar archivos históricos versión 1 con sus casos originales sin tratarlos como requisitos actuales.

Casos personalizados de modalidad Desafío deben distinguirse de los obligatorios, validarse y limitarse. Debe probarse que los motores compartidos devuelven las mismas trazas en servidor y navegador, incluido el bloqueo por límite, entradas inválidas y bloques sin efecto.

## 7. Identidad, aislamiento y recuperación

Para una evaluación presencial supervisada se propone que el docente habilite individualmente una sesión corta asociada a actividad, grupo e inscripción, mediante código individual de un solo uso entregado presencialmente o validación directa en el dispositivo. El código debe ser impredecible, expirar, limitar intentos y no permitir enumerar nombres ni leer trabajos; la sesión debe tener capacidad mínima para entregar su propio trabajo, con expiración y revocación. La elección definitiva, la forma de entrega del código y la protección de una posible suplantación requieren diseño y revisión docente. No presentar esto como autenticación infalible; el control presencial sigue siendo relevante.

No cargar respuestas ni algoritmos de entregas anteriores en el editor ni exponer evidencia de terceros. Una nueva carga y un cambio de estudiante crean una sesión vacía. El historial entregado solo se consulta desde rutas docentes autorizadas. En caso de fallo de red, el trabajo y el identificador de envío permanecen en memoria mientras la página siga abierta; la interfaz debe advertir que no hay confirmación y permitir reintentar el mismo contenido. Un cierre o recarga pierde ese estado conforme a la decisión vigente: no proponer recuperación automática en almacenamiento compartido. Si se desea recuperación tras cerrar, hace falta una decisión específica sobre soporte seguro, plazo, cifrado, custodia y autorización; no resolverla automáticamente.

## 8. Idempotencia, límites y concurrencia

**Propuesta a validar con PostgreSQL en pruebas:**

1. El cliente genera un UUID criptográfico por entrega y conserva en memoria una instantánea inmutable junto con un hash canónico del contenido; el servidor calcula su propio hash. No generar otro UUID para el reintento de la misma instantánea. Cambios posteriores constituyen otra entrega.
2. Una restricción única del identificador de entrega, asociada al contexto autorizado y al hash, impide duplicados. Un reintento idéntico devuelve el mismo comprobante incluso si ya se alcanzó el límite o se cerró la actividad después de aceptar. El mismo UUID con contenido o identidad diferentes devuelve conflicto sin crear otro registro. No revelar comprobantes de otro estudiante.
3. En **una transacción**, validar autorización e inscripción, bloquear de forma estable el estado de juego y la habilitación pertinente, y serializar por juego/estudiante mediante una fila de control con clave única bloqueada con `SELECT … FOR UPDATE` (incluida la primera entrega con creación segura). Comprobar el contador, asignar número y registrar entrega e idempotencia antes de confirmar. La habilitación/cierre debe usar un orden de bloqueos compatible; si hay serialización o interbloqueo, reintentar de forma acotada. Definir explícitamente la precedencia de una entrega concurrente al cierre y probarla.
4. Las ejecuciones en navegador no crean intentos oficiales. Un límite oficial se aplica a entregas aceptadas; preservar la semántica existente para actividades no APE. La transacción y el índice deben cubrir solicitudes simultáneas y duplicadas, incluso entre instancias serverless. Evitar depender de memoria del proceso.

La implementación exacta depende de la conexión y driver: el uso actual del driver HTTP de Neon requiere evaluar una función SQL transaccional, una transacción compatible o conexión apropiada. No asumir que varias peticiones independientes comparten transacción. Probar comportamiento real de aislamiento y bloqueos en la base de pruebas.

## 9. Migraciones y endpoints propuestos

**No ejecutados ni redactados como migración definitiva.** Tras confirmar el esquema efectivo y probar en una rama de base aislada, se prevé: registrar los cuatro slugs desactivados; claves o tabla para idempotencia y contador/bloqueo; almacenamiento versionado de evidencia original y resultado verificado; índices para consulta por grupo/actividad/estudiante/fecha; y, en fase posterior, valoración docente separada. Decidir entre ampliar `intentos_juego` y una tabla relacionada o dedicada tras probar compatibilidad, unicidades históricas, retención y tamaños. No imponer valores ficticios de métricas ni añadir restricciones que rompan datos históricos. Mantener migraciones aditivas, reversibles cuando sea viable y con precondiciones explícitas.

Propuesta de rutas futuras, sujetas a diseño de seguridad: emisión/revocación docente de sesión individual; consulta autorizada de disponibilidad; `POST /api/ape/entregas` con UUID y contenido; consulta de comprobante limitado a la sesión; y consulta docente resumida/detallada con roles existentes. Adaptar `docente-resultados` o agregar una ruta docente APE según la revisión de compatibilidad; no exponer `evidencia_json` en rutas públicas. Revisar `estado-intento`, habilitaciones y el hub para que el estado por grupo no se confunda con el global. El panel debe permitir lista por grupo y detalle por estudiante: respuestas, lista/bloques, pruebas, estados, resultados y errores en lenguaje legible, sin usar un visor JSON como interfaz principal.

## 10. Plan y pruebas

1. Confirmar la identidad de la base del despliegue por un procedimiento de metadatos autorizado y sin exponer credenciales; reconstruir la línea base de migraciones.
2. Acordar identificación presencial, permisos, retención, límites y política de errores; preparar contrato y validadores de versiones históricas.
3. Crear entorno de prueba aislado y migraciones aditivas; probar cierres, bloqueos, restricciones e integración con datos sintéticos.
4. Implementar servicio común, validadores y recálculo; después, vistas docentes y conexión de los cuatro frontends. Las tarjetas siguen cerradas hasta verificar el circuito completo.
5. Ejecutar pruebas de contrato y compatibilidad: identidades/inscripciones falsas, grupos inactivos, habilitación cambiante, entregas vacías e incorrectas, AST inválido, límites, manipulación de trazas, paridad de motores y versiones históricas.
6. Probar reintentos con respuesta perdida, doble clic, mismo UUID con otro cuerpo o identidad, solicitudes simultáneas cercanas al límite y cierre concurrente; comprobar una sola entrega y resultados coherentes bajo concurrencia real.
7. Probar aislamiento entre estudiantes, recarga vacía, pérdida de red, memoria aún abierta, rechazo de acceso no autorizado, rutas docentes y ausencia de regresiones. La recuperación después de recargar no está autorizada actualmente.
8. Verificar visualmente los cuatro laboratorios, modalidades, impresión y teclado en 1366 × 768, 1280 × 720 y 1920 × 1080 al 100 %, con viewport real; no declarar comprobaciones no realizadas.

Se ejecutaron las **49 pruebas automatizadas existentes**, con 49 aprobadas. Cubren motores y componentes locales, no concurrencia PostgreSQL ni el flujo de autenticación/entrega docente, que aún no existe. No se hicieron pruebas visuales en esta fase.

## 11. Riesgos y decisiones pendientes

- Confirmar la identidad exacta de la base utilizada por el despliegue antes de diseñar una migración ejecutable. Las coincidencias de datos de catálogo no prueban esa identidad.
- Acordar el mecanismo presencial de identidad, expiración de sesión y permisos; la selección actual no autentica.
- Precisar cierre concurrente, límites de tamaño y criterios de entrega incompleta, conservación de trazas, política de discrepancias y retención de evidencias.
- Decidir el esquema aditivo, métricas heredadas, migración de datos y arquitectura de validadores sin afectar juegos previos. La columna JSONB existente no convierte el endpoint actual en un receptor seguro.
- Hacer pruebas visuales reales y de accesibilidad. La revisión en papel y las fichas impresas también requieren comprobación.

No se modificaron datos ni esquema de producción, no se implementaron endpoints y no se realizó commit, push, merge ni despliegue.
