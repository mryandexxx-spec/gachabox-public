import * as T from 'three';
import {createAssetCache} from './asset-cache.mjs';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';

const REV='F5.4-R1';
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
const manifestResponse=await fetch('./assets/manifest.json',{cache:'no-store'});if(!manifestResponse.ok)throw Error('MANIFEST_HTTP');const records=await manifestResponse.json();
const map=Object.fromEntries(records.map(x=>[x.id,x]));

const slots=[];let selected=0,detail=null,active=null,generation=0,dead=false,lost=false,suspended=false,ready=false,probing=false,report=null,last=null;
const assetCache=createAssetCache({assetBase:new URL('./assets/',document.baseURI).href});
const baseController=new AbortController();
const centerX=(-.5195104479789734+.8636190295219421)/2,centerZ=(-.43835321068763733+.41999998688697815)/2,scale=.65/1.7200000286102295;
const draw=()=>{if(!dead&&!lost&&!document.hidden)renderer.render(scene,camera)};
function resize(){if(dead||lost)return;const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();draw()}
function resetView(){const d=Math.max(6.6,6.6/Math.max(.25,camera.aspect));camera.position.set(.10*d,1.78+.07*d,d);controls.target.set(0,1.78,0);controls.update();draw()}
const ro=new ResizeObserver(resize);ro.observe(stage);controls.addEventListener('change',draw);
function resources(root){const gs=new Set(),ms=new Set(),ts=new Set(),images=new Set(),buffers=new Set();let triangles=0,meshes=0;
 root.traverse(o=>{if(!o.isMesh)return;meshes++;const g=o.geometry;gs.add(g);triangles+=(g.index?.count??g.attributes.position.count)/3;
 for(const a of [...Object.values(g.attributes),g.index].filter(Boolean)){const ar=a.isInterleavedBufferAttribute?a.data.array:a.array;if(ar?.buffer)buffers.add(ar.buffer)}
 for(const m of Array.isArray(o.material)?o.material:[o.material]){ms.add(m);for(const t of Object.values(m))if(t?.isTexture){ts.add(t);const image=t.source?.data;if(image?.close&&typeof image.close==='function')images.add(image)}}});
 return {gs,ms,ts,images,buffers,triangles,meshes}
}
function dispose(root){const {gs,ms,ts,images}=resources(root);root.removeFromParent();ts.forEach(t=>t.dispose());ms.forEach(m=>m.dispose());gs.forEach(g=>g.dispose());images.forEach(x=>x.close())}

