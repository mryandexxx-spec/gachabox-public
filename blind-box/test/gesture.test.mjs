import test from 'node:test';import assert from 'node:assert/strict';import {dragProgress,completed} from '../visual/gesture.mjs';
test('carton and extraction require positive upward displacement',()=>{
 for(const phase of ['sealed','bag-open']){assert.equal(dragProgress(phase,0,70,300,400),0);assert.equal(dragProgress(phase,100,0,300,400),0);assert.equal(dragProgress(phase,0,-80,300,400),1);assert.equal(completed(phase,.95),null);}
 assert.equal(completed('sealed',1),'carton');assert.equal(completed('bag-open',1),'reveal');
});
test('bag tears in either horizontal direction, never from vertical movement',()=>{assert.equal(dragProgress('carton-open',0,-100,300,400),0);assert.equal(dragProgress('carton-open',-80,0,300,400),1);assert.equal(completed('carton-open',1),'bag');assert.equal(completed('revealed',1),null);assert.equal(dragProgress('sealed',NaN,0,300,400),0);});
