'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
process.env.DATABASE_URL ||= 'postgresql://sintetico:sintetico@localhost/sintetico';
process.env.DOCENTE_JWT_SECRET ||= 'secreto-exclusivamente-para-pruebas-sinteticas';
function respuesta(){return {setHeader(){},status(n){this.code=n;return this;},json(x){this.body=x;return this;}};}
test('la ruta docente APE rechaza solicitudes sin sesión válida',async()=>{const {default:handler}=await import('../backend/ape/handlers/docente.js');const res=respuesta();await handler({method:'GET',headers:{},query:{}},res);assert.equal(res.code,401);});
test('un practicante no puede modificar habilitaciones',async()=>{const {default:handler}=await import('../backend/ape/handlers/docente.js');const {createSessionToken}=await import('../backend/api/_auth.js');const token=createSessionToken({id:1,nombre:'Prueba',email:'prueba@example.invalid',rol:'practicante'});const res=respuesta();await handler({method:'POST',headers:{authorization:`Bearer ${token}`},body:{}},res);assert.equal(res.code,403);});
