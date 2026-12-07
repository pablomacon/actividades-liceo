/* Una carga crea una sesión independiente en memoria. */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.SesionLaboratorio = api;
})(globalThis, function () {
  function crear() {
    return {version:1,respuestas:{},primeras:{},algoritmo:[],ejecuciones:[],modalidad:'estandar',modo:'aprendizaje',oral:false};
  }
  function invalidarBorradores(storage, actividad) {
    const prefijo = `laboratorio:v1:${actividad}:grupo:`;
    const claves = [];
    for (let i = 0; i < storage.length; i++) {
      const clave = storage.key(i);
      if (clave && clave.startsWith(prefijo)) claves.push(clave);
    }
    claves.forEach(clave => storage.removeItem(clave));
    return claves.length;
  }
  return {crear, invalidarBorradores};
});
