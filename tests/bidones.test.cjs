const { test } = require("node:test");
const assert = require("node:assert/strict");
const { paso, ejecutar, instrucciones } = require("../frontend/2026/cc7/ape/bidones/bidones.js");
test("operaciones y acciones redundantes", () => {
  for (const [estado, op, esperado] of [
    [{a:0,b:0},"FILL_A",{a:7,b:0}], [{a:0,b:0},"FILL_B",{a:0,b:4}],
    [{a:7,b:0},"POUR_A_B",{a:3,b:4}], [{a:4,b:4},"POUR_B_A",{a:7,b:1}],
    [{a:7,b:1},"EMPTY_A",{a:0,b:1}], [{a:3,b:4},"EMPTY_B",{a:3,b:0}],
    [{a:7,b:0},"FILL_A",{a:7,b:0}], [{a:0,b:0},"EMPTY_B",{a:0,b:0}],
    [{a:7,b:4},"POUR_A_B",{a:7,b:4}], [{a:0,b:1},"POUR_A_B",{a:0,b:1}]
  ]) assert.deepEqual(paso(estado, op), esperado);
  assert.throws(() => paso({a:0,b:0}, "OTRA"));
});
test("secuencias y resultado final", () => {
  const una = ["FILL_B","POUR_B_A","FILL_B","POUR_B_A","EMPTY_A","POUR_B_A","FILL_B","POUR_B_A"];
  const otra = ["FILL_A","POUR_A_B","EMPTY_B","POUR_A_B","FILL_A","POUR_A_B","EMPTY_B","POUR_A_B","EMPTY_B","POUR_A_B","FILL_A","POUR_A_B"];
  assert.deepEqual(ejecutar(una).final, {a:5,b:0});
  assert.deepEqual(ejecutar(otra).final, {a:5,b:4});
  assert.equal(ejecutar(una).cumple, true);
  assert.equal(ejecutar(otra).cumple, true);
  assert.equal(ejecutar([...una,"EMPTY_A"]).cumple, false);
  assert.equal(ejecutar(["FILL_A"]).cumple, false);
  assert.deepEqual(ejecutar(una), ejecutar(una));
  assert.deepEqual(ejecutar(una).estados[0], {a:0,b:0});
});
test("invariantes para todos los estados y operaciones", () => {
  for (let a = 0; a <= 7; a++) for (let b = 0; b <= 4; b++) for (const op of instrucciones) {
    const siguiente = paso({a,b}, op);
    assert.ok(siguiente.a >= 0 && siguiente.a <= 7 && siguiente.b >= 0 && siguiente.b <= 4);
    if (op.startsWith("POUR")) assert.equal(siguiente.a + siguiente.b, a + b);
  }
});
