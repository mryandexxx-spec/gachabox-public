import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';

const REV='F5.3-R1';
const $=s=>document.querySelector(s),stage=$('#stage'),canvas=$('#canvas'),status=$('#status'),metrics=$('#metrics'),result=$('#result');
const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'low-power'});
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.0;
const scene=new T.Scene();scene.background=new T.Color('#dce7f1');
const pmrem=new T.PMREMGenerator(renderer),room=new RoomEnvironment();const env=pmrem.fromScene(room,.05);scene.environment=env.texture;scene.environmentIntensity=.75;room.dispose();pmrem.dispose();
scene.add(new T.HemisphereLight(0xfff3e5,0xa69ab3,1.15));
for(const [xyz,intensity,color] of [[[-3,5,4],2,0xffefd9],[[3,2,2],1.2,0xe8edff],[[0,4,-3],1.4,0xffe6d2]]){const l=new T.DirectionalLight(color,intensity);l.position.set(...xyz);scene.add(l)}
const rack=new T.Group(),rackGeo=new T.BoxGeometry(1,1,1),rackMaterials=[new T.MeshStandardMaterial({color:'#e4edf7',roughness:.8}),new T.MeshStandardMaterial({color:'#92abc5',roughness:.68})];
function board(x,y,z,w,h,d,m=0){const mesh=new T.Mesh(rackGeo,rackMaterials[m]);mesh.position.set(x,y,z);mesh.scale.set(w,h,d);mesh.frustumCulled=false;rack.add(mesh)}
board(0,1.78,-.34,3.8,3.56,.075);
for(let i=0;i<5;i++)board(0,.1+i*.84,0,3.8,.075,.68,i===0?1:0);
board(-1.9,1.78,0,.09,3.56,.68,1);board(1.9,1.78,0,.09,3.56,.68,1);
scene.add(rack);const rackTriangles=rack.children.length*12;
const shelf=new T.Group();scene.add(shelf);
const camera=new T.PerspectiveCamera(36,1,.02,50),controls=new OrbitControls(camera,canvas);
controls.enablePan=false;controls.enableDamping=false;controls.minDistance=1.5;controls.maxDistance=30;controls.minPolarAngle=.7;controls.maxPolarAngle=2.1;controls.target.set(0,1.78,0);
const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve)),portrait=matchMedia('(orientation: portrait)');
const records=await (await fetch('./assets/manifest.json')).json();
const map=Object.fromEntries(records.map(x=>[x.id,x]));
const slots=[];let selected=0,allMode='base',busy=false,running=false,report=null,lost=false,dead=false,invalidReason=null,session=null,measuring=false,appliedSize=null,observedSize=null,requestController=null;
const cache=new Map();let lastLoad=null;
const centerX=(-.5195104479789734+.8636190295219421)/2,centerZ=(-.43835321068763733+.41999998688697815)/2,scale=.65/1.7200000286102295;
const expectedCounts=[6,12,19],modes=['base','mobile','compact'];
function assert(ok,msg){if(!ok)throw Error(msg)}
function draw(){if(!dead&&!lost)renderer.render(scene,camera)}
function resetView(){const d=Math.max(6.6,6.6/Math.max(.25,camera.aspect));camera.position.set(.10*d,1.78+.07*d,d);controls.target.set(0,1.78,0);controls.update();draw()}
function resize(){
 if(dead||lost)return;const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
 const changed=!observedSize||observedSize[0]!==w||observedSize[1]!==h;observedSize=[w,h];
 if(session){if(changed)session.resizeEvents++;return}
 if(appliedSize&&appliedSize[0]===w&&appliedSize[1]===h)return;
 renderer.setSize(w,h,false);appliedSize=[w,h];camera.aspect=w/h;camera.updateProjectionMatrix();resetView()
}
const ro=new ResizeObserver(resize);ro.observe(stage);controls.addEventListener('change',draw);
function resources(root){const gs=new Set(),ms=new Set(),ts=new Set(),images=new Set(),buffers=new Set();let triangles=0,meshes=0;
 root.traverse(o=>{if(!o.isMesh)return;meshes++;const g=o.geometry;gs.add(g);triangles+=(g.index?.count??g.attributes.position.count)/3;
 for(const a of [...Object.values(g.attributes),g.index].filter(Boolean)){const ar=a.isInterleavedBufferAttribute?a.data.array:a.array;if(ar?.buffer)buffers.add(ar.buffer)}
 for(const m of Array.isArray(o.material)?o.material:[o.material]){ms.add(m);for(const t of Object.values(m))if(t?.isTexture){ts.add(t);const image=t.source?.data;if(image?.close&&typeof image.close==='function')images.add(image)}}});
 return {gs,ms,ts,images,buffers,triangles,meshes}
}
function dispose(root){const {gs,ms,ts,images}=resources(root);root.removeFromParent();ts.forEach(t=>t.dispose());ms.forEach(m=>m.dispose());gs.forEach(g=>g.dispose());images.forEach(x=>x.close())}
function stats(){
 const held=resources(shelf),visible={base:0,mobile:0,compact:0};let triangles=0,detailSlots=0;
 for(const s of slots){const mode=s.detail?.mode??s.mode;visible[mode]++;triangles+=map[mode].triangles;if(s.detail)detailSlots++}
 return {count:slots.length,visible,triangles,drawn:renderer.info.render.triangles-rackTriangles,drawCalls:renderer.info.render.calls-rack.children.length,
  detailSlots,selected:selected+1,heldGeometries:held.gs.size,heldMaterials:held.ms.size,heldTextures:held.ts.size,heldTriangles:held.triangles,attributeBufferBytes:[...held.buffers].reduce((n,b)=>n+b.byteLength,0),
  rendererGeometries:renderer.info.memory.geometries,rendererTextures:renderer.info.memory.textures,
  cacheBytes:[...cache.values()].reduce((n,b)=>n+b.byteLength,0),viewport:[canvas.width,canvas.height]}
}
function ui(){
 const s=stats();metrics.textContent=s.count+' игрушек · '+s.triangles.toLocaleString('ru-RU')+' △ · '+s.drawCalls+' вызовов';$('#selection').textContent=s.count?'Игрушка '+(selected+1):'—';
 for(const b of document.querySelectorAll('[data-count]'))b.setAttribute('aria-pressed',String(+b.dataset.count===slots.length&&allMode==='base'));
 const current=slots[selected]?.detail?.mode??slots[selected]?.mode;
 for(const b of document.querySelectorAll('[data-detail]'))b.setAttribute('aria-pressed',String(b.dataset.detail===current));
}
function lock(){for(const b of document.querySelectorAll('[data-count],[data-detail],#next,#reset,#bench,#stress'))b.disabled=busy||running||lost||dead;controls.enabled=!running&&!busy&&!lost&&!dead;$('#copy').disabled=running||!report}
function interruption(){if(dead)return 'page-closed';if(lost)return 'webgl-context-lost';if(document.hidden)return 'page-hidden';if(invalidReason)return invalidReason;if(session){if(portrait.matches!==session.portrait)return 'orientation-changed';if(canvas.width!==session.viewport[0]||canvas.height!==session.viewport[1])return 'drawing-buffer-changed'}return null}
function check(){const reason=interruption();if(reason)throw Error(reason)}
async function bytesFor(mode,fresh=false){
 assert(map[mode],'Unknown LOD');
 if(!fresh&&cache.has(mode))return {bytes:cache.get(mode),source:'memory',fetchMs:0};
 if(mode!=='base')for(const k of cache.keys())if(k!=='base')cache.delete(k);
 const t=performance.now(),controller=new AbortController();requestController=controller;const timer=setTimeout(()=>controller.abort(),30000);
 try{const response=await fetch('./assets/'+map[mode].file,{cache:'no-store',signal:controller.signal});assert(response.ok,'HTTP '+response.status);const bytes=await response.arrayBuffer();assert(bytes.byteLength===map[mode].bytes,'GLB size mismatch');check();cache.set(mode,bytes);return {bytes,source:'http-no-store',fetchMs:Math.round(performance.now()-t)}}
 finally{clearTimeout(timer);requestController=null}
}
async function load(mode,bytes){
 const t=performance.now(),gltf=await new GLTFLoader().parseAsync(bytes,'./assets/');const root=gltf.scene;
 try{check();const box=new T.Box3().setFromObject(root,true);assert(box.min.toArray().concat(box.max.toArray()).every(Number.isFinite),'Invalid bounds');
 root.position.set(-centerX*scale,0,-centerZ*scale);root.scale.setScalar(scale);root.traverse(o=>{if(o.isMesh)o.frustumCulled=false});
 const r=resources(root);assert(r.triangles===map[mode].triangles,'Triangle count mismatch');
 return {root,parseMs:Math.round(performance.now()-t)}
 }catch(e){dispose(root);throw e}
}
function restoreDetail(){for(const s of slots)if(s.detail){dispose(s.detail.root);s.detail=null;s.root.visible=true}}
function clearAll(){restoreDetail();while(slots.length){const s=slots.pop();dispose(s.root);s.group.removeFromParent()}renderer.renderLists.dispose();selected=0;allMode='base';draw();ui();return stats()}
function place(index){const row=Math.floor(index/5),col=index%5;return new T.Vector3((col-2)*.73,.14+(3-row)*.84,0)}
async function operation(label,internal,fn){
 if(dead||lost||busy||(running&&!internal))throw Error('Viewer busy');
 busy=true;lock();status.hidden=false;status.textContent=label;try{check();const v=await fn();status.hidden=true;return v}catch(e){status.textContent='Ошибка: '+String(e.message||e);throw e}finally{busy=false;lock();ui()}
}
async function setAll(count,mode='base',internal=false){
 assert(expectedCounts.includes(count),'Invalid count');assert(mode==='base'||mode==='mobile','Invalid shelf mode');
 return operation('Подготовка витрины…',internal,async()=>{
  const t=performance.now();restoreDetail();
  if(allMode!==mode)clearAll();allMode=mode;
  while(slots.length>count){const s=slots.pop();dispose(s.root);s.group.removeFromParent()}
  let parseMs=0,created=0,source='already-loaded',fetchMs=0;
  try{
   if(slots.length<count){const got=await bytesFor(mode);source=got.source;fetchMs=got.fetchMs;
    for(let i=slots.length;i<count;i++){check();status.textContent='Игрушка '+(i+1)+' / '+count;const v=await load(mode,got.bytes);parseMs+=v.parseMs;created++;const group=new T.Group();group.position.copy(place(i));group.userData.slot=i;group.add(v.root);shelf.add(group);slots.push({group,root:v.root,mode,detail:null});if(i%3===2)await frame()}
   }
   selected=Math.min(selected,count-1);const renderStart=performance.now();resetView();const firstRenderMs=Math.round(performance.now()-renderStart);lastLoad={source,fetchMs,parseMs,firstRenderMs,created,totalMs:Math.round(performance.now()-t)};
   const s=stats();assert(s.drawn===s.triangles,'Unexpected draw count');return {...s,load:lastLoad}
  }catch(e){clearAll();throw e}
 })
}
async function setDetail(mode,internal=false,fresh=false){
 assert(modes.includes(mode),'Unknown detail');
 return operation('Подгрузка выбранной игрушки…',internal,async()=>{
  assert(allMode==='base'&&slots.length,'Open a base shelf first');const t=performance.now();restoreDetail();draw();
  if(mode==='base'){lastLoad={source:'retained-base',fetchMs:0,parseMs:0,firstRenderMs:0,created:0,totalMs:Math.round(performance.now()-t)};return {...stats(),load:lastLoad}}
  const slot=slots[selected],got=await bytesFor(mode,fresh),v=await load(mode,got.bytes);check();
  slot.group.add(v.root);slot.detail={root:v.root,mode};slot.root.visible=false;const rt=performance.now();draw();lastLoad={source:got.source,fetchMs:got.fetchMs,parseMs:v.parseMs,firstRenderMs:Math.round(performance.now()-rt),created:1,totalMs:Math.round(performance.now()-t)};
  const s=stats();assert(s.drawn===s.triangles&&s.detailSlots===1,'Unexpected detail count');return {...s,load:lastLoad}
 })
}
function select(index){assert(!running&&!busy,'Viewer busy');if(!slots[index])return;restoreDetail();selected=index;draw();ui()}
let startPointer=null;
canvas.addEventListener('pointerdown',e=>{startPointer={id:e.pointerId,x:e.clientX,y:e.clientY}});
canvas.addEventListener('pointercancel',()=>{startPointer=null});
canvas.addEventListener('pointerup',e=>{const p=startPointer;startPointer=null;if(!p||p.id!==e.pointerId||busy||running||Math.hypot(e.clientX-p.x,e.clientY-p.y)>7)return;
 const box=canvas.getBoundingClientRect(),ray=new T.Raycaster();ray.setFromCamera(new T.Vector2((e.clientX-box.left)/box.width*2-1,-(e.clientY-box.top)/box.height*2+1),camera);
 const hits=ray.intersectObjects(slots.map(s=>s.detail?.root??s.root),true);if(hits.length){let o=hits[0].object;while(o&&o.userData.slot===undefined)o=o.parent;if(o)select(o.userData.slot)}
});
const CASES=[{id:'6-base',count:6,mode:'base'},{id:'12-base',count:12,mode:'base'},{id:'19-base',count:19,mode:'base'},{id:'19-one-mobile',count:19,mode:'base',detail:'mobile'},{id:'19-one-compact',count:19,mode:'base',detail:'compact'},{id:'6-mobile',count:6,mode:'mobile'}];
const STRESS=[{id:'19-mobile-stress',count:19,mode:'mobile'}];
function quantile(a,q){const b=[...a].sort((a,b)=>a-b);return b[Math.min(b.length-1,Math.floor(b.length*q))]??null}
async function beginSession(){await frame();await frame();check();resize();assert(canvas.width&&canvas.height,'empty-viewport');session={viewport:[canvas.width,canvas.height],portrait:portrait.matches,resizeEvents:0}}
async function measure(id,ms){
 check();const initial=stats(),pos=camera.position.clone(),target=controls.target.clone(),offset=pos.clone().sub(target),times=[];let start=null,last=null;measuring=true;
 try{return await new Promise((resolve,reject)=>{function tick(now){try{
 const reason=interruption();if(reason){resolve({id,invalid:true,reason,frames:times.length});return}
 if(start===null){start=now;last=now}const dt=now-last;last=now;if(now-start>800&&dt>0&&Number.isFinite(dt))times.push(dt);
 const angle=.13*Math.sin((now-start)*.0013);camera.position.copy(offset).applyAxisAngle(new T.Vector3(0,1,0),angle).add(target);camera.lookAt(target);draw();
 if(now-start>=ms){const sum=times.reduce((a,b)=>a+b,0);if(times.length<2||sum<=0){resolve({id,invalid:true,reason:'insufficient-frames',frames:times.length});return}const s=stats();assert(s.drawn===initial.triangles&&s.triangles===initial.triangles,'Unexpected draw count during measurement');resolve({...s,id,invalid:false,frames:times.length,p50Ms:quantile(times,.5),p95Ms:quantile(times,.95),fps:1000*times.length/sum,sampledMs:sum,elapsedMs:now-start})}else requestAnimationFrame(tick)
 }catch(e){reject(e)}}requestAnimationFrame(tick)})}finally{camera.position.copy(pos);camera.lookAt(target);draw();measuring=false}
}
async function benchBatch(stress=false,ms=4500){
 if(running||busy||lost||dead)return null;running=true;invalidReason=null;report=null;$('#copy').textContent='Скопировать результат';lock();
 const cases=stress?STRESS:CASES,rows=[],loadProbes=[];let active=cases[0].id;
 try{
 result.textContent='Подготовка…';await beginSession();
 // Clear current shelf to start all cases with comparable resources.
 clearAll();cache.clear();
 for(const c of cases){active=c.id;check();result.textContent='Тест: '+c.id+'…';
 const base=await setAll(c.count,c.mode,true);let loaded=base.load;
 if(c.detail){selected=0;const detailed=await setDetail(c.detail,true,true);loaded=detailed.load;loadProbes.push({mode:c.detail,phase:'no-store',...loaded});
 if(c.detail==='compact'){await setDetail('base',true);const repeat=await setDetail('compact',true);loadProbes.push({mode:'compact',phase:'memory-repeat',...repeat.load})}}
 const row=await measure(c.id,ms);rows.push({...row,load:loaded});if(row.invalid)break
 }
 }catch(e){rows.push({id:active,invalid:true,reason:interruption()||String(e.message||e)})}
 finally{
 const complete=rows.length===cases.length&&rows.every((x,i)=>x.id===cases[i].id&&!x.invalid&&Number.isFinite(x.fps));
 report={schema:3,build:REV,device:navigator.userAgent,dpr:devicePixelRatio,fixedViewport:session?.viewport??null,resizeEvents:session?.resizeEvents??0,complete,stress,independentResources:true,results:rows,loadProbes,shortProbe:true};
 session=null;measuring=false;running=false;lock();resize();
 // Return to a small base shelf after all-mobile stress; release detailed GPU resources.
 if(!lost&&!dead&&!document.hidden&&!invalidReason){try{await setAll(6,'base')}catch{}}
 result.textContent=rows.map(x=>x.invalid?x.id+': '+x.reason:x.id+' '+x.fps.toFixed(1)+' FPS / p95 '+x.p95Ms.toFixed(1)+' мс').join(' · ');
 lock();
 }
 return report
}
for(const b of document.querySelectorAll('[data-count]'))b.addEventListener('click',()=>setAll(+b.dataset.count).catch(console.error));
for(const b of document.querySelectorAll('[data-detail]'))b.addEventListener('click',()=>setDetail(b.dataset.detail).catch(console.error));
$('#next').addEventListener('click',()=>select((selected+1)%slots.length));$('#reset').addEventListener('click',resetView);
$('#bench').addEventListener('click',()=>benchBatch(false));$('#stress').addEventListener('click',()=>benchBatch(true));
$('#copy').addEventListener('click',async()=>{if(!report)return;try{await navigator.clipboard.writeText(JSON.stringify(report));$('#copy').textContent='Скопировано'}catch{const t=document.createElement('textarea');t.value=JSON.stringify(report);t.style.cssText='position:fixed;inset:10%;width:80%;height:75%;z-index:100';t.readOnly=true;document.body.append(t);t.select();t.addEventListener('blur',()=>t.remove(),{once:true})}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&running){invalidReason='page-hidden';requestController?.abort()}else draw()});
portrait.addEventListener('change',()=>{if(running&&session&&portrait.matches!==session.portrait)invalidReason='orientation-changed'});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;invalidReason='webgl-context-lost';requestController?.abort();status.hidden=false;status.textContent='WebGL недоступен. Обнови страницу.';lock()});
window.addEventListener('pagehide',e=>{if(running)invalidReason='page-closed';requestController?.abort();if(e.persisted)return;dead=true;ro.disconnect();controls.dispose();clearAll();rackGeo.dispose();rackMaterials.forEach(x=>x.dispose());env.dispose();renderer.dispose();cache.clear()});
resize();resetView();
window.shelfAudit={stats,setAll,setDetail,select,clear:clearAll,benchBatch,progress:()=>({running,busy,measuring,session:session?{...session,viewport:[...session.viewport]}:null}),getReport:()=>report};
await setAll(6);
