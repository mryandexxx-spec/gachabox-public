import {startBoxLab} from '../blind-box/visual/app-core.mjs';
import {createBoxScene} from '../blind-box/visual/scene.mjs';
import {makePackage} from '../toy-series/packaging-v2.mjs';
import {openForestBoxStore} from './core.mjs';
import {loadForestToy} from './loader.mjs';
function createForestScene(canvas,status){
 const closed=makePackage(),mesh=closed.children[0],art=mesh.material.map(m=>m.map);
 // Transfer the exact six accepted v2 artwork maps; scene owns them once.
 mesh.geometry.dispose();mesh.material.forEach(m=>m.dispose());
 try{return createBoxScene(canvas,status,{loadModel:loadForestToy,cartonArt:art,forestLight:true});}
 catch(e){for(const t of new Set(art))t.dispose();throw e;}
}
startBoxLab({openStore:openForestBoxStore,createScene:createForestScene,seriesLabel:'ЛЕСНЫЕ СЕКРЕТЫ',buildPrefix:'T3'});
