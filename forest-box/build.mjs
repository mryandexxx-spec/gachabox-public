import {build} from 'esbuild';
import {mkdir,cp,rm,writeFile,readFile,stat,mkdtemp} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {tmpdir} from 'node:os';
import {join,dirname} from 'node:path';
import assert from 'node:assert/strict';
import {TABLE,assetByCatalogId,SERIES_ID,CATALOG_VERSION} from './core.mjs';
import {validateManifest} from '../toy-series/catalog.mjs';
const dir='forest-dist',temp=await mkdtemp(join(tmpdir(),'forest-box-'));
const accepted='e3a0b608f1dc58c6d40d7073a2625a1c4af3e5fb';
const hash=b=>createHash('sha256').update(b).digest('hex');
try{
 await rm(dir,{recursive:true,force:true});await mkdir(dir+'/assets/toys',{recursive:true});
 execFileSync(process.execPath,['toy-series/generate.mjs',temp],{stdio:'inherit',env:{...process.env,SERIES_HEAD:accepted}});
 const m=JSON.parse(await readFile(join(temp,'manifest.json'),'utf8'));validateManifest(m);assert.equal(m.reviewRevision,2);
 const bindings=[];
 for(const item of TABLE){const a=assetByCatalogId(item.id),passport=m.assets.find(x=>x.assetId===a.assetId),c=m.catalog.find(x=>x.trialTypeId===item.id);
  assert.ok(c&&passport);assert.equal(c.assetVersion,a.assetVersion);assert.equal(c.rarityArt,item.rarity);assert.equal(c.displayName,item.name);assert.equal(passport.assetVersion,a.assetVersion);assert.equal(passport.file,a.file);assert.equal(passport.sha256,a.sha256);assert.equal(passport.triangles,a.triangles);assert.equal(passport.physics,null);
  const data=await readFile(join(temp,a.file));assert.equal(data.length,a.bytes);assert.equal(hash(data),a.sha256);
  const dest=join(dir,'assets/toys',a.file);await mkdir(dirname(dest),{recursive:true});await writeFile(dest,data);bindings.push({...a,source:passport.provenance,axes:passport.axes,pivot:passport.pivot,bounds:passport.bounds,physics:null});console.log('FOREST_BIND '+item.id+' '+a.file+' '+a.sha256);
 }
 await writeFile(dir+'/assets/toys/manifest.json',JSON.stringify({seriesId:SERIES_ID,catalogVersion:CATALOG_VERSION,acceptedArtHead:accepted,assets:bindings},null,2));
 await cp('forest-box/index.html',dir+'/index.html');await cp('blind-box/visual/style.css',dir+'/style.css');
 await cp('toy-series/NOTICE.txt',dir+'/assets/toys/NOTICE.txt');await mkdir(dir+'/licenses',{recursive:true});await cp('node_modules/three/LICENSE',dir+'/licenses/three-LICENSE.txt');
 await build({entryPoints:['forest-box/app.mjs'],bundle:true,format:'esm',target:'safari17',minify:true,legalComments:'linked',outfile:dir+'/app.js'});
 const appBytes=(await stat(dir+'/app.js')).size,modelBytes=bindings.reduce((n,a)=>n+a.bytes,0),bootBytes=appBytes+(await stat(dir+'/index.html')).size+(await stat(dir+'/style.css')).size;
 assert.ok(appBytes+modelBytes<=5*1024*1024,'existing 5 MiB model+app cap');assert.ok(bootBytes<=1572864,'boot budget');
 await writeFile(dir+'/build-meta.json',JSON.stringify({head:process.env.FOREST_HEAD||'local',stage:'GACHA-04-T3.1',acceptedArtHead:accepted,seriesId:SERIES_ID,catalogVersion:CATALOG_VERSION,appBytes,modelBytes,bootBytes,manifestSha256:hash(await readFile(dir+'/assets/toys/manifest.json'))}));
 console.log('FOREST_BUILD '+JSON.stringify({appBytes,modelBytes,bootBytes}));
}finally{await rm(temp,{recursive:true,force:true})}
