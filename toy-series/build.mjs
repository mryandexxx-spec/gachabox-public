import {build} from 'esbuild';
import {rm,mkdir,cp,writeFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
const dir='series-dist';await rm(dir,{recursive:true,force:true});await mkdir(dir,{recursive:true});
execFileSync(process.execPath,['toy-series/generate.mjs',dir+'/assets'],{stdio:'inherit'});
await cp('toy-series/index.html',dir+'/index.html');await cp('toy-series/style.css',dir+'/style.css');
await build({entryPoints:['toy-series/app.mjs'],bundle:true,format:'esm',target:'safari17',minify:true,legalComments:'linked',outfile:dir+'/app.js'});
await mkdir(dir+'/licenses',{recursive:true});await cp('node_modules/three/LICENSE',dir+'/licenses/three-LICENSE.txt');await cp('toy-series/NOTICE.txt',dir+'/assets/NOTICE.txt');
await writeFile(dir+'/build-meta.json',JSON.stringify({head:process.env.SERIES_HEAD||'local',stage:'GACHA-04-T2-polish-R2',reviewRevision:2,state:'pending-preview-and-browser-checks'}));
