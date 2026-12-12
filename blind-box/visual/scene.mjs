import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {loadToy,disposeToy} from './toy-loader.mjs';
const palette={cream:'#f8eadd',rose:'#d9a5ae',plum:'#785561',gold:'#c8a479',lilac:'#b7accf',wood:'#ddbf9f',paper:'#f4d9dd'};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ease=t=>1-Math.pow(1-t,3);
function mat(color,opts={}){return new T.MeshStandardMaterial({color,roughness:.82,...opts});}
function box(w,h,d,color,round=.025,opts={}){
 return new T.Mesh(round?new RoundedBoxGeometry(w,h,d,2,Math.min(round,w/2,h/2,d/2)):new T.BoxGeometry(w,h,d),mat(color,opts));
}
function place(group,mesh,x,y,z){mesh.position.set(x,y,z);group.add(mesh);return mesh;}
function cylinder(r,h,color){return new T.Mesh(new T.CylinderGeometry(r,r,h,40),mat(color));}
function ellipseShadow(group,x,y,z,rx,rz){
 const c=document.createElement('canvas');c.width=c.height=64;const ctx=c.getContext('2d'),g=ctx.createRadialGradient(32,32,1,32,32,32);g.addColorStop(0,'rgba(91,53,55,.26)');g.addColorStop(1,'rgba(91,53,55,0)');ctx.fillStyle=g;ctx.fillRect(0,0,64,64);
 const mesh=new T.Mesh(new T.PlaneGeometry(rx*2,rz*2),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false}));mesh.rotation.x=-Math.PI/2;place(group,mesh,x,y,z);
}
function labelTexture(number,large=false){
 const c=document.createElement('canvas');c.width=512;c.height=512;const x=c.getContext('2d');
 x.fillStyle='#f9eade';x.fillRect(0,0,512,512);x.strokeStyle='#c19a9e';x.lineWidth=7;x.strokeRect(17,17,478,478);
 x.strokeStyle='#dbb4bc';x.lineWidth=2;x.strokeRect(32,32,448,448);
 x.fillStyle='#886275';x.textAlign='center';x.font='22px Georgia';x.fillText('PETIT TREASURES',256,86);
 x.fillStyle='#e7c2cc';x.beginPath();x.arc(256,249,121,0,Math.PI*2);x.fill();
 // original decorative bear silhouette, identical on every box (no contents clue)
 x.fillStyle='#9f7382';for(const [a,b,r] of [[191,202,38],[321,202,38],[256,253,80]]){x.beginPath();x.arc(a,b,r,0,Math.PI*2);x.fill();}
 x.fillStyle='#f8e8d8';x.beginPath();x.ellipse(256,275,37,29,0,0,Math.PI*2);x.fill();
 x.fillStyle='#77515e';for(const a of [230,282]){x.beginPath();x.arc(a,242,7,0,Math.PI*2);x.fill();}
 x.beginPath();x.ellipse(256,267,9,6,0,0,Math.PI*2);x.fill();
 x.fillStyle='#8c6271';x.font='bold 34px Georgia';x.fillText('LITTLE FRIENDS',256,401);
 x.font='18px system-ui';x.fillText('BLIND BOX  •  SERIES 01',256,439);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=2;return t;
}
function makeCarton(art=null){
 const root=new T.Group();const shell=new T.Group();root.add(shell);
 const w=.95,h=1.13,d=.82,wall=.036;
 const paper=art?'#f4e7d0':palette.paper,sideColor=art?'#c6a188':palette.rose;
 place(shell,box(w,wall,d,paper,.014),0,wall/2,0);
 place(shell,box(w,h,wall,paper,.012),0,h/2,d/2-wall/2);
 place(shell,box(w,h,wall,paper,.012),0,h/2,-d/2+wall/2);
 for(const side of [-1,1])place(shell,box(wall,h,d,sideColor,.012),side*(w/2-wall/2),h/2,0);
 if(art){
  const face=(width,height,map)=>new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshStandardMaterial({map,roughness:.88,metalness:0}));
  place(shell,face(w-.025,h-.025,art[4]),0,h/2,d/2+.003);
  const back=place(shell,face(w-.025,h-.025,art[5]),0,h/2,-d/2-.003);back.rotation.y=Math.PI;
  for(const sign of [-1,1]){const side=place(shell,face(d-.025,h-.025,art[sign===1?0:1]),sign*(w/2+.003),h/2,0);side.rotation.y=sign*Math.PI/2;}
  const bottom=place(shell,face(w-.025,d-.025,art[3]),0,-.003,0);bottom.rotation.x=Math.PI/2;
 }else{
  const tex=labelTexture();place(shell,new T.Mesh(new T.PlaneGeometry(.84,.9),new T.MeshStandardMaterial({map:tex,roughness:.88})),0,.55,d/2+.003);
 }
 const flaps=[];
 for(const sign of [-1,1]){
  const pivot=new T.Group();pivot.position.set(0,h,sign*d/2);shell.add(pivot);
  place(pivot,box(w,.038,d/2,paper,.01),0,0,-sign*d/4);flaps.push({pivot,sign,axis:'x'});
 }
 for(const sign of [-1,1]){
  const pivot=new T.Group();pivot.position.set(sign*w/2,h+.019,0);shell.add(pivot);
  place(pivot,box(w/2,.03,d,art?'#9e86b4':palette.cream,.01),-sign*w/4,0,0);
  if(art){const g=new T.PlaneGeometry(w/2-.009,d-.012),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,(uv.getX(i)+(sign===1?1:0))/2);
   const p=place(pivot,new T.Mesh(g,new T.MeshStandardMaterial({map:art[2],roughness:.88,metalness:0})),-sign*w/4,.017,0);p.rotation.x=-Math.PI/2;}
  flaps.push({pivot,sign,axis:'z'});
 }
 const tab=place(shell,box(.22,.035,.16,palette.gold,.012),0,h+.053,.26);
 function open(p){for(const f of flaps)f.pivot.rotation[f.axis]=(f.axis==='x'?f.sign:-f.sign)*p*Math.PI*.71;tab.position.y=h+.053+p*.1;tab.rotation.x=-p*.8;}
 return {root,open,shell};
}
function makeBag(){
 const root=new T.Group(),body=place(root,box(.68,.85,.39,'#dcd0e5',.12,{roughness:.43}),0,.425,0);
 const seam=place(root,box(.69,.075,.41,'#b9a2c6',.018),0,.81,0);
 const lipL=place(root,box(.34,.14,.40,'#eee4ee',.025),-.17,.91,0),lipR=place(root,box(.34,.14,.40,'#eee4ee',.025),.17,.91,0);
 for(let i=0;i<5;i++){const stripe=place(root,box(.012,.065,.016,'#f8f0f3',.005),-.25+i*.12,.81,.21);}
 function tear(p){lipL.position.x=-.17-.16*p;lipR.position.x=.17+.16*p;lipL.rotation.z=.95*p;lipR.rotation.z=-.95*p;seam.scale.x=1-.86*p;}
 return {root,tear,body};
}
function disposeGroup(root,keepTextures=new Set()){const gs=new Set(),ms=new Set(),ts=new Set();root.traverse(o=>{if(o.isMesh){gs.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material]){ms.add(m);for(const v of Object.values(m))if(v?.isTexture)ts.add(v);}}});for(const g of gs)g.dispose();for(const m of ms)m.dispose();for(const t of ts)if(!keepTextures.has(t))t.dispose();root.removeFromParent();}
const rotations={'dino':-Math.PI/2,'ginger-cat':Math.PI};
export function createBoxScene(canvas,onStatus=()=>{},{loadModel=loadToy,cartonArt=null,forestLight=false}={}){
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false});renderer.outputColorSpace=T.SRGBColorSpace;renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.setClearColor('#ead9ce');
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-2,2,2,-2,.1,30);
 const sharedArt=new Set(cartonArt??[]);let env=null;
 if(forestLight){
  renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.86;
  const pmrem=new T.PMREMGenerator(renderer),room=new RoomEnvironment();env=pmrem.fromScene(room,.05);scene.environment=env.texture;scene.environmentIntensity=.50;room.dispose();pmrem.dispose();
  scene.add(new T.HemisphereLight(0xfff3e5,0xa69ab3,.62));
  for(const [xyz,intensity,color] of [[[-3,5,4],2.20,0xffefd9],[[3,2,2],.48,0xe8edff],[[0,4,-3],.90,0xffe6d2]]){const l=new T.DirectionalLight(color,intensity);l.position.set(...xyz);scene.add(l);}
 }else{
  scene.add(new T.HemisphereLight(0xfff8ef,0xa88e82,2.0));
  const key=new T.DirectionalLight(0xfff2dc,2.1);key.position.set(-3,6,4);scene.add(key);
  const fill=new T.DirectionalLight(0xffe6f4,.65);fill.position.set(3,3,-4);scene.add(fill);
 }
 let group=new T.Group(),carton=null,bag=null,turntable=null,model=null,mode='',keyId='',selectedSlot=null,progress=0,angle=.32,zoom=1,token=0,loadedId=null,loading=false,error=null,animation=null,frame=0,lastDraw=0,lastUpdate=0,frames=0,frameElapsed=0;
 const picks=[];scene.add(group);
 function addShelf(slots){
  place(group,box(3.55,3.54,.18,palette.cream,.09),0,1.77,-.55);
  place(group,box(3.67,.22,1.04,palette.wood,.045),0,.02,0);
  place(group,box(3.56,.18,.97,palette.wood,.03),0,1.62,0);
  place(group,box(3.66,.19,1.01,palette.rose,.04),0,3.45,0);
  for(const s of [-1,1]){place(group,box(.14,3.45,.98,palette.wood,.04),s*1.72,1.76,0);place(group,box(.06,3.15,.06,palette.gold,.015),s*1.64,1.77,.5);}
  for(let i=0;i<6;i++)if(slots[i]){
   const c=makeCarton(cartonArt);c.root.scale.setScalar(.91);c.root.rotation.y=(i%3-1)*-.035;
   const x=(i%3-1)*1.12,y=i<3?.14:1.73;place(group,c.root,x,y,.04);c.root.userData.slot=i;picks.push(c.root);
   ellipseShadow(group,x,y+.002,.02,.52,.43);
   const tag=place(group,box(.38,.09,.04,palette.lilac,.01),x,y-.025,.53);
  }
  place(group,box(2.45,.07,.07,palette.gold,.014),0,3.31,.43);
 }
 function addInspect(){
  place(group,box(3.6,3.8,.12,'#e7d4da',.08),0,1.75,-1.05);
  place(group,cylinder(1.40,.17,palette.wood),0,-.08,0);
  place(group,cylinder(1.27,.065,palette.cream),0,.025,0);
  ellipseShadow(group,0,.063,0,.95,.8);
  turntable=new T.Group();group.add(turntable);turntable.position.y=.065;turntable.rotation.y=angle;
  carton=makeCarton(cartonArt);carton.root.scale.setScalar(1.38);turntable.add(carton.root);
  bag=makeBag();bag.root.scale.setScalar(1.38);turntable.add(bag.root);
 }
 function cameraFit(){
  const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight),aspect=w/h;renderer.setSize(w,h,false);
  const target=mode==='shelf'?new T.Vector3(0,1.78,0):new T.Vector3(0,mode==='revealed'?1.0:1.04,0);
  const extent=mode==='shelf'?Math.max(2.02,2.02/aspect):Math.max(1.55,1.20/aspect)/zoom;
  camera.left=-extent*aspect;camera.right=extent*aspect;camera.top=extent;camera.bottom=-extent;
  camera.position.copy(target).add(new T.Vector3(mode==='shelf'?.95:1.5,mode==='shelf'?1.05:1.25,7));camera.lookAt(target);camera.updateProjectionMatrix();camera.updateMatrixWorld();
 }
 function draw(now=performance.now()){
  frame=0;if(document.hidden)return;
  if(animation){
   const t=clamp((now-animation.start)/animation.duration,0,1);animation.apply(ease(t));if(t===1){const end=animation.end;animation=null;end?.();}
  }
  renderer.render(scene,camera);lastDraw=now;
  if(animation)invalidate();
 }
 function invalidate(){if(!frame&&!document.hidden)frame=requestAnimationFrame(draw);}
 function resetGroup(){
  token++;if(model){disposeToy(model);model=null;}disposeGroup(group,sharedArt);group=new T.Group();scene.add(group);picks.length=0;carton=null;bag=null;turntable=null;loading=false;loadedId=null;error=null;animation=null;
 }
 function animate(duration,apply,end){animation={start:performance.now(),duration,apply,end};invalidate();}
 function configure(p=progress){
  if(!carton||!bag)return;
  const open=mode==='sealed'?p:mode==='carton-open'||mode==='bag-open'||mode==='revealed'?1:0;
  carton.open(open);
  const showBag=mode==='carton-open'||mode==='bag-open'||mode==='revealed'||(mode==='sealed'&&p>.6);
  bag.root.visible=showBag;bag.root.position.set(0,mode==='carton-open'?1.1:mode==='bag-open'?.45:mode==='revealed'?-.02:.18,0);
  bag.tear(mode==='carton-open'?p:mode==='bag-open'||mode==='revealed'?1:0);
  if(mode==='bag-open')bag.root.position.y=.45+p*.3;
  carton.root.visible=mode!=='revealed';carton.root.scale.setScalar(mode==='bag-open'?1.05:1.38);carton.root.position.z=mode==='bag-open'?-.37:0;
  if(mode==='revealed')bag.root.visible=!model;
  if(turntable)turntable.rotation.y=angle;
 }
 async function showToy(id,animateEntry=true){
  const own=++token;loading=true;error=null;onStatus();invalidate();
  try{
   const toy=await loadModel(id);
   if(own!==token){disposeToy(toy);return;}
   model=toy;loadedId=id;model.rotation.y=rotations[id]??0;model.scale.multiplyScalar(1.58);model.position.y=animateEntry?-.18:0;turntable.add(model);loading=false;configure();onStatus();
   if(animateEntry)animate(600,t=>{if(model){model.position.y=-.18+.18*t;model.scale.setScalar(1.58*(.85+.15*t));}bag.root.visible=t<.8;bag.root.position.y=-.02-.55*t;},()=>{bag.root.visible=false;});
   invalidate();
  }catch(e){if(own!==token)return;loading=false;error=String(e?.message??e);onStatus();invalidate();}
 }
 function setMode(next,slots,id='',toyId=null){
  const newKey=next==='shelf'?JSON.stringify(slots.map(x=>x?.boxId??null)):id;
  if(mode===next&&keyId===newKey)return;
  const same=mode!=='shelf'&&next!=='shelf'&&keyId===newKey&&!!carton&&!!bag;
  const old=mode;progress=0;animation=null;mode=next;keyId=newKey;
  if(!same){resetGroup();angle=.32;zoom=1;if(mode==='shelf')addShelf(slots);else addInspect();}
  configure();cameraFit();
  if(same&&next==='carton-open'&&old==='sealed')animate(340,t=>{carton.open(t);bag.root.position.y=.18+.92*t;});
  if(same&&next==='bag-open'&&old==='carton-open')animate(340,t=>{bag.tear(t);bag.root.position.y=1.1-.65*t;});
  if(next==='revealed'&&toyId&&loadedId!==toyId)showToy(toyId,same&&old!=='revealed');
  invalidate();
 }
 function pick(clientX,clientY){if(mode!=='shelf')return null;const r=canvas.getBoundingClientRect(),ray=new T.Raycaster();ray.setFromCamera(new T.Vector2((clientX-r.left)/r.width*2-1,-((clientY-r.top)/r.height)*2+1),camera);const hit=ray.intersectObjects(picks,true)[0];if(!hit)return null;let n=hit.object;while(n&&!Object.hasOwn(n.userData,'slot'))n=n.parent;return n?.userData.slot??null;}
 function slotPoints(){return picks.map(p=>{const v=new T.Vector3(0,.52,0);p.localToWorld(v);v.project(camera);const r=canvas.getBoundingClientRect();return {slot:p.userData.slot,x:r.left+(v.x+1)*r.width/2,y:r.top+(1-v.y)*r.height/2};});}
 function setProgress(p){if(!['sealed','carton-open','bag-open'].includes(mode))return;progress=p;animation=null;configure();invalidate();}
 function rotate(dx){angle+=dx*.009;if(turntable)turntable.rotation.y=angle;invalidate();}
 function setZoom(v){zoom=clamp(v,.8,1.5);cameraFit();invalidate();}
 function retry(id){if(mode==='revealed'&&!loading&&!model)showToy(id,false);}
 const observer=new ResizeObserver(()=>{cameraFit();invalidate();});observer.observe(canvas);
 const visibility=()=>{if(document.hidden){if(frame)cancelAnimationFrame(frame);frame=0;if(animation){animation.apply(1);const end=animation.end;animation=null;end?.();}}else invalidate();};document.addEventListener('visibilitychange',visibility);
 function countTriangles(root){let n=0;root.traverse(o=>{if(o.isMesh)n+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3;});return n;}
 return {setMode,pick,setProgress,rotate,setZoom,retry,slotPoints,inspect:()=>({mode,loadedId,loading,error,angle,zoom,progress,meshes:renderer.info.memory.geometries,triangles:renderer.info.render.triangles,...(forestLight?{modelHeight:model?new T.Box3().setFromObject(model,true).getSize(new T.Vector3()).y:null,modelTriangles:model?countTriangles(model):null}: {})}),dispose(){observer.disconnect();document.removeEventListener('visibilitychange',visibility);if(frame)cancelAnimationFrame(frame);resetGroup();for(const t of sharedArt)t.dispose();env?.dispose();renderer.dispose();}};
}
