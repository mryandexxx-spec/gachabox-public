import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {PROFILES} from './physics.mjs';
import {cabinet,physicalArt,BACKGROUND,CAMERA,TOP_CAMERA,cameraExtent} from '../src/lab/art.mjs';
export async function createForestView(canvas,{profiles=PROFILES,loadBytes=null,packed=false}={}){
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false});
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));renderer.setClearColor(BACKGROUND);renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.86;
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-2,2,2,-2,.1,30);
 camera.position.set(...CAMERA.position);camera.lookAt(...CAMERA.target);
 const pmrem=new T.PMREMGenerator(renderer),room=new RoomEnvironment(),env=pmrem.fromScene(room,.05);scene.environment=env.texture;scene.environmentIntensity=.50;room.dispose();pmrem.dispose();
 scene.add(new T.HemisphereLight(0xfff3e5,0xa69ab3,.62));for(const [xyz,intensity,color] of [[[-3,5,4],2.20,0xffefd9],[[3,2,2],.48,0xe8edff],[[0,4,-3],.90,0xffe6d2]]){const light=new T.DirectionalLight(color,intensity);light.position.set(...xyz);scene.add(light);}
 const templates=new Map();
 function disposeOwned(root){const gs=new Set(),ms=new Set(),ts=new Set();root.traverse(n=>{if(n.isMesh){gs.add(n.geometry);for(const m of Array.isArray(n.material)?n.material:[n.material]){ms.add(m);for(const v of Object.values(m))if(v?.isTexture)ts.add(v);}}});ts.forEach(t=>t.dispose());ms.forEach(m=>m.dispose());gs.forEach(g=>g.dispose());}
 try{for(const [id,p] of Object.entries(profiles)){
  const model=(loadBytes?await new GLTFLoader().parseAsync(await loadBytes(p),''):await new GLTFLoader().loadAsync('./assets/models/'+id+'/v'+p.assetVersion+'.glb')).scene;
  templates.set(id,model);model.updateMatrixWorld(true);const box=new T.Box3().setFromObject(model,true),center=box.getCenter(new T.Vector3()),h=box.getSize(new T.Vector3()).y;
  if(Math.abs(h-p.heightSource)>1e-5||center.toArray().some((v,i)=>Math.abs(v-p.center[i])>1e-5))throw Error('Physics/visual bounds mismatch '+id);
 }}catch(e){for(const m of templates.values())disposeOwned(m);env.dispose();renderer.dispose();throw e;}
 const meshes=new Map();
 function mesh(p){
  let g;
  if(p.kind==='oval'){g=new T.SphereGeometry(1,18,12);g.scale(...p.size);}
  else if(p.kind==='tube'){g=new T.CylinderGeometry(1,1,1,24);g.scale(...p.size);}
  else g=new T.BoxGeometry(...p.size);
  const m=new T.Mesh(g,new T.MeshStandardMaterial({color:p.color,roughness:.67,metalness:p.metal||0,transparent:p.alpha!==undefined,opacity:p.alpha??1,depthWrite:p.alpha===undefined,emissive:p.glow?p.color:'#000000',emissiveIntensity:p.glow||0}));
  m.position.set(...p.position);if(p.rotation)m.rotation.set(...p.rotation);return m;
 }
 const decor=new T.Group();for(const p of cabinet)decor.add(mesh(p));scene.add(decor);
 const cable=mesh({kind:'tube',size:[.019,1,.019],position:[0,0,0],color:'#6e5d60'});scene.add(cable);
 const carriage=mesh({kind:'box',size:[.27,.09,2.42],position:[0,2.30,0],color:'#c6a67d'});scene.add(carriage);
 const aim=new T.Mesh(new T.RingGeometry(.27,.29,40),new T.MeshBasicMaterial({color:0x9a6f9e,transparent:true,opacity:.85,side:T.DoubleSide,depthWrite:false}));aim.rotation.x=-Math.PI/2;aim.position.y=packed?1.12:.044;scene.add(aim);
 function make(i){const group=new T.Group();if(i.assetId){const key=packed?i.catalogId:i.assetId,p=profiles[key],template=templates.get(key);if(!p||!template)throw Error('Unknown visual prize');const model=template.clone(true);model.position.sub(new T.Vector3(...p.center));const scale=new T.Group();scale.scale.setScalar(p.height/p.heightSource);scale.add(model);group.add(scale);group.userData.assetId=i.assetId;group.userData.sharedToy=true;}else for(const p of physicalArt(i))group.add(mesh(p));scene.add(group);meshes.set(i.id,group);return group;}
 // ResizeObserver's initial same-size notification must not clear the packed scene's first framebuffer.
 let width=0,height=0;
 function resize(){const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight);if(packed&&w===width&&h===height)return;width=w;height=h;const aspect=w/h,e=cameraExtent(aspect);renderer.setSize(w,h,false);camera.left=-e*aspect;camera.right=e*aspect;camera.top=e;camera.bottom=-e;camera.updateProjectionMatrix();}
 function remove(m){scene.remove(m);if(!m.userData.sharedToy)disposeOwned(m);}
 resize();
 return {resize,inspect(){return Object.fromEntries([...meshes].map(([id,m])=>[id,{x:m.position.x,y:m.position.y,z:m.position.z,...(m.userData.assetId?{assetId:m.userData.assetId}: {})}]));},resources(){return {templates:templates.size,roots:meshes.size,geometries:renderer.info.memory.geometries,textures:renderer.info.memory.textures};},setAngle(top){const p=top?TOP_CAMERA:CAMERA;camera.position.set(...p.position);camera.lookAt(...p.target);},aimVisible(){return aim.visible;},render(items,phase='idle',aimEnabled=false){const live=new Set(items.map(i=>i.id));for(const [id,m] of meshes)if(!live.has(id)){remove(m);meshes.delete(id);}
  for(const i of items){const m=meshes.get(i.id)||make(i),p=i.position,q=i.rotation;m.position.set(p.x,p.y,p.z);m.quaternion.set(q.x,q.y,q.z,q.w);
   if(i.id==='head'){const top=2.30,h=Math.max(.035,top-p.y-.08);cable.scale.y=h;cable.position.set(p.x,top-h/2,p.z);carriage.position.x=p.x;aim.position.x=p.x;aim.position.z=p.z;aim.visible=aimEnabled&&phase==='idle';}}
  renderer.render(scene,camera);
 },dispose(){for(const m of meshes.values())remove(m);[decor,cable,carriage,aim].forEach(remove);meshes.clear();for(const m of templates.values())disposeOwned(m);templates.clear();env.dispose();renderer.dispose();}};
}
