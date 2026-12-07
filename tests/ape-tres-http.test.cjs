'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),{randomUUID}=require('node:crypto');
const robot=require('../frontend/2026/cc7/ape/robot-recolector/robot.js');
const ascensor=require('../frontend/2026/cc7/ape/ascensor/ascensor.js');
const tanque=require('../frontend/2026/cc7/ape/tanque/tanque.js');
const base=process.env.APE_TEST_URL;
test('tres laboratorios: entrega, recálculo, permisos y reintento en PostgreSQL aislado',{skip:!base},async()=>{
  assert.equal(base,'http://127.0.0.1:3000');
  const request=async(path,options={})=>{const r=await fetch(base+path,options);return {status:r.status,body:await r.json()};};
  const login=await request('/api/test-sesion'),headers={'Content-Type':'application/json',Authorization:`Bearer ${login.body.token}`};
  const num=valor=>({tipo:'numero',valor}),agua={tipo:'variable',nombre:'agua'};
  const casos=[
    {actividad:'ape-robot-01',version:3,motor:robot,caso:'1A',programa:Array.from({length:6},()=>({tipo:'avanzar'}))},
    {actividad:'ape-ascensor-01',version:1,motor:ascensor,caso:'1A',programa:Array.from({length:4},()=>({tipo:'cambiar',variable:'piso_actual',valor:num(1)}))},
    {actividad:'ape-tanque-01',version:2,motor:tanque,caso:'B',programa:[{tipo:'cambiar',variable:'agua',valor:num(7)},{tipo:'mostrar',valor:agua},{tipo:'cambiar',variable:'agua',valor:num(3)},{tipo:'mostrar',valor:agua}]}
  ];
  for(const c of casos){
    const disponible=await request(`/api/ape-disponibilidad?estudiante_id=1&grupo_id=1&inscripcion_id=2&juego_slug=${c.actividad}`);assert.equal(disponible.body.puede_jugar,true,c.actividad);
    const sinHabilitar=await request(`/api/ape-disponibilidad?estudiante_id=4&grupo_id=1&inscripcion_id=4&juego_slug=${c.actividad}`);assert.equal(sinHabilitar.body.puede_jugar,false,c.actividad);
    const vacio={actividad:c.actividad,version:c.version,modalidad:'estandar',modo:'aprendizaje',oral:false,respuestas:{objetivo:'Prueba ficticia'}};
    if(c.actividad==='ape-tanque-01')Object.assign(vacio,{workspace:{},primera_version:null,ejecuciones:[]});else vacio.etapas={'1':{workspace:{},primera_version:null,ejecuciones:[]}};
    const ejecucion={algoritmo:c.programa,resultado:c.motor.ejecutar(c.programa,c.caso)};assert.equal(ejecucion.resultado.exito,true,c.actividad);
    const correcto=structuredClone(vacio),incorrecto=structuredClone(vacio);
    const insertar=(o,e)=>{const etapa=c.actividad==='ape-tanque-01'?o:o.etapas['1'];etapa.ejecuciones.push(e);etapa.primera_version=e.algoritmo;};
    insertar(correcto,ejecucion);insertar(incorrecto,{algoritmo:[],resultado:c.motor.ejecutar([],c.caso)});
    const send=body=>request('/api/ape-entregas',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
    for(const [nombre,original] of [['correcto',correcto],['incorrecto',incorrecto],['incompleto',vacio]]){
      const entrega={entrega_id:randomUUID(),estudiante_id:1,grupo_id:1,inscripcion_id:2,original},primera=await send(entrega);assert.equal(primera.status,200,`${c.actividad} ${nombre}`);
      const repetida=await send(entrega);assert.equal(repetida.body.recibo.estado,'repetida');
      const otra=structuredClone(entrega);otra.original.respuestas.objetivo='Cambiado';assert.equal((await send(otra)).status,409);
      assert.equal((await send({...entrega,entrega_id:randomUUID(),estudiante_id:2})).status,403);
      assert.equal((await send({...entrega,entrega_id:randomUUID(),estudiante_id:4,inscripcion_id:4})).status,403);
      const listado=await request('/api/docente-ape?grupo_id=1',{headers});const guardada=listado.body.entregas.find(e=>e.entrega_id===entrega.entrega_id);assert.ok(guardada);
      const verificada=guardada.contenido.verificado_servidor.resultados['1'];if(nombre==='correcto')assert.equal(verificada.ejecuciones[0].resultado.exito,true);if(nombre==='incorrecto')assert.equal(verificada.ejecuciones[0].resultado.exito,false);if(nombre==='incompleto')assert.equal(verificada.ejecuciones.length,0);
    }
  }
});
