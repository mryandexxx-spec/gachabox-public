import {build} from 'esbuild';
import {readFile,writeFile,mkdir,rm,stat} from 'node:fs/promises';
import {resolve,dirname,join,relative} from 'node:path';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {BLUE,roomArt,roomView,clawView,recolorCSS,roomHTML,clawHTML,clawIcon} from './palette.mjs';
import {roomInput} from './room-input.mjs';
const main='36e716e1b89dbc1611313588eef24a1f4bf00467',roomPages='604ca3ddf1acfca7a67ecb144e03ce72c6b9a87f',clawPages='36489bb8a01572fa676dc627492c14e947d840dc';
const artHead='e3a0b608f1dc58c6d40d7073a2625a1c4af3e5fb';
const head=process.env.BLUE_HEAD||'local';
const lock={
 'room-r2/visual/art.mjs':'cffadfd8fb27e9c2d8af1ec6a61649161ad50b55','room-r2/visual/view.mjs':'ba03649e5480fb8586696da536df283b2e35fc4f','room-r2/app.mjs':'28bf0b5a0857d6b22b66aaf26cac0dbd486d14af','room-r2/core/placement.mjs':'b7cfa8f94c9ae67fd3e9e1b6aa404c420b377e1d','room-r2/core/store.mjs':'7d9cd9961a9a97106de410fda19f85b45c757c2e','room/core/ownership.mjs':'1cff7e6653298b8e9ae75856f2671172336e03a1','room/core/placement.mjs':'2192125a576d388a908095bb3846b0f03b663c9e','room/core/geometry.json':'0b9df8d411a7da1220241c3c4c2b860482e10a78','room/core/album.mjs':'9e0d71c38194b45cc4525184c800b161495e8b06','room-r2/index.html':'4afce9fe38176257de2561846950a8cf983d6654','room-r2/style.css':'35af8a55becf79368ad8d9644577abaf2f5dacb6','room/style.css':'25900982f80c7ffb672cfb89c54c0ed1a7f7ed9c','forest-claw/view.mjs':'65c4aa45c622d272b7a716efb008d65d19f73927','forest-claw/app.mjs':'47eec30067bc81dbe39ebd1a51355605bb02de2d','forest-claw/physics.mjs':'41fc6767723ae5c441d0900426066f1d9f786e50','forest-claw/profiles.json':'1b5ca6fdc100a56578fe665fee3ec2cd2a9f24fc','src/lab/rig.mjs':'0e0d1205ad1d1419e3d25c2c3a89eca05e1e3b54','src/lab/art.mjs':'956cd04545ec395f8a86c4010cde6bb2034157e4','src/lab/joystick.mjs':'f3adbd0f97a649987d2b12d65c1cb4987823df6e','src/lab/sound.mjs':'3e424d9a3a10dc7ef7664cbffc35169af134db8f','forest-claw/index.html':'bc1fb1181ceeaf7fbcc0d2e3660695293e04b100','forest-claw/manifest.webmanifest':'5f2d32ffe7b5ce20dd46324cf63b18161f2d745b','lab/icon.svg':'89af4d5d2624017235bc718fca421a2c1d81882a','lab/lab.css':'2dc942cc9e0aac689842e1436b8d3c5f9a77d51e','forest-box/core.mjs':'3b190ff67539b25b462ac9d01ce532dbf7851a7d','blind-box/core/store.mjs':'96745075ce63a1fdcf81043b150e04f969f6e7ca','blind-box/core/session.mjs':'68ab3e12a3225b8675a742296c3352ca8ff36aaa','toy-series/catalog.mjs':'053cbec12a476d6c367152ddf0aad0b6e89ad239'};
