import {build} from 'esbuild';
import {mkdir,cp,writeFile,readFile,stat} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const dir='fur-dist';await mkdir(dir,{recursive:true});await cp('fur-lab/index.html',dir+'/index.html');await cp('fur-lab/style.css',dir+'/style.css');
await build({entryPoints:['fur-lab/app.mjs'],bundle:true,format:'esm',target:'safari17',minify:true,legalComments:'linked',outfile:dir+'/app.js'});
await mkdir(dir+'/licenses',{recursive:true});await cp('node_modules/three/LICENSE',dir+'/licenses/three-LICENSE.txt');
const records=JSON.parse(await readFile(dir+'/assets/manifest.json','utf8'));let bytes=0;
for(const r of records){const b=await readFile(dir+'/assets/'+r.file);if(b.length!==r.bytes||createHash('sha256').update(b).digest('hex')!==r.sha256)throw Error('Hash mismatch');bytes+=b.length}
if(records.find(r=>r.id==='base').sha256!=='e8372a22b2ae5dee8793ef6a4e5effa0c12f318853b2145b8597e218dedf97c1')throw Error('Wrong original fox');
if(records.find(r=>r.id==='mobile').bytes>4*1024*1024||bytes>24*1024*1024)throw Error('Payload budget');
await writeFile(dir+'/build-meta.json',JSON.stringify({head:process.env.FUR_HEAD||'local',stage:'F5-neutral-fur',benchmarkRevision:'F5.2-R2',bytes,source:'original GachaBox T1 fox only',records}));console.log('FUR_BUILD',bytes);
