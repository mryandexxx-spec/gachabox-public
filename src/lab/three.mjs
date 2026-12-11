import * as T from 'three';
export function createView(canvas){
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false});
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));renderer.setClearColor(0xeaddd0);renderer.outputColorSpace=T.SRGBColorSpace;
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(43,1,.1,30);
 camera.position.set(3.1,3.8,6.6);camera.lookAt(0,1,0);
 scene.add(new T.HemisphereLight(0xfff8ef,0xa78a81,2.0));
 const light=new T.DirectionalLight(0xfff2dc,2.1);light.position.set(-3,6,4);scene.add(light);
 const meshes=new Map();
 function make(item){
  const geo=item.shape==='ball'?new T.SphereGeometry(item.size[0],24,16):new T.BoxGeometry(...item.size);
  const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color:item.color,roughness:.72,metalness:(item.id.startsWith('finger')||item.id.startsWith('toe')) ? .25 : 0}));
  scene.add(mesh);meshes.set(item.id,mesh);return mesh;
 }
 function ornament(id,size,p,color){const m=make({id,shape:'box',size,color});m.position.set(...p);}
 for(const x of [-1.54,1.54])for(const z of [-1.08,1.08])ornament('post'+x+','+z,[.08,2.55,.08],[x,1.275,z],'#d9a5ae');
 ornament('top',[3.16,.19,2.28],[0,2.59,0],'#d9a5ae');
 ornament('base',[3.22,.31,2.31],[0,-.215,0],'#b7accf');
 function resize(){const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
 function remove(m){scene.remove(m);m.geometry.dispose();m.material.dispose();}
 resize();
 return {resize,render(items){const live=new Set(items.map(i=>i.id));for(const [id,m] of meshes)if(!live.has(id)&&!id.startsWith('post')&&id!=='top'&&id!=='base'){remove(m);meshes.delete(id);}
  for(const i of items){const m=meshes.get(i.id)||make(i),p=i.position,q=i.rotation;m.position.set(p.x,p.y,p.z);m.quaternion.set(q.x,q.y,q.z,q.w);}
  renderer.render(scene,camera);
 },dispose(){for(const m of meshes.values())remove(m);renderer.dispose();}};
}
