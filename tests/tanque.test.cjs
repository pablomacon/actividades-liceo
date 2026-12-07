const {test}=require('node:test'),a=require('node:assert/strict'),m=require('../frontend/2026/cc7/ape/tanque/tanque.js');
const n=valor=>({tipo:'numero',valor}),v={tipo:'variable',nombre:'agua'},op=(o,x,y)=>({tipo:'comparar',op:o,a:x,b:y}),c=valor=>({tipo:'cambiar',variable:'agua',valor:n(valor)}),show=valor=>({tipo:'mostrar',valor}),set=valor=>({tipo:'establecer',variable:'agua',valor:n(valor)});
test('los cuatro valores iniciales se conservan',()=>{for(const [id,valor] of Object.entries({A:65,B:90,C:99,D:100}))a.equal(m.ejecutar([],id).inicial,valor);});
test('reglas de bomba, desborde y cambios inválidos',()=>{a.equal(m.ejecutar([c(7)],'A').final.agua,72);a.equal(m.ejecutar([c(1)],'C').final.agua,100);a.match(m.ejecutar([c(2)],'C').error,/desbordó/);a.equal(m.ejecutar([c(2)],'C').final.agua,101);a.match(m.ejecutar([set(100)],'A').error,/bomba/);a.match(m.ejecutar([c(-1)],'A').error,/disminuyó/);a.match(m.ejecutar([c(3)],'A').error,/bomba/);a.equal(m.ejecutar([],'D').exito,true);});
test('salida posterior a cada llenado',()=>{let r=m.ejecutar([c(7),show(v),c(3),show(v)],'B');a.equal(r.exito,true);a.deepEqual(r.salidas,[97,100]);r=m.ejecutar([c(7),c(3),show(v)],'B');a.equal(r.resultado_final_correcto,true);a.equal(r.salidas_requeridas,false);});
test('la proteccion tecnica rechaza operaciones sobre datos iniciales fuera de rango',()=>{for(const valor of [110,-5]){a.match(m.ejecutar([c(7)],'PROPIO',valor).error,/dato inicial incorrecto/);}});
test('dos estrategias superan los cuatro casos sin operadores logicos',()=>{
 const ar={tipo:'aritmetica',op:'-',a:n(100),b:v};
 const paso={tipo:'si',condicion:op('>=',ar,n(7)),cuerpo:[c(7)],sino:[{tipo:'establecer',variable:'agua',valor:n(100)}]};
 const estrategia1=[{tipo:'mientras',condicion:op('<',v,n(100)),cuerpo:[paso,show(v)]}];
 const paso2={tipo:'si',condicion:op('>',ar,n(7)),cuerpo:[c(7)],sino:[{tipo:'cambiar',variable:'agua',valor:ar}]};
 const estrategia2=[{tipo:'mientras',condicion:op('!=',v,n(100)),cuerpo:[paso2,show(v)]}];
 for(const id of ['A','B','C','D'])for(const p of [estrategia1,estrategia2])a.equal(m.ejecutar(p,id).exito,true,id);
});
test('limita bucles y no muta pruebas previas',()=>{const r=m.ejecutar([{tipo:'mientras',condicion:op('==',n(1),n(1)),cuerpo:[]}],'D');a.match(r.error,/no termina/);const p=[c(7)],x=m.ejecutar(p,'A'),antes=JSON.stringify(x);p.push(c(7));m.ejecutar(p,'A');a.equal(JSON.stringify(x),antes);});
