import * as LegacyR2 from '../../room-r2/core/placement.mjs';
export function createPlacementV3(R2=LegacyR2){
const GLADE=Object.freeze({id:'forest-glade',name:'Лесной уголок',width:1.80,depth:1.28,y:.18,height:.80});
const DECOR=Object.freeze([
 Object.freeze({id:'log',name:'Лесное брёвнышко',width:.34,depth:.16,height:.17,x:-.60,z:-.43,yaw:0}),
 Object.freeze({id:'mushrooms',name:'Грибная семейка',width:.24,depth:.22,height:.25,x:.53,z:-.43,yaw:0}),
 Object.freeze({id:'lantern',name:'Лесной фонарик',width:.18,depth:.18,height:.32,x:0,z:-.48,yaw:0})
]);
const GLADE_STYLES=Object.freeze({light:Object.freeze(['day','golden','twilight']),background:Object.freeze(['mist','woodland','night'])});
const DEFAULT_GLADE_STYLE=Object.freeze({light:'day',background:'mist'});
const GAP=R2.GEOMETRY.clearance,EPS=1e-8,TAU=Math.PI*2;
const mapDecor=new Map(DECOR.map(d=>[d.id,d]));
const fail=code=>{throw Error(code)},ok=(v,code)=>{if(!v)fail(code)};
const keys=(o,k)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===k.length&&k.every(x=>Object.hasOwn(o,x));
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b),copy=x=>structuredClone(x);
const roomKeys=['schema','layoutVersion','source','sourceRevision','revision','placements','furniture','style'];
const isGlade=p=>p.supportId===GLADE.id;
const validPose=p=>[p.x,p.z,p.yaw].every(Number.isFinite)&&Math.abs(p.x)<=10&&Math.abs(p.z)<=10&&p.yaw>=0&&p.yaw<TAU;
const defaultDecor=()=>DECOR.map(({id,x,z,yaw})=>({id,x,z,yaw}));
function roomProjection(l){return {schema:2,layoutVersion:2,source:l.source,sourceRevision:l.sourceRevision,revision:l.revision,placements:l.placements.filter(p=>!isGlade(p)),furniture:l.furniture,style:l.style};}
function decorGeometry(id){const d=mapDecor.get(id);ok(d,'UNKNOWN_DECOR');return d;}
function decorRect(p){const d=decorGeometry(p.id),a=d.width/2,b=d.depth/2,c=Math.cos(p.yaw),s=Math.sin(p.yaw);return {center:[p.x,p.z],half:[a,b],axes:[[c,-s],[s,c]],extent:[Math.abs(c)*a+Math.abs(s)*b,Math.abs(s)*a+Math.abs(c)*b],height:d.height};}
function gladeFootprint(id,p){return {...R2.footprint(id,{...p,supportId:R2.GEOMETRY.supports[0].id}),support:GLADE};}
function inGlade(r){ok(Math.abs(r.center[0])+r.extent[0]+GAP<=GLADE.width/2+EPS&&Math.abs(r.center[1])+r.extent[1]+GAP<=GLADE.depth/2+EPS&&r.height+GAP<=GLADE.height+EPS,'OUTSIDE_GLADE');}
function checkDecor(p,others,toys,map){
 ok(keys(p,['id','x','z','yaw'])&&mapDecor.has(p.id)&&validPose(p),'INVALID_DECOR');
 const r=decorRect(p);inGlade(r);
 for(const q of others)if(q.id!==p.id)ok(!R2.overlaps(r,decorRect(q)),'DECOR_OVERLAP');
 for(const q of toys)if(isGlade(q))ok(!R2.overlaps(r,gladeFootprint(map.get(q.instanceId).catalogId,q)),'DECOR_TOY_OVERLAP');
 return p;
}
function checkToy(p,map,others,decor){
 ok(keys(p,['instanceId','supportId','x','z','yaw'])&&map.has(p.instanceId),'UNOWNED_INSTANCE');ok(isGlade(p)&&validPose(p),'INVALID_POSE');
 const r=gladeFootprint(map.get(p.instanceId).catalogId,p);inGlade(r);
 for(const q of others)if(q.instanceId!==p.instanceId&&isGlade(q))ok(!R2.overlaps(r,gladeFootprint(map.get(q.instanceId).catalogId,q)),'OVERLAP');
 for(const q of decor)ok(!R2.overlaps(r,decorRect(q)),'DECOR_TOY_OVERLAP');
 return p;
}
const mapOwned=o=>new Map(o.items.map(x=>[x.instanceId,x]));
function validateLayout(l,owned){
 R2.validateOwnership(owned);
 ok(keys(l,[...roomKeys,'decor','gladeStyle'])&&l.schema===3&&l.layoutVersion===3&&Array.isArray(l.placements)&&Array.isArray(l.decor)&&l.decor.length===DECOR.length,'INVALID_LAYOUT');
 const ids=new Set();for(const p of l.placements){ok(p&&typeof p.instanceId==='string'&&!ids.has(p.instanceId),'DUPLICATE_PLACEMENT');ids.add(p.instanceId);}
 R2.validateLayout(roomProjection(l),owned);
 ok(keys(l.gladeStyle,Object.keys(GLADE_STYLES))&&Object.entries(l.gladeStyle).every(([k,v])=>GLADE_STYLES[k].includes(v)),'INVALID_GLADE_STYLE');
 const map=mapOwned(owned),checked=[],decorIds=new Set(),toys=[];
 for(const p of l.decor){ok(p&&!decorIds.has(p.id),'DUPLICATE_DECOR');checkDecor(p,checked,[],map);decorIds.add(p.id);checked.push(p);}
 for(const p of l.placements)if(isGlade(p)){checkToy(p,map,toys,l.decor);toys.push(p);}
 return l;
}
function migrateR2(r2,owned){R2.validateLayout(r2,owned);return validateLayout({...copy(r2),schema:3,layoutVersion:3,decor:defaultDecor(),gladeStyle:copy(DEFAULT_GLADE_STYLE)},owned);}
function readLayout(raw,owned,r2,r1){
 if(raw===undefined)return migrateR2(R2.readLayout(r2,owned,r1),owned);
 if(raw?.source===null&&owned.source!==null){validateLayout(raw,{source:null,items:[]});const next=R2.readLayout(roomProjection(raw),owned);return validateLayout({...raw,source:next.source,sourceRevision:next.sourceRevision,revision:next.revision},owned);}
 return validateLayout(raw,owned);
}
function worldPose(l,p){return isGlade(p)?{x:p.x,y:GLADE.y,z:p.z,yaw:p.yaw}:R2.worldPose(roomProjection(l),p);}
function locationOf(l,id){const p=l.placements.find(p=>p.instanceId===id);return p?(isGlade(p)?'glade':'room'):'storage';}
const canonical=p=>({instanceId:p.instanceId,supportId:p.supportId,x:p.x,z:p.z,yaw:R2.canonicalYaw(p.yaw)});
const upsert=(a,p,key)=>{const i=a.findIndex(q=>q[key]===p[key]);if(i<0)a.push(p);else a[i]=p;};
const grid=(()=>{const a=[];for(const z of [-.12,.34])for(const x of [-.52,0,.52])a.push([x,z]);for(let z=-GLADE.depth/2+GAP;z<=GLADE.depth/2-GAP+EPS;z+=.06)for(let x=-GLADE.width/2+GAP;x<=GLADE.width/2-GAP+EPS;x+=.06)a.push([Math.round(x*1e6)/1e6,Math.round(z*1e6)/1e6]);return a;})();
function transition(l,owned,command){
 validateLayout(l,owned);ok(command&&typeof command.type==='string','INVALID_COMMAND');
 let placements=copy(l.placements),furniture=copy(l.furniture),style=copy(l.style),decor=copy(l.decor),gladeStyle=copy(l.gladeStyle);
 const map=mapOwned(owned),room=roomProjection(l);
 if(command.type==='place'){
  ok(keys(command,['type','instanceId','supportId','x','z','yaw']),'INVALID_COMMAND');const p=canonical(command);
  if(isGlade(p))checkToy(p,map,placements,decor);else R2.transition(room,owned,{type:'place',...p});
  upsert(placements,p,'instanceId');
 }else if(command.type==='store'){
  ok(keys(command,['type','instanceId'])&&map.has(command.instanceId),'UNOWNED_INSTANCE');placements=placements.filter(p=>p.instanceId!==command.instanceId);
 }else if(command.type==='decor'){
  ok(keys(command,['type','id','x','z','yaw']),'INVALID_COMMAND');const p={id:command.id,x:command.x,z:command.z,yaw:R2.canonicalYaw(command.yaw)};checkDecor(p,decor,placements,map);upsert(decor,p,'id');
 }else if(command.type==='glade-style'){
  ok(keys(command,['type','key','value'])&&Object.hasOwn(GLADE_STYLES,command.key)&&GLADE_STYLES[command.key].includes(command.value),'INVALID_GLADE_STYLE');gladeStyle[command.key]=command.value;
 }else if(command.type==='furniture'||command.type==='style'){
  const r=R2.transition(room,owned,command);furniture=r.furniture;style=r.style;
 }else if(command.type==='auto'){
  ok(keys(command,['type','target'])&&['room','glade'].includes(command.target),'INVALID_COMMAND');
  if(command.target==='room'){
   const inGlade=new Set(placements.filter(isGlade).map(p=>p.instanceId));
   const r=R2.transition(room,{source:owned.source,items:owned.items.filter(i=>!inGlade.has(i.instanceId))},{type:'auto'});
   const seen=new Set(placements.map(p=>p.instanceId));placements.push(...r.placements.filter(p=>!seen.has(p.instanceId)));
  }else{
   const seen=new Set(placements.map(p=>p.instanceId)),impossible=new Set();
   for(const i of owned.items){if(seen.has(i.instanceId)||impossible.has(i.catalogId))continue;let found=null;
    outer:for(const [x,z] of grid)for(const yaw of [0,Math.PI/2]){const p={instanceId:i.instanceId,supportId:GLADE.id,x,z,yaw};try{checkToy(p,map,placements,decor);found=p;break outer;}catch(e){if(!['OUTSIDE_GLADE','OVERLAP','DECOR_TOY_OVERLAP'].includes(e.message))throw e;}}
    if(found){placements.push(found);seen.add(i.instanceId);}else impossible.add(i.catalogId);
   }
  }
 }else fail('INVALID_COMMAND');
 if(equal([placements,furniture,style,decor,gladeStyle],[l.placements,l.furniture,l.style,l.decor,l.gladeStyle]))return l;
 ok(Number.isSafeInteger(l.revision+1),'REVISION_EXHAUSTED');
 return validateLayout({...l,revision:l.revision+1,sourceRevision:owned.source?.revision??null,placements,furniture,style,decor,gladeStyle},owned);
}
function placementVerdict(l,o,p){try{const pose=canonical(p);transition(l,o,{type:'place',...pose});return {valid:true,pose};}catch(e){return {valid:false,reason:e.message};}}
function decorVerdict(l,o,p){try{const pose={id:p.id,x:p.x,z:p.z,yaw:R2.canonicalYaw(p.yaw)};transition(l,o,{type:'decor',...pose});return {valid:true,pose};}catch(e){return {valid:false,reason:e.message};}}
function encodeLayout(l,o){return JSON.stringify(validateLayout(l,o));}
function decodeLayout(s,o){ok(typeof s==='string'&&s.length<=100000,'INVALID_LAYOUT_JSON');let l;try{l=JSON.parse(s);}catch{fail('INVALID_LAYOUT_JSON');}return validateLayout(l,o);}
function isPristine(l,o){return l.revision===0&&equal(l,readLayout(undefined,o));}
return Object.freeze({GLADE,DECOR,GLADE_STYLES,DEFAULT_GLADE_STYLE,roomProjection,decorGeometry,decorRect,gladeFootprint,validateLayout,migrateR2,readLayout,worldPose,locationOf,transition,placementVerdict,decorVerdict,encodeLayout,decodeLayout,isPristine});
}
export const {GLADE,DECOR,GLADE_STYLES,DEFAULT_GLADE_STYLE,roomProjection,decorGeometry,decorRect,gladeFootprint,validateLayout,migrateR2,readLayout,worldPose,locationOf,transition,placementVerdict,decorVerdict,encodeLayout,decodeLayout,isPristine}=createPlacementV3();
