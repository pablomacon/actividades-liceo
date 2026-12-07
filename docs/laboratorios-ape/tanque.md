# El tanque automático — vista previa local

Actividad `ape-tanque-01`. Ejecutar desde la raíz del proyecto `python -m http.server 8765 --bind 127.0.0.1 --directory frontend` y visitar `/2026/cc7/ape/tanque/index.html`. La tarjeta del hub habilita exclusivamente la vista previa en localhost. No hay identificación real, entrega ni consulta docente: exportar JSON no constituye una entrega.

Se reutilizan Blockly 11.2.2 y las definiciones visuales equivalentes a las del ascensor, el reproductor, los estilos compartidos y el aislamiento de sesiones. El motor propio interpreta una representación estructurada sin ejecutar código arbitrario. La capacidad y la operación de la bomba son constantes. Cada cambio efectivo válido crea una operación y debe estar seguido de una salida numérica con el valor actualizado antes de otra operación o la finalización. Los cambios inválidos detienen la ejecución; un desborde conserva el valor matemático obtenido y el dibujo limita solo el nivel visual. La salida textual no vacía para datos iniciales inválidos se comprueba sin evaluar su significado.

Las evidencias locales versión 1 contienen respuestas, modalidad y modo, espacio Blockly, primera versión ejecutada, versiones, escenarios, trazas, condiciones, estructuras, operaciones, salidas, errores y resultados. Cada recarga inicia una sesión vacía. No se usan datos de otras actividades ni se guarda trabajo de estudiantes en almacenamiento persistente. Una misma estructura, ignorando los identificadores de los bloques, debe superar los cuatro casos obligatorios para el mensaje general. Los casos propios de Desafío son adicionales.

Límites técnicos: 5000 operaciones de interpretación, incluidas expresiones y condiciones; 300 instrucciones y 20 niveles de anidamiento; hasta 1000 repeticiones por bloque. El límite detiene bucles sin movimiento. No hay penalización pedagógica por cantidad de pruebas.

Pendientes de revisión real en navegador: las tres pantallas, los cuatro casos, algoritmos extensos, pausas, desborde, entrada inicial inválida, historial, logro general, ficha impresa, acceso por teclado y disposición a 1366 × 768 y 1280 × 720. Las pruebas de Node no verifican la representación visual ni el arrastre de Blockly. Las integraciones de Neon, estudiantes, entrega y panel docente están fuera de esta fase.

## Cambio pedag?gico y compatibilidad de evidencias

La versi?n 2 utiliza exclusivamente A: 65, B: 90, C: 99 y D: 100 litros como casos obligatorios. La validaci?n de datos iniciales incorrectos dej? de ser un objetivo y no se exigen operadores l?gicos. Los casos propios de Desaf?o se restringen a enteros entre 0 y 100. La protecci?n del motor ante valores fuera de rango permanece. Las exportaciones previas versi?n 1 conservan sus registros originales, incluidos E y F; no se modifican ni se interpretan como requisitos de la versi?n 2.
