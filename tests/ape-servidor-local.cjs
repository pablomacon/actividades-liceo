// Servidor efímero para pruebas manuales en localhost; recibe la conexión por stdin.
// No utilizar con producción ni publicar este servidor.
'use strict';
const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const readline=require('node:readline');
const crypto=require('node:crypto');
const root=path.resolve(__dirname,'../frontend');
if(process.stdin.isTTY)process.stdin.setRawMode(true);
readline.createInterface({input:process.stdin,terminal:false}).once('line',async line=>{
  const connection=JSON.parse(line);
  if(!connection.databaseUrl || connection.branch!=='ape-test' || !connection.branchId)throw Error('Se requiere la conexión a ape-test');
  process.env.DATABASE_URL=connection.databaseUrl;
  process.env.DOCENTE_JWT_SECRET=crypto.randomBytes(32).toString('hex');
  const {sql}=await import('../backend/db/neon.js');
  const [identidad]=await sql`SELECT current_setting('neon.branch_id',true) AS branch_id`;
  if(identidad.branch_id!==connection.branchId)throw Error('La conexión no corresponde a la rama de pruebas indicada');
  const auth=await import('../backend/api/_auth.js');
  const handlers={};
  for(const name of ['grupos','estudiantes','docente-me','docente-resultados','docente-habilitaciones']) handlers[name]=(await import(`../backend/api/${name}.js`)).default;
  for(const [ruta,nombre] of [['ape-disponibilidad','disponibilidad'],['ape-entregas','entregas'],['docente-ape','docente']])handlers[ruta]=(await import(`../backend/ape/handlers/${nombre}.js`)).default;
  http.createServer(async(req,res)=>{
    const url=new URL(req.url,'http://127.0.0.1:3000');
    res.status=n=>{res.statusCode=n;return res};res.json=x=>{res.setHeader('Content-Type','application/json');res.end(JSON.stringify(x));return res};
    if(url.pathname==='/api/test-sesion')return res.json({token:auth.createSessionToken({id:1,nombre:'Docente ficticio',email:'docente@example.invalid',rol:'admin'}),usuario:{id:1,nombre:'Docente ficticio',email:'docente@example.invalid',rol:'admin'}});
    if(url.pathname.startsWith('/api/')){
      const handler=handlers[url.pathname.slice(5)];if(!handler){res.statusCode=404;return res.end();}
      req.query=Object.fromEntries(url.searchParams);let body='';for await(const part of req){body+=part;if(body.length>2100000){res.statusCode=413;return res.end();}}
      try{req.body=body?JSON.parse(body):{};await handler(req,res);}catch{if(!res.writableEnded){res.statusCode=500;res.end();}}return;
    }
    const file=path.resolve(root,'.'+decodeURIComponent(url.pathname));if(!file.startsWith(root+path.sep)){res.statusCode=403;return res.end();}
    fs.readFile(file,(err,data)=>{if(err){res.statusCode=404;return res.end();}const ext=path.extname(file);res.setHeader('Content-Type',({'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.svg':'image/svg+xml'})[ext]||'application/octet-stream');res.end(data);});
  }).listen(3000,'127.0.0.1',()=>console.log('Servidor de pruebas iniciado en 127.0.0.1:3000'));
});
