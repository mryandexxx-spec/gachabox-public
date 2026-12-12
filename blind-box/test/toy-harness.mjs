import * as T from 'three';
import {loadToy,disposeToy,toyIds} from '../visual/toy-loader.mjs';
const canvas=document.querySelector('canvas'),renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,preserveDrawingBuffer:true});
renderer.setSize(360,420,false);renderer.setClearColor(0xf4e8df);renderer.outputColorSpace=T.SRGBColorSpace;
const scene=new T.Scene(),camera=new T.OrthographicCamera(-1.05,1.05,1.225,-1.225,.1,30);
scene.add(new T.HemisphereLight(0xfff8ef,0xa88e82,2.05));
const key=new T.DirectionalLight(0xfff2dc,2.25);key.position.set(-3,6,4);scene.add(key);
const fill=new T.DirectionalLight(0xffe6f4,.65);fill.position.set(3,3,-4);scene.add(fill);
let current=null;
window.toyAudit={ids:toyIds,async show(id,angle=0){
 if(current){disposeToy(current);current=null;}
 current=await loadToy(id,{base:new URL('/assets/toys/',location.href).href});scene.add(current);
 camera.position.set(Math.sin(angle)*3.2,1.35,Math.cos(angle)*3.2);camera.lookAt(0,.52,0);
 renderer.render(scene,camera);
 const size=new T.Box3().setFromObject(current,true).getSize(new T.Vector3());
 let meshes=0,triangles=0,materials=new Set();
 current.traverse(n=>{if(n.isMesh){meshes++;const g=n.geometry;triangles+=(g.index?g.index.count:g.attributes.position.count)/3;for(const m of Array.isArray(n.material)?n.material:[n.material])materials.add(m);}});
 return {id,size:size.toArray(),meshes,triangles,materials:materials.size,drawnTriangles:renderer.info.render.triangles};
},clear(){if(current){disposeToy(current);current=null;}renderer.render(scene,camera);return {triangles:renderer.info.render.triangles,geometries:renderer.info.memory.geometries,textures:renderer.info.memory.textures};}};
