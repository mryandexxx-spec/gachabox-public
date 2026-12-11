// Short original synthesized motor and reward sounds. Audio starts only on a user gesture.
export function createSound(){
 let ctx,motor,gain,enabled=true;
 function unlock(){
  if(!enabled)return;
  try{const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;
   if(!ctx){ctx=new Audio();motor=ctx.createOscillator();gain=ctx.createGain();motor.type='triangle';motor.frequency.value=94;gain.gain.value=0;motor.connect(gain);gain.connect(ctx.destination);motor.start();}
   if(ctx.state==='suspended')ctx.resume().catch(()=>{});
  }catch{}
 }
 function moving(on){if(!ctx||!gain)return;gain.gain.setTargetAtTime(enabled&&on ? .022 : 0,ctx.currentTime,.04);}
 function tone(freq,delay,duration,volume){if(!enabled||!ctx||ctx.state!=='running')return;const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+delay;o.type='sine';o.frequency.value=freq;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(volume,t+.018);g.gain.exponentialRampToValueAtTime(.0001,t+duration);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+duration+.01);}
 return {unlock,moving,click(){tone(350,0,.10,.045);},win(){[523,659,784].forEach((f,i)=>tone(f,i*.085,.28,.05));},setEnabled(v){enabled=v;if(!v)moving(false);else unlock();}};
}
