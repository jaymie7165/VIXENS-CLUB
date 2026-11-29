const http=require('http'),fs=require('fs'),path=require('path');
const T={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.mp3':'audio/mpeg','.mp4':'video/mp4','.ico':'image/x-icon'};
const root=path.join(__dirname,'public');
http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u.endsWith('/'))u+='index.html';
const f=path.join(root,path.normalize(u));
if(!f.startsWith(root)){r.writeHead(403);return r.end()}
fs.readFile(f,(e,d)=>{if(e){r.writeHead(404,{'Content-Type':'text/plain'});return r.end('404')}
r.writeHead(200,{'Content-Type':T[path.extname(f)]||'application/octet-stream','Cache-Control':'public, max-age=3600'});r.end(d)})
}).listen(process.env.PORT||3000,()=>console.log('Vixens running'));
