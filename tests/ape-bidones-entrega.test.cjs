'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const sesiones=require('../frontend/shared/laboratorios/sesion.js');
const evidencias=require('../frontend/shared/laboratorios/evidencias.js');
const contratos=require('../backend/ape/contratos.cjs');
const identidad={estudiante_id:1,grupo_id:2,inscripcion_id:3};
const crear=original=>contratos.crearEntrega({entrega_id:'f7b53d3e-7f79-4f69-bfc2-00aacdee6fb1',original},{identidad});
test('evidencia incompleta auténtica se acepta y se recalcula sin acreditar',()=>{
  const original=evidencias.exportar(sesiones.crear(),'ape-bidones-01');
  contratos.validarFormatoBidones(original);
  const recibido=crear(original);
  assert.equal(recibido.verificado_servidor.resultados.algoritmo_presentado.cumple,false);
  assert.deepEqual(recibido.declarado.contenido_original,original);
});
test('el servidor recalcula la lista entregada aunque el cliente declare éxito',()=>{
  const original=evidencias.exportar(sesiones.crear(),'ape-bidones-01');
  original.algoritmo_actual=['FILL_A'];original.algoritmo_entregado=['FILL_A'];original.resultado.cumple_objetivo=true;
  contratos.validarFormatoBidones(original);
  const recibido=crear(original);
  assert.equal(recibido.verificado_servidor.resultados.algoritmo_presentado.cumple,false);
  assert.equal(recibido.declarado.contenido_original.resultado.cumple_objetivo,true);
});
test('rechaza evidencia malformada sin rechazar respuestas vacías',()=>{
  const original=evidencias.exportar(sesiones.crear(),'ape-bidones-01');
  original.preguntas_finales.que_hiciste={texto:'incorrecto'};
  assert.throws(()=>contratos.validarFormatoBidones(original),/Respuesta inválida/);
  original.preguntas_finales.que_hiciste='';original.algoritmo_entregado=['NO_EXISTE'];
  assert.throws(()=>crear(original),/Instrucción inválida/);
});
