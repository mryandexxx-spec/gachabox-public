import {Engine} from '@babylonjs/core/Engines/engine.js';
import {Scene} from '@babylonjs/core/scene.js';
import {FreeCamera} from '@babylonjs/core/Cameras/freeCamera.js';
import {Vector3,Quaternion} from '@babylonjs/core/Maths/math.vector.js';
import {Color3,Color4} from '@babylonjs/core/Maths/math.color.js';
import {MeshBuilder} from '@babylonjs/core/Meshes/meshBuilder.js';
import {HemisphericLight} from '@babylonjs/core/Lights/hemisphericLight.js';
import {DirectionalLight} from '@babylonjs/core/Lights/directionalLight.js';
import {StandardMaterial} from '@babylonjs/core/Materials/standardMaterial.js';
export function createView(canvas){
 const engine=new Engine(canvas,true,{preserveDrawingBuffer:false,stencil:false,adaptToDeviceRatio:false});
 engine.setHardwareScalingLevel(1/Math.min(window.devicePixelRatio||1,1.5));
 const scene=new Scene(engine);scene.useRightHandedSystem=true;scene.clearColor=new Color4(.918,.867,.816,1);
 const camera=new FreeCamera('view',new Vector3(3.1,3.8,6.6),scene);camera.setTarget(new Vector3(0,1,0));camera.fov=43*Math.PI/180;camera.minZ=.1;camera.maxZ=30;
 const hemi=new HemisphericLight('soft',new Vector3(0,1,0),scene);hemi.intensity=.9;hemi.groundColor=Color3.FromHexString('#a78a81');
 const light=new DirectionalLight('warm',new Vector3(3,-6,-4),scene);light.diffuse=Color3.FromHexString('#fff2dc');light.intensity=.9;
 const meshes=new Map();
 function make(item){
  const m=item.shape==='ball'?MeshBuilder.CreateSphere(item.id,{diameter:item.size[0]*2,segments:24},scene):MeshBuilder.CreateBox(item.id,{width:item.size[0],height:item.size[1],depth:item.size[2]},scene);
  const mat=new StandardMaterial(item.id+'-mat',scene);mat.diffuseColor=Color3.FromHexString(item.color);mat.specularColor=new Color3(.12,.10,.10);m.material=mat;meshes.set(item.id,m);return m;
 }
 function ornament(id,size,p,color){const m=make({id,shape:'box',size,color});m.position.set(...p);}
 for(const x of [-1.54,1.54])for(const z of [-1.08,1.08])ornament('post'+x+','+z,[.08,2.55,.08],[x,1.275,z],'#d9a5ae');
 ornament('top',[3.16,.19,2.28],[0,2.59,0],'#d9a5ae');ornament('base',[3.22,.31,2.31],[0,-.215,0],'#b7accf');
 function resize(){engine.resize();}
 resize();
 return {resize,render(items){const live=new Set(items.map(i=>i.id));for(const [id,m] of meshes)if(!live.has(id)&&!id.startsWith('post')&&id!=='top'&&id!=='base'){m.dispose(false,true);meshes.delete(id);}
  for(const i of items){const m=meshes.get(i.id)||make(i),p=i.position,q=i.rotation;m.position.set(p.x,p.y,p.z);m.rotationQuaternion??=new Quaternion();m.rotationQuaternion.set(q.x,q.y,q.z,q.w);}
  scene.render();
 },dispose(){scene.dispose();engine.dispose();}};
}
