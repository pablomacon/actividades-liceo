const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
test('mostrar la pantalla de trabajo redimensiona Blockly con el valor del boton',()=>{
 const fuente=fs.readFileSync('frontend/2026/cc7/ape/robot-recolector/script.js','utf8');
 const linea=fuente.split(/\r?\n/).find(x=>x.startsWith('function pantalla(n)'));
 assert.ok(linea,'existe el controlador de pantallas');
 const secciones=[1,2,3].map(n=>({id:`pantalla-${n}`,hidden:false}));let redimension=0;
 const ctx={document:{querySelectorAll:()=>secciones},workspace:{},Blockly:{svgResize:()=>redimension++},requestAnimationFrame:cb=>cb(),window:{scrollTo:()=>{}}};
 vm.runInNewContext(`${linea}\npantalla('2');`,ctx);
 assert.deepEqual(secciones.map(s=>s.hidden),[true,false,true]);
 assert.equal(redimension,1);
});

test('los controles que utiliza el script existen en la pagina',()=>{
 const html=fs.readFileSync('frontend/2026/cc7/ape/robot-recolector/index.html','utf8');
 const fuente=fs.readFileSync('frontend/2026/cc7/ape/robot-recolector/script.js','utf8');
 const ids=[...fuente.matchAll(/\$\('([^']+)'\)/g)].map(x=>x[1]);
 for(const id of new Set(ids)) assert.ok(html.includes(`id="${id}"`),`Falta id ${id}`);
});

test('las preguntas finales y la ficha reflejan la revision docente',()=>{
 const html=fs.readFileSync('frontend/2026/cc7/ape/robot-recolector/index.html','utf8');
 const ficha=fs.readFileSync('frontend/2026/cc7/ape/robot-recolector/ficha.html','utf8');
 const final=html.split('<section id="pantalla-3"')[1].split('</section>')[0];
 for(const texto of ['Imagin\u00e1 que el robot tiene que avanzar 50 casillas. \u00bfC\u00f3mo lo har\u00edas sin colocar 50 bloques de \u00abavanzar\u00bb?','Si no sab\u00e9s cu\u00e1ntas casillas tiene el camino, \u00bfc\u00f3mo puede saber el robot cu\u00e1ndo debe dejar de avanzar?','Explicalo con tus palabras. No necesit\u00e1s escribir c\u00f3digo.']) {assert.ok(final.includes(texto));assert.ok(ficha.includes(texto));}
 assert.equal((final.match(/<textarea/g)||[]).length,2);
 assert.ok(html.includes('id="oral"'));
 assert.ok(html.includes('data-pantalla="3">3. Revis'));
 assert.equal(html.includes('data-etapa="revision"'),false);
 const script=fs.readFileSync('frontend/2026/cc7/ape/robot-recolector/script.js','utf8');
 assert.ok(script.includes("actividad:'ape-robot-01',version:3"));
 assert.ok(script.includes('actual().ejecuciones.push(ejecucion)'));
 assert.ok(!script.includes("querySelector('[data-etapa]')"));
});

test('el logro en caminos multiples exige el mismo algoritmo en los tres',()=>{
 const fuente=fs.readFileSync('frontend/2026/cc7/ape/robot-recolector/script.js','utf8');
 const ini=fuente.indexOf('function etapaComprobada(numero) {');
 const fin=fuente.indexOf("$('etapa').onchange",ini);
 assert.ok(ini>=0&&fin>ini);
 const prueba=(camino,id,exito=true)=>({algoritmo:[{tipo:'avanzar',id}],resultado:{escenario:camino,exito}});
 const datos={etapas:{3:{ejecuciones:[prueba('3A','1'),prueba('3B','2')]}}};
 const ctx={datos};vm.createContext(ctx);vm.runInContext(fuente.slice(ini,fin),ctx);
 assert.equal(ctx.etapaComprobada(3),false);
 datos.etapas[3].ejecuciones.push(prueba('3C','3'));
 assert.equal(ctx.etapaComprobada(3),true);
 datos.etapas[3].ejecuciones[2].detenida=true;
 assert.equal(ctx.etapaComprobada(3),false);
});

test('mantiene visibles exitos previos y distingue la lista actual',()=>{
 const fuente=fs.readFileSync('frontend/2026/cc7/ape/robot-recolector/script.js','utf8');
 const inicio=fuente.indexOf('function actualizarCaminos(){'),fin=fuente.indexOf('function actualizarProgreso()',inicio);
 const mk=(camino,algoritmo)=>({resultado:{exito:true,escenario:camino},algoritmo});
 const actual=[{tipo:'avanzar',id:'actual'}],anterior=[{tipo:'recoger',id:'anterior'}];
 const botones=['3A','3B','3C'].map(camino=>({dataset:{camino},setAttribute(k,v){this[k]=v}}));
 const estado={textContent:''};
 const ctx={programa:()=>actual,datos:{etapas:{3:{ejecuciones:[mk('3A',anterior),mk('3B',anterior),mk('3C',actual)]}}},etapa:3,document:{querySelectorAll:()=>botones},$:()=>estado};
 vm.runInNewContext(fuente.slice(inicio,fin)+'\nactualizarCaminos();',ctx);
 assert.match(botones[0].textContent,/\u25c7/);assert.match(botones[1].textContent,/\u25c7/);assert.match(botones[2].textContent,/\u2713/);
 assert.match(estado.textContent,/misma lista/);
});
