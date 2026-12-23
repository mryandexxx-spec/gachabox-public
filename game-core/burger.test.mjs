import test from 'node:test';
import assert from 'node:assert/strict';
import {ingredient, total, land, newBurger, nextBurger, resumeBurger} from './burger.mjs';

test('each recipe extends the filling, with exactly one crown at the end',()=>{
  let game = newBurger();
  assert.deepEqual([0,1,2].map(i=>ingredient(1,i)), ['patty','cheese','crown']);
  for (let level=1; level<=120; level++) {
    assert.equal(game.level,level);
    assert.equal(total(level),level+2);
    for(let i=0;i<total(level);i++) {
      assert.equal(ingredient(level,i)==='crown',i===total(level)-1);
      assert.equal(nextBurger(game),game);
      game=land(game,0);
    }
    assert.equal(land(game,0),game);
    assert.equal(game.points,100*total(level));
    assert.equal(game.score,100*level*(level+5)/2);
    game=nextBurger(game);
    assert.equal(game.count,0);
    assert.equal(game.points,0);
  }
  assert.equal(ingredient(1_000_000,1_000_001),'crown');
});

test('symmetry, centre, fixed tolerance, support and decreasing score',()=>{
  const base=newBurger();
  assert.equal(land(base,3).points,100);
  let prev=100;
  for(let x=4;x<=66;x++) {
    const score=land(base,x).points;
    assert.equal(land(base,-x).points,score);
    assert.ok(score<prev && score>0);
    prev=score;
  }
  const leaning=land(base,45);
  assert.equal(land(base,67),base);
  assert.equal(land(leaning,-40),leaning);
  assert.ok(land(leaning,0).score>leaning.score);
  const last=land(leaning,0);
  assert.equal(land(last,74),last);
  assert.equal(ingredient(last.level,last.count),'crown');
});

test('bounded progress survives long runs, restores the same next contact and rejects broken data',()=>{
  let game=newBurger(1500);
  for(let i=0;i<1501;i++) game=land(game, i%25);
  const save=JSON.stringify(game);
  assert.ok(save.length<256);
  assert.deepEqual(land(resumeBurger(save),0),land(game,0));
  for (const invalid of ['{',null,'{}',JSON.stringify({...game,level:0}),
    JSON.stringify({...game,offsets:[]}),JSON.stringify({...game,count:1503})])
    assert.deepEqual(resumeBurger(invalid),newBurger());
});
