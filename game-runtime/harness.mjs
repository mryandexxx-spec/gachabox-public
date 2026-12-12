import {openGameSession} from './session.mjs';
import {createClawController} from './claw.mjs';
import {ForestRig,initPhysics} from '../forest-claw/physics.mjs';
await initPhysics();
window.runtime={openGameSession,createClawController,ForestRig};
