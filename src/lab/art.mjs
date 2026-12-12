// Shared original procedural art, same geometry in both renderer adapters.
const part=(kind,size,position,color,options={})=>({kind,size,position,color,...options});
const box=(size,position,color,options)=>part('box',size,position,color,options);
const oval=(size,position,color,options)=>part('oval',size,position,color,options);
const tube=(size,position,color,options)=>part('tube',size,position,color,options);
const rose='#d9a5ae', cream='#f8e9da', gold='#c2a073', lilac='#b7accf', plum='#705963';
export const BACKGROUND='#e9d8c8';
export const CAMERA={position:[2.15,3.55,7.5],target:[0,1.02,0]};
export const TOP_CAMERA={position:[.8,6.8,5.6],target:[0,1.02,0]};
const originalCabinet=[
 box([3.44,.14,2.46],[0,-.55,0],gold),
 box([3.38,.52,2.41],[0,-.28,0],rose),
 box([3.44,.08,2.47],[0,-.035,0],cream),
 // Clear roof with a substantial boutique-style perimeter frame.
 ...[-1.16,1.16].flatMap(z=>[
  box([3.48,.09,.19],[0,2.44,z],gold),
  box([3.48,.31,.19],[0,2.62,z],rose),
  box([3.51,.065,.22],[0,2.81,z],cream)
 ]),
 ...[-1.64,1.64].flatMap(x=>[
  box([.19,.09,2.2],[x,2.44,0],gold),
  box([.19,.31,2.2],[x,2.62,0],rose),
  box([.22,.065,2.23],[x,2.81,0],cream)
 ]),
 box([3.04,.025,2.08],[0,2.78,0],'#fff4e6',{alpha:.04}),
 box([2.92,.22,.045],[0,2.62,1.26],cream),
 box([2.72,.035,.055],[0,2.53,1.28],gold),
 box([.55,.29,.035],[0,-.27,1.225],lilac),
 box([.38,.17,.045],[0,-.28,1.25],plum),
 box([.57,.028,.05],[0,-.43,1.25],gold),
 box([2.94,.035,.12],[0,2.38,1.04],'#fff4cf',{glow:.55}),
 box([2.94,.035,.12],[0,2.38,-1.04],'#fff4cf',{glow:.55}),
 box([3.02,2.30,.04],[0,1.21,-1.14],'#e7d4da'),
 box([2.92,.045,2.04],[0,.015,0],'#e9d9cc'),
 box([.72,.05,1.97],[-1.08,.04,0],'#b7accf'),
 oval([.43,.055,.70],[-1.08,.07,0],'#907fa8'),
 box([.63,.023,.04],[-1.08,.075,.82],cream),
 // Glass is decorative and intentionally faint; it cannot conceal the aim marker.
 box([.028,2.10,2.05],[1.55,1.28,0],'#fbf2ea',{alpha:.075}),
 box([.025,2.10,2.05],[-1.55,1.28,0],'#fbf2ea',{alpha:.055}),
 box([3.06,2.10,.023],[0,1.28,1.105],'#fff9f3',{alpha:.055}),
 box([.035,1.72,.025],[-1.34,1.38,1.12],'#fff9f0',{alpha:.40,rotation:[0,0,-.10]}),
 box([.016,1.37,.025],[-1.21,1.42,1.12],'#fff9f0',{alpha:.28,rotation:[0,0,-.10]}),
 box([.025,1.62,.025],[1.39,1.37,1.12],'#fff9f0',{alpha:.23,rotation:[0,0,-.09]}),
 // rails, rear trim and feet
 box([3.05,.08,.105],[0,2.28,-.92],gold),box([3.05,.08,.105],[0,2.28,.92],gold),
 ...[-1.56,1.56].flatMap(x=>[-1.12,1.12].flatMap(z=>[
 box([.13,2.48,.13],[x,1.21,z],rose),
 box([.17,.10,.17],[x,.08,z],gold),
 box([.17,.10,.17],[x,2.40,z],gold),
 oval([.17,.11,.17],[x,-.59,z],plum)
 ])),
 ...[-.99,-.75,.75,.99].map(x=>oval([.035,.035,.018],[x,2.62,1.29],gold)),
 oval([.082,.08,.025],[-.13,2.64,1.29],rose,{rotation:[0,0,.4]}),
 oval([.082,.08,.025],[.13,2.64,1.29],rose,{rotation:[0,0,-.4]}),
 box([.16,.16,.025],[0,2.57,1.29],rose,{rotation:[0,0,Math.PI/4]}),
 oval([2.20,.025,1.34],[0,-.70,0],'#b4a094')
];
// Expand the actual enclosure, not the toys or claw. Both rendering adapters share this.
const CABINET_X=1.16,CABINET_Z=1.21;
export const cabinet=originalCabinet.map(p=>({...p,size:[p.size[0]*CABINET_X,p.size[1],p.size[2]*CABINET_Z],position:[p.position[0]*CABINET_X,p.position[1],p.position[2]*CABINET_Z]}));
export function physicalArt(i){
 const [a,b,c]=i.size;
 if(i.filler&&i.shape==='ball'){
  const r=a;return [oval([r,r,r],[0,0,0],i.color),oval([r*1.003,r*.12,r*1.003],[0,0,0],'#f7f4ee'),oval([r*.32,r*.055,r*.32],[0,r*.96,0],'#d8c3a5')];
 }
 if(i.id==='divider'&&b>.3)return [box(i.size,[0,0,0],'#dceaf4',{alpha:.28}),box([a,.045,c],[0,b/2-.0225,0],'#d8c3a5'),box([a,.055,c],[0,-b/2+.0275,0],'#789bb8')];
 if(i.prize&&i.shape==='ball'){
  const r=a, base=i.color, face='#fff0e0', ink='#584952';
  // A capsule-shaped face, tiny sculpted ears and details inside the approximate sphere hull.
  return [
   oval([r*.97,r*.95,r*.95],[0,0,0],base),
   oval([r*.34,r*.34,r*.25],[-r*.57,r*.62,0],base),
   oval([r*.34,r*.34,r*.25],[r*.57,r*.62,0],base),
   oval([r*.19,r*.19,r*.13],[-r*.57,r*.63,r*.18],face),
   oval([r*.19,r*.19,r*.13],[r*.57,r*.63,r*.18],face),
   oval([r*.61,r*.51,r*.23],[0,-r*.11,r*.69],face),
   oval([r*.085,r*.12,r*.047],[-r*.31,r*.12,r*.86],ink),
   oval([r*.085,r*.12,r*.047],[r*.31,r*.12,r*.86],ink),
   oval([r*.11,r*.075,r*.04],[0,-r*.085,r*.92],ink),
   oval([r*.12,r*.065,r*.03],[-r*.43,-r*.14,r*.80],'#e9a1a1'),
   oval([r*.12,r*.065,r*.03],[r*.43,-r*.14,r*.80],'#e9a1a1'),
   oval([r*.27,r*.12,r*.08],[-r*.13,-r*.55,r*.74],cream,{rotation:[0,0,.30]}),
   oval([r*.27,r*.12,r*.08],[r*.13,-r*.55,r*.74],cream,{rotation:[0,0,-.30]}),
   oval([r*.10,r*.10,r*.09],[0,-r*.55,r*.80],gold)
  ];
 }
 if(i.prize&&i.shape==='box'){
  const ribbon=i.id==='lavender'?'#f4dfbb':'#c6a5bd';
  return [
   box([a*.97,b*.95,c*.97],[0,0,0],i.color),
   box([a*.24,b*.98,c*.99],[0,0,0],ribbon),
   box([a*.99,b*.98,c*.24],[0,0,0],ribbon),
   oval([a*.24,b*.09,c*.12],[-a*.15,b*.44,0],ribbon,{rotation:[0,0,.35]}),
   oval([a*.24,b*.09,c*.12],[a*.15,b*.44,0],ribbon,{rotation:[0,0,-.35]}),
   oval([a*.12,b*.10,c*.12],[0,b*.44,0],gold),
   box([a*.54,b*.36,.006],[0,-b*.15,c*.49],cream),
   oval([a*.075,b*.09,.008],[-a*.12,-b*.15,c*.5],plum),
   oval([a*.075,b*.09,.008],[a*.12,-b*.15,c*.5],plum)
  ];
 }
 if(i.id==='head')return [tube([a*.55,b,a*.55],[0,0,0],gold,{metal:.2}),tube([a*.43,b*.45,a*.43],[0,b*.62,0],cream,{metal:.15}),tube([a*.48,b*.18,a*.48],[0,-b*.48,0],plum)];
 if(i.id.startsWith('finger')||i.id.startsWith('toe'))return [
  box([a,b,c],[0,0,0],gold,{metal:.22}),oval([a*.39,Math.min(b,c)*.34,c*.31],[0,b*.35,0],cream)
 ];
 if(i.id==='front'||i.id==='left'||i.id==='right')return [box(i.size,[0,0,0],'#fff5ed',{alpha:.14}),box([a,.065,c],[0,-b/2+.0325,0],rose),box([a,.018,c],[0,b/2-.009,0],gold)];
 if(i.id==='floor'||i.id==='receiver-mat')return []; // matching decorative surfaces above.
 return [box(i.size,[0,0,0],i.id==='divider'?gold:i.color)];
}
export function cameraExtent(aspect){return Math.max(2.18,2.43/Math.max(.35,aspect));}
