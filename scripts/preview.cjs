// Local preview only. The optional audit query injects test tooling, never production HTML.
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
http.createServer((req,res)=>{
 const url=new URL(req.url,'http://localhost');
 if(url.pathname==='/__audit/axe.js'){res.setHeader('Content-Type','text/javascript');res.end(fs.readFileSync(path.join(root,'node_modules/axe-core/axe.min.js')));return;}
 const target=path.resolve(root,'.'+decodeURIComponent(url.pathname));
 if(target!==root&&!target.startsWith(root+path.sep)){res.writeHead(403);res.end();return;}
 let file=target;try{if(fs.statSync(file).isDirectory())file=path.join(file,'index.html');let data=fs.readFileSync(file);res.setHeader('Content-Type',({'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.xml':'application/xml'})[path.extname(file)]||'text/plain');
 if(url.searchParams.has('audit')&&file.endsWith('.html'))data=data.toString().replace('</body>',`<script src="/__audit/axe.js"></script><script>window.addEventListener('load',async()=>{const report=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}});const output=document.createElement('pre');output.id='audit-results';output.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere;max-width:100%';output.textContent=JSON.stringify(report.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})));document.body.append(output);});</script></body>`);
 res.end(data);}catch{res.writeHead(404);res.end('Not found');}
}).listen(43917,'127.0.0.1',()=>console.log('Preview http://127.0.0.1:43917'));
