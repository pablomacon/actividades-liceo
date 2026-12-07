const {test}=require('node:test');
const assert=require('node:assert/strict');
const editor=require('../frontend/shared/laboratorios/editor-secuencial.js');
const Reproductor=require('../frontend/shared/laboratorios/reproductor.js');
const ev=require('../frontend/shared/laboratorios/evidencias.js');
const motor=require('../frontend/2026/cc7/ape/bidones/bidones.js');
test('editor inserta, elimina y reordena sin mutar versiones anteriores',()=>{const original=['FILL_A','EMPTY_B'];const insertada=editor.insertar(original,1,'FILL_B',200);assert.deepEqual(insertada,['FILL_A','FILL_B','EMPTY_B']);assert.deepEqual(original,['FILL_A','EMPTY_B']);assert.deepEqual(editor.mover(insertada,1,0),['FILL_B','FILL_A','EMPTY_B']);assert.deepEqual(editor.eliminar(insertada,1),original);assert.throws(()=>editor.insertar(original,0,'FILL_B',2));});
test('el reproductor navega por la traza sin cambiar sus datos',()=>{const traza=motor.ejecutar(['FILL_A','POUR_A_B']).estados;const vista=[];const r=new Reproductor(i=>vista.push(i),()=>{});r.cargar(traza);r.avanzar();r.avanzar();r.retroceder();r.ajustar(350);r.detener();assert.equal(r.indice,1);assert.deepEqual(r.traza,traza);assert.deepEqual(vista,[0,1,2,1]);assert.deepEqual(traza[0],{a:0,b:0});});
test('evidencia exportada preserva historial y separa claves de identidad',()=>{const ejecucion={id:'uno',algoritmo:['FILL_A'],estados:[{a:0,b:0},{a:7,b:0}],final:{a:7,b:0},completada:true,cumple:false};const datos={respuestas:{datos:'agua',estrategia_actual:'prueba'},primeras:{estrategia_actual:'primera'},algoritmo:['FILL_B'],ejecuciones:[ejecucion],modalidad:'apoyo',modo:'aprendizaje',oral:true};const e=ev.exportar(datos,'ape-bidones-01');assert.equal(e.schema_version,3);assert.equal(e.respuestas_originales.datos,"agua");assert.equal(e.resultado.cumple_objetivo,false);assert.equal(e.analisis.estrategia_inicial,'primera');assert.deepEqual(e.algoritmo_actual,['FILL_B']);datos.ejecuciones[0].estados[1].a=0;assert.equal(e.ejecuciones[0].estados[1].a,7);assert.notEqual(ev.clave('x','1','1'),ev.clave('x','1','2'));});


