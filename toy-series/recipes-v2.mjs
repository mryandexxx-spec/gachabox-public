// Original Forest Secrets designs, recipe version 2. All materials use the accepted factory kernel.
import {makeFactory,hex,mix,smooth} from '../toy-factory/factory.mjs';
const blend=(a,b)=>{const x=hex(a),y=hex(b);return(p,u,v)=>mix(x,y,smooth(.15,.9,v));};
export function owl(){
 const f=makeFactory('owl'),{sweep:s,oval:o,tube:t}=f;
 const feathers=hex('a59ab5'),cream=hex('f2e3cc');
 s('soft pear body','cloth',[[0,.03,0,0,0],[0,.12,-.015,.29,.26],[0,.32,-.035,.43,.32],[0,.61,-.04,.39,.30],[0,.84,0,.24,.18],[0,.93,0,0,0]],(p,u,v,a)=>mix(feathers,cream,smooth(.35,.8,Math.sin(a))),36,4);
 s('wide sleepy head','cloth',[[0,.70,0,0,0],[0,.82,.02,.37,.265],[0,1.04,.03,.49,.33],[0,1.27,0,.45,.28],[0,1.43,-.02,.25,.16],[0,1.48,-.02,0,0]],'b1a3bd',40,4);
 for(const q of [-1,1]){
  s('little ear tuft '+q,'cloth',[[q*.30,1.26,-.005,0,0],[q*.37,1.36,-.015,.145,.11],[q*.43,1.48,-.035,.09,.07],[q*.45,1.59,-.04,0,0]],'a295b0',24,3);
  o('cream face panel '+q,'trim',[q*.20,1.095,.252],[.259,.245,.12],'f4e7d2',30);
  t('sleepy embroidered eyelid '+q,'thread',[[q*.08,1.11,.361],[q*.14,1.075,.375],[q*.20,1.064,.379],[q*.27,1.084,.358],[q*.31,1.125,.34]],.012,'6b586d',12);
  t('lash '+q,'thread',[[q*.27,1.085,.359],[q*.29,1.063,.355],[q*.31,1.059,.349]],.007,'6b586d',8);
  o('apricot cheek '+q,'thread',[q*.29,.99,.354],[.045,.020,.012],'d9a6a2',18);
  o('felt slipper '+q,'trim',[q*.21,.092,.162],[.17,.092,.18],'c7a177',24);
  s('folded blanket wing '+q,'trim',[[q*.29,.77,.08,0,0],[q*.41,.65,.15,.155,.095],[q*.33,.45,.275,.16,.075],[q*.19,.28,.315,.13,.06],[q*.07,.205,.28,0,0]],q<0?'858fa9':'a3a9bf',28,4);
  for(let i=0;i<3;i++){let x=q*(.36-i*.073),y=.48-i*.052;t('blanket seam '+q+' '+i,'thread',[[x-.032,y+.025,.343],[x,y,.371],[x+.032,y+.025,.344]],.006,'dfd8e6',8);}
 }
 s('little beak','thread',[[0,.98,.343,0,0],[0,1.015,.376,.052,.045],[0,1.069,.355,.067,.041],[0,1.088,.343,0,0]],'c99d69',22,3);
 o('blanket moon badge','thread',[.073,.30,.367],[.075,.075,.015],'e9ce95',22);
 o('moon badge crescent inset','trim',[.101,.317,.38],[.059,.061,.012],'a3a9bf',20);
 // Raised embroidered feather stitches and tiny blanket border, no extra material groups.
 for(const q of [-1,1]){
  for(let i=0;i<3;i++){const x=q*(.11+i*.057),y=.55+(i%2)*.044;t('belly feather stitch '+q+' '+i,'thread',[[x-.029,y+.018,.301],[x,y,.325],[x+.029,y+.018,.301]],.006,'b5a2b7',8);}
  for(let i=0;i<4;i++){const x=q*(.30-i*.054),y=.51-i*.055,z=.34+i*.014;t('wing binding stitch '+q+' '+i,'thread',[[x-.013,y+.009,z],[x,y,z+.012],[x+.013,y-.009,z]],.0048,'e7d9d4',8);}
  t('tuft seam '+q,'thread',[[q*.34,1.34,.073],[q*.396,1.43,.052],[q*.435,1.54,.005]],.005,'d5c6d6',8);
 }
 
 o('woven back label','trim',[-.14,.28,-.335],[.09,.046,.017],'d7c6bb',20);
 t('back label stitch','thread',[[-.19,.28,-.351],[-.14,.29,-.353],[-.09,.28,-.35]],.006,'9b879f',8);
 return f.build();
}
export function mushroom(){
 const f=makeFactory('mushroom-postman'),{sweep:s,oval:o,tube:t}=f;
 s('mushroom coat body','vinyl',[[0,.05,.01,0,0],[0,.14,.0,.27,.22],[0,.34,-.025,.32,.25],[0,.57,-.03,.30,.235],[0,.75,0,.25,.18],[0,.83,0,0,0]],blend('879988','b4bfab'),34,4);
 s('ivory stem face','vinyl',[[0,.66,0,0,0],[0,.73,.01,.27,.21],[0,.94,.015,.34,.27],[0,1.14,0,.31,.23],[0,1.24,0,.12,.10],[0,1.27,0,0,0]],'ead8b8',36,4);
 s('sculpted mushroom cap','vinyl',[[0,1.06,0,0,0],[0,1.095,-.025,.42,.335],[0,1.16,-.035,.59,.46],[0,1.27,-.045,.57,.45],[0,1.43,-.04,.43,.34],[0,1.57,-.025,.26,.21],[0,1.63,-.02,0,0]],blend('c3766b','e9b18a'),44,5);
 s('cap satin lower band','satin',[[0,1.065,0,0,0],[0,1.085,-.025,.42,.338],[0,1.115,-.035,.552,.43],[0,1.15,-.035,.57,.448],[0,1.165,-.035,0,0]],'d6ad88',36,3);
 for(const [i,x,y,z,rx,ry,rz] of [[0,-.25,1.39,.31,.085,.060,.035],[1,.22,1.48,.207,.061,.047,.034],[2,.39,1.27,.295,.059,.046,.026],[3,-.30,1.25,-.425,.065,.044,.034],[4,.10,1.50,-.30,.067,.033,.045],[5,.30,1.36,-.347,.064,.043,.034],[6,-.035,1.34,-.445,.071,.044,.033]])o('cap ivory speck '+i,'satin',[x,y,z],[rx,ry,rz],'f3dfb9',18);
 for(const q of [-1,1]){
  o('stubby boot '+q,'vinyl',[q*.17,.104,.115],[.15,.104,.18],'807b6b',24);
  o('eye '+q,'satin',[q*.13,.935,.258],[.035,.046,.021],'453e43',20);
  o('eye glint '+q,'satin',[q*.13-.009,.950,.276],[.009,.011,.006],'fff1d7',14);
  o('cheek '+q,'vinyl',[q*.202,.852,.229],[.046,.024,.016],'dfa8a0',18);
  s('little sleeve '+q,'vinyl',[[q*.18,.66,.01,0,0],[q*.31,.55,.055,.10,.10],[q*.38,.41,.13,.095,.086],[q*.31,.31,.17,0,0]],'9cac99',26,3);
 }
 t('tiny smile','satin',[[-.044,.851,.266],[0,.834,.272],[.044,.851,.266]],.006,'8a6258',10);
 t('crossbody leather strap','metal',[[-.22,.72,.155],[-.16,.65,.221],[.02,.48,.271],[.19,.32,.27],[.30,.25,.214]],.019,'a07951',12);
 s('postal satchel','satin',[[.30,.19,.207,0,0],[.30,.22,.21,.16,.10],[.30,.34,.235,.18,.12],[.30,.45,.23,.16,.09],[.30,.48,.23,0,0]],'c18d65',30,4);
 s('satchel flap','satin',[[.30,.36,.326,0,0],[.30,.39,.333,.16,.037],[.30,.45,.307,.163,.043],[.30,.49,.27,0,0]],'d4a47b',28,3);
 o('brass clasp','metal',[.30,.372,.371],[.032,.032,.014],'e8ba73',18);
 s('letter peeking from bag','satin',[[.255,.43,.228,0,0],[.255,.48,.235,.083,.027],[.255,.58,.21,.081,.027],[.255,.61,.20,0,0]],'f8ebd3',20,3);
 t('envelope fold','metal',[[.19,.555,.244],[.255,.505,.266],[.32,.555,.244]],.005,'ba8e70',8);
 t('strap across back','metal',[[-.22,.72,-.155],[-.19,.65,-.218],[-.03,.49,-.277],[.17,.33,-.247],[.30,.27,-.16]],.016,'a07951',12);
 // Molded mail accessories, brass buckle and fine leather seams.
 for(let i=0;i<3;i++){const y=.275+i*.039;t('bag edge stitch '+i,'metal',[[.407,y-.011,.298],[.429,y,.319],[.42,y+.011,.301]],.005,'f2cca0',8);}
 t('bag lower stitching','metal',[[.20,.255,.305],[.25,.236,.319],[.31,.232,.331],[.37,.244,.319],[.40,.263,.298]],.005,'f0c499',8);
 o('letter wax seal','metal',[.255,.528,.264],[.022,.025,.012],'aa665f',12);
 for(const q of [-1,1])t('boot sole seam '+q,'metal',[[q*.17-.078,.07,.25],[q*.17,.061,.284],[q*.17+.078,.07,.25]],.006,'5f594e',8);
 o('postal jacket pin','metal',[-.10,.633,.212],[.035,.035,.012],'e4b46a',12);
 
 o('coat button','metal',[-.072,.41,.244],[.025,.027,.014],'e1b36a',16);
 return f.build();
}
export function turtle(){
 const f=makeFactory('acorn-turtle'),{sweep:s,oval:o,tube:t}=f;
 o('wide low body','vinyl',[0,.285,0],[.43,.22,.49],'a6ae91',36);
 s('domed turtle shell','satin',[[0,.20,-.06,0,0],[0,.25,-.06,.40,.48],[0,.40,-.07,.46,.49],[0,.64,-.10,.36,.37],[0,.77,-.12,.19,.21],[0,.81,-.12,0,0]],(p,u,v,a)=>mix(hex('6e897b'),hex('a6b79c'),smooth(.22,.85,v)*.75+.16*(.5+.5*Math.cos(a*6+2*Math.sin(v*8)))),40,4);
 for(const q of [-1,1]){
  for(const z of [-.30,.27]){o('little flipper '+q+' '+z,'vinyl',[q*.37,.105,z],[.19,.105,.17],'a6ad8d',24);for(let i=0;i<2;i++)o('toe '+q+' '+z+' '+i,'satin',[q*(.46+i*.045),.065,z+.065],[.037,.04,.05],'e1ceaa',14);}
  t('shell scute curve '+q,'satin',[[q*.36,.33,.23],[q*.45,.45,.04],[q*.34,.59,-.21],[q*.24,.63,-.37]],.012,'c5c6a0',10);
 }
 s('turtle tail','vinyl',[[0,.23,-.40,0,0],[0,.21,-.51,.075,.071],[0,.25,-.62,.054,.044],[0,.30,-.69,0,0]],'98a98b',24,3);
 o('friendly turtle head','vinyl',[0,.405,.48],[.265,.23,.285],'b2b99a',32);
 for(const q of [-1,1]){o('turtle eye '+q,'satin',[q*.122,.46,.717],[.036,.046,.022],'505349',18);o('turtle eye glint '+q,'satin',[q*.122-.009,.474,.735],[.009,.011,.006],'fff0d6',12);o('turtle cheek '+q,'vinyl',[q*.18,.385,.677],[.049,.022,.018],'d9b2a1',16);}
 t('turtle smile','satin',[[-.055,.365,.735],[0,.349,.755],[.055,.365,.735]],.007,'6f785b',10);
 // The acorn house is built as an independent sculptural silhouette on the shell.
 s('acorn house walls','vinyl',[[0,.65,-.105,0,0],[0,.70,-.10,.24,.228],[0,.85,-.10,.255,.24],[0,1.08,-.10,.248,.232],[0,1.16,-.10,.18,.16],[0,1.20,-.10,0,0]],blend('c49b71','e2c29a'),36,4);
 s('acorn shingle roof','satin',[[0,1.055,-.10,0,0],[0,1.10,-.10,.28,.26],[0,1.17,-.10,.34,.31],[0,1.31,-.10,.29,.265],[0,1.47,-.10,.16,.15],[0,1.54,-.10,0,0]],(p,u,v,a)=>{const grain=.5+.5*Math.cos(12*a+Math.PI*Math.floor(v*5));const seam=1-smooth(.06,.32,Math.abs(Math.sin(v*5*Math.PI+.17*grain)));return mix(mix(hex('a47a64'),hex('c9a184'),smooth(.18,.92,v)*.7+.2*grain),hex('8f6656'),.60*seam)},48,5);
 s('acorn roof stem','metal',[[0,1.46,-.10,0,0],[.02,1.53,-.10,.053,.05],[.06,1.62,-.09,.043,.036],[.09,1.65,-.08,0,0]],'8b7557',20,3);
 s('arched front door','satin',[[0,.72,.124,0,0],[0,.74,.142,.118,.027],[0,.86,.148,.118,.036],[0,.99,.137,.084,.032],[0,1.03,.128,0,0]],'936e54',28,3);
 t('door trim','metal',[[-.119,.751,.153],[-.124,.865,.161],[-.09,.974,.153],[0,1.02,.143],[.09,.974,.153],[.124,.865,.161],[.119,.751,.153]],.011,'e1ba86',10);
 o('door knob','amber',[.073,.855,.185],[.026,.028,.016],'f1c47c',16);
 for(const q of [-1,1]){o('round side window trim '+q,'metal',[q*.244,.947,-.10],[.025,.083,.078],'a27f58',22);o('round side window '+q,'amber',[q*.261,.947,-.10],[.015,.063,.059],'f3d09a',20);t('window mullion '+q,'metal',[[q*.272,.891,-.10],[q*.276,.947,-.10],[q*.272,1.003,-.10]],.006,'b09570',8);}
 // Sculpted small shingle scallops following the two roof contours.
 for(const [row,y,rx,rz] of [[0,1.205,.334,.306],[1,1.315,.286,.262]])for(let i=0;i<6;i++){
  const a=(i+.5*row)*Math.PI/3;const path=[-.22,0,.22].map((d,j)=>[(rx+.004)*Math.cos(a+d),y+(j===1?-.024:0),-.10+(rz+.004)*Math.sin(a+d)]);
  t('roof shingle ridge '+row+' '+i,'satin',path,.008,'e0b68e',8);
 }
 for(const x of [-.045,.032])t('door carved board '+x,'metal',[[x,.775,.176],[x,.865,.185],[x,.95,.17]],.004,'795a47',8);
 for(const q of [-1,1])t('window crossbar '+q,'metal',[[q*.269,.947,-.151],[q*.279,.947,-.10],[q*.269,.947,-.049]],.006,'b09570',8);
 
 o('back round window trim','metal',[0,.98,-.337],[.085,.085,.022],'9d7c58',22);o('back round window','amber',[0,.98,-.351],[.061,.061,.016],'e7bf83',20);
 return f.build();
}
export function deer(){
 const f=makeFactory('moon-deer'),{sweep:s,oval:o,tube:t}=f;
 const knots=[];for(let i=0;i<=10;i++){let a=(12+i*15.6)*Math.PI/180;let k=Math.sin(i*Math.PI/10);knots.push([.52*Math.cos(a),.068,.26-.36*Math.sin(a),.068*Math.pow(k,.55),.26*Math.pow(k,.70)]);}s('crescent moon plinth','metal',knots,blend('cfac72','efdcab'),36,3);
 o('deer round torso','vinyl',[0,.47,-.05],[.30,.245,.33],'b0a7c8',34);
 for(const q of [-1,1])for(const z of [-.24,.08]){
  s('tapered little leg '+q+' '+z,'vinyl',[[q*.16,.12,z,0,0],[q*.175,.16,z,.071,.079],[q*.18,.27,z,.081,.085],[q*.16,.41,z*.65,.10,.10],[q*.12,.48,z*.5,0,0]],blend('9b8cb3','b7accb'),22,3);
  o('satin hoof '+q+' '+z,'satin',[q*.175,.153,z],[.084,.036,.089],'c3b4cf',18);
 }
 s('sculpted neck','vinyl',[[0,.45,.045,0,0],[0,.53,.11,.17,.15],[0,.68,.14,.18,.18],[0,.84,.12,.16,.145],[0,.94,.11,0,0]],'d0c4d7',28,4);
 s('moon deer head','vinyl',[[0,.73,.125,0,0],[0,.81,.17,.25,.18],[0,.97,.16,.34,.255],[0,1.13,.13,.32,.23],[0,1.24,.1,.18,.15],[0,1.28,.09,0,0]],blend('d9cbdc','aba0c7'),40,4);
 o('small deer muzzle','vinyl',[0,.898,.356],[.145,.093,.092],'f0e2d5',28);o('tiny nose','satin',[0,.934,.438],[.045,.028,.018],'71617e',18);
 o('deer tail','vinyl',[0,.50,-.363],[.095,.13,.11],'e5d6dd',24);
 for(const q of [-1,1]){
  s('pointed ear '+q,'vinyl',[[q*.22,1.09,.10,0,0],[q*.34,1.15,.09,.13,.084],[q*.45,1.25,.04,.095,.058],[q*.52,1.34,.005,0,0]],'b5a8c9',26,3);
  s('ear inset '+q,'satin',[[q*.30,1.14,.189,0,0],[q*.37,1.19,.180,.082,.025],[q*.44,1.26,.121,.057,.023],[q*.49,1.32,.063,0,0]],'e5bac6',22,3);
  o('deer eye '+q,'satin',[q*.146,1.016,.388],[.040,.054,.021],'51455e',22);o('eye sparkle '+q,'satin',[q*.146-.011,1.035,.407],[.011,.013,.007],'fff0d9',14);
  for(let i=0;i<3;i++)o('moon freckle '+q+' '+i,'amber',[q*(.202+i*.033),.935-(i%2)*.020,.345-i*.022],[.012,.013,.009],'e9d39f',12);
  t('antler trunk '+q,'metal',[[q*.165,1.19,.08],[q*.205,1.34,.065],[q*.235,1.46,.05],[q*.28,1.62,.02],[q*.25,1.74,-.015]],.034,'d5b77e',16);
  t('antler outward branch '+q,'metal',[[q*.224,1.42,.057],[q*.34,1.48,.04],[q*.43,1.59,.01],[q*.47,1.65,-.005]],.024,'d5b77e',12);
  t('antler inner branch '+q,'metal',[[q*.24,1.49,.045],[q*.14,1.57,.065],[q*.12,1.65,.08]],.020,'d5b77e',12);
  o('antler star bud '+q,'amber',[q*.47,1.65,-.005],[.041,.051,.041],'f4d893',20);
 }
 // Fine branch tips, embossed flank stars and little moon-base engraving.
 for(const q of [-1,1]){
  t('antler fine twig '+q,'metal',[[q*.28,1.51,.045],[q*.37,1.56,.075],[q*.39,1.65,.095]],.013,'d1a96c',10);
  for(let i=0;i<3;i++){const z=-.21+i*.108;const x=q*(.273+(i===1?.018:0));o('flank starlight '+q+' '+i,'satin',[x,.514+(i%2)*.045,z],[.012,.025,.022],'eedac3',10);}
  t('plinth inlay '+q,'satin',[[q*.43,.097,.095],[q*.31,.123,-.053],[q*.16,.131,-.127]],.008,'ad884f',8);
 }
 
 t('deer smile','satin',[[-.035,.874,.429],[0,.861,.443],[.035,.874,.429]],.006,'9b829a',10);
 // Sculpted collar crescent motif; original moon-shaped layered medallion.
 o('moon medallion','amber',[0,.657,.293],[.102,.108,.028],'f5d898',24);
 o('medallion inset','vinyl',[.037,.691,.315],[.082,.084,.018],'d0c4d7',22);
 return f.build();
}
