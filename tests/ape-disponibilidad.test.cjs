'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
process.env.DATABASE_URL ||= 'postgresql://sintetico:sintetico@localhost/sintetico';
async function handlerCon(rows,captura){const {crearConsultaDisponibilidad}=await import('../backend/ape/handlers/disponibilidad.js');return crearConsultaDisponibilidad(async(strings,...values)=>{captura.push({sql:strings.join('?'),values});return rows;});}
function respuesta(){return {headers:{},setHeader(k,v){this.headers[k]=v;},status(n){this.code=n;return this;},json(x){this.body=x;return this;}};}
const query={estudiante_id:'1',grupo_id:'2',inscripcion_id:'3',juego_slug:'ape-bidones-01'};
test('disponibilidad usa identidad y exige habilitación explícita en la consulta simulada',async()=>{const llamadas=[],handler=await handlerCon([{disponible:true,entregas:0,limite:1}],llamadas),res=respuesta();await handler({method:'GET',query},res);assert.equal(res.body.puede_jugar,true);assert.match(llamadas[0].sql,/i\.estudiante_id=\?/);assert.match(llamadas[0].sql,/i\.grupo_id=\?/);assert.match(llamadas[0].sql,/h\.habilitado/);assert.deepEqual(llamadas[0].values,['ape-bidones-01',3,1,2]);});
test('disponibilidad simulada cierra si falta habilitación o se alcanzó límite',async()=>{for(const rows of [[],[{disponible:false,entregas:0,limite:1}],[{disponible:true,entregas:1,limite:1}]]){const handler=await handlerCon(rows,[]),res=respuesta();await handler({method:'GET',query},res);assert.equal(res.body.puede_jugar,false);}});
