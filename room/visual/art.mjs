import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {GEOMETRY} from '../core/placement.mjs';
// Original furniture and gallery art. Dimensions and shelf tops come from the
// same geometry contract used by placement validation. No external assets.
export function makeGallery(){
 const root=new T.Group(),shelfMeshes=new Map(),decor=new T.Group(),cabinet=new T.Group();root.add(decor,cabinet);
 const material=(color,roughness=.7,metalness=0,extra={})=>new T.MeshStandardMaterial({color,roughness,metalness,...extra});
 const cream=material('#e9ddd0',.83),ivory=material('#f3e7d8',.8),stone=material('#d9c9b9',.78),plum=material('#766074',.64),deep=material('#564052',.68),gold=material('#c19b69',.38,.55),line=material('#c9b3a5',.8),pink=material('#c5a1b0',.87),wood=material('#bfa184',.71),lamp=material('#fff3d4',.66,0,{emissive:'#ffe4b2',emissiveIntensity:.65}),dark=material('#80675a',.81),green=material('#7c9983',.8);
 const mesh=(g,m,x,y,z,parent=decor)=>{const a=new T.Mesh(g,m);a.position.set(x,y,z);parent.add(a);return a;};
 const box=(w,h,d,x,y,z,m,parent=decor,rounded=0)=>mesh(rounded?new RoundedBoxGeometry(w,h,d,2,Math.min(rounded,w/2,h/2,d/2)):new T.BoxGeometry(w,h,d),m,x,y,z,parent);
 const cyl=(r1,r2,h,x,y,z,m,parent=decor,n=32)=>mesh(new T.CylinderGeometry(r1,r2,h,n),m,x,y,z,parent);
 const sphere=(rx,ry,rz,x,y,z,m,parent=decor)=>{const g=new T.SphereGeometry(1,20,12);g.scale(rx,ry,rz);return mesh(g,m,x,y,z,parent);};
 const {width:w,depth:d,height:h}=GEOMETRY.room;
 // A two-wall cutaway room, shallow platform with champagne edge.
 box(w+.08,.13,d+.08,0,-.085,0,deep,decor,.045);box(w+.04,.025,d+.04,0,-.019,0,gold,decor,.01);
 box(w,.038,d,0,-.019,0,stone);
 // Subtle warm stone floor panels, staggered brass border.
 for(let i=0;i<6;i++)for(let j=0;j<5;j++)box(w/6-.012,.009,d/5-.012,-w/2+(i+.5)*w/6,.004,-d/2+(j+.5)*d/5,i%2===0?ivory:cream);
 box(w,.018,.018,0,.013,1.33,gold);box(.018,.018,d-.25,1.64,.013,0,gold);
 box(w,h,.09,0,h/2,-d/2-.045,cream);box(.09,h,d,-w/2-.045,h/2,0,ivory);
 // Plaster panelling, plum dado and delicate champagne profiles.
 box(w,.78,.024,0,.39,-1.49,plum);box(.024,.78,d,-1.79,.39,0,plum);
 for(const y of [.055,.76,2.53]){box(w,.038,.045,0,y,-1.455,y===.76?gold:line);box(.045,.038,d,-1.755,y,0,y===.76?gold:line);}
 for(const x of [-1.52,-.96,.96,1.52])box(.018,1.53,.022,x,1.64,-1.438,line);
 for(const z of [-1.23,-.27,.68])box(.022,1.52,.022,-1.748,1.64,z,line);
 // Tall open collector display. Side interiors ±.72; exact shelf boards.
 const C=GEOMETRY.cabinet;cabinet.position.set(C.centerX,0,C.centerZ);
 box(1.60,.14,.64,0,.07,0,deep,cabinet,.022);
 box(1.60,.10,.64,0,.19,0,plum,cabinet,.015);
 box(.08,1.76,.64,-.76,1.10,0,ivory,cabinet,.012);
 box(.08,1.76,.64,.76,1.10,0,ivory,cabinet,.012);
 box(1.44,1.76,.04,0,1.10,-.30,plum,cabinet);
 box(1.60,.05,.64,0,1.995,0,ivory,cabinet,.012);
 box(1.63,.022,.66,0,2.016,0,gold,cabinet,.007);
 for(const s of GEOMETRY.supports){
  const top=box(s.width,.05,s.depth,0,s.y-.025,0,ivory,cabinet);
  top.userData.supportId=s.id;shelfMeshes.set(s.id,top);
  box(s.width,.022,.025,0,s.y-.014,s.depth/2+.0125,gold,cabinet,.005);
  box(s.width-.09,.014,.025,0,s.y+s.height+.022,-.275,lamp,cabinet,.004);
  // A rear panel strip behind the reserved region, not a blocking lip.
  box(s.width-.03,.016,.018,0,s.y+.035,-.278,gold,cabinet,.004);
 }
 for(const x of [-.795,.795]){box(.018,1.77,.018,x,1.12,.315,gold,cabinet,.004);box(.018,1.77,.018,x,1.12,-.315,gold,cabinet,.004);}
 // Closed plinth doors are decorative in R1; no interaction or storage logic.
 for(const x of [-.36,.36]){box(.69,.13,.025,x,.155,.325,plum,cabinet,.008);box(.10,.017,.024,x,.163,.344,gold,cabinet,.005);}
 // Side display art, pouffe and lamp. Outside the shelf support volumes.
 const frame=box(.54,.75,.035,1.26,1.65,-1.39,gold,decor,.016);
 const print=box(.48,.69,.01,1.26,1.65,-1.365,ivory);
 const med=sphere(.13,.13,.005,1.26,1.76,-1.354,pink);
 for(let i=0;i<5;i++){const a=i*Math.PI*2/5;const leaf=sphere(.035,.087,.007,1.26+Math.cos(a)*.12,1.51+Math.sin(a)*.12,-1.35,plum);leaf.rotation.z=a;}
 const rug=box(1.65,.018,1.12,0,.028,.69,pink,decor,.05);box(1.52,.004,1.00,0,.039,.69,cream,decor,.05);box(1.46,.004,.94,0,.042,.69,pink,decor,.05);
 cyl(.26,.26,.055,1.14,.055,.61,gold);cyl(.29,.25,.25,1.14,.20,.61,plum);sphere(.30,.105,.30,1.14,.34,.61,pink);
 cyl(.15,.16,.04,-1.23,.045,-.68,gold);cyl(.025,.025,1.43,-1.23,.76,-.68,gold);cyl(.16,.27,.25,-1.23,1.52,-.68,lamp);sphere(.09,.03,.09,-1.23,1.39,-.68,ivory);
 // Plant in a ceramic pot, original compact geometry.
 cyl(.16,.12,.25,-1.27,.14,.74,ivory);cyl(.17,.17,.035,-1.27,.27,.74,gold);
 for(let i=0;i<7;i++){const a=i*2.399963,leaf=sphere(.055,.20,.032,-1.27+Math.cos(a)*.11,.38+(i%3)*.07,.74+Math.sin(a)*.11,green);leaf.rotation.set(Math.sin(a)*.5,0,Math.cos(a)*.65);}
 // Sign is original rasterized text, no font/network dependency.
 const canvas=document.createElement('canvas');canvas.width=768;canvas.height=144;const ctx=canvas.getContext('2d');ctx.fillStyle='#efe2d3';ctx.fillRect(0,0,768,144);ctx.strokeStyle='#9b764f';ctx.lineWidth=3;ctx.strokeRect(10,10,748,124);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#594454';ctx.font='36px Georgia';ctx.fillText('G A L L E R I E   0 1',384,61);ctx.font='20px system-ui';ctx.fillText('ЛЕСНЫЕ СЕКРЕТЫ',384,104);
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;const plaque=mesh(new T.PlaneGeometry(1.42,.265),material('#ffffff',.87,0,{map:tex}),0,2.25,-1.437);
 return {root,cabinet,shelfMeshes};
}
