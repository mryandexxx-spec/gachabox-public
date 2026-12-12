// Shared render geometry contract. Legacy adapter remains unchanged in scope.
import * as R2Default from '../../room-r2/core/placement.mjs';
import * as R3Default from './placement.mjs';
export function createSceneGeometry(R2=R2Default,R3=R3Default){
 const {GLADE,DECOR,GLADE_STYLES,decorGeometry,decorVerdict,locationOf,placementVerdict,worldPose,roomProjection,gladeFootprint,readLayout}=R3;
 const {GEOMETRY,FURNITURE,STYLES,DEFAULT_STYLE,itemGeometry,canonicalYaw,furnitureGeometry,furnitureRect,worldToLocal}=R2;
 const support=Object.freeze({...GLADE,x:0,z:0,parentId:'glade'});
 const supportGeometry=id=>id===GLADE.id?support:R2.supportGeometry(id);
 const worldSupport=(l,id)=>id===GLADE.id?{...support,yaw:0}:R2.worldSupport(roomProjection(l),id);
 const footprint=(id,p)=>p.supportId===GLADE.id?gladeFootprint(id,p):R2.footprint(id,p);
 const furnitureVerdict=(l,o,p)=>R2.furnitureVerdict(roomProjection(l),o,p);
 const initialLayout=o=>readLayout(undefined,o);
 return Object.freeze({GLADE,DECOR,GLADE_STYLES,decorGeometry,decorVerdict,locationOf,placementVerdict,worldPose,GEOMETRY,FURNITURE,STYLES,DEFAULT_STYLE,itemGeometry,canonicalYaw,furnitureGeometry,furnitureRect,worldToLocal,supportGeometry,worldSupport,footprint,furnitureVerdict,initialLayout});
}
export const {GLADE,DECOR,GLADE_STYLES,decorGeometry,decorVerdict,locationOf,placementVerdict,worldPose,GEOMETRY,FURNITURE,STYLES,DEFAULT_STYLE,itemGeometry,canonicalYaw,furnitureGeometry,furnitureRect,worldToLocal,supportGeometry,worldSupport,footprint,furnitureVerdict,initialLayout}=createSceneGeometry();
