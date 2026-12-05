const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const sharp = require('sharp');
function files(dir) { return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e => e.name.startsWith('.') || e.name === 'node_modules' ? [] : e.isDirectory() ? files(path.join(dir,e.name)) : [path.join(dir,e.name)]); }
async function main() {
  const pages = files('.').filter(f => f.endsWith('.html'));
  const sources = [...new Set(pages.flatMap(f => [...fs.readFileSync(f,'utf8').matchAll(/https:\/\/static\.readdy\.ai\/[^\s"'<>`)]+/g)].map(m=>m[0])))];
  fs.mkdirSync('assets/images/originals',{recursive:true});
  fs.mkdirSync('assets/images/local',{recursive:true});
  const manifest = [];
  for (const url of sources) {
    const basename = path.basename(new URL(url).pathname);
    const original = 'assets/images/originals/' + basename;
    if (!fs.existsSync(original)) {
      const response = await fetch(url,{signal:AbortSignal.timeout(45000)});
      if (!response.ok) throw new Error(`${response.status}: ${url}`);
      fs.writeFileSync(original,Buffer.from(await response.arrayBuffer()));
    }
    const data = fs.readFileSync(original);
    const stem = basename.replace(/\.[^.]+$/,'');
    const output = 'assets/images/local/' + stem + '.webp';
    await sharp(data).rotate().resize({width:1600,withoutEnlargement:true}).webp({quality:85}).toFile(output);
    const meta = await sharp(output).metadata();
    manifest.push({source:url,original:'/'+original,local:'/'+output,width:meta.width,height:meta.height,sha256:crypto.createHash('sha256').update(data).digest('hex')});
    console.log(`Preserved ${basename}`);
  }
  fs.writeFileSync('assets/images/manifest.json',JSON.stringify(manifest,null,2)+'\n');
  for (const file of pages) {
    let source = fs.readFileSync(file,'utf8');
    for (const asset of manifest) source = source.replaceAll(asset.source,asset.local);
    fs.writeFileSync(file,source);
  }
}
main().catch(error=>{console.error(error.message);process.exitCode=1;});
