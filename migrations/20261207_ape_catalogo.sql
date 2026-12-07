-- Alta cerrada para pruebas aisladas; no aplicar en producción.
BEGIN;
INSERT INTO juegos(slug,titulo,categoria,descripcion,activo,anio_lectivo,nivel,tipo_resultado,visible_en_hub,max_intentos_por_estudiante,mensaje_inactivo)
VALUES
 ('ape-bidones-01','El desafío de los bidones','APE','Laboratorio de secuencias',false,2026,'7.º','ape',true,1,'Actividad cerrada.'),
 ('ape-robot-01','El robot recolector','APE','Laboratorio de programación',false,2026,'7.º','ape',true,1,'Actividad cerrada.'),
 ('ape-ascensor-01','El ascensor inteligente','APE','Laboratorio de programación',false,2026,'7.º','ape',true,1,'Actividad cerrada.'),
 ('ape-tanque-01','El tanque automático','APE','Laboratorio de programación',false,2026,'7.º','ape',true,1,'Actividad cerrada.')
ON CONFLICT(slug) DO NOTHING;
COMMIT;
