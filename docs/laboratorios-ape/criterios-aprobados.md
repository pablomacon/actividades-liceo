# Criterios aprobados — Laboratorios APE 2026

Este documento consolida las decisiones docentes para Bidones, Robot y los laboratorios que se especifiquen posteriormente. Ante una nueva especificación, mantener estos criterios salvo modificación expresa del docente. No diseñar ni implementar Ascensor inteligente antes de recibir su especificación.

## Propósito pedagógico

El estudiante comprende el problema, analiza, propone, construye, prueba y explica su solución. El sistema muestra evidencias y comprueba el comportamiento; el docente valora el aprendizaje. No cambiar unilateralmente consignas, dificultad, valores, condiciones de éxito, metas ni criterios de evaluación. Documentar contradicciones para consulta docente.

No ofrecer soluciones, secuencias preordenadas, pistas estratégicas, pasos siguientes, correcciones automáticas, completado automático ni inteligencia artificial generativa. No penalizar errores o cantidad de pruebas, ni inferir una calificación o acreditación. No incluir rankings ni competencia. La retroalimentación describe lo ocurrido, sin indicar cómo resolverlo.

## Experiencia y accesibilidad

- Tres pantallas: Entendé, Construí y probá, Revisá. No agregar preguntas sin autorización. Admitir respuestas breves y explicación oral; no evaluar extensión, ortografía ni estilo.
- Una pantalla, un desafío: misión, editor, simulador, controles, estado, resultado y avance deben permanecer juntos. Usar encabezado compacto con los logos reales de Profe Macón y Liceo 29.
- Priorizar 1366 × 768; considerar 1280 × 720 y 1920 × 1080, con zoom 100 % y barras normales del navegador. No reducir globalmente la fuente ni el zoom; permitir desplazamiento cuando el espacio o una ampliación accesible lo requieran.
- Mantener foco visible, navegación por teclado, contraste, controles manejables y texto que no dependa solo del color. Mantener editor y simulador simultáneos cuando el ancho lo permita. Los algoritmos extensos y los detalles desplegados deben tener desplazamiento interno accesible.
- Tablas, historial y controles secundarios comienzan plegados. No eliminar información para ahorrar espacio. Blockly debe redimensionarse al mostrar o redimensionar su contenedor.
- Conservar las modalidades Apoyo, Estándar y Desafío con el mismo problema central. Los apoyos presentan información y bloques aislados sin dar estrategias. El modo de trabajo —aprendizaje o acreditación— es independiente de la modalidad. La configuración local no equivale a una asignación docente segura.
- El estudiante puede volver a etapas anteriores y continuar con una solución incompleta, previa confirmación cuando corresponda. El avance no puede borrar pruebas ni modificar el algoritmo automáticamente.

## Evidencias y sesiones

Las pruebas del algoritmo son ilimitadas pedagógicamente y no consumen intentos oficiales; las entregas son una operación distinta. Mantener en memoria respuestas, primeras versiones, algoritmos, escenarios, ejecuciones, estados, errores y resultados; los límites técnicos deben impedir pérdidas silenciosas. Una solución incorrecta o incompleta también es evidencia válida.

Cada apertura o recarga completa inicia una sesión vacía, sin recuperar soluciones ni respuestas previas en equipos compartidos. La navegación interna conserva el trabajo de la sesión. Advertir antes de abandonar con trabajo pendiente cuando el navegador lo permita. No borrar datos de otras actividades ni registros históricos del servidor. Al incorporar identificación real, aislar por actividad, estudiante, grupo e inscripción; el cambio de estudiante inicia una sesión nueva.

Una entrega futura debe validarse y recalcularse en el servidor, conservarse hasta confirmación y permitir reintento idempotente sin duplicados; no debe mostrarse como confirmada antes de recibir respuesta válida. La selección de nombre no autentica por sí sola la autoría; se prevé supervisión docente. No implementar entrega ficticia ni exponer resultados sin autorización.

## Bidones: condiciones y preguntas vigentes

Dos bidones vacíos, A de 7 litros y B de 4; objetivo exactamente 5 litros en A. Se permite llenar, vaciar o trasvasar hasta agotar el origen o llenar el destino. La secuencia se evalúa por el estado final completo; una instrucción sin efecto sigue siendo válida. No cambiar el motor ni revelar una solución.

Preguntas iniciales: «¿Qué tenés que conseguir?» y «¿Cómo pensás hacerlo? ¿Te recuerda a algún problema anterior?». Preguntas finales: «¿Qué hiciste para conseguir los 5 litros?» y «¿Qué aprendiste al probar tu lista de acciones?». La tabla de estados y el historial permanecen disponibles. La ficha imprimible conserva la consigna sin soluciones.

## Robot: condiciones y preguntas vigentes

