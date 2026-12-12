import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {disposeToy} from '../blind-box/visual/toy-loader.mjs';
import {assetByCatalogId} from './core.mjs';
// Wrapper scale stays 1; source normalization is on its child. B2 extraction
// animation can set wrapper.scale without destroying the model's normalized size.
export async function loadForestToy(id){
 const record=assetByCatalogId(id),loaded=await new GLTFLoader().loadAsync(new URL('assets/toys/'+record.file,document.baseURI).href);
 const root=new T.Group(),normalized=new T.Group();root.name=id;root.add(normalized);normalized.add(loaded.scene);
 try{root.updateMatrixWorld(true);const box=new T.Box3().setFromObject(root,true),size=box.getSize(new T.Vector3()),center=box.getCenter(new T.Vector3());
  if(![...size.toArray(),...center.toArray()].every(Number.isFinite)||size.y<=.01)throw Error('INVALID_TOY_BOUNDS');
  loaded.scene.position.sub(new T.Vector3(center.x,box.min.y,center.z));normalized.scale.setScalar(1/size.y);root.updateMatrixWorld(true);return root;
 }catch(e){disposeToy(root);throw e;}
}
