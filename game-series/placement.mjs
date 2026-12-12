import {GEOMETRY,createPlacement} from '../room/core/placement.mjs';
import {createPlacementV2} from '../room-r2/core/placement.mjs';
import {createPlacementV3} from '../room-r3/core/placement.mjs';
export function createMixedPlacement(registry){
 const first=createPlacement({...GEOMETRY,items:[...GEOMETRY.items,...registry.extraGeometry()]},{mixed:true});
 const second=createPlacementV2(first),third=createPlacementV3(second);
 return Object.freeze({first,second,third});
}
