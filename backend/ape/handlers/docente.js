import { sql } from '../../db/neon.js';
import { setCors,handleOptions,sendError,sendJson } from '../../api/_utils.js';
import { getBearerToken,verifySessionToken } from '../../api/_auth.js';

export default async function handler(req,res){
  setCors(res);if(handleOptions(req,res))return;
  let usuario;try{usuario=verifySessionToken(getBearerToken(req));}catch{return sendError(res,401,'Sesión inválida.');}
  if(!['admin','practicante'].includes(usuario.rol))return sendError(res,403,'Sin permisos.');
  try {
    if(req.method==='GET'){
      const grupo=Number(req.query.grupo_id);
      const grupos=await sql`SELECT id,nombre FROM grupos WHERE activo AND anio_lectivo=2026 ORDER BY nombre`;
      const juegos=await sql`SELECT id,slug,titulo FROM juegos WHERE slug=ANY(${['ape-bidones-01','ape-robot-01','ape-ascensor-01','ape-tanque-01']}::text[]) ORDER BY id`;
      if(!Number.isSafeInteger(grupo)||grupo<1)return sendJson(res,200,{grupos,juegos,estudiantes:[],habilitaciones:[],entregas:[]});
      const estudiantes=await sql`SELECT i.id AS inscripcion_id,e.nombre_completo,i.numero_lista FROM inscripciones i JOIN estudiantes e ON e.id=i.estudiante_id JOIN grupos g ON g.id=i.grupo_id WHERE i.grupo_id=${grupo} AND i.activo AND e.activo AND g.activo ORDER BY i.numero_lista`;
      const habilitaciones=await sql`SELECT h.inscripcion_id,h.juego_id,h.habilitado,h.entregas_adicionales FROM ape_habilitaciones_individuales h JOIN inscripciones i ON i.id=h.inscripcion_id WHERE i.grupo_id=${grupo}`;
      const entregas=await sql`SELECT a.entrega_id,a.fecha,a.numero_entrega,e.nombre_completo,g.nombre AS grupo,j.slug,j.titulo,a.contenido FROM ape_entregas a JOIN inscripciones i ON i.id=a.inscripcion_id JOIN estudiantes e ON e.id=i.estudiante_id JOIN grupos g ON g.id=i.grupo_id JOIN juegos j ON j.id=a.juego_id WHERE i.grupo_id=${grupo} AND j.slug=ANY(${['ape-bidones-01','ape-robot-01','ape-ascensor-01','ape-tanque-01']}::text[]) ORDER BY a.fecha DESC LIMIT 200`;
      return sendJson(res,200,{grupos,juegos,estudiantes,habilitaciones,entregas});
    }
    if(req.method!=='POST')return sendError(res,405,'Método no permitido.');
    if(usuario.rol!=='admin')return sendError(res,403,'Solo el administrador puede modificar habilitaciones.');
    const {inscripciones,juegos,accion}=req.body||{};
    const validos=a=>Array.isArray(a)&&a.length>0&&a.length<=500&&a.every(x=>Number.isSafeInteger(x)&&x>0);
    if(!validos(inscripciones)||!validos(juegos)||!['habilitar','deshabilitar','entrega_adicional'].includes(accion))return sendError(res,400,'Selección inválida.');
    const habilitado=accion==='habilitar', adicional=accion==='entrega_adicional';
    const rows=await sql`INSERT INTO ape_habilitaciones_individuales(inscripcion_id,juego_id,habilitado,entregas_adicionales,actualizado_por)
      SELECT i.id,j.id,${habilitado},CASE WHEN ${adicional} THEN 1 ELSE 0 END,${Number(usuario.sub)}
      FROM inscripciones i JOIN estudiantes e ON e.id=i.estudiante_id JOIN grupos g ON g.id=i.grupo_id CROSS JOIN juegos j
      WHERE i.id=ANY(${inscripciones}::bigint[]) AND j.id=ANY(${juegos}::bigint[]) AND i.activo AND e.activo AND g.activo
        AND j.slug=ANY(${['ape-bidones-01','ape-robot-01','ape-ascensor-01','ape-tanque-01']}::text[])
      ON CONFLICT(inscripcion_id,juego_id) DO UPDATE SET
        habilitado=CASE WHEN ${adicional} THEN ape_habilitaciones_individuales.habilitado ELSE EXCLUDED.habilitado END,
        entregas_adicionales=ape_habilitaciones_individuales.entregas_adicionales+CASE WHEN ${adicional} THEN 1 ELSE 0 END,
        actualizado_en=now(),actualizado_por=EXCLUDED.actualizado_por RETURNING inscripcion_id,juego_id`;
    return sendJson(res,200,{ok:true,actualizadas:rows.length});
  }catch(error){console.error('Docente APE:',error.message);return sendError(res,500,'No se pudo gestionar APE.');}
}
