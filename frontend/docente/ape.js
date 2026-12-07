(() => {
  'use strict';
  const $=id=>document.getElementById(id), grupo=$('ape-grupo-docente'), mensaje=$('ape-mensaje');
  const base=['localhost','127.0.0.1'].includes(location.hostname)?'http://127.0.0.1:3000/api':'https://backend-actividades-liceo.vercel.app/api';
  const crear=(tag,texto)=>{const e=document.createElement(tag);if(texto!=null)e.textContent=texto;return e;};
  let datos={juegos:[],estudiantes:[],habilitaciones:[],entregas:[]};
  async function pedir(url,opciones={}){const r=await fetch(base+url,{...opciones,headers:{'Content-Type':'application/json',Authorization:`Bearer ${localStorage.getItem('docente_token')||''}`}});const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||'No se pudo consultar APE.');return d;}
  function mostrarEntrega(item){
    const detalle=crear('details'),titulo=crear('summary',`${item.nombre_completo} · ${item.grupo||''} · ${item.titulo} · ${new Date(item.fecha).toLocaleString('es-UY')} · entrega ${item.numero_entrega}`);detalle.append(titulo);
    const original=item.contenido?.declarado?.contenido_original||{}, verificado=item.contenido?.verificado_servidor?.resultados||{};
    const agregar=(nombre,valor)=>{detalle.append(crear('h4',nombre),crear('p',valor||'Sin respuesta'));};
    if(item.slug!=='ape-bidones-01'){
      const etiquetas={objetivo:'Objetivo',estrategia:'Estrategia inicial',informacion:'Información necesaria',avanzar_50_casillas:'Avanzar 50 casillas',detener_camino_desconocido:'Camino desconocido',recorrido:'Recorrido del ascensor',validacion:'Piso solicitado',noventa_y_seis:'Tanque con 96 litros',tanque_lleno:'Tanque lleno',desafio_explicacion:'Explicación de desafío'};
      detalle.append(crear('h4','Respuestas declaradas'));
      for(const [k,v] of Object.entries(original.respuestas||{}))detalle.append(crear('p',`${etiquetas[k]||k}: ${v||'Sin respuesta'}`));
      agregar('Explicación oral declarada',original.oral?'Sí':'No');
      const etapas=item.slug==='ape-tanque-01'?{'1':original}:(original.etapas||{});
      function programa(xs){if(!Array.isArray(xs))return 'Sin algoritmo ejecutable';return xs.map(n=>{if(!n)return 'bloque incompleto';const campo=n.variable||'',valor=n.valor?.valor??n.veces?.valor??n.veces??'',cond=n.condicion?.op||n.condicion||'';return `${n.tipo||'bloque'} ${campo} ${typeof valor==='object'?'expresión':valor} ${typeof cond==='object'?'condición':cond}${Array.isArray(n.cuerpo)?' { '+programa(n.cuerpo)+' }':''}${Array.isArray(n.sino)?' si no { '+programa(n.sino)+' }':''}`.trim();}).join(' → ')||'Sin acciones';}
      function bloques(espacio){const raices=espacio?.blocks?.blocks;if(!Array.isArray(raices)||!raices.length)return 'Sin bloques';let n=0;function recorrer(b,profundidad){if(!b||typeof b!=='object'||profundidad>30||++n>300)return '[límite de visualización]';const nombre=String(b.type||'bloque').replace(/^(robot|asc|tanque)_/,'').replaceAll('_',' '),campos=Object.values(b.fields||{}).filter(x=>typeof x==='string'||typeof x==='number').join(' '),entradas=Object.entries(b.inputs||{}).map(([k,v])=>`${k}: ${recorrer(v?.block||v?.shadow,profundidad+1)}`).join('; ');return nombre+(campos?' '+campos:'')+(entradas?' ('+entradas+')':'')+(b.next?.block?' → '+recorrer(b.next.block,profundidad+1):'');}return raices.map(b=>recorrer(b,0)).join(' | ');}
      for(const [etapa,d] of Object.entries(etapas)){detalle.append(crear('h4',item.slug==='ape-tanque-01'?'Actividad':'Desafío '+etapa));const comprobado=verificado[etapa]||{};detalle.append(crear('p',`Bloques actuales declarados: ${bloques(d.workspace)}. El servidor solo recalcula programas que se ejecutaron.`));
        (d.ejecuciones||[]).forEach((e,i)=>{const v=comprobado.ejecuciones?.[i]||{},r=v.resultado||{},declarado=e.resultado||{};detalle.append(crear('p',`Prueba ${i+1} · Caso declarado: ${declarado.caso||declarado.escenario||'sin caso'} · Programa: ${programa(e.algoritmo)}`),crear('p',`Declarado: ${e.detenida?'detenida':declarado.exito?'funcionó':'no funcionó'}${declarado.error?' · '+declarado.error:''}. Verificado: ${v.estado||'sin verificar'}${r.exito===true?' · funcionó':r.exito===false?' · no funcionó':''}${r.error?' · '+r.error:''}${v.diferencias?.length?' · Diferencias: '+v.diferencias.join(', '):''}.`));});
        detalle.append(crear('p',`Casos obligatorios: ${(comprobado.casos_obligatorios||[]).join(', ')||'—'}. Misma versión comprobada: ${comprobado.misma_version_comprobada?'sí':'no'}.`));}
      return detalle;
    }
    agregar('Primera respuesta: ¿qué tenés que conseguir?',original.preguntas_revisadas?.objetivo_inicial);agregar('Primera respuesta: ¿cómo pensás hacerlo?',original.preguntas_revisadas?.estrategia_inicial);
    agregar('Respuesta actual: ¿qué tenés que conseguir?',original.preguntas_revisadas?.objetivo);agregar('Respuesta actual: ¿cómo pensás hacerlo?',original.preguntas_revisadas?.estrategia);
    const nombres={FILL_A:'Llenar A',FILL_B:'Llenar B',EMPTY_A:'Vaciar A',EMPTY_B:'Vaciar B',POUR_A_B:'Pasar de A a B',POUR_B_A:'Pasar de B a A'};
    agregar('Algoritmo entregado',(original.algoritmo_entregado||[]).map(x=>nombres[x]||x).join(' → '));
    const actual=verificado.algoritmo_presentado;agregar('Simulación de la lista entregada',actual?`A: ${actual.final.a} L; B: ${actual.final.b} L. ${actual.cumple?'Cumple el objetivo':'No cumple el objetivo'}.`:'Sin algoritmo');
    detalle.append(crear('h4','Historial de pruebas'));
    (verificado.ejecuciones||[]).forEach((e,i)=>{const p=crear('p',`Prueba ${i+1} · ${e.estado}`);const estados=e.resultado?.estados||e.estados_recalculados||[],acciones=original.ejecuciones?.[i]?.algoritmo||[];p.append(crear('span',' · Acciones: '+acciones.map(x=>nombres[x]||x).join(' → ')),crear('br'),crear('span','Estados recalculados: '+estados.map(s=>`A ${s.a}, B ${s.b}`).join(' → ')));if(e.diferencias?.length)p.append(crear('span',' · Diferencias detectadas: '+e.diferencias.join(', ')));detalle.append(p);});
    agregar('¿Qué hiciste?',original.preguntas_finales?.que_hiciste);agregar('¿Qué aprendiste?',original.preguntas_finales?.que_aprendiste);agregar('Explicación oral declarada',original.explicacion_oral?'Sí':'No');
    return detalle;
  }
  function pintar(){
    const cab=$('ape-encabezado'),cuerpo=$('ape-matriz'),labs=$('ape-seleccion-labs');cab.replaceChildren();cuerpo.replaceChildren();labs.replaceChildren();$('ape-todos-labs').checked=false;
    const tr=crear('tr');tr.append(crear('th','Seleccionar estudiante'));datos.juegos.forEach(j=>tr.append(crear('th',j.titulo)));cab.append(tr);
    datos.juegos.forEach(j=>{const l=crear('label'),c=crear('input');c.type='checkbox';c.value=j.id;c.dataset.apeJuego='1';l.append(c,document.createTextNode(' '+j.titulo+' '));labs.append(l);});
    datos.estudiantes.forEach(e=>{const fila=crear('tr'),celda=crear('td'),check=crear('input');check.type='checkbox';check.value=e.inscripcion_id;check.dataset.apeInscripcion='1';check.setAttribute('aria-label',`Seleccionar ${e.nombre_completo}`);celda.append(check,document.createTextNode(' '+e.nombre_completo));fila.append(celda);datos.juegos.forEach(j=>{const h=datos.habilitaciones.find(x=>String(x.inscripcion_id)===String(e.inscripcion_id)&&String(x.juego_id)===String(j.id));fila.append(crear('td',`${h?.habilitado?'Habilitada':'Cerrada'}${h?.entregas_adicionales?' · +'+h.entregas_adicionales+' entregas':''}`));});cuerpo.append(fila);});
    $('ape-entregas').replaceChildren(...datos.entregas.map(mostrarEntrega));
  }
  async function cargar(){try{const d=await pedir(`/docente-ape?grupo_id=${encodeURIComponent(grupo.value)}`);if(grupo.options.length===1)d.grupos.forEach(g=>grupo.add(new Option(g.nombre,g.id)));datos=d;pintar();mensaje.textContent='Datos actualizados.';}catch(e){mensaje.textContent=e.message;}}
  document.querySelectorAll('[data-ape-accion]').forEach(b=>b.addEventListener('click',async()=>{const inscripciones=[...document.querySelectorAll('[data-ape-inscripcion]:checked')].map(x=>Number(x.value)),juegos=[...document.querySelectorAll('[data-ape-juego]:checked')].map(x=>Number(x.value));if(!inscripciones.length||!juegos.length){mensaje.textContent='Seleccioná estudiantes y actividades.';return;}b.disabled=true;try{await pedir('/docente-ape',{method:'POST',body:JSON.stringify({inscripciones,juegos,accion:b.dataset.apeAccion})});await cargar();}catch(e){mensaje.textContent=e.message;}finally{b.disabled=false;}}));
  $('ape-todos-labs').addEventListener('change',e=>document.querySelectorAll('[data-ape-juego]').forEach(x=>x.checked=e.target.checked));
  grupo.addEventListener('change',cargar);$('ape-actualizar').addEventListener('click',cargar);cargar();
})();
