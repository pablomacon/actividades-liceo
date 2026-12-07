const {test}=require('node:test'),a=require('node:assert/strict'),m=require('../frontend/2026/cc7/ape/ascensor/ascensor.js');
const n=v=>({tipo:'numero',valor:v}),v=nombre=>({tipo:'variable',nombre}),op=(operador,x,y)=>({tipo:'comparar',op:operador,a:x,b:y}),cambio=x=>({tipo:'cambiar',variable:'piso_actual',valor:n(x)}),texto=x=>({tipo:'mostrar',valor:{tipo:'texto',valor:x}}), rep=(veces,cuerpo)=>({tipo:'repetir',veces:n(veces),cuerpo});
test('movimientos, expresiones y reinicio',()=>{a.equal(m.ejecutar([cambio(1),cambio(1),cambio(1),cambio(1)],'1A').exito,true);a.match(m.ejecutar([cambio(2)],'1A').error,/más de un piso/);a.match(m.ejecutar([cambio(-1)],'1A').error,/salir/);const x=m.ejecutar([cambio(1)],'3B');a.equal(x.final.piso_actual,5);a.match(x.error,/salir/);a.equal(m.ejecutar([],'3A').final.piso_actual,1);const ar={tipo:'aritmetica',op:'-',a:n(2),b:n(1)};a.equal(m.ejecutar([{tipo:'cambiar',variable:'piso_actual',valor:ar}],'1A').final.piso_actual,1);});
test('destino protegido y mensajes',()=>{a.throws(()=>m.ejecutar([{tipo:'establecer',variable:'destino',valor:n(2)}],'2A'),/destino/);for(const c of ['4A','4B']){a.equal(m.ejecutar([texto('No existe')],c).exito,true);a.equal(m.ejecutar([],c).exito,false);}a.equal(m.ejecutar([texto('Llegó')],'5A').exito,true);a.equal(m.ejecutar([],'5A').exito,false);});
test('comparaciones, logica, seleccion e iteracion',()=>{const p=[{tipo:'si',condicion:{tipo:'logica',op:'y',a:op('>=',v('destino'),n(0)),b:op('<=',v('destino'),n(5))},cuerpo:[{tipo:'mientras',condicion:op('!=',v('piso_actual'),v('destino')),cuerpo:[{tipo:'si',condicion:op('<',v('piso_actual'),v('destino')),cuerpo:[cambio(1)],sino:[cambio(-1)]}]},texto('Listo')],sino:[texto('No existe')]}];for(const c of ['4A','4B','4C','5A','5B','5C','5D'])a.equal(m.ejecutar(p,c).exito,true,c);a.ok(m.ejecutar(p,'5B').eventos.length);});
test('bucles vacios y bloques invalidos',()=>{const r=m.ejecutar([{tipo:'mientras',condicion:op('==',n(0),n(0)),cuerpo:[]}],'2A');a.match(r.error,/no termina/);a.throws(()=>m.ejecutar([{tipo:'otro'}],'1A'),/desconocida/);});


test('no acepta moverse y volver cuando ya estaba en destino',()=>{const r=m.ejecutar([cambio(1),cambio(-1),texto('Llegó')],'5A');a.equal(r.final.piso_actual,3);a.equal(r.exito,false);});
test('comparaciones y operadores logicos cubren sus alternativas',()=>{for(const [operador,x,y] of [['==',1,1],['!=',1,2],['<',1,2],['>',2,1],['<=',1,1],['>=',1,1]]){const r=m.ejecutar([{tipo:'si',condicion:op(operador,n(x),n(y)),cuerpo:[texto('verdadero')]}],'4A');a.equal(r.salidas[0],'verdadero',operador);}for(const operador of ['y','o']){const condicion={tipo:'logica',op:operador,a:op('==',n(1),n(1)),b:op('==',n(1),n(1))};a.equal(m.ejecutar([{tipo:'si',condicion,cuerpo:[texto('sí')]}],'4A').salidas[0],'sí');}const no={tipo:'logica',op:'no',a:op('==',n(1),n(2))};a.equal(m.ejecutar([{tipo:'si',condicion:no,cuerpo:[texto('sí')]}],'4A').salidas[0],'sí');});

test('la lectura de variables alimenta salidas y las trazas no se alteran',()=>{const algoritmo=[{tipo:'mostrar',valor:v('piso_actual')},cambio(1),{tipo:'mostrar',valor:v('destino')}];const primera=m.ejecutar(algoritmo,'2A');a.deepEqual(primera.salidas,[0,2]);const estados=JSON.stringify(primera.estados);algoritmo.push(cambio(1));m.ejecutar(algoritmo,'2B');a.equal(JSON.stringify(primera.estados),estados);});
test('el mismo programa supera casos con varias entradas',()=>{const p=[{tipo:'mientras',condicion:op('<',v('piso_actual'),v('destino')),cuerpo:[cambio(1)]}];for(const c of ['2A','2B','2C'])a.equal(m.ejecutar(p,c).exito,true,c);});

test('dos estrategias con variables funcionan en los tres casos del desafio 3',()=>{
 const bucle=(comparador,delta)=>({tipo:'mientras',condicion:op(comparador,v('piso_actual'),v('destino')),cuerpo:[cambio(delta)]});
 const estrategia1=[bucle('<',1),bucle('>',-1)];
 const estrategia2=[{tipo:'si',condicion:op('<',v('piso_actual'),v('destino')),cuerpo:[bucle('<',1)],sino:[bucle('>',-1)]}];
 for(const caso of ['3A','3B','3C'])for(const p of [estrategia1,estrategia2])a.equal(m.ejecutar(p,caso).exito,true,caso);
 const r=m.ejecutar([cambio(-1)],'3B');a.equal(r.final.piso_actual,4);a.equal(r.error,null);
});
