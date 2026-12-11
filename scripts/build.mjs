import {build} from 'esbuild';
import {mkdir,cp,rm,writeFile} from 'node:fs/promises';
await rm('dist',{recursive:true,force:true});await mkdir('dist',{recursive:true});
await cp('lab/index.html','dist/index.html');await cp('lab/lab.css','dist/lab.css');
const result=await build({entryPoints:{app:'src/lab/app.mjs'},outdir:'dist',bundle:true,splitting:true,format:'esm',target:'safari17',minify:true,legalComments:'linked',chunkNames:'chunks/[name]-[hash]',metafile:true});
await writeFile('dist/.nojekyll','');
console.log(JSON.stringify(Object.fromEntries(Object.entries(result.metafile.outputs).map(([k,v])=>[k,v.bytes])),null,2));
