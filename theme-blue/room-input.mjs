// Isolated BLUE-01 input correction, separate from color transforms.
// WebKit can deliver a compatibility click to a different element after
// pointerup closes a dialog. Bound buttons already own their physical gesture.
const once=(s,a,b)=>{if(s.split(a).length!==2)throw Error('ROOM_INPUT_ANCHOR '+a);return s.replace(a,b);};
export function roomInput(source){
 const marker='const presses=new WeakMap();';
 const guard=`
// A new physical pointerdown starts an independent gesture. Suppress only
// the compatibility click belonging to an already-consumed button gesture,
// including if the dialog has disappeared and an anchor is now underneath.
let consumedButtonGesture=false;
document.addEventListener('pointerdown',()=>{consumedButtonGesture=false;},true);
document.addEventListener('click',e=>{
 if(!consumedButtonGesture)return;
 const physical=e.detail>0||['touch','pen','mouse'].includes(e.pointerType)||e.sourceCapabilities?.firesTouchEvents;
 if(!physical)return; // keyboard/assistive activation remains available
 consumedButtonGesture=false;e.preventDefault();e.stopImmediatePropagation();
},true);
`;
 let s=once(source,marker,marker+guard);
 const action='e.clientY>=r.top&&e.clientY<=r.bottom)action();';
 return once(s,action,'e.clientY>=r.top&&e.clientY<=r.bottom){consumedButtonGesture=true;action();}');
}
