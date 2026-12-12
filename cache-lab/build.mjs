import {build} from 'esbuild';
import {mkdir,cp,writeFile,readFile,stat} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const dir='cache-dist',source='fur-baseline/fur-lab/assets';
const expected={base:['base.glb','e8372a22b2ae5dee8793ef6a4e5effa0c12f318853b2145b8597e218dedf97c1',788876,22336],mobile:['mobile.glb','b5d197a0cf57ed8cd193637296d3df4b19ac36d0760412016b7d02b5dfabc894',3429956,77336],compact:['compact.glb','1105ef2e6abc87ecc48c93bf7075f69817f9186fe8c611a5e673802ded350057',7170112,187336]};
await mkdir(dir+'/assets',{recursive:true});await mkdir(dir+'/licenses',{recursive:true});
const records=[];
for(const [id,[file,sha256,bytes,triangles]] of Object.entries(expected)){
 const b=await readFile(source+'/'+file);if(b.length!==bytes||createHash('sha256').update(b).digest('hex')!==sha256)throw Error('Source hash mismatch '+id);await cp(source+'/'+file,dir+'/assets/'+file);records.push({id,file,sha256,bytes,triangles})
}
await writeFile(dir+'/assets/manifest.json',JSON.stringify(records,null,2));
await cp('cache-lab/index.html',dir+'/index.html');await cp('cache-lab/style.css',dir+'/style.css');
await build({entryPoints:['cache-lab/app.mjs'],bundle:true,format:'esm',target:'safari17',minify:true,legalComments:'linked',outfile:dir+'/app.js'});
await cp('node_modules/three/LICENSE',dir+'/licenses/three-LICENSE.txt');
const bytes=records.reduce((n,x)=>n+x.bytes,0)+(await stat(dir+'/app.js')).size;
if(bytes>16*1024*1024)throw Error('Diagnostic budget');
await writeFile(dir+'/build-meta.json',JSON.stringify({head:process.env.CACHE_HEAD||'local',stage:'F5.4-R2',source:'original GachaBox T1 fox only',sourcePages:'499dd2a45762332c63075ab430865ac690576f7f',bytes,records}));
console.log('CACHE_BUILD',bytes);
