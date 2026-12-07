(() => {
  'use strict';
  const $ = id => document.getElementById(id), cfg=LAB_CONFIG, E=EvidenciasLaboratorio;
  const etiquetas={FILL_A:'Llenar A',FILL_B:'Llenar B',EMPTY_A:'Vaciar A',EMPTY_B:'Vaciar B',POUR_A_B:'Pasar de A a B',POUR_B_A:'Pasar de B a A'};
  let datos=SesionLaboratorio.crear(), traza={algoritmo:[],estados:[{a:0,b:0}]}, enCurso=null, enRevision=false, posicionInsertar=null, trabajoSinEntregar=false;
  const integrado=new URLSearchParams(location.search).get('integrado')==='1';
  const api=cfg.apiBase || (['localhost','127.0.0.1'].includes(location.hostname)?'http://127.0.0.1:3000/api':'https://backend-actividades-liceo.vercel.app/api');
  let identidad=null, envioPendiente=null, versionTrabajo=0;
  function aviso(texto){$('guardado').textContent=texto;$('guardado').hidden=!texto;}
  let pudoLimpiar = true;
  for (const nombre of ['localStorage','sessionStorage']) {
    try { SesionLaboratorio.invalidarBorradores(window[nombre], cfg.actividad); }
    catch (error) { pudoLimpiar = false; }
  }
  if (!pudoLimpiar) aviso('No se pudieron borrar los trabajos antiguos de este dispositivo. Avisá al docente antes de usarlo para otra persona.');
  try {
    const configuracion=JSON.parse(localStorage.getItem('laboratorio:ape-bidones-01:config-desarrollo')||'null');
    if(configuracion){if(['apoyo','estandar','desafio'].includes(configuracion.modalidad)) datos.modalidad=configuracion.modalidad;if(['aprendizaje','acreditacion'].includes(configuracion.modo)) datos.modo=configuracion.modo;}
  } catch (error) { /* La configuración opcional no contiene trabajo del estudiante. */ }
  function guardar(){ trabajoSinEntregar=true; versionTrabajo++; }
  window.addEventListener('beforeunload', event => {
    if (!trabajoSinEntregar) return;
    event.preventDefault();
    event.returnValue = '';
  });
  function primeras(){for(const k of ['objetivo_nuevo','estrategia_nueva']) if(!(k in datos.primeras) && (datos.respuestas[k]||'').trim()) datos.primeras[k]=datos.respuestas[k];}
  function modo(){ $('oral').checked=!!datos.oral; $('apoyo').hidden=datos.modalidad!=='apoyo'; $('desafio').hidden=datos.modalidad!=='desafio'||!datos.ejecuciones.some(e=>e.completada&&e.cumple); }
  function pendientes(){const campos=['objetivo_nuevo','estrategia_nueva','que_hiciste','que_aprendiste'];const n=campos.filter(k=>!(datos.respuestas[k]||'').trim()).length;$('pendientes').textContent=n?`Hay ${n} respuestas pendientes. Podés volver a escribirlas cuando quieras.`:'Completaste las respuestas.';}
  document.querySelectorAll('[data-answer]').forEach(el=>{const k=el.dataset.answer;el.maxLength=cfg.maxTexto;el.value=datos.respuestas[k]||'';el.addEventListener('input',()=>{datos.respuestas[k]=el.value;pendientes();guardar();});el.addEventListener('blur',()=>{if(['objetivo_nuevo','estrategia_nueva'].includes(k)&&!(k in datos.primeras)&&el.value.trim()){datos.primeras[k]=el.value;guardar();}});});
  $('oral').onchange=()=>{datos.oral=$('oral').checked;guardar();};
  function pantalla(n){document.querySelectorAll('.pantalla').forEach((el,i)=>el.hidden=i+1!==n);document.querySelectorAll('[data-stage]').forEach(b=>{if(Number(b.dataset.stage)===n)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});if(n===3) actualizarUltimo();window.scrollTo(0,0);}
  document.querySelectorAll('[data-stage],[data-go]').forEach(b=>b.addEventListener('click',()=>pantalla(Number(b.dataset.stage||b.dataset.go))));
  function editor(){const lista=$('algoritmo');lista.replaceChildren();datos.algoritmo.forEach((op,i)=>{const li=document.createElement('li'), texto=document.createElement('span');li.dataset.indice=i;li.classList.toggle('insercion-seleccionada',i===posicionInsertar);texto.textContent=etiquetas[op];li.append(texto);for(const [nombre,simbolo,accion,deshabilitado] of [['Subir','↑',()=>cambiar(EditorSecuencial.mover(datos.algoritmo,i,i-1)),i===0],['Bajar','↓',()=>cambiar(EditorSecuencial.mover(datos.algoritmo,i,i+1)),i===datos.algoritmo.length-1],['Quitar','×',()=>cambiar(EditorSecuencial.eliminar(datos.algoritmo,i)),false],['Insertar antes','＋',()=>{posicionInsertar=i;editor();$('editor-msg').textContent=`Elegí una acción para colocar antes del paso ${i+1}.`;},false]]){const b=document.createElement('button');b.textContent=simbolo;b.type='button';b.title=`${nombre} ${etiquetas[op]}`;b.setAttribute('aria-label',`${nombre}: acción ${i+1}, ${etiquetas[op]}`);b.disabled=!!enCurso||deshabilitado;b.onclick=accion;li.append(b);}lista.append(li);});document.querySelectorAll('#operaciones button').forEach(b=>b.disabled=!!enCurso);$('limpiar').disabled=!!enCurso;$('cancelar-insercion').hidden=posicionInsertar===null;$('cancelar-insercion').disabled=!!enCurso;}
  function cambiar(lista){posicionInsertar=null;datos.algoritmo=lista;editor();guardar();}
  $('cancelar-insercion').onclick=()=>{posicionInsertar=null;editor();$('editor-msg').textContent='Inserción cancelada. Las acciones nuevas se agregan al final.';};
  for(const op of MotorBidones.instrucciones){const b=document.createElement('button');b.type='button';b.textContent=etiquetas[op];b.onclick=()=>{try{const p=posicionInsertar===null?datos.algoritmo.length:posicionInsertar;cambiar(EditorSecuencial.insertar(datos.algoritmo,p,op,cfg.maxInstrucciones));posicionInsertar=null;$('editor-msg').textContent='Acción agregada.';}catch(e){$('editor-msg').textContent='No se pueden agregar más acciones a esta lista.';}};$('operaciones').append(b);}
  $('limpiar').onclick=()=>{if(confirm('¿Limpiar la lista? Tus pruebas anteriores se conservarán.')){posicionInsertar=null;cambiar([]);}};
  function pintar(i){const e=traza.estados[i],op=traza.algoritmo[i-1];$('agua-a').style.height=`${e.a/7*100}%`;$('agua-b').style.height=`${e.b/4*100}%`;$('litros-a').textContent=`${e.a} litros`;$('litros-b').textContent=`${e.b} litros`;$('direccion').textContent=op==='POUR_A_B'?'→':op==='POUR_B_A'?'←':'';$('paso-actual').textContent=`Paso ${i} · ${op?etiquetas[op]:'Estado inicial'}`;document.querySelectorAll('#tabla tr').forEach((r,n)=>{r.classList.toggle('activo',n===i);r.hidden=!!enCurso&&n>i;});document.querySelectorAll('#algoritmo li').forEach((r,n)=>r.classList.toggle('activo',!!enCurso&&n===i-1));if(enCurso&&i>0){const p=traza.estados[i-1];$('mensaje').textContent=e.a===p.a&&e.b===p.b?'Esta acción no cambió el agua de los bidones.':`${etiquetas[op]}: A tiene ${e.a} litros y B tiene ${e.b} litros.`;}controles();}
  function tabla(){const cuerpo=$('tabla');cuerpo.replaceChildren();traza.estados.forEach((e,i)=>{const fila=document.createElement('tr');for(const v of [i,i?etiquetas[traza.algoritmo[i-1]]:'Estado inicial',e.a,e.b]){const td=document.createElement('td');td.textContent=v;fila.append(td);}cuerpo.append(fila);});}
  const reproductor=new Reproductor(pintar,()=>{if(enCurso)terminar(true);else{enRevision=false;controles();historial();$('mensaje').textContent='Terminó la reproducción de la prueba.';}});
  function cargar(t){traza=E.copia(t);tabla();reproductor.cargar(traza.estados);}
  function controles(){const activo=!!enCurso||enRevision, reproduciendo=!!reproductor.timer;$('ejecutar').hidden=activo;$('pausar').hidden=!activo||!reproduciendo;$('continuar').hidden=!activo||reproduciendo;$('detener').hidden=!activo;$('reiniciar').hidden=activo;$('atras').hidden=reproduciendo||reproductor.indice===0;$('adelante').hidden=reproduciendo||reproductor.indice>=traza.estados.length-1;}
  function resumen(e){if(!e)return 'Todavía no hay pruebas terminadas.';if(!e.completada)return `La última prueba se detuvo. A quedó con ${e.final.a} litros.`;return e.cumple?'¡Lo conseguiste! Hay exactamente 5 litros en el bidón A.':`Conseguiste ${e.final.a} litros en el bidón A. Necesitás conseguir 5. Revisá tus pasos y volvé a probar.`;}
  function actualizarUltimo(){$('ultimo-resultado').textContent=resumen(datos.ejecuciones.at(-1));}
  function terminar(completada){if(!enCurso)return;reproductor.detener();const i=reproductor.indice,estados=traza.estados.slice(0,i+1),final=estados.at(-1);const registro={id:enCurso.id,fecha:enCurso.fecha,algoritmo:[...traza.algoritmo],estado_inicial:{a:0,b:0},estados:E.copia(estados),final:{...final},cantidad_instrucciones:traza.algoritmo.length,completada,detenida:!completada,cumple:completada?final.a===5:null};datos.ejecuciones.push(registro);enCurso=null;traza.estados=estados;tabla();pintar(i);editor();historial();modo();guardar();$('mensaje').textContent=resumen(registro);}
  $('ejecutar').onclick=()=>{if(!datos.algoritmo.length){$('mensaje').textContent='Primero agregá acciones a tu lista.';return;}if(datos.ejecuciones.length>=cfg.maxEjecuciones){$('mensaje').textContent='No se pueden guardar más pruebas. Exportá tu trabajo antes de comenzar nuevamente.';return;}primeras();const algoritmo=[...datos.algoritmo],resultado=MotorBidones.ejecutar(algoritmo);enCurso={id:crypto.randomUUID(),fecha:new Date().toISOString()};cargar({algoritmo,estados:resultado.estados});editor();historial();reproductor.iniciar();controles();};
  $('pausar').onclick=()=>{reproductor.pausar();controles();};$('continuar').onclick=()=>{reproductor.continuar();controles();};$('detener').onclick=()=>{if(enCurso)terminar(false);else{reproductor.detener();enRevision=false;controles();historial();$('mensaje').textContent='Reproducción detenida; la prueba se conserva.';}};$('atras').onclick=()=>reproductor.retroceder();$('adelante').onclick=()=>reproductor.avanzar();$('reiniciar').onclick=()=>{cargar({algoritmo:[],estados:[{a:0,b:0}]});$('mensaje').textContent='Simulación reiniciada. Tu lista se conserva.';};$('velocidad').onchange=()=>{reproductor.ajustar(Number($('velocidad').value));controles();};
  function historial(){const cont=$('historial');cont.replaceChildren();if(!datos.ejecuciones.length){cont.textContent='Todavía no hay pruebas.';return;}datos.ejecuciones.forEach((e,i)=>{const art=document.createElement('article'),detalle=document.createElement('details'),summary=document.createElement('summary');summary.textContent=`Prueba ${i+1} · ${e.completada?'Terminada':'Detenida'} · A: ${e.final.a} L · B: ${e.final.b} L · ${e.cantidad_instrucciones} acciones`;const p=document.createElement('p');p.textContent=resumen(e);const sec=document.createElement('p');sec.className='hist-secuencia';sec.textContent='Acciones: '+e.algoritmo.map(op=>etiquetas[op]).join(' → ');const b=document.createElement('button');b.textContent='Ver los pasos';b.disabled=!!enCurso||enRevision;b.onclick=()=>{cargar({algoritmo:e.algoritmo,estados:e.estados});$('mensaje').textContent=`Prueba ${i+1}: usá los botones de paso para recorrerla.`;};const play=document.createElement('button');play.textContent='Reproducir';play.disabled=!!enCurso||enRevision;play.onclick=()=>{cargar({algoritmo:e.algoritmo,estados:e.estados});enRevision=true;reproductor.iniciar();controles();historial();};detalle.append(summary,p,sec,b,play);art.append(detalle);cont.append(art);});}
  function evidenciaActual(){primeras();const evidencia=E.exportar(datos,cfg.actividad);if(enCurso)evidencia.ejecucion_en_curso={algoritmo:[...traza.algoritmo],estados:E.copia(traza.estados.slice(0,reproductor.indice+1)),fecha:enCurso.fecha};return evidencia;}
  $('exportar').onclick=async()=>{try{
    if(!integrado){const blob=new Blob([JSON.stringify(evidenciaActual(),null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='evidencia-bidones-local.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);return;}
    if(!identidad)return aviso('Primero seleccioná tu grupo y tu nombre.');
    if(!envioPendiente)envioPendiente={body:JSON.stringify({...identidad,entrega_id:crypto.randomUUID(),original:evidenciaActual()}),version:versionTrabajo};
    $('exportar').disabled=true;
    const respuesta=await fetch(`${api}/ape-entregas`,{method:'POST',headers:{'Content-Type':'application/json'},body:envioPendiente.body});
    const resultado=await respuesta.json().catch(()=>({}));
    if(!respuesta.ok||!resultado.ok){if(respuesta.status===400)envioPendiente=null;throw new Error(resultado.error||'No se confirmó la entrega.');}
    trabajoSinEntregar=versionTrabajo!==envioPendiente.version;envioPendiente=null;
    aviso(trabajoSinEntregar?'Entrega confirmada. Los cambios posteriores siguen sin entregar.':'Entrega confirmada.');
  }catch(e){aviso((e instanceof TypeError?'No se pudo conectar con el servidor.':e.message||'No se pudo conectar.')+' Mantené la página abierta y reintentá la entrega.');}finally{$('exportar').disabled=false;}};
  if(integrado){
    const entrada=$('identificacion-ape'),nav=document.querySelector('.etapas'),nota=document.querySelector('.header-note');
    entrada.hidden=false;nav.hidden=true;document.querySelectorAll('.pantalla').forEach(x=>x.hidden=true);nota.textContent='Tu trabajo se conserva mientras la página esté abierta.';$('exportar').textContent='Entregar actividad';
    const estado=$('ape-estado'),grupo=$('ape-grupo'),estudiante=$('ape-estudiante');
    const consultar=async url=>{const r=await fetch(url);if(!r.ok)throw new Error('No se pudo consultar el servidor.');return r.json();};
    consultar(`${api}/grupos`).then(grupos=>{grupos.forEach(g=>grupo.add(new Option(g.nombre,g.id)));}).catch(e=>estado.textContent=e.message);
    grupo.onchange=async()=>{estudiante.replaceChildren(new Option('Elegí un estudiante',''));if(!grupo.value)return;try{const personas=await consultar(`${api}/estudiantes?grupo_id=${encodeURIComponent(grupo.value)}`);personas.forEach(p=>{const o=new Option(p.nombre_completo,p.id);o.dataset.inscripcion=p.inscripcion_id;estudiante.add(o);});}catch(e){estado.textContent=e.message;}};
    $('ape-ingresar').onclick=async()=>{const opcion=estudiante.selectedOptions[0];if(!grupo.value||!estudiante.value||!opcion?.dataset.inscripcion){estado.textContent='Seleccioná grupo y estudiante.';return;}const seleccion={grupo_id:Number(grupo.value),estudiante_id:Number(estudiante.value),inscripcion_id:Number(opcion.dataset.inscripcion)};try{const p=new URLSearchParams({...seleccion,juego_slug:cfg.actividad});const r=await consultar(`${api}/ape-disponibilidad?${p}`);if(!r.puede_jugar){estado.textContent='La actividad no está disponible. Consultá al docente.';return;}identidad=seleccion;entrada.hidden=true;nav.hidden=false;pantalla(1);}catch(e){estado.textContent=e.message;}};
  }
  modo();pendientes();editor();historial();cargar(traza);controles();if(!integrado)pantalla(1);
})();


