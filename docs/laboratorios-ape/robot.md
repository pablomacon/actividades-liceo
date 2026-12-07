# Robot recolector — fase 2

La actividad es una vista previa local, sin identificacion ni entrega al backend. Desde la raiz: `python -m http.server 8765 --bind 127.0.0.1 --directory frontend`. Abrir `/2026/cc7/ape/robot-recolector/index.html` o la tarjeta de vista previa local del hub.

Se reutilizan los estilos comunes, reproductor y aislamiento de sesiones APE. Blockly 11.2.2 se distribuye localmente bajo Apache-2.0; ver `frontend/shared/vendor/blockly-11.2.2/LICENSE` y `NOTICE.txt`. El motor interpreta una representacion estructurada sin ejecutar JavaScript generado por estudiantes. El limite de 5000 operaciones cuenta acciones, evaluaciones y vueltas, incluso cuerpos vacios; es ampliamente mayor que los recorridos previstos. Limites: 300 bloques anidados hasta 20 niveles; una repeticion admite de 1 a 1000 vueltas.

Las pruebas internas no consumen intentos oficiales. Las respuestas, versiones, espacio de bloques y trazas viven en memoria; se exportan a JSON solo para revision local y se pierden al recargar. El navegador puede advertir antes de abandonar. No se restaura trabajo previo y no se ha conectado el registro de estudiantes, habilitaciones ni resultados docentes. La tarjeta local es de revision; no habilita la actividad en produccion.

Pruebas: `node --test tests/robot.test.cjs tests/bidones.test.cjs tests/laboratorio.test.cjs tests/sesion-laboratorio.test.cjs`. Quedan pendientes las pruebas reales en navegador, accesibilidad de Blockly, renderizado a 1366x768, ejecucion completa de las cuatro etapas, manejo de conectividad, recarga y apertura de la ficha impresa. Deben verificarse antes de considerar terminada la fase. La modalidad de apoyo incluye una referencia plegable con ejemplos visuales aislados y explicaciones descriptivas de los bloques disponibles en cada etapa. La modalidad desafio expone dos caminos adicionales. Ninguna modalidad altera los escenarios obligatorios.

## Contrato de evidencias del robot, version 2

La exportacion provisional utiliza `version: 2`. Las respuestas finales se registran como `respuestas.utilidad_repeticion` y `respuestas.mismo_algoritmo_caminos`. Los algoritmos, primeras versiones, espacios de bloques, ejecuciones, trazas, errores y resultados se mantienen en `etapas`. No se solicita ni se crea una respuesta de revision por etapa en las nuevas sesiones.

Los JSON exportados anteriormente con `version: 1`, incluyendo sus campos `etapas.*.revision`, `respuestas.cambios`, `respuestas.comprobacion` y `respuestas.desafio`, conservan su significado y no se modifican. No se traducen automaticamente a respuestas de las nuevas preguntas. La actividad no importa ni recupera entregas anteriores y no se borraron registros del servidor.

## Contrato de evidencias del robot, version 3

La exportacion provisional registra las nuevas respuestas como `respuestas.avanzar_50_casillas` y `respuestas.detener_camino_desconocido`, con `version: 3`. La opcion de explicacion oral sigue en `oral`. Las respuestas de versiones anteriores conservan sus claves originales; los JSON ya exportados no se modifican ni se interpretan como respuestas a las nuevas preguntas. La navegacion conserva el nombre Revisa.
