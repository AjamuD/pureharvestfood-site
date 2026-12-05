const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),output=path.join(root,'dist');
// Only remove the known generated output directory, never the workspace.
if(path.dirname(output)!==root||path.basename(output)!=='dist')throw new Error('Invalid output path');
fs.rmSync(output,{recursive:true,force:true});fs.mkdirSync(output,{recursive:true});
const entries=['index.html','about','cart','certificates','contact','founder','privacy-policy','recipes','retailer','shop','team','terms-and-conditions','assets','robots.txt','sitemap.xml','_headers','CNAME'];
for(const entry of entries)fs.cpSync(path.join(root,entry),path.join(output,entry),{recursive:true,filter:source=>!source.includes(path.sep+'originals')&&!source.endsWith('.md')&&!source.endsWith('manifest.json')&&!source.endsWith('tailwind-input.css')});
console.log('Staged public website in dist/ (source, tests, originals and project documents excluded).');
fs.writeFileSync(path.join(output,'.nojekyll'),'');
