(() => {
'use strict';
const $=id=>document.getElementById(id), copia=x=>JSON.parse(JSON.stringify(x));
const consignas={'1':'El robot tiene que llegar a su base. Construí una lista de acciones para llevarlo hasta allí.','2':'El camino ahora es más largo. Llevá el robot hasta su base sin escribir tantas veces la misma acción.','3':'El robot debe recoger todos los paquetes y llegar a su base. Los paquetes pueden cambiar de lugar. Construí un algoritmo que funcione aunque eso suceda.','4':'Ahora el robot no sabe cuánto mide el camino. Debe recoger todos los paquetes y detenerse antes de chocar contra la pared. Construí un solo algoritmo que funcione en los diferentes caminos.'};
Blockly.defineBlocksWithJsonArray([
 {type:'robot_avanzar',message0:'avanzar',previousStatement:null,nextStatement:null,colour:180},
 {type:'robot_recoger',message0:'recoger paquete',previousStatement:null,nextStatement:null,colour:180},
 {type:'robot_repetir',message0:'repetir %1 veces',args0:[{type:'field_number',name:'N',value:1,min:1,max:1000,precision:1}],message1:'hacer %1',args1:[{type:'input_statement',name:'DO'}],previousStatement:null,nextStatement:null,colour:270},
 {type:'robot_si',message0:'si %1',args0:[{type:'input_value',name:'COND',check:'Boolean'}],message1:'hacer %1',args1:[{type:'input_statement',name:'DO'}],previousStatement:null,nextStatement:null,colour:210},
 {type:'robot_mientras',message0:'mientras %1',args0:[{type:'input_value',name:'COND',check:'Boolean'}],message1:'hacer %1',args1:[{type:'input_statement',name:'DO'}],previousStatement:null,nextStatement:null,colour:270},
 {type:'robot_paquete',message0:'hay paquete aquí',output:'Boolean',colour:120},
 {type:'robot_libre',message0:'camino libre',output:'Boolean',colour:120}
]);
const tipos={1:['robot_avanzar'],2:['robot_avanzar','robot_repetir'],3:['robot_avanzar','robot_recoger','robot_repetir','robot_si','robot_paquete'],4:['robot_avanzar','robot_recoger','robot_repetir','robot_si','robot_mientras','robot_paquete','robot_libre']};
const caja=e=>({kind:'flyoutToolbox',contents:tipos[e].map(type=>({kind:'block',type}))});
const workspace=Blockly.inject('blockly',{toolbox:caja(1),trashcan:true,media:'../../../../shared/vendor/blockly-11.2.2/media/',sounds:false});
const datos={actividad:'ape-robot-01',version:3,modalidad:'estandar',modo:'aprendizaje',oral:false,respuestas:{},etapas:{}};
let etapa=1,ejecucion=null,traza=null,sucio=false,cambiando=false;
try{for(const nombre of ['localStorage','sessionStorage'])SesionLaboratorio.invalidarBorradores(window[nombre],datos.actividad);}catch(e){alert('No se pudieron eliminar datos antiguos de este laboratorio. Avisá al docente.');}
window.addEventListener('beforeunload',e=>{if(sucio){e.preventDefault();e.returnValue='';}});
function lista(primero){const out=[];for(let b=primero;b;b=b.getNextBlock()){const id=b.id;switch(b.type){case 'robot_avanzar':out.push({tipo:'avanzar',id});break;case 'robot_recoger':out.push({tipo:'recoger',id});break;case 'robot_repetir':out.push({tipo:'repetir',id,veces:Number(b.getFieldValue('N')),cuerpo:lista(b.getInputTargetBlock('DO'))});break;case 'robot_si':case 'robot_mientras':{const c=b.getInputTargetBlock('COND');if(!c)throw Error('Completá la condición del bloque.');out.push({tipo:b.type==='robot_si'?'si':'mientras',id,condicion:c.type==='robot_paquete'?'paquete':c.type==='robot_libre'?'libre':'desconocida',cuerpo:lista(b.getInputTargetBlock('DO'))});break;}default:throw Error('Hay un bloque que no se puede ejecutar.');}}return out;}
function programa(){const tops=workspace.getTopBlocks(true);if(tops.length!==1)throw Error('Uní tus bloques en una sola lista de acciones.');const algoritmo=lista(tops[0]);if(!algoritmo.length)throw Error('Agregá acciones antes de ejecutar.');MotorRobot.validar(algoritmo,etapa);return algoritmo;}
function actual(){return datos.etapas[etapa]||(datos.etapas[etapa]={workspace:null,primera_version:null,ejecuciones:[]});}
function guardarWorkspace(){actual().workspace=Blockly.serialization.workspaces.save(workspace);}
workspace.addChangeListener(e=>{if(!cambiando&&!e.isUiEvent){sucio=true;guardarWorkspace();actualizarCaminos();}});
if (typeof ResizeObserver !== 'undefined') { new ResizeObserver(()=>Blockly.svgResize(workspace)).observe($('blockly')); }
function pantalla(n){n=Number(n);document.querySelectorAll('[id^="pantalla-"]').forEach(el=>el.hidden=el.id!==`pantalla-${n}`);if(n===2)requestAnimationFrame(()=>Blockly.svgResize(workspace));window.scrollTo(0,0);}
document.querySelectorAll('[data-pantalla]').forEach(b=>b.onclick=()=>pantalla(b.dataset.pantalla));
document.querySelectorAll('[data-respuesta]').forEach(el=>el.oninput=()=>{datos.respuestas[el.dataset.respuesta]=el.value;sucio=true;});$('oral').onchange=()=>{datos.oral=$('oral').checked;sucio=true;};$('modalidad').onchange=()=>{datos.modalidad=$('modalidad').value;$('apoyo').hidden=datos.modalidad!=='apoyo';escenarios();sucio=true;};$('modo').onchange=()=>{datos.modo=$('modo').value;sucio=true;};
function escenarios(){const opciones=etapa<=2?['A']:etapa===3?['A','B','C']:datos.modalidad==='desafio'?['A','B','C','D','E']:['A','B','C'];$('escenario').replaceChildren();$('caminos').replaceChildren();$('caminos-grupo').hidden=opciones.length===1;for(const o of opciones){const opt=document.createElement('option');opt.value=etapa+o;opt.textContent=`Camino ${o}`;$('escenario').append(opt);if(opciones.length>1){const b=document.createElement('button');b.type='button';b.textContent=`Camino ${o}`;b.dataset.camino=etapa+o;b.onclick=()=>{if(ejecucion){alert('Detené la prueba antes de cambiar de camino.');return;}$('escenario').value=b.dataset.camino;seleccionarCamino();reiniciar();};$('caminos').append(b);}}seleccionarCamino();reiniciar();}
function seleccionarCamino(){document.querySelectorAll('#caminos button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.camino===$('escenario').value)));actualizarCaminos();}
function actualizarCaminos(){
  let firma=null;try{firma=JSON.stringify(programa(),(clave,valor)=>clave==='id'?undefined:valor);}catch(error){}
  const pruebas=datos.etapas[etapa]?.ejecuciones||[];
  let otrasVersiones=false;
  document.querySelectorAll('#caminos button').forEach(b=>{
    const exitos=pruebas.filter(p=>!p.detenida&&p.resultado.exito&&p.resultado.escenario===b.dataset.camino);
    const actual=firma!==null&&exitos.some(p=>JSON.stringify(p.algoritmo,(clave,valor)=>clave==='id'?undefined:valor)===firma);
    const anterior=!actual&&exitos.length>0;
    otrasVersiones ||= anterior;
    const nombre=`Camino ${b.dataset.camino.slice(1)}`;
    b.textContent=actual?`${nombre} ✓`:anterior?`${nombre} ◇`:nombre;
    b.setAttribute('aria-label',actual?`${nombre}, logrado con la lista actual`:anterior?`${nombre}, logrado con otra lista`:nombre);
  });
  $('estado-caminos').textContent=otrasVersiones?'✓ logrado con esta lista; ◇ logrado con otra lista. Para completar el desafío, la misma lista debe funcionar en A, B y C.':'✓ indica los caminos que funcionaron con esta lista. La misma lista debe funcionar en A, B y C.';
}
function actualizarProgreso(){const titulos=['','Llegá a la base','Un camino más largo','Recogé los paquetes','El camino cambia'];$('progreso').textContent=`Desafío ${etapa} de 4`;$('titulo-etapa').textContent=titulos[etapa];document.querySelectorAll('[data-ayuda-etapa]').forEach(el=>{el.hidden=Number(el.dataset.ayudaEtapa)>etapa;});$('etapa-anterior').hidden=etapa===1;const logrado=etapaComprobada(etapa);$('invitacion-logro').hidden=!logrado;$('continuar-incompleto').hidden=etapa===4||logrado;$('ir-revision').hidden=etapa!==4||logrado;$('etapa-siguiente').hidden=etapa===4;$('logro-final').hidden=etapa!==4;$('logro-intermedio').hidden=etapa===4;document.querySelectorAll('.pasos-desafio span').forEach((el,i)=>{el.classList.toggle('actual',i+1===etapa);el.classList.toggle('pasado',i+1<etapa);});}
function moverEtapa(destino){$('etapa').value=String(destino);$('etapa').onchange();}
$('etapa-anterior').onclick=()=>moverEtapa(etapa-1);$('etapa-siguiente').onclick=()=>moverEtapa(etapa+1);$('continuar-incompleto').onclick=()=>moverEtapa(etapa+1);
function etapaComprobada(numero) {
  const pruebas=datos.etapas[numero]?.ejecuciones||[];
  if(numero<3)return pruebas.some(e=>!e.detenida&&e.resultado.exito&&(numero!==2||e.resultado.uso.repeticion_aporta));
  const porAlgoritmo=new Map();
  for(const prueba of pruebas){
    if(prueba.detenida||!prueba.resultado.exito)continue;
    const firma=JSON.stringify(prueba.algoritmo,(clave,valor)=>clave==='id'?undefined:valor);
    if(!porAlgoritmo.has(firma))porAlgoritmo.set(firma,new Set());
    porAlgoritmo.get(firma).add(prueba.resultado.escenario);
  }
  return [...porAlgoritmo.values()].some(caminos=>['A','B','C'].every(letra=>caminos.has(`${numero}${letra}`)));
}
$('etapa').onchange=()=>{if(ejecucion){$('etapa').value=etapa;alert('Detené la prueba antes de cambiar de etapa.');return;}const anterior=etapa,proxima=Number($('etapa').value);if(proxima>anterior&&!etapaComprobada(anterior)&&!confirm('Todavía no hay una prueba correcta en esta etapa. ¿Querés continuar?')){$('etapa').value=etapa;return;}guardarWorkspace();let reutilizar=null;if(!datos.etapas[proxima]&&workspace.getAllBlocks(false).length){try{const p=programa();MotorRobot.validar(p,proxima);if(confirm('¿Querés conservar esta lista de bloques para la siguiente etapa?'))reutilizar=copia(actual().workspace);}catch(e){/* bloques incompatibles: se empieza sin ellos */}}etapa=proxima;cambiando=true;workspace.clear();workspace.updateToolbox(caja(etapa));const saved=actual().workspace||reutilizar;if(saved)Blockly.serialization.workspaces.load(saved,workspace);cambiando=false;$('consigna').textContent=consignas[etapa];escenarios();historial();guardarWorkspace();actualizarProgreso();requestAnimationFrame(()=>Blockly.svgResize(workspace));};
function pintar(i){const e=traza.estados[i],esc=MotorRobot.escenarios[traza.escenario],contenedor=$('camino');contenedor.replaceChildren();for(let p=0;p<=esc.fin+(esc.pared!==undefined?1:0);p++){const celda=document.createElement('div');celda.className='casilla'+(p===esc.pared?' pared':'');const simbolos=[];if(p===e.posicion)simbolos.push('🤖');if(e.paquetes.includes(p))simbolos.push('📦');if(p===esc.base)simbolos.push('🏠');if(p===esc.pared)simbolos.push('🧱');celda.textContent=simbolos.join(' ')||'·';const numero=document.createElement('small');numero.textContent=p===esc.pared?'Pared':`Casilla ${p}`;celda.append(numero);contenedor.append(celda);}$('estado').textContent=`Paquetes recogidos: ${e.recogidos}. Quedan ${e.paquetes.length}.`;$('accion').textContent=i===0?'Inicio':e.tipo==='avanzar'?'Avanzó':e.tipo==='recoger'?'Recogió un paquete':'Se detuvo';workspace.highlightBlock(e.bloque||null);controles();}
const reproductor=new Reproductor(pintar,()=>{if(ejecucion){actual().ejecuciones.push(ejecucion);ejecucion=null;historial();actualizarCaminos();actualizarProgreso();}workspace.setResizesEnabled(true);document.getElementById('blockly').inert=false;$('estado').textContent=RetroalimentacionAPE.robot(traza,MotorRobot.escenarios[traza.escenario],etapa);controles();});
function controles(){const activo=!!ejecucion,reproduciendo=!!reproductor.timer;$('ejecutar').hidden=activo;$('pausar').hidden=!activo||!reproduciendo;$('continuar').hidden=!activo||reproduciendo;$('detener').hidden=!activo;$('atras').hidden=reproduciendo||reproductor.indice===0;$('adelante').hidden=reproduciendo||reproductor.indice>=reproductor.traza.length-1;}
function cargar(resultado){traza=resultado;reproductor.cargar(resultado.estados);}
function reiniciar(){if(ejecucion)return;cargar(MotorRobot.ejecutar([],$('escenario').value));$('estado').textContent='El robot está listo.';}
$('escenario').onchange=reiniciar;$('reiniciar').onclick=reiniciar;
$('ejecutar').onclick=()=>{try{const algoritmo=programa(),resultado=MotorRobot.ejecutar(algoritmo,$('escenario').value),espacio=Blockly.serialization.workspaces.save(workspace);if(!actual().primera_version)actual().primera_version=copia(algoritmo);ejecucion={id:crypto.randomUUID(),fecha:new Date().toISOString(),algoritmo:copia(algoritmo),workspace:copia(espacio),resultado:copia(resultado)};sucio=true;cargar(resultado);workspace.setResizesEnabled(false);document.getElementById('blockly').inert=true;reproductor.iniciar();controles();}catch(e){$('estado').textContent=e.message;}};
$('pausar').onclick=()=>{reproductor.pausar();controles();};$('continuar').onclick=()=>{reproductor.continuar();controles();};$('atras').onclick=()=>reproductor.retroceder();$('adelante').onclick=()=>reproductor.avanzar();$('detener').onclick=()=>{if(!ejecucion)return;reproductor.detener();ejecucion.detenida=true;ejecucion.estados_observados=copia(traza.estados.slice(0,reproductor.indice+1));actual().ejecuciones.push(ejecucion);ejecucion=null;workspace.setResizesEnabled(true);document.getElementById('blockly').inert=false;$('estado').textContent='La prueba se detuvo.';historial();controles();};$('velocidad').onchange=()=>{reproductor.ajustar(Number($('velocidad').value));};
function historial(){const cont=$('historial');cont.replaceChildren();actual().ejecuciones.forEach((e,i)=>{const d=document.createElement('div');d.className='historial-item';const b=document.createElement('button');b.textContent=`Prueba ${i+1} · camino ${e.resultado.escenario} · ${e.detenida?'detenida':e.resultado.exito?'funcionó':'revisar'}`;b.disabled=!!ejecucion;b.onclick=()=>{if(ejecucion)return;const resultado=copia(e.resultado);if(e.detenida)resultado.estados=copia(e.estados_observados);cargar(resultado);$('estado').textContent='Usá los botones de paso para revisar la prueba.';};d.append(b);cont.append(d);});if(!actual().ejecuciones.length)cont.textContent='Todavía no hay pruebas.';}
$('exportar').onclick=()=>{guardarWorkspace();const blob=new Blob([JSON.stringify(datos,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='robot-evidencia-local.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
$('consigna').textContent=consignas[1];escenarios();historial();actualizarProgreso();pantalla(1);
APEIntegracion.iniciar({actividad:datos.actividad,instantanea:()=>{if(ejecucion)throw Error('Detené la prueba antes de entregar.');guardarWorkspace();return copia(datos);},confirmada:sinCambios=>{if(sinCambios)sucio=false;}});
})();

