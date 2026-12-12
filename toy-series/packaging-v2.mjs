// Original R2 512px higher-contrast face-art recipe for one identical closed carton per series.
// Canvas fonts are platform dependent; final CI thumbnails get exact hashes.
import * as T from 'three';
function faceTexture(face){
 const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');const front=face==='front',back=face==='back',top=face==='top';
 x.fillStyle=front?'#f4e7d0':back?'#e7d7c0':top?'#9e86b4':'#c6a188';x.fillRect(0,0,512,512);
 const gold='#916336',ink='#413344';x.strokeStyle=gold;x.lineWidth=5;x.strokeRect(17,17,478,478);x.lineWidth=1.5;x.strokeRect(26,26,460,460);
 function leaf(px,py,angle,scale,color){x.save();x.translate(px,py);x.rotate(angle);x.scale(scale,scale);x.fillStyle=color;x.beginPath();x.moveTo(0,0);x.bezierCurveTo(-15,-27,-20,-64,0,-94);x.bezierCurveTo(20,-64,15,-27,0,0);x.fill();x.strokeStyle=gold;x.lineWidth=1.7;x.beginPath();x.moveTo(0,0);x.lineTo(0,-82);x.stroke();x.restore()}
 function branch(px,py,flip){x.save();x.translate(px,py);x.scale(flip,1);x.strokeStyle=gold;x.lineWidth=3.5;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(45,-38,55,-128);x.stroke();leaf(12,-18,-.9,.45,'#81917b');leaf(27,-42,.6,.51,'#9d7ea9');leaf(39,-66,-.83,.42,'#b17f58');leaf(50,-92,.47,.40,'#81917b');x.restore()}
 function star(px,py,r){x.fillStyle=gold;x.beginPath();x.moveTo(px,py-r);x.lineTo(px+r*.19,py-r*.19);x.lineTo(px+r,py);x.lineTo(px+r*.19,py+r*.19);x.lineTo(px,py+r);x.lineTo(px-r*.19,py+r*.19);x.lineTo(px-r,py);x.lineTo(px-r*.19,py-r*.19);x.closePath();x.fill()}
 function text(str,y,size,font='Georgia'){x.fillStyle=ink;x.textAlign='center';x.textBaseline='middle';x.font=size+'px '+font;x.fillText(str,256,y)}
 if(front||top){
   x.fillStyle='#9e86b4';x.beginPath();x.arc(256,126,56,0,2*Math.PI);x.fill();x.fillStyle=front?'#f4e7d0':'#9e86b4';
   if(front){x.beginPath();x.arc(279,105,49,0,2*Math.PI);x.fill()}else{star(256,126,36)}
   for(const [a,b,r] of [[163,100,12],[344,86,10],[327,160,8],[185,160,6]])star(a,b,r);
   branch(61,456,1);branch(451,456,-1);
   text('G A C H A B O X',220,22,'sans-serif');text('Лесные',282,62);text('секреты',341,62);text('КОЛЛЕКЦИЯ 01',410,18,'sans-serif');text('6 лесных друзей',451,24);
 }else if(back){
   text('Лесные секреты',110,46);text('Маленькие чудеса',183,31);text('из тихого леса',223,31);
   for(let i=0;i<6;i++){let px=126+i%3*130,py=302+Math.floor(i/3)*86;x.strokeStyle=gold;x.lineWidth=2;x.beginPath();x.arc(px,py,26,0,Math.PI*2);x.stroke();star(px,py,12);}
   text('Пробная серия · 01',460,20,'sans-serif');
 }else{
   for(let i=0;i<4;i++){branch(60,130+i*110,1);branch(452,130+i*110,-1);star(256,85+i*110,14)}
   text(face==='bottom'?'GACHABOX':'Лесные секреты',256,face==='bottom'?42:32);
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=2;return t;
}
export function makePackage(){
 const group=new T.Group();const faces=['side','side','top','bottom','front','back'];const materials=faces.map(f=>new T.MeshStandardMaterial({map:faceTexture(f),roughness:.88,metalness:0}));
 const carton=new T.Mesh(new T.BoxGeometry(.78,1,.65),materials);carton.position.y=.5;group.add(carton);return group;
}
