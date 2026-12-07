/* Modelo e intérprete controlado del robot; no ejecuta código del estudiante. */
(function(root, factory){const api=factory();if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.MotorRobot=api;})(globalThis,function(){
'use strict';
const escenarios=Object.freeze({
 '1A':{fin:6,base:6,paquetes:[]},'2A':{fin:10,base:10,paquetes:[]},
 '3A':{fin:10,base:10,paquetes:[2,5,8]},'3B':{fin:10,base:10,paquetes:[1,4,9]},'3C':{fin:10,base:10,paquetes:[3,6,7]},
 '4A':{fin:8,pared:9,paquetes:[2,4,8]},'4B':{fin:5,pared:6,paquetes:[1,3,5]},'4C':{fin:9,pared:10,paquetes:[2,6,7,9]},
 '4D':{fin:5,pared:6,paquetes:[]},'4E':{fin:5,pared:6,paquetes:[0,3,5]}
});
const limite=5000, maxBloques=300, profundidadMaxima=20;
function validar(lista,etapa,nivel=0,contador={n:0}){if(!Array.isArray(lista)||nivel>profundidadMaxima)throw Error('Algoritmo inválido');for(const b of lista){if(!b||typeof b!=='object'||++contador.n>maxBloques)throw Error('Algoritmo inválido');if(b.tipo==='avanzar')continue;if(b.tipo==='recoger'&&etapa>=3)continue;if(b.tipo==='repetir'&&etapa>=2){if(!Number.isInteger(b.veces)||b.veces<1||b.veces>1000)throw Error('Cantidad inválida');validar(b.cuerpo,etapa,nivel+1,contador);continue;}if((b.tipo==='si'&&etapa>=3)||(b.tipo==='mientras'&&etapa>=4)){if(!['paquete','libre'].includes(b.condicion)|| (b.condicion==='libre'&&etapa<4))throw Error('Condición inválida');validar(b.cuerpo,etapa,nivel+1,contador);continue;}throw Error('Instrucción inválida');}}
function ejecutar(algoritmo,clave){const escenario=escenarios[clave];if(!escenario)throw Error('Escenario inválido');const etapa=Number(clave[0]);validar(algoritmo,etapa);let posicion=0,paquetes=new Set(escenario.paquetes),recogidos=0,operaciones=0,error=null;const uso={repeticion:false,repeticion_aporta:false,seleccion:false,mientras:false};const traza=[];
function estado(tipo,bloque){traza.push({posicion,paquetes:[...paquetes].sort((a,b)=>a-b),recogidos,tipo,bloque:bloque||null});}
function contar(){if(++operaciones>limite){error='El robot sigue ejecutando instrucciones y no termina. Revisá tu algoritmo';return false;}return true;}
function condicion(c){return c==='paquete'?paquetes.has(posicion):posicion<escenario.fin;}
function correr(lista){for(const b of lista){if(error||!contar())return;if(b.tipo==='avanzar'){if(posicion>=escenario.fin){error=escenario.pared!==undefined?'El robot intentó avanzar contra una pared.':'El robot intentó salir del camino.';estado('error',b.id);return;}posicion++;estado('avanzar',b.id);}else if(b.tipo==='recoger'){if(!paquetes.has(posicion)){error='El robot intentó recoger un paquete donde no había ninguno.';estado('error',b.id);return;}paquetes.delete(posicion);recogidos++;estado('recoger',b.id);}else if(b.tipo==='repetir'){let vueltasConAvance=0;for(let i=0;i<b.veces&&!error;i++){if(!contar())return;uso.repeticion=true;const antes=posicion;correr(b.cuerpo);if(posicion>antes&&++vueltasConAvance>=2)uso.repeticion_aporta=true;}}else if(b.tipo==='si'){if(!contar())return;uso.seleccion=true;if(condicion(b.condicion))correr(b.cuerpo);}else if(b.tipo==='mientras'){uso.mientras=true;while(!error){if(!contar())return;if(!condicion(b.condicion))break;correr(b.cuerpo);}}}}
estado('inicio');correr(algoritmo);const exito=!error&&posicion===escenario.fin&&paquetes.size===0;return {escenario:clave,estados:traza,final:traza.at(-1),error,exito,uso,operaciones};}
return {escenarios,validar,ejecutar,limite};
});
