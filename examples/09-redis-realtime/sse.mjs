import http from 'node:http';
http.createServer((req,res)=>{if(req.url!=='/events'){res.writeHead(404).end();return;}
res.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-cache'});let i=0;
const timer=setInterval(()=>{i++;if(!res.write(`id: ${i}\ndata: ${JSON.stringify({progress:i*10})}\n\n`)){clearInterval(timer);res.end();}else if(i===10){clearInterval(timer);res.end();}},500);
res.on('close',()=>clearInterval(timer));}).listen(3000,'127.0.0.1');
