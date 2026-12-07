// Solo informa rutas y categorías; nunca imprime nombres ni valores de secretos.
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),source=fs.readFileSync(path.join(root,'actividades_liceo_inicial_2026.sql'),'utf8');
const nombres=[...source.matchAll(/'([^'\r\n]{2,60},\s+[^'\r\n]{2,60})'/g)].map(x=>x[1]).filter(x=>/^[\p{L} .-]+,\s*[\p{L} .-]+$/u.test(x));
const encontrados=[];
function revisar(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){if(['node_modules','.vercel','.git'].includes(e.name)||e.name.startsWith('.env'))continue;const p=path.join(dir,e.name);if(e.isDirectory()){revisar(p);continue;}if(!/\.(js|cjs|mjs|html|css|json|md)$/i.test(e.name))continue;const text=fs.readFileSync(p,'utf8');const categorias=[];if(/postgres(?:ql)?:\/\/[^\s'"<>]+:[^\s'"<>]+@|npg_[A-Za-z0-9]{8,}|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/i.test(text))categorias.push('posible credencial');if(nombres.some(n=>text.includes(n)))categorias.push('nombre presente en datos iniciales');if(/soluci[oó]n de referencia|respuesta modelo|algoritmo de referencia|solucionario/i.test(text))categorias.push('posible solución de referencia');if(categorias.length)encontrados.push({archivo:path.relative(root,p),categorias});}}
revisar(path.join(root,'frontend'));revisar(path.join(root,'backend'));
console.log(JSON.stringify({nombresCotejados:nombres.length,archivosConCoincidencias:encontrados.length,coincidencias:encontrados}));
if(encontrados.length)process.exitCode=1;
