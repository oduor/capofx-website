import http from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { resolve, extname, sep } from 'node:path';
const root=resolve('public');
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml'};
const port=Number(process.env.PORT || 3000);
http.createServer((req,res)=>{try {const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname); const f=resolve(root,'.'+(pathname==='/'?'/index.html':pathname)); if(!f.startsWith(root+sep)||!statSync(f).isFile()) throw Error('not found'); res.writeHead(200,{'Content-Type':types[extname(f)]||'application/octet-stream'});createReadStream(f).pipe(res);}catch{res.writeHead(404);res.end('Not found');}}).listen(port,'127.0.0.1',()=>console.log(`http://localhost:${port}`));
