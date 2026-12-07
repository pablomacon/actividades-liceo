import { sql } from '../../db/neon.js';
import { setCors, handleOptions, sendError, sendJson } from '../../api/_utils.js';
import contratos from '../contratos.cjs';

export default async function handler(req,res) {
  setCors(res); if(handleOptions(req,res))return;
  if(req.method!=='POST')return sendError(res,405,'Método no permitido.');
  const {entrega_id,estudiante_id,grupo_id,inscripcion_id,original}=req.body||{};
  const ids=[estudiante_id,grupo_id,inscripcion_id].map(Number);
  const slug=original?.actividad||original?.laboratorio;
  if(!ids.every(n=>Number.isSafeInteger(n)&&n>0)||!Object.hasOwn(contratos.soportados,slug)||(original.actividad!=null&&original.laboratorio!=null&&original.actividad!==original.laboratorio)||(slug==='ape-bidones-01'&&original.actividad_version!==1)) return sendError(res,400,'Datos de entrega inválidos.');
  let contenido;
  try { if(slug==='ape-bidones-01')contratos.validarFormatoBidones(original);else contratos.validarFormatoBloques(original); contenido=contratos.crearEntrega({entrega_id,original},{identidad:{estudiante_id:ids[0],grupo_id:ids[1],inscripcion_id:ids[2]}}); }
  catch { return sendError(res,400,'La evidencia no cumple el formato permitido.'); }
  try {
    const rows=await sql`SELECT id FROM juegos WHERE slug=${slug}`;
    if(!rows.length)return sendError(res,403,'Actividad no disponible.');
    const result=await sql`SELECT ape_registrar_entrega(${entrega_id}::uuid,${ids[2]},${ids[0]},${ids[1]},${rows[0].id},${JSON.stringify(contenido)}::jsonb) AS resultado`;
    const recibo=result[0].resultado;
    if(recibo.estado==='conflicto')return sendError(res,409,'El identificador corresponde a otra entrega.');
    if(!['recibida','repetida'].includes(recibo.estado))return sendError(res,403,'Actividad no disponible o límite de entregas alcanzado.');
    return sendJson(res,200,{ok:true,recibo});
  } catch(error){ console.error('APE entrega:',error.message);return sendError(res,500,'No se pudo confirmar la entrega.'); }
}
