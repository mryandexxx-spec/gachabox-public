import {createSceneGeometry} from '../room-r3/core/room-adapter.mjs';
import {createMixedPlacement} from '../game-series/placement.mjs';
import {seriesRegistry} from '../game-series/registry.mjs';
const {second,third}=createMixedPlacement(seriesRegistry);
export const {GLADE,DECOR,GLADE_STYLES,decorGeometry,decorVerdict,locationOf,placementVerdict,worldPose,GEOMETRY,FURNITURE,STYLES,DEFAULT_STYLE,itemGeometry,canonicalYaw,furnitureGeometry,furnitureRect,worldToLocal,supportGeometry,worldSupport,footprint,furnitureVerdict,initialLayout}=createSceneGeometry(second,third);
