# Evaluación APE 2026 — Ciencias de la Computación, 7.º EBI

**Documento para revisión pedagógica entre docentes**  
Liceo N.º 29 Alicia Goyena · Acompañamientos Pedagógicos Específicos · Diciembre de 2026  
Estado: propuesta y laboratorios en revisión local; aún no integrados al circuito de entrega y consulta docente.

## 1. Propósito de esta evaluación

La propuesta busca que estudiantes que todavía deben demostrar aprendizajes fundamentales de Ciencias de la Computación puedan afrontar problemas, construir soluciones y explicar lo que hicieron. Está dirigida a estudiantes de 7.º EBI, aproximadamente de 11 y 12 años.

Se desarrollaron cuatro laboratorios interactivos. Cada uno presenta un problema y permite construir, ejecutar y comprobar un algoritmo. Los dos primeros trabajan especialmente la secuenciación y las estructuras de control; el ascensor incorpora variables y validación de datos; el tanque propone una transferencia integradora. Los laboratorios aportan evidencias para la valoración profesional del docente: **un resultado correcto en el simulador no equivale automáticamente a una acreditación**.

Este documento describe lo desarrollado y las decisiones acordadas hasta el momento. Invita a revisar la pertinencia de las consignas, la progresión, las evidencias y las condiciones de aplicación, sin presentar como definitivo lo que todavía necesita comprobación.

## 2. ¿Cómo se desarrollaría la experiencia?

1. **Presentación y comprensión.** El estudiante lee el problema, observa sus datos y restricciones y responde preguntas breves sobre lo que debe conseguir y cómo piensa encararlo. Las respuestas son abiertas; no se evalúan automáticamente la ortografía, el estilo ni la extensión.
2. **Construcción.** Organiza una secuencia de acciones o construye un programa mediante bloques visuales. En los laboratorios de programación puede usar las estructuras disponibles para cada desafío. El sistema no entrega una solución prearmada.
3. **Prueba y observación.** Ejecuta su propuesta, observa una simulación y consulta los resultados. Según el laboratorio, puede pausar, avanzar o retroceder por los estados y consultar pruebas anteriores.
4. **Comprobación con otros datos.** Cuando la consigna lo requiere, prueba **una misma versión** del programa con varios casos. La interfaz distingue los casos superados con la versión actual de los logrados con otra versión.
5. **Revisión y explicación.** Puede modificar el algoritmo y volver a probarlo. Al finalizar responde preguntas breves; también se admite que parte de la explicación sea oral ante el docente. Si la primera solución fue correcta, no se exige que invente errores o modificaciones.
6. **Valoración docente.** El docente considera las respuestas, el algoritmo, las pruebas y la explicación del estudiante en relación con los aprendizajes. El programa informa comportamientos observables, pero no asigna niveles ni una calificación de acreditación.

Las pruebas no tienen una penalización pedagógica por cantidad. En los laboratorios evolutivos se puede avanzar con trabajo incompleto mediante confirmación, de modo que también puedan recogerse evidencias parciales.

## 3. Laboratorio 1: El desafío de los bidones

**Aprendizajes que busca poner en juego:** comprensión de restricciones, planificación de una secuencia, representación de estados, comprobación y explicación de una solución.

### Situación

El estudiante dispone de dos bidones vacíos: A, de 7 litros, y B, de 4 litros. Debe conseguir exactamente **5 litros en A**. Puede llenar por completo cualquiera de los bidones, vaciarlo por completo o pasar agua de uno a otro hasta que el origen quede vacío o el destino lleno. No hay marcas que permitan medir cantidades intermedias ni se puede elegir una cantidad arbitraria para trasvasar.

### Actividad paso a paso

1. Identifica qué debe conseguir y anticipa cómo piensa hacerlo.
2. Construye una lista con las acciones disponibles: llenar, vaciar o pasar agua entre A y B.
3. Ejecuta la lista en un simulador y observa los valores calculados de ambos bidones y una tabla de estados.
4. Puede revisar, reordenar, insertar o eliminar acciones y realizar nuevas pruebas.
5. Explica qué hizo para conseguir los 5 litros y qué aprendió al probar su lista.

### Comprobación y evidencias

El simulador evalúa el **estado final completo** de la lista: tener 5 litros en A en un paso intermedio no alcanza si una acción posterior cambia ese resultado. La cantidad restante en B no define el éxito. Una acción redundante es válida y queda registrada como acción sin efecto.

