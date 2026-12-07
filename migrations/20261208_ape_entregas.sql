-- Probar únicamente en PostgreSQL aislado con datos sintéticos.
BEGIN;
CREATE TABLE ape_entregas (
  entrega_id UUID PRIMARY KEY,
  inscripcion_id BIGINT NOT NULL REFERENCES inscripciones(id),
  juego_id BIGINT NOT NULL REFERENCES juegos(id),
  numero_entrega INTEGER NOT NULL CHECK (numero_entrega > 0),
  contenido JSONB NOT NULL,
  fecha TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (inscripcion_id, juego_id, numero_entrega)
);
CREATE INDEX ape_entregas_consulta ON ape_entregas (juego_id, inscripcion_id, fecha);

-- El llamador valida y recalcula la evidencia antes de invocar esta función.
CREATE FUNCTION ape_registrar_entrega(p_id UUID, p_inscripcion BIGINT, p_estudiante BIGINT,
  p_grupo BIGINT, p_juego BIGINT, p_contenido JSONB) RETURNS JSONB
LANGUAGE plpgsql AS $$
DECLARE h ape_habilitaciones_individuales%ROWTYPE; anterior ape_entregas%ROWTYPE;
  limite INTEGER; cantidad INTEGER; recibo ape_entregas%ROWTYPE;
BEGIN
  -- Serializa incluso reintentos concurrentes con el mismo UUID y otra identidad.
  PERFORM pg_advisory_xact_lock(hashtextextended(p_id::text, 0));
  SELECT * INTO anterior FROM ape_entregas WHERE entrega_id=p_id;
  IF FOUND THEN
    IF anterior.inscripcion_id <> p_inscripcion OR anterior.juego_id <> p_juego
       OR anterior.contenido->'declarado'->'contenido_original' IS DISTINCT FROM p_contenido->'declarado'->'contenido_original'
       OR NOT EXISTS (SELECT 1 FROM inscripciones i WHERE i.id=p_inscripcion AND i.estudiante_id=p_estudiante AND i.grupo_id=p_grupo) THEN
      RETURN jsonb_build_object('estado','conflicto');
    END IF;
    RETURN jsonb_build_object('estado','repetida','numero_entrega',anterior.numero_entrega,'fecha',anterior.fecha);
  END IF;
  -- Los cambios individuales deben bloquear esta misma fila.
  SELECT * INTO h FROM ape_habilitaciones_individuales WHERE inscripcion_id=p_inscripcion AND juego_id=p_juego FOR UPDATE;
  IF NOT FOUND OR NOT h.habilitado THEN RETURN jsonb_build_object('estado','no_disponible'); END IF;
  SELECT COALESCE(j.max_intentos_por_estudiante,1) INTO limite
    FROM inscripciones i JOIN estudiantes e ON e.id=i.estudiante_id
    JOIN grupos g ON g.id=i.grupo_id JOIN juegos j ON j.id=p_juego
    JOIN juegos_grupos jg ON jg.juego_id=j.id AND jg.grupo_id=g.id
    WHERE i.id=p_inscripcion AND i.estudiante_id=p_estudiante AND i.grupo_id=p_grupo
      AND i.activo AND e.activo AND g.activo AND j.activo AND jg.habilitado
    FOR SHARE OF i,e,g,j,jg;
  IF NOT FOUND THEN RETURN jsonb_build_object('estado','no_disponible'); END IF;
  SELECT count(*)::int INTO cantidad FROM ape_entregas WHERE inscripcion_id=p_inscripcion AND juego_id=p_juego;
  IF cantidad >= limite+h.entregas_adicionales THEN RETURN jsonb_build_object('estado','limite'); END IF;
  INSERT INTO ape_entregas(entrega_id,inscripcion_id,juego_id,numero_entrega,contenido)
  VALUES(p_id,p_inscripcion,p_juego,cantidad+1,p_contenido) RETURNING * INTO recibo;
  RETURN jsonb_build_object('estado','recibida','numero_entrega',recibo.numero_entrega,'fecha',recibo.fecha);
END $$;
COMMIT;
