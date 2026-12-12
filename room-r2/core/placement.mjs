import * as LegacyR1 from '../../room/core/placement.mjs';
export function createPlacementV2(base=LegacyR1){
const {GEOMETRY:R1,itemGeometry,canonicalYaw,validateOwnership,overlaps,footprint:oldFootprint,validateLayout:validateR1}=base;
const freeze=o=>{if(o&&typeof o==='object'&&!Object.isFrozen(o)){Object.freeze(o);for(const v of Object.values(o))freeze(v);}return o;};
const STYLES=freeze({walls:['ivory','rose','lavender'],floor:['stone','oak','walnut'],display:['champagne','rose','plum'],light:['studio','warm','evening']});
const DEFAULT_STYLE=freeze({walls:'ivory',floor:'stone',display:'champagne',light:'studio'});
const FURNITURE=freeze([
 {id:'cabinet',name:'Витрина',width:1.64,depth:.72,height:2.04,x:0,z:-.95,yaw:0},
 {id:'console',name:'Консоль',width:.80,depth:.52,height:.76,x:1.27,z:-.82,yaw:0},
 {id:'pedestal',name:'Постамент',width:.48,depth:.48,height:.52,x:0,z:.82,yaw:0},
 {id:'lamp',name:'Торшер',width:.56,depth:.56,height:1.66,x:-1.24,z:-.68,yaw:0},
 {id:'pouffe',name:'Пуф',width:.60,depth:.60,height:.43,x:1.14,z:.61,yaw:0},
 {id:'plant',name:'Растение',width:.56,depth:.56,height:.80,x:-1.27,z:.74,yaw:0}
]);
const FLOOR=freeze({minX:-1.70,maxX:1.76,minZ:-1.36,maxZ:1.46});
const GEOMETRY=freeze({...R1,layoutVersion:2,schemaVersion:2,supports:[
 ...R1.supports.map(s=>({...s,x:0,z:0,parentId:'cabinet',name:'Витрина · '+({'gallery-shelf-1':'нижняя','gallery-shelf-2':'средняя','gallery-shelf-3':'верхняя'}[s.id])})),
 {id:'console-top',parentId:'console',name:'Консоль',x:0,z:0,y:.76,width:.74,depth:.46,height:.68},
 {id:'pedestal-top',parentId:'pedestal',name:'Постамент',x:0,z:0,y:.52,width:.43,depth:.43,height:.68}
]});
const fMap=new Map(FURNITURE.map(x=>[x.id,x])),sMap=new Map(GEOMETRY.supports.map(x=>[x.id,x]));
const fail=code=>{throw Error(code)},ok=(v,code)=>{if(!v)fail(code)};
const keys=(o,k)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===k.length&&k.every(x=>Object.hasOwn(o,x));
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b),copy=x=>structuredClone(x);
const safeInt=x=>Number.isSafeInteger(x)&&x>=0,TAU=Math.PI*2,GAP=GEOMETRY.clearance,EPS=1e-8;
const identity=s=>s?{sessionId:s.sessionId,seriesId:s.seriesId,catalogVersion:s.catalogVersion}:null;
const mapOwned=o=>new Map(o.items.map(x=>[x.instanceId,x]));
const poseOK=p=>[p.x,p.z,p.yaw].every(Number.isFinite)&&Math.abs(p.x)<=10&&Math.abs(p.z)<=10&&p.yaw>=0&&p.yaw<TAU;
function supportGeometry(id){const s=sMap.get(id);if(!s)fail('UNKNOWN_SUPPORT');return s;}
function furnitureGeometry(id){const f=fMap.get(id);if(!f)fail('UNKNOWN_FURNITURE');return f;}
function defaultFurniture(){return FURNITURE.map(({id,x,z,yaw})=>({id,x,z,yaw}));}
function localToWorld(parent,x,z){const c=Math.cos(parent.yaw),s=Math.sin(parent.yaw);return {x:parent.x+c*x+s*z,z:parent.z-s*x+c*z};}
function worldToLocal(parent,x,z){const dx=x-parent.x,dz=z-parent.z,c=Math.cos(parent.yaw),s=Math.sin(parent.yaw);return {x:c*dx-s*dz,z:s*dx+c*dz};}
function worldSupport(layout,id){const s=supportGeometry(id),p=layout.furniture.find(x=>x.id===s.parentId);ok(p,'MISSING_PARENT');return {...s,...localToWorld(p,s.x,s.z),yaw:p.yaw};}
function worldPose(layout,p){const s=worldSupport(layout,p.supportId);return {...localToWorld(s,p.x,p.z),y:s.y,yaw:canonicalYaw(s.yaw+p.yaw)};}
function furnitureRect(p){const f=furnitureGeometry(p.id),a=f.width/2,b=f.depth/2,c=Math.cos(p.yaw),s=Math.sin(p.yaw);return {center:[p.x,p.z],half:[a,b],axes:[[c,-s],[s,c]],extent:[Math.abs(c)*a+Math.abs(s)*b,Math.abs(s)*a+Math.abs(c)*b]};}
function validateFurniture(p,others){
 ok(keys(p,['id','x','z','yaw'])&&fMap.has(p.id)&&poseOK(p),'INVALID_FURNITURE');
 const f=furnitureRect(p),[a,b]=f.extent;
 ok(p.x-a-GAP>=FLOOR.minX-EPS&&p.x+a+GAP<=FLOOR.maxX+EPS&&p.z-b-GAP>=FLOOR.minZ-EPS&&p.z+b+GAP<=FLOOR.maxZ+EPS,'FLOOR_BOUNDARY');
 for(const q of others)if(q.id!==p.id)ok(!overlaps(f,furnitureRect(q)),'FURNITURE_OVERLAP');
 return p;
}
function footprint(catalogId,p){return {...oldFootprint(catalogId,{...p,supportId:R1.supports[0].id}),support:supportGeometry(p.supportId)};}
function validatePose(p,map,others){
 ok(keys(p,['instanceId','supportId','x','z','yaw'])&&map.has(p.instanceId),'UNOWNED_INSTANCE');ok(poseOK(p),'INVALID_POSE');
 const f=footprint(map.get(p.instanceId).catalogId,p),s=f.support;
 ok(Math.abs(p.x)+f.extent[0]+GAP<=s.width/2+EPS&&Math.abs(p.z)+f.extent[1]+GAP<=s.depth/2+EPS&&f.height+GAP<=s.height+EPS,'OUTSIDE_SUPPORT');
 for(const q of others)if(q.instanceId!==p.instanceId&&q.supportId===p.supportId)ok(!overlaps(f,footprint(map.get(q.instanceId).catalogId,q)),'OVERLAP');
 return p;
}
function initialLayout(owned){validateOwnership(owned);return {schema:2,layoutVersion:2,source:identity(owned.source),sourceRevision:owned.source?.revision??null,revision:0,placements:[],furniture:defaultFurniture(),style:copy(DEFAULT_STYLE)};}
function validateLayout(l,owned){
 validateOwnership(owned);ok(keys(l,['schema','layoutVersion','source','sourceRevision','revision','placements','furniture','style'])&&l.schema===2&&l.layoutVersion===2&&safeInt(l.revision)&&Array.isArray(l.placements)&&Array.isArray(l.furniture)&&l.furniture.length===FURNITURE.length,'INVALID_LAYOUT');
 if(owned.source===null)ok(l.source===null&&l.sourceRevision===null&&l.placements.length===0,'SOURCE_MISSING');
 else {ok(keys(l.source,['sessionId','seriesId','catalogVersion'])&&Object.entries(identity(owned.source)).every(([k,v])=>l.source[k]===v),'SOURCE_CHANGED');ok(safeInt(l.sourceRevision)&&l.sourceRevision<=owned.source.revision,'SOURCE_ROLLBACK');}
 ok(keys(l.style,Object.keys(STYLES))&&Object.entries(l.style).every(([k,v])=>STYLES[k].includes(v)),'INVALID_STYLE');
 const ids=new Set(),checked=[];for(const p of l.furniture){ok(p&&!ids.has(p.id),'DUPLICATE_FURNITURE');validateFurniture(p,checked);ids.add(p.id);checked.push(p);}
 const map=mapOwned(owned),instances=new Set(),placed=[];for(const p of l.placements){ok(p&&!instances.has(p.instanceId),'DUPLICATE_PLACEMENT');validatePose(p,map,placed);instances.add(p.instanceId);placed.push(p);}
 return l;
}
function migrateR1(legacy,owned){if(legacy===undefined)return validateLayout(initialLayout(owned),owned);validateR1(legacy,owned);return validateLayout({...initialLayout(owned),sourceRevision:legacy.sourceRevision,revision:legacy.revision,placements:copy(legacy.placements)},owned);}
function readLayout(raw,owned,legacy){
 if(raw===undefined)return migrateR1(legacy,owned);
 if(raw?.source===null&&owned.source!==null){
  validateLayout(raw,{source:null,items:[]});ok(Number.isSafeInteger(raw.revision+1),'REVISION_EXHAUSTED');
  return validateLayout({...raw,source:identity(owned.source),sourceRevision:owned.source.revision,revision:raw.revision+1},owned);
 }
 return validateLayout(raw,owned);
}
function placementVerdict(layout,owned,pose){try{validateLayout(layout,owned);const p={instanceId:pose.instanceId,supportId:pose.supportId,x:pose.x,z:pose.z,yaw:canonicalYaw(pose.yaw)};return {valid:true,pose:validatePose(p,mapOwned(owned),layout.placements)};}catch(e){return {valid:false,reason:e.message};}}
function furnitureVerdict(layout,owned,pose){try{validateLayout(layout,owned);const p={id:pose.id,x:pose.x,z:pose.z,yaw:canonicalYaw(pose.yaw)};return {valid:true,pose:validateFurniture(p,layout.furniture)};}catch(e){return {valid:false,reason:e.message};}}
const round=x=>Math.round(x*1e6)/1e6;
const candidates=s=>{const a=s.parentId==='cabinet'?R1.autoAnchors.map(x=>[...x]):[[0,0]];for(let z=-s.depth/2+GAP;z<=s.depth/2-GAP+EPS;z+=.06)for(let x=-s.width/2+GAP;x<=s.width/2-GAP+EPS;x+=.06)a.push([round(x),round(z)]);return a;};
const grids=new Map(GEOMETRY.supports.map(s=>[s.id,candidates(s)]));
function transition(layout,owned,command){
 validateLayout(layout,owned);ok(command&&typeof command.type==='string','INVALID_COMMAND');
 const map=mapOwned(owned);let placements=copy(layout.placements),furniture=copy(layout.furniture),style=copy(layout.style);
 if(command.type==='place'){
  ok(keys(command,['type','instanceId','supportId','x','z','yaw']),'INVALID_COMMAND');const p={instanceId:command.instanceId,supportId:command.supportId,x:command.x,z:command.z,yaw:canonicalYaw(command.yaw)};
  validatePose(p,map,placements);const i=placements.findIndex(x=>x.instanceId===p.instanceId);if(i<0)placements.push(p);else placements[i]=p;
 }else if(command.type==='store'){
  ok(keys(command,['type','instanceId'])&&map.has(command.instanceId),'UNOWNED_INSTANCE');placements=placements.filter(p=>p.instanceId!==command.instanceId);
 }else if(command.type==='furniture'){
  ok(keys(command,['type','id','x','z','yaw']),'INVALID_COMMAND');const p={id:command.id,x:command.x,z:command.z,yaw:canonicalYaw(command.yaw)};validateFurniture(p,furniture);furniture[furniture.findIndex(x=>x.id===p.id)]=p;
 }else if(command.type==='style'){
  ok(keys(command,['type','key','value'])&&Object.hasOwn(STYLES,command.key)&&STYLES[command.key].includes(command.value),'INVALID_STYLE');style[command.key]=command.value;
 }else if(command.type==='auto'){
  ok(keys(command,['type']),'INVALID_COMMAND');const placed=new Set(placements.map(p=>p.instanceId)),impossible=new Set();
  for(const item of owned.items){
   if(placed.has(item.instanceId)||impossible.has(item.catalogId))continue;let found=null;
   outer:for(const stage of [0,1])for(const s of GEOMETRY.supports){const n=s.parentId==='cabinet'?3:1,g=grids.get(s.id);
    for(const [x,z] of stage===0?g.slice(0,n):g.slice(n))for(const yaw of [0,Math.PI/2]){const p={instanceId:item.instanceId,supportId:s.id,x,z,yaw};try{validatePose(p,map,placements);found=p;break outer;}catch(e){if(!['OUTSIDE_SUPPORT','OVERLAP'].includes(e.message))throw e;}}
   }
   if(found){placements.push(found);placed.add(item.instanceId);}else impossible.add(item.catalogId);
  }
 }else fail('INVALID_COMMAND');
 if(equal(placements,layout.placements)&&equal(furniture,layout.furniture)&&equal(style,layout.style))return layout;
 ok(Number.isSafeInteger(layout.revision+1),'REVISION_EXHAUSTED');
 return validateLayout({...layout,sourceRevision:owned.source?.revision??null,revision:layout.revision+1,placements,furniture,style},owned);
}
function encodeLayout(layout,owned){return JSON.stringify(validateLayout(layout,owned));}
function decodeLayout(json,owned){ok(typeof json==='string'&&json.length<=100000,'INVALID_LAYOUT_JSON');let o;try{o=JSON.parse(json);}catch{fail('INVALID_LAYOUT_JSON');}return o?.schema===1?migrateR1(o,owned):validateLayout(o,owned);}
function isPristine(l,owned){return l.revision===0&&equal(l,initialLayout(owned));}
return Object.freeze({itemGeometry,canonicalYaw,validateOwnership,overlaps,STYLES,DEFAULT_STYLE,FURNITURE,FLOOR,GEOMETRY,supportGeometry,furnitureGeometry,defaultFurniture,localToWorld,worldToLocal,worldSupport,worldPose,furnitureRect,footprint,initialLayout,validateLayout,migrateR1,readLayout,placementVerdict,furnitureVerdict,transition,encodeLayout,decodeLayout,isPristine});
}
export const {itemGeometry,canonicalYaw,validateOwnership,overlaps,STYLES,DEFAULT_STYLE,FURNITURE,FLOOR,GEOMETRY,supportGeometry,furnitureGeometry,defaultFurniture,localToWorld,worldToLocal,worldSupport,worldPose,furnitureRect,footprint,initialLayout,validateLayout,migrateR1,readLayout,placementVerdict,furnitureVerdict,transition,encodeLayout,decodeLayout,isPristine}=createPlacementV2();