La actividad conserva durante la sesión las respuestas, las versiones ejecutadas, la lista actual, los estados y los resultados de las pruebas. Ofrece una ficha imprimible sin soluciones. En modalidad Desafío se prevé comparar estrategias; no se exige una solución mínima ni se valora automáticamente la cantidad de acciones.

## 4. Laboratorio 2: El robot recolector

**Aprendizajes que busca poner en juego:** secuenciación, reconocimiento de patrones, repetición determinada, condiciones, repetición condicionada, adaptación y comprobación de un mismo algoritmo con situaciones diferentes.

El estudiante construye programas con bloques visuales. El robot se desplaza por un camino horizontal hacia la derecha. Puede recoger solamente un paquete ubicado en su casilla; chocar con una pared, salir del camino o intentar recoger donde no hay paquete se registra como acción inválida.

### Los cuatro desafíos

| Desafío | Situación | Foco de trabajo |
| --- | --- | --- |
| 1. Llegá a la base | El robot parte de la posición 0 y debe llegar a la base en la posición 6. | Construir una secuencia ordenada. |
| 2. Un camino más largo | La base está en la posición 10; se incorpora el bloque de repetición. | Reconocer acciones repetidas y usar una repetición determinada. |
| 3. Recogé los paquetes | En un camino con base en la posición 10, los paquetes cambian entre tres distribuciones. | Recoger todos los paquetes y llegar a la base usando un mismo programa en los tres casos. |
| 4. El camino cambia | Cambia la longitud del camino y hay una pared al final; también hay paquetes en la última casilla transitable. | Adaptar el programa a distintos caminos, recoger los paquetes y detenerse antes de la pared. |

En el segundo desafío se distingue llegar a la base de haber utilizado efectivamente una repetición: una lista larga de acciones puede resolver el recorrido, aunque no aporta la misma evidencia sobre ese aprendizaje. En los desafíos 3 y 4, el logro general requiere que **la misma lista de bloques** funcione en los tres escenarios obligatorios; los resultados de otras versiones permanecen en el historial.

### Preguntas finales

- Imaginá que el robot tiene que avanzar 50 casillas. ¿Cómo lo harías sin colocar 50 bloques de «avanzar»?
- Si no sabés cuántas casillas tiene el camino, ¿cómo puede saber el robot cuándo debe dejar de avanzar?

Se indica: «Explicalo con tus palabras. No necesitás escribir código». No se incluyen preguntas escritas entre desafíos. El laboratorio registra programas, escenarios, trazas, resultados y uso efectivo de estructuras; no deduce de esos datos una calificación.

## 5. Laboratorio 3: El ascensor inteligente

**Aprendizajes que busca poner en juego:** variables numéricas, entradas y salidas, actualización de valores, comparación, selección, repetición, validación y prueba con distintos datos.

El edificio tiene pisos del **0 al 5**. El programa utiliza `piso_actual`, que representa dónde está el ascensor, y `destino`, que representa el piso solicitado. Los casos de prueba cargan los valores iniciales; `destino` es de solo lectura. El estudiante debe actualizar explícitamente `piso_actual`: no hay un bloque que lleve el ascensor automáticamente al destino. Cada movimiento válido cambia la posición como máximo un piso y no puede sacar la cabina del edificio.

### Los cinco desafíos

| Desafío | Qué se propone | Casos obligatorios |
| --- | --- | --- |
| 1. Subí al cuarto piso | Llegar desde planta baja al piso 4, de un piso por vez. | 0 → 4. |
| 2. Elegí el piso | Construir un programa que responda a distintos destinos. | 0 → 2; 0 → 4; 0 → 5. |
| 3. El ascensor también baja | Llegar al destino tanto si hay que subir como si hay que bajar. | 1 → 5; 5 → 2; 4 → 0. |
| 4. Un piso que no existe | Detectar solicitudes fuera del edificio, sin mover la cabina y mostrando un mensaje. | 2 → 8; 3 → −1; 4 → 1. |
| 5. Ya estamos en el piso correcto | Atender también el caso en que el ascensor ya está en destino, junto con casos válidos e inválidos. | 3 → 3; 1 → 4; 5 → 0; 2 → 8. |

Los bloques se incorporan progresivamente: variables y operaciones; luego comparaciones y repeticiones; después decisiones; y finalmente operadores lógicos. En los desafíos con varios casos se busca que la misma versión funcione con todos ellos. Para los mensajes exigidos, la comprobación automática verifica que exista una salida textual no vacía; **su significado debe valorarlo el docente**.

