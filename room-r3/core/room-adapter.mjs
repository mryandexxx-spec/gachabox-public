// Compatibility surface for the admitted R2 renderer/editor. R3 owns all writes.
import * as R2 from '../../room-r2/core/placement.mjs';
import {GLADE,roomProjection,gladeFootprint,readLayout} from './placement.mjs';
export {GLADE,DECOR,GLADE_STYLES,decorGeometry,decorVerdict,locationOf,placementVerdict,worldPose} from './placement.mjs';
export {GEOMETRY,FURNITURE,STYLES,DEFAULT_STYLE,itemGeometry,canonicalYaw,furnitureGeometry,furnitureRect,worldToLocal} from '../../room-r2/core/placement.mjs';
const support=Object.freeze({...GLADE,x:0,z:0,parentId:'glade'});
export const supportGeometry=id=>id===GLADE.id?support:R2.supportGeometry(id);
export const worldSupport=(l,id)=>id===GLADE.id?{...support,yaw:0}:R2.worldSupport(roomProjection(l),id);
export const footprint=(id,p)=>p.supportId===GLADE.id?gladeFootprint(id,p):R2.footprint(id,p);
export const furnitureVerdict=(l,o,p)=>R2.furnitureVerdict(roomProjection(l),o,p);
export const initialLayout=o=>readLayout(undefined,o);
