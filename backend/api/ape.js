// Una función para las tres rutas APE; las reescrituras conservan las URL públicas.
import disponibilidad from '../ape/handlers/disponibilidad.js';
import entregas from '../ape/handlers/entregas.js';
import docente from '../ape/handlers/docente.js';
const rutas=Object.freeze({disponibilidad,entregas,docente});
export default function handler(req,res){
  const ruta=req.query?.ruta;
  if(typeof ruta!=='string'||!Object.hasOwn(rutas,ruta))return res.status(404).json({error:'Ruta no encontrada.'});
  return rutas[ruta](req,res);
}
