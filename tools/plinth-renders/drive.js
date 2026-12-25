// Renders the Plinth Studio pieces (original designs) with three.js in headless Chromium.
// node tools/plinth-renders/drive.js public/plinth/pieces [p01,p05]
const { chromium } = require('playwright'); const fs=require('fs'); const http=require('http'); const path=require('path');
const root=__dirname; const out=process.argv[2]; const only=process.argv[3];
const srv=http.createServer((q,r)=>{ const u=decodeURIComponent(q.url.split('?')[0]); let f=u.startsWith('/three/')? path.join(root,'../../node_modules',u) : path.join(root,u); if(f.endsWith('/')) f+='index.html'; fs.readFile(f,(e,d)=>{ if(e){r.writeHead(404);r.end();return;} r.writeHead(200,{'content-type': f.endsWith('.js')?'text/javascript':'text/html'}); r.end(d);});}).listen(8931);
(async()=>{
  const pieces=JSON.parse(fs.readFileSync(root+'/pieces.json'));
  const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  const p=await b.newPage(); p.on('console',m=>{ if(m.type()==='error') console.log('ERR',m.text()); });
  await p.goto('http://localhost:8931/index.html'); await p.waitForFunction(()=>window.ready);
  const jobs=[];
  for(const pc of pieces){ if(only && !only.split(',').includes(pc.id)) continue;
    for(const k of ['ash','basalt','trav']) jobs.push([pc,k,'front',1600,1200,`${pc.id}-${k}.jpg`]);
    for(const v of ['rear','side','top']) jobs.push([pc,'ash',v,1000,750,`${pc.id}-${v}.jpg`]);
  }
  for(const [pc,k,v,W,H,name] of jobs){ const t=Date.now(); const d=await p.evaluate(([pc,k,v,W,H])=>window.renderPiece(pc,k,v,W,H),[pc,k,v,W,H]); fs.writeFileSync(path.join(out,name), Buffer.from(d.split(',')[1],'base64')); console.log(name, Date.now()-t); }
  await b.close(); srv.close();
})();