Cuatro desafíos evolutivos: llegar a la base; llegar por un camino más largo; recoger todos los paquetes y llegar a la base en tres distribuciones; recoger todos los paquetes y detenerse antes de la pared en tres longitudes. Las acciones, condiciones, restricciones de cada etapa y escenarios están definidos en el motor y no deben alterarse. En las etapas de varios caminos, el logro general requiere que una misma lista funcione en A, B y C. Marcar con claridad los resultados de la lista actual y de otras versiones sin perder el historial. No exigir errores ni cambios si la primera solución funciona.

Blockly 11.2.2 se usa localmente con bloques propios, intérprete controlado y límite de ejecución; no ejecutar código arbitrario. En Apoyo, los ejemplos son bloques individuales, nunca una secuencia de solución. Desafío puede incluir caminos adicionales sin convertirlos en requisito del problema principal.

Preguntas iniciales: «¿Qué tiene que hacer el robot?» y «¿Cómo pensás resolverlo?». La pantalla final se titula «¿Qué aprendiste?» y contiene únicamente: «Imaginá que el robot tiene que avanzar 50 casillas. ¿Cómo lo harías sin colocar 50 bloques de «avanzar»?» y «Si no sabés cuántas casillas tiene el camino, ¿cómo puede saber el robot cuándo debe dejar de avanzar?». Indicación: «Explicalo con tus palabras. No necesitás escribir código». No hay preguntas entre desafíos.

## Verificaciones pendientes y estado de integración

Las pruebas automatizadas no sustituyen la revisión visual. Quedan pendientes en navegador, al 100 % y con barras habituales: las tres pantallas de ambos laboratorios; los cuatro desafíos y caminos del Robot; las modalidades Apoyo, Estándar y Desafío; algoritmos cortos y extensos; ejecución, pausa, error y éxito; historial y tabla abiertos; tamaños 1366 × 768, 1280 × 720 y 1920 × 1080; teclado, foco, Blockly, impresión, recarga y aislamiento entre sesiones. También verificar que los ejemplos de bloques aislados se lean sin interferir con el área de trabajo.

Ambos laboratorios son vistas previas locales. La identificación real, habilitaciones por grupo, entregas definitivas y consulta docente permanecen pendientes. La correspondencia entre el esquema auditado y el despliegue real todavía debe confirmarse antes de preparar una migración. No se han aplicado migraciones ni cambios de datos de producción. Las exportaciones JSON son provisionales y no representan entregas al docente.

Referencia visual detallada: `criterios-interfaz.md`. Contratos y evolución: `README.md` y `robot.md` de esta carpeta.

## Legibilidad de expresiones en futuros laboratorios

En Tanque automático, problemas de transferencia y cualquier laboratorio posterior, presentar las expresiones binarias en línea, con operandos visibles a ambos lados del operador y con espacios de conexión identificables. Ofrecer descripciones breves en español y, en modalidad Apoyo, ejemplos aislados ajenos al problema evaluado. No conectar operandos automáticamente ni mostrar expresiones que resuelvan el desafío. Mantener legibilidad de bloques y controles en la distribución «una pantalla, un desafío».

## Variables en futuros laboratorios

Identificar visualmente los datos iniciales, indicar qué representa cada variable, distinguir claramente asignación de actualización, señalar qué datos se inicializan automáticamente y mostrar sus valores durante la ejecución. Los indicadores de datos no son campos editables salvo que la especificación del docente lo autorice. Los ejemplos de apoyo deben usar situaciones ajenas al problema evaluado.

## Ajustes de la revisión externa — fase 4B

- La retroalimentación del Ascensor identifica cada requisito incumplido y puede combinar mensajes; el desafío 5 explicita la llegada con mensaje, la ausencia de movimiento cuando ya se encuentra en destino y el tratamiento del piso inexistente.
- En Robot, llegar a la base y demostrar el aprendizaje de repetición son evidencias distintas. En el desafío 2, el logro completo requiere una repetición que provoque avances en al menos dos de sus iteraciones; una repetición vacía o ejecutada una sola vez no basta. En el desafío 4, el cierre reconoce los tres caminos obligatorios con una misma versión, sin exigir los caminos adicionales.
- En Bidones, los recipientes se representan con alturas proporcionales a sus capacidades y la posición de inserción se señala y puede cancelarse. En Tanque se conservaron los cuatro casos, el bloque de texto y las salidas numéricas diferenciadas; la modalidad Apoyo muestra tarjetas de conceptos aislados.
- La indicación de explicación oral es una declaración del estudiante, disponible en todas las modalidades. Una futura confirmación o valoración docente debe registrarse por separado.
- Las fichas prevén como mínimo 14 operaciones en Bidones, 16 en Robot, 10 en Ascensor y 12 en Tanque, además de tablas de continuación y configuración de impresión A4. La impresión efectiva y la lectura visual en distintas resoluciones permanecen pendientes de comprobación.

El almacenamiento sigue siendo temporal en la sesión: una recarga comienza vacía. No hay entrega real ni asignación segura de modalidad; no se ha modificado producción.