### Preguntas finales

- El ascensor está en el piso 4 y tiene que bajar al piso 2. ¿Qué valores tendrá la variable `piso_actual` durante el recorrido?
- Si una persona solicita el piso 9, ¿qué debería comprobar tu programa antes de mover el ascensor?

El simulador muestra la posición, los valores de las variables, las salidas y los resultados. Se registran versiones, casos, evolución de variables, condiciones, movimientos y errores. Hay una ficha imprimible para el trabajo manual.

## 6. Laboratorio 4: El tanque automático

**Aprendizajes que busca poner en juego:** comprensión y descomposición autónoma, reconocimiento de patrones, variables, operaciones aritméticas, comparaciones, selección, repetición y comprobación de una estrategia.

Este laboratorio se presenta como **un único problema integrador**, sin dividirlo en desafíos que anticipen una estrategia.

### Situación

Un tanque admite **100 litros**. Una bomba agrega **7 litros** por operación; cuando faltan menos de 7 litros, puede agregar solamente lo necesario para completarlo. El programa debe alcanzar exactamente 100 litros sin desbordar y mostrar la cantidad de agua después de cada operación efectiva.

El estudiante modifica la variable `agua` mediante bloques. Los cuatro casos obligatorios comienzan con **65, 90, 99 y 100 litros**. El mismo programa debe funcionar en todos. Por decisión docente, detectar cantidades iniciales incorrectas dejó de ser un requisito pedagógico de esta actividad; las protecciones técnicas del motor permanecen.

### Comprobación y evidencias

El motor distingue las reglas físicas de la bomba, el resultado final y las salidas del programa. Rechaza disminuir el agua o realizar incrementos incompatibles con la regla de 7 litros; registra los desbordes sin corregir el valor calculado. Si se parte de 100 litros, no debe haber operaciones de llenado. Para el logro general, una misma versión debe superar los cuatro casos.

Las preguntas finales son:

- Si el tanque tiene 96 litros, ¿cuántos litros debería agregar la bomba? ¿Por qué?
- Si el tanque ya tiene 100 litros al comenzar, ¿qué debería hacer tu programa?

Se conservan versiones, pruebas, evolución del agua, operaciones, salidas y errores durante la sesión. La ficha imprimible ofrece la consigna, casos y tabla de seguimiento sin una solución.

## 7. Diferenciación y accesibilidad

La propuesta contempla tres modalidades pedagógicas, independientes del modo de trabajo —aprendizaje o acreditación—:

- **Apoyo:** segmentación de la consigna, referencias visuales y explicaciones aisladas de los bloques, sin instrucciones preordenadas ni estrategias de resolución. Se puede registrar una explicación oral.
- **Estándar:** resolución de los problemas y comprobación de los casos establecidos.
- **Desafío:** oportunidades adicionales de probar o comparar estrategias y casos. Estas extensiones no son requisitos obligatorios del problema principal.

Los laboratorios se organizan en «Entendé», «Construí y probá» y una pantalla final de revisión. Se procura que la misión, el editor, el simulador y los controles esenciales permanezcan visibles en una misma pantalla. Se usan los logos institucionales existentes, textos en español, controles con foco visible y recursos locales. Las tablas y los historiales se presentan plegados para poder consultarlos cuando se necesiten.

**Aspecto para revisión:** la intención de accesibilidad y distribución todavía debe contrastarse mediante observación directa con estudiantes y pruebas de teclado, zoom y distintas resoluciones. Una interfaz compacta no debe impedir que alguien amplíe texto o necesite desplazarse.

## 8. Criterios para la valoración docente

La evaluación se apoyará en tres dimensiones. Los siguientes descriptores orientan la observación; **no existe una rúbrica automática ni persistente implementada**.

| Dimensión | Inicial | En proceso | Logrado | Avanzado |
| --- | --- | --- | --- | --- |
| Comprensión y análisis | No identifica los elementos centrales. | Comprende parcialmente con orientación. | Comprende el problema y propone una estrategia pertinente. | Reconoce patrones y compara estrategias. |
| Construcción algorítmica | No logra una secuencia funcional. | Construye una solución parcial. | Construye una secuencia coherente que respeta las reglas. | Compara o mejora estrategias válidas. |
| Comprobación y revisión | No comprueba los resultados. | Comprueba con orientación. | Comprueba, explica y corrige cuando corresponde. | Anticipa dificultades y justifica mejoras. |

