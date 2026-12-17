'use strict';

// Componente independiente: no autentica sesiones ni recibe peticiones HTTP.
// Copias idénticas a los motores del frontend para el despliegue con raíz backend/.
const bidones = require('./motores/bidones.cjs');
const robot = require('./motores/robot.cjs');
const ascensor = require('./motores/ascensor.cjs');
const tanque = require('./motores/tanque.cjs');
const estructura = require('./estructura.cjs');
const LIMITES = Object.freeze({ bytes: 2_000_000, profundidad: 60, texto: 20_000, nodos: 100_000, ejecuciones: 100, ejecuciones_robot: 150, bloques: 300, profundidad_ast: 20, estados_por_ejecucion: 5001, casos_personalizados: 100, operaciones_totales: 500100 });
const VERSION = '5c1b-1';
const soportados = Object.freeze({'ape-bidones-01':3, 'ape-robot-01':3, 'ape-ascensor-01':1, 'ape-tanque-01':2});
const objeto = x => x !== null && typeof x === 'object' && !Array.isArray(x);
function fallo(m) { throw new Error(m); }
function revisarJson(valor) {
  let bytes; try { bytes = Buffer.byteLength(JSON.stringify(valor)); } catch { fallo('Documento no serializable'); }
  if (bytes > LIMITES.bytes) fallo('Documento demasiado grande');
  let n = 0; const pila = [[valor,0]];
  while (pila.length) {
    const [v,d] = pila.pop(); if (++n > LIMITES.nodos || d > LIMITES.profundidad) fallo('Estructura excede los límites');
    if (typeof v === 'string' && v.length > LIMITES.texto) fallo('Texto demasiado largo');
    if (typeof v === 'number' && !Number.isFinite(v)) fallo('Número inválido');
    if (v && typeof v === 'object') for (const x of Object.values(v)) pila.push([x,d+1]);
  }
}
function adaptar(original) {
  if (!objeto(original)) fallo('Documento original inválido'); revisarJson(original);
  const slug = original.actividad || original.laboratorio, version = slug === 'ape-bidones-01' ? original.schema_version : original.version;
  if (!(slug in soportados) || version !== soportados[slug]) fallo('Formato o versión no soportados');
  const contenido = JSON.parse(JSON.stringify(original));
  return {actividad:{slug,version_contenido: slug === 'ape-bidones-01' ? original.actividad_version : version}, declarado:{formato_origen:{slug,version}, modalidad:original.modalidad ?? null, modo:original.modo ?? null, explicacion_oral_declarada:original.oral ?? original.explicacion_oral ?? null, respuestas:original.respuestas ?? original.respuestas_originales ?? null, contenido_original:contenido}};
}
const firma = p => JSON.stringify(p,(k,v)=>k==='id'?undefined:v);
function cotejar(declarado,calculado,campos){ const diferencias=[]; if(objeto(declarado)) for(const k of campos) if(Object.hasOwn(declarado,k)&&JSON.stringify(declarado[k])!==JSON.stringify(calculado[k])) diferencias.push(k); return diferencias; }
function validarFormatoBidones(o){
  for(const k of ['algoritmo_actual','algoritmo_entregado','ejecuciones'])if(!Array.isArray(o[k]))fallo('Evidencia de bidones incompleta o inválida');
  for(const k of ['preguntas_finales','preguntas_revisadas','respuestas_originales','primeras_respuestas_originales'])if(!objeto(o[k]))fallo('Respuestas inválidas');
  for(const grupo of ['preguntas_finales','preguntas_revisadas','respuestas_originales','primeras_respuestas_originales'])for(const v of Object.values(o[grupo]))if(v!==null&&typeof v!=='string')fallo('Respuesta inválida');
  if(typeof o.explicacion_oral!=='boolean')fallo('Declaración oral inválida');
  if(!['apoyo','estandar','desafio'].includes(o.modalidad)||!['aprendizaje','acreditacion'].includes(o.modo))fallo('Modalidad inválida');
  for(const e of o.ejecuciones){
    if(!objeto(e)||!Array.isArray(e.algoritmo)||!Array.isArray(e.estados)||typeof e.completada!=='boolean'||typeof e.detenida!=='boolean'||e.completada===e.detenida)fallo('Prueba inválida');
    if(e.estados.length>LIMITES.estados_por_ejecucion||e.estados.some(s=>!objeto(s)||!Number.isInteger(s.a)||s.a<0||s.a>7||!Number.isInteger(s.b)||s.b<0||s.b>4))fallo('Estados inválidos');
  }
}
function validarFormatoBloques(o){
  if(!objeto(o)||!['ape-robot-01','ape-ascensor-01','ape-tanque-01'].includes(o.actividad)||o.version!==soportados[o.actividad])fallo('Formato inválido');
  revisarJson(o);
  if(!objeto(o.respuestas)||Object.values(o.respuestas).some(v=>typeof v!=='string'))fallo('Respuestas inválidas');
  if(typeof o.oral!=='boolean'||!['apoyo','estandar','desafio'].includes(o.modalidad)||!['aprendizaje','acreditacion'].includes(o.modo))fallo('Configuración inválida');
  const etapas=o.actividad==='ape-tanque-01'?[o]:Object.values(o.etapas||{});
  if(o.actividad!=='ape-tanque-01'&&!objeto(o.etapas))fallo('Etapas inválidas');
  for(const e of etapas){if(!objeto(e)||!Array.isArray(e.ejecuciones))fallo('Ejecuciones inválidas');if(e.workspace!=null&&!objeto(e.workspace))fallo('Espacio de bloques inválido');}
}
function verificarBidones(o){
  const ejecuciones=o.ejecuciones ?? []; if(!Array.isArray(ejecuciones)||ejecuciones.length>LIMITES.ejecuciones) fallo('Ejecuciones inválidas o excesivas');
  function calcular(a){if(!Array.isArray(a)||a.length>LIMITES.bloques)fallo('Algoritmo inválido');return bidones.ejecutar(a);}
  const actual=calcular(o.algoritmo_actual ?? []);
  const presentada=o.algoritmo_entregado==null?null:calcular(o.algoritmo_entregado);
  const verificar=(e,enCurso=false)=>{if(!objeto(e))fallo('Ejecución inválida');const r=calcular(e.algoritmo);const detenida=enCurso||e.detenida===true||e.completada===false; if(detenida){const n=Array.isArray(e.estados)?e.estados.length:0;if(n>LIMITES.estados_por_ejecucion)fallo('Demasiados estados');return {id:e.id??null,estado:enCurso?'en_curso':'detenida',estados_recalculados:r.estados.slice(0,n),simulacion_independiente:r,exito:null,diferencias:cotejar(e,{estados:r.estados.slice(0,n)},['estados'])};}return {id:e.id??null,estado:'verificado',resultado:r,diferencias:cotejar(e,{estados:r.estados,final:r.final,cumple:r.cumple},['estados','final','cumple'])};};
  return {algoritmo_actual:actual,algoritmo_presentado:presentada, ejecuciones:ejecuciones.map(e=>verificar(e)),ejecucion_en_curso:o.ejecucion_en_curso?verificar(o.ejecucion_en_curso,true):null};
}
function verificarBloques(o,slug){
  const motor=slug==='ape-robot-01'?robot:slug==='ape-ascensor-01'?ascensor:tanque;
  const etapas=slug==='ape-tanque-01'?{'1':o}:(o.etapas??{}); if(!objeto(etapas))fallo('Etapas inválidas');
  let total=0;const salida={};
  for(const [etapa,valor] of Object.entries(etapas)){
    const max=slug==='ape-robot-01'?4:slug==='ape-ascensor-01'?5:1;
    if(!/^[1-5]$/.test(etapa)||Number(etapa)>max||!objeto(valor))fallo('Etapa inválida');
    const lista=valor.ejecuciones??[];if(!Array.isArray(lista)||(total+=lista.length)>(slug==='ape-robot-01'?LIMITES.ejecuciones_robot:LIMITES.ejecuciones))fallo('Ejecuciones inválidas o excesivas');
    const comprobar=e=>estructura.validar(e,slug,Number(etapa),LIMITES);
    if(valor.primera_version!=null)comprobar(valor.primera_version);
    const resultados=lista.map(e=>{if(!objeto(e)||!objeto(e.resultado))fallo('Ejecución inválida');const validacion=comprobar(e.algoritmo);if(validacion.incompleto)return {id:e.id??null,estado:'no_ejecutable',motivo:'Algoritmo incompleto'};const clave=slug==='ape-robot-01'?e.resultado.escenario:e.resultado.caso;
      const tabla=slug==='ape-robot-01'?robot.escenarios:slug==='ape-ascensor-01'?ascensor.casos:tanque.casos;
      let personalizado;
      if(!Object.hasOwn(tabla,clave)){if(slug==='ape-tanque-01'&&clave==='PROPIO'&&Number.isSafeInteger(e.resultado.inicial)&&e.resultado.inicial>=0&&e.resultado.inicial<=100)personalizado=e.resultado.inicial;else if(slug==='ape-ascensor-01'&&etapa==='5'&&clave==='5PROPIO'&&objeto(e.resultado.inicial)&&Number.isInteger(e.resultado.inicial.inicial)&&e.resultado.inicial.inicial>=0&&e.resultado.inicial.inicial<=5&&Number.isSafeInteger(e.resultado.inicial.destino))personalizado={inicial:e.resultado.inicial.inicial,destino:e.resultado.inicial.destino};else fallo('Caso personalizado inválido');}
      else if(slug!=='ape-tanque-01'&&!clave.startsWith(etapa))fallo('Caso incompatible con etapa');
      const r=motor.ejecutar(e.algoritmo,clave,personalizado);const detenida=e.detenida===true;
      if(detenida){const observados=Array.isArray(e.estados_observados)?e.estados_observados:[];if(observados.length>LIMITES.estados_por_ejecucion)fallo('Demasiados estados');return {id:e.id??null,caso:clave,estado:'detenida',exito:null,estados_recalculados:r.estados.slice(0,observados.length),simulacion_independiente:r,diferencias:cotejar({estados:observados},{estados:r.estados.slice(0,observados.length)},['estados'])};}
      const estado=r.error?(/no termina/.test(r.error)?'limite_tecnico':'terminada_con_error'):'verificado';
      return {id:e.id??null,caso:clave,estado,resultado:r,diferencias:cotejar(e.resultado,r,['inicial','estados','final','error','exito','uso','salidas','eventos','operaciones','desborde'])};});
    const grupos=new Map();for(let i=0;i<resultados.length;i++){const r=resultados[i];if(r.estado!=='verificado'||!r.resultado.exito||(slug==='ape-robot-01'&&etapa==='2'&&!r.resultado.uso.repeticion_aporta))continue;const f=firma(lista[i].algoritmo);if(!grupos.has(f))grupos.set(f,new Set());grupos.get(f).add(r.caso);}
    const obligatorios=slug==='ape-tanque-01'?Object.keys(tanque.casos):Object.keys(slug==='ape-robot-01'?robot.escenarios:ascensor.casos).filter(k=>k.startsWith(etapa)&&(slug!=='ape-robot-01'||!/[DE]$/.test(k)));
    let enCurso=null;
    if(valor.ejecucion_en_curso){const e=valor.ejecucion_en_curso;if(!objeto(e))fallo('Ejecución en curso inválida');const v=comprobar(e.algoritmo);enCurso={estado:v.incompleto?'no_ejecutable':'en_curso',motivo:'El formato no conserva el caso de la ejecución en curso',exito:null};}
    salida[etapa]={ejecuciones:resultados,casos_obligatorios:obligatorios,misma_version_comprobada:[...grupos.values()].some(s=>obligatorios.every(k=>s.has(k))),workspace_conservado:valor.workspace!=null,algoritmo_actual:{estado:'no_disponible_en_formato_local'},ultima_version_ejecutada:lista.length?lista.length-1:null,ejecucion_en_curso:enCurso};
  } return salida;
}
function crearEntrega({entrega_id,contexto_declarado,original},autorizacion,{ahora=new Date()}={}){
  if(typeof entrega_id!=='string'||!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(entrega_id))fallo('Identificador de entrega inválido');
  if(!objeto(autorizacion)||!objeto(autorizacion.identidad))fallo('Contexto autorizado requerido');
  for(const k of ['estudiante_id','grupo_id','inscripcion_id'])if(!Number.isSafeInteger(autorizacion.identidad[k])||autorizacion.identidad[k]<1)fallo('Identidad autorizada inválida');
  if(contexto_declarado!=null&&!objeto(contexto_declarado))fallo('Identidad declarada inválida');
  if(contexto_declarado)for(const k of ['estudiante_id','grupo_id','inscripcion_id'])if(contexto_declarado[k]!=null&&contexto_declarado[k]!==autorizacion.identidad[k])fallo('Identidad inconsistente');
  const adaptado=adaptar(original);const slug=adaptado.actividad.slug;
  const resultados=slug==='ape-bidones-01'?verificarBidones(original):verificarBloques(original,slug);
  if(!(ahora instanceof Date)||Number.isNaN(ahora.valueOf()))fallo('Fecha de servidor inválida');
  return {contrato_version:1,entrega_id,actividad:adaptado.actividad,identidad_declarada:contexto_declarado??null,identidad_autorizada:JSON.parse(JSON.stringify(autorizacion.identidad)),declarado:adaptado.declarado,asignacion_docente:autorizacion.asignacion_docente??null,verificado_servidor:{version_validador:VERSION,resultados},recepcion:{fecha_servidor:ahora.toISOString()}};
}
module.exports={LIMITES,VERSION,soportados,adaptar,crearEntrega,validarFormatoBidones,validarFormatoBloques};
