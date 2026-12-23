import assert from 'node:assert/strict';

// Only observe the SVG and drive the same controls as the player.
export async function playBurger(page) {
  const panel = page.locator('#burger');
  const tap = selector => panel.locator(selector).tap();
  const open = async () => {
    await page.locator('#activity-start-burger').tap();
    await panel.waitFor({state:'visible'});
  };
  const labels = () => panel.locator('.b-stats b').allTextContents();
  const wallet = () => page.locator('#game-coins,#game-tokens,#game-count').allTextContents();
  await page.waitForFunction(()=>!document.getElementById('activity-start-burger')?.disabled && document.getElementById('game-coins').textContent!=='—');
  const before = await wallet();
  const drop = async (count, control='.b-action') => {
    await page.waitForFunction(() => {
      const t=document.querySelector('.b-moving').transform.baseVal;
      return Math.abs(t.getItem(0).matrix.e-200)<12;
    });
    if(control==='keyboard') await page.keyboard.press('Space');
    else await tap(control);
    await page.waitForFunction(n => document.querySelectorAll('.b-stack use').length === n+1,count);
  };
  await open();
  assert.deepEqual(await labels(),['1','0','0']);
  await page.waitForFunction(()=>document.querySelector('.b-moving').transform.baseVal.getItem(0).matrix.e>314);
  await tap('.b-board');
  await panel.getByText('Мимо! Ещё раз').waitFor();
  assert.deepEqual(await labels(),['1','0','0']);
  await drop(1);
  const partial = await labels();
  assert.ok(+partial[1]>0 && +partial[1]<=100);
  await tap('.b-back');
  await page.reload();
  await open();
  assert.deepEqual(await labels(),partial);
  assert.equal(await panel.locator('.b-moving use').getAttribute('href'),'#bun-cheese');
  await drop(2,'.b-board');
  assert.equal(await panel.locator('.b-moving use').getAttribute('href'),'#bun-crown');
  await drop(3,'keyboard');
  await panel.getByText('Бургер готов!').waitFor();
  const finished=await labels();
  assert.ok(+finished[1]>+partial[1]);
  assert.equal(finished[1],finished[2]);
  assert.equal(await panel.locator('.b-stack use').last().getAttribute('href'),'#bun-crown');
  await tap('.b-action');
  assert.deepEqual(await labels(),['2',finished[1],finished[2]]);
  assert.match(await panel.locator('.b-label').innerText(),/1\s*\/\s*4/);
  assert.ok(await panel.evaluate(d=>d.scrollWidth<=d.clientWidth && d.scrollHeight<=d.clientHeight+1));
  page.once('dialog',d=>d.accept());
  await tap('.b-reset');
  assert.deepEqual(await labels(),['1','0',finished[2]]);
  await tap('.b-back');
  assert.deepEqual(await wallet(),before);
}
