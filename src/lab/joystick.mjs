// Continuous radial input. Rendering and game physics do not own pointer state.
export function stickVector(dx,dy,radius,dead=.13){
 if(!(radius>0)||!Number.isFinite(dx)||!Number.isFinite(dy))return {x:0,z:0,px:0,py:0};
 const m=Math.hypot(dx,dy);if(m===0)return {x:0,z:0,px:0,py:0};
 const nx=dx/m,nz=dy/m,travel=Math.min(m,radius),n=travel/radius;
 const speed=n<=dead?0:Math.pow((n-dead)/(1-dead),1.35);
 return {x:nx*speed,z:nz*speed,px:nx*travel,py:nz*travel};
}
export function bindJoystick(element,onGesture=()=>{}){
 let pointer=null,enabled=true,v=stickVector(0,0,1);
 function paint(){element.style.setProperty('--stick-x',v.px+'px');element.style.setProperty('--stick-y',v.py+'px');}
 function clear(){const old=pointer;pointer=null;v=stickVector(0,0,1);paint();if(old!==null&&element.hasPointerCapture(old))element.releasePointerCapture(old);}
 function update(e){const r=element.getBoundingClientRect();const radius=Math.max(1,r.width*.32);v=stickVector(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2,radius);paint();}
 element.addEventListener('pointerdown',e=>{if(!enabled||pointer!==null||e.button!==0)return;e.preventDefault();pointer=e.pointerId;element.setPointerCapture(pointer);onGesture();update(e);});
 element.addEventListener('pointermove',e=>{if(e.pointerId===pointer){e.preventDefault();update(e);}});
 for(const type of ['pointerup','pointercancel','lostpointercapture'])element.addEventListener(type,e=>{if(e.pointerId===pointer)clear();});
 return {clear,axes:()=>[v.x,v.z],setEnabled(next){enabled=next;element.setAttribute('aria-disabled',String(!next));if(!next)clear();}};
}
