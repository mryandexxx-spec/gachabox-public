import {mkdirSync,writeFileSync,readFileSync} from 'node:fs';
import {join,dirname} from 'node:path';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {fox,firefly} from '../toy-factory/factory.mjs';
import {owl,mushroom,turtle,deer} from './recipes-v2.mjs';
import * as original from './recipes-v1.mjs';
import {SERIES,ROSTER,LOCK,LOCK_V1,versionOf,validateManifest} from './catalog.mjs';
const makers={fox,owl,'mushroom-postman':mushroom,firefly,'acorn-turtle':turtle,'moon-deer':deer};
const out=process.argv[2]||'series-dist/assets';
const gitBlob=path=>{const b=readFileSync(new URL(path,import.meta.url));return createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex')};
const kernel=gitBlob('../toy-factory/factory.mjs'),recipe=gitBlob('./recipes-v2.mjs'),packagingRecipe=gitBlob('./packaging-v2.mjs');
assert.equal(kernel,'f0178852a82cdd72f5d6c1a86b0a16f704d8978a');
assert.equal(recipe,'94db88ad7bd2161f80ad8f23837c96d16006fe14');
assert.equal(gitBlob('./recipes-v1.mjs'),'2f9ab68873b8a00e442d23143a672211b6d990ee');
assert.equal(gitBlob('./packaging.mjs'),'d9312e414dc0c23d10959ab0656312881340867e');
for(const [id,maker] of Object.entries({owl:original.owl,'mushroom-postman':original.mushroom,'acorn-turtle':original.turtle,'moon-deer':original.deer})){
 const a=maker();for(const [k,v] of Object.entries(LOCK_V1[id]))assert.equal(a.record[k],v,'old immutable version '+id+' '+k);
 console.log('SERIES_R1_PRESERVED '+id+' '+a.record.sha256);
}
const assets=[],catalog=[];
for(const r of ROSTER){const a=makers[r.id](),b=makers[r.id]();assert.ok(a.glb.equals(b.glb),'nondeterministic '+r.id);assert.equal(a.record.id,r.id);for(const [k,v] of Object.entries(LOCK[r.id]))assert.equal(a.record[k],v,r.id+' '+k);
 const {id,file,source,...metrics}=a.record;const version=versionOf(id),legacy=version===1;const path='models/'+id+'/v'+version+'.glb';mkdirSync(join(out,dirname(path)),{recursive:true});writeFileSync(join(out,path),a.glb);
 assets.push({...metrics,assetId:id,assetVersion:version,file:path,axes:'Y-up,+Z-front',units:'source-model-units-not-game-scale',pivot:metrics.bounds[0].map((v,i)=>i===1?v:(v+metrics.bounds[1][i])/2),physics:null,preview:{file:'previews/'+id+'-v'+version+'-r2.png',status:'pending'},provenance:{kind:'original',recipeId:(legacy?'t1/':'forest-v2/')+id,recipeVersion:version,recipeBlob:legacy?'cd3d7522bbd77c28dbc1b097d1f4a738c2622c42':recipe,generatorBlob:kernel,recipeCommit:legacy?'7a5dfb92c26602560aa01c896845a226fc8632e8':process.env.SERIES_HEAD||null,rights:'Original GachaBox designs and procedural source, no external assets',externalAssets:false}});
 catalog.push({trialTypeId:r.typeId,seriesId:SERIES.id,assetId:id,assetVersion:version,displayName:r.name,shortName:r.short,rarityArt:r.rarity,material:r.material,description:r.description});
 console.log('SERIES_GENERATE '+id+' PASS '+metrics.sha256+' '+metrics.triangles+' triangles '+metrics.bytes+' bytes');
}
const series={...SERIES,packaging:{...SERIES.packaging,recipeBlob:packagingRecipe,recipeVersion:2,recipeCommit:process.env.SERIES_HEAD||null}};
const manifest={schemaVersion:2,reviewRevision:2,scope:'trial-art-only',series,assets,catalog};validateManifest(manifest);mkdirSync(out,{recursive:true});writeFileSync(join(out,'manifest.json'),JSON.stringify(manifest,null,2)+'\n');
