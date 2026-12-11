import * as T from 'three';
import {cabinet,physicalArt,BACKGROUND,CAMERA,TOP_CAMERA,cameraExtent} from './art.mjs';
export function createView(canvas){
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false});
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));renderer.setClearColor(BACKGROUND);renderer.outputColorSpace=T.SRGBColorSpace;
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-2,2,2,-2,.1,30);
 camera.position.set(...CAMERA.position);camera.lookAt(...CAMERA.target);
 scene.add(new T.HemisphereLight(0xfff8ef,0xa88e82,2.05));
 const light=new T.DirectionalLight(0xfff2dc,2.25);light.position.set(-3,6,4);scene.add(light);
 const fill=new T.DirectionalLight(0xffe6f4,.65);fill.position.set(3,3,-4);scene.add(fill);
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
 const aim=new T.Mesh(new T.RingGeometry(.27,.29,40),new T.MeshBasicMaterial({color:0x9a6f9e,transparent:true,opacity:.85,side:T.DoubleSide,depthWrite:false}));aim.rotation.x=-Math.PI/2;aim.position.y=.044;scene.add(aim);
 function make(i){const group=new T.Group();for(const p of physicalArt(i))group.add(mesh(p));scene.add(group);meshes.set(i.id,group);return group;}
 function resize(){const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight),aspect=w/h,e=cameraExtent(aspect);renderer.setSize(w,h,false);camera.left=-e*aspect;camera.right=e*aspect;camera.top=e;camera.bottom=-e;camera.updateProjectionMatrix();}
 function remove(m){scene.remove(m);m.traverse(n=>{if(n.isMesh){n.geometry.dispose();n.material.dispose();}});}
 resize();
 return {resize,inspect(){return Object.fromEntries([...meshes].map(([id,m])=>[id,{x:m.position.x,y:m.position.y,z:m.position.z}]));},setAngle(top){const p=top?TOP_CAMERA:CAMERA;camera.position.set(...p.position);camera.lookAt(...p.target);},aimVisible(){return aim.visible;},render(items,phase='idle',aimEnabled=false){const live=new Set(items.map(i=>i.id));for(const [id,m] of meshes)if(!live.has(id)){remove(m);meshes.delete(id);}
  for(const i of items){const m=meshes.get(i.id)||make(i),p=i.position,q=i.rotation;m.position.set(p.x,p.y,p.z);m.quaternion.set(q.x,q.y,q.z,q.w);
   if(i.id==='head'){const top=2.30,h=Math.max(.035,top-p.y-.08);cable.scale.y=h;cable.position.set(p.x,top-h/2,p.z);carriage.position.x=p.x;aim.position.x=p.x;aim.position.z=p.z;aim.visible=aimEnabled&&phase==='idle';}}
  renderer.render(scene,camera);
 },dispose(){for(const m of meshes.values())remove(m);[decor,cable,carriage,aim].forEach(remove);renderer.dispose();}};
}
