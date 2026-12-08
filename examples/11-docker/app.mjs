import http from 'node:http';
let ready=true;
const app=http.createServer((req,res)=>{if(req.url==='/health'){res.writeHead(200).end('ok');return;}if(req.url==='/ready'){res.writeHead(ready?200:503).end(ready?'ready':'draining');return;}res.writeHead(404).end();});
app.listen(3000,'0.0.0.0');
process.once('SIGTERM',()=>{ready=false;app.close(()=>process.exit(0));setTimeout(()=>process.exit(1),5000).unref();});
