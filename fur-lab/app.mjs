import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
const $=s=>document.querySelector(s),stage=$('#stage'),canvas=$('#canvas'),status=$('#status'),metrics=$('#metrics'),result=$('#result');
const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.0;
const scene=new T.Scene();scene.background=new T.Color('#eee3d7');
const pmrem=new T.PMREMGenerator(renderer),room=new RoomEnvironment();const env=pmrem.fromScene(room,.05);scene.environment=env.texture;scene.environmentIntensity=.75;room.dispose();pmrem.dispose();
scene.add(new T.HemisphereLight(0xfff3e5,0xa69ab3,1.15));
for(const [xyz,intensity,color] of [[[-3,5,4],2,0xffefd9],[[3,2,2],1.2,0xe8edff],[[0,4,-3],1.4,0xffe6d2]]){const l=new T.DirectionalLight(color,intensity);l.position.set(...xyz);scene.add(l)}
const camera=new T.PerspectiveCamera(36,1,.02,30),controls=new OrbitControls(camera,canvas);controls.enablePan=false;controls.enableDamping=false;controls.minDistance=.72;controls.maxDistance=5;controls.target.set(0,.5,0);
const BENCH_REVISION='F5.2-R2';
let model=null,current=null,originalBounds=null,loadMs=0,busy=false,running=false,report=null,dead=false,invalidReason=null,contextLost=false;
let session=null,measuring=false,observedSize=null,appliedSize=null;
const portrait=matchMedia('(orientation: portrait)');
const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve));
const records=await (await fetch('./assets/manifest.json')).json();
function draw(){if(!dead&&!contextLost)renderer.render(scene,camera)}
function view(name){const az={front:0,back:Math.PI,quarter:.46}[name]??.46;const rad=Math.max(2.15,2.15/Math.max(.4,camera.aspect)*.85);camera.position.set(rad*Math.sin(az),.65,rad*Math.cos(az));controls.target.set(0,.5,0);controls.update();draw()}
function resize(){
 if(dead||contextLost)return;
 const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
 const changed=!observedSize||observedSize[0]!==w||observedSize[1]!==h;observedSize=[w,h];
 // Freeze actual GPU drawing-buffer resolution across the entire benchmark.
 // Footer wrapping, safe area and browser chrome may resize the CSS canvas, not the benchmark buffer.
 if(session){if(changed)session.resizeEvents++;return}
 if(appliedSize&&appliedSize[0]===w&&appliedSize[1]===h)return;
 renderer.setSize(w,h,false);appliedSize=[w,h];camera.aspect=w/h;camera.updateProjectionMatrix();draw()
}
const ro=new ResizeObserver(resize);ro.observe(stage);controls.addEventListener('change',draw);
function dispose(root){const gs=new Set(),ms=new Set(),ts=new Set();root.traverse(o=>{if(o.isMesh){gs.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material]){ms.add(m);for(const v of Object.values(m))if(v?.isTexture)ts.add(v)}}});root.removeFromParent();ts.forEach(t=>t.dispose());ms.forEach(m=>m.dispose());gs.forEach(g=>g.dispose())}
function clear(){if(model)dispose(model);model=null;current=null;originalBounds=null;draw();return stats()}
function stats(){let triangles=0,meshes=0,quantized=0;if(model)model.traverse(o=>{if(o.isMesh){meshes++;const a=o.geometry.attributes.position;triangles+=(o.geometry.index?.count??a.count)/3;if((a.isInterleavedBufferAttribute?a.data.array:a.array) instanceof Int16Array)quantized++}});return {id:current,triangles,drawn:renderer.info.render.triangles,drawCalls:renderer.info.render.calls,meshes,quantized,originalBounds,geometries:renderer.info.memory.geometries,textures:renderer.info.memory.textures,loadMs,viewport:[canvas.width,canvas.height]}}
function lock(){for(const b of document.querySelectorAll('[data-mode],#bench,[data-view]'))b.disabled=busy||running;controls.enabled=!running&&!busy;$('#copy').disabled=running||!report}
async function show(id,internal=false){if(dead||busy||(running&&!internal))throw Error('Viewer busy');const rec=records.find(r=>r.id===id);if(!rec)throw Error('Unknown mode');busy=true;lock();status.hidden=false;status.textContent='Загрузка…';clear();const t=performance.now();try{const loaded=await new GLTFLoader().loadAsync('./assets/'+rec.file);if(dead){dispose(loaded.scene);throw Error('Closed')};const group=new T.Group();group.add(loaded.scene);group.updateMatrixWorld(true);const box=new T.Box3().setFromObject(group,true),size=box.getSize(new T.Vector3()),center=box.getCenter(new T.Vector3());if(!size.toArray().every(Number.isFinite)||size.y<=.01){dispose(group);throw Error('Invalid bounds')};originalBounds=[box.min.toArray(),box.max.toArray()];loaded.scene.position.sub(new T.Vector3(center.x,box.min.y,center.z));group.scale.setScalar(1/size.y);group.updateMatrixWorld(true);model=group;current=id;scene.add(group);view('quarter');loadMs=Math.round(performance.now()-t);for(const b of document.querySelectorAll('[data-mode]'))b.setAttribute('aria-pressed',String(b.dataset.mode===id));metrics.textContent=(rec.bytes/1048576).toFixed(2)+' МиБ · '+rec.triangles.toLocaleString('ru-RU')+' △ · '+rec.fibres.toLocaleString('ru-RU')+' ворсинок';status.hidden=true;return stats()}catch(e){status.textContent='Ошибка модели: '+e.message;throw e}finally{busy=false;lock()}}
function quantile(a,q){const b=[...a].sort((a,b)=>a-b);return b[Math.min(b.length-1,Math.floor(b.length*q))]??null}
function interruption(){
 if(dead)return 'page-closed';
 if(contextLost)return 'webgl-context-lost';
 if(document.hidden)return 'page-hidden';
 if(invalidReason)return invalidReason;
 if(session){
  if(portrait.matches!==session.portrait)return 'orientation-changed';
  if(canvas.width!==session.viewport[0]||canvas.height!==session.viewport[1])return 'drawing-buffer-changed';
 }
 return null
}
function invalidRow(id,reason,extra={}){return {id,invalid:true,reason,viewport:[canvas.width,canvas.height],...extra}}
async function beginSession(){
 if(document.hidden){invalidReason='page-hidden';return}
 await frame();await frame();
 if(interruption())return;
 resize();
 session={viewport:[canvas.width,canvas.height],portrait:portrait.matches,resizeEvents:0};
 if(!canvas.width||!canvas.height)invalidReason='empty-viewport'
}
function endSession(){session=null;measuring=false;resize()}
async function measure(ms=6000){
 const id=current,target=model,initial=interruption();
 if(initial)return invalidRow(id,initial);
 if(!target||busy||!session)throw Error('No active benchmark model');
 const times=[],rotation=target.rotation.y;
 let start=null,last=null;measuring=true;
 try{return await new Promise((resolve,reject)=>{
  function finish(now,reason){
   target.rotation.y=rotation;draw();
   if(reason){resolve(invalidRow(id,reason,{frames:times.length}));return}
   const sum=times.reduce((a,b)=>a+b,0);
   if(times.length<2||!Number.isFinite(sum)||sum<=0){resolve(invalidRow(id,'insufficient-frames',{frames:times.length}));return}
   resolve({...stats(),id,invalid:false,frames:times.length,p50Ms:quantile(times,.5),p95Ms:quantile(times,.95),fps:1000*times.length/sum,sampledMs:sum,elapsedMs:now-start})
  }
  function tick(now){try{
   const reason=interruption()||(target!==model||id!==current?'model-changed':null);
   if(reason){finish(now,reason);return}
   if(start===null){start=now;last=now}
   const dt=now-last;last=now;if(now-start>800&&dt>0&&Number.isFinite(dt))times.push(dt);
   target.rotation.y=rotation+(now-start)*.00055;draw();
   if(now-start>=ms)finish(now,null);else requestAnimationFrame(tick)
  }catch(e){reject(e)}}
  requestAnimationFrame(tick)
 })}finally{measuring=false}
}
async function benchOne(ms=6000){
 if(running||busy||!model)throw Error('Viewer busy or no model');
 running=true;invalidReason=null;lock();
 try{await beginSession();const reason=interruption();return reason?invalidRow(current,reason):await measure(ms)}
 finally{endSession();running=false;lock()}
}
const modes=['base','reference','compact','mobile'];
const labels={'page-hidden':'страница была скрыта','page-closed':'страница закрыта','orientation-changed':'изменена ориентация','drawing-buffer-changed':'изменено разрешение рендера','webgl-context-lost':'потерян WebGL-контекст','model-changed':'модель изменилась','empty-viewport':'нет области рендера','insufficient-frames':'недостаточно кадров','load-or-render-error':'ошибка загрузки или рендера'};
async function benchAll(){
 if(busy||running)return;
 running=true;invalidReason=null;report=null;$('#copy').textContent='Скопировать результат';lock();
 const rows=[];let active='base';
 result.textContent='Подготовка замера…';
 try{
  await beginSession();
  for(const id of modes){
   active=id;const before=interruption();if(before){rows.push(invalidRow(id,before));break}
   result.textContent='Тест: '+id+'…';
   await show(id,true);
   const v=await measure();rows.push(v);if(v.invalid)break
  }
 }catch(e){rows.push(invalidRow(active,'load-or-render-error',{message:String(e.message||e)}))}
 finally{
  const fixedViewport=session?.viewport??null,resizeEvents=session?.resizeEvents??0;
  const complete=rows.length===modes.length&&rows.every((x,i)=>x.id===modes[i]&&!x.invalid&&Number.isFinite(x.fps));
  report={schema:2,build:BENCH_REVISION,device:navigator.userAgent,dpr:devicePixelRatio,fixedViewport,resizeEvents,complete,results:rows,shortProbe:true};
  endSession();running=false;lock();
  result.textContent=rows.map(x=>x.invalid?x.id+': '+(labels[x.reason]??x.reason):x.id+' '+x.fps.toFixed(1)+' FPS / p95 '+x.p95Ms.toFixed(1)+' мс').join(' · ');
 }
}
for(const b of document.querySelectorAll('[data-mode]'))b.addEventListener('click',()=>show(b.dataset.mode).catch(console.error));for(const b of document.querySelectorAll('[data-view]'))b.addEventListener('click',()=>view(b.dataset.view));$('#bench').addEventListener('click',benchAll);$('#copy').addEventListener('click',async()=>{if(!report)return;try{await navigator.clipboard.writeText(JSON.stringify(report));$('#copy').textContent='Скопировано'}catch{const t=document.createElement('textarea');t.value=JSON.stringify(report);t.style.cssText='position:fixed;inset:10%;width:80%;height:75%;z-index:100';t.readOnly=true;document.body.append(t);t.select();t.addEventListener('blur',()=>t.remove(),{once:true})}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&running)invalidReason='page-hidden';else draw()});
portrait.addEventListener('change',()=>{if(running&&session&&portrait.matches!==session.portrait)invalidReason='orientation-changed'});
canvas.addEventListener('webglcontextlost',()=>{contextLost=true;if(running)invalidReason='webgl-context-lost';status.hidden=false;status.textContent='WebGL недоступен. Обнови страницу.'});
canvas.addEventListener('webglcontextrestored',()=>{contextLost=false;appliedSize=null;resize();draw()});
window.addEventListener('pagehide',e=>{if(running)invalidReason='page-closed';if(e.persisted)return;dead=true;ro.disconnect();controls.dispose();if(model)dispose(model);env.dispose();renderer.dispose()});
resize();view('quarter');window.furAudit={show,clear,stats,view,benchOne,progress:()=>({running,measuring,session:session?{...session,viewport:[...session.viewport]}:null}),getReport:()=>report};await show('mobile');
