import {openBlindBoxStore} from '../core/store.mjs';
import {createBoxScene} from './scene.mjs';
import {startBoxLab} from './app-core.mjs';
startBoxLab({openStore:openBlindBoxStore,createScene:createBoxScene});
