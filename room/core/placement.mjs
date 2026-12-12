import data from './geometry.json' with {type:'json'};

export function createPlacement(geometry=data,{mixed=false}={}){
const deepFreeze=o=>{if(o&&typeof o==='object'&&!Object.isFrozen(o)){Object.freeze(o);for(const v of Object.values(o))deepFreeze(v);}return o;};
const GEOMETRY=deepFreeze(structuredClone(geometry));
const SCHEMA=1,LAYOUT_VERSION=1;
const items=new Map(GEOMETRY.items.map(x=>[x.catalogId,x])),supports=new Map(GEOMETRY.supports.map(x=>[x.id,x]));
const fail=code=>{throw Error(code)},ok=(v,code)=>{if(!v)fail(code)};
const keys=(o,k)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===k.length&&k.every(x=>Object.hasOwn(o,x));
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b),copy=x=>structuredClone(x);
const safeInt=x=>Number.isSafeInteger(x)&&x>=0;
const TAU=Math.PI*2,EPS=1e-9,GAP=GEOMETRY.clearance;
function itemGeometry(id){const g=items.get(id);if(!g)fail('UNKNOWN_CATALOG');return g;}
function supportGeometry(id){const s=supports.get(id);if(!s)fail('UNKNOWN_SUPPORT');return s;}
function canonicalYaw(yaw){ok(Number.isFinite(yaw)&&Math.abs(yaw)<=1e6,'INVALID_YAW');const a=((yaw%TAU)+TAU)%TAU;return Math.abs(a-TAU)<EPS||a<EPS?0:a;}
function validateOwnership(owned){
 ok(keys(owned,['source','items'])&&Array.isArray(owned.items),'INVALID_OWNERSHIP');
 const s=owned.source;
 if(s===null){ok(!owned.items.length,'INVALID_OWNERSHIP');return owned;}
 ok(keys(s,['sessionId','seriesId','catalogVersion','revision'])&&typeof s.sessionId==='string'&&/^forest-[a-zA-Z0-9-]{1,73}$/.test(s.sessionId)&&s.seriesId===GEOMETRY.seriesId&&s.catalogVersion===GEOMETRY.catalogVersion&&safeInt(s.revision),'INVALID_OWNERSHIP');
 const ids=new Set(),prefix='toy:'+s.sessionId+':';
 for(const item of owned.items){ok(keys(item,['instanceId','catalogId','catalogVersion'])&&typeof item.instanceId==='string'&&item.instanceId.startsWith(prefix)&&/^[1-9][0-9]*$/.test(item.instanceId.slice(prefix.length))&&Number.isSafeInteger(Number(item.instanceId.slice(prefix.length)))&&!ids.has(item.instanceId)&&items.has(item.catalogId)&&item.catalogVersion===(mixed?(items.get(item.catalogId).catalogVersion??GEOMETRY.catalogVersion):s.catalogVersion),'INVALID_OWNED_ITEM');ids.add(item.instanceId);}
 return owned;
}
function identity(s){return {sessionId:s.sessionId,seriesId:s.seriesId,catalogVersion:s.catalogVersion};}
const ownedMap=o=>new Map(o.items.map(x=>[x.instanceId,x]));
function initialLayout(owned){validateOwnership(owned);return owned.source===null?null:{schema:SCHEMA,layoutVersion:LAYOUT_VERSION,source:identity(owned.source),sourceRevision:owned.source.revision,revision:0,placements:[]};}
function footprint(catalogId,pose){
 const g=itemGeometry(catalogId),s=supportGeometry(pose.supportId),[a,b]=g.halfExtentsXZ.map(v=>v*g.height);
 const c=Math.cos(pose.yaw),n=Math.sin(pose.yaw),axes=[[c,-n],[n,c]];
 const extent=[Math.abs(c)*a+Math.abs(n)*b,Math.abs(n)*a+Math.abs(c)*b];
 return {support:s,center:[pose.x,pose.z],half:[a,b],axes,extent,height:g.height*g.heightReserve};
}
// SAT on conservatively padded oriented rectangles. Clearance is reserved
// in each rectangle's own local axes, not an exact mesh/contact distance.
function overlaps(a,b){
 const delta=[b.center[0]-a.center[0],b.center[1]-a.center[1]],dot=(p,q)=>p[0]*q[0]+p[1]*q[1];
 const radius=(r,axis)=>r.axes.reduce((n,u,i)=>n+(r.half[i]+GAP/2)*Math.abs(dot(u,axis)),0);
 return [...a.axes,...b.axes].every(axis=>Math.abs(dot(delta,axis))<radius(a,axis)+radius(b,axis)-EPS);
}
function validatePose(p,map,others){
 ok(keys(p,['instanceId','supportId','x','z','yaw'])&&typeof p.instanceId==='string'&&map.has(p.instanceId),'UNOWNED_INSTANCE');
 ok(typeof p.supportId==='string'&&supports.has(p.supportId),'UNKNOWN_SUPPORT');
 ok([p.x,p.z,p.yaw].every(Number.isFinite)&&Math.abs(p.x)<=10&&Math.abs(p.z)<=10&&p.yaw>=0&&p.yaw<TAU,'INVALID_POSE');
 const f=footprint(map.get(p.instanceId).catalogId,p),s=f.support;
 ok(Math.abs(p.x)+f.extent[0]+GAP<=s.width/2+EPS&&Math.abs(p.z)+f.extent[1]+GAP<=s.depth/2+EPS&&f.height+GAP<=s.height+EPS,'OUTSIDE_SUPPORT');
 for(const q of others)if(q.instanceId!==p.instanceId&&q.supportId===p.supportId){ok(!overlaps(f,footprint(map.get(q.instanceId).catalogId,q)),'OVERLAP');}
 return p;
}
function validateLayout(layout,owned){
 validateOwnership(owned);ok(layout!==null&&keys(layout,['schema','layoutVersion','source','sourceRevision','revision','placements'])&&layout.schema===SCHEMA&&layout.layoutVersion===LAYOUT_VERSION&&safeInt(layout.sourceRevision)&&safeInt(layout.revision)&&Array.isArray(layout.placements),'INVALID_LAYOUT');
 ok(owned.source!==null,'SOURCE_MISSING');
 ok(keys(layout.source,['sessionId','seriesId','catalogVersion'])&&Object.entries(identity(owned.source)).every(([k,v])=>layout.source[k]===v),'SOURCE_CHANGED');
 ok(layout.sourceRevision<=owned.source.revision,'SOURCE_ROLLBACK');
 const map=ownedMap(owned),seen=new Set(),checked=[];
 for(const p of layout.placements){ok(p&&typeof p.instanceId==='string'&&!seen.has(p.instanceId),'DUPLICATE_PLACEMENT');validatePose(p,map,checked);seen.add(p.instanceId);checked.push(p);}
 return layout;
}
function placementVerdict(layout,owned,pose){
 try{validateLayout(layout,owned);const p={instanceId:pose.instanceId,supportId:pose.supportId,x:pose.x,z:pose.z,yaw:canonicalYaw(pose.yaw)};validatePose(p,ownedMap(owned),layout.placements);return {valid:true,pose:p};}catch(e){return {valid:false,reason:e.message};}
}
const round=x=>Math.round(x*1e6)/1e6;
function autoCandidates(s){
 const a=GEOMETRY.autoAnchors.map(([x,z])=>[x,z]);
 for(let z=-s.depth/2+GAP;z<=s.depth/2-GAP+EPS;z+=.06)for(let x=-s.width/2+GAP;x<=s.width/2-GAP+EPS;x+=.06)a.push([round(x),round(z)]);
 return a;
}
const autoGrid=new Map(GEOMETRY.supports.map(s=>[s.id,autoCandidates(s)]));
function transition(layout,owned,command){
 validateLayout(layout,owned);ok(command&&typeof command.type==='string','INVALID_COMMAND');
 const map=ownedMap(owned);let placements=copy(layout.placements);
 if(command.type==='place'){
  ok(keys(command,['type','instanceId','supportId','x','z','yaw']),'INVALID_COMMAND');
  const p={instanceId:command.instanceId,supportId:command.supportId,x:command.x,z:command.z,yaw:canonicalYaw(command.yaw)};
  validatePose(p,map,placements);const i=placements.findIndex(x=>x.instanceId===p.instanceId);if(i<0)placements.push(p);else placements[i]=p;
 }else if(command.type==='store'){
  ok(keys(command,['type','instanceId'])&&map.has(command.instanceId),'UNOWNED_INSTANCE');
  placements=placements.filter(p=>p.instanceId!==command.instanceId);
 }else if(command.type==='auto'){
  ok(keys(command,['type']),'INVALID_COMMAND');const placed=new Set(placements.map(p=>p.instanceId)),impossible=new Set();
  for(const item of owned.items){
   if(placed.has(item.instanceId)||impossible.has(item.catalogId))continue;
   let found=null;
   // Prioritize the proven three anchors on each shelf, then continuous
   // grid search across all shelves. No arbitrary nine-instance limit.
   for(const stage of [0,1]){
    for(const s of GEOMETRY.supports){
     const grid=autoGrid.get(s.id),range=stage===0?grid.slice(0,GEOMETRY.autoAnchors.length):grid.slice(GEOMETRY.autoAnchors.length);
     for(const [x,z] of range){for(const yaw of [0,Math.PI/2]){const p={instanceId:item.instanceId,supportId:s.id,x,z,yaw};try{validatePose(p,map,placements);found=p;break;}catch(e){if(!['OUTSIDE_SUPPORT','OVERLAP'].includes(e.message))throw e;}}if(found)break;}
     if(found)break;
    }if(found)break;
   }
   if(found){placements.push(found);placed.add(item.instanceId);}else impossible.add(item.catalogId);
  }
 }else fail('INVALID_COMMAND');
 if(equal(placements,layout.placements))return layout;
 ok(Number.isSafeInteger(layout.revision+1),'REVISION_EXHAUSTED');
 const next={...layout,sourceRevision:owned.source.revision,revision:layout.revision+1,placements};
 return validateLayout(next,owned);
}
function readLayout(raw,owned){validateOwnership(owned);return raw===undefined?initialLayout(owned):validateLayout(raw,owned);}
function encodeLayout(layout,owned){return JSON.stringify(validateLayout(layout,owned));}
function decodeLayout(json,owned){ok(typeof json==='string'&&json.length<=100000,'INVALID_LAYOUT_JSON');let o;try{o=JSON.parse(json);}catch{fail('INVALID_LAYOUT_JSON');}return validateLayout(o,owned);}
return Object.freeze({LAYOUT_VERSION,GEOMETRY,SCHEMA,itemGeometry,supportGeometry,canonicalYaw,validateOwnership,initialLayout,footprint,overlaps,validateLayout,placementVerdict,transition,readLayout,encodeLayout,decodeLayout});
}
export const {LAYOUT_VERSION,GEOMETRY,SCHEMA,itemGeometry,supportGeometry,canonicalYaw,validateOwnership,initialLayout,footprint,overlaps,validateLayout,placementVerdict,transition,readLayout,encodeLayout,decodeLayout}=createPlacement();
