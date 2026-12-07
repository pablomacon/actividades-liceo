-- Preparada para pruebas aisladas. No aplicar en producción sin verificar
-- previamente la base efectiva y completar las pruebas de integración.
BEGIN;

CREATE TABLE ape_habilitaciones_individuales (
  inscripcion_id BIGINT NOT NULL REFERENCES inscripciones(id),
  juego_id BIGINT NOT NULL REFERENCES juegos(id),
  habilitado BOOLEAN NOT NULL DEFAULT FALSE,
  entregas_adicionales INTEGER NOT NULL DEFAULT 0 CHECK (entregas_adicionales >= 0),
  actualizado_en TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  actualizado_por BIGINT REFERENCES docentes(id),
  PRIMARY KEY (inscripcion_id, juego_id)
);

CREATE INDEX ape_habilitaciones_por_juego
  ON ape_habilitaciones_individuales (juego_id, inscripcion_id);

COMMIT;
