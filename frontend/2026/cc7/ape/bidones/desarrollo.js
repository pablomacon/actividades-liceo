(() => {
  const key='laboratorio:ape-bidones-01:config-desarrollo', $=id=>document.getElementById(id);
  try {const c=JSON.parse(localStorage.getItem(key)||'{}');$('modalidad').value=c.modalidad||'estandar';$('modo').value=c.modo||'aprendizaje';} catch(e) {$('estado').textContent='No se pudo leer la configuración local.';}
  $('guardar').onclick=()=>{try{localStorage.setItem(key,JSON.stringify({modalidad:$('modalidad').value,modo:$('modo').value}));$('estado').textContent='Configuración guardada. Abrí o recargá el laboratorio.';}catch(e){$('estado').textContent='No se pudo guardar la configuración.';}};
  $('nuevo').onclick=()=>{if(confirm('¿Borrar los borradores antiguos de este laboratorio?')){try{SesionLaboratorio.invalidarBorradores(localStorage,LAB_CONFIG.actividad);SesionLaboratorio.invalidarBorradores(sessionStorage,LAB_CONFIG.actividad);$('estado').textContent='Borradores antiguos borrados.';}catch(e){$('estado').textContent='No se pudieron borrar todos los borradores antiguos.';}}};
})();
