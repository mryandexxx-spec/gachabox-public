import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import manifest from '../assets/toys/manifest.json';
const models=new Map(manifest.assets.map(a=>[a.id,Object.freeze(a)]));
export const toyIds=Object.freeze([...models.keys()]);
export async function loadToy(id,{base=new URL('assets/toys/',document.baseURI).href,normalize=true}={}){
 const record=models.get(id);if(!record)throw Error('UNKNOWN_TOY_ASSET');
 const result=await new GLTFLoader().loadAsync(new URL(record.file,base).href);
 const root=new T.Group();root.name=id;root.add(result.scene);
 try{
  root.updateMatrixWorld(true);
  const bounds=new T.Box3().setFromObject(root,true),size=bounds.getSize(new T.Vector3()),center=bounds.getCenter(new T.Vector3());
  if(![...size.toArray(),...center.toArray()].every(Number.isFinite)||size.y<=.01)throw Error('INVALID_TOY_BOUNDS');
  if(normalize){
   result.scene.position.sub(new T.Vector3(center.x,bounds.min.y,center.z));
   root.scale.setScalar(1/size.y);
  }
  // Preserve vertex-colored matte fur and eye materials. Textured models omit
  // glTF metallic factor; the glTF default is metallic, wrong for plush toys.
  root.traverse(n=>{if(n.isMesh){for(const m of Array.isArray(n.material)?n.material:[n.material]){
   if(m?.isMeshStandardMaterial&&m.map){m.metalness=0;m.roughness=.78;}
  }}});
  root.updateMatrixWorld(true);return root;
 }catch(e){disposeToy(root);throw e;}
}
export function disposeToy(root){
 const geometries=new Set(),materials=new Set(),textures=new Set();
 root.traverse(n=>{if(n.isMesh){if(n.geometry)geometries.add(n.geometry);for(const m of Array.isArray(n.material)?n.material:[n.material])if(m){materials.add(m);for(const v of Object.values(m))if(v?.isTexture)textures.add(v);}}});
 for(const t of textures)t.dispose();for(const m of materials)m.dispose();for(const g of geometries)g.dispose();
 root.removeFromParent();
}