async function model(mode,bytes){
 const t=performance.now(),root=(await new GLTFLoader().parseAsync(bytes,'./assets/')).scene;
 try{
  const box=new T.Box3().setFromObject(root,true);if(!box.min.toArray().concat(box.max.toArray()).every(Number.isFinite))throw Error('INVALID_BOUNDS');
  root.position.set(-centerX*scale,0,-centerZ*scale);root.scale.setScalar(scale);root.traverse(o=>{if(o.isMesh)o.frustumCulled=false});
  if(resources(root).triangles!==map[mode].triangles)throw Error('TRIANGLE_MISMATCH');
  return {root,parseMs:Math.round(performance.now()-t)}
 }catch(e){dispose(root);throw e}
}
function stats(){const r=resources(shelf);return {ready,selected,mode:detail?.mode??'base',detailSlots:detail?1:0,loading:active!==null,suspended,baseVisible:slots.filter(s=>s.root.visible).length,count:slots.length,triangles:renderer.info.render.triangles-rackTriangles,geometries:renderer.info.memory.geometries,textures:renderer.info.memory.textures,heldGeometries:r.gs.size,heldTextures:r.ts.size,...assetCache.stats(),last}}
function ui(message){
 if(message!==undefined)status.textContent=message;
 status.hidden=false;metrics.textContent=slots.length+' игрушек · '+(detail?.mode??'base')+' · '+Math.round(assetCache.stats().ramBytes/1024/1024*10)/10+' МБ RAM';
 $('#selection').textContent='Игрушка '+(selected+1);
 for(const b of document.querySelectorAll('[data-detail],#next,#reset,#probe'))b.disabled=!ready||dead||lost||suspended||probing;
 for(const b of document.querySelectorAll('[data-detail]'))b.setAttribute('aria-pressed',String((detail?.mode??'base')===b.dataset.detail));
 $('#copy').disabled=!report||probing;
}
function resetDetail(){generation++;active?.abort();active=null;if(detail){dispose(detail.root);detail.slot.root.visible=true;detail=null}draw()}
function select(i){if(!ready||suspended||dead||lost||!slots[i])return;resetDetail();selected=i;last=null;ui('Базовая модель')}
async function setDetail(mode){
 if(!ready||dead||lost||suspended||!map[mode])return {ok:false,reason:'inactive'};
 resetDetail();const ticket=generation,slot=slots[selected],t=performance.now();
 if(mode==='base'){last={ok:true,mode,source:'retained-base',totalMs:0};ui('Базовая модель');return last}
 const controller=new AbortController();active=controller;ui('Загрузка… базовая модель остаётся видимой');
 let root=null;
 const current=()=>ticket===generation&&!controller.signal.aborted&&!dead&&!lost&&!suspended;
 try{
  const got=await assetCache.get(map[mode],{signal:controller.signal});
  if(!current())return {ok:false,reason:'cancelled'};
  const parsed=await model(mode,got.bytes);root=parsed.root;
  if(!current()){dispose(root);root=null;return {ok:false,reason:'cancelled'}}
  slot.group.add(root);slot.root.visible=false;detail={mode,root,slot};root=null;active=null;draw();
  last={ok:true,mode,source:got.source,fetchOrCacheMs:got.elapsedMs,parseMs:parsed.parseMs,totalMs:Math.round(performance.now()-t)};ui('Готово · '+got.source);return last;
 }catch(e){if(root)dispose(root);if(!current())return {ok:false,reason:'cancelled'};active=null;last={ok:false,mode,reason:String(e.message||e)};ui('Не удалось загрузить. Базовая модель сохранена; повторите.');return last}
}
function suspend(){suspended=true;resetDetail();ui('Осмотр приостановлен')}
function resume(){if(dead||lost||document.hidden)return;suspended=false;resize();ui('Базовая модель')}
async function probe(){
 if(!ready||probing||suspended)return;probing=true;report=null;ui();
 const rows=[];
 try{
  for(const [phase,mode,clear] of [['mobile','mobile',false],['compact','compact',false],['memory-repeat','compact',false],['persistent-repeat','compact',true]]){
   await setDetail('base');if(clear){await assetCache.flush();assetCache.clearMemory()}
   const row=await setDetail(mode);rows.push({phase,...row});if(!row.ok)break;
  }
  await assetCache.flush();
 }finally{report={schema:4,build:REV,complete:rows.length===4&&rows.every(x=>x.ok),rows,cache:assetCache.stats(),device:navigator.userAgent};probing=false;result.textContent=rows.map(x=>x.phase+': '+(x.ok?x.source+' '+x.totalMs+' мс':x.reason)).join(' · ');ui()}
 return report;
}
for(const b of document.querySelectorAll('[data-detail]'))b.addEventListener('click',()=>setDetail(b.dataset.detail));
$('#next').addEventListener('click',()=>select((selected+1)%slots.length));$('#reset').addEventListener('click',resetView);$('#probe').addEventListener('click',()=>probe());
$('#copy').addEventListener('click',async()=>{if(!report)return;try{await navigator.clipboard.writeText(JSON.stringify(report));$('#copy').textContent='Скопировано'}catch{const t=document.createElement('textarea');t.value=JSON.stringify(report);t.style.cssText='position:fixed;inset:10%;width:80%;height:75%;z-index:100';t.readOnly=true;document.body.append(t);t.select();t.addEventListener('blur',()=>t.remove(),{once:true})}});
document.addEventListener('visibilitychange',()=>document.hidden?suspend():resume());
portrait.addEventListener('change',()=>{suspend();resume()});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;suspend();ui('WebGL недоступен. Обновите страницу.')});
window.addEventListener('pageshow',resume);
window.addEventListener('pagehide',e=>{suspend();if(e.persisted)return;dead=true;baseController.abort();ro.disconnect();controls.dispose();for(const s of slots){dispose(s.root);s.group.removeFromParent()}slots.length=0;assetCache.clearMemory();rackGeo.dispose();rackMaterials.forEach(x=>x.dispose());env.dispose();renderer.dispose()});
window.cacheAudit={stats,setDetail,select,probe,flush:()=>assetCache.flush(),clearMemory:()=>assetCache.clearMemory(),report:()=>report};
resize();resetView();ui('Загрузка базовых игрушек…');
try{
 const got=await assetCache.get(map.base,{signal:baseController.signal});
 for(let i=0;i<6;i++){
  const p=await model('base',got.bytes);
  if(dead){dispose(p.root);throw Error('PAGE_CLOSED')}
  const group=new T.Group();group.position.set((i%5-2)*.73,.14+(3-Math.floor(i/5))*.84,0);group.add(p.root);shelf.add(group);slots.push({group,root:p.root});
 }
 ready=true;draw();ui('Готово · база '+got.source);
}catch(e){if(!dead)ui('Не удалось загрузить базу. Обновите страницу.')}
