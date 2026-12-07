/* Evidencias y borradores locales; no realiza solicitudes de red. */
(function (root, factory) { const api = factory(); if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.EvidenciasLaboratorio = api; })(globalThis, function () {
  const copia = valor => JSON.parse(JSON.stringify(valor));
  const clave = (actividad, grupo, estudiante) => `laboratorio:v1:${actividad}:grupo:${grupo}:estudiante:${estudiante}`;
  function exportar(datos, actividad) {
    const a=datos.respuestas, ultimo=datos.ejecuciones.filter(e=>e.completada).at(-1);
    return { schema_version:3,laboratorio:actividad,actividad_version:1,modalidad:datos.modalidad,modo:datos.modo,
      preguntas_finales:{que_hiciste:a.que_hiciste||'',que_aprendiste:a.que_aprendiste||''},
      preguntas_revisadas:{objetivo:a.objetivo_nuevo||'',estrategia:a.estrategia_nueva||'',consiguio:a.logro_nuevo||'',revision:a.revision_nueva||'',objetivo_inicial:datos.primeras.objetivo_nuevo??null,estrategia_inicial:datos.primeras.estrategia_nueva??null}, respuestas_originales:copia(a), primeras_respuestas_originales:copia(datos.primeras),
      comprension:{datos:a.datos||'',restricciones:a.restricciones||'',resultado_esperado:a.resultado_esperado||''},
      analisis:{problema_conocido:a.problema_conocido||'',problema_conocido_inicial:datos.primeras.problema_conocido??null,estrategia_inicial:datos.primeras.estrategia_actual??null,estrategia_actual:a.estrategia_actual||'',primeras_respuestas:datos.primeras},
      algoritmos:datos.ejecuciones.map(e=>({ejecucion_id:e.id,instrucciones:[...e.algoritmo]})), ejecuciones:copia(datos.ejecuciones), algoritmo_entregado:[...datos.algoritmo],
      reflexion:{descubrimientos:a.descubrimientos||'',modificaciones:a.modificaciones||'',justificacion:a.justificacion||''},
      resultado:{estado_final_a:ultimo?.final?.a??null,estado_final_b:ultimo?.final?.b??null,cumple_objetivo:ultimo?.cumple??null,cantidad_instrucciones:ultimo?.algoritmo.length??0},
      algoritmo_actual:[...datos.algoritmo], resultado_corresponde_a_ejecucion_id:ultimo?.id??null, explicacion_oral:datos.oral, desafio:{comparacion:a.comparacion||'',patrones:a.patrones||'',cantidades:a.cantidades||'',conveniencia:a.conveniencia||''}, exportacion_provisional:true };
  }
  return { copia, clave, exportar };
});


