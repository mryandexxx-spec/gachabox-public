// BLUE-01: shared presentation-only palette. Keep gameplay and save IDs independent.
export const BLUE=Object.freeze({powder:'#bfd7ea',mist:'#dceaf4',milk:'#f7f4ee',grey:'#c9d6e3',champagne:'#d8c3a5',ink:'#30485e',muted:'#4c647b',steel:'#789bb8',deep:'#52748f',paper:'#fdfbf7',background:'#e7f0f7',line:'#acc4d7',active:'#c2dced',accent:'#3e6484'});
const b=BLUE;
const fromEntries=s=>Object.freeze(Object.fromEntries(s.trim().split(/\s+/).map(pair=>{const [key,value]=pair.split('=');if(!key||!value)throw Error('BAD_MAP');return ['#'+key,b[value]??'#'+value];})));
const roomCSS=fromEntries(`
eee5dc=background 594553=ink d6c3b4=line fff9f0=paper e5d7e5=active a88ba5=steel 99779b=accent 70566d=accent fff9f1=paper 987b75=muted 966e83=accent d3bfb1=line 765e5420=52748f20 ded1ca=mist fff9f0df=fdfbf7df 78616c=muted fff9f0e8=fdfbf7e8 614854=ink fff4e8=milk fffaf2=paper e0d0c3=grey 967f81=muted e0d0b9=champagne 93714e=795b35 846e75=muted 927b9c=steel ad515d=ad515d 567b60=567b60 d8c6b7=line 5a404655=30485e55 4f394873=30485e73 e0d2c5=grey fffdf8=paper eee5df=mist a28b91=muted b29fa8=steel f0e5da=mist 9a8386=muted eee4db=grey
`);
const clawCSS=fromEntries(`
654d55=ink f8efe5=milk fff7ec=paper f1dfd8=mist 896a76=muted bc7e94=accent 624954=ink d6bdc2=line e8c4ce=active bc8e9e=steel 8b7374=muted e9d8c8=mist dac4b8=line 88616b17=52748f17 fffaf0ea=fdfbf7ea dec9bf=grey 7e6272=muted ae875c=947448 826c70=muted fff9f1=paper ead4ca=grey 9a7a681a=52748f1a 8b5873=accent d7bec1=line fff5ee=paper f0d9de=mist d9bec1=line dbb4c0=active eac5cd=powder d59aac=94b9d6 4f3541=ink bc8996=steel b88d9b=steel fff4db=milk ded3e8=active a698bd=steel 8e4871=accent c49c71=champagne bc929f=steel ebd1d6=powder f8e6e5=mist f3d9dc=active 9f6f782c=52748f2c b78d9955=52748f55 ab7d8c=steel f9e3e5=mist d29bab=94b9d6 bb8497=steel 89556666=30485e66 fff3e9=paper fff2e9=paper 82656f=muted
`);
const clawArt=fromEntries(`
d9a5ae=powder f8e9da=milk c2a073=champagne b7accf=grey 705963=deep e9d8c8=mist fff4e6=milk fff4cf=fff4cf e7d4da=a5c3dc e9d9cc=milk 907fa8=steel fbf2ea=edf6fa fff9f3=paper fff9f0=paper b4a094=8fa9bd fff5ed=edf6fa d4a9ac=steel b79786=champagne c9a477=champagne d9b786=champagne dfc4ae=milk 6e5d60=deep c6a67d=champagne
`);
export const ROOM_ART=Object.freeze({cream:b.mist,ivory:b.milk,stone:b.grey,panel:b.steel,plinth:b.deep,trim:b.champagne,accent:b.powder,line:b.line,sign:b.ink});
export function clawColor(color){return typeof color==='string'?(clawArt[color.toLowerCase()]??color):color;}
const roomMap=fromEntries(`e9ddd0=mist f3e7d8=milk d9c9b9=grey 766074=steel 564052=deep c19b69=champagne c9b3a5=line c5a1b0=powder efe2d3=milk 9b764f=9b764f 594454=ink`);
const hexRE=/#[a-fA-F0-9]{6}(?:[a-fA-F0-9]{2})?\b/g;
export function recolorCSS(s,scope){const map=scope==='room'?roomCSS:scope==='claw'?clawCSS:null;if(!map)throw Error('BAD_SCOPE');return s.replace(hexRE,k=>{if(!Object.hasOwn(map,k.toLowerCase()))throw Error('UNMAPPED_CSS_COLOR '+scope+' '+k);return map[k.toLowerCase()];});}
const once=(s,x,y)=>{if(s.split(x).length!==2)throw Error('SOURCE_ANCHOR '+x);return s.replace(x,y);};
export function roomArt(s){
 s=once(s,"ivory:['#e9ddd0','#f3e7d8','#766074','#c9b3a5']","ivory:['"+b.mist+"','#eaf3f8','#9bbbd5','"+b.line+"']");
 s=once(s,"stone:['#e9ddd0','#f3e7d8','#d9c9b9']","stone:['#e4eaf0','"+b.milk+"','"+b.grey+"']");
 s=once(s,"champagne:['#f3e7d8','#766074','#564052','#c19b69']","champagne:['"+b.powder+"','"+b.steel+"','"+b.deep+"','"+b.champagne+"']");
 // Retain deliberately selected alternate rose/lavender/plum style keys.
 return s.replace(hexRE,k=>roomMap[k.toLowerCase()]??k);
}
export function roomView(s){return once(once(s,"new T.Color('#ded1ca')","new T.Color('"+b.mist+"')"),"0xfff3e5,0xa69ab3,.62","0xfff3e5,0xa0b2c2,.62");}
export function clawView(s){
 s="import {BLUE,clawColor} from '../theme-blue/palette.mjs';\n"+s;
 s=once(s,"renderer.setClearColor(BACKGROUND)","renderer.setClearColor(BLUE.mist)");
 s=once(s,"function mesh(p){","function mesh(p){p={...p,color:clawColor(p.color)};");
 s=once(s,"0xfff3e5,0xa69ab3,.62","0xfff3e5,0xa0b2c2,.62");
 return once(s,"color:0x9a6f9e","color:0x466e91");
}
export function roomHTML(s){s=once(s,'content="#eee5dc"','content="'+b.background+'"');s=once(s,'Моя галерея R2</title>','Моя галерея · Blue</title>');s=once(s,'value="ivory">Кремовые','value="ivory">Голубой фарфор');s=once(s,'value="champagne">Шампань','value="champagne">Синий и шампань');return s;}
export function clawHTML(s){s=once(s,'content="#f8efe5"','content="'+b.milk+'"');s=once(s,'CLAW LAB R1','BLUE BOUTIQUE');return once(s,'href="../">Старый автомат','href="../room-blue/">Галерея');}
export function clawIcon(s){return s.replace(hexRE,k=>({'#f8efe5':b.milk,'#d9a5ae':b.powder,'#f9dfd0':b.mist,'#b7accf':b.steel,'#af8a60':'#af8a60','#e1ae83':'#e1ae83'})[k]??k);}
export function contrast(a,b){const l=s=>{const rgb=s.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2];};const x=l(a),y=l(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
