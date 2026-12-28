import fs from 'node:fs/promises';
import crypto from 'node:crypto';
const base='https://pandor23.github.io/marce-watch/';
const manifest=JSON.parse(await fs.readFile('qa/alpha-03/build-manifest.json','utf8'));
const results=[];
for(const item of manifest.files){
 const r=await fetch(base+item.file,{cache:'no-store'});
 const b=Buffer.from(await r.arrayBuffer());
 const sha256=crypto.createHash('sha256').update(b).digest('hex');
 const exact=sha256===item.sha256;
 const htmlEquivalent=item.file==='index.html' && b.toString('utf8').replaceAll('\r\n','\n')===(await fs.readFile('dist/index.html','utf8')).replaceAll('\r\n','\n');
 results.push({file:item.file,status:r.status,bytes:b.length,sha256,exact,htmlLineEndingsOnly:!exact&&htmlEquivalent,match:r.ok&&(exact||htmlEquivalent)});
}
const report={base,checkedAt:new Date().toISOString(),pass:results.every(r=>r.match),files:results};
await fs.writeFile('qa/alpha-03/public-assets.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report));
if(!report.pass)process.exitCode=1;
