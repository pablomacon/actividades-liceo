const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
test('bloques binarios usan entradas en linea, vacias y con descripciones',()=>{
 const Blockly=require('../frontend/shared/vendor/blockly-11.2.2/blockly_compressed.js');
 const js=fs.readFileSync('frontend/2026/cc7/ape/ascensor/script.js','utf8');
 const start=js.indexOf('Blockly.defineBlocksWithJsonArray(['),end=js.indexOf('\n]);',start)+4;
 assert.ok(start>=0&&end>start);vm.runInNewContext(js.slice(start,end),{Blockly});
 Blockly.Events.disable();
 const ws=new Blockly.Workspace();
 for(const type of ['asc_arit','asc_comp','asc_logica']){const b=ws.newBlock(type);assert.equal(b.getInputsInline(),true,type);assert.ok(b.getInput('A'));assert.ok(b.getInput('B'));assert.equal(b.getInputTargetBlock('A'),null);assert.equal(b.getInputTargetBlock('B'),null);assert.ok(b.getTooltip());}
 for(const type of ['asc_num','asc_texto','asc_actual','asc_destino','asc_establecer','asc_cambiar','asc_no','asc_mostrar','asc_repetir','asc_mientras','asc_si','asc_sino']){const b=ws.newBlock(type);assert.ok(b.getTooltip(),type);}
 ws.dispose();Blockly.Events.enable();
});

test('el bloque numerico acepta valores negativos y mantiene los identificadores',()=>{
 const Blockly=require('../frontend/shared/vendor/blockly-11.2.2/blockly_compressed.js');
 const js=fs.readFileSync('frontend/2026/cc7/ape/ascensor/script.js','utf8');const start=js.indexOf('Blockly.defineBlocksWithJsonArray(['),end=js.indexOf('\n]);',start)+4;
 if(!Blockly.Blocks.asc_num)vm.runInNewContext(js.slice(start,end),{Blockly});Blockly.Events.disable();const ws=new Blockly.Workspace();
 const b=ws.newBlock('asc_num');b.setFieldValue('-1','N');assert.equal(Number(b.getFieldValue('N')),-1);
 for(const type of ['asc_establecer','asc_cambiar'])assert.ok(ws.newBlock(type).getInput('V'));
 ws.dispose();Blockly.Events.enable();
});
