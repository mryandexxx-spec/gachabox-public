import {Engine} from '@babylonjs/core/Engines/engine.js';
import {Scene} from '@babylonjs/core/scene.js';
import {Camera} from '@babylonjs/core/Cameras/camera.js';
import {FreeCamera} from '@babylonjs/core/Cameras/freeCamera.js';
import {Vector3,Quaternion} from '@babylonjs/core/Maths/math.vector.js';
import {Color3,Color4} from '@babylonjs/core/Maths/math.color.js';
import {MeshBuilder} from '@babylonjs/core/Meshes/meshBuilder.js';
import {TransformNode} from '@babylonjs/core/Meshes/transformNode.js';
import {HemisphericLight} from '@babylonjs/core/Lights/hemisphericLight.js';
import {DirectionalLight} from '@babylonjs/core/Lights/directionalLight.js';
import {StandardMaterial} from '@babylonjs/core/Materials/standardMaterial.js';
import {cabinet,physicalArt,BACKGROUND,CAMERA,TOP_CAMERA,cameraExtent} from './art.mjs';
export function createView(canvas){
 const engine=new Engine(canvas,true,{preserveDrawingBuffer:false,stencil:false,adaptToDeviceRatio:false});
 engine.setHardwareScalingLevel(1/Math.min(window.devicePixelRatio||1,1.5));
 const scene=new Scene(engine);scene.useRightHandedSystem=true;const bg=Color3.FromHexString(BACKGROUND);scene.clearColor=new Color4(bg.r,bg.g,bg.b,1);
 const camera=new FreeCamera('view',new Vector3(...CAMERA.position),scene);camera.setTarget(new Vector3(...CAMERA.target));camera.mode=Camera.ORTHOGRAPHIC_CAMERA;camera.minZ=.1;camera.maxZ=30;
 const hemi=new HemisphericLight('soft',new Vector3(0,1,0),scene);hemi.intensity=.60;hemi.groundColor=Color3.FromHexString('#a88e82');
 const light=new DirectionalLight('warm',new Vector3(3,-6,-4),scene);light.diffuse=Color3.FromHexString('#fff2dc');light.intensity=.55;
 const fill=new DirectionalLight('fill',new Vector3(-3,-3,4),scene);fill.diffuse=Color3.FromHexString('#ffe6f4');fill.intensity=.17;
 const meshes=new Map();let seq=0;
 function mesh(p){
  const name='art-'+seq++;let m;
  if(p.kind==='oval')m=MeshBuilder.CreateSphere(name,{diameterX:p.size[0]*2,diameterY:p.size[1]*2,diameterZ:p.size[2]*2,segments:18},scene);
  else if(p.kind==='tube'){m=MeshBuilder.CreateCylinder(name,{height:1,diameter:2,tessellation:24},scene);m.scaling.set(...p.size);}
  else m=MeshBuilder.CreateBox(name,{width:p.size[0],height:p.size[1],depth:p.size[2]},scene);
  const mat=new StandardMaterial(name+'-mat',scene);mat.diffuseColor=Color3.FromHexString(p.color);mat.specularColor=new Color3(.13,.11,.11);mat.specularPower=p.metal?28:12;
  if(p.alpha!==undefined){mat.alpha=p.alpha;mat.backFaceCulling=false;}
  if(p.glow)mat.emissiveColor=mat.diffuseColor.scale(p.glow);
  m.material=mat;m.position.set(...p.position);if(p.rotation)m.rotation.set(...p.rotation);return m;
 }
 const decor=new TransformNode('cabinet',scene);for(const p of cabinet)mesh(p).parent=decor;
 const cable=mesh({kind:'tube',size:[.019,1,.019],position:[0,0,0],color:'#6e5d60'});
 const carriage=mesh({kind:'box',size:[.27,.09,2.42],position:[0,2.30,0],color:'#c6a67d'});
 const aim=MeshBuilder.CreateTorus('aim',{diameter:.56,thickness:.018,tessellation:40},scene);const am=new StandardMaterial('aim-mat',scene);am.diffuseColor=Color3.FromHexString('#9a6f9e');am.emissiveColor=am.diffuseColor.scale(.5);am.alpha=.85;aim.material=am;aim.position.y=.044;
 function make(i){const root=new TransformNode(i.id,scene);root.rotationQuaternion=new Quaternion();for(const p of physicalArt(i))mesh(p).parent=root;meshes.set(i.id,root);return root;}
 function remove(m){for(const child of m.getChildMeshes())child.dispose(false,true);m.dispose();}
 function resize(){engine.resize();const aspect=Math.max(1,canvas.clientWidth)/Math.max(1,canvas.clientHeight),e=cameraExtent(aspect);camera.orthoLeft=-e*aspect;camera.orthoRight=e*aspect;camera.orthoTop=e;camera.orthoBottom=-e;}
 resize();
 return {resize,inspect(){return Object.fromEntries([...meshes].map(([id,m])=>[id,{x:m.position.x,y:m.position.y,z:m.position.z}]));},setAngle(top){const p=top?TOP_CAMERA:CAMERA;camera.position.set(...p.position);camera.setTarget(new Vector3(...p.target));},aimVisible(){return aim.isEnabled();},render(items,phase='idle',aimEnabled=false){const live=new Set(items.map(i=>i.id));for(const [id,m] of meshes)if(!live.has(id)){remove(m);meshes.delete(id);}
  for(const i of items){const m=meshes.get(i.id)||make(i),p=i.position,q=i.rotation;m.position.set(p.x,p.y,p.z);m.rotationQuaternion.set(q.x,q.y,q.z,q.w);
   if(i.id==='head'){const top=2.30,h=Math.max(.035,top-p.y-.08);cable.scaling.y=h;cable.position.set(p.x,top-h/2,p.z);carriage.position.x=p.x;aim.position.x=p.x;aim.position.z=p.z;aim.setEnabled(aimEnabled&&phase==='idle');}}
  scene.render();
 },dispose(){scene.dispose();engine.dispose();}};
}
