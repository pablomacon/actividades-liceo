import { sql } from '../../db/neon.js';
import { setCors, handleOptions, sendError, sendJson } from '../../api/_utils.js';

export function crearConsultaDisponibilidad(consulta = sql) { return async function handler(req, res) {
  setCors(res); if (handleOptions(req,res)) return;
  if (req.method !== 'GET') return sendError(res,405,'Método no permitido.');
  const {estudiante_id, grupo_id, inscripcion_id, juego_slug} = req.query;
  const ids=[estudiante_id,grupo_id,inscripcion_id].map(Number);
  if (!ids.every(x=>Number.isSafeInteger(x)&&x>0) || !['ape-bidones-01','ape-robot-01','ape-ascensor-01','ape-tanque-01'].includes(juego_slug)) return sendError(res,400,'Datos inválidos.');
  try {
    const rows=await consulta`SELECT j.id, j.activo AND jg.habilitado AND h.habilitado AS disponible,
      COALESCE(j.max_intentos_por_estudiante,1)+h.entregas_adicionales AS limite,
      (SELECT count(*)::int FROM ape_entregas a WHERE a.inscripcion_id=i.id AND a.juego_id=j.id) AS entregas
      FROM inscripciones i JOIN estudiantes e ON e.id=i.estudiante_id JOIN grupos g ON g.id=i.grupo_id
      JOIN juegos j ON j.slug=${juego_slug} JOIN juegos_grupos jg ON jg.juego_id=j.id AND jg.grupo_id=g.id
      JOIN ape_habilitaciones_individuales h ON h.inscripcion_id=i.id AND h.juego_id=j.id
      WHERE i.id=${ids[2]} AND i.estudiante_id=${ids[0]} AND i.grupo_id=${ids[1]} AND i.activo AND e.activo AND g.activo`;
    const a=rows[0]; return sendJson(res,200,{puede_jugar:!!a && a.disponible===true && Number(a.entregas)<Number(a.limite)});
  } catch(error) { console.error('APE disponibilidad:',error.message); return sendError(res,500,'No se pudo consultar la disponibilidad.'); }
}; }
export default crearConsultaDisponibilidad();
