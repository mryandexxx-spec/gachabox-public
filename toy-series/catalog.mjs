// Trial art catalog, never an ownership/RNG catalog.
export const SERIES=Object.freeze({id:'forest-secrets',version:1,name:'Лесные секреты',status:'trial',palette:['#f5ebe1','#b7aacf','#b98d70','#d7c6a9'],displayTheme:'Лесная поляна · листья и созвездия',packaging:{id:'forest-secrets-carton',version:2,preview:{file:'previews/packaging-v2.png',status:'pending'},source:'original closed series carton',sameForAllItems:true}});
export const ROSTER=Object.freeze([
 {id:'fox',typeId:'forest-fox',name:'Лисёнок',short:'Лисёнок',rarity:'common',material:'Плюш · ткань · вышивка',description:'Лесной путешественник с шарфиком и кармашком.'},
 {id:'owl',typeId:'forest-owl',name:'Сонный совёнок',short:'Совёнок',rarity:'common',material:'Плюш · вышивка',description:'Сонный хранитель тихой поляны; укрылся крылышками.'},
 {id:'mushroom-postman',typeId:'forest-mushroom-postman',name:'Грибочек-почтальон',short:'Почтальон',rarity:'common',material:'Матовый винил · сатин',description:'Носит лесные письма в маленькой сумке.'},
 {id:'firefly',typeId:'forest-firefly',name:'Дух светлячка',short:'Светлячок',rarity:'rare',material:'Винил · сатин · янтарь',description:'Освещает тропинку маленьким фонариком.'},
 {id:'acorn-turtle',typeId:'forest-acorn-turtle',name:'Черепашка с домиком',short:'Черепашка',rarity:'ultra',material:'Винил · сатин · янтарь',description:'Миниатюрный домик-жёлудь путешествует на панцире.'},
 {id:'moon-deer',typeId:'forest-moon-deer',name:'Лунный олень',short:'Лунный олень',rarity:'secret',material:'Винил · сатин · золотистые детали',description:'Хранитель луны с ветвистыми рогами и лунной подставкой.'}
]);
export const LOCK_V1=Object.freeze({
 fox:{sha256:'e8372a22b2ae5dee8793ef6a4e5effa0c12f318853b2145b8597e218dedf97c1',bytes:788876,triangles:22336,materials:3},
 owl:{sha256:'cabe5c12fdec6152b6ebc6523f0b431429ecd7fe4f799799dd895b33cb3f6bb2',bytes:468268,triangles:13116,materials:3},
 'mushroom-postman':{sha256:'70c6c4d687216eed6b6174e6f702bda66b7c9b56079f04b3fa8a50d28ec116b9',bytes:655536,triangles:18572,materials:3},
 firefly:{sha256:'5413186cfc83dcbd33c7aadb498c07322d064678e19ece54ab27bb8d9a9dabda',bytes:706660,triangles:20076,materials:4},
 'acorn-turtle':{sha256:'bf8d6b4a2cb93d458ac5b67697d66ca1736fc9c1296208ddba6c42543abc07f6',bytes:804484,triangles:22732,materials:4},
 'moon-deer':{sha256:'349b04d21386a505b5d7d225ba9ba5be13d5482a32d83c47fb2e1f76220a33b6',bytes:762800,triangles:21528,materials:4}
});
export const LOCK_V2=Object.freeze({
 owl:{sha256:'60197d0da132d85fb4f45fbf327f450b63021e829aa31d112f7f19a45b3227f4',bytes:516716,triangles:14396,materials:3},
 'mushroom-postman':{sha256:'eff720257babd21977be71c8d36004bcb19372d38808151c0a4a32ecedb25707',bytes:703212,triangles:19868,materials:3},
 'acorn-turtle':{sha256:'535076049fb7ebe02801c4b07f9a2ef67e843710f3ea94a5e72a03f1c1d603d5',bytes:852932,triangles:24012,materials:4},
 'moon-deer':{sha256:'14931c45cf56ff2f9ccd97500ba0839d358a850ef4932b4622e24b4b82f39ace',bytes:841944,triangles:23688,materials:4}
});
export const LOCK=Object.freeze({...LOCK_V1,...LOCK_V2});
export const versionOf=id=>Object.hasOwn(LOCK_V2,id)?2:1;
export const LIMITS=Object.freeze({triangles:25000,bytes:1572864,materials:4,textureSize:1024,bootWithoutModel:1572864,bootWithModel:2621440});
const ok=(condition,code)=>{if(!condition)throw Error(code)};
const int=n=>Number.isSafeInteger(n)&&n>0,hex=(x,n)=>typeof x==='string'&&new RegExp('^[0-9a-f]{'+n+'}$').test(x),vec=v=>Array.isArray(v)&&v.length===3&&v.every(Number.isFinite);
const forbidden=['instanceId','catalogId','weight','price','odds','probability','chance','ownerId'];
const noGameFields=o=>ok(!forbidden.some(k=>Object.hasOwn(o,k)),'GAMEPLAY_FIELD');
export function validateManifest(m,{requirePreviews=false}={}){
 ok(m.schemaVersion===2&&m.reviewRevision===2&&m.scope==='trial-art-only'&&m.series?.id===SERIES.id&&m.series.version===1&&m.series.status==='trial'&&m.catalog?.length===ROSTER.length&&m.assets?.length===ROSTER.length,'MANIFEST_ROOT');
 noGameFields(m);noGameFields(m.series);
 const preview=(p,file)=>{ok(p?.file===file,'PREVIEW_PATH');if(requirePreviews)ok(p.status==='ready'&&hex(p.sha256,64)&&int(p.bytes)&&p.bytes<=131072,'PREVIEW_NOT_READY');else ok(p.status==='pending'||p.status==='ready','PREVIEW_STATUS')};
 ok(m.series.packaging.id===SERIES.packaging.id&&m.series.packaging.version===2&&m.series.packaging.sameForAllItems===true,'PACKAGE_ID');noGameFields(m.series.packaging);preview(m.series.packaging.preview,SERIES.packaging.preview.file);
 const ids=new Set(),paths=new Set(),types=new Set();
 for(const a of m.assets){noGameFields(a);ok(typeof a.assetId==='string'&&Object.hasOwn(LOCK,a.assetId)&&a.assetVersion===versionOf(a.assetId)&&!ids.has(a.assetId),'ASSET_ID');ids.add(a.assetId);
  ok(a.file==='models/'+a.assetId+'/v'+a.assetVersion+'.glb'&&!paths.has(a.file),'ASSET_PATH');paths.add(a.file);
  const e=LOCK[a.assetId];ok(hex(a.sha256,64)&&Object.entries(e).every(([k,v])=>a[k]===v),'IMMUTABLE_ASSET_VERSION');
  ok(int(a.triangles)&&a.triangles<=LIMITS.triangles&&int(a.bytes)&&a.bytes<=LIMITS.bytes&&int(a.materials)&&a.materials<=LIMITS.materials&&int(a.vertices)&&int(a.parts),'BUDGET');
  ok(Number.isInteger(a.textures)&&a.textures>=0&&Number.isInteger(a.textureSize)&&a.textureSize>=0&&a.textureSize<=LIMITS.textureSize&&Boolean(a.textures)===Boolean(a.textureSize),'TEXTURES');
  ok(Array.isArray(a.bounds)&&a.bounds.length===2&&a.bounds.every(vec)&&a.bounds[0].every((v,i)=>v<a.bounds[1][i])&&Math.abs(a.bounds[0][1])<=.015,'BOUNDS');
  ok(a.axes==='Y-up,+Z-front'&&a.units==='source-model-units-not-game-scale'&&vec(a.pivot)&&a.pivot.every((v,i)=>Math.abs(v-(i===1?a.bounds[0][1]:(a.bounds[0][i]+a.bounds[1][i])/2))<1e-8)&&a.physics===null,'PIVOT_OR_PHYSICS');
  ok(a.provenance?.kind==='original'&&a.provenance.externalAssets===false&&a.provenance.recipeVersion===a.assetVersion&&a.provenance.recipeBlob===(a.assetVersion===2?'94db88ad7bd2161f80ad8f23837c96d16006fe14':'cd3d7522bbd77c28dbc1b097d1f4a738c2622c42')&&a.provenance.generatorBlob==='f0178852a82cdd72f5d6c1a86b0a16f704d8978a'&&typeof a.provenance.rights==='string'&&a.provenance.rights.length>0&&typeof a.provenance.recipeId==='string'&&a.provenance.recipeId.endsWith('/'+a.assetId),'PROVENANCE');
  preview(a.preview,'previews/'+a.assetId+'-v'+a.assetVersion+'-r2.png');
 }
 for(const c of m.catalog){noGameFields(c);const expected=ROSTER.find(r=>r.typeId===c.trialTypeId);ok(expected&&!types.has(c.trialTypeId)&&c.seriesId===SERIES.id&&c.assetId===expected.id&&c.assetVersion===versionOf(c.assetId)&&ids.has(c.assetId)&&c.rarityArt===expected.rarity,'CATALOG_BINDING');types.add(c.trialTypeId);ok(typeof c.displayName==='string'&&c.displayName.trim()&&typeof c.shortName==='string'&&c.shortName.trim()&&typeof c.material==='string','DISPLAY_METADATA');}
 return true;
}
