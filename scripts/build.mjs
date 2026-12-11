import {build} from 'esbuild';
import {mkdir,cp,rm,writeFile,readdir,readFile,stat} from 'node:fs/promises';
import {join} from 'node:path';
await rm('dist',{recursive:true,force:true});await mkdir('dist',{recursive:true});
for(const p of ['index.html','lab.css','manifest.webmanifest','icon.svg'])await cp('lab/'+p,'dist/'+p);
const result=await build({entryPoints:{app:'src/lab/app.mjs'},outdir:'dist',bundle:true,splitting:true,format:'esm',target:'safari17',minify:true,legalComments:'linked',chunkNames:'chunks/[name]-[hash]',metafile:true});
await writeFile('dist/.nojekyll','');
await writeFile('dist/build-meta.json',JSON.stringify({head:process.env.LAB_HEAD||'local',stage:'GACHA-02-L2'}));
await mkdir('dist/licenses',{recursive:true});
const packages=['three','@babylonjs/core','@dimforge/rapier3d-compat'];
const summary=[];
for(const name of packages){
 const dir=join('node_modules',name),meta=JSON.parse(await readFile(join(dir,'package.json'),'utf8'));
 const list=(await readdir(dir)).filter(n=>/^(licen[cs]e|notice|copying)([._-]|$)/i.test(n));
 if(!list.some(n=>/^(licen[cs]e|copying)/i.test(n)))throw Error('Missing license file: '+name);
 for(const p of list){const s=await stat(join(dir,p));if(s.isFile())await cp(join(dir,p),join('dist/licenses',name.replace(/[^a-z0-9.-]/gi,'_')+'-'+p));}
 summary.push(name+' '+meta.version+' '+meta.license);
}
await writeFile('dist/licenses/README.txt',summary.join('\n')+'\nOriginal GachaBox artwork; third-party runtime licenses copied from installed packages.\n');
const entries=Object.entries(result.metafile.outputs),total=entries.reduce((s,[,v])=>s+v.bytes,0);
console.log('BUNDLE '+JSON.stringify({total,entry:result.metafile.outputs['dist/app.js']?.bytes,files:entries.length,largest:entries.sort((a,b)=>b[1].bytes-a[1].bytes).slice(0,8).map(([k,v])=>[k,v.bytes])}));
if(total>25*1024*1024)throw Error('Lab bundle exceeds 25 MiB');