Las evidencias pueden complementarse con una conversación breve. La cantidad de pruebas, por sí sola, no reduce una calificación; tampoco se debe exigir una modificación cuando no fue necesaria. La pertinencia de una salida textual y la comprensión expresada por el estudiante requieren interpretación docente.

## 9. ¿Qué comprueba el sistema y qué decide el docente?

| El sistema puede comprobar o registrar | Requiere valoración docente |
| --- | --- |
| Estados alcanzados, acciones inválidas, resultado final y pruebas realizadas. | Comprensión del problema, pertinencia de la estrategia y capacidad de explicación. |
| Uso o evaluación de algunas estructuras de control. | Qué significado tiene ese uso para el aprendizaje del estudiante. |
| Si una misma versión funciona en los casos exigidos. | Si el estudiante puede interpretar, justificar y transferir lo que construyó. |
| Si se generó una salida textual cuando la actividad la requiere. | Si el contenido del mensaje es conceptualmente adecuado. |

Los programas se ejecutan mediante intérpretes controlados y se muestran en simuladores; no se ejecuta código arbitrario generado por el estudiante. Las soluciones de referencia usadas en las pruebas técnicas no forman parte de los recursos que se muestran a estudiantes.

## 10. Estado actual y condiciones de aplicación

Los cuatro laboratorios están disponibles como **vistas previas locales**, con fichas imprimibles. El hub local ofrece acceso de revisión; esto no implica que las actividades estén habilitadas para estudiantes en el sistema publicado.

Actualmente, respuestas, algoritmos e historiales se conservan **en memoria mientras la página está abierta**. Para proteger a estudiantes en computadoras compartidas, abrir o recargar inicia una sesión vacía. Puede exportarse un archivo JSON para revisión técnica, pero **esa exportación no es una entrega al docente**. Si el navegador lo permite, se advierte antes de abandonar una página con trabajo pendiente. Una falla de conexión no impide continuar trabajando mientras la página y sus recursos ya cargados permanezcan abiertos; al cerrar o recargar se pierde la sesión no exportada.

Todavía están pendientes la identificación real por estudiante y grupo, la habilitación específica, la entrega confirmada al servidor y la consulta de estas evidencias desde el panel docente. La selección de un nombre, por sí sola, no garantiza autoría; para la primera aplicación se prevé supervisión presencial. Antes de integrar se deberá verificar la base efectivamente utilizada, implementar validaciones, reintentos sin duplicados y control de entregas, y probar el circuito en un entorno aislado.

Se dispone de pruebas automatizadas de los motores y componentes, incluidas pruebas de los casos previstos. Las últimas pruebas ejecutadas pasaron, pero **no sustituyen la revisión pedagógica ni la comprobación real en navegador**. Siguen pendientes la inspección de todas las pantallas y modalidades, el uso con teclado y ampliación, las fichas impresas, Blockly, los historiales y la distribución en las resoluciones de referencia.

## 11. Guía para la revisión entre docentes

Se solicita considerar, particularmente:

1. **Pertinencia y cobertura:** ¿los cuatro problemas y sus progresiones ofrecen oportunidades suficientes para observar los aprendizajes fundamentales previstos para 7.º EBI?
2. **Dificultad y tiempos:** ¿la extensión, el lenguaje y la carga de cada actividad son apropiados para el período APE y para los estudiantes que la realizarán?
3. **Evidencias y valoración:** ¿qué evidencias serían suficientes para cada dimensión? ¿Cuándo conviene complementar una respuesta escrita con una explicación oral?
4. **Diferenciación:** ¿los apoyos favorecen el acceso sin anticipar estrategias? ¿Las modalidades mantienen los mismos aprendizajes centrales?
5. **Equidad y aplicación:** ¿qué condiciones de supervisión, conectividad, accesibilidad, tiempo y alternativa impresa se necesitan? ¿Cómo se procederá ante una interrupción o pérdida de trabajo local?
6. **Decisión pedagógica:** ¿cómo se combinarán los resultados de los distintos laboratorios y la conversación docente para resolver la acreditación, sin convertir el resultado automático de una prueba en una calificación?

La integración de las entregas y del panel docente deberá completarse y revisarse antes de utilizar esta plataforma como circuito definitivo de evaluación.
