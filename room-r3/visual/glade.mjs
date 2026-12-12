import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {GLADE,DECOR} from '../core/placement.mjs';
// Original miniature artwork: no external models or texture downloads.
// The board is an exact flat support; raised scenery stays outside its reservation.
function groundTexture(){
 const c=document.createElement('canvas');c.width=768;c.height=544;const x=c.getContext('2d');
 let seed=84651;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 x.fillStyle='#9caf88';x.fillRect(0,0,c.width,c.height);
 for(let i=0;i<110;i++){
  const px=rnd()*c.width,py=rnd()*c.height,r=18+rnd()*72,g=x.createRadialGradient(px,py,0,px,py,r);
  g.addColorStop(0,i%3===0?'rgba(75,109,78,.28)':'rgba(220,224,166,.26)');g.addColorStop(1,'rgba(130,156,111,0)');x.fillStyle=g;x.fillRect(px-r,py-r,2*r,2*r);
 }
 x.lineCap='round';x.lineJoin='round';
 const path=()=>{x.beginPath();x.moveTo(420,570);x.bezierCurveTo(440,438,216,421,275,296);x.bezierCurveTo(336,175,510,211,480,108);x.bezierCurveTo(459,39,386,26,393,-32);};
 path();x.strokeStyle='#92a37e';x.lineWidth=118;x.stroke();path();x.strokeStyle='#c2b49a';x.lineWidth=94;x.stroke();path();x.strokeStyle='#d5c7aa';x.lineWidth=69;x.stroke();
 for(let i=0;i<3100;i++){
  const px=rnd()*c.width,py=rnd()*c.height,a=rnd()*.23+.08;
  x.fillStyle=i%3===0?'rgba(62,95,67,'+a+')':i%3===1?'rgba(238,234,189,'+a+')':'rgba(113,131,87,'+a+')';
  x.beginPath();x.ellipse(px,py,1+rnd()*3,.7+rnd()*1.9,rnd()*Math.PI,0,Math.PI*2);x.fill();
 }
 // Sparse hand-painted tiny fallen leaves and flower heads.
 for(let i=0;i<52;i++){const px=rnd()*c.width,py=rnd()*c.height;if(px>220&&px<520&&rnd()<.7)continue;x.fillStyle=i%4===0?'#ead6a5':'#829c75';x.beginPath();x.ellipse(px,py,3.3,1.5,rnd()*Math.PI,0,Math.PI*2);x.fill();}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=2;return t;
}
export function makeGlade(){
 const root=new T.Group(),scenery=new T.Group(),decor=new Map();root.add(scenery);
 const material=(color,roughness=.8,extra={})=>new T.MeshStandardMaterial({color,roughness,...extra});
 const wood=material('#92715a',.78),woodLight=material('#c2a789',.72),trim=material('#d8c3a5',.44,{metalness:.28}),earth=material('#778f71'),stone=material('#9ca6a2'),cream=material('#e9debf'),bark=material('#896b51'),barkDark=material('#705444'),leaf=[material('#739480'),material('#91ad85'),material('#afbf93'),material('#638c80')],moss=material('#8ea86f'),cap=material('#c88e73'),cap2=material('#d3aa79'),bronze=material('#667a80',.48,{metalness:.3}),glow=material('#f6df9e',.5,{emissive:'#ffdb8d',emissiveIntensity:.42});
 const mesh=(g,m,x,y,z,parent=scenery)=>{const a=new T.Mesh(g,m);a.position.set(x,y,z);parent.add(a);return a;};
 const box=(w,h,d,x,y,z,m,p=scenery,r=0)=>mesh(r?new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/2,h/2,d/2)):new T.BoxGeometry(w,h,d),m,x,y,z,p);
 const ball=(rx,ry,rz,x,y,z,m,p=scenery)=>{const g=new T.SphereGeometry(1,16,10);g.scale(rx,ry,rz);return mesh(g,m,x,y,z,p);};
 const cyl=(r1,r2,h,x,y,z,m,p=scenery,n=16)=>mesh(new T.CylinderGeometry(r1,r2,h,n),m,x,y,z,p);
 box(2.12,.10,1.78,0,.05,-.17,wood,scenery,.038);
 box(2.10,.026,1.76,0,.107,-.17,trim,scenery,.011);
 box(2.06,.044,1.72,0,.142,-.17,earth,scenery,.018);
 const top=material('#ffffff',.92,{map:groundTexture()});
 const support=box(GLADE.width,.035,GLADE.depth,0,GLADE.y-.0175,0,[earth,earth,top,earth,earth,earth]);support.userData.supportId=GLADE.id;
 // Warm wooden frame around the playable meadow; top is below its plane.
 box(1.86,.014,.025,0,.169,.66,woodLight,scenery,.004);box(.025,.014,1.32,-.925,.169,0,woodLight,scenery,.004);box(.025,.014,1.32,.925,.169,0,woodLight,scenery,.004);
 // A miniature tree grove lives behind the clear board, never inside it.
 for(const [x,z,h,k] of [[-.83,-.88,.75,0],[-.47,-.88,.57,1],[-.08,-.89,.87,2],[.35,-.87,.63,0],[.78,-.89,.79,3]]){
  cyl(.024,.043,h*.57,x,.164+h*.285,z,bark,scenery,12);
  for(let j=0;j<3;j++){const r=.153-j*.024;ball(r,h*.18,.12-j*.009,x+(j%2?.025:-.015),.164+h*(.48+j*.17),z,leaf[(k+j)%leaf.length]);}
  ball(.058,.034,.052,x-.035,.195,z+.035,moss);
 }
 for(const [x,z,r] of [[-.98,.42,.045],[.98,.32,.045],[-.98,-.25,.04],[.97,-.44,.037],[-.96,-.74,.045],[.96,-.76,.045]]){
  ball(r,.023,r*.72,x,.177,z,stone);ball(r*.60,.022,r*.60,x,.192,z,moss);
 }
 const sign=document.createElement('canvas');sign.width=512;sign.height=84;const s=sign.getContext('2d');s.fillStyle='#eadcc5';s.fillRect(0,0,512,84);s.strokeStyle='#94775a';s.lineWidth=3;s.strokeRect(7,7,498,70);s.fillStyle='#40596a';s.font='25px Georgia';s.textAlign='center';s.textBaseline='middle';s.fillText('ЛЕСНЫЕ СЕКРЕТЫ',256,43);
 const st=new T.CanvasTexture(sign);st.colorSpace=T.SRGBColorSpace;mesh(new T.PlaneGeometry(.76,.071),material('#ffffff',.9,{map:st}),0,.061,.723);
 const piece=id=>{const g=new T.Group();g.userData.furnitureId=id;root.add(g);decor.set(id,g);return g;};
 const log=piece('log');const logBody=cyl(.067,.070,.30,0,.070,0,barkDark,log);logBody.rotation.z=Math.PI/2;
 for(const side of [-1,1]){const cut=cyl(.057,.057,.006,side*.153,.07,0,woodLight,log);cut.rotation.z=Math.PI/2;for(const r of [.020,.036,.049]){const ring=mesh(new T.TorusGeometry(r,.002,6,24),bark,side*.157,.07,0,log);ring.rotation.y=Math.PI/2;}}
 for(let i=0;i<4;i++)ball(.032,.016,.027,-.105+i*.055,.137,0,moss,log);
 const mushrooms=piece('mushrooms');
 for(const [x,z,h,r,m] of [[-.046,-.026,.175,.064,cap],[.049,.039,.127,.053,cap2]]){
  cyl(.014,.019,h*.75,x,h*.375,z,cream,mushrooms,14);ball(r,.038,r,x,h*.77+.015,z,m,mushrooms);
  for(let i=0;i<5;i++){const a=i*2.399963,dr=r*.48;ball(.009,.004,.009,x+Math.cos(a)*dr,h*.77+.047,z+Math.sin(a)*dr,cream,mushrooms);}
 }
 const lantern=piece('lantern');box(.148,.032,.148,0,.016,0,bronze,lantern,.009);box(.108,.151,.108,0,.108,0,glow,lantern,.008);
 for(const x of [-.060,.060])for(const z of [-.060,.060])box(.012,.173,.012,x,.118,z,bronze,lantern,.003);
 box(.148,.016,.148,0,.207,0,bronze,lantern,.006);
 const roof=cyl(0,.098,.061,0,.245,0,bronze,lantern,4);roof.rotation.y=Math.PI/4;
 const handle=mesh(new T.TorusGeometry(.025,.005,8,18),bronze,0,.285,0,lantern);handle.rotation.y=0;
 for(const p of DECOR){const g=decor.get(p.id);g.position.set(p.x,GLADE.y,p.z);g.rotation.y=p.yaw;}
 return {root,scenery,support,decor};
}
