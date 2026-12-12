import {build} from 'esbuild';
import {mkdir,cp,rm,writeFile,readFile,stat} from 'node:fs/promises';
import {join,dirname,relative} from 'node:path';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {roomArt} from '../theme-blue/palette.mjs';
import {GEOMETRY} from '../room-r2/core/placement.mjs';
import {GLADE,DECOR,GLADE_STYLES} from './core/placement.mjs';
const dir='room-r3-dist',testDir='room-r3-test-dist',pages='ca5fb20adcb229b5f3bd75de6e55fe784cb1a19b',artHead='e3a0b608f1dc58c6d40d7073a2625a1c4af3e5fb';
const readPinned=p=>execFileSync('git',['show',pages+':room-blue/'+p],{maxBuffer:6*1024*1024});
const hash=b=>createHash('sha256').update(b).digest('hex'),blob=b=>createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');
const old=JSON.parse(readPinned('build-meta.json'));assert.equal(old.head,'13fc645ba6ca3c9b2f4d81557347702e9a67b078');assert.equal(old.acceptedArtHead,artHead);assert.equal(old.assetBindings.length,12);
await rm(dir,{recursive:true,force:true});await rm(testDir,{recursive:true,force:true});await mkdir(dir,{recursive:true});await mkdir(testDir,{recursive:true});
for(const a of old.assetBindings){const b=readPinned(a.file);assert.equal(b.length,a.bytes);assert.equal(hash(b),a.sha256);const p=join(dir,a.file);await mkdir(dirname(p),{recursive:true});await writeFile(p,b);}
for(const g of GEOMETRY.items)assert.equal(old.assetBindings.find(a=>a.file==='assets/'+g.file)?.sha256,g.sha256);
for(const p of ['r1-style.css','licenses/three-LICENSE.txt','licenses/ORIGINAL-ASSETS.txt']){const target=join(dir,p);await mkdir(dirname(target),{recursive:true});await writeFile(target,readPinned(p));}
for(const p of ['index.html','style.css'])await cp('room-r3/'+p,dir+'/'+p);
let used=false;
await build({entryPoints:['room-r3/app.mjs'],bundle:true,format:'esm',target:'safari17',minify:true,legalComments:'linked',outfile:dir+'/app.js',plugins:[{name:'exact-blue-gallery-art',setup(b){b.onLoad({filter:/art\.mjs$/},async a=>{if(relative(process.cwd(),a.path).replaceAll('\\','/')!=='room-r2/visual/art.mjs')return;const bytes=await readFile(a.path);assert.equal(blob(bytes),'cffadfd8fb27e9c2d8af1ec6a61649161ad50b55');used=true;return {contents:roomArt(bytes.toString('utf8')),loader:'js',resolveDir:dirname(a.path)};});}}]});
assert.ok(used,'admitted BLUE art adapter applied');
await build({entryPoints:['room-r3/test/harness.mjs'],bundle:true,format:'esm',target:'safari17',outfile:testDir+'/harness.js'});
await writeFile(testDir+'/harness.html','<!doctype html><meta charset="utf-8"><title>R3 test harness only</title><script type="module" src="harness.js"></script>');
const appBytes=(await stat(dir+'/app.js')).size,bootBytes=appBytes+(await stat(dir+'/index.html')).size+(await stat(dir+'/style.css')).size+(await stat(dir+'/r1-style.css')).size;
assert.ok(bootBytes<=1572864,'room boot budget');assert.ok(appBytes+old.modelBytes+old.previewBytes<=7*1024*1024,'room static asset budget');
await writeFile(dir+'/build-meta.json',JSON.stringify({head:process.env.ROOM_HEAD||'local',stage:'GACHA-05-R3',acceptedArtHead:artHead,basePages:pages,baseBlueHead:old.head,geometryVersion:3,geometrySha256:hash(Buffer.from(JSON.stringify({geometry:GEOMETRY,glade:GLADE,decor:DECOR,styles:GLADE_STYLES}))),assetBindings:old.assetBindings,appBytes,modelBytes:old.modelBytes,previewBytes:old.previewBytes,bootBytes}));
console.log('R3_BUILD '+JSON.stringify({appBytes,bootBytes,modelBytes:old.modelBytes,previewBytes:old.previewBytes,assets:old.assetBindings.length}));