const hash=b=>createHash('sha256').update(b).digest('hex'),blob=b=>createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');
for(const [p,sha] of Object.entries(lock)){assert.equal(blob(await readFile(p)),sha,p+' accepted source drift');}
const out='blue-dist',test='blue-test-dist';await rm(out,{recursive:true,force:true});await rm(test,{recursive:true,force:true});
const git=(...args)=>execFileSync('git',args,{maxBuffer:24*1024*1024});
async function copyPinned(commit,prefix,dest){const paths=git('ls-tree','-r','--name-only',commit,'--',prefix+'/').toString('utf8').trim().split('\n');assert.ok(paths.length>=10);const assets=[];for(const p of paths){assert.ok(p.startsWith(prefix+'/'));const rel=p.slice(prefix.length+1),data=git('show',commit+':'+p),target=join(dest,rel);await mkdir(dirname(target),{recursive:true});await writeFile(target,data);if(rel.startsWith('assets/'))assets.push({file:rel,sha256:hash(data),bytes:data.length});}return assets;}
const opts={bundle:true,format:'esm',target:'safari17',minify:true,legalComments:'linked'};
function plugin(transforms){const used=new Set();return {used,plugin:{name:'blue-exact-source-theme',setup(build){build.onLoad({filter:/\.mjs$/},async args=>{const path=relative(process.cwd(),args.path).replaceAll('\\','/'),fn=transforms[path];if(!fn)return;assert.ok(lock[path]);const bytes=await readFile(args.path);assert.equal(blob(bytes),lock[path]);used.add(path);return {contents:fn(bytes.toString('utf8')),loader:'js',resolveDir:dirname(args.path)};});}}};}
for(const spec of [{id:'room-blue',prefix:'room-r2',pages:roomPages,baseHead:'0752a5c2b53e5d2fa833f289a1b53b014148bd45',entry:'room-r2/app.mjs',transforms:{'room-r2/visual/art.mjs':roomArt,'room-r2/visual/view.mjs':roomView,'room-r2/app.mjs':roomInput}},{id:'claw-blue',prefix:'forest-claw',pages:clawPages,baseHead:'918b292e6153ddd7fbe9dbf4bf7277ab6f66e6f9',entry:'forest-claw/app.mjs',transforms:{'forest-claw/view.mjs':clawView}}]){
 const dir=join(out,spec.id),before=join(test,'baseline-'+spec.prefix),assets=await copyPinned(spec.pages,spec.prefix,dir);
 const copied=await copyPinned(spec.pages,spec.prefix,before);assert.deepEqual(assets,copied);
 const meta=JSON.parse(await readFile(join(dir,'build-meta.json'),'utf8'));assert.equal(meta.head,spec.baseHead);assert.equal(meta.acceptedArtHead,artHead);
 if(spec.id==='room-blue'){
  await writeFile(join(dir,'index.html'),roomHTML(await readFile('room-r2/index.html','utf8')));
  await writeFile(join(dir,'r1-style.css'),recolorCSS(await readFile('room/style.css','utf8'),'room'));
  await writeFile(join(dir,'style.css'),recolorCSS(await readFile('room-r2/style.css','utf8'),'room'));
  assert.equal(assets.length,12);
 }else{
  await writeFile(join(dir,'index.html'),clawHTML(await readFile('forest-claw/index.html','utf8')));
  await writeFile(join(dir,'lab.css'),recolorCSS(await readFile('lab/lab.css','utf8'),'claw'));
  const manifest=JSON.parse(await readFile('forest-claw/manifest.webmanifest','utf8'));manifest.background_color=BLUE.milk;manifest.theme_color=BLUE.milk;
  await writeFile(join(dir,'manifest.webmanifest'),JSON.stringify(manifest,null,2));
  await writeFile(join(dir,'icon.svg'),clawIcon(await readFile('lab/icon.svg','utf8')));
  assert.equal(assets.length,2);
 }
 const p=plugin(spec.transforms);await build({...opts,entryPoints:[spec.entry],outfile:join(dir,'app.js'),plugins:[p.plugin]});assert.deepEqual([...p.used].sort(),Object.keys(spec.transforms).sort());
 for(const a of assets){const bytes=await readFile(join(dir,a.file));assert.equal(hash(bytes),a.sha256);}
 const appBytes=(await stat(join(dir,'app.js'))).size;assert.ok(appBytes<=meta.appBytes+20000,'theme overhead');
 if(spec.id==='room-blue'){meta.bootBytes=appBytes+(await stat(join(dir,'index.html'))).size+(await stat(join(dir,'style.css'))).size+(await stat(join(dir,'r1-style.css'))).size;assert.ok(meta.bootBytes<=1572864);}
 if(spec.id==='claw-blue')assert.equal(hash(await readFile(join(dir,'manifest.json'))),meta.manifestSha256);
 await writeFile(join(dir,'build-meta.json'),JSON.stringify({...meta,head,stage:'BLUE-01',variant:spec.id,theme:'powder-blue-boutique',baseHead:spec.baseHead,baseMain:main,basePages:spec.pages,appBytes,assetBindings:assets}));
 console.log('BLUE_BUILD '+JSON.stringify({id:spec.id,appBytes,oldAppBytes:meta.appBytes,assets:assets.length,bootBytes:meta.bootBytes??null}));
}
await mkdir(test,{recursive:true});await build({entryPoints:['room-r2/test/harness.mjs'],bundle:true,format:'esm',target:'safari17',outfile:join(test,'harness.js')});await writeFile(join(test,'harness.html'),'<!doctype html><meta charset="utf-8"><title>Blue test only</title><script type="module" src="harness.js"></script>');
