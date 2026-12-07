/* Motor puro: el estado visual nunca determina los resultados. */
(function (raiz, fabrica) {
  const motor = fabrica();
  if (typeof module !== "undefined" && module.exports) module.exports = motor;
  else raiz.MotorBidones = motor;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  const instrucciones = Object.freeze(["FILL_A", "FILL_B", "EMPTY_A", "EMPTY_B", "POUR_A_B", "POUR_B_A"]);
  function paso(estado, instruccion) {
    if (!estado || !Number.isInteger(estado.a) || !Number.isInteger(estado.b) || estado.a < 0 || estado.a > 7 || estado.b < 0 || estado.b > 4) throw new Error("Estado inválido");
    if (!instrucciones.includes(instruccion)) throw new Error("Instrucción inválida");
    let { a, b } = estado;
    switch (instruccion) {
      case "FILL_A": a = 7; break;
      case "FILL_B": b = 4; break;
      case "EMPTY_A": a = 0; break;
      case "EMPTY_B": b = 0; break;
      case "POUR_A_B": { const cantidad = Math.min(a, 4 - b); a -= cantidad; b += cantidad; break; }
      case "POUR_B_A": { const cantidad = Math.min(b, 7 - a); b -= cantidad; a += cantidad; break; }
    }
    return { a, b };
  }
  function ejecutar(algoritmo) {
    if (!Array.isArray(algoritmo)) throw new Error("Algoritmo inválido");
    let estado = { a: 0, b: 0 };
    const estados = [{ ...estado }];
    for (const instruccion of algoritmo) { estado = paso(estado, instruccion); estados.push({ ...estado }); }
    return { estados, final: { ...estado }, cumple: estado.a === 5 };
  }
  return Object.freeze({ instrucciones, paso, ejecutar });
});
