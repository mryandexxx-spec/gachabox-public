import {build} from 'esbuild';
import {mkdir,rm,readFile,writeFile,cp,stat} from 'node:fs/promises';
import {join,dirname,relative} from 'node:path';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {LOCK,ROSTER} from '../toy-series/catalog.mjs';
import {sourceLocks,transforms,pageHTML,boxChrome} from './transform.mjs';
import {FIXTURE_RULESET,ECONOMY_RULESET,COLLECTION_RULESET,ACTIVITIES_RULESET,SERIES_RULESET,rulesFor} from '../game-core/economy.mjs';
const variant=process.env.GACHA_BUILD??'i2b';assert.ok(['i2b','i3','i4','i5','c6'].includes(variant),'unknown build variant');
const series=variant==='c6',seriesFixture=process.env.GACHA_C6_FIXTURE==='1',assembly=process.env.GACHA_C6_ASSEMBLY==='1';assert.ok(!assembly||series&&!seriesFixture,'assembly only for C6');assert.ok(!seriesFixture||series,'fixture only for C6');
const activities=variant==='i5'||series,collection=variant==='i4'||activities,economy=variant==='i3'||collection,ruleset=series?SERIES_RULESET:activities?ACTIVITIES_RULESET:collection?COLLECTION_RULESET:economy?ECONOMY_RULESET:FIXTURE_RULESET,rules=rulesFor(ruleset);
const out=series?(assembly?'game-c6-assembly-dist':seriesFixture?'game-c6-test-dist':'game-c6-dist'):activities?'game-i5-dist':collection?'game-i4-dist':economy?'game-i3-dist':'game-i2b-dist',head=(series?process.env.C6_HEAD:activities?process.env.I5_HEAD:collection?process.env.I4_HEAD:economy?process.env.I3_HEAD:process.env.I2B_HEAD)||'local';
const pages={claw:'ca5fb20adcb229b5f3bd75de6e55fe784cb1a19b',boxes:'15264f77d4b5b4fa2ae676bd3c0795ab910c06d4',room:'1c3aca2427fdbcaeab9e29149907a61a4e69fc14'};
const prefixes={claw:'claw-blue',boxes:'forest-boxes',room:'room-r3'};
const git=(...args)=>execFileSync('git',args,{maxBuffer:24*1024*1024});
const pinned=(id,path)=>git('show',pages[id]+':'+prefixes[id]+'/'+path);
const hash=b=>createHash('sha256').update(b).digest('hex'),blob=b=>createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');
const write=async(path,data)=>{const p=join(out,path);await mkdir(dirname(p),{recursive:true});await writeFile(p,data)};
const art='e3a0b608f1dc58c6d40d7073a2625a1c4af3e5fb';
const meta=Object.fromEntries(Object.keys(pages).map(id=>[id,JSON.parse(pinned(id,'build-meta.json'))]));
assert.equal(meta.claw.head,'13fc645ba6ca3c9b2f4d81557347702e9a67b078');
assert.equal(meta.boxes.head,'b5bfe178fc7328fefecf187b8f56aacbff926efd');
assert.equal(meta.room.head,'8e06a55c26e9a6fda11ff31fd3ab5468d0474477');
for(const m of Object.values(meta))assert.equal(m.acceptedArtHead,art);
assert.equal(meta.room.assetBindings.length,12);assert.equal(meta.claw.assetBindings.length,2);
assert.equal(hash(pinned('boxes','assets/toys/manifest.json')),meta.boxes.manifestSha256);
assert.equal(hash(pinned('claw','manifest.json')),meta.claw.manifestSha256);
const boxManifest=JSON.parse(pinned('boxes','assets/toys/manifest.json'));
assert.equal(boxManifest.assets.length,6);
await rm(out,{recursive:true,force:true});await mkdir(out,{recursive:true});
for(const a of meta.room.assetBindings){
 const data=pinned('room',a.file);assert.equal(data.length,a.bytes);assert.equal(hash(data),a.sha256);
 if(a.file.endsWith('.glb')){
  const row=boxManifest.assets.find(x=>'assets/'+x.file===a.file);assert.ok(row);assert.equal(row.sha256,a.sha256);
  assert.ok(pinned('boxes','assets/toys/'+row.file).equals(data));
  const c=meta.claw.assetBindings.find(x=>x.file===a.file);
  if(c){assert.equal(c.sha256,a.sha256);assert.ok(pinned('claw',a.file).equals(data))}
  const id=a.file.split('/')[2];assert.equal(LOCK[id].sha256,a.sha256);
 }
 await write(a.file,data);
}
if(seriesFixture){
 const {fixtureSources,extraGeometry}=await import('../game-series/ui-fixture-definitions.mjs');
 for(const {source,catalogId} of fixtureSources){
  const g=extraGeometry.find(x=>x.catalogId===catalogId),data=pinned('room','assets/'+source.file);assert.equal(hash(data),source.sha256);await write('assets/'+g.file,data);
  const preview='assets/previews/'+source.assetId+'-v'+source.assetVersion+'-r2.png',p=meta.room.assetBindings.find(a=>a.file===preview);assert.ok(p);const bytes=pinned('room',preview);assert.equal(hash(bytes),p.sha256);await write('assets/'+g.preview,bytes);
 }
}
for(const [id,path,dest] of [
 ['claw','licenses/_dimforge_rapier3d-compat-LICENSE','licenses/rapier-LICENSE.txt'],
 ['room','licenses/three-LICENSE.txt','licenses/three-LICENSE.txt'],
 ['room','licenses/ORIGINAL-ASSETS.txt','licenses/ORIGINAL-ASSETS.txt'],
 ['boxes','assets/toys/NOTICE.txt','assets/NOTICE.txt'],
 ['claw','icon.svg','icon.svg'],
 ['claw','lab.css','claw.css'],
 ['room','r1-style.css','r1-style.css'],
 ['room','style.css','room.css']
])await write(dest,pinned(id,path));
await write('box.css',boxChrome(pinned('boxes','style.css').toString('utf8')));
await cp('game-ui/game.css',join(out,'game.css'));if(series)await cp('game-ui/claw-win.css',join(out,'claw-win.css'));await cp('game-ui/hub.css',join(out,'hub.css'));
if(collection)await cp('game-ui/collector.css',join(out,'collector.css'));
if(activities)await cp('game-ui/activities.css',join(out,'activities.css'));
const manifest=JSON.parse(pinned('claw','manifest.webmanifest'));manifest.name=activities?'GachaBox · Игровая полка':collection?'GachaBox · Коллекционер':economy?'GachaBox · Экономика B':'GachaBox';manifest.start_url='./';manifest.scope='./';await write('manifest.webmanifest',JSON.stringify(manifest,null,2));
await write('index.html',pageHTML(await readFile('game-ui/index.html','utf8'),'hub',{economy,collection,activities,series}));
for(const [id,page] of [['claw','claw'],['boxes','boxes'],['room','room']])await write(page+'.html',pageHTML(pinned(id,'index.html').toString('utf8'),page,{economy,collection,activities,series}));
for(const [path,sha] of Object.entries(sourceLocks))assert.equal(blob(await readFile(path)),sha,path+' source drift');
const used=new Set();
const plugin={name:'exact-admitted-scene-adapters',setup(b){
 if(assembly)b.onResolve({filter:/content\.mjs$/},args=>args.path.endsWith('game-series/content.mjs')||(args.path==='./content.mjs'&&args.importer.endsWith('/game-series/registry.mjs'))?{path:'./content-pack.mjs',external:true}:null);
 b.onLoad({filter:/\.mjs$/},async a=>{
  const path=relative(process.cwd(),a.path).replaceAll('\\','/');
  if(seriesFixture&&path==='game-series/content.mjs')return {contents:"export {extraDefinitions,extraGeometry} from './ui-fixture-definitions.mjs'; export const presentation=[]; export const reviewOnly=false;",loader:'js',resolveDir:dirname(a.path)};
  const fn=transforms[path];if(!fn)return;
  const bytes=await readFile(a.path);assert.equal(blob(bytes),sourceLocks[path]);used.add(path);
  return {contents:fn(bytes.toString('utf8'),{boxCost:rules.boxCost,series}),loader:'js',resolveDir:dirname(a.path)};
 });
}};
for(const [entry,file] of [['game-ui/hub.mjs','hub.js'],['game-ui/claw.mjs','claw.js'],['forest-box/app.mjs','boxes.js'],['room-r3/app.mjs','room.js']]){
 await build({entryPoints:[entry],outfile:join(out,file),bundle:true,format:'esm',target:'safari17',minify:true,legalComments:'linked',define:{__GACHA_RULESET__:JSON.stringify(ruleset)},plugins:[plugin]});
}
assert.deepEqual([...used].sort(),Object.keys(transforms).sort());
const bundles={};for(const file of ['hub.js','claw.js','boxes.js','room.js'])bundles[file]=(await stat(join(out,file))).size;
assert.ok(bundles['claw.js']<=6*1024*1024);
for(const file of ['hub.js','boxes.js','room.js'])assert.ok(bundles[file]<=1572864,file+' boot budget');
const result={head,stage:series?'GACHA-06-C6D':activities?'GACHA-06-I5BC':collection?'GACHA-06-I4B':economy?'GACHA-06-I3':'GACHA-06-I2B',ruleset,...(series?{saveVersion:5,fixtureOnly:seriesFixture}:activities?{saveVersion:4}:collection?{saveVersion:2}:{}),...(economy?{oddsVersion:rules.oddsVersion}:{}),acceptedArtHead:art,sourcePages:pages,assetBindings:meta.room.assetBindings,bundles};
if(assembly)await write('content-pack.mjs','export const extraDefinitions=[],extraGeometry=[],presentation=[],reviewOnly=true;\n');
if(assembly){result.assemblyOnly=true;result.publish=false;}
await write('build-meta.json',JSON.stringify(result));console.log((series?'C6C_BUILD ':activities?'I5BC_BUILD ':collection?'I4B_BUILD ':economy?'I3_BUILD ':'I2B_BUILD ')+JSON.stringify(result));
