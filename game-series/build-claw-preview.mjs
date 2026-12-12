import assert from 'node:assert/strict';
import {readFile,writeFile,cp,rm,readdir,mkdir} from 'node:fs/promises';
import {join,relative} from 'node:path';
import {createHash} from 'node:crypto';
const src='game-c7-input',build='game-c6-assembly-dist',out='game-c7-preview';
const old=JSON.parse(await readFile(join(src,'build-meta.json'),'utf8')),meta=JSON.parse(await readFile(join(build,'build-meta.json'),'utf8'));
const oldIndex=JSON.parse(await readFile(join(src,'RELEASE-INDEX.json'),'utf8')),hash=b=>createHash('sha256').update(b).digest('hex');
assert.equal(old.head,'40bc09b746becb7fbc0ed9b6a5dc018d67938176');assert.equal(old.verifiedAssetCount,108);assert.equal(old.reviewOnly,true);assert.equal(meta.head,process.env.C6_HEAD);assert.equal(meta.assemblyOnly,true);
for(const [p,row] of Object.entries(oldIndex.files)){const b=await readFile(join(src,p));assert.equal(b.length,row.bytes,p);assert.equal(hash(b),row.sha256,p)}
await rm(out,{recursive:true,force:true});await cp(src,out,{recursive:true});
const paths=['hub.js','boxes.js','room.js','claw.js','claw-win.css'];
for(const p of paths)await cp(join(build,p),join(out,p));
for(const p of ['hub.js.LEGAL.txt','boxes.js.LEGAL.txt','room.js.LEGAL.txt','claw.js.LEGAL.txt']){try{await cp(join(build,p),join(out,p))}catch(e){if(e.code!=='ENOENT')throw e}}
const short=meta.head.slice(0,12);
for(const p of ['index.html','boxes.html','room.html','claw.html']){
 let html=await readFile(join(src,p),'utf8');if(p==='claw.html'){html=html.replace('<h1>Лесные секреты</h1>','<h1>Игрушечный автомат</h1>').replace('ЛЕСНЫЕ СЕКРЕТЫ <span>','ВСЕ ОТКРЫТЫЕ СЕРИИ <span>').replace('В автомате <b id="wins">0</b>','Призы / предметы <b id="wins">0</b>').replace('Управляй клешней. Пойманные игрушки попадут в твою комнату.','Игрушки — в коллекцию, цветные шарики — пустышки. Пополняй автомат, когда захочешь.').replace('</head>','<link rel="stylesheet" href="./claw-win.css"></head>')}html=html.replace(/(src="\.\/(?:hub|boxes|room|claw)\.js)(?:\?v=[^"]*)?"/g,'$1?v='+short+'"');assert.ok(html.includes('?v='+short),p);
 if(p==='claw.html'){assert.ok(html.includes('claw-win.css'));html=html.replace('href="./claw-win.css"','href="./claw-win.css?v='+short+'"')}
 await writeFile(join(out,p),html);
}
const next={...old,head:meta.head,stage:'GACHA-06-CLAW-EXPAND-01',baseHead:old.head,bundles:meta.bundles,claw:{objects:33,minPrizes:20,divider:.68,profiles:25,winPopup:true},reviewOnly:true,publish:true};
await writeFile(join(out,'build-meta.json'),JSON.stringify(next));
const files={};async function walk(dir){for(const e of await readdir(dir,{withFileTypes:true})){const p=join(dir,e.name);if(e.isDirectory())await walk(p);else{const name=relative(out,p);if(name==='RELEASE-INDEX.json')continue;const b=await readFile(p);files[name]={bytes:b.length,sha256:hash(b)}}}}await walk(out);
for(const [p,row] of Object.entries(oldIndex.files))if(p.startsWith('assets/')||p==='content-pack.mjs')assert.deepEqual(files[p],row,p);
await writeFile(join(out,'RELEASE-INDEX.json'),JSON.stringify({...oldIndex,head:meta.head,files},null,2));
const allowed=new Set([...paths,'hub.js.LEGAL.txt','boxes.js.LEGAL.txt','room.js.LEGAL.txt','claw.js.LEGAL.txt','index.html','boxes.html','room.html','claw.html','build-meta.json']);for(const [p,row] of Object.entries(files))if(!oldIndex.files[p]||oldIndex.files[p].sha256!==row.sha256)assert.ok(allowed.has(p),p);
console.log('C7_BUILD_PASS '+JSON.stringify({head:meta.head,assets:108,allAssetHashesUnchanged:true,saveVersion:5,files:Object.keys(files).length+1}));
