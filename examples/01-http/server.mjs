import http from 'node:http';
const send = (res, status, data) => { res.writeHead(status, {'Content-Type':'application/json'}); res.end(JSON.stringify(data)); };
const app = http.createServer(async (req,res)=>{
  try {
    const {pathname,searchParams}=new URL(req.url,'http://localhost');
    if (pathname==='/health' && req.method==='GET') return send(res,200,{status:'ok'});
    if (pathname==='/hello' && req.method==='GET') return send(res,200,{message:`Hello ${searchParams.get('name') || 'world'}`});
    if (pathname==='/echo' && req.method==='POST') {
      if (!/^application\/json(?:;|$)/i.test(req.headers['content-type'] || '')) { req.resume(); return send(res,415,{error:'Expected JSON'}); }
      let size=0; const chunks=[];
      for await (const chunk of req.iterator({destroyOnReturn:false})) {
        size+=chunk.length;
        if(size>4096) { res.setHeader('Connection','close'); req.resume(); return send(res,413,{error:'Too large'}); }
        chunks.push(chunk);
      }
      try { return send(res,200,{data:JSON.parse(Buffer.concat(chunks).toString())}); }
      catch { return send(res,400,{error:'Invalid JSON'}); }
    }
    if (['/echo','/health','/hello'].includes(pathname)) { res.setHeader('Allow',pathname==='/echo'?'POST':'GET'); return send(res,405,{error:'Method not allowed'}); }
    send(res,404,{error:'Not found'});
  } catch { if(!res.headersSent)send(res,500,{error:'Internal error'}); else res.end(); }
});
app.requestTimeout=10_000; app.headersTimeout=5_000;
app.listen(3000,'127.0.0.1',()=>console.log('http://127.0.0.1:3000'));
