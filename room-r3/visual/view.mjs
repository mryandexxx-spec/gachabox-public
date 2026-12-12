import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {GEOMETRY,FURNITURE,DEFAULT_STYLE,GLADE,decorGeometry,itemGeometry,supportGeometry,footprint,worldSupport,worldPose,worldToLocal,furnitureGeometry,furnitureRect,initialLayout} from '../core/room-adapter.mjs';
import {makeGallery} from '../../room-r2/visual/art.mjs';
import {makeGlade} from './glade.mjs';
// R3 extends the admitted R2 single renderer, loader, camera and placement preview.
const disposeOwned=root=>{const gs=new Set(),ms=new Set(),ts=new Set();root.traverse(n=>{if(n.isMesh){gs.add(n.geometry);for(const m of Array.isArray(n.material)?n.material:[n.material]){ms.add(m);for(const v of Object.values(m))if(v?.isTexture)ts.add(v);}}});ts.forEach(t=>t.dispose());ms.forEach(m=>m.dispose());gs.forEach(g=>g.dispose());};
const finite=v=>v.toArray().every(Number.isFinite);
export function createGalleryView(canvas,onChange=()=>{}){
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.86;
 const scene=new T.Scene();scene.background=new T.Color('#dceaf4');
 const pmrem=new T.PMREMGenerator(renderer),room=new RoomEnvironment(),env=pmrem.fromScene(room,.05);scene.environment=env.texture;scene.environmentIntensity=.50;room.dispose();pmrem.dispose();
 const hemi=new T.HemisphereLight(0xfff3e5,0xa0b2c2,.62),lights=[];scene.add(hemi);for(const [xyz,intensity,color] of [[[-3,5,4],2.20,0xffefd9],[[3,2,2],.48,0xe8edff],[[0,4,-3],.90,0xffe6d2]]){const l=new T.DirectionalLight(color,intensity);l.position.set(...xyz);scene.add(l);lights.push(l);}
 const art=makeGallery(),glade=makeGlade(),placed=new T.Group(),inspectGroup=new T.Group();scene.add(art.root,glade.root,placed,inspectGroup);glade.root.visible=false;inspectGroup.visible=false;
 const camera=new T.PerspectiveCamera(36,1,.02,40),controls=new OrbitControls(camera,canvas);
 controls.enablePan=false;controls.enableDamping=false;controls.minPolarAngle=.40;controls.maxPolarAngle=Math.PI*.48;controls.minAzimuthAngle=-.62;controls.maxAzimuthAngle=.90;controls.rotateSpeed=.65;controls.zoomSpeed=.8;
 const ray=new T.Raycaster(),ndc=new T.Vector2(),templates=new Map(),roots=new Map(),desired=new Map();
 let frame=0,tween=null,disposed=false,focus='overview',focusSupport=null,manualLock=false,inspectId=null,layoutCount=0,errors=new Map(),pending=0,renderLayout=initialLayout({source:null,items:[]}),styleKey='',zone='room';
 const marker=new T.Mesh(new T.BoxGeometry(1,.008,1),new T.MeshBasicMaterial({color:'#78ae8c',transparent:true,opacity:.46,depthWrite:false}));marker.visible=false;marker.renderOrder=2;scene.add(marker);
 const shadowCanvas=document.createElement('canvas');shadowCanvas.width=shadowCanvas.height=64;const sx=shadowCanvas.getContext('2d'),g=sx.createRadialGradient(32,32,1,32,32,32);g.addColorStop(0,'rgba(70,46,55,.27)');g.addColorStop(1,'rgba(70,46,55,0)');sx.fillStyle=g;sx.fillRect(0,0,64,64);const shadowTex=new T.CanvasTexture(shadowCanvas),shadowMat=new T.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false}),shadowGeo=new T.PlaneGeometry(1,1);
 function invalidate(){if(!disposed&&!frame&&!document.hidden)frame=requestAnimationFrame(draw);}
 function draw(now){frame=0;if(disposed||document.hidden)return;
  if(tween){const t=Math.min(1,(now-tween.start)/tween.duration),e=1-Math.pow(1-t,3);camera.position.lerpVectors(tween.from,tween.to,e);controls.target.lerpVectors(tween.targetFrom,tween.targetTo,e);controls.update();if(t===1){tween=null;controls.enabled=!manualLock;}else invalidate();}
  art.walls(camera,focus);renderer.render(scene,camera);
 }
 controls.addEventListener('change',invalidate);
 function preset(kind,supportId){
  const aspect=Math.max(.35,camera.aspect);let target,dir,dist;
  if(kind==='inspect'){target=new T.Vector3(0,.52,0);dir=new T.Vector3(.26,.20,1);dist=Math.max(2.05,1.50/aspect);}
  else if(kind==='glade'||kind==='glade-top'||(kind==='shelf'&&supportId===GLADE.id)){target=new T.Vector3(0,.34,-.08);dir=kind==='glade'?new T.Vector3(.36,.72,1):new T.Vector3(.08,1,.40);dist=Math.max(3.8,3.72/aspect);}
  else if(kind==='floor'){target=new T.Vector3(0,0,0);dir=new T.Vector3(.04,1,.04);dist=Math.max(6.6,6.35/aspect);}
  else if(kind==='shelf'){const s=worldSupport(renderLayout,supportId);target=new T.Vector3(s.x,s.y+.23,s.z);dir=new T.Vector3(.12,.38,1).applyAxisAngle(new T.Vector3(0,1,0),s.yaw);dist=Math.max(1.85,2.13/aspect);}
  else if(kind==='cabinet'){const f=renderLayout.furniture.find(x=>x.id==='cabinet');target=new T.Vector3(f.x,1.12,f.z);dir=new T.Vector3(.22,.25,1).applyAxisAngle(new T.Vector3(0,1,0),f.yaw);dist=Math.max(3.65,2.65/aspect);}
  else{target=new T.Vector3(0,.99,-.10);dir=new T.Vector3(.49,.43,1);dist=Math.max(6.65,4.75/aspect);}
  return {target,position:target.clone().add(dir.normalize().multiplyScalar(dist)),dist};
 }
 function setFocus(kind,supportId=null,immediate=false){
  if(disposed)return;focus=kind;focusSupport=supportId;const p=preset(kind,supportId);controls.minDistance=kind==='inspect'?.68:zone==='glade'?1.1:kind==='shelf'?1.0:kind==='cabinet'?2.0:3.7;controls.maxDistance=kind==='inspect'?4.5:zone==='glade'?9:kind==='shelf'?7:kind==='cabinet'?9:18;
  controls.minPolarAngle=kind==='floor'?.04:kind==='glade-top'?.18:kind==='inspect'?.23:zone==='glade'?.25:.40;controls.maxPolarAngle=kind==='floor'?.11:kind==='glade-top'?.62:kind==='inspect'?Math.PI*.73:Math.PI*.48;controls.minAzimuthAngle=kind==='overview'?-.62:-Infinity;controls.maxAzimuthAngle=kind==='overview'?.90:Infinity;
  if(immediate){tween=null;camera.position.copy(p.position);controls.target.copy(p.target);controls.enabled=!manualLock;controls.update();}
  else{controls.enabled=false;tween={from:camera.position.clone(),to:p.position,targetFrom:controls.target.clone(),targetTo:p.target,start:performance.now(),duration:330};}
  invalidate();
 }
 function setZone(next){if(!['room','glade'].includes(next))throw Error('BAD_ZONE');if(next===zone)return;zone=next;styleKey='';setFocus(zone==='glade'?'glade':'overview',null,true);}
 function resize(){const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();setFocus(focus,focusSupport,true);}
 const observer=new ResizeObserver(resize);observer.observe(canvas);
 const catalogOf=id=>desired.get(id)?.catalogId;
 function removeRoot(id){const r=roots.get(id);if(r){r.root.removeFromParent();roots.delete(id);}}
 function updateRoot(id,spec){
  const t=templates.get(spec.catalogId);if(!t?.model)return;
  let r=roots.get(id);if(r&&r.catalogId!==spec.catalogId){removeRoot(id);r=null;}
  const geometry=itemGeometry(spec.catalogId),H=spec.inspect?1:geometry.height;
  if(!r){const root=new T.Group(),scaled=new T.Group(),model=t.model.clone(true);model.position.sub(new T.Vector3(...geometry.sourcePivot));scaled.add(model);root.add(scaled);
   const sh=new T.Mesh(shadowGeo,shadowMat);sh.rotation.x=-Math.PI/2;sh.position.y=.001;root.add(sh);root.userData.instanceId=spec.instanceId;roots.set(id,r={root,scaled,shadow:sh,catalogId:spec.catalogId});
  }
  r.scaled.scale.setScalar(H/geometry.sourceHeight);r.shadow.scale.set(geometry.halfExtentsXZ[0]*H*2.25,geometry.halfExtentsXZ[1]*H*2.25,1);
  if(spec.inspect){inspectGroup.add(r.root);r.root.position.set(0,0,0);r.root.rotation.y=0;}
  else{const p=worldPose(renderLayout,spec.pose);placed.add(r.root);r.root.position.set(p.x,p.y,p.z);r.root.rotation.y=p.yaw;}
 }
 function ensureTemplate(catalogId){
  if(templates.has(catalogId)||errors.has(catalogId))return;const a=itemGeometry(catalogId),controller=new AbortController(),rec={controller,model:null};templates.set(catalogId,rec);pending++;onChange();
  (async()=>{let model;try{
   const response=await fetch('./assets/'+a.file,{signal:controller.signal});if(!response.ok)throw Error('MODEL_FETCH');const bytes=await response.arrayBuffer();
   if(disposed||templates.get(catalogId)!==rec)return;
   const loaded=await new GLTFLoader().parseAsync(bytes,'');model=loaded.scene;
   if(disposed||templates.get(catalogId)!==rec){disposeOwned(model);return;}
   model.updateMatrixWorld(true);const box=new T.Box3().setFromObject(model,true);
   if(!finite(box.min)||!finite(box.max)||box.min.toArray().some((x,i)=>Math.abs(x-a.sourceBounds[0][i])>1e-5)||box.max.toArray().some((x,i)=>Math.abs(x-a.sourceBounds[1][i])>1e-5)){disposeOwned(model);throw Error('MODEL_BOUNDS');}
   rec.model=model;for(const [id,spec] of desired)if(spec.catalogId===catalogId)updateRoot(id,spec);
  }catch(e){if(!disposed&&templates.get(catalogId)===rec&&!controller.signal.aborted){templates.delete(catalogId);errors.set(catalogId,String(e?.message||e));}}
  finally{pending--;if(!disposed){invalidate();onChange();}}})();
 }
 function sync({owned,layout,draft=null,verdict=null,inspection=null,furnitureDraft=null,furnitureVerdict=null}){
  if(disposed)return;renderLayout=layout??initialLayout({source:null,items:[]});if(furnitureDraft)renderLayout=zone==='glade'?{...renderLayout,decor:renderLayout.decor.map(p=>p.id===furnitureDraft.id?furnitureDraft:p)}:{...renderLayout,furniture:renderLayout.furniture.map(p=>p.id===furnitureDraft.id?furnitureDraft:p)};
  for(const p of renderLayout.furniture){const g=art.furnishings.get(p.id);g.position.set(p.x,0,p.z);g.rotation.y=p.yaw;}
  for(const p of renderLayout.decor){const g=glade.decor.get(p.id);g.position.set(p.x,GLADE.y,p.z);g.rotation.y=p.yaw;}
  const key=JSON.stringify([zone,renderLayout.style,renderLayout.gladeStyle]);if(key!==styleKey){styleKey=key;art.style(renderLayout.style);
   if(zone==='glade'){const p=renderLayout.gladeStyle,night=p.light==='twilight',warm=p.light==='golden';scene.background.set({mist:'#dceaf4',woodland:'#b6c8b7',night:'#344a65'}[p.background]);renderer.toneMappingExposure=night?.77:warm?.89:.91;scene.environmentIntensity=night?.38:.50;hemi.intensity=night?.48:.76;lights[0].intensity=night?1.20:2.20;lights[0].color.set(night?0xc0d9ff:warm?0xffd5a5:0xfff0d7);lights[1].intensity=night?.62:.44;lights[2].intensity=night?.75:.85;}
   else{scene.background.set('#dceaf4');const light=renderLayout.style.light;renderer.toneMappingExposure=light==='evening'?.70:light==='warm'?.82:.86;scene.environmentIntensity=light==='evening'?.34:.50;hemi.intensity=light==='evening'?.38:.62;lights[0].intensity=light==='evening'?1.5:2.20;lights[0].color.set(light==='studio'?0xffefd9:light==='warm'?0xffdcb7:0xffcb9a);lights[1].intensity=light==='evening'?.26:.48;lights[2].intensity=light==='evening'?.58:.90;}}

  const map=new Map(owned.items.map(x=>[x.instanceId,x])),next=new Map();
  const active=(layout?.placements||[]).filter(p=>(p.supportId===GLADE.id)===(zone==='glade'));layoutCount=active.length;
  for(const p of active){const item=map.get(p.instanceId);if(item&&p.instanceId!==draft?.instanceId)next.set(p.instanceId,{instanceId:p.instanceId,catalogId:item.catalogId,pose:p});}
  const picked=draft&&((draft.supportId===GLADE.id)===(zone==='glade'))&&map.get(draft.instanceId);
  if(picked)next.set(draft.instanceId,{instanceId:draft.instanceId,catalogId:picked.catalogId,pose:draft});
  const viewed=inspection&&map.get(inspection);
  if(viewed)next.set('inspection',{instanceId:inspection,catalogId:viewed.catalogId,inspect:true});
  inspectId=viewed?inspection:null;art.root.visible=!viewed&&zone==='room';glade.root.visible=!viewed&&zone==='glade';placed.visible=!viewed;inspectGroup.visible=!!viewed;
  marker.visible=!!(picked||furnitureDraft)&&!viewed;if(marker.visible){if(furnitureDraft){const f=zone==='glade'?decorGeometry(furnitureDraft.id):furnitureGeometry(furnitureDraft.id);marker.scale.set(f.width+.065,1,f.depth+.065);marker.position.set(furnitureDraft.x,(zone==='glade'?GLADE.y:0)+.012,furnitureDraft.z);marker.rotation.y=furnitureDraft.yaw;marker.material.color.set(furnitureVerdict?.valid?'#77ae87':'#d16b75');}else{const f=footprint(picked.catalogId,draft),p=worldPose(renderLayout,draft);marker.scale.set(2*f.half[0],1,2*f.half[1]);marker.position.set(p.x,p.y+.008,p.z);marker.rotation.y=p.yaw;marker.material.color.set(verdict?.valid?'#77ae87':'#d16b75');}}
  desired.clear();for(const [id,spec] of next)desired.set(id,spec);
  for(const id of roots.keys())if(!desired.has(id))removeRoot(id);
  const needed=new Set([...desired.values()].map(s=>s.catalogId));
  for(const [id,t] of templates)if(!needed.has(id)){t.controller.abort();if(t.model)disposeOwned(t.model);templates.delete(id);}
  for(const id of errors.keys())if(!needed.has(id))errors.delete(id);
  for(const id of needed)ensureTemplate(id);
  for(const [id,spec] of desired)updateRoot(id,spec);
  invalidate();
 }
 function cast(x,y){const r=canvas.getBoundingClientRect();ndc.set((x-r.left)/r.width*2-1,-((y-r.top)/r.height)*2+1);camera.updateMatrixWorld();ray.setFromCamera(ndc,camera);}
 function projectSupport(x,y,supportId){cast(x,y);const s=worldSupport(renderLayout,supportId),plane=new T.Plane(new T.Vector3(0,1,0),-s.y),out=new T.Vector3();return ray.ray.intersectPlane(plane,out)?worldToLocal(s,out.x,out.z):null;}
 function screenPoint(pose){const p=pose.supportId?worldPose(renderLayout,pose):{x:pose.x,y:zone==='glade'?GLADE.y:0,z:pose.z},r=canvas.getBoundingClientRect();camera.updateMatrixWorld();const v=new T.Vector3(p.x,p.y,p.z).project(camera);return {x:r.left+(v.x+1)*r.width/2,y:r.top+(1-v.y)*r.height/2};}
 function projectFloor(x,y){cast(x,y);const p=new T.Vector3();return ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),zone==='glade'?-GLADE.y:0),p)?{x:p.x,z:p.z}:null;}
 function pickFurniture(x,y){cast(x,y);(zone==='glade'?glade.root:art.root).updateMatrixWorld(true);const hit=ray.intersectObjects([...(zone==='glade'?glade.decor:art.furnishings).values()],true)[0];let n=hit?.object;while(n&&!n.userData.furnitureId)n=n.parent;return n?.userData.furnitureId||null;}
 function pick(x,y){if(inspectId)return null;cast(x,y);const hit=ray.intersectObjects([...roots.entries()].filter(([id])=>id!=='inspection').map(([,r])=>r.root),true).find(h=>h.object.geometry!==shadowGeo);if(!hit)return null;let n=hit.object;while(n&&!n.userData.instanceId)n=n.parent;return n?.userData.instanceId||null;}
 function pickCabinet(x,y){cast(x,y);return zone==='room'&&ray.intersectObject(art.cabinet,true).length>0;}
 function measureGlade(){glade.root.updateWorldMatrix(true,true);const b=new T.Box3().setFromObject(glade.support,true),size=b.getSize(new T.Vector3()),lo=[-GLADE.width/2,GLADE.y,-GLADE.depth/2],hi=[GLADE.width/2,GLADE.y+GLADE.height,GLADE.depth/2];let intrusions=0;glade.scenery.traverse(n=>{if(!n.isMesh||n===glade.support)return;const q=new T.Box3().setFromObject(n,true),min=q.min.toArray(),max=q.max.toArray();if(lo.every((x,i)=>Math.min(hi[i],max[i])-Math.max(x,min[i])>1e-5))intrusions++;});return {width:size.x,depth:size.z,top:b.max.y,intrusions,decor:[...glade.decor].map(([id,g])=>{const p=g.position.clone(),q=g.quaternion.clone();g.position.set(0,0,0);g.quaternion.identity();g.updateWorldMatrix(true,true);try{const b=new T.Box3().setFromObject(g,true);return {id,min:b.min.toArray(),max:b.max.toArray()};}finally{g.position.copy(p);g.quaternion.copy(q);g.updateWorldMatrix(true,true);}})};}
 function capturePNG(){if(disposed||pending||errors.size||tween||inspectId||marker.visible)throw Error('PHOTO_NOT_READY');art.walls(camera,focus);renderer.render(scene,camera);const uri=canvas.toDataURL('image/png');if(!uri.startsWith('data:image/png;base64,')||uri.length<200)throw Error('PHOTO_FAILED');return uri;}
 const visibility=()=>{if(document.hidden){if(frame)cancelAnimationFrame(frame);frame=0;if(tween)setFocus(focus,focusSupport,true);}else invalidate();};document.addEventListener('visibilitychange',visibility);
 resize();
 return {sync,setZone,setFocus,capturePNG,measureGlade,projectSupport,projectFloor,pickFurniture,screenPoint,pick,pickCabinet,lock(v){manualLock=!!v;controls.enabled=!manualLock&&!tween;},retry(){errors.clear();for(const id of new Set([...desired.values()].map(s=>s.catalogId)))ensureTemplate(id);invalidate();},stats(){return {zone,focus,focusSupport,settling:!!tween,inspectId,pending,errors:errors.size,templates:[...templates].filter(([,r])=>r.model).map(([id])=>id),rootIds:[...roots.keys()].filter(x=>x!=='inspection'),placedCount:layoutCount,triangles:renderer.info.render.triangles,geometries:renderer.info.memory.geometries,textures:renderer.info.memory.textures,camera:camera.position.toArray(),poses:[...roots].filter(([id])=>id!=='inspection').map(([id,r])=>({id,x:r.root.position.x,y:r.root.position.y,z:r.root.position.z,yaw:r.root.rotation.y})),furniture:[...art.furnishings].map(([id,g])=>({id,x:g.position.x,z:g.position.z,yaw:g.rotation.y})),style:{...renderLayout.style},gladeStyle:{...renderLayout.gladeStyle},decor:[...glade.decor].map(([id,g])=>({id,x:g.position.x,y:g.position.y,z:g.position.z,yaw:g.rotation.y})),buffer:[canvas.width,canvas.height]};},measureSupports(){return [...art.shelfMeshes].map(([id,m])=>{const s=supportGeometry(id),g=art.furnishings.get(s.parentId),p=g.position.clone(),q=g.quaternion.clone();g.position.set(0,0,0);g.quaternion.identity();g.updateWorldMatrix(true,true);try{const b=new T.Box3().setFromObject(m,true),size=b.getSize(new T.Vector3()),lo=[s.x-s.width/2,s.y,s.z-s.depth/2],hi=[s.x+s.width/2,s.y+s.height,s.z+s.depth/2];let intrusions=0;g.traverse(n=>{if(!n.isMesh||n===m)return;const b=new T.Box3().setFromObject(n,true),min=b.min.toArray(),max=b.max.toArray();if(lo.every((x,i)=>Math.min(hi[i],max[i])-Math.max(x,min[i])>1e-5))intrusions++;});return {id,width:size.x,depth:size.z,top:b.max.y,intrusions};}finally{g.position.copy(p);g.quaternion.copy(q);g.updateWorldMatrix(true,true);}});},measureFurniture(){return [...art.furnishings].map(([id,g])=>{const p=g.position.clone(),q=g.quaternion.clone();g.position.set(0,0,0);g.quaternion.identity();g.updateWorldMatrix(true,true);try{const b=new T.Box3().setFromObject(g,true);return {id,min:b.min.toArray(),max:b.max.toArray()};}finally{g.position.copy(p);g.quaternion.copy(q);g.updateWorldMatrix(true,true);}});},dispose(){if(disposed)return;disposed=true;observer.disconnect();document.removeEventListener('visibilitychange',visibility);if(frame)cancelAnimationFrame(frame);controls.dispose();for(const id of roots.keys())removeRoot(id);for(const t of templates.values()){t.controller.abort();if(t.model)disposeOwned(t.model);}templates.clear();desired.clear();disposeOwned(art.root);disposeOwned(glade.root);marker.geometry.dispose();marker.material.dispose();shadowGeo.dispose();shadowMat.dispose();shadowTex.dispose();env.dispose();renderer.dispose();}};
}
