import '../../room-r2/test/harness.mjs';
import {openRoomStore as openR3Store} from '../core/store.mjs';
import {openRoomStore as openR2Store} from '../../room-r2/core/store.mjs';
async function snapshotR2(options={}){const s=await openR2Store(options);try{const state=await s.getState();return {state,json:await s.exportLayout()};}finally{s.close();}}
Object.assign(window.testRoom,{openR3Store,snapshotR2});
