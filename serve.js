const http=require('http'),fs=require('fs'),path=require('path');
const types={'.html':'text/html; charset=utf-8','.mp4':'video/mp4','.js':'text/javascript','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml'};
http.createServer((req,res)=>{
  if(req.method==='POST'&&req.url==='/__save'){let b='';req.on('data',d=>b+=d);req.on('end',()=>{fs.writeFileSync(path.join(__dirname,'logo-256.png'),Buffer.from(b.split(',')[1],'base64'));res.end('ok')});return;}
  let p=decodeURIComponent(req.url.split('?')[0]); if(p==='/')p='/index.html';
  const f=path.join(__dirname,p);
  fs.stat(f,(e,s)=>{ if(e){res.writeHead(404);return res.end();}
    const t=types[path.extname(f)]||'application/octet-stream', r=req.headers.range;
    if(r){const [a,b]=r.replace('bytes=','').split('-');const st=+a,en=b?+b:s.size-1;
      res.writeHead(206,{'Content-Range':`bytes ${st}-${en}/${s.size}`,'Accept-Ranges':'bytes','Content-Length':en-st+1,'Content-Type':t});
      return fs.createReadStream(f,{start:st,end:en}).pipe(res);}
    res.writeHead(200,{'Content-Type':t,'Content-Length':s.size});fs.createReadStream(f).pipe(res);});
}).listen(5178);
