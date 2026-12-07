const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
test('los motores incluidos en backend son idénticos a los del navegador',()=>{
  for(const [laboratorio,nombre] of [['bidones','bidones'],['robot-recolector','robot'],['ascensor','ascensor'],['tanque','tanque']]){
    const frontend=fs.readFileSync(path.join(__dirname,'../frontend/2026/cc7/ape',laboratorio,`${nombre}.js`));
    const backend=fs.readFileSync(path.join(__dirname,'../backend/ape/motores',`${nombre}.cjs`));
    assert.deepEqual(backend,frontend,`El motor ${nombre} debe mantenerse idéntico`);
  }
});
