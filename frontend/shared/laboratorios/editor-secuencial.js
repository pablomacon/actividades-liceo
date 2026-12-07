/* Operaciones del editor, independientes de la interfaz y de la simulación. */
(function (root, factory) { const api = factory(); if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.EditorSecuencial = api; })(globalThis, function () {
  function insertar(lista, posicion, instruccion, limite) { if (!Number.isInteger(posicion) || posicion < 0 || posicion > lista.length || lista.length >= limite) throw Error('No se puede insertar la instrucción.'); return [...lista.slice(0,posicion), instruccion, ...lista.slice(posicion)]; }
  function eliminar(lista, indice) { return lista.filter((_, i) => i !== indice); }
  function mover(lista, indice, destino) { if (indice < 0 || destino < 0 || indice >= lista.length || destino >= lista.length) return [...lista]; const copia = [...lista]; [copia[indice], copia[destino]] = [copia[destino], copia[indice]]; return copia; }
  return { insertar, eliminar, mover };
});
