var o0=Object.defineProperty;var mi=(i,e)=>{for(var t in e)o0(i,t,{get:e[t],enumerable:!0})};function ga(i,e,t="op-"+globalThis.crypto.randomUUID()){return{profileId:i.profileId,expectedRevision:i.revision,id:t,command:e}}function pf(i){return Object.freeze({getState:async()=>{let e=await i.getView();return{layout:e.room.layout,owned:e.room.owned,revision:e.revision,profileId:e.profileId,...e.room.displayTheme?{displayTheme:e.room.displayTheme,displayThemes:e.room.displayThemes}:{}}},commit:async(e,t,n,s)=>{let r=await i.getView();if(r.profileId!==n||r.revision!==s)throw Error("STALE_REVISION");let o=await i.dispatch(ga(r,{type:"room",layoutRevision:t,command:e}));return{layout:o.room.layout,owned:o.room.owned,revision:o.revision,profileId:o.profileId,...o.room.displayTheme?{displayTheme:o.room.displayTheme,displayThemes:o.room.displayThemes}:{}}},close:()=>i.close()})}var no={};mi(no,{createRoomLogic:()=>Ys,initialRoom:()=>O_,roomTransition:()=>F_,roomView:()=>B_,validateRoom:()=>U_});var eo={};mi(eo,{DECOR:()=>iu,DEFAULT_GLADE_STYLE:()=>q0,GLADE:()=>ds,GLADE_STYLES:()=>Y0,createPlacementV3:()=>va,decodeLayout:()=>a_,decorGeometry:()=>Z0,decorRect:()=>j0,decorVerdict:()=>r_,encodeLayout:()=>o_,gladeFootprint:()=>J0,isPristine:()=>c_,locationOf:()=>n_,migrateR2:()=>Q0,placementVerdict:()=>s_,readLayout:()=>e_,roomProjection:()=>K0,transition:()=>i_,validateLayout:()=>$0,worldPose:()=>t_});var Qr={};mi(Qr,{DEFAULT_STYLE:()=>T0,FLOOR:()=>A0,FURNITURE:()=>nu,GEOMETRY:()=>xa,STYLES:()=>E0,canonicalYaw:()=>S0,createPlacementV2:()=>ya,decodeLayout:()=>W0,defaultFurniture:()=>R0,encodeLayout:()=>H0,footprint:()=>O0,furnitureGeometry:()=>I0,furnitureRect:()=>D0,furnitureVerdict:()=>V0,initialLayout:()=>U0,isPristine:()=>X0,itemGeometry:()=>v0,localToWorld:()=>C0,migrateR1:()=>B0,overlaps:()=>M0,placementVerdict:()=>k0,readLayout:()=>z0,supportGeometry:()=>w0,transition:()=>G0,validateLayout:()=>F0,validateOwnership:()=>b0,worldPose:()=>N0,worldSupport:()=>L0,worldToLocal:()=>P0});var tu={};mi(tu,{GEOMETRY:()=>Xs,LAYOUT_VERSION:()=>c0,SCHEMA:()=>l0,canonicalYaw:()=>Ql,createPlacement:()=>_a,decodeLayout:()=>x0,encodeLayout:()=>y0,footprint:()=>d0,initialLayout:()=>h0,itemGeometry:()=>$l,overlaps:()=>f0,placementVerdict:()=>m0,readLayout:()=>_0,supportGeometry:()=>u0,transition:()=>g0,validateLayout:()=>p0,validateOwnership:()=>eu});var mf={schemaVersion:1,layoutVersion:1,style:"designer-gallery",seriesId:"forest-secrets",catalogVersion:1,acceptedArtHead:"e3a0b608f1dc58c6d40d7073a2625a1c4af3e5fb",room:{width:3.6,depth:3,height:2.7},cabinet:{width:1.6,depth:.64,height:2.02,centerX:0,centerZ:-.95},clearance:.02,supports:[{id:"gallery-shelf-1",x:0,y:.28,z:-.95,width:1.44,depth:.52,height:.52},{id:"gallery-shelf-2",x:0,y:.86,z:-.95,width:1.44,depth:.52,height:.52},{id:"gallery-shelf-3",x:0,y:1.44,z:-.95,width:1.44,depth:.52,height:.52}],autoAnchors:[[-.48,0],[0,0],[.48,0]],items:[{catalogId:"forest-fox",assetId:"fox",assetVersion:1,sha256:"e8372a22b2ae5dee8793ef6a4e5effa0c12f318853b2145b8597e218dedf97c1",file:"models/fox/v1.glb",sourceBounds:[[-.5195104707598615,0,-.43835321950434125],[.8636190408210653,1.72,.42000000000000004]],sourcePivot:[.17205428503060194,0,-.009176609752170606],sourceHeight:1.72,height:.36,halfExtentsXZ:[.4020825324363159,.24953128473963412],heightReserve:1.00001},{catalogId:"forest-owl",assetId:"owl",assetVersion:2,sha256:"60197d0da132d85fb4f45fbf327f450b63021e829aa31d112f7f19a45b3227f4",file:"models/owl/v2.glb",sourceBounds:[[-.5555031805054752,0,-.3623940130213229],[.5555031805054752,1.59,.42899766177572407]],sourcePivot:[0,0,.033301824377200584],sourceHeight:1.59,height:.34,halfExtentsXZ:[.34938306950029885,.24887530653995188],heightReserve:1.00001},{catalogId:"forest-mushroom-postman",assetId:"mushroom-postman",assetVersion:2,sha256:"eff720257babd21977be71c8d36004bcb19372d38808151c0a4a32ecedb25707",file:"models/mushroom-postman/v2.glb",sourceBounds:[[-.6117777777777778,0,-.5143804696131746],[.6117777777777778,1.63,.4436397288724339]],sourcePivot:[0,0,-.03537037037037036],sourceHeight:1.63,height:.35,halfExtentsXZ:[.37533379004771644,.2938812265293278],heightReserve:1.00001},{catalogId:"forest-firefly",assetId:"firefly",assetVersion:1,sha256:"5413186cfc83dcbd33c7aadb498c07322d064678e19ece54ab27bb8d9a9dabda",file:"models/firefly/v1.glb",sourceBounds:[[-.6030717657406679,0,-.3718019882945428],[.6030717657406679,1.649,.471]],sourcePivot:[0,0,.049599005852728584],sourceHeight:1.649,height:.37,halfExtentsXZ:[.36572968813867063,.25555942034400936],heightReserve:1.00001},{catalogId:"forest-acorn-turtle",assetId:"acorn-turtle",assetVersion:2,sha256:"535076049fb7ebe02801c4b07f9a2ef67e843710f3ea94a5e72a03f1c1d603d5",file:"models/acorn-turtle/v2.glb",sourceBounds:[[-.56,0,-.69],[.56,1.655798642539257,.7649999999999999]],sourcePivot:[0,0,.03749999999999998],sourceHeight:1.655798642539257,height:.34,halfExtentsXZ:[.3382153745020649,.4393750177683074],heightReserve:1.00001},{catalogId:"forest-moon-deer",assetId:"moon-deer",assetVersion:2,sha256:"14931c45cf56ff2f9ccd97500ba0839d358a850ef4932b4622e24b4b82f39ace",file:"models/moon-deer/v2.glb",sourceBounds:[[-.5537021951902966,0,-.473],[.5537021951902966,1.74,.45572653955421977]],sourcePivot:[0,0,-.008636730222890104],sourceHeight:1.74,height:.42,halfExtentsXZ:[.31822965240821643,.26688544240063783],heightReserve:1.00001}]};function _a(i=mf,{mixed:e=!1}={}){let t=P=>{if(P&&typeof P=="object"&&!Object.isFrozen(P)){Object.freeze(P);for(let V of Object.values(P))t(V)}return P},n=t(structuredClone(i)),s=1,r=1,o=new Map(n.items.map(P=>[P.catalogId,P])),a=new Map(n.supports.map(P=>[P.id,P])),l=P=>{throw Error(P)},c=(P,V)=>{P||l(V)},u=(P,V)=>P&&typeof P=="object"&&!Array.isArray(P)&&Object.keys(P).length===V.length&&V.every(Q=>Object.hasOwn(P,Q)),h=(P,V)=>JSON.stringify(P)===JSON.stringify(V),d=P=>structuredClone(P),f=P=>Number.isSafeInteger(P)&&P>=0,_=Math.PI*2,g=1e-9,m=n.clearance;function p(P){let V=o.get(P);return V||l("UNKNOWN_CATALOG"),V}function b(P){let V=a.get(P);return V||l("UNKNOWN_SUPPORT"),V}function T(P){c(Number.isFinite(P)&&Math.abs(P)<=1e6,"INVALID_YAW");let V=(P%_+_)%_;return Math.abs(V-_)<g||V<g?0:V}function S(P){c(u(P,["source","items"])&&Array.isArray(P.items),"INVALID_OWNERSHIP");let V=P.source;if(V===null)return c(!P.items.length,"INVALID_OWNERSHIP"),P;c(u(V,["sessionId","seriesId","catalogVersion","revision"])&&typeof V.sessionId=="string"&&/^forest-[a-zA-Z0-9-]{1,73}$/.test(V.sessionId)&&V.seriesId===n.seriesId&&V.catalogVersion===n.catalogVersion&&f(V.revision),"INVALID_OWNERSHIP");let Q=new Set,de="toy:"+V.sessionId+":";for(let w of P.items)c(u(w,["instanceId","catalogId","catalogVersion"])&&typeof w.instanceId=="string"&&w.instanceId.startsWith(de)&&/^[1-9][0-9]*$/.test(w.instanceId.slice(de.length))&&Number.isSafeInteger(Number(w.instanceId.slice(de.length)))&&!Q.has(w.instanceId)&&o.has(w.catalogId)&&w.catalogVersion===(e?o.get(w.catalogId).catalogVersion??n.catalogVersion:V.catalogVersion),"INVALID_OWNED_ITEM"),Q.add(w.instanceId);return P}function v(P){return{sessionId:P.sessionId,seriesId:P.seriesId,catalogVersion:P.catalogVersion}}let E=P=>new Map(P.items.map(V=>[V.instanceId,V]));function y(P){return S(P),P.source===null?null:{schema:s,layoutVersion:r,source:v(P.source),sourceRevision:P.source.revision,revision:0,placements:[]}}function M(P,V){let Q=p(P),de=b(V.supportId),[w,z]=Q.halfExtentsXZ.map(Je=>Je*Q.height),Z=Math.cos(V.yaw),ge=Math.sin(V.yaw),le=[[Z,-ge],[ge,Z]],ye=[Math.abs(Z)*w+Math.abs(ge)*z,Math.abs(ge)*w+Math.abs(Z)*z];return{support:de,center:[V.x,V.z],half:[w,z],axes:le,extent:ye,height:Q.height*Q.heightReserve}}function A(P,V){let Q=[V.center[0]-P.center[0],V.center[1]-P.center[1]],de=(z,Z)=>z[0]*Z[0]+z[1]*Z[1],w=(z,Z)=>z.axes.reduce((ge,le,ye)=>ge+(z.half[ye]+m/2)*Math.abs(de(le,Z)),0);return[...P.axes,...V.axes].every(z=>Math.abs(de(Q,z))<w(P,z)+w(V,z)-g)}function C(P,V,Q){c(u(P,["instanceId","supportId","x","z","yaw"])&&typeof P.instanceId=="string"&&V.has(P.instanceId),"UNOWNED_INSTANCE"),c(typeof P.supportId=="string"&&a.has(P.supportId),"UNKNOWN_SUPPORT"),c([P.x,P.z,P.yaw].every(Number.isFinite)&&Math.abs(P.x)<=10&&Math.abs(P.z)<=10&&P.yaw>=0&&P.yaw<_,"INVALID_POSE");let de=M(V.get(P.instanceId).catalogId,P),w=de.support;c(Math.abs(P.x)+de.extent[0]+m<=w.width/2+g&&Math.abs(P.z)+de.extent[1]+m<=w.depth/2+g&&de.height+m<=w.height+g,"OUTSIDE_SUPPORT");for(let z of Q)z.instanceId!==P.instanceId&&z.supportId===P.supportId&&c(!A(de,M(V.get(z.instanceId).catalogId,z)),"OVERLAP");return P}function N(P,V){S(V),c(P!==null&&u(P,["schema","layoutVersion","source","sourceRevision","revision","placements"])&&P.schema===s&&P.layoutVersion===r&&f(P.sourceRevision)&&f(P.revision)&&Array.isArray(P.placements),"INVALID_LAYOUT"),c(V.source!==null,"SOURCE_MISSING"),c(u(P.source,["sessionId","seriesId","catalogVersion"])&&Object.entries(v(V.source)).every(([z,Z])=>P.source[z]===Z),"SOURCE_CHANGED"),c(P.sourceRevision<=V.source.revision,"SOURCE_ROLLBACK");let Q=E(V),de=new Set,w=[];for(let z of P.placements)c(z&&typeof z.instanceId=="string"&&!de.has(z.instanceId),"DUPLICATE_PLACEMENT"),C(z,Q,w),de.add(z.instanceId),w.push(z);return P}function U(P,V,Q){try{N(P,V);let de={instanceId:Q.instanceId,supportId:Q.supportId,x:Q.x,z:Q.z,yaw:T(Q.yaw)};return C(de,E(V),P.placements),{valid:!0,pose:de}}catch(de){return{valid:!1,reason:de.message}}}let X=P=>Math.round(P*1e6)/1e6;function B(P){let V=n.autoAnchors.map(([Q,de])=>[Q,de]);for(let Q=-P.depth/2+m;Q<=P.depth/2-m+g;Q+=.06)for(let de=-P.width/2+m;de<=P.width/2-m+g;de+=.06)V.push([X(de),X(Q)]);return V}let $=new Map(n.supports.map(P=>[P.id,B(P)]));function ee(P,V,Q){N(P,V),c(Q&&typeof Q.type=="string","INVALID_COMMAND");let de=E(V),w=d(P.placements);if(Q.type==="place"){c(u(Q,["type","instanceId","supportId","x","z","yaw"]),"INVALID_COMMAND");let Z={instanceId:Q.instanceId,supportId:Q.supportId,x:Q.x,z:Q.z,yaw:T(Q.yaw)};C(Z,de,w);let ge=w.findIndex(le=>le.instanceId===Z.instanceId);ge<0?w.push(Z):w[ge]=Z}else if(Q.type==="store")c(u(Q,["type","instanceId"])&&de.has(Q.instanceId),"UNOWNED_INSTANCE"),w=w.filter(Z=>Z.instanceId!==Q.instanceId);else if(Q.type==="auto"){c(u(Q,["type"]),"INVALID_COMMAND");let Z=new Set(w.map(le=>le.instanceId)),ge=new Set;for(let le of V.items){if(Z.has(le.instanceId)||ge.has(le.catalogId))continue;let ye=null;for(let Je of[0,1]){for(let we of n.supports){let Ke=$.get(we.id),tt=Je===0?Ke.slice(0,n.autoAnchors.length):Ke.slice(n.autoAnchors.length);for(let[Fe,gt]of tt){for(let O of[0,Math.PI/2]){let ne={instanceId:le.instanceId,supportId:we.id,x:Fe,z:gt,yaw:O};try{C(ne,de,w),ye=ne;break}catch(he){if(!["OUTSIDE_SUPPORT","OVERLAP"].includes(he.message))throw he}}if(ye)break}if(ye)break}if(ye)break}ye?(w.push(ye),Z.add(le.instanceId)):ge.add(le.catalogId)}}else l("INVALID_COMMAND");if(h(w,P.placements))return P;c(Number.isSafeInteger(P.revision+1),"REVISION_EXHAUSTED");let z={...P,sourceRevision:V.source.revision,revision:P.revision+1,placements:w};return N(z,V)}function R(P,V){return S(V),P===void 0?y(V):N(P,V)}function k(P,V){return JSON.stringify(N(P,V))}function H(P,V){c(typeof P=="string"&&P.length<=1e5,"INVALID_LAYOUT_JSON");let Q;try{Q=JSON.parse(P)}catch{l("INVALID_LAYOUT_JSON")}return N(Q,V)}return Object.freeze({LAYOUT_VERSION:r,GEOMETRY:n,SCHEMA:s,itemGeometry:p,supportGeometry:b,canonicalYaw:T,validateOwnership:S,initialLayout:y,footprint:M,overlaps:A,validateLayout:N,placementVerdict:U,transition:ee,readLayout:R,encodeLayout:k,decodeLayout:H})}var{LAYOUT_VERSION:c0,GEOMETRY:Xs,SCHEMA:l0,itemGeometry:$l,supportGeometry:u0,canonicalYaw:Ql,validateOwnership:eu,initialLayout:h0,footprint:d0,overlaps:f0,validateLayout:p0,placementVerdict:m0,transition:g0,readLayout:_0,encodeLayout:y0,decodeLayout:x0}=_a();function ya(i=tu){let{GEOMETRY:e,itemGeometry:t,canonicalYaw:n,validateOwnership:s,overlaps:r,footprint:o,validateLayout:a}=i,l=O=>{if(O&&typeof O=="object"&&!Object.isFrozen(O)){Object.freeze(O);for(let ne of Object.values(O))l(ne)}return O},c=l({walls:["ivory","rose","lavender"],floor:["stone","oak","walnut"],display:["champagne","rose","plum"],light:["studio","warm","evening"]}),u=l({walls:"ivory",floor:"stone",display:"champagne",light:"studio"}),h=l([{id:"cabinet",name:"\u0412\u0438\u0442\u0440\u0438\u043D\u0430",width:1.64,depth:.72,height:2.04,x:0,z:-.95,yaw:0},{id:"console",name:"\u041A\u043E\u043D\u0441\u043E\u043B\u044C",width:.8,depth:.52,height:.76,x:1.27,z:-.82,yaw:0},{id:"pedestal",name:"\u041F\u043E\u0441\u0442\u0430\u043C\u0435\u043D\u0442",width:.48,depth:.48,height:.52,x:0,z:.82,yaw:0},{id:"lamp",name:"\u0422\u043E\u0440\u0448\u0435\u0440",width:.56,depth:.56,height:1.66,x:-1.24,z:-.68,yaw:0},{id:"pouffe",name:"\u041F\u0443\u0444",width:.6,depth:.6,height:.43,x:1.14,z:.61,yaw:0},{id:"plant",name:"\u0420\u0430\u0441\u0442\u0435\u043D\u0438\u0435",width:.56,depth:.56,height:.8,x:-1.27,z:.74,yaw:0}]),d=l({minX:-1.7,maxX:1.76,minZ:-1.36,maxZ:1.46}),f=l({...e,layoutVersion:2,schemaVersion:2,supports:[...e.supports.map(O=>({...O,x:0,z:0,parentId:"cabinet",name:"\u0412\u0438\u0442\u0440\u0438\u043D\u0430 \xB7 "+{"gallery-shelf-1":"\u043D\u0438\u0436\u043D\u044F\u044F","gallery-shelf-2":"\u0441\u0440\u0435\u0434\u043D\u044F\u044F","gallery-shelf-3":"\u0432\u0435\u0440\u0445\u043D\u044F\u044F"}[O.id]})),{id:"console-top",parentId:"console",name:"\u041A\u043E\u043D\u0441\u043E\u043B\u044C",x:0,z:0,y:.76,width:.74,depth:.46,height:.68},{id:"pedestal-top",parentId:"pedestal",name:"\u041F\u043E\u0441\u0442\u0430\u043C\u0435\u043D\u0442",x:0,z:0,y:.52,width:.43,depth:.43,height:.68}]}),_=new Map(h.map(O=>[O.id,O])),g=new Map(f.supports.map(O=>[O.id,O])),m=O=>{throw Error(O)},p=(O,ne)=>{O||m(ne)},b=(O,ne)=>O&&typeof O=="object"&&!Array.isArray(O)&&Object.keys(O).length===ne.length&&ne.every(he=>Object.hasOwn(O,he)),T=(O,ne)=>JSON.stringify(O)===JSON.stringify(ne),S=O=>structuredClone(O),v=O=>Number.isSafeInteger(O)&&O>=0,E=Math.PI*2,y=f.clearance,M=1e-8,A=O=>O?{sessionId:O.sessionId,seriesId:O.seriesId,catalogVersion:O.catalogVersion}:null,C=O=>new Map(O.items.map(ne=>[ne.instanceId,ne])),N=O=>[O.x,O.z,O.yaw].every(Number.isFinite)&&Math.abs(O.x)<=10&&Math.abs(O.z)<=10&&O.yaw>=0&&O.yaw<E;function U(O){let ne=g.get(O);return ne||m("UNKNOWN_SUPPORT"),ne}function X(O){let ne=_.get(O);return ne||m("UNKNOWN_FURNITURE"),ne}function B(){return h.map(({id:O,x:ne,z:he,yaw:Re})=>({id:O,x:ne,z:he,yaw:Re}))}function $(O,ne,he){let Re=Math.cos(O.yaw),L=Math.sin(O.yaw);return{x:O.x+Re*ne+L*he,z:O.z-L*ne+Re*he}}function ee(O,ne,he){let Re=ne-O.x,L=he-O.z,j=Math.cos(O.yaw),Ee=Math.sin(O.yaw);return{x:j*Re-Ee*L,z:Ee*Re+j*L}}function R(O,ne){let he=U(ne),Re=O.furniture.find(L=>L.id===he.parentId);return p(Re,"MISSING_PARENT"),{...he,...$(Re,he.x,he.z),yaw:Re.yaw}}function k(O,ne){let he=R(O,ne.supportId);return{...$(he,ne.x,ne.z),y:he.y,yaw:n(he.yaw+ne.yaw)}}function H(O){let ne=X(O.id),he=ne.width/2,Re=ne.depth/2,L=Math.cos(O.yaw),j=Math.sin(O.yaw);return{center:[O.x,O.z],half:[he,Re],axes:[[L,-j],[j,L]],extent:[Math.abs(L)*he+Math.abs(j)*Re,Math.abs(j)*he+Math.abs(L)*Re]}}function P(O,ne){p(b(O,["id","x","z","yaw"])&&_.has(O.id)&&N(O),"INVALID_FURNITURE");let he=H(O),[Re,L]=he.extent;p(O.x-Re-y>=d.minX-M&&O.x+Re+y<=d.maxX+M&&O.z-L-y>=d.minZ-M&&O.z+L+y<=d.maxZ+M,"FLOOR_BOUNDARY");for(let j of ne)j.id!==O.id&&p(!r(he,H(j)),"FURNITURE_OVERLAP");return O}function V(O,ne){return{...o(O,{...ne,supportId:e.supports[0].id}),support:U(ne.supportId)}}function Q(O,ne,he){p(b(O,["instanceId","supportId","x","z","yaw"])&&ne.has(O.instanceId),"UNOWNED_INSTANCE"),p(N(O),"INVALID_POSE");let Re=V(ne.get(O.instanceId).catalogId,O),L=Re.support;p(Math.abs(O.x)+Re.extent[0]+y<=L.width/2+M&&Math.abs(O.z)+Re.extent[1]+y<=L.depth/2+M&&Re.height+y<=L.height+M,"OUTSIDE_SUPPORT");for(let j of he)j.instanceId!==O.instanceId&&j.supportId===O.supportId&&p(!r(Re,V(ne.get(j.instanceId).catalogId,j)),"OVERLAP");return O}function de(O){return s(O),{schema:2,layoutVersion:2,source:A(O.source),sourceRevision:O.source?.revision??null,revision:0,placements:[],furniture:B(),style:S(u)}}function w(O,ne){s(ne),p(b(O,["schema","layoutVersion","source","sourceRevision","revision","placements","furniture","style"])&&O.schema===2&&O.layoutVersion===2&&v(O.revision)&&Array.isArray(O.placements)&&Array.isArray(O.furniture)&&O.furniture.length===h.length,"INVALID_LAYOUT"),ne.source===null?p(O.source===null&&O.sourceRevision===null&&O.placements.length===0,"SOURCE_MISSING"):(p(b(O.source,["sessionId","seriesId","catalogVersion"])&&Object.entries(A(ne.source)).every(([Ae,W])=>O.source[Ae]===W),"SOURCE_CHANGED"),p(v(O.sourceRevision)&&O.sourceRevision<=ne.source.revision,"SOURCE_ROLLBACK")),p(b(O.style,Object.keys(c))&&Object.entries(O.style).every(([Ae,W])=>c[Ae].includes(W)),"INVALID_STYLE");let he=new Set,Re=[];for(let Ae of O.furniture)p(Ae&&!he.has(Ae.id),"DUPLICATE_FURNITURE"),P(Ae,Re),he.add(Ae.id),Re.push(Ae);let L=C(ne),j=new Set,Ee=[];for(let Ae of O.placements)p(Ae&&!j.has(Ae.instanceId),"DUPLICATE_PLACEMENT"),Q(Ae,L,Ee),j.add(Ae.instanceId),Ee.push(Ae);return O}function z(O,ne){return O===void 0?w(de(ne),ne):(a(O,ne),w({...de(ne),sourceRevision:O.sourceRevision,revision:O.revision,placements:S(O.placements)},ne))}function Z(O,ne,he){return O===void 0?z(he,ne):O?.source===null&&ne.source!==null?(w(O,{source:null,items:[]}),p(Number.isSafeInteger(O.revision+1),"REVISION_EXHAUSTED"),w({...O,source:A(ne.source),sourceRevision:ne.source.revision,revision:O.revision+1},ne)):w(O,ne)}function ge(O,ne,he){try{w(O,ne);let Re={instanceId:he.instanceId,supportId:he.supportId,x:he.x,z:he.z,yaw:n(he.yaw)};return{valid:!0,pose:Q(Re,C(ne),O.placements)}}catch(Re){return{valid:!1,reason:Re.message}}}function le(O,ne,he){try{w(O,ne);let Re={id:he.id,x:he.x,z:he.z,yaw:n(he.yaw)};return{valid:!0,pose:P(Re,O.furniture)}}catch(Re){return{valid:!1,reason:Re.message}}}let ye=O=>Math.round(O*1e6)/1e6,Je=O=>{let ne=O.parentId==="cabinet"?e.autoAnchors.map(he=>[...he]):[[0,0]];for(let he=-O.depth/2+y;he<=O.depth/2-y+M;he+=.06)for(let Re=-O.width/2+y;Re<=O.width/2-y+M;Re+=.06)ne.push([ye(Re),ye(he)]);return ne},we=new Map(f.supports.map(O=>[O.id,Je(O)]));function Ke(O,ne,he){w(O,ne),p(he&&typeof he.type=="string","INVALID_COMMAND");let Re=C(ne),L=S(O.placements),j=S(O.furniture),Ee=S(O.style);if(he.type==="place"){p(b(he,["type","instanceId","supportId","x","z","yaw"]),"INVALID_COMMAND");let Ae={instanceId:he.instanceId,supportId:he.supportId,x:he.x,z:he.z,yaw:n(he.yaw)};Q(Ae,Re,L);let W=L.findIndex(qe=>qe.instanceId===Ae.instanceId);W<0?L.push(Ae):L[W]=Ae}else if(he.type==="store")p(b(he,["type","instanceId"])&&Re.has(he.instanceId),"UNOWNED_INSTANCE"),L=L.filter(Ae=>Ae.instanceId!==he.instanceId);else if(he.type==="furniture"){p(b(he,["type","id","x","z","yaw"]),"INVALID_COMMAND");let Ae={id:he.id,x:he.x,z:he.z,yaw:n(he.yaw)};P(Ae,j),j[j.findIndex(W=>W.id===Ae.id)]=Ae}else if(he.type==="style")p(b(he,["type","key","value"])&&Object.hasOwn(c,he.key)&&c[he.key].includes(he.value),"INVALID_STYLE"),Ee[he.key]=he.value;else if(he.type==="auto"){p(b(he,["type"]),"INVALID_COMMAND");let Ae=new Set(L.map(qe=>qe.instanceId)),W=new Set;for(let qe of ne.items){if(Ae.has(qe.instanceId)||W.has(qe.catalogId))continue;let _e=null;e:for(let $e of[0,1])for(let ve of f.supports){let xt=ve.parentId==="cabinet"?3:1,Oe=we.get(ve.id);for(let[He,D]of $e===0?Oe.slice(0,xt):Oe.slice(xt))for(let x of[0,Math.PI/2]){let F={instanceId:qe.instanceId,supportId:ve.id,x:He,z:D,yaw:x};try{Q(F,Re,L),_e=F;break e}catch(J){if(!["OUTSIDE_SUPPORT","OVERLAP"].includes(J.message))throw J}}}_e?(L.push(_e),Ae.add(qe.instanceId)):W.add(qe.catalogId)}}else m("INVALID_COMMAND");return T(L,O.placements)&&T(j,O.furniture)&&T(Ee,O.style)?O:(p(Number.isSafeInteger(O.revision+1),"REVISION_EXHAUSTED"),w({...O,sourceRevision:ne.source?.revision??null,revision:O.revision+1,placements:L,furniture:j,style:Ee},ne))}function tt(O,ne){return JSON.stringify(w(O,ne))}function Fe(O,ne){p(typeof O=="string"&&O.length<=1e5,"INVALID_LAYOUT_JSON");let he;try{he=JSON.parse(O)}catch{m("INVALID_LAYOUT_JSON")}return he?.schema===1?z(he,ne):w(he,ne)}function gt(O,ne){return O.revision===0&&T(O,de(ne))}return Object.freeze({itemGeometry:t,canonicalYaw:n,validateOwnership:s,overlaps:r,STYLES:c,DEFAULT_STYLE:u,FURNITURE:h,FLOOR:d,GEOMETRY:f,supportGeometry:U,furnitureGeometry:X,defaultFurniture:B,localToWorld:$,worldToLocal:ee,worldSupport:R,worldPose:k,furnitureRect:H,footprint:V,initialLayout:de,validateLayout:w,migrateR1:z,readLayout:Z,placementVerdict:ge,furnitureVerdict:le,transition:Ke,encodeLayout:tt,decodeLayout:Fe,isPristine:gt})}var{itemGeometry:v0,canonicalYaw:S0,validateOwnership:b0,overlaps:M0,STYLES:E0,DEFAULT_STYLE:T0,FURNITURE:nu,FLOOR:A0,GEOMETRY:xa,supportGeometry:w0,furnitureGeometry:I0,defaultFurniture:R0,localToWorld:C0,worldToLocal:P0,worldSupport:L0,worldPose:N0,furnitureRect:D0,footprint:O0,initialLayout:U0,validateLayout:F0,migrateR1:B0,readLayout:z0,placementVerdict:k0,furnitureVerdict:V0,transition:G0,encodeLayout:H0,decodeLayout:W0,isPristine:X0}=ya();function va(i=Qr){let e=Object.freeze({id:"forest-glade",name:"\u041B\u0435\u0441\u043D\u043E\u0439 \u0443\u0433\u043E\u043B\u043E\u043A",width:1.8,depth:1.28,y:.18,height:.8}),t=Object.freeze([Object.freeze({id:"log",name:"\u041B\u0435\u0441\u043D\u043E\u0435 \u0431\u0440\u0451\u0432\u043D\u044B\u0448\u043A\u043E",width:.34,depth:.16,height:.17,x:-.6,z:-.43,yaw:0}),Object.freeze({id:"mushrooms",name:"\u0413\u0440\u0438\u0431\u043D\u0430\u044F \u0441\u0435\u043C\u0435\u0439\u043A\u0430",width:.24,depth:.22,height:.25,x:.53,z:-.43,yaw:0}),Object.freeze({id:"lantern",name:"\u041B\u0435\u0441\u043D\u043E\u0439 \u0444\u043E\u043D\u0430\u0440\u0438\u043A",width:.18,depth:.18,height:.32,x:0,z:-.48,yaw:0})]),n=Object.freeze({light:Object.freeze(["day","golden","twilight"]),background:Object.freeze(["mist","woodland","night"])}),s=Object.freeze({light:"day",background:"mist"}),r=i.GEOMETRY.clearance,o=1e-8,a=Math.PI*2,l=new Map(t.map(w=>[w.id,w])),c=w=>{throw Error(w)},u=(w,z)=>{w||c(z)},h=(w,z)=>w&&typeof w=="object"&&!Array.isArray(w)&&Object.keys(w).length===z.length&&z.every(Z=>Object.hasOwn(w,Z)),d=(w,z)=>JSON.stringify(w)===JSON.stringify(z),f=w=>structuredClone(w),_=["schema","layoutVersion","source","sourceRevision","revision","placements","furniture","style"],g=w=>w.supportId===e.id,m=w=>[w.x,w.z,w.yaw].every(Number.isFinite)&&Math.abs(w.x)<=10&&Math.abs(w.z)<=10&&w.yaw>=0&&w.yaw<a,p=()=>t.map(({id:w,x:z,z:Z,yaw:ge})=>({id:w,x:z,z:Z,yaw:ge}));function b(w){return{schema:2,layoutVersion:2,source:w.source,sourceRevision:w.sourceRevision,revision:w.revision,placements:w.placements.filter(z=>!g(z)),furniture:w.furniture,style:w.style}}function T(w){let z=l.get(w);return u(z,"UNKNOWN_DECOR"),z}function S(w){let z=T(w.id),Z=z.width/2,ge=z.depth/2,le=Math.cos(w.yaw),ye=Math.sin(w.yaw);return{center:[w.x,w.z],half:[Z,ge],axes:[[le,-ye],[ye,le]],extent:[Math.abs(le)*Z+Math.abs(ye)*ge,Math.abs(ye)*Z+Math.abs(le)*ge],height:z.height}}function v(w,z){return{...i.footprint(w,{...z,supportId:i.GEOMETRY.supports[0].id}),support:e}}function E(w){u(Math.abs(w.center[0])+w.extent[0]+r<=e.width/2+o&&Math.abs(w.center[1])+w.extent[1]+r<=e.depth/2+o&&w.height+r<=e.height+o,"OUTSIDE_GLADE")}function y(w,z,Z,ge){u(h(w,["id","x","z","yaw"])&&l.has(w.id)&&m(w),"INVALID_DECOR");let le=S(w);E(le);for(let ye of z)ye.id!==w.id&&u(!i.overlaps(le,S(ye)),"DECOR_OVERLAP");for(let ye of Z)g(ye)&&u(!i.overlaps(le,v(ge.get(ye.instanceId).catalogId,ye)),"DECOR_TOY_OVERLAP");return w}function M(w,z,Z,ge){u(h(w,["instanceId","supportId","x","z","yaw"])&&z.has(w.instanceId),"UNOWNED_INSTANCE"),u(g(w)&&m(w),"INVALID_POSE");let le=v(z.get(w.instanceId).catalogId,w);E(le);for(let ye of Z)ye.instanceId!==w.instanceId&&g(ye)&&u(!i.overlaps(le,v(z.get(ye.instanceId).catalogId,ye)),"OVERLAP");for(let ye of ge)u(!i.overlaps(le,S(ye)),"DECOR_TOY_OVERLAP");return w}let A=w=>new Map(w.items.map(z=>[z.instanceId,z]));function C(w,z){i.validateOwnership(z),u(h(w,[..._,"decor","gladeStyle"])&&w.schema===3&&w.layoutVersion===3&&Array.isArray(w.placements)&&Array.isArray(w.decor)&&w.decor.length===t.length,"INVALID_LAYOUT");let Z=new Set;for(let we of w.placements)u(we&&typeof we.instanceId=="string"&&!Z.has(we.instanceId),"DUPLICATE_PLACEMENT"),Z.add(we.instanceId);i.validateLayout(b(w),z),u(h(w.gladeStyle,Object.keys(n))&&Object.entries(w.gladeStyle).every(([we,Ke])=>n[we].includes(Ke)),"INVALID_GLADE_STYLE");let ge=A(z),le=[],ye=new Set,Je=[];for(let we of w.decor)u(we&&!ye.has(we.id),"DUPLICATE_DECOR"),y(we,le,[],ge),ye.add(we.id),le.push(we);for(let we of w.placements)g(we)&&(M(we,ge,Je,w.decor),Je.push(we));return w}function N(w,z){return i.validateLayout(w,z),C({...f(w),schema:3,layoutVersion:3,decor:p(),gladeStyle:f(s)},z)}function U(w,z,Z,ge){if(w===void 0)return N(i.readLayout(Z,z,ge),z);if(w?.source===null&&z.source!==null){C(w,{source:null,items:[]});let le=i.readLayout(b(w),z);return C({...w,source:le.source,sourceRevision:le.sourceRevision,revision:le.revision},z)}return C(w,z)}function X(w,z){return g(z)?{x:z.x,y:e.y,z:z.z,yaw:z.yaw}:i.worldPose(b(w),z)}function B(w,z){let Z=w.placements.find(ge=>ge.instanceId===z);return Z?g(Z)?"glade":"room":"storage"}let $=w=>({instanceId:w.instanceId,supportId:w.supportId,x:w.x,z:w.z,yaw:i.canonicalYaw(w.yaw)}),ee=(w,z,Z)=>{let ge=w.findIndex(le=>le[Z]===z[Z]);ge<0?w.push(z):w[ge]=z},R=(()=>{let w=[];for(let z of[-.12,.34])for(let Z of[-.52,0,.52])w.push([Z,z]);for(let z=-e.depth/2+r;z<=e.depth/2-r+o;z+=.06)for(let Z=-e.width/2+r;Z<=e.width/2-r+o;Z+=.06)w.push([Math.round(Z*1e6)/1e6,Math.round(z*1e6)/1e6]);return w})();function k(w,z,Z){C(w,z),u(Z&&typeof Z.type=="string","INVALID_COMMAND");let ge=f(w.placements),le=f(w.furniture),ye=f(w.style),Je=f(w.decor),we=f(w.gladeStyle),Ke=A(z),tt=b(w);if(Z.type==="place"){u(h(Z,["type","instanceId","supportId","x","z","yaw"]),"INVALID_COMMAND");let Fe=$(Z);g(Fe)?M(Fe,Ke,ge,Je):i.transition(tt,z,{type:"place",...Fe}),ee(ge,Fe,"instanceId")}else if(Z.type==="store")u(h(Z,["type","instanceId"])&&Ke.has(Z.instanceId),"UNOWNED_INSTANCE"),ge=ge.filter(Fe=>Fe.instanceId!==Z.instanceId);else if(Z.type==="decor"){u(h(Z,["type","id","x","z","yaw"]),"INVALID_COMMAND");let Fe={id:Z.id,x:Z.x,z:Z.z,yaw:i.canonicalYaw(Z.yaw)};y(Fe,Je,ge,Ke),ee(Je,Fe,"id")}else if(Z.type==="glade-style")u(h(Z,["type","key","value"])&&Object.hasOwn(n,Z.key)&&n[Z.key].includes(Z.value),"INVALID_GLADE_STYLE"),we[Z.key]=Z.value;else if(Z.type==="furniture"||Z.type==="style"){let Fe=i.transition(tt,z,Z);le=Fe.furniture,ye=Fe.style}else if(Z.type==="auto")if(u(h(Z,["type","target"])&&["room","glade"].includes(Z.target),"INVALID_COMMAND"),Z.target==="room"){let Fe=new Set(ge.filter(g).map(ne=>ne.instanceId)),gt=i.transition(tt,{source:z.source,items:z.items.filter(ne=>!Fe.has(ne.instanceId))},{type:"auto"}),O=new Set(ge.map(ne=>ne.instanceId));ge.push(...gt.placements.filter(ne=>!O.has(ne.instanceId)))}else{let Fe=new Set(ge.map(O=>O.instanceId)),gt=new Set;for(let O of z.items){if(Fe.has(O.instanceId)||gt.has(O.catalogId))continue;let ne=null;e:for(let[he,Re]of R)for(let L of[0,Math.PI/2]){let j={instanceId:O.instanceId,supportId:e.id,x:he,z:Re,yaw:L};try{M(j,Ke,ge,Je),ne=j;break e}catch(Ee){if(!["OUTSIDE_GLADE","OVERLAP","DECOR_TOY_OVERLAP"].includes(Ee.message))throw Ee}}ne?(ge.push(ne),Fe.add(O.instanceId)):gt.add(O.catalogId)}}else c("INVALID_COMMAND");return d([ge,le,ye,Je,we],[w.placements,w.furniture,w.style,w.decor,w.gladeStyle])?w:(u(Number.isSafeInteger(w.revision+1),"REVISION_EXHAUSTED"),C({...w,revision:w.revision+1,sourceRevision:z.source?.revision??null,placements:ge,furniture:le,style:ye,decor:Je,gladeStyle:we},z))}function H(w,z,Z){try{let ge=$(Z);return k(w,z,{type:"place",...ge}),{valid:!0,pose:ge}}catch(ge){return{valid:!1,reason:ge.message}}}function P(w,z,Z){try{let ge={id:Z.id,x:Z.x,z:Z.z,yaw:i.canonicalYaw(Z.yaw)};return k(w,z,{type:"decor",...ge}),{valid:!0,pose:ge}}catch(ge){return{valid:!1,reason:ge.message}}}function V(w,z){return JSON.stringify(C(w,z))}function Q(w,z){u(typeof w=="string"&&w.length<=1e5,"INVALID_LAYOUT_JSON");let Z;try{Z=JSON.parse(w)}catch{c("INVALID_LAYOUT_JSON")}return C(Z,z)}function de(w,z){return w.revision===0&&d(w,U(void 0,z))}return Object.freeze({GLADE:e,DECOR:t,GLADE_STYLES:n,DEFAULT_GLADE_STYLE:s,roomProjection:b,decorGeometry:T,decorRect:S,gladeFootprint:v,validateLayout:C,migrateR2:N,readLayout:U,worldPose:X,locationOf:B,transition:k,placementVerdict:H,decorVerdict:P,encodeLayout:V,decodeLayout:Q,isPristine:de})}var{GLADE:ds,DECOR:iu,GLADE_STYLES:Y0,DEFAULT_GLADE_STYLE:q0,roomProjection:K0,decorGeometry:Z0,decorRect:j0,gladeFootprint:J0,validateLayout:$0,migrateR2:Q0,readLayout:e_,worldPose:t_,locationOf:n_,transition:i_,placementVerdict:s_,decorVerdict:r_,encodeLayout:o_,decodeLayout:a_,isPristine:c_}=va();function Sa(i){let e=_a({...Xs,items:[...Xs.items,...i.extraGeometry()]},{mixed:!0}),t=ya(e),n=va(t);return Object.freeze({first:e,second:t,third:n})}var ba=Object.freeze({id:"forest-secrets",version:1,name:"\u041B\u0435\u0441\u043D\u044B\u0435 \u0441\u0435\u043A\u0440\u0435\u0442\u044B",status:"trial",palette:["#f5ebe1","#b7aacf","#b98d70","#d7c6a9"],displayTheme:"\u041B\u0435\u0441\u043D\u0430\u044F \u043F\u043E\u043B\u044F\u043D\u0430 \xB7 \u043B\u0438\u0441\u0442\u044C\u044F \u0438 \u0441\u043E\u0437\u0432\u0435\u0437\u0434\u0438\u044F",packaging:{id:"forest-secrets-carton",version:2,preview:{file:"previews/packaging-v2.png",status:"pending"},source:"original closed series carton",sameForAllItems:!0}}),fs=Object.freeze([{id:"fox",typeId:"forest-fox",name:"\u041B\u0438\u0441\u0451\u043D\u043E\u043A",short:"\u041B\u0438\u0441\u0451\u043D\u043E\u043A",rarity:"common",material:"\u041F\u043B\u044E\u0448 \xB7 \u0442\u043A\u0430\u043D\u044C \xB7 \u0432\u044B\u0448\u0438\u0432\u043A\u0430",description:"\u041B\u0435\u0441\u043D\u043E\u0439 \u043F\u0443\u0442\u0435\u0448\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u0438\u043A \u0441 \u0448\u0430\u0440\u0444\u0438\u043A\u043E\u043C \u0438 \u043A\u0430\u0440\u043C\u0430\u0448\u043A\u043E\u043C."},{id:"owl",typeId:"forest-owl",name:"\u0421\u043E\u043D\u043D\u044B\u0439 \u0441\u043E\u0432\u0451\u043D\u043E\u043A",short:"\u0421\u043E\u0432\u0451\u043D\u043E\u043A",rarity:"common",material:"\u041F\u043B\u044E\u0448 \xB7 \u0432\u044B\u0448\u0438\u0432\u043A\u0430",description:"\u0421\u043E\u043D\u043D\u044B\u0439 \u0445\u0440\u0430\u043D\u0438\u0442\u0435\u043B\u044C \u0442\u0438\u0445\u043E\u0439 \u043F\u043E\u043B\u044F\u043D\u044B; \u0443\u043A\u0440\u044B\u043B\u0441\u044F \u043A\u0440\u044B\u043B\u044B\u0448\u043A\u0430\u043C\u0438."},{id:"mushroom-postman",typeId:"forest-mushroom-postman",name:"\u0413\u0440\u0438\u0431\u043E\u0447\u0435\u043A-\u043F\u043E\u0447\u0442\u0430\u043B\u044C\u043E\u043D",short:"\u041F\u043E\u0447\u0442\u0430\u043B\u044C\u043E\u043D",rarity:"common",material:"\u041C\u0430\u0442\u043E\u0432\u044B\u0439 \u0432\u0438\u043D\u0438\u043B \xB7 \u0441\u0430\u0442\u0438\u043D",description:"\u041D\u043E\u0441\u0438\u0442 \u043B\u0435\u0441\u043D\u044B\u0435 \u043F\u0438\u0441\u044C\u043C\u0430 \u0432 \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u043E\u0439 \u0441\u0443\u043C\u043A\u0435."},{id:"firefly",typeId:"forest-firefly",name:"\u0414\u0443\u0445 \u0441\u0432\u0435\u0442\u043B\u044F\u0447\u043A\u0430",short:"\u0421\u0432\u0435\u0442\u043B\u044F\u0447\u043E\u043A",rarity:"rare",material:"\u0412\u0438\u043D\u0438\u043B \xB7 \u0441\u0430\u0442\u0438\u043D \xB7 \u044F\u043D\u0442\u0430\u0440\u044C",description:"\u041E\u0441\u0432\u0435\u0449\u0430\u0435\u0442 \u0442\u0440\u043E\u043F\u0438\u043D\u043A\u0443 \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0438\u043C \u0444\u043E\u043D\u0430\u0440\u0438\u043A\u043E\u043C."},{id:"acorn-turtle",typeId:"forest-acorn-turtle",name:"\u0427\u0435\u0440\u0435\u043F\u0430\u0448\u043A\u0430 \u0441 \u0434\u043E\u043C\u0438\u043A\u043E\u043C",short:"\u0427\u0435\u0440\u0435\u043F\u0430\u0448\u043A\u0430",rarity:"ultra",material:"\u0412\u0438\u043D\u0438\u043B \xB7 \u0441\u0430\u0442\u0438\u043D \xB7 \u044F\u043D\u0442\u0430\u0440\u044C",description:"\u041C\u0438\u043D\u0438\u0430\u0442\u044E\u0440\u043D\u044B\u0439 \u0434\u043E\u043C\u0438\u043A-\u0436\u0451\u043B\u0443\u0434\u044C \u043F\u0443\u0442\u0435\u0448\u0435\u0441\u0442\u0432\u0443\u0435\u0442 \u043D\u0430 \u043F\u0430\u043D\u0446\u0438\u0440\u0435."},{id:"moon-deer",typeId:"forest-moon-deer",name:"\u041B\u0443\u043D\u043D\u044B\u0439 \u043E\u043B\u0435\u043D\u044C",short:"\u041B\u0443\u043D\u043D\u044B\u0439 \u043E\u043B\u0435\u043D\u044C",rarity:"secret",material:"\u0412\u0438\u043D\u0438\u043B \xB7 \u0441\u0430\u0442\u0438\u043D \xB7 \u0437\u043E\u043B\u043E\u0442\u0438\u0441\u0442\u044B\u0435 \u0434\u0435\u0442\u0430\u043B\u0438",description:"\u0425\u0440\u0430\u043D\u0438\u0442\u0435\u043B\u044C \u043B\u0443\u043D\u044B \u0441 \u0432\u0435\u0442\u0432\u0438\u0441\u0442\u044B\u043C\u0438 \u0440\u043E\u0433\u0430\u043C\u0438 \u0438 \u043B\u0443\u043D\u043D\u043E\u0439 \u043F\u043E\u0434\u0441\u0442\u0430\u0432\u043A\u043E\u0439."}]),l_=Object.freeze({fox:{sha256:"e8372a22b2ae5dee8793ef6a4e5effa0c12f318853b2145b8597e218dedf97c1",bytes:788876,triangles:22336,materials:3},owl:{sha256:"cabe5c12fdec6152b6ebc6523f0b431429ecd7fe4f799799dd895b33cb3f6bb2",bytes:468268,triangles:13116,materials:3},"mushroom-postman":{sha256:"70c6c4d687216eed6b6174e6f702bda66b7c9b56079f04b3fa8a50d28ec116b9",bytes:655536,triangles:18572,materials:3},firefly:{sha256:"5413186cfc83dcbd33c7aadb498c07322d064678e19ece54ab27bb8d9a9dabda",bytes:706660,triangles:20076,materials:4},"acorn-turtle":{sha256:"bf8d6b4a2cb93d458ac5b67697d66ca1736fc9c1296208ddba6c42543abc07f6",bytes:804484,triangles:22732,materials:4},"moon-deer":{sha256:"349b04d21386a505b5d7d225ba9ba5be13d5482a32d83c47fb2e1f76220a33b6",bytes:762800,triangles:21528,materials:4}}),gf=Object.freeze({owl:{sha256:"60197d0da132d85fb4f45fbf327f450b63021e829aa31d112f7f19a45b3227f4",bytes:516716,triangles:14396,materials:3},"mushroom-postman":{sha256:"eff720257babd21977be71c8d36004bcb19372d38808151c0a4a32ecedb25707",bytes:703212,triangles:19868,materials:3},"acorn-turtle":{sha256:"535076049fb7ebe02801c4b07f9a2ef67e843710f3ea94a5e72a03f1c1d603d5",bytes:852932,triangles:24012,materials:4},"moon-deer":{sha256:"14931c45cf56ff2f9ccd97500ba0839d358a850ef4932b4622e24b4b82f39ace",bytes:841944,triangles:23688,materials:4}}),_f=Object.freeze({...l_,...gf}),su=i=>Object.hasOwn(gf,i)?2:1,oT=Object.freeze({triangles:25e3,bytes:1572864,materials:4,textureSize:1024,bootWithoutModel:1572864,bootWithModel:2621440});function Ma(i,e){eu(i);let t=new Set((e?.placements||[]).map(s=>s.instanceId)),n=fs.map((s,r)=>{let o=i.items.filter(l=>l.catalogId===s.typeId).map(l=>({instanceId:l.instanceId,placed:t.has(l.instanceId)}));if(!o.length)return{key:"locked-"+r,discovered:!1,rarity:s.rarity,name:s.rarity==="secret"?"\u0421\u0435\u043A\u0440\u0435\u0442\u043D\u0430\u044F \u0444\u0438\u0433\u0443\u0440\u043A\u0430":"\u041D\u0435 \u043E\u0442\u043A\u0440\u044B\u0442\u043E",copies:[]};let a=$l(s.typeId);return{key:s.typeId,discovered:!0,catalogId:s.typeId,name:s.name,rarity:s.rarity,material:s.material,description:s.description,assetId:a.assetId,assetVersion:a.assetVersion,copies:o}});return{cards:n,unique:n.filter(s=>s.discovered).length,totalTypes:n.length,totalCopies:i.items.length,displayed:t.size}}var hu={};mi(hu,{CATALOG_VERSION:()=>bn,DB_NAME:()=>vf,FIXTURE_WEIGHTS:()=>Sf,SERIES_ID:()=>tn,TABLE:()=>Aa,assetByCatalogId:()=>to,boxId:()=>w_,core:()=>uu,decodeSession:()=>N_,encodeSession:()=>L_,itemById:()=>bf,newSession:()=>I_,openForestBoxStore:()=>D_,publicOdds:()=>Ef,publicView:()=>P_,selectTicket:()=>Mf,transition:()=>C_,validateSession:()=>R_});var ou={};mi(ou,{CATALOG_VERSION:()=>u_,SERIES_ID:()=>yf,TABLE:()=>Ea,WEIGHT_TOTAL:()=>ps,compileTable:()=>Xi,itemById:()=>f_,publicOdds:()=>m_,randomTicket:()=>gi,selectTicket:()=>ms});var yf="little-friends",u_=1,ps=1e4,h_=["common","rare","ultra","secret"],d_=[{id:"bear",name:"\u041C\u0438\u0448\u043A\u0430",rarity:"common",weight:3e3},{id:"puppy",name:"\u0429\u0435\u043D\u043E\u043A",rarity:"common",weight:3e3},{id:"duckling",name:"\u0423\u0442\u0451\u043D\u043E\u043A",rarity:"rare",weight:2500},{id:"dino",name:"\u0414\u0438\u043D\u043E\u0437\u0430\u0432\u0440\u0438\u043A",rarity:"ultra",weight:1e3},{id:"ginger-cat",name:"\u0420\u044B\u0436\u0438\u0439 \u043A\u043E\u0442\u0451\u043D\u043E\u043A",rarity:"secret",weight:500}];function Xi(i){if(!Array.isArray(i)||!i.length)throw Error("INVALID_ODDS");let e=0,t=new Set,n=i.map(s=>{if(!s||typeof s.id!="string"||!/^[a-z0-9-]+$/.test(s.id)||t.has(s.id)||typeof s.name!="string"||!s.name.trim()||!h_.includes(s.rarity)||!Number.isSafeInteger(s.weight)||s.weight<=0||s.weight>1e4)throw Error("INVALID_ODDS");return t.add(s.id),e+=s.weight,Object.freeze({id:s.id,name:s.name,rarity:s.rarity,weight:s.weight,end:e})});if(e!==1e4)throw Error("INVALID_ODDS_TOTAL");return Object.freeze(n)}var Ea=Xi(d_);function f_(i){let e=Ea.find(t=>t.id===i);if(!e)throw Error("UNKNOWN_CATALOG_ITEM");return e}function ms(i,e=Ea){if(!Number.isInteger(i)||i<0||i>=1e4)throw Error("INVALID_TICKET");let t=e.find(n=>i<n.end);if(!t)throw Error("INVALID_ODDS");return t.id}var ru=4294967296;function p_(){return globalThis.crypto.getRandomValues(new Uint32Array(1))[0]}function gi(i=p_){let e=ru-ru%1e4;for(;;){let t=i();if(!Number.isInteger(t)||t<0||t>=ru)throw Error("INVALID_ENTROPY");if(t<e)return t%1e4}}function m_(i=new Set){return{seriesId:yf,catalogVersion:1,fixture:!0,total:1e4,items:Ea.map(e=>e.rarity==="secret"&&!i.has(e.id)?{name:"\u0421\u0435\u043A\u0440\u0435\u0442\u043D\u0430\u044F \u0444\u0438\u0433\u0443\u0440\u043A\u0430",rarity:e.rarity,weight:e.weight}:{id:e.id,name:e.name,rarity:e.rarity,weight:e.weight})}}var cu={};mi(cu,{SCHEMA_VERSION:()=>au,SLOT_COUNT:()=>gs,boxId:()=>g_,createSessionCore:()=>Yi,decodeSession:()=>b_,encodeSession:()=>S_,newSession:()=>__,publicView:()=>v_,transition:()=>x_,validateSession:()=>y_});var gs=6,au=1;function Yi({SERIES_ID:i,CATALOG_VERSION:e,itemById:t,selectTicket:n,randomTicket:s,publicOdds:r,sessionPrefix:o=""}){let a=["shelf","sealed","carton-open","bag-open","revealed"],l=A=>{throw Error(A)},c=(A,C)=>A!==null&&typeof A=="object"&&!Array.isArray(A)&&Object.keys(A).length===C.length&&C.every(N=>Object.hasOwn(A,N)),u=A=>typeof A=="string"&&/^[a-zA-Z0-9-]{8,80}$/.test(A)&&A.startsWith(o),h=(A,C,N)=>Number.isSafeInteger(A)&&A>=C&&A<=N,d=A=>structuredClone(A),f=(A,C)=>"box:"+A.sessionId+":"+C,_=(A,C)=>"toy:"+A.sessionId+":"+C;function g(A,C,N){let U=A.boxes.length+1;Number.isSafeInteger(U)||l("SERIAL_EXHAUSTED");let X=n(N());A.boxes.push({serial:U,slot:C,itemId:X,stage:"shelf"}),A.slots[C]=U}function m(A=s,C=()=>o+globalThis.crypto.randomUUID()){let N={schema:au,seriesId:i,catalogVersion:e,sessionId:C(),revision:0,slots:Array(gs).fill(null),boxes:[],active:null};u(N.sessionId)||l("INVALID_SESSION_ID");for(let U=0;U<gs;U++)g(N,U,A);return p(N)}function p(A){(!c(A,["schema","seriesId","catalogVersion","sessionId","revision","slots","boxes","active"])||A.schema!==au||A.seriesId!==i||A.catalogVersion!==e||!u(A.sessionId)||!h(A.revision,0,Number.MAX_SAFE_INTEGER)||!Array.isArray(A.slots)||A.slots.length!==gs||!Array.isArray(A.boxes)||A.boxes.length<gs)&&l("INVALID_SAVE");let C=new Set,N=0;for(let U=0;U<A.boxes.length;U++){let X=A.boxes[U];(!c(X,["serial","slot","itemId","stage"])||X.serial!==U+1||!h(X.slot,0,gs-1)||!a.includes(X.stage))&&l("INVALID_BOX"),t(X.itemId)}for(let U=0;U<gs;U++){let X=A.slots[U];if(X===null){N++;continue}(!h(X,1,A.boxes.length)||C.has(X))&&l("INVALID_SLOT");let B=A.boxes[X-1];(B.stage!=="shelf"||B.slot!==U)&&l("INVALID_SLOT"),C.add(X)}for(let U of A.boxes)U.stage==="shelf"!==C.has(U.serial)&&l("ORPHAN_SHELF_BOX");return A.active!==null&&(!h(A.active,1,A.boxes.length)||A.boxes[A.active-1].stage==="shelf")&&l("INVALID_ACTIVE"),(N>1||N===1&&(A.active===null||A.slots[A.boxes[A.active-1].slot]!==null))&&l("INVALID_VACANCY"),A}function b(A,C){typeof C!="string"&&l("UNKNOWN_BOX");let N="box:"+A.sessionId+":";C.startsWith(N)||l("UNKNOWN_BOX");let U=Number(C.slice(N.length));return(!h(U,1,A.boxes.length)||C!==f(A,U))&&l("UNKNOWN_BOX"),U}function T(A,C,N=s){p(A),(!C||typeof C.type!="string")&&l("INVALID_COMMAND");let U=b(A,C.boxId),X=A.boxes[U-1],B=a.indexOf(X.stage),$,ee=()=>$??=d(A),R=()=>{A.active!==U&&l("BOX_NOT_ACTIVE")};switch(C.type){case"acquire":if(B!==0)return A;A.active!==null&&l("ACTIVE_BOX"),ee().boxes[U-1].stage="sealed",$.slots[X.slot]=null,$.active=U;break;case"resume":if(B===0&&l("BOX_NOT_ACQUIRED"),A.active===U)return A;A.active!==null&&l("ACTIVE_BOX"),ee().active=U;break;case"carton":case"bag":case"reveal":case"skip":{B===0&&l("BOX_NOT_ACQUIRED");let k={carton:2,bag:3,reveal:4,skip:4}[C.type];if(B>=k)return A;R(),C.type!=="skip"&&B!==k-1&&l("INVALID_PHASE"),ee().boxes[U-1].stage=a[k];break}case"leave":if(B===0&&l("BOX_NOT_ACQUIRED"),A.active!==U)return A;ee().active=null,$.slots[X.slot]===null&&g($,X.slot,N);break;default:l("INVALID_COMMAND")}return Number.isSafeInteger(A.revision+1)||l("REVISION_EXHAUSTED"),$.revision=A.revision+1,p($)}function S(A,C){let N=t(C.itemId);return{instanceId:_(A,C.serial),sourceBoxId:f(A,C.serial),catalogId:N.id,catalogVersion:A.catalogVersion,seriesId:A.seriesId,name:N.name,rarity:N.rarity}}function v(A,C){let N={boxId:f(A,C.serial),slot:C.slot,stage:C.stage,seriesId:A.seriesId,catalogVersion:A.catalogVersion};return C.stage==="revealed"&&(N.toy=S(A,C)),N}function E(A){p(A);let C=A.boxes.filter(N=>N.stage==="revealed").map(N=>S(A,N));return{schema:A.schema,sessionId:A.sessionId,revision:A.revision,shelf:A.slots.map(N=>N===null?null:v(A,A.boxes[N-1])),unopened:A.boxes.filter(N=>N.stage!=="shelf"&&N.stage!=="revealed").map(N=>v(A,N)),active:A.active===null?null:v(A,A.boxes[A.active-1]),collection:C,odds:r(new Set(C.map(N=>N.catalogId)))}}function y(A){return JSON.stringify(p(A))}function M(A){typeof A!="string"&&l("INVALID_SAVE");let C;try{C=JSON.parse(A)}catch{l("INVALID_SAVE_JSON")}return p(C)}return Object.freeze({boxId:f,newSession:m,validateSession:p,transition:T,publicView:E,encodeSession:y,decodeSession:M})}var{boxId:g_,newSession:__,validateSession:y_,transition:x_,publicView:v_,encodeSession:S_,decodeSession:b_}=Yi(ou);var M_="gachabox-blind-box-lab-v1",Ta="sessions",xf="lab";function E_(i){return new Promise((e,t)=>{let n=indexedDB.open(i,1),s=!1;n.onupgradeneeded=()=>{n.result.objectStoreNames.contains(Ta)||n.result.createObjectStore(Ta)},n.onerror=()=>t(n.error||Error("DB_OPEN_FAILED")),n.onblocked=()=>{s=!0,t(Error("DB_BLOCKED"))},n.onsuccess=()=>{let r=n.result;if(s){r.close();return}r.onversionchange=()=>r.close(),e(r)}})}function T_(i,e,t){return new Promise((n,s)=>{let r,o,a;try{r=i.transaction(Ta,"readwrite")}catch(u){s(u);return}r.oncomplete=()=>n(o),r.onabort=()=>s(a||r.error||Error("DB_ABORTED")),r.onerror=()=>{};let l=r.objectStore(Ta),c=l.get(xf);c.onsuccess=()=>{try{let u=c.result;u!==void 0&&t(u);let h=e(u);o=h.value,h.state!==void 0&&h.state!==u&&l.put(t(h.state),xf)}catch(u){a=u,r.abort()}}})}function lu(i,e){let{newSession:t,validateSession:n,transition:s,publicView:r,encodeSession:o,decodeSession:a}=i;return async function({databaseName:c=e}={}){let u=await E_(c),h=!1,d=g=>h?Promise.reject(Error("DB_CLOSED")):T_(u,g,n),f=g=>g===void 0?t():g;function _(g,m){return d(p=>{let b=f(p),T=s(b,{type:g,boxId:m});return{state:T,value:r(T)}})}return Object.freeze({getView:()=>d(g=>{let m=f(g);return{state:m,value:r(m)}}),acquire:g=>_("acquire",g),resume:g=>_("resume",g),carton:g=>_("carton",g),bag:g=>_("bag",g),reveal:g=>_("reveal",g),skip:g=>_("skip",g),leave:g=>_("leave",g),exportSession:()=>d(g=>{let m=f(g);return{state:m,value:o(m)}}),restoreEmpty:g=>d(m=>{let p=a(g);if(m!==void 0){if(o(m)!==o(p))throw Error("RESTORE_REQUIRES_EMPTY_DB");return{state:m,value:r(m)}}return{state:p,value:r(p)}}),close:()=>{h||(h=!0,u.close())}})}}var hT=lu(cu,M_);var tn=ba.id,bn=1,vf="gachabox-forest-box-lab-v1",Sf=Object.freeze({common:2e3,rare:2500,ultra:1e3,secret:500}),Aa=Xi(fs.map(i=>({id:i.typeId,name:i.name,rarity:i.rarity,weight:Sf[i.rarity]}))),A_=new Map(fs.map(i=>[i.typeId,Object.freeze({catalogId:i.typeId,assetId:i.id,assetVersion:su(i.id),file:"models/"+i.id+"/v"+su(i.id)+".glb",..._f[i.id]})]));function to(i){let e=A_.get(i);if(!e)throw Error("UNKNOWN_CATALOG_ASSET");return e}function bf(i){let e=Aa.find(t=>t.id===i);if(!e)throw Error("UNKNOWN_CATALOG_ITEM");return e}function Mf(i){return ms(i,Aa)}function Ef(i=new Set){return{seriesId:tn,catalogVersion:bn,fixture:!0,total:1e4,items:Aa.map(e=>e.rarity==="secret"&&!i.has(e.id)?{name:"\u0421\u0435\u043A\u0440\u0435\u0442\u043D\u0430\u044F \u0444\u0438\u0433\u0443\u0440\u043A\u0430",rarity:e.rarity,weight:e.weight}:{id:e.id,name:e.name,rarity:e.rarity,weight:e.weight})}}var uu=Yi({SERIES_ID:tn,CATALOG_VERSION:bn,itemById:bf,selectTicket:Mf,randomTicket:gi,publicOdds:Ef,sessionPrefix:"forest-"}),{boxId:w_,newSession:I_,validateSession:R_,transition:C_,publicView:P_,encodeSession:L_,decodeSession:N_}=uu,D_=lu(uu,vf);var wa=structuredClone;function Ys(i=null){let e=i?Sa(i).third:eo,t=u=>Xs.items.some(h=>h.catalogId===u),n=u=>t(u)||!!i?.geometryFor(u),s=u=>i&&Array.isArray(u.rewardClaims)?[...u.inventory,...i.completionDecor(u.rewardClaims,u.profileId)]:u.inventory;function r(u){let h={sessionId:"forest-geometry-"+u.profileId,seriesId:tn,catalogVersion:bn,revision:u.revision},d=new Map,f=new Map,_=s(u).filter(S=>!i||n(S.catalogId)).map((S,v)=>{let E="toy:"+h.sessionId+":"+(v+1);return d.set(S.instanceId,E),f.set(E,S.instanceId),{instanceId:E,catalogId:S.catalogId,catalogVersion:S.catalogVersion}}),g=(S,v)=>{if(!S.has(v))throw Error("UNOWNED_INSTANCE");return S.get(v)},m={sessionId:u.profileId,seriesId:tn,catalogVersion:bn},p={sessionId:h.sessionId,seriesId:tn,catalogVersion:bn};return{owned:{source:h,items:_},project:S=>{if(!S||!S.source||Object.keys(S.source).length!==3||Object.entries(m).some(([v,E])=>S.source[v]!==E))throw Error("SOURCE_CHANGED");return{...wa(S),source:p,placements:S.placements.map(v=>({...v,instanceId:g(d,v.instanceId)}))}},unproject:S=>({...wa(S),source:m,placements:S.placements.map(v=>({...v,instanceId:g(f,v.instanceId)}))}),ids:d,reverse:f,map:g,identity:m}}function o(u){let h=r(u);return h.unproject(e.readLayout(void 0,h.owned))}function a(u){let h=r(u);return e.validateLayout(h.project(u.layout),h.owned),u.layout}function l(u,h){let d=r(u),f=d.project(u.layout),_=Object.hasOwn(h,"instanceId")?{...h,instanceId:d.map(d.ids,h.instanceId)}:h,g=e.transition(f,d.owned,_);return g===f?u.layout:d.unproject(g)}function c(u){let h=r(u),d={source:{...h.identity,revision:u.revision},items:h.owned.items.map(v=>({...v,instanceId:h.map(h.reverse,v.instanceId)}))},f={...u,inventory:u.inventory.filter(v=>t(v.catalogId)),layout:{...u.layout,placements:u.layout.placements.filter(v=>u.inventory.some(E=>E.instanceId===v.instanceId&&t(E.catalogId)))}},_=r({...f,rewardClaims:[]}),g=Ma(_.owned,_.project(f.layout)),m={...g,cards:g.cards.map(v=>({...v,copies:v.copies.map(E=>({...E,instanceId:_.map(_.reverse,E.instanceId)}))}))};if(!i)return{layout:wa(u.layout),owned:d,album:m};let p=new Set(u.layout.placements.map(v=>v.instanceId)),b=[{seriesId:tn,name:i.get(tn).definition.name,...m}];for(let v of u.unlocks.filter(E=>E!==tn)){let E=i.get(v).definition,y=E.items.map((M,A)=>{let C=u.inventory.filter(U=>U.catalogId===M.id).map(U=>({instanceId:U.instanceId,placed:p.has(U.instanceId),placeable:n(M.id)}));if(!C.length)return{key:v+"-locked-"+A,discovered:!1,rarity:M.rarity,name:M.rarity==="secret"?"\u0421\u0435\u043A\u0440\u0435\u0442\u043D\u0430\u044F \u0444\u0438\u0433\u0443\u0440\u043A\u0430":"\u041D\u0435 \u043E\u0442\u043A\u0440\u044B\u0442\u043E",copies:[]};let N=i.geometryFor(M.id);return{key:M.id,discovered:!0,catalogId:M.id,name:M.name,rarity:M.rarity,material:"",description:"",assetId:M.asset.assetId,assetVersion:M.asset.assetVersion,preview:N?.preview??null,copies:C}});b.push({seriesId:v,name:E.name,cards:y,unique:y.filter(M=>M.discovered).length,totalTypes:y.length,totalCopies:y.reduce((M,A)=>M+A.copies.length,0),displayed:y.reduce((M,A)=>M+A.copies.filter(C=>C.placed).length,0)})}let T=i.completionDecor(u.rewardClaims??[],u.profileId).map(v=>{let E=i.geometryFor(v.catalogId),y=i.displayFor(v.catalogId.slice(7));return{key:v.catalogId,discovered:!0,catalogId:v.catalogId,name:y.rewardName,rarity:"decor",material:"",description:"\u041D\u0430\u0433\u0440\u0430\u0434\u0430 \u0437\u0430 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438",assetId:E.assetId,assetVersion:E.assetVersion,preview:E.preview,copies:[{instanceId:v.instanceId,placed:p.has(v.instanceId),placeable:!0}]}}),S={cards:[...b.flatMap(v=>v.cards),...T],unique:b.reduce((v,E)=>v+E.unique,0),totalTypes:b.reduce((v,E)=>v+E.totalTypes,0),totalCopies:u.inventory.length,displayed:p.size,series:[...b,...T.length?[{seriesId:"rewards",name:"\u041D\u0430\u0433\u0440\u0430\u0434\u044B",cards:T,unique:T.length,totalTypes:T.length,totalCopies:T.length,displayed:T.filter(v=>v.copies[0].placed).length}]:[]]};return{layout:wa(u.layout),owned:d,album:S,displayTheme:u.displayTheme,displayThemes:i.displayChoices(u.unlocks)}}return Object.freeze({initialRoom:o,validateRoom:a,roomTransition:l,roomView:c})}var{initialRoom:O_,validateRoom:U_,roomTransition:F_,roomView:B_}=Ys();var La={};mi(La,{CATALOG_VERSION:()=>bn,SERIES_ID:()=>tn,TABLE:()=>Qn,assetByCatalogId:()=>to,boxId:()=>fu,core:()=>Pa,decodeSession:()=>W_,encodeSession:()=>H_,itemById:()=>Ra,newSession:()=>z_,publicOdds:()=>Ca,publicView:()=>G_,selectTicket:()=>Af,transition:()=>V_,validateSession:()=>k_});function du(i){if(i&&typeof i=="object"&&!Object.isFrozen(i)){for(let e of Object.values(i))du(e);Object.freeze(i)}return i}var qs="i1-fixture-v1",_i="economy-b-v1",yi="economy-b-collection-v2",_s="economy-b-income-v3",xi="economy-b-activities-v4",vi="economy-b-series-v5",Tf=du({coins:20,tokens:8,boxCost:3,clawCost:1,rewardCoins:5,rewardTokens:2}),yt=du({coins:50,tokens:10,boxCost:10,clawCost:1,oddsVersion:"forest-secrets-b-v1",weights:{"forest-fox":2200,"forest-owl":2200,"forest-mushroom-postman":2200,"forest-firefly":1800,"forest-acorn-turtle":1100,"forest-moon-deer":500},daily:{coins:20,tokens:4},reserve:{coins:10,tokens:2},minigame:{coins:10,tokens:2},completion:{coins:20,tokens:4},sale:{common:2,rare:3,ultra:5,secret:8},exchange:{common:3,rare:5,ultra:8,secret:15},xp:{discovery:10,completion:30,levels:[0,20,40,70,100]},decorBands:{small:[10,30],furniture:[40,70],diarama:[60,100]}});function Ia(i){if(i===qs)return Tf;if(i===_i||i===yi||i===_s||i===xi||i===vi)return yt;throw Error("RULESET_MISMATCH")}var Qn=Xi(fs.map(i=>({id:i.typeId,name:i.name,rarity:i.rarity,weight:yt.weights[i.typeId]})));if(Object.keys(yt.weights).length!==Qn.length)throw Error("ODDS_BINDING");function Ra(i){let e=Qn.find(t=>t.id===i);if(!e)throw Error("UNKNOWN_CATALOG_ITEM");return e}function Af(i){return ms(i,Qn)}function Ca(i=new Set){return{seriesId:tn,catalogVersion:bn,oddsVersion:yt.oddsVersion,fixture:!0,balanceApproved:!0,total:1e4,items:Qn.map(e=>e.rarity==="secret"&&!i.has(e.id)?{name:"\u0421\u0435\u043A\u0440\u0435\u0442\u043D\u0430\u044F \u0444\u0438\u0433\u0443\u0440\u043A\u0430",rarity:e.rarity,weight:e.weight}:{id:e.id,name:e.name,rarity:e.rarity,weight:e.weight})}}var Pa=Yi({SERIES_ID:tn,CATALOG_VERSION:bn,itemById:Ra,selectTicket:Af,randomTicket:gi,publicOdds:Ca,sessionPrefix:"forest-"}),{boxId:fu,newSession:z_,validateSession:k_,transition:V_,publicView:G_,encodeSession:H_,decodeSession:W_}=Pa;import{extraDefinitions as X_,extraGeometry as Y_,presentation as q_}from"./content-pack.mjs";var lt=(i,e)=>{if(!i)throw Error(e)},Ks=(i,e)=>i&&typeof i=="object"&&!Array.isArray(i)&&Object.keys(i).length===e.length&&e.every(t=>Object.hasOwn(i,t)),K_=i=>typeof i=="string"&&/^[a-z0-9][a-z0-9-]{0,20}$/.test(i),mu=i=>typeof i=="string"&&/^[a-z0-9][a-z0-9-]{0,79}$/.test(i),If=i=>Number.isSafeInteger(i)&&i>=1&&i<=9999,so=i=>Number.isSafeInteger(i)&&i>0,pu=i=>typeof i=="string"&&i.trim().length>0&&i.length<=200,Rf=i=>typeof i=="string"&&/^[a-f0-9]{64}$/.test(i),wf=i=>typeof i=="string"&&/^game-[a-f0-9-]{36}$/.test(i),gu=i=>typeof i=="string"&&i.length<=180&&i.split("/").every(e=>/^[a-zA-Z0-9_-][a-zA-Z0-9._-]*$/.test(e)&&e!=="."&&e!==".."),Wn=i=>{if(i&&typeof i=="object"&&!Object.isFrozen(i)){for(let e of Object.values(i))Wn(e);Object.freeze(i)}return i},io=structuredClone,Si=tn;function Z_(i){return lt(Ks(i,["assetId","assetVersion","file","sha256","bytes","triangles"])&&mu(i.assetId)&&If(i.assetVersion)&&gu(i.file)&&i.file.endsWith(".glb")&&Rf(i.sha256)&&so(i.bytes)&&so(i.triangles),"SERIES_ASSET"),Wn(io(i))}var j_=Wn({seriesId:Si,catalogVersion:bn,oddsVersion:yt.oddsVersion,name:ba.name,boxCost:yt.boxCost,unlockLevel:1,items:Qn.map(({id:i,name:e,rarity:t,weight:n})=>{let s=to(i);return{id:i,name:e,rarity:t,weight:n,asset:{assetId:s.assetId,assetVersion:s.assetVersion,file:s.file,sha256:s.sha256,bytes:s.bytes,triangles:s.triangles}}})});function J_(i=[],{geometry:e=[],presentation:t=[]}={}){lt(Array.isArray(i)&&i.length<=32,"SERIES_DEFINITIONS");let n=new Map,s=new Map,r=new Set;for(let R of[j_,...i]){let V=function(z){let Z=P.get(z);return lt(Z,"UNKNOWN_SERIES_ITEM"),Z},Q=function(z=new Set){return k.seriesId===Si?Ca(z):{seriesId:k.seriesId,catalogVersion:k.catalogVersion,oddsVersion:k.oddsVersion,total:1e4,items:H.map(Z=>Z.rarity==="secret"&&!z.has(Z.id)?{name:"\u0421\u0435\u043A\u0440\u0435\u0442\u043D\u0430\u044F \u0444\u0438\u0433\u0443\u0440\u043A\u0430",rarity:Z.rarity,weight:Z.weight}:{id:Z.id,name:Z.name,rarity:Z.rarity,weight:Z.weight})}};lt(Ks(R,["seriesId","catalogVersion","oddsVersion","name","boxCost","unlockLevel","items"])&&K_(R.seriesId)&&If(R.catalogVersion)&&pu(R.name)&&mu(R.oddsVersion)&&so(R.boxCost)&&so(R.unlockLevel)&&R.unlockLevel<=yt.xp.levels.length&&Array.isArray(R.items)&&R.items.length>0&&R.items.length<=100,"SERIES_DEFINITION"),lt(!n.has(R.seriesId)&&!r.has(R.oddsVersion),"DUPLICATE_SERIES");let k=Wn({...io(R),items:R.items.map(z=>{lt(Ks(z,["id","name","rarity","weight","asset"])&&mu(z.id)&&(R.seriesId===Si||z.id.startsWith(R.seriesId+"-"))&&!s.has(z.id),"SERIES_ITEM_ID");let Z=Z_(z.asset);return s.set(z.id,{seriesId:R.seriesId,catalogVersion:R.catalogVersion,asset:Z}),{...z,asset:Z}})}),H=Xi(k.items),P=new Map(k.items.map(z=>[z.id,z])),de=R.seriesId===Si?"forest-":"series-"+R.seriesId+"-"+R.catalogVersion+"-",w=R.seriesId===Si?Pa:Yi({SERIES_ID:k.seriesId,CATALOG_VERSION:k.catalogVersion,itemById:V,selectTicket:z=>ms(z,H),randomTicket:gi,publicOdds:Q,sessionPrefix:de});n.set(R.seriesId,Wn({definition:k,table:H,core:w,itemById:V,publicOdds:Q,sessionPrefix:de,completionKey:R.seriesId+"-completed-v"+R.catalogVersion})),r.add(R.oddsVersion)}let o=new Map,a=new Map,l=new Map,c=new Map,u=(R,k)=>(lt(R&&gu(R.file)&&R.file.endsWith(k)&&Rf(R.sha256)&&so(R.bytes),"CONTENT_FILE"),Wn(io(R))),h=R=>Array.isArray(R)&&R.length===2&&R.every(k=>Array.isArray(k)&&k.length===3&&k.every(Number.isFinite))&&R[0].every((k,H)=>k<R[1][H]),d=(R,k)=>h(R)&&h(k)&&R[0].every((H,P)=>H<=k[0][P]+1e-5&&R[1][P]>=k[1][P]-1e-5);lt(Array.isArray(t)&&t.length<=33,"CONTENT_PRESENTATION");for(let R of t){let k=n.get(R?.seriesId);lt(k&&!a.has(R.seriesId)&&pu(R.name)&&pu(R.rewardName),"CONTENT_PRESENTATION");let H=u(R.cabinet,".glb"),P=u(R.reward,".glb"),V=u(R.certificate,".svg"),Q=u(R.rewardPreview,".png");lt(h(H.bounds)&&H.bounds[0].every((le,ye)=>Math.abs(le-[-.82,0,-.36][ye])<1e-5)&&H.bounds[1].every((le,ye)=>Math.abs(le-[.82,2.04,.36][ye])<1e-5),"CABINET_ENVELOPE"),lt(h(P.bounds)&&P.bounds[0][1]>=-1e-5&&P.bounds[1][1]<=.5&&Math.max(...[0,2].map(le=>Math.max(Math.abs(P.bounds[0][le]),Math.abs(P.bounds[1][le]))))<=.24,"REWARD_ENVELOPE");let de="reward-"+R.seriesId,w=P.bounds[1][1]-P.bounds[0][1];lt(!s.has(de)&&!l.has(de)&&w>0,"REWARD_ID");let z=Wn({...P,assetId:de,assetVersion:1,triangles:P.triangles});l.set(de,z),o.set(de,Wn({catalogId:de,catalogVersion:k.definition.catalogVersion,assetId:z.assetId,assetVersion:1,file:z.file,sha256:z.sha256,sourceBounds:z.bounds,sourcePivot:[0,z.bounds[0][1],0],sourceHeight:w,height:w,halfExtentsXZ:[0,2].map(le=>(Math.max(Math.abs(z.bounds[0][le]),Math.abs(z.bounds[1][le]))+1e-6)/w),heightReserve:1.00001,preview:Q.file}));let Z=R.carton===null?null:R.carton.map(le=>u(le,".png")),ge=R.bag===null?null:R.bag.map(le=>u(le,".png"));lt(Z===null||Z.length===6,"CARTON_ART"),lt(ge===null||ge.length===2,"BAG_ART");for(let[le,ye]of Object.entries(R.details??{})){let Je=s.get(le);lt(Je&&Je.seriesId===R.seriesId&&!c.has(le)&&h(ye.bounds),"DETAIL_BINDING"),c.set(le,u(ye,".glb"))}a.set(R.seriesId,Wn({seriesId:R.seriesId,name:R.name,rewardName:R.rewardName,cabinet:H,reward:z,rewardId:de,certificate:V,rewardPreview:Q,carton:Z,bag:ge}))}lt(Array.isArray(e)&&e.length<=3200,"SERIES_GEOMETRY");let f=R=>Array.isArray(R)&&R.length===3&&R.every(Number.isFinite);for(let R of e){let k=s.get(R?.catalogId);lt(k&&k.seriesId!==Si&&!o.has(R.catalogId)&&R.catalogVersion===k.catalogVersion,"SERIES_GEOMETRY"),lt((Ks(R,["catalogId","catalogVersion","assetId","assetVersion","sha256","file","sourceBounds","sourcePivot","sourceHeight","height","halfExtentsXZ","heightReserve","preview"])||Ks(R,["catalogId","catalogVersion","assetId","assetVersion","sha256","file","sourceBounds","sourcePivot","sourceHeight","height","halfExtentsXZ","heightReserve","preview","unionBounds"]))&&R.assetId===k.asset.assetId&&R.assetVersion===k.asset.assetVersion&&R.sha256===k.asset.sha256&&R.file===k.asset.file&&gu(R.preview)&&/\.png$/i.test(R.preview),"SERIES_GEOMETRY_BINDING"),lt(Array.isArray(R.sourceBounds)&&R.sourceBounds.length===2&&R.sourceBounds.every(f)&&R.sourceBounds[0].every((z,Z)=>z<R.sourceBounds[1][Z])&&f(R.sourcePivot)&&Number.isFinite(R.sourceHeight)&&R.sourceHeight>0&&Number.isFinite(R.height)&&R.height>0&&R.height<=.78&&Number.isFinite(R.heightReserve)&&R.heightReserve>=1&&Array.isArray(R.halfExtentsXZ)&&R.halfExtentsXZ.length===2&&R.halfExtentsXZ.every(z=>Number.isFinite(z)&&z>0),"SERIES_GEOMETRY");let H=R.unionBounds??R.sourceBounds;lt(d(H,R.sourceBounds),"SERIES_GEOMETRY_ENVELOPE");let[P,V]=H,Q=R.sourcePivot,de=R.sourceHeight;lt(Math.abs(Q[1]-P[1])<=1e-5&&R.heightReserve*de>=V[1]-P[1]-1e-6&&R.halfExtentsXZ[0]*de>=Math.max(Math.abs(P[0]-Q[0]),Math.abs(V[0]-Q[0]))-1e-6&&R.halfExtentsXZ[1]*de>=Math.max(Math.abs(P[2]-Q[2]),Math.abs(V[2]-Q[2]))-1e-6,"SERIES_GEOMETRY_ENVELOPE");let w=c.get(R.catalogId);w&&lt(d(R.unionBounds??R.sourceBounds,w.bounds),"DETAIL_ENVELOPE"),o.set(R.catalogId,Wn(io(R)))}function _(R){let k=n.get(R);return lt(k,"UNKNOWN_SERIES"),k}let g=()=>Object.freeze([...o.values()]),m=R=>o.get(R)??null,p=R=>a.get(R)??null,b=(R,k=!1)=>l.get(R)??(k?c.get(R):null)??v(R).asset,T=(R,k)=>[...a.values()].filter(H=>R.includes(_(H.seriesId).completionKey)).map(H=>({instanceId:"decor:"+k+":"+H.seriesId,catalogId:H.rewardId,catalogVersion:_(H.seriesId).definition.catalogVersion})),S=R=>[{id:"standard",name:"\u041A\u043B\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0432\u0438\u0442\u0440\u0438\u043D\u0430"},...R.filter(k=>a.has(k)).map(k=>({id:k,name:a.get(k).name}))];function v(R){let k=s.get(R);return lt(k,"UNKNOWN_SERIES_ITEM"),Wn({...k,catalogId:R})}function E(R,k){lt(wf(k),"SERIES_PROFILE");let H=R.sessionPrefix+k;return lt(H.length<=80,"SERIES_SESSION_ID"),H}function y(R,k){return{catalogVersion:R.definition.catalogVersion,oddsVersion:R.definition.oddsVersion,session:k}}function M(R,k){lt(wf(k)&&R&&typeof R=="object"&&!Array.isArray(R)&&Object.hasOwn(R,Si),"SERIES_SESSIONS");for(let[H,P]of Object.entries(R)){let V=_(H);lt(Ks(P,["catalogVersion","oddsVersion","session"])&&P.catalogVersion===V.definition.catalogVersion&&P.oddsVersion===V.definition.oddsVersion,"SERIES_VERSION"),V.core.validateSession(P.session),lt(P.session.sessionId===E(V,k),"SERIES_SESSION_PROFILE")}return R}function A(R,k){let H=_(Si);return M({[Si]:y(H,io(R))},k)}function C(R,k,H,P,V=gi){M(R,k);let Q=_(H);if(Object.hasOwn(R,H))return R;lt(Number.isSafeInteger(P)&&P>=Q.definition.unlockLevel&&P<=yt.xp.levels.length,"SERIES_LOCKED");let de=Q.core.newSession(V,()=>E(Q,k));return M({...R,[H]:y(Q,de)},k)}function N(R,k,H,P,V=gi){M(R,k);let Q=_(H),de=Object.hasOwn(R,H)?R[H]:null;lt(de,"SERIES_LOCKED");let w=Q.core.transition(de.session,P,V);return w===de.session?R:M({...R,[H]:y(Q,w)},k)}function U(R){lt(Array.isArray(R),"SERIES_HISTORY");let k=new Set,H=new Set;for(let P of R){lt(P&&typeof P.instanceId=="string"&&!H.has(P.instanceId),"SERIES_HISTORY_ID"),H.add(P.instanceId);let V=v(P.catalogId);lt(P.catalogVersion===V.catalogVersion&&P.assetId===V.asset.assetId&&P.assetVersion===V.asset.assetVersion,"SERIES_GRANT_BINDING"),lt(P.seriesId===void 0||P.seriesId===V.seriesId,"SERIES_GRANT_BINDING"),k.add(P.catalogId)}return k}function X(R){let k=U(R),H=[],P=[...n.values()].map(Q=>{let de=Q.definition,w=de.items.filter(Z=>k.has(Z.id)).length,z=w===de.items.length;return z&&H.push(Q.completionKey),{seriesId:de.seriesId,unique:w,total:de.items.length,complete:z}}),V=k.size*yt.xp.discovery+H.length*yt.xp.completion;return{discovered:[...k],series:P,completionKeys:H,progress:{xp:V,level:yt.xp.levels.filter(Q=>V>=Q).length}}}function B(R,k,H){M(R,k);let P=U(H);return[...n.values()].map(V=>{let Q=V.definition,de=Object.hasOwn(R,Q.seriesId),w={seriesId:Q.seriesId,name:Q.name,unlocked:de,unlockLevel:Q.unlockLevel};if(de){let z=V.core.publicView(R[Q.seriesId].session);w.boxCost=Q.boxCost,w.box={...z,odds:V.publicOdds(P)}}return w})}function $(R,k){let H=U(k);return lt(H.has(R),"UNDISCOVERED_ASSET"),v(R)}function ee(R,k){lt(Array.isArray(k)&&k.length>0,"SERIES_EXCHANGE");let H=v(R),P=new Set;for(let V of k)lt(V&&typeof V.instanceId=="string"&&!P.has(V.instanceId),"SERIES_EXCHANGE"),P.add(V.instanceId),lt(v(V.catalogId).seriesId===H.seriesId,"CROSS_SERIES_EXCHANGE");return!0}return Object.freeze({get:_,type:v,extraGeometry:g,geometryFor:m,displayFor:p,modelFor:b,completionDecor:T,displayChoices:S,validateSessions:M,adoptForest:A,openSeries:C,transition:N,facts:X,playerView:B,discoveredAsset:$,checkExchange:ee})}var bi=J_(X_,{geometry:Y_,presentation:q_});var xu={};mi(xu,{collectionPlayerView:()=>ny,collectorFacts:()=>Q_,createCollectionLogic:()=>Da,disposeCopies:()=>ey,replayCollection:()=>ty,updateCollector:()=>Cf});var Wt=(i,e)=>{if(!i)throw Error(e)},Na=(i,e)=>i&&typeof i=="object"&&!Array.isArray(i)&&Object.keys(i).length===e.length&&e.every(t=>Object.hasOwn(i,t)),$_=i=>new Set(i).size===i.length,_u="forest-secrets-completed-v1",yu="forest-secrets";function Da(i=null){let e=g=>i?i.type(g).seriesId:yu,t=g=>i?i.get(e(g)).itemById(g):Ra(g),n=g=>i?i.get(g).table:Qn,s=(g,m)=>{i&&g&&i.checkExchange(g.id,m)};function r(g){if(i){let S=i.facts(g),v=S.completionKeys.includes(_u),E=S.progress.level;return{discovered:S.discovered,progress:S.progress,rewardClaims:S.completionKeys,series:S.series,achievements:[...S.discovered.length?["first-discovery"]:[],...S.discovered.length>=2?["two-types"]:[],...S.discovered.length>=4?["four-types"]:[],...S.completionKeys],eligibility:{extraDecor:E>=2,nextSeries:E>=3,nextMachine:E>=3},certificate:v,completionDecorEntitlement:v}}let m=[...new Set(g.map(S=>S.catalogId))],p=Qn.every(S=>m.includes(S.id)),b=m.length*yt.xp.discovery+(p?yt.xp.completion:0),T=yt.xp.levels.filter(S=>b>=S).length;return{discovered:m,progress:{level:T,xp:b},rewardClaims:p?[_u]:[],achievements:[...m.length?["first-discovery"]:[],...m.length>=2?["two-types"]:[],...m.length>=4?["four-types"]:[],...p?[_u]:[]],eligibility:{extraDecor:T>=2,nextSeries:T>=3,nextMachine:T>=3},certificate:p,completionDecorEntitlement:p}}function o(g){let m=r(g.history);for(let p of m.rewardClaims)g.rewardClaims.includes(p)||(g.wallet.coins+=yt.completion.coins,g.wallet.tokens+=yt.completion.tokens);g.discovered=m.discovered,g.progress=m.progress,g.rewardClaims=m.rewardClaims}function a(g,m){let p=g.seriesId??yu;Wt(!i||m.unlocks.includes(p),"SERIES_LOCKED");let b=n(p),T=g.targetSlot;return Wt(Number.isSafeInteger(T)&&T>=0&&T<b.length,"INVALID_TARGET"),b[T]}function l(g){let m=new Set,p=i?[g.box,...Object.values(g.extraSeries).map(b=>b.session)]:[g.box];for(let b of p){let T=b.active;T!==null&&b.boxes[T-1]?.stage==="revealed"&&m.add(fu(b,T))}return m}let c=(g,m)=>g.provenance.kind==="box"&&m.has(g.provenance.boxId);function u(g,m){Wt(Array.isArray(m)&&m.length>0&&m.length<=15&&m.every(S=>typeof S=="string")&&$_(m),"INVALID_COPIES");let p=m.map(S=>{let v=g.get(S);return Wt(v,"UNOWNED_INSTANCE"),v}),b=new Map,T=new Map;for(let S of g.values())b.set(S.catalogId,(b.get(S.catalogId)||0)+1);for(let S of p)T.set(S.catalogId,(T.get(S.catalogId)||0)+1);for(let[S,v]of T)Wt(b.get(S)-v>=1,"LAST_COPY_PROTECTED");return p}function h(g,m){g.type==="sell"?Wt(Na(g,["type","instanceId","confirmed"])&&typeof g.instanceId=="string"&&g.confirmed===!0,"CONFIRM_DISPOSAL"):Wt(g.type==="exchange"&&(Na(g,["type","instanceIds","targetSlot","confirmed"])||i&&Na(g,["type","instanceIds","targetSlot","confirmed","seriesId"])&&typeof g.seriesId=="string")&&g.confirmed===!0,"CONFIRM_DISPOSAL");let p=g.type==="exchange"?a(g,m):null,b=g.type==="sell"?[g.instanceId]:g.instanceIds;return p&&Wt(Array.isArray(b)&&b.length===yt.exchange[p.rarity],"EXCHANGE_COST"),{ids:b,row:p}}function d(g,m,p,b){let{ids:T,row:S}=h(m,g),v=new Map(g.inventory.map(N=>[N.instanceId,N])),E=u(v,T);s(S,E);let y=new Set(g.layout.placements.map(N=>N.instanceId)),M=l(g);for(let N of E)Wt(!y.has(N.instanceId),"COPY_PLACED"),Wt(!c(N,M),"BOX_VIEW_ACTIVE");let A={id:p,before:g.history.length,command:structuredClone(m)};g.disposals.push(A);let C=new Set(T);g.inventory=g.inventory.filter(N=>!C.has(N.instanceId)),S?b(g,S.id,{kind:"exchange",eventId:p}):g.wallet.coins+=yt.sale[t(E[0].catalogId).rarity]}function f(g,m,p){let b=g.history,T=new Map,S=0,v=0,E=new Map(g.receipts.map(U=>[U.id,U])),y=new Set,M=[],A=U=>{for(Wt(Number.isSafeInteger(U)&&U>=S&&U<=b.length,"DISPOSAL_ORDER");S<U;){let X=b[S++];Wt(X.provenance.kind!=="exchange","ORPHAN_EXCHANGE"),T.set(X.instanceId,X)}};for(let U of g.disposals){Wt(Na(U,["id","before","command"])&&typeof U.id=="string"&&!y.has(U.id),"INVALID_DISPOSAL"),y.add(U.id),M.push(U.id);let X=U.command;Wt(X&&["sell","exchange"].includes(X.type),"INVALID_DISPOSAL");let{ids:B,row:$}=h(X,g),ee=E.get(U.id);Wt(ee&&ee.fingerprint===p(X),"DISPOSAL_RECEIPT"),A(U.before);let R=u(T,B);s($,R);for(let k of B)T.delete(k);if($){let k=b[S++];Wt(k&&k.catalogId===$.id&&k.provenance.kind==="exchange"&&k.provenance.eventId===U.id,"EXCHANGE_OUTPUT"),T.set(k.instanceId,k)}else v+=yt.sale[t(R[0].catalogId).rarity]}A(b.length);let C=g.receipts.filter(U=>{let X=JSON.parse(U.fingerprint);return X?.type==="sell"||X?.type==="exchange"}).map(U=>U.id);Wt(m(C,M),"DISPOSAL_RECEIPT_ORDER"),Wt(m([...T.values()],g.inventory),"OWNED_HISTORY_MISMATCH");let N=l(g);for(let U of N)Wt(g.inventory.some(X=>X.provenance.kind==="box"&&X.provenance.boxId===U),"ACTIVE_BOX_UNOWNED");return v}function _(g){let m=r(g.history),p=new Set(g.layout.placements.map(A=>A.instanceId)),b=l(g),T=new Map;for(let A of g.inventory)T.set(A.catalogId,(T.get(A.catalogId)||0)+1);let S=g.inventory.map(A=>{let C=p.has(A.instanceId)?"COPY_PLACED":c(A,b)?"BOX_VIEW_ACTIVE":T.get(A.catalogId)<=1?"LAST_COPY_PROTECTED":null;return{instanceId:A.instanceId,catalogId:A.catalogId,...i?{seriesId:e(A.catalogId)}:{},salePrice:yt.sale[t(A.catalogId).rarity],eligible:C===null,reason:C}}),v=A=>n(A).map((C,N)=>({slot:N,name:C.rarity==="secret"&&!m.discovered.includes(C.id)?"\u0421\u0435\u043A\u0440\u0435\u0442\u043D\u0430\u044F \u0444\u0438\u0433\u0443\u0440\u043A\u0430":C.name,rarity:C.rarity,cost:yt.exchange[C.rarity]})),E=v(yu),y=new Map;for(let A of S)A.eligible&&y.set(A.catalogId,(y.get(A.catalogId)||0)+1);let M=0;for(let[A,C]of y)M+=Math.min(C,T.get(A)-1);return{achievements:m.achievements,eligibility:m.eligibility,certificate:m.certificate,completionDecorEntitlement:m.completionDecorEntitlement,copies:S,targetOptions:E,available:M,...i?{series:m.series.filter(A=>g.unlocks.includes(A.seriesId)),seriesTargets:g.unlocks.map(A=>({seriesId:A,targetOptions:v(A),available:[...y].filter(([C])=>e(C)===A).reduce((C,[N,U])=>C+Math.min(U,T.get(N)-1),0)}))}:{}}}return Object.freeze({collectorFacts:r,updateCollector:o,disposeCopies:d,replayCollection:f,collectionPlayerView:_})}var{collectorFacts:Q_,updateCollector:Cf,disposeCopies:ey,replayCollection:ty,collectionPlayerView:ny}=Da();var Dn=(i,e)=>{if(!i)throw Error(e)},vu=(i,e)=>i&&typeof i=="object"&&!Array.isArray(i)&&Object.keys(i).length===e.length&&e.every(t=>Object.hasOwn(i,t));function Oa(i){if(typeof i!="string"||!/^[1-9]\d{3}-\d{2}-\d{2}$/.test(i))return!1;let e=new Date(i+"T00:00:00.000Z");return Number.isFinite(e.getTime())&&e.toISOString().slice(0,10)===i}function Ua(i=new Date){let e=String(i.getFullYear())+"-"+String(i.getMonth()+1).padStart(2,"0")+"-"+String(i.getDate()).padStart(2,"0");return Dn(Oa(e),"INVALID_LOCAL_DATE"),e}var ro=Object.freeze({daily:yt.daily,coins:Object.freeze({coins:yt.reserve.coins,tokens:0}),tokens:Object.freeze({coins:0,tokens:yt.reserve.tokens})});function iy(i){if(i?.type==="daily-gift")return Dn(vu(i,["type"]),"INVALID_COMMAND"),"daily";if(i?.type==="reserve-gift")return Dn(vu(i,["type","currency"])&&["coins","tokens"].includes(i.currency),"INVALID_COMMAND"),i.currency;throw Error("INVALID_COMMAND")}var sy=i=>i?.type==="daily-gift"||i?.type==="reserve-gift",Pf=(i,e,t)=>i.incomeEvents.some(n=>n.date===e&&n.kind===t),Lf=(i,e)=>e==="daily"||(e==="coins"?i.wallet.coins<yt.boxCost:i.wallet.tokens<yt.clawCost);function Nf(i,e,t,n){let s=iy(e);Dn(Oa(n),"INVALID_LOCAL_DATE"),Dn(!i.attempts.some(o=>o.status==="pending"),"ATTEMPT_ACTIVE"),Dn(!Pf(i,n,s),"GIFT_ALREADY_CLAIMED"),Dn(Lf(i,s),"RESERVE_NOT_NEEDED");let r=ro[s];i.incomeEvents.push({id:t,date:n,kind:s}),i.wallet.coins+=r.coins,i.wallet.tokens+=r.tokens}function Df(i,e,t){let n=new Map(i.receipts.map(u=>[u.id,u])),s=new Set,r=new Set,o=[],a=0,l=0;for(let u of i.incomeEvents){Dn(vu(u,["id","date","kind"])&&typeof u.id=="string"&&Oa(u.date)&&Object.hasOwn(ro,u.kind),"INVALID_INCOME_EVENT");let h=u.date+":"+u.kind;Dn(!s.has(u.id)&&!r.has(h),"DUPLICATE_INCOME_EVENT"),s.add(u.id),r.add(h),o.push(u.id);let d=u.kind==="daily"?{type:"daily-gift"}:{type:"reserve-gift",currency:u.kind};Dn(n.get(u.id)?.fingerprint===t(d),"INCOME_RECEIPT"),a+=ro[u.kind].coins,l+=ro[u.kind].tokens}let c=i.receipts.filter(u=>sy(JSON.parse(u.fingerprint))).map(u=>u.id);return Dn(e(c,o),"INCOME_RECEIPT_ORDER"),{coins:a,tokens:l}}function Of(i,e=Ua()){Dn(Oa(e),"INVALID_LOCAL_DATE");let t=i.attempts.some(s=>s.status==="pending"),n=s=>{let r=Pf(i,e,s),o=Lf(i,s);return{...ro[s],claimed:r,eligible:o,available:!t&&!r&&o}};return{date:e,daily:n("daily"),reserve:{coins:n("coins"),tokens:n("tokens")}}}var nn=(i,e)=>{if(!i)throw Error(e)},Zs=(i,e)=>i&&typeof i=="object"&&!Array.isArray(i)&&Object.keys(i).length===e.length&&e.every(t=>Object.hasOwn(i,t)),ry=["pairs","sort"],oy=["activity-start","activity-flip","activity-hint","activity-sort","activity-cancel"],Fa=(i,e)=>Number.isInteger(i)&&i>=0&&i<e,Uf=(i,e)=>"round:"+i.profileId+":"+e,oo=yt.minigame;function ay(i){let e=Math.floor(4294967296/i)*i,t=new Uint32Array(1);do globalThis.crypto.getRandomValues(t);while(t[0]>=e);return t[0]%i}function cy(i){let e=i==="pairs"?Array.from({length:12},(t,n)=>n%6):Array.from({length:12},(t,n)=>n%3);for(let t=e.length-1;t>0;t--){let n=ay(t+1);[e[t],e[n]]=[e[n],e[t]]}return e}function ly(i,e,t,n,s){nn(Zs(e,["id","startId","kind","board"])&&e.id===Uf(i,t)&&e.startId===n&&e.kind===s,"ROUND_BINDING");let r=s==="pairs"?6:3,o=12/r;nn(Array.isArray(e.board)&&e.board.length===12&&e.board.every(a=>Fa(a,r)),"ROUND_BOARD");for(let a=0;a<r;a++)nn(e.board.filter(l=>l===a).length===o,"ROUND_BOARD")}function Ff(i){return nn(Zs(i,["type","kind"])&&ry.includes(i.kind),"INVALID_COMMAND"),i.kind}function uy(i){return{round:i,done:new Set,open:[],hint:!1,moves:0}}function Bf(i,e){if(nn(i&&e.roundId===i.round.id,"ROUND_NOT_ACTIVE"),e.type==="activity-cancel")return nn(Zs(e,["type","roundId","confirmed"])&&e.confirmed===!0,"CONFIRM_CANCEL"),"cancelled";let{kind:t,board:n}=i.round;if(e.type==="activity-hint")return nn(t==="pairs"&&Zs(e,["type","roundId","enabled"])&&typeof e.enabled=="boolean","INVALID_COMMAND"),i.hint=e.enabled,null;if(e.type==="activity-flip"){nn(t==="pairs"&&Zs(e,["type","roundId","index"])&&Fa(e.index,12),"INVALID_COMMAND");let s=e.index;if(nn(!i.done.has(s),"CARD_MATCHED"),i.open.length===2&&(i.open=[]),i.open[0]===s)return i.open=[],null;if(i.open.push(s),i.open.length===2){i.moves++;let[r,o]=i.open;n[r]===n[o]&&(i.done.add(r),i.done.add(o),i.open=[])}}else if(e.type==="activity-sort")nn(t==="sort"&&Zs(e,["type","roundId","index","bin"])&&Fa(e.index,12)&&Fa(e.bin,3),"INVALID_COMMAND"),nn(!i.done.has(e.index),"ITEM_SORTED"),nn(n[e.index]===e.bin,"WRONG_BIN"),i.done.add(e.index),i.moves++;else throw Error("INVALID_COMMAND");return i.done.size===12?"completed":null}function Su(i){let e=null,t=null,n=0,s={pairs:0,sort:0};for(let r of i.receipts){let o=JSON.parse(r.fingerprint);if(!o.type.startsWith("activity-"))continue;if(nn(oy.includes(o.type),"INVALID_ACTIVITY_RECEIPT"),o.type==="activity-start"){let l=Ff(o);nn(e===null,"ROUND_ACTIVE");let c=i.rounds[n++];ly(i,c,n,r.id,l),e=uy(c);continue}let a=Bf(e,o);if(a){let{id:l,kind:c}=e.round;a==="completed"&&s[c]++,t={id:l,kind:c,status:a},e=null}}return nn(n===i.rounds.length,"ORPHAN_ROUND"),{active:e,last:t,completed:s}}function zf(i){let{completed:e}=Su(i),t=e.pairs+e.sort;return{coins:t*oo.coins,tokens:t*oo.tokens}}function kf(i,e,t){nn(!i.attempts.some(s=>s.status==="pending"),"ATTEMPT_ACTIVE");let{active:n}=Su(i);if(e.type==="activity-start"){let s=Ff(e);nn(n===null,"ROUND_ACTIVE"),i.rounds.push({id:Uf(i,i.rounds.length+1),startId:t,kind:s,board:cy(s)});return}Bf(n,e)==="completed"&&(i.wallet.coins+=oo.coins,i.wallet.tokens+=oo.tokens)}function Vf(i){let{active:e,last:t,completed:n}=Su(i),s={completed:n,last:t?{...t,reward:t.status==="completed"?{...oo}:null}:null,active:null};if(e){let{round:{id:r,kind:o,board:a},done:l,open:c,hint:u,moves:h}=e;s.active={id:r,kind:o,hint:u,moves:h,done:o==="pairs"?l.size/2:l.size,total:o==="pairs"?6:12,cells:a.map((d,f)=>{let _=l.has(f)?o==="pairs"?"matched":"sorted":o==="sort"?"available":c.includes(f)?"open":u?"hint":"hidden";return{index:f,state:_,symbol:_==="hidden"?null:d}})}}return s}var bu=4*1024*1024,Mu=5e3;function js(i,e=bi){let t=i===vi,{initialRoom:n,validateRoom:s,roomTransition:r,roomView:o}=t?Ys(e):no,{collectorFacts:a,updateCollector:l,disposeCopies:c,replayCollection:u,collectionPlayerView:h}=t?Da(e):xu,d=Ia(i),f=i===xi||t,_=i===_s||f,g=i===yi||_,m=i===_i||g,p=m?La:hu,b=t?5:f?4:_?3:g?2:1,T=b,S=L=>{throw Error(L)},v=(L,j)=>{L||S(j)},E=(L,j)=>L!==null&&typeof L=="object"&&!Array.isArray(L)&&Object.keys(L).length===j.length&&j.every(Ee=>Object.hasOwn(L,Ee)),y=L=>Number.isSafeInteger(L)&&L>=0,M=L=>Array.isArray(L)&&L.length<=Mu,A=L=>typeof L=="string"&&/^[a-zA-Z0-9_-]{1,100}$/.test(L),C=L=>typeof L=="string"&&/^game-[a-f0-9-]{36}$/.test(L),N=structuredClone,U=L=>{if(Array.isArray(L))return"["+L.map(U).join(",")+"]";if(L!==null&&typeof L=="object")return"{"+Object.keys(L).sort().map(Ee=>JSON.stringify(Ee)+":"+U(L[Ee])).join(",")+"}";let j=JSON.stringify(L);return v(typeof j=="string"&&!(typeof L=="number"&&!Number.isFinite(L)),"INVALID_VALUE"),j},X=(L,j)=>U(L)===U(j),B=L=>new TextEncoder().encode(L).length,$=(L,j)=>"item:"+L.profileId+":"+j,ee=(L,j)=>"try:"+L.profileId+":"+j,R=L=>L.attempts.find(j=>j.status==="pending"),k=L=>t?e.type(L).asset:p.assetByCatalogId(L),H=L=>t?e.type(L).seriesId:p.SERIES_ID,P=L=>t?e.type(L).catalogVersion:p.CATALOG_VERSION,V=L=>t?{[p.SERIES_ID]:{catalogVersion:p.CATALOG_VERSION,oddsVersion:d.oddsVersion,session:L.box},...L.extraSeries}:null,Q=L=>t?Object.entries(V(L)).map(([j,Ee])=>({id:j,session:Ee.session,core:e.get(j).core,cost:e.get(j).definition.boxCost})):[{id:p.SERIES_ID,session:L.box,core:p,cost:d.boxCost}],de=L=>L;function w(L){v(L.extraSeries&&typeof L.extraSeries=="object"&&!Array.isArray(L.extraSeries)&&!Object.hasOwn(L.extraSeries,p.SERIES_ID)&&M(L.seriesUnlocks)&&M(L.unlocks),"SERIES_UNLOCKS"),e.validateSessions(V(L),L.profileId),v(Q(L).reduce((_e,$e)=>_e+$e.session.boxes.length,0)<=Mu,"STATE_LIMIT");let j=new Set,Ee=new Set,Ae=[],W=new Map(L.receipts.map(_e=>[_e.id,_e])),qe=0;for(let _e of L.seriesUnlocks){v(E(_e,["id","seriesId","before"])&&A(_e.id)&&!j.has(_e.id)&&_e.seriesId!==p.SERIES_ID&&!Ee.has(_e.seriesId)&&y(_e.before)&&_e.before>=qe&&_e.before<=L.history.length&&Object.hasOwn(L.extraSeries,_e.seriesId),"SERIES_UNLOCK");let $e=e.get(_e.seriesId).definition,ve=e.facts(L.history.slice(0,_e.before)).progress.level;v(ve>=$e.unlockLevel&&W.get(_e.id)?.fingerprint===U({type:"series-unlock",seriesId:_e.seriesId}),"SERIES_UNLOCK_RECEIPT"),v(!L.history.slice(0,_e.before).some(xt=>H(xt.catalogId)===_e.seriesId),"SERIES_GRANT_BEFORE_UNLOCK"),j.add(_e.id),Ee.add(_e.seriesId),Ae.push(_e.id),qe=_e.before}v(X(L.unlocks,[p.SERIES_ID,...Ee])&&X(Object.keys(L.extraSeries).sort(),[...Ee].sort()),"SERIES_UNLOCKS"),v(X(L.receipts.filter(_e=>JSON.parse(_e.fingerprint).type==="series-unlock").map(_e=>_e.id),Ae),"SERIES_UNLOCK_RECEIPT_ORDER")}function z(L){v(E(L,["bodyId","catalogId","assetId","assetVersion"])&&A(L.bodyId),"INVALID_PRIZE");let j=k(L.catalogId);return v(H(L.catalogId)===p.SERIES_ID&&["owl","mushroom-postman"].includes(j.assetId)&&L.assetId===j.assetId&&L.assetVersion===j.assetVersion,"PRIZE_BINDING"),L}function Z(L){v(M(L)&&L.length<=64,"INVALID_STOCK");let j=new Set;for(let Ee of L)z(Ee),v(!j.has(Ee.bodyId),"DUPLICATE_BODY"),j.add(Ee.bodyId)}function ge(L){return L.kind==="box"?"box:"+L.boxId:L.kind==="exchange"?"exchange:"+L.eventId:"claw:"+L.attemptId+":"+L.bodyId}function le(L){let j=new Map;for(let Ee of Q(L))for(let Ae of Ee.core.publicView(Ee.session).collection)j.set("box:"+Ae.sourceBoxId,Ae.catalogId);for(let Ee of L.attempts)for(let Ae of Ee.captures)j.set("claw:"+Ee.id+":"+Ae.bodyId,Ae.catalogId);return j}function ye(L){v(E(L,["schema","ruleset","profileId","revision","wallet","box","inventory","layout","attempts","rewardClaims","unlocks","progress","discovered","receipts",...m?["oddsVersion"]:[],...g?["history","disposals"]:[],..._?["incomeEvents"]:[],...f?["rounds"]:[],...t?["extraSeries","seriesUnlocks","displayTheme"]:[]])&&L.schema===b&&L.ruleset===i&&C(L.profileId)&&y(L.revision),"INVALID_STATE"),m&&v(L.oddsVersion===d.oddsVersion,"ODDS_VERSION"),v(E(L.wallet,["coins","tokens"])&&y(L.wallet.coins)&&y(L.wallet.tokens),"INVALID_WALLET"),v(M(L.inventory)&&M(L.attempts)&&M(L.receipts)&&M(L.discovered)&&M(L.rewardClaims),"STATE_LIMIT"),v(L.receipts.length<=L.revision,"INVALID_REVISION"),p.validateSession(L.box),v(L.box.sessionId==="forest-"+L.profileId&&L.box.boxes.length<=Mu,"BOX_PROFILE"),t?(v(L.extraSeries&&typeof L.extraSeries=="object"&&!Array.isArray(L.extraSeries)&&!Object.hasOwn(L.extraSeries,p.SERIES_ID)&&M(L.seriesUnlocks),"SERIES_UNLOCKS"),e.validateSessions(V(L),L.profileId)):v(X(L.unlocks,[p.SERIES_ID]),"INVALID_UNLOCKS"),_&&v(M(L.incomeEvents),"STATE_LIMIT"),f&&v(M(L.rounds),"STATE_LIMIT"),g?v(M(L.history)&&M(L.disposals),"STATE_LIMIT"):(v(X(L.progress,{level:1,xp:0}),"INVALID_FIXTURE_PROGRESS"),v(m?L.rewardClaims.length===0:L.rewardClaims.length<=1&&L.rewardClaims.every(x=>x==="i1-fixture-credit"),"INVALID_CLAIMS"));let j=0,Ee=0,Ae=new Set;for(let[x,F]of L.attempts.entries()){v(E(F,["id","generation","stock","captures","status"])&&F.id===ee(L,x+1)&&A(F.generation)&&["pending","finished","abandoned","refunded","interrupted"].includes(F.status),"INVALID_ATTEMPT"),Z(F.stock),Z(F.captures),F.status==="pending"&&(j++,v(x===L.attempts.length-1,"PENDING_ORDER")),F.status==="refunded"?v(!F.captures.length,"REFUND_WITH_PRIZE"):Ee++,F.status==="interrupted"&&v(F.captures.length>0,"INVALID_INTERRUPTION");for(let J of F.stock)v(!Ae.has(F.generation+":"+J.bodyId),"STOCK_ALREADY_CAPTURED");for(let J of F.captures){v(F.stock.some(ue=>X(ue,J)),"CAPTURE_NOT_IN_STOCK");let K=F.generation+":"+J.bodyId;v(!Ae.has(K),"BODY_ALREADY_CAPTURED"),Ae.add(K)}}v(j<=1,"MULTIPLE_PENDING");let W=Q(L).reduce((x,F)=>x+F.session.boxes.filter(J=>J.stage!=="shelf").length*F.cost,0);v(y(W),"WALLET_CONSERVATION");let qe=le(L),_e=new Set,$e=new Set,ve=g?L.history:L.inventory,xt=0;for(let[x,F]of ve.entries()){v(E(F,["instanceId","catalogId","catalogVersion","assetId","assetVersion","provenance"])&&F.instanceId===$(L,x+1)&&F.catalogVersion===P(F.catalogId),"INVALID_INSTANCE");let J=k(F.catalogId),K=F.provenance;v(F.assetId===J.assetId&&F.assetVersion===J.assetVersion,"ASSET_BINDING"),v(K&&(K.kind==="box"?E(K,["kind","boxId"]):K.kind==="claw"?E(K,["kind","attemptId","bodyId"]):g&&K.kind==="exchange"&&E(K,["kind","eventId"])&&A(K.eventId)),"INVALID_PROVENANCE");let ue=ge(K);v(!_e.has(ue),"INVENTORY_PROVENANCE"),_e.add(ue),K.kind!=="exchange"&&(v(qe.get(ue)===F.catalogId,"INVENTORY_PROVENANCE"),xt++),$e.add(F.catalogId)}v(qe.size===xt,"INVENTORY_CONSERVATION"),v(X(L.discovered,[...$e]),"INVALID_DISCOVERY");let Oe=new Set;for(let x of L.receipts){v(E(x,["id","fingerprint"])&&A(x.id)&&!Oe.has(x.id)&&typeof x.fingerprint=="string"&&x.fingerprint.length<=16384,"INVALID_RECEIPT"),Oe.add(x.id);let F;try{F=JSON.parse(x.fingerprint)}catch{S("INVALID_RECEIPT")}v(F&&typeof F.type=="string"&&U(F)===x.fingerprint,"INVALID_RECEIPT")}t&&(w(L),v(L.displayTheme==="standard"||L.unlocks.includes(L.displayTheme)&&!!e.displayFor(L.displayTheme),"DISPLAY_THEME"));let He=0,D=0;if(g){let x=a(ve);v(X(L.progress,x.progress)&&X(L.rewardClaims,x.rewardClaims),"INVALID_COLLECTOR_PROGRESS"),He=u(L,X,U)+x.rewardClaims.length*d.completion.coins,D=x.rewardClaims.length*d.completion.tokens}else m||(He=L.rewardClaims.length*d.rewardCoins,D=L.rewardClaims.length*d.rewardTokens);if(_){let x=Df(L,X,U);He+=x.coins,D+=x.tokens}if(f){let x=zf(L);He+=x.coins,D+=x.tokens}return v(L.wallet.coins===d.coins+He-W&&L.wallet.tokens===d.tokens+D-Ee*d.clawCost,"WALLET_CONSERVATION"),s(de(L)),L}function Je({profileId:L="game-"+globalThis.crypto.randomUUID(),draw:j}={}){v(C(L),"INVALID_PROFILE");let Ee={schema:b,ruleset:i,profileId:L,revision:0,wallet:{coins:d.coins,tokens:d.tokens},box:p.newSession(j,()=>"forest-"+L),inventory:[],layout:null,attempts:[],rewardClaims:[],unlocks:[p.SERIES_ID],progress:{level:1,xp:0},discovered:[],receipts:[]};return m&&(Ee.oddsVersion=d.oddsVersion),g&&(Ee.history=[],Ee.disposals=[]),_&&(Ee.incomeEvents=[]),f&&(Ee.rounds=[]),t&&(Ee.extraSeries={},Ee.seriesUnlocks=[],Ee.displayTheme="standard"),Ee.layout=n(de(Ee)),ye(Ee)}function we(L,j,Ee){let Ae=k(j),W={instanceId:$(L,(g?L.history.length:L.inventory.length)+1),catalogId:j,catalogVersion:P(j),assetId:Ae.assetId,assetVersion:Ae.assetVersion,provenance:Ee};L.inventory.push(W),g&&L.history.push(N(W)),L.discovered.includes(j)||L.discovered.push(j)}function Ke(L,j,Ee){v(L.wallet[j]>=Ee,"INSUFFICIENT_FUNDS"),L.wallet[j]-=Ee}function tt(L,j,Ee){v(E(j,["type","action","boxId"])||t&&E(j,["type","action","boxId","seriesId"])&&typeof j.seriesId=="string","INVALID_COMMAND");let Ae=j.seriesId??p.SERIES_ID,W=Ae!==p.SERIES_ID;v(!W||t&&Object.hasOwn(L.extraSeries,Ae),"SERIES_LOCKED");let qe=W?L.extraSeries[Ae]:null,_e=W?e.get(Ae).core:p,$e=W?qe.session:L.box;g&&j.action==="resume"&&L.history.some(Oe=>Oe.provenance.kind==="box"&&Oe.provenance.boxId===j.boxId)&&v(L.inventory.some(Oe=>Oe.provenance.kind==="box"&&Oe.provenance.boxId===j.boxId),"UNOWNED_INSTANCE");let ve=_e.transition($e,{type:j.action,boxId:j.boxId},Ee);if(ve===$e)return;j.action==="acquire"&&Ke(L,"coins",W?e.get(Ae).definition.boxCost:d.boxCost),W?L.extraSeries[Ae]={...qe,session:ve}:L.box=ve;let xt=new Set((g?L.history:L.inventory).filter(Oe=>Oe.provenance.kind==="box").map(Oe=>Oe.provenance.boxId));for(let Oe of _e.publicView(ve).collection)xt.has(Oe.sourceBoxId)||we(L,Oe.catalogId,{kind:"box",boxId:Oe.sourceBoxId})}function Fe(L,j){let Ee=L.attempts.find(Ae=>Ae.id===j.attemptId);return v(Ee&&Ee.generation===j.generation,"ATTEMPT_IDENTITY"),Ee}function gt(L,j,Ee,Ae,W){switch(j.type){case"box":tt(L,j,Ee);break;case"series-unlock":{v(t&&E(j,["type","seriesId"])&&typeof j.seriesId=="string","INVALID_COMMAND"),v(!L.unlocks.includes(j.seriesId),"SERIES_ALREADY_OPEN");let qe=e.openSeries(V(L),L.profileId,j.seriesId,L.progress.level,Ee);L.extraSeries[j.seriesId]=qe[j.seriesId],L.unlocks.push(j.seriesId),L.seriesUnlocks.push({id:Ae,seriesId:j.seriesId,before:L.history.length});break}case"start":{v(E(j,["type","generation","stock"])&&A(j.generation),"INVALID_COMMAND"),Z(j.stock),v(!R(L),"ATTEMPT_ACTIVE"),Ke(L,"tokens",d.clawCost),L.attempts.push({id:ee(L,L.attempts.length+1),generation:j.generation,stock:N(j.stock),captures:[],status:"pending"});break}case"capture":{v(E(j,["type","attemptId","generation","prizes"]),"INVALID_COMMAND"),Z(j.prizes),v(j.prizes.length>0,"EMPTY_CAPTURE");let qe=Fe(L,j);for(let _e of j.prizes){let $e=qe.captures.find(ve=>ve.bodyId===_e.bodyId);if($e){v(X($e,_e),"CAPTURE_CONFLICT");continue}v(qe.status==="pending"&&qe.stock.some(ve=>X(ve,_e)),"CAPTURE_NOT_ELIGIBLE"),qe.captures.push(N(_e)),we(L,_e.catalogId,{kind:"claw",attemptId:qe.id,bodyId:_e.bodyId})}break}case"settle":{v(E(j,["type","attemptId","generation","mode","confirmed"])&&["finished","interrupted","abandoned","failed-start"].includes(j.mode)&&typeof j.confirmed=="boolean","INVALID_COMMAND");let qe=Fe(L,j),_e=j.mode==="finished"?"finished":j.mode==="abandoned"?"abandoned":qe.captures.length?"interrupted":"refunded";if(v(j.mode!=="abandoned"||j.confirmed,"CONFIRM_ABANDON"),v(j.mode!=="failed-start"||!qe.captures.length,"FAILED_START_HAS_CAPTURE"),qe.status!=="pending"){v(qe.status===_e,"ATTEMPT_TERMINAL");break}qe.status=_e,_e==="refunded"&&(L.wallet.tokens+=d.clawCost);break}case"room":{v(E(j,["type","layoutRevision","command"])&&j.layoutRevision===L.layout.revision,"STALE_LAYOUT"),t&&j.command?.type==="display-theme"?(v(E(j.command,["type","seriesId"])&&(j.command.seriesId==="standard"||L.unlocks.includes(j.command.seriesId)&&!!e.displayFor(j.command.seriesId)),"DISPLAY_THEME"),L.displayTheme=j.command.seriesId):L.layout=r(de(L),j.command);break}case"sell":case"exchange":{v(g,"INVALID_COMMAND"),c(L,j,Ae,we);break}case"daily-gift":case"reserve-gift":{v(_,"INVALID_COMMAND"),Nf(L,j,Ae,W??Ua());break}case"activity-start":case"activity-flip":case"activity-hint":case"activity-sort":case"activity-cancel":{v(f,"INVALID_COMMAND"),kf(L,j,Ae);break}case"fixture-credit":v(!m&&E(j,["type"]),"INVALID_COMMAND"),L.rewardClaims.length||(L.rewardClaims.push("i1-fixture-credit"),L.wallet.coins+=d.rewardCoins,L.wallet.tokens+=d.rewardTokens);break;default:S("INVALID_COMMAND")}}function O(L,j,{draw:Ee,today:Ae}={}){ye(L),v(E(j,["profileId","expectedRevision","id","command"])&&j.profileId===L.profileId&&y(j.expectedRevision)&&A(j.id)&&j.command&&typeof j.command.type=="string","INVALID_REQUEST");let W=U(j.command);v(W.length<=16384,"COMMAND_LIMIT");let qe=L.receipts.find($e=>$e.id===j.id);if(qe)return v(qe.fingerprint===W,"REQUEST_CONFLICT"),L;v(j.expectedRevision===L.revision,"STALE_REVISION");let _e=N(L);return gt(_e,j.command,Ee,j.id,Ae),g&&l(_e),_e.revision++,v(y(_e.revision),"REVISION_EXHAUSTED"),_e.receipts.push({id:j.id,fingerprint:W}),he(_e),_e}function ne(L,{today:j}={}){ye(L);let Ee=p.publicView(L.box),Ae=new Map(L.inventory.filter(_e=>_e.provenance.kind==="box").map(_e=>[_e.provenance.boxId,_e.instanceId])),W=_e=>({..._e,instanceId:Ae.get(_e.sourceBoxId)}),qe=(_e,$e)=>({..._e,...$e?{odds:$e}:{},collection:(g?_e.collection.filter(ve=>Ae.has(ve.sourceBoxId)):_e.collection).map(W),active:_e.active?.toy?{..._e.active,toy:W(_e.active.toy)}:_e.active});return{schema:b,ruleset:i,...m?{oddsVersion:d.oddsVersion}:{},profileId:L.profileId,revision:L.revision,wallet:N(L.wallet),box:qe(Ee,g?p.publicOdds(new Set(L.discovered)):null),inventory:N(L.inventory),...t?{series:e.playerView(V(L),L.profileId,L.history).map(_e=>_e.unlocked?{..._e,box:qe(_e.box)}:_e)}:{},room:o(de(L)),unlocks:N(L.unlocks),progress:N(L.progress),discovered:N(L.discovered),pending:R(L)?N(R(L)):null,...g?{collector:h(L)}:{},..._?{income:Of(L,j??Ua())}:{},...f?{activities:Vf(L)}:{}}}function he(L){ye(L);let j=JSON.stringify({format:"gachabox-save",version:T,state:L});return v(B(j)<=bu,"SAVE_LIMIT"),j}function Re(L){v(typeof L=="string"&&L.length<=bu&&B(L)<=bu,"INVALID_SAVE_SIZE");let j;try{j=JSON.parse(L)}catch{S("INVALID_SAVE_JSON")}return v(E(j,["format","version","state"])&&j.format==="gachabox-save"&&j.version===T,"UNSUPPORTED_SAVE"),m&&j.state?.ruleset!==i&&S("RULESET_MISMATCH"),ye(j.state)}return Object.freeze({newGame:Je,validateState:ye,applyCommand:O,playerView:ne,encodeSave:he,decodeSave:Re})}var Gf=js(qs),hy=js(_i),dy=js(yi),fy=js(_s),py=js(xi),my=js(vi);var{newGame:WT,validateState:XT,applyCommand:YT,playerView:qT,encodeSave:KT,decodeSave:ZT}=Gf;function Ba(i){if(i===qs)return Gf;if(i===_i)return hy;if(i===yi)return dy;if(i===_s)return fy;if(i===xi)return py;if(i===vi)return my;throw Error("RULESET_MISMATCH")}var Js="gachabox-game-i1-fixture-v1",Tu="gachabox-game-economy-b-v1",Au="gachabox-game-economy-b-collection-v2",gy="gachabox-game-economy-b-income-v3",wu="gachabox-game-economy-b-activities-v4",Iu="gachabox-game-economy-b-series-v5",Ru="gachabox-game-c6d-private-review-v5",_y=i=>typeof i=="string"&&/^gachabox-game-c6b-test-[a-zA-Z0-9-]{1,100}$/.test(i);function yy(i){if(i===Js||typeof i=="string"&&/^gachabox-game-i1-test-[a-zA-Z0-9-]{1,100}$/.test(i))return qs;if(i===Tu||typeof i=="string"&&/^gachabox-game-i3-test-[a-zA-Z0-9-]{1,100}$/.test(i))return _i;if(i===Au||typeof i=="string"&&/^gachabox-game-i4-test-[a-zA-Z0-9-]{1,100}$/.test(i))return yi;if(i===gy||typeof i=="string"&&/^gachabox-game-i5-test-[a-zA-Z0-9-]{1,100}$/.test(i))return _s;if(i===wu||typeof i=="string"&&/^gachabox-game-i5bc-test-[a-zA-Z0-9-]{1,100}$/.test(i))return xi;if(i===Iu||i===Ru||_y(i))return vi;throw Error("UNSAFE_DB_NAME")}var Eu="game",Hf="active",Wf="recovery";function xy(i){return new Promise((e,t)=>{let n=indexedDB.open(i,1),s=!1;n.onupgradeneeded=()=>n.result.createObjectStore(Eu),n.onerror=()=>t(n.error||Error("DB_OPEN")),n.onblocked=()=>{s=!0,t(Error("DB_BLOCKED"))},n.onsuccess=()=>{let r=n.result;if(s){r.close();return}r.onversionchange=()=>r.close(),e(r)}})}function vy(i,e,t,n=Hf){return new Promise((s,r)=>{let o,a,l;try{o=i.transaction(Eu,e)}catch(h){r(h);return}o.oncomplete=()=>s(a),o.onabort=()=>r(l||o.error||Error("DB_ABORTED")),o.onerror=()=>{};let c=o.objectStore(Eu),u=c.get(n);u.onsuccess=()=>{try{let h=t(u.result);a=h.value,Object.hasOwn(h,"recovery")&&c.put(h.recovery,Wf),Object.hasOwn(h,"state")&&h.state!==u.result&&c.put(h.state,Hf)}catch(h){l=h,o.abort()}}})}async function Xf({databaseName:i=Js,fixtureOptions:e={}}={}){return Sy(i,e,Ba(yy(i)))}async function Sy(i,e,t){let{newGame:n,validateState:s,applyCommand:r,playerView:o,encodeSave:a,decodeSave:l}=t,c=await xy(i),u=!1,h=(_,g,m)=>u?Promise.reject(Error("DB_CLOSED")):vy(c,_,g,m),d=_=>_===void 0?n(e):s(_),f=_=>{if(_===void 0)throw Error("NO_PROFILE");return s(_)};return Object.freeze({getView:()=>h("readwrite",_=>{let g=d(_);return{state:g,value:o(g)}}),dispatch:_=>h("readwrite",g=>{let m=f(g),p=r(m,_,{draw:e.draw});return{state:p,value:o(p)}}),exportSave:()=>h("readonly",_=>({value:a(f(_))})),exportRaw:()=>h("readonly",_=>({value:_===void 0?null:JSON.stringify(_)})),exportRecovery:()=>h("readonly",_=>({value:_===void 0?null:JSON.stringify(_)}),Wf),restoreEmpty:_=>h("readwrite",g=>{let m=l(_);if(g!==void 0){let p=f(g);if(a(p)!==a(m))throw Error("RESTORE_REQUIRES_EMPTY_DB");return{value:o(p)}}return{state:m,value:o(m)}}),replace:(_,{confirmed:g=!1,profileId:m,expectedRevision:p}={})=>h("readwrite",b=>{let T=f(b),S=l(_);if(!g)throw Error("CONFIRM_RESTORE");if(T.profileId!==m||S.profileId!==m||T.revision!==p)throw Error("RESTORE_CONFLICT");if(T.attempts.some(E=>E.status==="pending"))throw Error("ATTEMPT_ACTIVE");let v={...S,revision:Math.max(T.revision,S.revision)+1};return s(v),a(v),{state:v,recovery:T,value:o(v)}}),restoreCorrupt:(_,{confirmed:g=!1,expectedRaw:m}={})=>h("readwrite",p=>{if(p===void 0||!g||typeof m!="string"||JSON.stringify(p)!==m)throw Error("RECOVERY_CONFLICT");let b=!0;try{s(p)}catch{b=!1}if(b)throw Error("USE_NORMAL_RESTORE");let T=l(_);if(p?.profileId!==T.profileId)throw Error("RECOVERY_PROFILE");let S=Number.isSafeInteger(p.revision)&&p.revision>=0?p.revision:0,v={...T,revision:Math.max(S,T.revision)+1};return s(v),a(v),{state:v,recovery:p,value:o(v)}}),close:()=>{u||(u=!0,c.close())}})}import{reviewOnly as by}from"./content-pack.mjs";var $s="economy-b-series-v5",oA=Ia($s),aA=Ba($s),ao=$s===vi,Yf=$s===xi||ao,qf=$s===yi||Yf,My=$s===_i||qf,Kf=ao?by?Ru:Iu:Yf?wu:qf?Au:My?Tu:Js;async function Ey(i,e=globalThis.navigator?.locks){if(!e||typeof e.request!="function")throw Error("GAME_LOCK_UNAVAILABLE");let t,n,s,r=!1,o=new Promise((u,h)=>{t=u,n=h}),a=new Promise(u=>{s=u}),l;try{l=e.request("gachabox-integrated:"+i,{mode:"exclusive",ifAvailable:!0},async u=>{if(!u){n(Error("GAME_ALREADY_OPEN"));return}r=!0,t();try{await a}finally{r=!1}})}catch(u){n(u)}let c=Promise.resolve(l);return c.catch(n),await o,Object.freeze({get active(){return r},async release(){s(),await c}})}async function Zf({databaseName:i=Js,fixtureOptions:e,locks:t}={}){let n=await Ey(i,t),s;try{s=await Xf({databaseName:i,fixtureOptions:e});let r=await s.getView();if(r.pending){let u=r.pending;r=await s.dispatch(ga(r,{type:"settle",attemptId:u.id,generation:u.generation,mode:"interrupted",confirmed:!1},"recover-"+globalThis.crypto.randomUUID()))}let o=!1,a=null,l=Promise.resolve(),c=u=>{if(o||!n.active)return Promise.reject(Error("GAME_SESSION_CLOSED"));let h=l.then(()=>{if(!n.active)throw Error("GAME_LEASE_LOST");return u()});return l=h.catch(()=>{}),h};return Object.freeze({getView:()=>c(()=>s.getView()),dispatch:u=>c(()=>s.dispatch(u)),command:(u,h)=>c(async()=>s.dispatch(ga(await s.getView(),u,h))),exportSave:()=>c(()=>s.exportSave()),exportRaw:()=>c(()=>s.exportRaw()),exportRecovery:()=>c(()=>s.exportRecovery()),replace:(u,h)=>c(()=>s.replace(u,h)),restoreCorrupt:(u,h)=>c(()=>s.restoreCorrupt(u,h)),get active(){return!o&&n.active},close(){return a||(o=!0,a=l.then(async()=>{s.close(),await n.release()})),a}})}catch(r){throw s?.close(),await n.release(),r}}var co=null,Ha={},ys=!1,ka=!1,Cu=!1,za=null,Va=i=>document.getElementById(i),Xa=()=>ys;function jf(i){let e=i?.wallet;Va("game-coins").textContent=e?String(e.coins):"\u2014",Va("game-tokens").textContent=e?String(e.tokens):"\u2014",Va("game-count").textContent=i?String(i.inventory?.length??i.inventoryCount??0):"\u2014"}function Ga(i=""){let e=Va("game-notice");e.textContent=i,e.hidden=!i}function Jf(i){if(ys)throw Error("GAME_LEAVING");Ha=i}function $f(){return ys?Promise.reject(Error("GAME_LEAVING")):(co||(co=Zf({databaseName:Kf}).then(async i=>{if(ys)throw await i.close(),Error("GAME_LEAVING");return i})),co)}function lo(){for(let i of document.querySelectorAll("[data-game-route]"))i.disabled=!Cu||ka||ys||i.hasAttribute("aria-current")}function Qf(){Cu=!0,lo()}function ep(){document.body.dataset.ready="true",Qf()}function tp(i){document.body.dataset.ready="error",Ga(i?.message==="GAME_ALREADY_OPEN"?"\u0418\u0433\u0440\u0430 \u0443\u0436\u0435 \u043E\u0442\u043A\u0440\u044B\u0442\u0430. \u0417\u0430\u043A\u0440\u043E\u0439 \u0434\u0440\u0443\u0433\u043E\u0435 \u043E\u043A\u043D\u043E GachaBox \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438 \u0432\u0445\u043E\u0434.":i?.message==="GAME_LOCK_UNAVAILABLE"?"\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u0443\u044E \u0438\u0433\u0440\u043E\u0432\u0443\u044E \u0441\u0435\u0441\u0441\u0438\u044E. \u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435 \u043D\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u043E.":"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0438\u0433\u0440\u0443. \u0412 \xAB\u0411\u0443\u0442\u0438\u043A\u0435\xBB \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F."),Qf()}async function np(){return za||(ys=!0,lo(),za=(async()=>{try{await Ha.stop?.()}finally{co&&await(await co.catch(()=>null))?.close()}})(),za)}var Ty=new Set(["index.html","claw.html","boxes.html","room.html"]);async function Wa(i){if(!Ty.has(i)||!Cu||ka||ys)return!1;ka=!0,lo(),Ga("");try{return Ha.canLeave&&!await Ha.canLeave()?(Ga("\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0434\u043E\u0436\u0434\u0438\u0441\u044C \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u044F \u0442\u0435\u043A\u0443\u0449\u0435\u0433\u043E \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F."),!1):(await np(),location.replace(new URL(i,document.baseURI).href),!0)}catch{return Ga("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0435\u0440\u0435\u0439\u0442\u0438. \u041E\u0442\u043A\u0440\u043E\u0439 \u0438\u0433\u0440\u0443 \u0437\u0430\u043D\u043E\u0432\u043E."),!1}finally{ka=!1,lo()}}for(let i of document.querySelectorAll("[data-game-route]")){let e=null,t=()=>{let n=e;e=null,n&&i.hasPointerCapture(n.id)&&i.releasePointerCapture(n.id)};i.addEventListener("pointerdown",n=>{i.disabled||e||n.button!==0||((n.pointerType==="touch"||n.pointerType==="pen")&&n.preventDefault(),e={id:n.pointerId,x:n.clientX,y:n.clientY},i.setPointerCapture(n.pointerId))}),i.addEventListener("pointerup",n=>{if(e?.id!==n.pointerId)return;let s=e;t(),n.preventDefault();let r=i.getBoundingClientRect();!i.disabled&&Math.hypot(n.clientX-s.x,n.clientY-s.y)<=18&&n.clientX>=r.left&&n.clientX<=r.right&&n.clientY>=r.top&&n.clientY<=r.bottom&&Wa(i.dataset.gameRoute)});for(let n of["pointercancel","lostpointercapture"])i.addEventListener(n,s=>{e?.id===s.pointerId&&t()});i.addEventListener("click",n=>{n.preventDefault(),!i.disabled&&n.detail===0&&!n.pointerType&&Wa(i.dataset.gameRoute)})}lo();window.addEventListener("pagehide",()=>{np().catch(()=>{})});window.addEventListener("pageshow",i=>{i.persisted&&location.reload()});var ip=ao?Ys(bi):no,sp=(i,e)=>({profileId:e.source.sessionId,revision:e.source.revision,inventory:e.items,layout:i}),uo=null;function ho(i,e){if(i.source===null)return Ma(i,e);if(ao){if(!uo||uo.profileId!==i.source.sessionId||uo.revision!==i.source.revision)throw Error("STALE_ALBUM");return uo.room.album}return ip.roomView(sp(e,i)).album}function Pu(i,e,t,n){try{let s={...n,yaw:Ql(n.yaw)};return ip.roomTransition(sp(i,e),{type:t,...s}),{valid:!0,pose:s}}catch(s){return{valid:!1,reason:String(s?.message??s)}}}var Lu=(i,e,t)=>Pu(i,e,"place",t),rp=(i,e,t)=>Pu(i,e,"furniture",t),op=(i,e,t)=>Pu(i,e,"decor",t);async function ap(){let i=await $f(),e=t=>(uo=t,Xa()||jf(t),t);return pf({getView:async()=>e(await i.getView()),dispatch:async t=>e(await i.dispatch(t)),close:()=>{}})}function Nu(i=Qr,e=eo){let{GLADE:t,DECOR:n,GLADE_STYLES:s,decorGeometry:r,decorVerdict:o,locationOf:a,placementVerdict:l,worldPose:c,roomProjection:u,gladeFootprint:h,readLayout:d}=e,{GEOMETRY:f,FURNITURE:_,STYLES:g,DEFAULT_STYLE:m,itemGeometry:p,canonicalYaw:b,furnitureGeometry:T,furnitureRect:S,worldToLocal:v}=i,E=Object.freeze({...t,x:0,z:0,parentId:"glade"});return Object.freeze({GLADE:t,DECOR:n,GLADE_STYLES:s,decorGeometry:r,decorVerdict:o,locationOf:a,placementVerdict:l,worldPose:c,GEOMETRY:f,FURNITURE:_,STYLES:g,DEFAULT_STYLE:m,itemGeometry:p,canonicalYaw:b,furnitureGeometry:T,furnitureRect:S,worldToLocal:v,supportGeometry:U=>U===t.id?E:i.supportGeometry(U),worldSupport:(U,X)=>X===t.id?{...E,yaw:0}:i.worldSupport(u(U),X),footprint:(U,X)=>X.supportId===t.id?h(U,X):i.footprint(U,X),furnitureVerdict:(U,X,B)=>i.furnitureVerdict(u(U),X,B),initialLayout:U=>d(void 0,U)})}var{GLADE:bA,DECOR:MA,GLADE_STYLES:EA,decorGeometry:TA,decorVerdict:AA,locationOf:wA,placementVerdict:IA,worldPose:RA,GEOMETRY:CA,FURNITURE:PA,STYLES:LA,DEFAULT_STYLE:NA,itemGeometry:DA,canonicalYaw:OA,furnitureGeometry:UA,furnitureRect:FA,worldToLocal:BA,supportGeometry:zA,worldSupport:kA,footprint:VA,furnitureVerdict:GA,initialLayout:HA}=Nu();var{second:Ay,third:wy}=Sa(bi),{GLADE:Ot,DECOR:cp,GLADE_STYLES:Du,decorGeometry:lp,decorVerdict:KA,locationOf:up,placementVerdict:ZA,worldPose:Ya,GEOMETRY:Ou,FURNITURE:hp,STYLES:Uu,DEFAULT_STYLE:jA,itemGeometry:Fu,canonicalYaw:Bu,furnitureGeometry:dp,furnitureRect:JA,worldToLocal:fp,supportGeometry:Qs,worldSupport:zu,footprint:pp,furnitureVerdict:$A,initialLayout:ku}=Nu(Ay,wy);var is={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ss={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},im=0,Eh=1,sm=2;var qo=1,rm=2,Dr=3,ci=0,on=1,Bn=2,Us=0,Or=1,Th=2,Ah=3,wh=4,om=5;var Fs=100,am=101,cm=102,lm=103,um=104,hm=200,dm=201,fm=202,pm=203,Ih=204,Rh=205,mm=206,gm=207,_m=208,ym=209,xm=210,vm=211,Sm=212,bm=213,Mm=214,vc=0,Sc=1,bc=2,mr=3,Mc=4,Ec=5,Tc=6,Ac=7,Wc=0,Em=1,Tm=2,li=0,Ch=1,Ph=2,Lh=3,Ko=4,Nh=5,Dh=6,Oh=7,hh="attached",Am="detached",Uh=300,Bs=301,Ur=302,Xc=303,Yc=304,es=1e3,Un=1001,gr=1002,zt=1003,qc=1004;var zs=1005;var Yt=1006,Fr=1007;var zn=1008;var An=1009,Fh=1010,Bh=1011,Br=1012,Kc=1013,jn=1014,Ln=1015,Jn=1016,Zc=1017,jc=1018,ks=1020,zh=35902,kh=35899,Vh=1021,Gh=1022,kn=1023,Ci=1026,Bi=1027,Jc=1028,$c=1029,rs=1030,Qc=1031;var el=1033,Zo=33776,jo=33777,Jo=33778,$o=33779,tl=35840,nl=35841,il=35842,sl=35843,rl=36196,ol=37492,al=37496,cl=37488,ll=37489,Qo=37490,ul=37491,hl=37808,dl=37809,fl=37810,pl=37811,ml=37812,gl=37813,_l=37814,yl=37815,xl=37816,vl=37817,Sl=37818,bl=37819,Ml=37820,El=37821,Tl=36492,Al=36494,wl=36495,Il=36283,Rl=36284,ea=36285,Cl=36286;var Es=2300,Ts=2301,yc=2302,dh=2303,fh=2400,ph=2401,mh=2402,wm=2500;var Hh=0,ta=1,zr=2,Im=3200;var na=0,Rm=1,zi="",Pt="srgb",yn="srgb-linear",Eo="linear",Mt="srgb";var xc=7680;var Cm=519,Pm=512,Lm=513,Nm=514,Wh=515,Dm=516,Om=517,Xh=518,Yh=519,qh=35044;var Kh="300 es",Fn=2e3,_r=2001;function Iy(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ry(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Um(){let i=yr("canvas");return i.style.display="block",i}var mp={},xr=null;function To(...i){let e="THREE."+i.shift();xr?xr("log",e,...i):console.log(e,...i)}function Fm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ge(...i){i=Fm(i);let e="THREE."+i.shift();if(xr)xr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function je(...i){i=Fm(i);let e="THREE."+i.shift();if(xr)xr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ms(...i){let e=i.join(" ");e in mp||(mp[e]=!0,Ge(...i))}function Bm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var zm={[vc]:vc,[bc]:Tc,[Mc]:Mc,[mr]:Ec,[Sc]:Sc,[Tc]:bc,[Ac]:Ac,[Ec]:mr},Kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gp=1234567,bo=Math.PI/180,As=180/Math.PI;function ui(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function Zh(i,e){return(i%e+e)%e}function Cy(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Py(i,e,t){return i!==e?(t-i)/(e-i):0}function Mo(i,e,t){return(1-t)*i+t*e}function Ly(i,e,t,n){return Mo(i,e,1-Math.exp(-t*n))}function Ny(i,e=1){return e-Math.abs(Zh(i,e*2)-e)}function Dy(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Oy(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Uy(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Fy(i,e){return i+Math.random()*(e-i)}function By(i){return i*(.5-Math.random())}function zy(i){i!==void 0&&(gp=i);let e=gp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ky(i){return i*bo}function Vy(i){return i*As}function Gy(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Hy(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function jh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wy(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),_=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*_,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*_,a*c);break;case"ZYZ":i.set(l*_,l*f,a*u,a*c);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jh(i,e){if(e.constructor===Float32Array)return i;let t=Pl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function $h(i,e){if(e.constructor===Float32Array)return i;let t=Pl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var kr={DEG2RAD:bo,RAD2DEG:As,generateUUID:ui,clamp:ht,euclideanModulo:Zh,mapLinear:Cy,inverseLerp:Py,lerp:Mo,damp:Ly,pingpong:Ny,smoothstep:Dy,smootherstep:Oy,randInt:Uy,randFloat:Fy,randFloatSpread:By,seededRandom:zy,degToRad:ky,radToDeg:Vy,isPowerOfTwo:Gy,ceilPowerOfTwo:Hy,floorPowerOfTwo:jh,setQuaternionFromProperEuler:Wy,normalize:$h,denormalize:Jh},We=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],_=r[o+2],g=r[o+3];if(h!==g||l!==d||c!==f||u!==_){let m=l*d+c*f+u*_+h*g;m<0&&(d=-d,f=-f,_=-_,g=-g,m=-m);let p=1-a;if(m<.9995){let b=Math.acos(m),T=Math.sin(b);p=Math.sin(p*b)/T,a=Math.sin(a*b)/T,l=l*p+d*a,c=c*p+f*a,u=u*p+_*a,h=h*p+g*a}else{l=l*p+d*a,c=c*p+f*a,u=u*p+_*a,h=h*p+g*a;let b=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=b,c*=b,u*=b,h*=b}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],_=r[o+3];return e[t]=a*_+u*h+l*f-c*d,e[t+1]=l*_+u*d+c*h-a*f,e[t+2]=c*_+u*f+a*d-l*h,e[t+3]=u*_-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h-d*f*_;break;case"YXZ":this._x=d*u*h+c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h+d*f*_;break;case"ZXY":this._x=d*u*h-c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h-d*f*_;break;case"ZYX":this._x=d*u*h-c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h+d*f*_;break;case"YZX":this._x=d*u*h+c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h-d*f*_;break;case"XZY":this._x=d*u*h-c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h+d*f*_;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_p.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_p.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vu.copy(this).projectOnVector(e),this.sub(Vu)}reflect(e){return this.sub(Vu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vu=new Y,_p=new fn,Qe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],_=n[8],g=s[0],m=s[3],p=s[6],b=s[1],T=s[4],S=s[7],v=s[2],E=s[5],y=s[8];return r[0]=o*g+a*b+l*v,r[3]=o*m+a*T+l*E,r[6]=o*p+a*S+l*y,r[1]=c*g+u*b+h*v,r[4]=c*m+u*T+h*E,r[7]=c*p+u*S+h*y,r[2]=d*g+f*b+_*v,r[5]=d*m+f*T+_*E,r[8]=d*p+f*S+_*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,_=t*h+n*d+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return e[0]=h*g,e[1]=(s*c-u*n)*g,e[2]=(a*n-s*o)*g,e[3]=d*g,e[4]=(u*t-s*l)*g,e[5]=(s*r-a*t)*g,e[6]=f*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ms("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gu.makeScale(e,t)),this}rotate(e){return Ms("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gu.makeRotation(-e)),this}translate(e,t){return Ms("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gu=new Qe,yp=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xp=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xy(){let i={enabled:!0,workingColorSpace:yn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(s.r=pr(s.r),s.g=pr(s.g),s.b=pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?Eo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yn]:{primaries:e,whitePoint:n,transfer:Eo,toXYZ:yp,fromXYZ:xp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:yp,fromXYZ:xp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),i}var ut=Xy();function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var er,wc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{er===void 0&&(er=yr("canvas")),er.width=e.width,er.height=e.height;let s=er.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=er}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ri(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ri(t[n]/255)*255):t[n]=Ri(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yy=0,vr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yy++}),this.uuid=ui(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Hu(s[o].image)):r.push(Hu(s[o]))}else r=Hu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Hu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var qy=0,Wu=new Y,qt=class i extends Kn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Un,s=Un,r=Yt,o=zn,a=kn,l=An,c=i.DEFAULT_ANISOTROPY,u=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qy++}),this.uuid=ui(),this.name="",this.source=new vr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wu).x}get height(){return this.source.getSize(Wu).y}get depth(){return this.source.getSize(Wu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case es:e.x=e.x-Math.floor(e.x);break;case Un:e.x=e.x<0?0:1;break;case gr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case es:e.y=e.y-Math.floor(e.y);break;case Un:e.y=e.y<0?0:1;break;case gr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=Uh;qt.DEFAULT_ANISOTROPY=1;var At=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],_=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,S=(f+1)/2,v=(p+1)/2,E=(u+d)/4,y=(h+g)/4,M=(_+m)/4;return T>S&&T>v?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=E/n,r=y/n):S>v?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=M/s):v<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),n=y/r,s=M/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-_)*(m-_)+(h-g)*(h-g)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(m-_)/b,this.y=(h-g)/b,this.z=(d-u)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ic=class extends Kn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new qt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new vr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Ic{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ao=class extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rc=class extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var it=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,u,h,d,f,_,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,d,f,_,g,m)}set(e,t,n,s,r,o,a,l,c,u,h,d,f,_,g,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=_,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/tr.setFromMatrixColumn(e,0).length(),r=1/tr.setFromMatrixColumn(e,1).length(),o=1/tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,_=a*u,g=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+_*c,t[5]=d-g*c,t[9]=-a*l,t[2]=g-d*c,t[6]=_+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,_=c*u,g=c*h;t[0]=d+g*a,t[4]=_*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-_,t[6]=g+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,_=c*u,g=c*h;t[0]=d-g*a,t[4]=-o*h,t[8]=_+f*a,t[1]=f+_*a,t[5]=o*u,t[9]=g-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,_=a*u,g=a*h;t[0]=l*u,t[4]=_*c-f,t[8]=d*c+g,t[1]=l*h,t[5]=g*c+d,t[9]=f*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,_=a*l,g=a*c;t[0]=l*u,t[4]=g-d*h,t[8]=_*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+_,t[10]=d-g*h}else if(e.order==="XZY"){let d=o*l,f=o*c,_=a*l,g=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+g,t[5]=o*u,t[9]=f*h-_,t[2]=_*h-f,t[6]=a*u,t[10]=g*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ky,e,Zy)}lookAt(e,t,n){let s=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),qi.crossVectors(n,In),qi.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),qi.crossVectors(n,In)),qi.normalize(),qa.crossVectors(In,qi),s[0]=qi.x,s[4]=qa.x,s[8]=In.x,s[1]=qi.y,s[5]=qa.y,s[9]=In.y,s[2]=qi.z,s[6]=qa.z,s[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],_=n[2],g=n[6],m=n[10],p=n[14],b=n[3],T=n[7],S=n[11],v=n[15],E=s[0],y=s[4],M=s[8],A=s[12],C=s[1],N=s[5],U=s[9],X=s[13],B=s[2],$=s[6],ee=s[10],R=s[14],k=s[3],H=s[7],P=s[11],V=s[15];return r[0]=o*E+a*C+l*B+c*k,r[4]=o*y+a*N+l*$+c*H,r[8]=o*M+a*U+l*ee+c*P,r[12]=o*A+a*X+l*R+c*V,r[1]=u*E+h*C+d*B+f*k,r[5]=u*y+h*N+d*$+f*H,r[9]=u*M+h*U+d*ee+f*P,r[13]=u*A+h*X+d*R+f*V,r[2]=_*E+g*C+m*B+p*k,r[6]=_*y+g*N+m*$+p*H,r[10]=_*M+g*U+m*ee+p*P,r[14]=_*A+g*X+m*R+p*V,r[3]=b*E+T*C+S*B+v*k,r[7]=b*y+T*N+S*$+v*H,r[11]=b*M+T*U+S*ee+v*P,r[15]=b*A+T*X+S*R+v*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],_=e[3],g=e[7],m=e[11],p=e[15],b=l*f-c*d,T=a*f-c*h,S=a*d-l*h,v=o*f-c*u,E=o*d-l*u,y=o*h-a*u;return t*(g*b-m*T+p*S)-n*(_*b-m*v+p*E)+s*(_*T-g*v+p*y)-r*(_*S-g*E+m*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],_=e[12],g=e[13],m=e[14],p=e[15],b=t*a-n*o,T=t*l-s*o,S=t*c-r*o,v=n*l-s*a,E=n*c-r*a,y=s*c-r*l,M=u*g-h*_,A=u*m-d*_,C=u*p-f*_,N=h*m-d*g,U=h*p-f*g,X=d*p-f*m,B=b*X-T*U+S*N+v*C-E*A+y*M;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/B;return e[0]=(a*X-l*U+c*N)*$,e[1]=(s*U-n*X-r*N)*$,e[2]=(g*y-m*E+p*v)*$,e[3]=(d*E-h*y-f*v)*$,e[4]=(l*C-o*X-c*A)*$,e[5]=(t*X-s*C+r*A)*$,e[6]=(m*S-_*y-p*T)*$,e[7]=(u*y-d*S+f*T)*$,e[8]=(o*U-a*C+c*M)*$,e[9]=(n*C-t*U-r*M)*$,e[10]=(_*E-g*S+p*b)*$,e[11]=(h*S-u*E-f*b)*$,e[12]=(a*A-o*N-l*M)*$,e[13]=(t*N-n*A+s*M)*$,e[14]=(g*T-_*v-m*b)*$,e[15]=(u*v-h*T+d*b)*$,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,_=r*h,g=o*u,m=o*h,p=a*h,b=l*c,T=l*u,S=l*h,v=n.x,E=n.y,y=n.z;return s[0]=(1-(g+p))*v,s[1]=(f+S)*v,s[2]=(_-T)*v,s[3]=0,s[4]=(f-S)*E,s[5]=(1-(d+p))*E,s[6]=(m+b)*E,s[7]=0,s[8]=(_+T)*y,s[9]=(m-b)*y,s[10]=(1-(d+g))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=tr.set(s[0],s[1],s[2]).length(),a=tr.set(s[4],s[5],s[6]).length(),l=tr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Xn.copy(this);let c=1/o,u=1/a,h=1/l;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=u,Xn.elements[5]*=u,Xn.elements[6]*=u,Xn.elements[8]*=h,Xn.elements[9]*=h,Xn.elements[10]*=h,t.setFromRotationMatrix(Xn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Fn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),_,g;if(l)_=r/(o-r),g=o*r/(o-r);else if(a===Fn)_=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===_r)_=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Fn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),_,g;if(l)_=1/(o-r),g=o/(o-r);else if(a===Fn)_=-2/(o-r),g=-(o+r)/(o-r);else if(a===_r)_=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},tr=new Y,Xn=new it,Ky=new Y(0,0,0),Zy=new Y(1,1,1),qi=new Y,qa=new Y,In=new Y,vp=new it,Sp=new fn,ni=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sp.setFromEuler(this),this.setFromQuaternion(Sp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var Sr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jy=0,bp=new Y,nr=new fn,Mi=new it,Ka=new Y,fo=new Y,Jy=new Y,$y=new fn,Mp=new Y(1,0,0),Ep=new Y(0,1,0),Tp=new Y(0,0,1),Ap={type:"added"},Qy={type:"removed"},ir={type:"childadded",child:null},Xu={type:"childremoved",child:null},Lt=class i extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jy++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Y,t=new ni,n=new fn,s=new Y(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new Qe}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.multiply(nr),this}rotateOnWorldAxis(e,t){return nr.setFromAxisAngle(e,t),this.quaternion.premultiply(nr),this}rotateX(e){return this.rotateOnAxis(Mp,e)}rotateY(e){return this.rotateOnAxis(Ep,e)}rotateZ(e){return this.rotateOnAxis(Tp,e)}translateOnAxis(e,t){return bp.copy(e).applyQuaternion(this.quaternion),this.position.add(bp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mp,e)}translateY(e){return this.translateOnAxis(Ep,e)}translateZ(e){return this.translateOnAxis(Tp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ka.copy(e):Ka.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(fo,Ka,this.up):Mi.lookAt(Ka,fo,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),nr.setFromRotationMatrix(Mi),this.quaternion.premultiply(nr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ap),ir.child=e,this.dispatchEvent(ir),ir.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qy),Xu.child=e,this.dispatchEvent(Xu),Xu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ap),ir.child=e,this.dispatchEvent(ir),ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,e,Jy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,$y,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Lt.DEFAULT_UP=new Y(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wt=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ex={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,_=.005;c.inputState.pinching&&d>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ex)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},km={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},Za={h:0,s:0,l:0};function Yu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=Zh(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Yu(o,r,e+1/3),this.g=Yu(o,r,e),this.b=Yu(o,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Pt){function n(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let n=km[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return ut.workingToColorSpace(hn.copy(this),e),Math.round(ht(hn.r*255,0,255))*65536+Math.round(ht(hn.g*255,0,255))*256+Math.round(ht(hn.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(hn.copy(this),t);let n=hn.r,s=hn.g,r=hn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=Pt){ut.workingToColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,s=hn.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ki),this.setHSL(Ki.h+e,Ki.s+t,Ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ki),e.getHSL(Za);let n=Mo(Ki.h,Za.h,t),s=Mo(Ki.s,Za.s,t),r=Mo(Ki.l,Za.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new Ye;Ye.NAMES=km;var ws=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yn=new Y,Ei=new Y,qu=new Y,Ti=new Y,sr=new Y,rr=new Y,wp=new Y,Ku=new Y,Zu=new Y,ju=new Y,Ju=new At,$u=new At,Qu=new At,Qi=class i{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Yn.subVectors(e,t),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Yn.subVectors(s,t),Ei.subVectors(n,t),qu.subVectors(e,t);let o=Yn.dot(Yn),a=Yn.dot(Ei),l=Yn.dot(qu),c=Ei.dot(Ei),u=Ei.dot(qu),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,_=(o*u-a*l)*d;return r.set(1-f-_,_,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ti.x),l.addScaledVector(o,Ti.y),l.addScaledVector(a,Ti.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ju.setScalar(0),$u.setScalar(0),Qu.setScalar(0),Ju.fromBufferAttribute(e,t),$u.fromBufferAttribute(e,n),Qu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ju,r.x),o.addScaledVector($u,r.y),o.addScaledVector(Qu,r.z),o}static isFrontFacing(e,t,n,s){return Yn.subVectors(n,t),Ei.subVectors(e,t),Yn.cross(Ei).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Yn.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;sr.subVectors(s,n),rr.subVectors(r,n),Ku.subVectors(e,n);let l=sr.dot(Ku),c=rr.dot(Ku);if(l<=0&&c<=0)return t.copy(n);Zu.subVectors(e,s);let u=sr.dot(Zu),h=rr.dot(Zu);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(sr,o);ju.subVectors(e,r);let f=sr.dot(ju),_=rr.dot(ju);if(_>=0&&f<=_)return t.copy(r);let g=f*c-l*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(n).addScaledVector(rr,a);let m=u*_-f*h;if(m<=0&&h-u>=0&&f-_>=0)return wp.subVectors(r,s),a=(h-u)/(h-u+(f-_)),t.copy(s).addScaledVector(wp,a);let p=1/(m+g+d);return o=g*p,a=d*p,t.copy(n).addScaledVector(sr,o).addScaledVector(rr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ft=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ja.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(e.matrixWorld),this.union(ja)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(po),Ja.subVectors(this.max,po),or.subVectors(e.a,po),ar.subVectors(e.b,po),cr.subVectors(e.c,po),Zi.subVectors(ar,or),ji.subVectors(cr,ar),xs.subVectors(or,cr);let t=[0,-Zi.z,Zi.y,0,-ji.z,ji.y,0,-xs.z,xs.y,Zi.z,0,-Zi.x,ji.z,0,-ji.x,xs.z,0,-xs.x,-Zi.y,Zi.x,0,-ji.y,ji.x,0,-xs.y,xs.x,0];return!eh(t,or,ar,cr,Ja)||(t=[1,0,0,0,1,0,0,0,1],!eh(t,or,ar,cr,Ja))?!1:($a.crossVectors(Zi,ji),t=[$a.x,$a.y,$a.z],eh(t,or,ar,cr,Ja))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ai=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],qn=new Y,ja=new Ft,or=new Y,ar=new Y,cr=new Y,Zi=new Y,ji=new Y,xs=new Y,po=new Y,Ja=new Y,$a=new Y,vs=new Y;function eh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){vs.fromArray(i,r);let a=s.x*Math.abs(vs.x)+s.y*Math.abs(vs.y)+s.z*Math.abs(vs.z),l=e.dot(vs),c=t.dot(vs),u=n.dot(vs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Gt=new Y,Qa=new We,tx=0,sn=class extends Kn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=qh,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=e!==void 0?Pl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qa.fromBufferAttribute(this,t),Qa.applyMatrix3(e),this.setXY(t,Qa.x,Qa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$h(e,this.array)}};var wo=class extends sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Io=class extends sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Nt=class extends sn{constructor(e,t,n){super(new Float32Array(e),t,n)}},nx=new Ft,mo=new Y,th=new Y,Mn=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):nx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mo.subVectors(e,this.center);let t=mo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(mo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(th.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mo.copy(e.center).add(th)),this.expandByPoint(mo.copy(e.center).sub(th))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ix=0,On=new it,nh=new Lt,lr=new Y,Rn=new Ft,go=new Ft,Qt=new Y,rn=class i extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Iy(e)?Io:wo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return nh.lookAt(e),nh.updateMatrix(),this.applyMatrix4(nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Nt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ft);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];go.setFromBufferAttribute(a),this.morphTargetsRelative?(Qt.addVectors(Rn.min,go.min),Rn.expandByPoint(Qt),Qt.addVectors(Rn.max,go.max),Rn.expandByPoint(Qt)):(Rn.expandByPoint(go.min),Rn.expandByPoint(go.max))}Rn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Qt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Qt.fromBufferAttribute(a,c),l&&(lr.fromBufferAttribute(e,c),Qt.add(lr)),s=Math.max(s,n.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new Y,l[A]=new Y;let u=new Y,h=new Y,d=new Y,f=new We,_=new We,g=new We,m=new Y,p=new Y;function b(A,C,N){c[A]=c[C]=c[N]=1,u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,N),f.fromBufferAttribute(r,A),_.fromBufferAttribute(r,C),g.fromBufferAttribute(r,N),h.sub(u),d.sub(u),_.sub(f),g.sub(f);let U=1/(_.x*g.y-g.x*_.y);isFinite(U)&&(m.copy(h).multiplyScalar(g.y).addScaledVector(d,-_.y).multiplyScalar(U),p.copy(d).multiplyScalar(_.x).addScaledVector(h,-g.x).multiplyScalar(U),a[A].add(m),a[C].add(m),a[N].add(m),l[A].add(p),l[C].add(p),l[N].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let A=0,C=T.length;A<C;++A){let N=T[A],U=N.start,X=N.count;for(let B=U,$=U+X;B<$;B+=3)b(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let S=new Y,v=new Y,E=new Y,y=new Y;function M(A){E.fromBufferAttribute(s,A),y.copy(E);let C=a[A];S.copy(C),S.sub(E.multiplyScalar(E.dot(C))).normalize(),v.crossVectors(y,C);let U=v.dot(l[A])<0?-1:1;o.setXYZW(A,S.x,S.y,S.z,U)}for(let A=0,C=n.count;A<C;++A)c[A]&&M(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new Y,r=new Y,o=new Y,a=new Y,l=new Y,c=new Y,u=new Y,h=new Y;if(e)for(let d=0,f=e.count;d<f;d+=3){let _=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,_=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*u;for(let p=0;p<u;p++)d[_++]=c[f++]}return new sn(d,u,h)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=qh,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ip(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ip(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ip(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ui()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var _n=new Y,Er=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Pl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){To("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new sn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){To("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$h(e,this.data.array)}},ih=new Y,sx=new Y,rx=new Qe,dn=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ih.subVectors(n,t).cross(sx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ih),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rx.getNormalMatrix(e),s=this.coplanarPoint(ih).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ox=0,xn=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=Or,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ih,this.blendDst=Rh,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xc,this.stencilZFail=xc,this.stencilZPass=xc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new dn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new We().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new We().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var wi=new Y,sh=new Y,ec=new Y,tc=new Y,ii=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){sh.copy(e).add(t).multiplyScalar(.5),ec.copy(t).sub(e).normalize(),tc.copy(this.origin).sub(sh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ec),a=tc.dot(this.direction),l=-tc.dot(ec),c=tc.lengthSq(),u=Math.abs(1-o*o),h,d,f,_;if(u>0)if(h=o*l-a,d=o*a-l,_=r*u,h>=0)if(d>=-_)if(d<=_){let g=1/u;h*=g,d*=g,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-_?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=_?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(sh).addScaledVector(ec,d),f}intersectSphere(e,t){if(e.radius<0)return null;wi.subVectors(e.center,this.origin);let n=wi.dot(this.direction),s=wi.dot(wi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,_=t.x-o.x,g=t.y-o.y,m=t.z-o.z,p=n.x-o.x,b=n.y-o.y,T=n.z-o.z,S=Math.abs(l),v=Math.abs(c),E=Math.abs(u),y,M,A,C,N,U,X,B,$,ee,R,k;if(S>=v&&S>=E?(A=l,U=h,$=_,k=p,l>=0?(y=c,M=u,C=d,N=f,X=g,B=m,ee=b,R=T):(y=u,M=c,C=f,N=d,X=m,B=g,ee=T,R=b)):v>=E?(A=c,U=d,$=g,k=b,c>=0?(y=u,M=l,C=f,N=h,X=m,B=_,ee=T,R=p):(y=l,M=u,C=h,N=f,X=_,B=m,ee=p,R=T)):(A=u,U=f,$=m,k=T,u>=0?(y=l,M=c,C=h,N=d,X=_,B=g,ee=p,R=b):(y=c,M=l,C=d,N=h,X=g,B=_,ee=b,R=p)),A===0)return null;let H=y/A,P=M/A,V=1/A,Q=C-H*U,de=N-P*U,w=X-H*$,z=B-P*$,Z=ee-H*k,ge=R-P*k,le=Z*z-ge*w,ye=Q*ge-de*Z,Je=w*de-z*Q;if(s){if(le<0||ye<0||Je<0)return null}else if((le<0||ye<0||Je<0)&&(le>0||ye>0||Je>0))return null;let we=le+ye+Je;if(we===0)return null;let Ke=V*(le*U+ye*$+Je*k);return(we>0?Ke<0:Ke>0)?null:this.at(Ke/we,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pn=class extends xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Rp=new it,Ss=new ii,nc=new Mn,Cp=new Y,ic=new Y,sc=new Y,rc=new Y,rh=new Y,oc=new Y,Pp=new Y,ac=new Y,Et=class extends Lt{constructor(e=new rn,t=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){oc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(rh.fromBufferAttribute(h,e),o?oc.addScaledVector(rh,u):oc.addScaledVector(rh.sub(t),u))}t.add(oc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nc.copy(n.boundingSphere),nc.applyMatrix4(r),Ss.copy(e.ray).recast(e.near),!(nc.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(nc,Cp)===null||Ss.origin.distanceToSquared(Cp)>(e.far-e.near)**2))&&(Rp.copy(r).invert(),Ss.copy(e.ray).applyMatrix4(Rp),!(n.boundingBox!==null&&Ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ss)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){let m=d[_],p=o[m.materialIndex],b=Math.max(m.start,f.start),T=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let S=b,v=T;S<v;S+=3){let E=a.getX(S),y=a.getX(S+1),M=a.getX(S+2);s=cc(this,p,e,n,c,u,h,E,y,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){let b=a.getX(m),T=a.getX(m+1),S=a.getX(m+2);s=cc(this,o,e,n,c,u,h,b,T,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){let m=d[_],p=o[m.materialIndex],b=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=b,v=T;S<v;S+=3){let E=S,y=S+1,M=S+2;s=cc(this,p,e,n,c,u,h,E,y,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){let b=m,T=m+1,S=m+2;s=cc(this,o,e,n,c,u,h,b,T,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function ax(i,e,t,n,s,r,o,a){let l;if(e.side===on?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ci,a),l===null)return null;ac.copy(a),ac.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ac);return c<t.near||c>t.far?null:{distance:c,point:ac.clone(),object:i}}function cc(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,ic),i.getVertexPosition(l,sc),i.getVertexPosition(c,rc);let u=ax(i,e,t,n,ic,sc,rc,Pp);if(u){let h=new Y;Qi.getBarycoord(Pp,ic,sc,rc,h),s&&(u.uv=Qi.getInterpolatedAttribute(s,a,l,c,h,new We)),r&&(u.uv1=Qi.getInterpolatedAttribute(r,a,l,c,h,new We)),o&&(u.normal=Qi.getInterpolatedAttribute(o,a,l,c,h,new Y),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new Y,materialIndex:0};Qi.getNormal(ic,sc,rc,d.normal),u.face=d,u.barycoord=h}return u}var _o=new At,Lp=new At,Np=new At,cx=new At,Dp=new it,lc=new Y,oh=new Mn,Op=new it,ah=new ii,Ro=class extends Et{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=hh,this.bindMatrix=new it,this.bindMatrixInverse=new it,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ft),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,lc),this.boundingBox.expandByPoint(lc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,lc),this.boundingSphere.expandByPoint(lc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oh.copy(this.boundingSphere),oh.applyMatrix4(s),e.ray.intersectsSphere(oh)!==!1&&(Op.copy(s).invert(),ah.copy(e.ray).applyMatrix4(Op),!(this.boundingBox!==null&&ah.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ah)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new At,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===hh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Am?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ge("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Lp.fromBufferAttribute(s.attributes.skinIndex,e),Np.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(_o.copy(t),t.set(0,0,0,0)):(_o.set(t.x,t.y,t.z,1),t.set(0,0,0)),_o.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Np.getComponent(r);if(o!==0){let a=Lp.getComponent(r);Dp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(cx.copy(_o).applyMatrix4(Dp),o)}}return t.isVector4&&(t.w=_o.w),t.applyMatrix4(this.bindMatrixInverse)}},Tr=class extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ar=class extends qt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=zt,u=zt,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Up=new it,lx=new it,Co=class i{constructor(e=[],t=[]){this.uuid=ui(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ge("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new it)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new it;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:lx;Up.multiplyMatrices(a,t[r]),Up.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ar(t,e,e,kn,Ln);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ge("Skeleton: No bone found with UUID:",r),o=new Tr),this.bones.push(o),this.boneInverses.push(new it().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Pi=class extends sn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ur=new it,Fp=new it,uc=[],Bp=new Ft,ux=new it,yo=new Et,xo=new Mn,Is=class extends Et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ux)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ft),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),Bp.copy(e.boundingBox).applyMatrix4(ur),this.boundingBox.union(Bp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ur),xo.copy(e.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(xo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(yo.geometry=this.geometry,yo.material=this.material,yo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xo.copy(this.boundingSphere),xo.applyMatrix4(n),e.ray.intersectsSphere(xo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ur),Fp.multiplyMatrices(n,ur),yo.matrixWorld=Fp,yo.raycast(e,uc);for(let o=0,a=uc.length;o<a;o++){let l=uc[o];l.instanceId=r,l.object=this,t.push(l)}uc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Pi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ar(new Float32Array(s*this.count),s,this.count,Jc,Ln));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bs=new Mn,hx=new We(.5,.5),hc=new Y,ts=class{constructor(e=new dn,t=new dn,n=new dn,s=new dn,r=new dn,o=new dn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Fn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],_=r[8],g=r[9],m=r[10],p=r[11],b=r[12],T=r[13],S=r[14],v=r[15];if(s[0].setComponents(c-o,f-u,p-_,v-b).normalize(),s[1].setComponents(c+o,f+u,p+_,v+b).normalize(),s[2].setComponents(c+a,f+h,p+g,v+T).normalize(),s[3].setComponents(c-a,f-h,p-g,v-T).normalize(),n)s[4].setComponents(l,d,m,S).normalize(),s[5].setComponents(c-l,f-d,p-m,v-S).normalize();else if(s[4].setComponents(c-l,f-d,p-m,v-S).normalize(),t===Fn)s[5].setComponents(c+l,f+d,p+m,v+S).normalize();else if(t===_r)s[5].setComponents(l,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(e){bs.center.set(0,0,0);let t=hx.distanceTo(e.center);return bs.radius=.7071067811865476+t,bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(hc.x=s.normal.x>0?e.max.x:e.min.x,hc.y=s.normal.y>0?e.max.y:e.min.y,hc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(hc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zp=new it,Cc=class i{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];zp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ts),n[s].setFromProjectionMatrix(zp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ts),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var wr=class extends xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Pc=new Y,Lc=new Y,kp=new it,vo=new ii,dc=new Mn,ch=new Y,Vp=new Y,Rs=class extends Lt{constructor(e=new rn,t=new wr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Pc.fromBufferAttribute(t,s-1),Lc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Pc.distanceTo(Lc);e.setAttribute("lineDistance",new Nt(n,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dc.copy(n.boundingSphere),dc.applyMatrix4(s),dc.radius+=r,e.ray.intersectsSphere(dc)===!1)return;kp.copy(s).invert(),vo.copy(e.ray).applyMatrix4(kp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let g=f,m=_-1;g<m;g+=c){let p=u.getX(g),b=u.getX(g+1),T=fc(this,e,vo,l,p,b,g);T&&t.push(T)}if(this.isLineLoop){let g=u.getX(_-1),m=u.getX(f),p=fc(this,e,vo,l,g,m,_-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let g=f,m=_-1;g<m;g+=c){let p=fc(this,e,vo,l,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){let g=fc(this,e,vo,l,_-1,f,_-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function fc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Pc.fromBufferAttribute(a,s),Lc.fromBufferAttribute(a,r),t.distanceSqToSegment(Pc,Lc,ch,Vp)>n)return;ch.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ch);if(!(c<e.near||c>e.far))return{distance:c,point:Vp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Gp=new Y,Hp=new Y,Po=class extends Rs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Gp.fromBufferAttribute(t,s),Hp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Gp.distanceTo(Hp);e.setAttribute("lineDistance",new Nt(n,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Lo=class extends Rs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ir=class extends xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wp=new it,gh=new ii,pc=new Mn,mc=new Y,No=class extends Lt{constructor(e=new rn,t=new Ir){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pc.copy(n.boundingSphere),pc.applyMatrix4(s),pc.radius+=r,e.ray.intersectsSphere(pc)===!1)return;Wp.copy(s).invert(),gh.copy(e.ray).applyMatrix4(Wp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let _=d,g=f;_<g;_++){let m=c.getX(_);mc.fromBufferAttribute(h,m),Xp(mc,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let _=d,g=f;_<g;_++)mc.fromBufferAttribute(h,_),Xp(mc,_,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xp(i,e,t,n,s,r,o){let a=gh.distanceSqToPoint(i);if(a<t){let l=new Y;gh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Do=class extends qt{constructor(e=[],t=Bs,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},si=class extends qt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Li=class extends qt{constructor(e,t,n=jn,s,r,o,a=zt,l=zt,c,u=Ci,h=1){if(u!==Ci&&u!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Oo=class extends Li{constructor(e,t=jn,n=Bs,s,r,o=zt,a=zt,l,c=Ci){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Uo=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},pn=class i extends rn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,s,o,2),_("x","z","y",1,-1,e,n,-t,s,o,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(h,2));function _(g,m,p,b,T,S,v,E,y,M,A){let C=S/y,N=v/M,U=S/2,X=v/2,B=E/2,$=y+1,ee=M+1,R=0,k=0,H=new Y;for(let P=0;P<ee;P++){let V=P*N-X;for(let Q=0;Q<$;Q++){let de=Q*C-U;H[g]=de*b,H[m]=V*T,H[p]=B,c.push(H.x,H.y,H.z),H[g]=0,H[m]=0,H[p]=E>0?1:-1,u.push(H.x,H.y,H.z),h.push(Q/y),h.push(1-P/M),R+=1}}for(let P=0;P<M;P++)for(let V=0;V<y;V++){let Q=d+V+$*P,de=d+V+$*(P+1),w=d+(V+1)+$*(P+1),z=d+(V+1)+$*P;l.push(Q,de,z),l.push(de,w,z),k+=6}a.addGroup(f,k,A),f+=k,d+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Cs=class i extends rn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],_=0,g=[],m=n/2,p=0;b(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Nt(h,3)),this.setAttribute("normal",new Nt(d,3)),this.setAttribute("uv",new Nt(f,2));function b(){let S=new Y,v=new Y,E=0,y=(t-e)/n;for(let M=0;M<=r;M++){let A=[],C=M/r,N=C*(t-e)+e;for(let U=0;U<=s;U++){let X=U/s,B=X*l+a,$=Math.sin(B),ee=Math.cos(B);v.x=N*$,v.y=-C*n+m,v.z=N*ee,h.push(v.x,v.y,v.z),S.set($,y,ee).normalize(),d.push(S.x,S.y,S.z),f.push(X,1-C),A.push(_++)}g.push(A)}for(let M=0;M<s;M++)for(let A=0;A<r;A++){let C=g[A][M],N=g[A+1][M],U=g[A+1][M+1],X=g[A][M+1];(e>0||A!==0)&&(u.push(C,N,X),E+=3),(t>0||A!==r-1)&&(u.push(N,U,X),E+=3)}c.addGroup(p,E,0),p+=E}function T(S){let v=_,E=new We,y=new Y,M=0,A=S===!0?e:t,C=S===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,m*C,0),d.push(0,C,0),f.push(.5,.5),_++;let N=_;for(let U=0;U<=s;U++){let B=U/s*l+a,$=Math.cos(B),ee=Math.sin(B);y.x=A*ee,y.y=m*C,y.z=A*$,h.push(y.x,y.y,y.z),d.push(0,C,0),E.x=$*.5+.5,E.y=ee*.5*C+.5,f.push(E.x,E.y),_++}for(let U=0;U<s;U++){let X=v+U,B=N+U;S===!0?u.push(B,B+1,X):u.push(B+1,B,X),M+=3}c.addGroup(p,M,S===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Zn=class i extends rn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],_=[],g=[],m=[];for(let p=0;p<u;p++){let b=p*d-o;for(let T=0;T<c;T++){let S=T*h-r;_.push(S,-b,0),g.push(0,0,1),m.push(T/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let T=b+c*p,S=b+c*(p+1),v=b+1+c*(p+1),E=b+1+c*p;f.push(T,S,E),f.push(S,v,E)}this.setIndex(f),this.setAttribute("position",new Nt(_,3)),this.setAttribute("normal",new Nt(g,3)),this.setAttribute("uv",new Nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ps=class i extends rn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new Y,d=new Y,f=[],_=[],g=[],m=[];for(let p=0;p<=n;p++){let b=[],T=p/n,S=o+T*a,v=e*Math.cos(S),E=Math.sqrt(e*e-v*v),y=0;p===0&&o===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let A=M/t,C=s+A*r;h.x=-E*Math.cos(C),h.y=v,h.z=E*Math.sin(C),_.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),m.push(A+y,1-T),b.push(c++)}u.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let T=u[p][b+1],S=u[p][b],v=u[p+1][b],E=u[p+1][b+1];(p!==0||o>0)&&f.push(T,S,E),(p!==n-1||l<Math.PI)&&f.push(S,v,E)}this.setIndex(f),this.setAttribute("position",new Nt(_,3)),this.setAttribute("normal",new Nt(g,3)),this.setAttribute("uv",new Nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Rr=class i extends rn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=new Y,f=new Y,_=new Y;for(let g=0;g<=n;g++){let m=o+g/n*a;for(let p=0;p<=s;p++){let b=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(b),f.y=(e+t*Math.cos(m))*Math.sin(b),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(b),d.y=e*Math.sin(b),_.subVectors(f,d).normalize(),u.push(_.x,_.y,_.z),h.push(p/s),h.push(g/n)}}for(let g=1;g<=n;g++)for(let m=1;m<=s;m++){let p=(s+1)*g+m-1,b=(s+1)*(g-1)+m-1,T=(s+1)*(g-1)+m,S=(s+1)*g+m;l.push(p,b,S),l.push(b,T,S)}this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Vs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Yp(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Yp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function mn(i){let e={};for(let t=0;t<i.length;t++){let n=Vs(i[t]);for(let s in n)e[s]=n[s]}return e}function Yp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function dx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Qh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Vm={clone:Vs,merge:mn},fx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,px=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ri=class extends xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fx,this.fragmentShader=px,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vs(e.uniforms),this.uniformsGroups=dx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ye().setHex(s.value);break;case"v2":this.uniforms[n].value=new We().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new At().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new it().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Nc=class extends ri{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},En=class extends xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vn=class extends En{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new We(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ms('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ms('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Fo=class extends xn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Wc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Dc=class extends xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Im,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Oc=class extends xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $i(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function So(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function mx(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function qp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function gx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var oi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Uc=class extends oi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fh,endingEnd:fh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ph:r=e,a=2*t-n;break;case mh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ph:o=e,l=2*n-t;break;case mh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(n-t)/(s-t),g=_*_,m=g*_,p=-d*m+2*d*g-d*_,b=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*_+1,T=(-1-f)*m+(1.5+f)*g+.5*_,S=f*m-f*g;for(let v=0;v!==a;++v)r[v]=p*o[u+v]+b*o[c+v]+T*o[l+v]+S*o[h+v];return r}},Fc=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},Bc=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zc=class extends oi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let _=(n-t)/(s-t),g=1-_;for(let m=0;m!==a;++m)r[m]=o[c+m]*g+o[l+m]*_;return r}let d=a*2,f=e-1;for(let _=0;_!==a;++_){let g=o[c+_],m=o[l+_],p=f*d+_*2,b=h[p],T=h[p+1],S=e*d+_*2,v=u[S],E=u[S+1],y=yx(n,t,b,v,s);r[_]=Gm(y,g,T,E,m)}return r}};function Gm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function _x(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function yx(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Gm(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=_x(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Tn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$i(t,this.TimeBufferType),this.values=$i(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$i(e.times,Array),values:$i(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),So(e.settings)&&(n.settings={inTangents:$i(e.settings.inTangents,Array),outTangents:$i(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new zc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Es:t=this.InterpolantFactoryMethodDiscrete;break;case Ts:t=this.InterpolantFactoryMethodLinear;break;case yc:t=this.InterpolantFactoryMethodSmooth;break;case dh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Es;case this.InterpolantFactoryMethodLinear:return Ts;case this.InterpolantFactoryMethodSmooth:return yc;case this.InterpolantFactoryMethodBezier:return dh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;So(this.settings)&&(Kp(this.settings.inTangents,e),Kp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;So(this.settings)&&(Zp(this.settings.inTangents,e),Zp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){je("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){je("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Ry(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===yc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let _=0;_!==n;++_){let g=t[h+_];if(g!==t[d+_]||g!==t[f+_]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,So(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Kp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Zp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=Ts;var Ni=class extends Tn{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Es;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};Bo.prototype.ValueTypeName="color";var Di=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};Di.prototype.ValueTypeName="number";var kc=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)fn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Oi=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new kc(this.times,this.values,this.getValueSize(),e)}};Oi.prototype.ValueTypeName="quaternion";Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends Tn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Es;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};ns.prototype.ValueTypeName="vector";var zo=class{constructor(e="",t=-1,n=[],s=wm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ui(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(vx(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Tn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=mx(l);l=qp(l,1,u),c=qp(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Di(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function xx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Di;case"vector":case"vector2":case"vector3":case"vector4":return ns;case"color":return Bo;case"quaternion":return Oi;case"bool":case"boolean":return Ni;case"string":return Ui}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function vx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=xx(i.type);if(i.times===void 0){let n=[],s=[];gx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),So(i.settings)&&(t.settings={inTangents:$i(i.settings.inTangents,Float32Array),outTangents:$i(i.settings.outTangents,Float32Array)}),t}var ti={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(jp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!jp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function jp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Vc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],_=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hm=new Vc,ai=class{constructor(e){this.manager=e!==void 0?e:Hm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ai.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ii={},_h=class extends Error{constructor(e,t){super(e),this.response=t}},Cr=class extends ai{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ti.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ii[e]!==void 0){Ii[e].push({onLoad:t,onProgress:n,onError:s});return}Ii[e]=[],Ii[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ge("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Ii[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,_=f!==0,g=0,m=new ReadableStream({start(p){b();function b(){h.read().then(({done:T,value:S})=>{if(T)p.close();else{g+=S.byteLength;let v=new ProgressEvent("progress",{lengthComputable:_,loaded:g,total:f});for(let E=0,y=u.length;E<y;E++){let M=u[E];M.onProgress&&M.onProgress(v)}p.enqueue(S),b()}},T=>{p.error(T)})}}});return new Response(m)}else throw new _h(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(_=>f.decode(_))}}}).then(c=>{ti.add(`file:${e}`,c);let u=Ii[e];delete Ii[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Ii[e];if(u===void 0)throw this.manager.itemError(e),c;delete Ii[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var hr=new WeakMap,Gc=class extends ai{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ti.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=hr.get(o);h===void 0&&(h=[],hr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=yr("img");function l(){u(),t&&t(this);let h=hr.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}hr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),ti.remove(`image:${e}`);let d=hr.get(this)||[];for(let f=0;f<d.length;f++){let _=d[f];_.onError&&_.onError(h)}hr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ti.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var ko=class extends ai{constructor(e){super(e)}load(e,t,n,s){let r=new qt,o=new Gc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ls=class extends Lt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Vo=class extends Ls{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},lh=new it,Jp=new Y,$p=new Y,Pr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ts,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Jp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jp),$p.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($p),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){lh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(lh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===_r||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(lh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gc=new Y,_c=new fn,ei=new Y,Go=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(gc,_c,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gc,_c,ei.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(gc,_c,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gc,_c,ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ji=new Y,Qp=new We,em=new We,Xt=class extends Go{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=As*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return As*2*Math.atan(Math.tan(bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z)}getViewSize(e,t){return this.getViewBounds(e,Qp,em),t.subVectors(em,Qp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yh=class extends Pr{constructor(){super(new Xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=As*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ho=class extends Ls{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new yh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},xh=class extends Pr{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0}},Ns=class extends Ls{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new xh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ds=class extends Go{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vh=class extends Pr{constructor(){super(new Ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Os=class extends Ls{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new vh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Fi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var uh=new WeakMap,Wo=class extends ai{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ge("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ge("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ti.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{uh.has(o)===!0?(s&&s(uh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ti.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),uh.set(l,c),ti.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ti.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var dr=-90,fr=1,Lr=class extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xt(dr,fr,e,t);s.layers=this.layers,this.add(s);let r=new Xt(dr,fr,e,t);r.layers=this.layers,this.add(r);let o=new Xt(dr,fr,e,t);o.layers=this.layers,this.add(o);let a=new Xt(dr,fr,e,t);a.layers=this.layers,this.add(a);let l=new Xt(dr,fr,e,t);l.layers=this.layers,this.add(l);let c=new Xt(dr,fr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Hc=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ed="\\[\\]\\.:\\/",Sx=new RegExp("["+ed+"]","g"),td="[^"+ed+"]",bx="[^"+ed.replace("\\.","")+"]",Mx=/((?:WC+[\/:])*)/.source.replace("WC",td),Ex=/(WCOD+)?/.source.replace("WCOD",bx),Tx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",td),Ax=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",td),wx=new RegExp("^"+Mx+Ex+Tx+Ax+"$"),Ix=["material","materials","bones","map"],Sh=class{constructor(e,t,n){let s=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sx,"")}static parseTrackName(e){let t=wx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ix.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=Sh;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ew=new Float32Array(1);var tm=new it,Xo=class{constructor(e,t,n=0,s=1/0){this.ray=new ii(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return tm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tm),this}intersectObject(e,t=!0,n=[]){return bh(e,this,n,t),n.sort(nm),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)bh(e[s],this,n,t);return n.sort(nm),n}};function nm(i,e){return i.distance-e.distance}function bh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)bh(r[o],e,t,!0)}}var Nr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ht(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ht(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Mh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var Yo=class extends Kn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function nd(i,e,t,n){let s=Rx(n);switch(t){case Vh:return i*e;case Jc:return i*e/s.components*s.byteLength;case $c:return i*e/s.components*s.byteLength;case rs:return i*e*2/s.components*s.byteLength;case Qc:return i*e*2/s.components*s.byteLength;case Gh:return i*e*3/s.components*s.byteLength;case kn:return i*e*4/s.components*s.byteLength;case el:return i*e*4/s.components*s.byteLength;case Zo:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jo:case $o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nl:case sl:return Math.max(i,16)*Math.max(e,8)/4;case tl:case il:return Math.max(i,8)*Math.max(e,8)/2;case rl:case ol:case cl:case ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case al:case Qo:case ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case _l:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case yl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ml:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Tl:case Al:case wl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Il:case Rl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ea:case Cl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rx(i){switch(i){case An:case Fh:return{byteLength:1,components:1};case Br:case Bh:case Jn:return{byteLength:2,components:1};case Zc:case jc:return{byteLength:2,components:4};case jn:case Kc:case Ln:return{byteLength:4,components:1};case zh:case kh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function hg(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Px(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<h.length;f++){let _=h[d],g=h[f];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,h[d]=g)}h.length=d+1;for(let f=0,_=h.length;f<_;f++){let g=h[f];i.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Lx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Dx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ox=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ux=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,zx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Vx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Xx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Yx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,qx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ev=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,tv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,nv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,iv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ov=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,av="gl_FragColor = linearToOutputTexel( gl_FragColor );",cv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,uv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,dv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,pv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_v=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,xv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Mv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ev=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Av=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Iv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Rv=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Cv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Pv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Lv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Dv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ov=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Vv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xv=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Kv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,jv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Jv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$v=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,eS=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,tS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,oS=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,aS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fS=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,pS=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,mS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,gS=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,_S=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yS=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,xS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vS=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,SS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,MS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ES=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,TS=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,AS=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,wS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,IS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,RS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,CS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,PS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,LS=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,DS=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,US=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,BS=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,zS=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,kS=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,VS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,GS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HS=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,WS=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,XS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,YS=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qS=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,KS=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ZS=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,jS=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,JS=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,$S=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,QS=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,eb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,nb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ib=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ob=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ab=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,lb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ub=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,at={alphahash_fragment:Lx,alphahash_pars_fragment:Nx,alphamap_fragment:Dx,alphamap_pars_fragment:Ox,alphatest_fragment:Ux,alphatest_pars_fragment:Fx,aomap_fragment:Bx,aomap_pars_fragment:zx,batching_pars_vertex:kx,batching_vertex:Vx,begin_vertex:Gx,beginnormal_vertex:Hx,bsdfs:Wx,iridescence_fragment:Xx,bumpmap_pars_fragment:Yx,clipping_planes_fragment:qx,clipping_planes_pars_fragment:Kx,clipping_planes_pars_vertex:Zx,clipping_planes_vertex:jx,color_fragment:Jx,color_pars_fragment:$x,color_pars_vertex:Qx,color_vertex:ev,common:tv,defaultnormal_vertex:nv,displacementmap_pars_vertex:iv,displacementmap_vertex:sv,emissivemap_fragment:rv,emissivemap_pars_fragment:ov,colorspace_fragment:av,colorspace_pars_fragment:cv,envmap_fragment:lv,envmap_common_pars_fragment:uv,envmap_pars_fragment:hv,envmap_pars_vertex:dv,envmap_physical_pars_fragment:Mv,envmap_vertex:fv,fog_vertex:pv,fog_pars_vertex:mv,fog_fragment:gv,fog_pars_fragment:_v,gradientmap_pars_fragment:yv,lightmap_pars_fragment:xv,lights_lambert_fragment:vv,lights_lambert_pars_fragment:Sv,lights_pars_begin:bv,lights_toon_fragment:Ev,lights_toon_pars_fragment:Tv,lights_phong_fragment:Av,lights_phong_pars_fragment:wv,lights_physical_fragment:Iv,lights_physical_pars_fragment:Rv,lights_fragment_begin:Cv,lights_fragment_maps:Pv,lights_fragment_end:Lv,lightprobes_pars_fragment:Nv,logdepthbuf_fragment:Dv,logdepthbuf_pars_fragment:Ov,logdepthbuf_pars_vertex:Uv,logdepthbuf_vertex:Fv,map_fragment:Bv,map_pars_fragment:zv,map_particle_fragment:kv,map_particle_pars_fragment:Vv,metalnessmap_fragment:Gv,metalnessmap_pars_fragment:Hv,morphinstance_vertex:Wv,morphcolor_vertex:Xv,morphnormal_vertex:Yv,morphtarget_pars_vertex:qv,morphtarget_vertex:Kv,normal_fragment_begin:Zv,normal_fragment_maps:jv,normal_pars_fragment:Jv,normal_pars_vertex:$v,normal_vertex:Qv,normalmap_pars_fragment:eS,clearcoat_normal_fragment_begin:tS,clearcoat_normal_fragment_maps:nS,clearcoat_pars_fragment:iS,iridescence_pars_fragment:sS,opaque_fragment:rS,packing:oS,premultiplied_alpha_fragment:aS,project_vertex:cS,dithering_fragment:lS,dithering_pars_fragment:uS,roughnessmap_fragment:hS,roughnessmap_pars_fragment:dS,shadowmap_pars_fragment:fS,shadowmap_pars_vertex:pS,shadowmap_vertex:mS,shadowmask_pars_fragment:gS,skinbase_vertex:_S,skinning_pars_vertex:yS,skinning_vertex:xS,skinnormal_vertex:vS,specularmap_fragment:SS,specularmap_pars_fragment:bS,tonemapping_fragment:MS,tonemapping_pars_fragment:ES,transmission_fragment:TS,transmission_pars_fragment:AS,uv_pars_fragment:wS,uv_pars_vertex:IS,uv_vertex:RS,worldpos_vertex:CS,background_vert:PS,background_frag:LS,backgroundCube_vert:NS,backgroundCube_frag:DS,cube_vert:OS,cube_frag:US,depth_vert:FS,depth_frag:BS,distance_vert:zS,distance_frag:kS,equirect_vert:VS,equirect_frag:GS,linedashed_vert:HS,linedashed_frag:WS,meshbasic_vert:XS,meshbasic_frag:YS,meshlambert_vert:qS,meshlambert_frag:KS,meshmatcap_vert:ZS,meshmatcap_frag:jS,meshnormal_vert:JS,meshnormal_frag:$S,meshphong_vert:QS,meshphong_frag:eb,meshphysical_vert:tb,meshphysical_frag:nb,meshtoon_vert:ib,meshtoon_frag:sb,points_vert:rb,points_frag:ob,shadow_vert:ab,shadow_frag:cb,sprite_vert:lb,sprite_frag:ub},Le={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},di={basic:{uniforms:mn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:mn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:mn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:mn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:mn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ye(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:mn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:mn([Le.points,Le.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:mn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:mn([Le.common,Le.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:mn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:mn([Le.sprite,Le.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:mn([Le.common,Le.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:mn([Le.lights,Le.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};di.physical={uniforms:mn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var Ll={r:0,b:0,g:0},hb=new it,dg=new Qe;dg.set(-1,0,0,0,1,0,0,0,1);function db(i,e,t,n,s,r){let o=new Ye(0),a=s===!0?0:1,l,c,u=null,h=0,d=null;function f(b){let T=b.isScene===!0?b.background:null;if(T&&T.isTexture){let S=b.backgroundBlurriness>0;T=e.get(T,S)}return T}function _(b){let T=!1,S=f(b);S===null?m(o,a):S&&S.isColor&&(m(S,1),T=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,T){let S=f(T);S&&S.isCubeTexture?(c===void 0&&(c=new Et(new pn(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:Vs(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,E,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(hb.makeRotationFromEuler(T.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(dg),c.material.toneMapped=ut.getTransfer(S.colorSpace)!==Mt,(u!==S||h!==S.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,h=S.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Et(new Zn(2,2),new ri({name:"BackgroundMaterial",uniforms:Vs(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ut.getTransfer(S.colorSpace)!==Mt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||h!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,h=S.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,T){b.getRGB(Ll,Qh(i)),t.buffers.color.setClear(Ll.r,Ll.g,Ll.b,T,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,T=1){o.set(b),a=T,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,m(o,a)},render:_,addToRenderList:g,dispose:p}}function fb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(N,U,X,B,$){let ee=!1,R=h(N,B,X,U);r!==R&&(r=R,c(r.object)),ee=f(N,B,X,$),ee&&_(N,B,X,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(ee||o)&&(o=!1,S(N,U,X,B),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function h(N,U,X,B){let $=B.wireframe===!0,ee=n[U.id];ee===void 0&&(ee={},n[U.id]=ee);let R=N.isInstancedMesh===!0?N.id:0,k=ee[R];k===void 0&&(k={},ee[R]=k);let H=k[X.id];H===void 0&&(H={},k[X.id]=H);let P=H[$];return P===void 0&&(P=d(l()),H[$]=P),P}function d(N){let U=[],X=[],B=[];for(let $=0;$<t;$++)U[$]=0,X[$]=0,B[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:X,attributeDivisors:B,object:N,attributes:{},index:null}}function f(N,U,X,B){let $=r.attributes,ee=U.attributes,R=0,k=X.getAttributes();for(let H in k)if(k[H].location>=0){let V=$[H],Q=ee[H];if(Q===void 0&&(H==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),H==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),V===void 0||V.attribute!==Q||Q&&V.data!==Q.data)return!0;R++}return r.attributesNum!==R||r.index!==B}function _(N,U,X,B){let $={},ee=U.attributes,R=0,k=X.getAttributes();for(let H in k)if(k[H].location>=0){let V=ee[H];V===void 0&&(H==="instanceMatrix"&&N.instanceMatrix&&(V=N.instanceMatrix),H==="instanceColor"&&N.instanceColor&&(V=N.instanceColor));let Q={};Q.attribute=V,V&&V.data&&(Q.data=V.data),$[H]=Q,R++}r.attributes=$,r.attributesNum=R,r.index=B}function g(){let N=r.newAttributes;for(let U=0,X=N.length;U<X;U++)N[U]=0}function m(N){p(N,0)}function p(N,U){let X=r.newAttributes,B=r.enabledAttributes,$=r.attributeDivisors;X[N]=1,B[N]===0&&(i.enableVertexAttribArray(N),B[N]=1),$[N]!==U&&(i.vertexAttribDivisor(N,U),$[N]=U)}function b(){let N=r.newAttributes,U=r.enabledAttributes;for(let X=0,B=U.length;X<B;X++)U[X]!==N[X]&&(i.disableVertexAttribArray(X),U[X]=0)}function T(N,U,X,B,$,ee,R){R===!0?i.vertexAttribIPointer(N,U,X,$,ee):i.vertexAttribPointer(N,U,X,B,$,ee)}function S(N,U,X,B){g();let $=B.attributes,ee=X.getAttributes(),R=U.defaultAttributeValues;for(let k in ee){let H=ee[k];if(H.location>=0){let P=$[k];if(P===void 0&&(k==="instanceMatrix"&&N.instanceMatrix&&(P=N.instanceMatrix),k==="instanceColor"&&N.instanceColor&&(P=N.instanceColor)),P!==void 0){let V=P.normalized,Q=P.itemSize,de=e.get(P);if(de===void 0)continue;let w=de.buffer,z=de.type,Z=de.bytesPerElement,ge=z===i.INT||z===i.UNSIGNED_INT||P.gpuType===Kc;if(P.isInterleavedBufferAttribute){let le=P.data,ye=le.isInterleavedBuffer===!0?le.stride:le.itemSize,Je=P.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let we=0;we<H.locationSize;we++)p(H.location+we,le.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let we=0;we<H.locationSize;we++)m(H.location+we);i.bindBuffer(i.ARRAY_BUFFER,w);for(let we=0;we<H.locationSize;we++)T(H.location+we,Q/H.locationSize,z,V,ye*Z,(Je+Q/H.locationSize*we)*Z,ge)}else{if(P.isInstancedBufferAttribute){for(let le=0;le<H.locationSize;le++)p(H.location+le,P.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let le=0;le<H.locationSize;le++)m(H.location+le);i.bindBuffer(i.ARRAY_BUFFER,w);for(let le=0;le<H.locationSize;le++)T(H.location+le,Q/H.locationSize,z,V,Q*Z,Q/H.locationSize*le*Z,ge)}}else if(R!==void 0){let V=R[k];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(H.location,V);break;case 3:i.vertexAttrib3fv(H.location,V);break;case 4:i.vertexAttrib4fv(H.location,V);break;default:i.vertexAttrib1fv(H.location,V)}}}}b()}function v(){A();for(let N in n){let U=n[N];for(let X in U){let B=U[X];for(let $ in B){let ee=B[$];for(let R in ee)u(ee[R].object),delete ee[R];delete B[$]}}delete n[N]}}function E(N){if(n[N.id]===void 0)return;let U=n[N.id];for(let X in U){let B=U[X];for(let $ in B){let ee=B[$];for(let R in ee)u(ee[R].object),delete ee[R];delete B[$]}}delete n[N.id]}function y(N){for(let U in n){let X=n[U];for(let B in X){let $=X[B];if($[N.id]===void 0)continue;let ee=$[N.id];for(let R in ee)u(ee[R].object),delete ee[R];delete $[N.id]}}}function M(N){for(let U in n){let X=n[U],B=N.isInstancedMesh===!0?N.id:0,$=X[B];if($!==void 0){for(let ee in $){let R=$[ee];for(let k in R)u(R[k].object),delete R[k];delete $[ee]}delete X[B],Object.keys(X).length===0&&delete n[U]}}}function A(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:C,dispose:v,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:g,enableAttribute:m,disableUnusedAttributes:b}}function pb(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function mb(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==kn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let M=y===Jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==An&&y!==Ln&&!M&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ge("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:S,maxSamples:v,samples:E}}function gb(i){let e=this,t=null,n=0,s=!1,r=!1,o=new dn,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let _=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||_===null||_.length===0||r&&!m)r?u(null):c();else{let b=r?0:n,T=b*4,S=p.clippingState||null;l.value=S,S=u(_,d,T,f);for(let v=0;v!==T;++v)S[v]=t[v];p.clippingState=S,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,_){let g=h!==null?h.length:0,m=null;if(g!==0){if(m=l.value,_!==!0||m===null){let p=f+g*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,S=f;T!==g;++T,S+=4)o.copy(h[T]).applyMatrix4(b,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}var ra=class extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Do(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new pn(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Us});r.uniforms.tEquirect.value=t;let o=new Et(s,r),a=t.minFilter;return t.minFilter===zn&&(t.minFilter=Yt),new Lr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Wm=256,_b=3,yb=20,fg=256,pg=16,xb=3,vb=new Y,Sb=new Ye,Gr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Lr(1,10,null),this._boxMesh=new Et(new pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=vb}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(Sb));let m=new Lr(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=_,e.background=g,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ym(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Wm,jh(e))}_fromTexture(e,t){e.mapping===Bs||e.mapping===Ur?this._setSize(e.image.length===0?Wm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Xm(e,!1,!1),n=Math.log2(e)-_b;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Bs||e.mapping===Ur?(this._cubemapMaterial===null&&(this._cubemapMaterial=qm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ym()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=bb(),this._integrationMaterial=Mb());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/pg);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-xb)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(fg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Eb());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Xm(i,e,t){return new ra(i,{minFilter:zn,generateMipmaps:e,type:Jn,colorSpace:yn,depthBuffer:t})}function oa(i,e,t){return new ri({name:i,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:on,blending:Us,depthTest:!1,depthWrite:!1})}function bb(){return oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Mb(){return oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Eb(){return oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yb}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ym(){return oa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function qm(){return oa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Tb(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Xc||f===Yc)if(e.has(d)){let _=e.get(d).texture;return a(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let g=new ra(_.height);return g.fromEquirectangularTexture(i,d),e.set(d,g),d.addEventListener("dispose",c),a(g.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,_=f===Xc||f===Yc,g=f===Bs||f===Ur;if(_||g){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Gr(i)),m=_?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let b=d.image;return _&&b&&b.height>0||g&&b&&l(b)?(n===null&&(n=new Gr(i)),m=_?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,f){return f===Xc?d.mapping=Bs:f===Yc&&(d.mapping=Ur),d}function l(d){let f=0,_=6;for(let g=0;g<_;g++)d[g]!==void 0&&f++;return f===_}function c(d){let f=d.target;f.removeEventListener("dispose",c);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Ab(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ms("WebGLRenderer: "+n+" extension not supported."),s}}}function wb(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(_=>delete s[_]);function a(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let g=r.get(_);g&&(e.remove(g),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,g){return s[g.id]!==void 0||(g.addEventListener("dispose",a),s[g.id]=new WeakRef(g),o.register(g,g.id,g),t.memory.geometries++),g}function u(_){let g=_.attributes;for(let m in g)e.update(g[m],i.ARRAY_BUFFER)}function h(_){let g=_.index,m=_.attributes.position,p=0;if(m===void 0)return;let b=g!==null?g.array.length:m.array.length/3-1,T=m.count>=65535?Io:wo,S=new T(Math.ceil(b/3)*6,1),v=S.array;if(g!==null){let y=g.array;p=g.version;for(let M=0,A=0;M<b;M+=3){let C=y[M+0],N=y[M+1],U=y[M+2];v[A++]=C,v[A++]=N,v[A++]=N,v[A++]=U,v[A++]=U,v[A++]=C}}else{p=m.version;for(let y=0,M=0;y<b;y+=3){let A=y+0,C=y+1,N=y+2;v[M++]=A,v[M++]=C,v[M++]=C,v[M++]=N,v[M++]=N,v[M++]=A}}S.version=p;let E=r.get(_);E&&e.remove(E),r.set(_,S)}function d(_){let g=r.get(_);if(g){let m=_.index;m!==null&&g.version<m.version&&h(_)}else h(_);return r.get(_)}function f(){for(let _ in s){let g=s[_].deref();g!==void 0&&l(g)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Ib(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*o),t.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*o,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let g=0;for(let m=0;m<f;m++)g+=d[m];t.update(g,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Rb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:je("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Cb(i,e,t){let n=new WeakMap,s=new At;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let A=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],T=0;f===!0&&(T=1),_===!0&&(T=2),g===!0&&(T=3);let S=a.attributes.position.count*T,v=1;S>e.maxTextureSize&&(v=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let E=new Float32Array(S*v*4*h),y=new Ao(E,S,v,h);y.type=Ln,y.needsUpdate=!0;let M=T*4;for(let C=0;C<h;C++){let N=m[C],U=p[C],X=b[C],B=S*v*4*C;for(let $=0;$<N.count;$++){let ee=$*M;f===!0&&(s.fromBufferAttribute(N,$),E[B+ee+0]=s.x,E[B+ee+1]=s.y,E[B+ee+2]=s.z,E[B+ee+3]=0),_===!0&&(s.fromBufferAttribute(U,$),E[B+ee+4]=s.x,E[B+ee+5]=s.y,E[B+ee+6]=s.z,E[B+ee+7]=0),g===!0&&(s.fromBufferAttribute(X,$),E[B+ee+8]=s.x,E[B+ee+9]=s.y,E[B+ee+10]=s.z,E[B+ee+11]=X.itemSize===4?s.w:1)}}d={count:h,texture:y,size:new We(S,v)},n.set(a,d),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let _=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Pb(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Lb={[Ch]:"LINEAR_TONE_MAPPING",[Ph]:"REINHARD_TONE_MAPPING",[Lh]:"CINEON_TONE_MAPPING",[Ko]:"ACES_FILMIC_TONE_MAPPING",[Dh]:"AGX_TONE_MAPPING",[Oh]:"NEUTRAL_TONE_MAPPING",[Nh]:"CUSTOM_TONE_MAPPING"};function Nb(i,e,t,n,s,r){let o=new Cn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new rn;u.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Nt([0,2,0,0,2,0],2));let h=new Nc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Et(u,h),f=new Ds(-1,1,1,-1,0,1),_=null,g=null,m=!1,p,b=null,T=[],S=!1;this.setSize=function(v,E){o.setSize(v,E),a!==null&&a.setSize(v,E),l!==null&&l.setSize(v,E);for(let y=0;y<T.length;y++){let M=T[y];M.setSize&&M.setSize(v,E)}},this.setEffects=function(v){T=v,S=T.length>0&&T[0].isRenderPass===!0;let E=o.width,y=o.height;T.length>0&&a===null&&(a=new Cn(E,y,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(E,y,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&T.some(A=>A.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new Li(E,y),r===!0&&(c.format=Bi,c.type=ks)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let A=0;A<T.length;A++){let C=T[A];C.setSize&&C.setSize(E,y),M&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(v,E){if(m||v.toneMapping===li&&T.length===0)return!1;if(b=E,E!==null){let y=E.width,M=E.height;(o.width!==y||o.height!==M)&&this.setSize(y,M)}return S===!1&&v.setRenderTarget(o),p=v.toneMapping,v.toneMapping=li,!0},this.hasRenderPass=function(){return S},this.end=function(v,E){v.toneMapping=p,m=!0;let y=o,M=a;for(let A=0;A<T.length;A++){let C=T[A];C.enabled!==!1&&(C.render(v,M,y,E),C.needsSwap!==!1&&(y=M,M=M===a?l:a))}if(_!==v.outputColorSpace||g!==v.toneMapping){_=v.outputColorSpace,g=v.toneMapping,h.defines={},ut.getTransfer(_)===Mt&&(h.defines.SRGB_TRANSFER="");let A=Lb[g];A&&(h.defines[A]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=y.texture,v.setRenderTarget(b),v.render(d,f),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var mg=new qt,gg=new Li(1,1),_g=new Oo(1),yg=new Ao,xg=new Rc,vg=new Do,Km=[],Zm=[],jm=new Float32Array(16),Jm=new Float32Array(9),$m=new Float32Array(4);function Hr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Km[s];if(r===void 0&&(r=new Float32Array(s),Km[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ol(i,e){let t=Zm[e];t===void 0&&(t=new Int32Array(e),Zm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Db(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ob(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2fv(this.addr,e),Zt(t,e)}}function Ub(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;i.uniform3fv(this.addr,e),Zt(t,e)}}function Fb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4fv(this.addr,e),Zt(t,e)}}function Bb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Kt(t,n))return;$m.set(n),i.uniformMatrix2fv(this.addr,!1,$m),Zt(t,n)}}function zb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Kt(t,n))return;Jm.set(n),i.uniformMatrix3fv(this.addr,!1,Jm),Zt(t,n)}}function kb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Kt(t,n))return;jm.set(n),i.uniformMatrix4fv(this.addr,!1,jm),Zt(t,n)}}function Vb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Gb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2iv(this.addr,e),Zt(t,e)}}function Hb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3iv(this.addr,e),Zt(t,e)}}function Wb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4iv(this.addr,e),Zt(t,e)}}function Xb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Yb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2uiv(this.addr,e),Zt(t,e)}}function qb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3uiv(this.addr,e),Zt(t,e)}}function Kb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4uiv(this.addr,e),Zt(t,e)}}function Ul(i){return i.version===0&&(i.compareFunction=Yh,i.needsUpdate=!0),i}function Zb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ul(gg):r=mg,t.setTexture2D(e||r,s)}function jb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||xg,s)}function Jb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ul(_g):r=vg,t.setTextureCube(e||r,s)}function $b(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||yg,s)}function Qb(i){switch(i){case 5126:return Db;case 35664:return Ob;case 35665:return Ub;case 35666:return Fb;case 35674:return Bb;case 35675:return zb;case 35676:return kb;case 5124:case 35670:return Vb;case 35667:case 35671:return Gb;case 35668:case 35672:return Hb;case 35669:case 35673:return Wb;case 5125:return Xb;case 36294:return Yb;case 36295:return qb;case 36296:return Kb;case 35678:case 36198:case 36298:case 36306:case 35682:return Zb;case 35679:case 36299:case 36307:return jb;case 35680:case 36300:case 36308:case 36293:return Jb;case 36289:case 36303:case 36311:case 36292:return $b}}function eM(i,e){i.uniform1fv(this.addr,e)}function tM(i,e){let t=Hr(e,this.size,2);i.uniform2fv(this.addr,t)}function nM(i,e){let t=Hr(e,this.size,3);i.uniform3fv(this.addr,t)}function iM(i,e){let t=Hr(e,this.size,4);i.uniform4fv(this.addr,t)}function sM(i,e){let t=Hr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function rM(i,e){let t=Hr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function oM(i,e){let t=Hr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function aM(i,e){i.uniform1iv(this.addr,e)}function cM(i,e){i.uniform2iv(this.addr,e)}function lM(i,e){i.uniform3iv(this.addr,e)}function uM(i,e){i.uniform4iv(this.addr,e)}function hM(i,e){i.uniform1uiv(this.addr,e)}function dM(i,e){i.uniform2uiv(this.addr,e)}function fM(i,e){i.uniform3uiv(this.addr,e)}function pM(i,e){i.uniform4uiv(this.addr,e)}function mM(i,e,t){let n=this.cache,s=e.length,r=Ol(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ul(gg):o=mg;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function gM(i,e,t){let n=this.cache,s=e.length,r=Ol(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||xg,r[o])}function _M(i,e,t){let n=this.cache,s=e.length,r=Ol(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ul(_g):o=vg;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function yM(i,e,t){let n=this.cache,s=e.length,r=Ol(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||yg,r[o])}function xM(i){switch(i){case 5126:return eM;case 35664:return tM;case 35665:return nM;case 35666:return iM;case 35674:return sM;case 35675:return rM;case 35676:return oM;case 5124:case 35670:return aM;case 35667:case 35671:return cM;case 35668:case 35672:return lM;case 35669:case 35673:return uM;case 5125:return hM;case 36294:return dM;case 36295:return fM;case 36296:return pM;case 35678:case 36198:case 36298:case 36306:case 35682:return mM;case 35679:case 36299:case 36307:return gM;case 35680:case 36300:case 36308:case 36293:return _M;case 36289:case 36303:case 36311:case 36292:return yM}}var rd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Qb(t.type)}},od=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xM(t.type)}},ad=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},id=/(\w+)(\])?(\[|\.)?/g;function Qm(i,e){i.seq.push(e),i.map[e.id]=e}function vM(i,e,t){let n=i.name,s=n.length;for(id.lastIndex=0;;){let r=id.exec(n),o=id.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Qm(t,c===void 0?new rd(a,i,e):new od(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new ad(a),Qm(t,h)),t=h}}}var Vr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);vM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function eg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var SM=37297,bM=0;function MM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var tg=new Qe;function EM(i){ut._getMatrix(tg,ut.workingColorSpace,i);let e=`mat3( ${tg.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case Eo:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ng(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+MM(i.getShaderSource(e),a)}else return r}function TM(i,e){let t=EM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var AM={[Ch]:"Linear",[Ph]:"Reinhard",[Lh]:"Cineon",[Ko]:"ACESFilmic",[Dh]:"AgX",[Oh]:"Neutral",[Nh]:"Custom"};function wM(i,e){let t=AM[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nl=new Y;function IM(){ut.getLuminanceCoefficients(Nl);let i=Nl.x.toFixed(4),e=Nl.y.toFixed(4),t=Nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function RM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function CM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function PM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function sa(i){return i!==""}function ig(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function sg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var LM=/^[ \t]*#include +<([\w\d./]+)>/gm;function cd(i){return i.replace(LM,NM)}function NM(i,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return cd(t)}var DM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rg(i){return i.replace(DM,OM)}function OM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function og(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var UM={[qo]:"SHADOWMAP_TYPE_PCF",[Dr]:"SHADOWMAP_TYPE_VSM"};function FM(i){return UM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var BM={[Ur]:"ENVMAP_MODE_REFRACTION"};function zM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":BM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var kM={[Wc]:"ENVMAP_BLENDING_MULTIPLY",[Em]:"ENVMAP_BLENDING_MIX",[Tm]:"ENVMAP_BLENDING_ADD"};function VM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":kM[i.combine]||"ENVMAP_BLENDING_NONE"}function GM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=FM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=zM(t),h=VM(t),d=RM(t),f=CM(r),_=s.createProgram(),g,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(sa).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(sa).join(`
`),m.length>0&&(m+=`
`)):(g=[og(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),m=[og(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?at.tonemapping_pars_fragment:"",t.toneMapping!==li?wM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,TM("linearToOutputTexel",t.outputColorSpace),IM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sa).join(`
`)),o=cd(o),o=ig(o,t),o=sg(o,t),a=cd(a),a=ig(a,t),a=sg(a,t),o=rg(o),a=rg(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=p+g+o,T=p+m+a,S=eg(s,s.VERTEX_SHADER,b),v=eg(s,s.FRAGMENT_SHADER,T);s.attachShader(_,S),s.attachShader(_,v),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",U=s.getShaderInfoLog(S)||"",X=s.getShaderInfoLog(v)||"",B=N.trim(),$=U.trim(),ee=X.trim(),R=!0,k=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(R=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,S,v);else{let H=ng(s,S,"vertex"),P=ng(s,v,"fragment");je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+H+`
`+P)}else B!==""?Ge("WebGLProgram: Program Info Log:",B):($===""||ee==="")&&(k=!1);k&&(C.diagnostics={runnable:R,programLog:B,vertexShader:{log:$,prefix:g},fragmentShader:{log:ee,prefix:m}})}s.deleteShader(S),s.deleteShader(v),y=new Vr(s,_),M=PM(s,_)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(_,SM)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bM++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=v,this}var HM=0,ld=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ud(e),t.set(e,n)),n}},ud=class{constructor(e){this.id=HM++,this.code=e,this.usedTimes=0}};function WM(i){return i===rs||i===Qo||i===ea}function XM(i,e,t,n,s,r){let o=new Sr,a=new ld,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function _(y,M,A,C,N,U){let X=C.fog,B=N.geometry,$=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,ee=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,R=e.get(y.envMap||$,ee),k=d[y.type],H=n.precision;y.precision!==null&&(H=n.getMaxPrecision(y.precision),H!==y.precision&&Ge("WebGLProgram.getParameters:",y.precision,"not supported, using",H,"instead."));let P=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,V=P!==void 0?P.length:0,Q=0;B.morphAttributes.position!==void 0&&(Q=1),B.morphAttributes.normal!==void 0&&(Q=2),B.morphAttributes.color!==void 0&&(Q=3);let de,w,z,Z;if(k){let Pe=di[k];de=Pe.vertexShader,w=Pe.fragmentShader}else{de=y.vertexShader,w=y.fragmentShader;let Pe=a.getVertexShaderStage(y),Tt=a.getFragmentShaderStage(y);a.update(y,Pe,Tt),z=Pe.id,Z=Tt.id}let ge=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),ye=N.isInstancedMesh===!0,Je=N.isBatchedMesh===!0,we=!!y.map,Ke=!!y.matcap,tt=!!R,Fe=tt&&R.isPMREMTexture===!0,gt=!!y.aoMap,O=!!y.lightMap,ne=!!y.bumpMap&&y.wireframe===!1,he=!!y.normalMap,Re=!!y.displacementMap,L=!!y.emissiveMap,j=!!y.metalnessMap,Ee=!!y.roughnessMap,Ae=y.anisotropy>0,W=y.clearcoat>0,qe=y.diffuseRoughness>0,_e=y.dispersion>0,$e=y.retroreflectivity>0,ve=y.iridescence>0,xt=y.sheen>0,Oe=y.transmission>0,He=Ae&&!!y.anisotropyMap,D=W&&!!y.clearcoatMap,x=W&&!!y.clearcoatNormalMap,F=W&&!!y.clearcoatRoughnessMap,J=qe&&!!y.diffuseRoughnessMap,K=ve&&!!y.iridescenceMap,ue=ve&&!!y.iridescenceThicknessMap,pe=xt&&!!y.sheenColorMap,te=xt&&!!y.sheenRoughnessMap,re=!!y.specularMap,xe=!!y.specularColorMap,G=!!y.specularIntensityMap,ce=Oe&&!!y.transmissionMap,oe=Oe&&!!y.thicknessMap,be=!!y.gradientMap,Se=!!y.alphaMap,Te=y.alphaTest>0,me=!!y.alphaHash,Ne=!!y.extensions,Me=li;y.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(Me=i.toneMapping);let Xe=Fe?R.isCompressedCubeTexture?R.image[0].mipmaps:R.mipmaps:null,st={shaderID:k,shaderType:y.type,shaderName:y.name,vertexShader:de,fragmentShader:w,defines:y.defines,customVertexShaderID:z,customFragmentShaderID:Z,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:H,batching:Je,batchingColor:Je&&N._colorsTexture!==null,instancing:ye,instancingColor:ye&&N.instanceColor!==null,instancingMorph:ye&&N.morphTexture!==null,outputColorSpace:ge===null?i.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:we,matcap:Ke,envMap:tt,envMapMode:tt&&R.mapping,envMapPMREM:Fe,envMapMaxLod:Fe?Xe.length-1:null,envMapSize:Fe?Xe[0].width:null,aoMap:gt,lightMap:O,bumpMap:ne,normalMap:he,displacementMap:Re,emissiveMap:L,normalMapObjectSpace:he&&y.normalMapType===Rm,normalMapTangentSpace:he&&y.normalMapType===na,packedNormalMap:he&&y.normalMapType===na&&WM(y.normalMap.format),metalnessMap:j,roughnessMap:Ee,anisotropy:Ae,anisotropyMap:He,clearcoat:W,clearcoatMap:D,clearcoatNormalMap:x,clearcoatRoughnessMap:F,diffuseRoughness:qe,diffuseRoughnessMap:J,dispersion:_e,retroreflection:$e,iridescence:ve,iridescenceMap:K,iridescenceThicknessMap:ue,sheen:xt,sheenColorMap:pe,sheenRoughnessMap:te,specularMap:re,specularColorMap:xe,specularIntensityMap:G,transmission:Oe,transmissionMap:ce,thicknessMap:oe,gradientMap:be,opaque:y.transparent===!1&&y.blending===Or&&y.alphaToCoverage===!1,alphaMap:Se,alphaTest:Te,alphaHash:me,combine:y.combine,mapUv:we&&f(y.map.channel),aoMapUv:gt&&f(y.aoMap.channel),lightMapUv:O&&f(y.lightMap.channel),bumpMapUv:ne&&f(y.bumpMap.channel),normalMapUv:he&&f(y.normalMap.channel),displacementMapUv:Re&&f(y.displacementMap.channel),emissiveMapUv:L&&f(y.emissiveMap.channel),metalnessMapUv:j&&f(y.metalnessMap.channel),roughnessMapUv:Ee&&f(y.roughnessMap.channel),anisotropyMapUv:He&&f(y.anisotropyMap.channel),clearcoatMapUv:D&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:J&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:K&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:te&&f(y.sheenRoughnessMap.channel),specularMapUv:re&&f(y.specularMap.channel),specularColorMapUv:xe&&f(y.specularColorMap.channel),specularIntensityMapUv:G&&f(y.specularIntensityMap.channel),transmissionMapUv:ce&&f(y.transmissionMap.channel),thicknessMapUv:oe&&f(y.thicknessMap.channel),alphaMapUv:Se&&f(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(he||Ae),vertexNormals:!!B.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(we||Se),fog:!!X,useFog:y.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||B.attributes.normal===void 0&&he===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:le,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:Q,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:U.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:we&&y.map.isVideoTexture===!0&&ut.getTransfer(y.map.colorSpace)===Mt,decodeVideoTextureEmissive:L&&y.emissiveMap.isVideoTexture===!0&&ut.getTransfer(y.emissiveMap.colorSpace)===Mt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Bn,flipSided:y.side===on,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ne&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&y.extensions.multiDraw===!0||Je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return st.vertexUv1s=l.has(1),st.vertexUv2s=l.has(2),st.vertexUv3s=l.has(3),l.clear(),st}function g(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let A in y.defines)M.push(A),M.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(m(M,y),p(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function m(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function p(y,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function b(y){let M=d[y.type],A;if(M){let C=di[M];A=Vm.clone(C.uniforms)}else A=y.uniforms;return A}function T(y,M){let A=u.get(M);return A!==void 0?++A.usedTimes:(A=new GM(i,M,y,s),c.push(A),u.set(M,A)),A}function S(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function v(y){a.remove(y)}function E(){a.dispose()}return{getParameters:_,getProgramCacheKey:g,getUniforms:b,acquireProgram:T,releaseProgram:S,releaseShaderCache:v,programs:c,dispose:E}}function YM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function qM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ag(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function cg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,_,g,m,p){let b=i[e];return b===void 0?(b={id:d.id,object:d,geometry:f,material:_,materialVariant:o(d),groupOrder:g,renderOrder:d.renderOrder,z:m,group:p},i[e]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=_,b.materialVariant=o(d),b.groupOrder=g,b.renderOrder=d.renderOrder,b.z=m,b.group=p),e++,b}function l(d,f,_,g,m,p,b){b.reversedDepth===!0&&(m=-m);let T=a(d,f,_,g,m,p);_.transmission>0?n.push(T):_.transparent===!0?s.push(T):t.push(T)}function c(d,f,_,g,m,p){let b=a(d,f,_,g,m,p);_.transmission>0?n.unshift(b):_.transparent===!0?s.unshift(b):t.unshift(b)}function u(d,f){t.length>1&&t.sort(d||qM),n.length>1&&n.sort(f||ag),s.length>1&&s.sort(f||ag)}function h(){for(let d=e,f=i.length;d<f;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function KM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new cg,i.set(n,[o])):s>=r.length?(o=new cg,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function ZM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Y,color:new Ye};break;case"SpotLight":t={position:new Y,direction:new Y,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[e.id]=t,t}}}function jM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var JM=0;function $M(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function QM(i){let e=new ZM,t=jM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Y);let s=new Y,r=new it,o=new it;function a(c){let u=0,h=0,d=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let f=0,_=0,g=0,m=0,p=0,b=0,T=0,S=0,v=0,E=0,y=0,M=0,A=0,C=0;c.sort($M);for(let U=0,X=c.length;U<X;U++){let B=c[U],$=B.color,ee=B.intensity,R=B.distance,k=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===rs?k=B.shadow.map.texture:k=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)u+=$.r*ee,h+=$.g*ee,d+=$.b*ee;else if(B.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(B.sh.coefficients[H],ee);C++}else if(B.isSunLight){let H=e.get(B);if(H.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let P=B.shadow,V=t.get(B);V.shadowIntensity=P.intensity,V.shadowBias=P.bias,V.shadowNormalBias=P.normalBias,V.shadowRadius=P.radius,V.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),n.sunShadow[_]=V,n.sunShadowMap[_]=k;let Q=P.getViewportCount();for(let de=0;de<Q;de++)n.sunShadowMatrix[g+de]=P.getMatrix(de),n.sunShadowCascade[g+de]=P._cascadeData[de];g+=Q,_++}n.sun[f]=H,f++}else if(B.isDirectionalLight){let H=e.get(B);if(H.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let P=B.shadow,V=t.get(B);V.shadowIntensity=P.intensity,V.shadowBias=P.bias,V.shadowNormalBias=P.normalBias,V.shadowRadius=P.radius,V.shadowMapSize=P.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=B.shadow.matrix,v++}n.directional[m]=H,m++}else if(B.isSpotLight){let H=e.get(B);H.position.setFromMatrixPosition(B.matrixWorld),H.color.copy($).multiplyScalar(ee),H.distance=R,H.coneCos=Math.cos(B.angle),H.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),H.decay=B.decay,n.spot[b]=H;let P=B.shadow;if(B.map&&(n.spotLightMap[M]=B.map,M++,P.updateMatrices(B),B.castShadow&&A++),n.spotLightMatrix[b]=P.matrix,B.castShadow){let V=t.get(B);V.shadowIntensity=P.intensity,V.shadowBias=P.bias,V.shadowNormalBias=P.normalBias,V.shadowRadius=P.radius,V.shadowMapSize=P.mapSize,n.spotShadow[b]=V,n.spotShadowMap[b]=k,y++}b++}else if(B.isRectAreaLight){let H=e.get(B);H.color.copy($).multiplyScalar(ee),H.halfWidth.set(B.width*.5,0,0),H.halfHeight.set(0,B.height*.5,0),n.rectArea[T]=H,T++}else if(B.isPointLight){let H=e.get(B);if(H.color.copy(B.color).multiplyScalar(B.intensity),H.distance=B.distance,H.decay=B.decay,B.castShadow){let P=B.shadow,V=t.get(B);V.shadowIntensity=P.intensity,V.shadowBias=P.bias,V.shadowNormalBias=P.normalBias,V.shadowRadius=P.radius,V.shadowMapSize=P.mapSize,V.shadowCameraNear=P.camera.near,V.shadowCameraFar=P.camera.far,n.pointShadow[p]=V,n.pointShadowMap[p]=k,n.pointShadowMatrix[p]=B.shadow.matrix,E++}n.point[p]=H,p++}else if(B.isHemisphereLight){let H=e.get(B);H.skyColor.copy(B.color).multiplyScalar(ee),H.groundColor.copy(B.groundColor).multiplyScalar(ee),n.hemi[S]=H,S++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let N=n.hash;(N.sunLength!==f||N.directionalLength!==m||N.pointLength!==p||N.spotLength!==b||N.rectAreaLength!==T||N.hemiLength!==S||N.numSunShadows!==_||N.numDirectionalShadows!==v||N.numPointShadows!==E||N.numSpotShadows!==y||N.numSpotMaps!==M||N.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=b,n.rectArea.length=T,n.point.length=p,n.hemi.length=S,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+M-A,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,N.sunLength=f,N.directionalLength=m,N.pointLength=p,N.spotLength=b,N.rectAreaLength=T,N.hemiLength=S,N.numSunShadows=_,N.numDirectionalShadows=v,N.numPointShadows=E,N.numSpotShadows=y,N.numSpotMaps=M,N.numLightProbes=C,n.version=JM++)}function l(c,u){let h=0,d=0,f=0,_=0,g=0,m=0,p=u.matrixWorldInverse;for(let b=0,T=c.length;b<T;b++){let S=c[b];if(S.isSunLight){let v=n.sun[h];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(p),h++}else if(S.isDirectionalLight){let v=n.directional[d];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),d++}else if(S.isSpotLight){let v=n.spot[_];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),_++}else if(S.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(p),o.identity(),r.copy(S.matrixWorld),r.premultiply(p),o.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){let v=n.hemi[m];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:n}}function lg(i){let e=new QM(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function eE(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new lg(i),e.set(s,[a])):r>=o.length?(a=new lg(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var tE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nE=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,iE=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],sE=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],ug=new it,ia=new Y,sd=new Y;function rE(i,e,t){let n=new ts,s=new We,r=new We,o=new At,a=new Dc,l=new Oc,c={},u=t.maxTextureSize,h={[ci]:on,[on]:ci,[Bn]:Bn},d=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:tE,fragmentShader:nE}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new rn;_.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Et(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qo;let p=this.type;this.render=function(E,y,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===rm&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qo);let A=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Us),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let X=p!==this.type;X&&y.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach($=>$.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,$=E.length;B<$;B++){let ee=E[B],R=ee.shadow;if(R===void 0){Ge("WebGLShadowMap:",ee,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let k=R.getFrameExtents();s.multiply(k),r.copy(R.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/k.x),s.x=r.x*k.x,R.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/k.y),s.y=r.y*k.y,R.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(R.camera._reversedDepth=H,R.map===null||X===!0){if(R.map!==null&&(R.map.depthTexture!==null&&(R.map.depthTexture.dispose(),R.map.depthTexture=null),R.map.dispose()),this.type===Dr){if(ee.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}R.map=new Cn(s.x,s.y,{format:rs,type:Jn,minFilter:Yt,magFilter:Yt,generateMipmaps:!1}),R.map.texture.name=ee.name+".shadowMap",R.map.depthTexture=new Li(s.x,s.y,Ln),R.map.depthTexture.name=ee.name+".shadowMapDepth",R.map.depthTexture.format=Ci,R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=zt,R.map.depthTexture.magFilter=zt}else ee.isPointLight?(R.map=new ra(s.x),R.map.depthTexture=new Oo(s.x,jn)):(R.map=new Cn(s.x,s.y),R.map.depthTexture=new Li(s.x,s.y,jn)),R.map.depthTexture.name=ee.name+".shadowMap",R.map.depthTexture.format=Ci,this.type===qo?(R.map.depthTexture.compareFunction=H?Xh:Wh,R.map.depthTexture.minFilter=Yt,R.map.depthTexture.magFilter=Yt):(R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=zt,R.map.depthTexture.magFilter=zt);R.camera.updateProjectionMatrix()}R.map.isWebGLCubeRenderTarget!==!0&&(R.map.width!==s.x||R.map.height!==s.y)&&R.map.setSize(s.x,s.y);let P=R.map.isWebGLCubeRenderTarget?6:R.getViewportCount();ee.isPointLight!==!0&&R.updateMatrices(ee,M);let V=(R.camera.layers.mask&4294967294)!==0?R.camera.layers:M.layers;for(let Q=0;Q<P;Q++){let de=R.getCamera(Q);if(ee.isPointLight){let w=R.camera,z=R.matrix,Z=ee.distance||w.far;Z!==w.far&&(w.far=Z,w.updateProjectionMatrix()),ia.setFromMatrixPosition(ee.matrixWorld),w.position.copy(ia),sd.copy(w.position),sd.add(iE[Q]),w.up.copy(sE[Q]),w.lookAt(sd),w.updateMatrixWorld(),z.makeTranslation(-ia.x,-ia.y,-ia.z),ug.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),R._frustum.setFromProjectionMatrix(ug,w.coordinateSystem,w.reversedDepth)}if(R.map.isWebGLCubeRenderTarget)i.setRenderTarget(R.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(R.map),i.clear());let w=R.getViewport(Q);o.set(r.x*w.x,r.y*w.y,r.x*w.z,r.y*w.w),U.viewport(o)}n=R.getFrustum(Q),S(y,M,de,ee,V,this.type)}R.isPointLightShadow!==!0&&this.type===Dr&&b(R,M),R.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(A,C,N)};function b(E,y){let M=e.update(g);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Cn(s.x,s.y,{format:rs,type:Jn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(y,null,M,d,g,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(y,null,M,f,g,null)}function T(E,y,M,A){let C=null,N=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)C=N;else if(C=M.isPointLight===!0?l:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let U=C.uuid,X=y.uuid,B=c[U];B===void 0&&(B={},c[U]=B);let $=B[X];$===void 0&&($=C.clone(),B[X]=$,y.addEventListener("dispose",v)),C=$}if(C.visible=y.visible,C.wireframe=y.wireframe,A===Dr?C.side=y.shadowSide!==null?y.shadowSide:y.side:C.side=y.shadowSide!==null?y.shadowSide:h[y.side],C.alphaMap=y.alphaMap,C.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,C.map=y.map,C.clipShadows=y.clipShadows,C.clippingPlanes=y.clippingPlanes,C.clipIntersection=y.clipIntersection,C.displacementMap=y.displacementMap,C.displacementScale=y.displacementScale,C.displacementBias=y.displacementBias,C.wireframeLinewidth=y.wireframeLinewidth,C.linewidth=y.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=i.properties.get(C);U.light=M}return C}function S(E,y,M,A,C,N){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===Dr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let B=e.update(E),$=E.material;if(Array.isArray($)){let ee=B.groups;for(let R=0,k=ee.length;R<k;R++){let H=ee[R],P=$[H.materialIndex];if(P&&P.visible){let V=T(E,P,A,N);E.onBeforeShadow(i,E,y,M,B,V,H),i.renderBufferDirect(M,null,B,V,E,H),E.onAfterShadow(i,E,y,M,B,V,H)}}}else if($.visible){let ee=T(E,$,A,N);E.onBeforeShadow(i,E,y,M,B,ee,null),i.renderBufferDirect(M,null,B,ee,E,null),E.onAfterShadow(i,E,y,M,B,ee,null)}}let X=E.children;for(let B=0,$=X.length;B<$;B++)S(X[B],y,M,A,C,N)}function v(E){E.target.removeEventListener("dispose",v);for(let M in c){let A=c[M],C=E.target.uuid;C in A&&(A[C].dispose(),delete A[C])}}}function oE(i,e){function t(){let G=!1,ce=new At,oe=null,be=new At(0,0,0,0);return{setMask:function(Se){oe!==Se&&!G&&(i.colorMask(Se,Se,Se,Se),oe=Se)},setLocked:function(Se){G=Se},setClear:function(Se,Te,me,Ne,Me){Me===!0&&(Se*=Ne,Te*=Ne,me*=Ne),ce.set(Se,Te,me,Ne),be.equals(ce)===!1&&(i.clearColor(Se,Te,me,Ne),be.copy(ce))},reset:function(){G=!1,oe=null,be.set(-1,0,0,0)}}}function n(){let G=!1,ce=!1,oe=null,be=null,Se=null;return{setReversed:function(Te){if(ce!==Te){let me=e.get("EXT_clip_control");Te?me.clipControlEXT(me.LOWER_LEFT_EXT,me.ZERO_TO_ONE_EXT):me.clipControlEXT(me.LOWER_LEFT_EXT,me.NEGATIVE_ONE_TO_ONE_EXT),ce=Te;let Ne=Se;Se=null,this.setClear(Ne)}},getReversed:function(){return ce},setTest:function(Te){Te?le(i.DEPTH_TEST):ye(i.DEPTH_TEST)},setMask:function(Te){oe!==Te&&!G&&(i.depthMask(Te),oe=Te)},setFunc:function(Te){if(ce&&(Te=zm[Te]),be!==Te){switch(Te){case vc:i.depthFunc(i.NEVER);break;case Sc:i.depthFunc(i.ALWAYS);break;case bc:i.depthFunc(i.LESS);break;case mr:i.depthFunc(i.LEQUAL);break;case Mc:i.depthFunc(i.EQUAL);break;case Ec:i.depthFunc(i.GEQUAL);break;case Tc:i.depthFunc(i.GREATER);break;case Ac:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=Te}},setLocked:function(Te){G=Te},setClear:function(Te){Se!==Te&&(Se=Te,ce&&(Te=1-Te),i.clearDepth(Te))},reset:function(){G=!1,oe=null,be=null,Se=null,ce=!1}}}function s(){let G=!1,ce=null,oe=null,be=null,Se=null,Te=null,me=null,Ne=null,Me=null;return{setTest:function(Xe){G||(Xe?le(i.STENCIL_TEST):ye(i.STENCIL_TEST))},setMask:function(Xe){ce!==Xe&&!G&&(i.stencilMask(Xe),ce=Xe)},setFunc:function(Xe,st,Pe){(oe!==Xe||be!==st||Se!==Pe)&&(i.stencilFunc(Xe,st,Pe),oe=Xe,be=st,Se=Pe)},setOp:function(Xe,st,Pe){(Te!==Xe||me!==st||Ne!==Pe)&&(i.stencilOp(Xe,st,Pe),Te=Xe,me=st,Ne=Pe)},setLocked:function(Xe){G=Xe},setClear:function(Xe){Me!==Xe&&(i.clearStencil(Xe),Me=Xe)},reset:function(){G=!1,ce=null,oe=null,be=null,Se=null,Te=null,me=null,Ne=null,Me=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,_=[],g=null,m=!1,p=null,b=null,T=null,S=null,v=null,E=null,y=null,M=new Ye(0,0,0),A=0,C=!1,N=null,U=null,X=null,B=null,$=null,ee=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,k=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(H)[1]),R=k>=1):H.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),R=k>=2);let P=null,V={},Q=i.getParameter(i.SCISSOR_BOX),de=i.getParameter(i.VIEWPORT),w=new At().fromArray(Q),z=new At().fromArray(de);function Z(G,ce,oe,be){let Se=new Uint8Array(4),Te=i.createTexture();i.bindTexture(G,Te),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let me=0;me<oe;me++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(ce+me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return Te}let ge={};ge[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),ge[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ge[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(i.DEPTH_TEST),o.setFunc(mr),ne(!1),he(Eh),le(i.CULL_FACE),gt(Us);function le(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function ye(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function Je(G,ce){return d[G]!==ce?(i.bindFramebuffer(G,ce),d[G]=ce,G===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ce),G===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function we(G,ce){let oe=_,be=!1;if(G){oe=f.get(ce),oe===void 0&&(oe=[],f.set(ce,oe));let Se=G.textures;if(oe.length!==Se.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let Te=0,me=Se.length;Te<me;Te++)oe[Te]=i.COLOR_ATTACHMENT0+Te;oe.length=Se.length,be=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,be=!0);be&&i.drawBuffers(oe)}function Ke(G){return g!==G?(i.useProgram(G),g=G,!0):!1}let tt={[Fs]:i.FUNC_ADD,[am]:i.FUNC_SUBTRACT,[cm]:i.FUNC_REVERSE_SUBTRACT};tt[lm]=i.MIN,tt[um]=i.MAX;let Fe={[hm]:i.ZERO,[dm]:i.ONE,[fm]:i.SRC_COLOR,[Ih]:i.SRC_ALPHA,[xm]:i.SRC_ALPHA_SATURATE,[_m]:i.DST_COLOR,[mm]:i.DST_ALPHA,[pm]:i.ONE_MINUS_SRC_COLOR,[Rh]:i.ONE_MINUS_SRC_ALPHA,[ym]:i.ONE_MINUS_DST_COLOR,[gm]:i.ONE_MINUS_DST_ALPHA,[vm]:i.CONSTANT_COLOR,[Sm]:i.ONE_MINUS_CONSTANT_COLOR,[bm]:i.CONSTANT_ALPHA,[Mm]:i.ONE_MINUS_CONSTANT_ALPHA};function gt(G,ce,oe,be,Se,Te,me,Ne,Me,Xe){if(G===Us){m===!0&&(ye(i.BLEND),m=!1);return}if(m===!1&&(le(i.BLEND),m=!0),G!==om){if(G!==p||Xe!==C){if((b!==Fs||v!==Fs)&&(i.blendEquation(i.FUNC_ADD),b=Fs,v=Fs),Xe)switch(G){case Or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Th:i.blendFunc(i.ONE,i.ONE);break;case Ah:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:je("WebGLState: Invalid blending: ",G);break}else switch(G){case Or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Th:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ah:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wh:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",G);break}T=null,S=null,E=null,y=null,M.set(0,0,0),A=0,p=G,C=Xe}return}Se=Se||ce,Te=Te||oe,me=me||be,(ce!==b||Se!==v)&&(i.blendEquationSeparate(tt[ce],tt[Se]),b=ce,v=Se),(oe!==T||be!==S||Te!==E||me!==y)&&(i.blendFuncSeparate(Fe[oe],Fe[be],Fe[Te],Fe[me]),T=oe,S=be,E=Te,y=me),(Ne.equals(M)===!1||Me!==A)&&(i.blendColor(Ne.r,Ne.g,Ne.b,Me),M.copy(Ne),A=Me),p=G,C=!1}function O(G,ce){G.side===Bn?ye(i.CULL_FACE):le(i.CULL_FACE);let oe=G.side===on;ce&&(oe=!oe),ne(oe),G.blending===Or&&G.transparent===!1?gt(Us):gt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let be=G.stencilWrite;a.setTest(be),be&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),L(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(G){N!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),N=G)}function he(G){G!==im?(le(i.CULL_FACE),G!==U&&(G===Eh?i.cullFace(i.BACK):G===sm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ye(i.CULL_FACE),U=G}function Re(G){G!==X&&(R&&i.lineWidth(G),X=G)}function L(G,ce,oe){G?(le(i.POLYGON_OFFSET_FILL),(B!==ce||$!==oe)&&(B=ce,$=oe,o.getReversed()&&(ce=-ce,oe=-oe),i.polygonOffset(ce,oe))):ye(i.POLYGON_OFFSET_FILL)}function j(G){G?le(i.SCISSOR_TEST):ye(i.SCISSOR_TEST)}function Ee(G){G===void 0&&(G=i.TEXTURE0+ee-1),P!==G&&(i.activeTexture(G),P=G)}function Ae(G,ce,oe){oe===void 0&&(P===null?oe=i.TEXTURE0+ee-1:oe=P);let be=V[oe];be===void 0&&(be={type:void 0,texture:void 0},V[oe]=be),(be.type!==G||be.texture!==ce)&&(P!==oe&&(i.activeTexture(oe),P=oe),i.bindTexture(G,ce||ge[G]),be.type=G,be.texture=ce)}function W(){let G=V[P];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function qe(){try{i.compressedTexImage2D(...arguments)}catch(G){je("WebGLState:",G)}}function _e(){try{i.compressedTexImage3D(...arguments)}catch(G){je("WebGLState:",G)}}function $e(){try{i.texSubImage2D(...arguments)}catch(G){je("WebGLState:",G)}}function ve(){try{i.texSubImage3D(...arguments)}catch(G){je("WebGLState:",G)}}function xt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){je("WebGLState:",G)}}function Oe(){try{i.compressedTexSubImage3D(...arguments)}catch(G){je("WebGLState:",G)}}function He(){try{i.texStorage2D(...arguments)}catch(G){je("WebGLState:",G)}}function D(){try{i.texStorage3D(...arguments)}catch(G){je("WebGLState:",G)}}function x(){try{i.texImage2D(...arguments)}catch(G){je("WebGLState:",G)}}function F(){try{i.texImage3D(...arguments)}catch(G){je("WebGLState:",G)}}function J(G){return h[G]!==void 0?h[G]:i.getParameter(G)}function K(G,ce){h[G]!==ce&&(i.pixelStorei(G,ce),h[G]=ce)}function ue(G){w.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),w.copy(G))}function pe(G){z.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),z.copy(G))}function te(G,ce){let oe=c.get(ce);oe===void 0&&(oe=new WeakMap,c.set(ce,oe));let be=oe.get(G);be===void 0&&(be=i.getUniformBlockIndex(ce,G.name),i.uniformBlockBinding(ce,be,be),oe.set(G,be))}function re(G,ce,oe){let Se=c.get(ce).get(G);l[Se]!==oe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Se,oe),l[Se]=oe)}function xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},P=null,V={},d={},l={},f=new WeakMap,_=[],g=null,m=!1,p=null,b=null,T=null,S=null,v=null,E=null,y=null,M=new Ye(0,0,0),A=0,C=!1,N=null,U=null,X=null,B=null,$=null,w.set(0,0,i.canvas.width,i.canvas.height),z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:le,disable:ye,bindFramebuffer:Je,drawBuffers:we,useProgram:Ke,setBlending:gt,setMaterial:O,setFlipSided:ne,setCullFace:he,setLineWidth:Re,setPolygonOffset:L,setScissorTest:j,activeTexture:Ee,bindTexture:Ae,unbindTexture:W,compressedTexImage2D:qe,compressedTexImage3D:_e,texImage2D:x,texImage3D:F,pixelStorei:K,getParameter:J,updateUBOMapping:te,uniformBlockBinding:re,texStorage2D:He,texStorage3D:D,texSubImage2D:$e,texSubImage3D:ve,compressedTexSubImage2D:xt,compressedTexSubImage3D:Oe,scissor:ue,viewport:pe,reset:xe}}function aE(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new We,u=new WeakMap,h=new Set,d,f=new WeakMap,_=new Set,g=new FinalizationRegistry(D=>_.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,x){return m?new OffscreenCanvas(D,x):yr("canvas")}function b(D,x,F){let J=1,K=He(D);if((K.width>F||K.height>F)&&(J=F/Math.max(K.width,K.height)),J<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ue=Math.floor(J*K.width),pe=Math.floor(J*K.height);d===void 0&&(d=p(ue,pe));let te=x?p(ue,pe):d;return te.width=ue,te.height=pe,te.getContext("2d").drawImage(D,0,0,ue,pe),Ge("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ue+"x"+pe+")."),te}else return"data"in D&&Ge("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),D;return D}function T(D){return D.generateMipmaps}function S(D){i.generateMipmap(D)}function v(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(D,x,F,J,K,ue=!1){if(D!==null){if(i[D]!==void 0)return i[D];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let pe;J&&(pe=e.get("EXT_texture_norm16"),pe||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=x;if(x===i.RED&&(F===i.FLOAT&&(te=i.R32F),F===i.HALF_FLOAT&&(te=i.R16F),F===i.UNSIGNED_BYTE&&(te=i.R8),F===i.UNSIGNED_SHORT&&pe&&(te=pe.R16_EXT),F===i.SHORT&&pe&&(te=pe.R16_SNORM_EXT)),x===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(te=i.R8UI),F===i.UNSIGNED_SHORT&&(te=i.R16UI),F===i.UNSIGNED_INT&&(te=i.R32UI),F===i.BYTE&&(te=i.R8I),F===i.SHORT&&(te=i.R16I),F===i.INT&&(te=i.R32I)),x===i.RG&&(F===i.FLOAT&&(te=i.RG32F),F===i.HALF_FLOAT&&(te=i.RG16F),F===i.UNSIGNED_BYTE&&(te=i.RG8),F===i.UNSIGNED_SHORT&&pe&&(te=pe.RG16_EXT),F===i.SHORT&&pe&&(te=pe.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(te=i.RG8UI),F===i.UNSIGNED_SHORT&&(te=i.RG16UI),F===i.UNSIGNED_INT&&(te=i.RG32UI),F===i.BYTE&&(te=i.RG8I),F===i.SHORT&&(te=i.RG16I),F===i.INT&&(te=i.RG32I)),x===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(te=i.RGB8UI),F===i.UNSIGNED_SHORT&&(te=i.RGB16UI),F===i.UNSIGNED_INT&&(te=i.RGB32UI),F===i.BYTE&&(te=i.RGB8I),F===i.SHORT&&(te=i.RGB16I),F===i.INT&&(te=i.RGB32I)),x===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),F===i.UNSIGNED_INT&&(te=i.RGBA32UI),F===i.BYTE&&(te=i.RGBA8I),F===i.SHORT&&(te=i.RGBA16I),F===i.INT&&(te=i.RGBA32I)),x===i.RGB&&(F===i.UNSIGNED_SHORT&&pe&&(te=pe.RGB16_EXT),F===i.SHORT&&pe&&(te=pe.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),x===i.RGBA){let re=ue?Eo:ut.getTransfer(K);F===i.FLOAT&&(te=i.RGBA32F),F===i.HALF_FLOAT&&(te=i.RGBA16F),F===i.UNSIGNED_BYTE&&(te=re===Mt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&pe&&(te=pe.RGBA16_EXT),F===i.SHORT&&pe&&(te=pe.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function y(D,x){let F;return D?x===null||x===jn||x===ks?F=i.DEPTH24_STENCIL8:x===Ln?F=i.DEPTH32F_STENCIL8:x===Br&&(F=i.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===jn||x===ks?F=i.DEPTH_COMPONENT24:x===Ln?F=i.DEPTH_COMPONENT32F:x===Br&&(F=i.DEPTH_COMPONENT16),F}function M(D,x){return T(D)===!0||D.isFramebufferTexture&&D.minFilter!==zt&&D.minFilter!==Yt?Math.log2(Math.max(x.width,x.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?x.mipmaps.length:1}function A(D){let x=new WeakRef(D);n.get(D).__ref=x,_.add(x),g.register(D,x,x)}function C(D){let x=n.get(D).__ref;x!==void 0&&(_.delete(x),g.unregister(x))}function N(D){X(D.target)}function U(D){B(D.target)}function X(D){D.removeEventListener("dispose",N),C(D),ee(D),D.isVideoTexture&&u.delete(D),D.isHTMLTexture&&h.delete(D)}function B(D){D.removeEventListener("dispose",U),C(D),k(D)}function $(){for(let D of _){let x=D.deref();x!==void 0&&(x.isRenderTarget===!0?B(x):X(x))}_.clear(),h.clear()}function ee(D){let x=n.get(D);if(x.__webglInit===void 0)return;let F=D.source,J=f.get(F);if(J){let K=J[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&R(D),Object.keys(J).length===0&&f.delete(F)}n.remove(D)}function R(D){let x=n.get(D);i.deleteTexture(x.__webglTexture);let F=D.source,J=f.get(F);delete J[x.__cacheKey],o.memory.textures--}function k(D){let x=n.get(D);x.__depthDisposeCallback&&x.__depthDisposeCallback();let F=D.depthTexture;if(F&&F.renderTarget===D&&X(F),D.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let ue=0;ue<x.__webglFramebuffer[K].length;ue++)i.deleteFramebuffer(x.__webglFramebuffer[K][ue]);else i.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)i.deleteFramebuffer(x.__webglFramebuffer[K]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let J=D.textures;for(let K=0,ue=J.length;K<ue;K++){let pe=n.get(J[K]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),o.memory.textures--),n.remove(J[K])}n.remove(D)}let H=0;function P(){H=0}function V(){return H}function Q(D){H=D}function de(){let D=H;return D>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,D}function w(D){let x=[];return x.push(D.wrapS),x.push(D.wrapT),x.push(D.wrapR||0),x.push(D.magFilter),x.push(D.minFilter),x.push(D.anisotropy),x.push(D.internalFormat),x.push(D.format),x.push(D.type),x.push(D.generateMipmaps),x.push(D.mipmapsAutoUpdate),x.push(D.premultiplyAlpha),x.push(D.flipY),x.push(D.unpackAlignment),x.push(D.colorSpace),x.join()}function z(D,x){let F=n.get(D);if(D.isVideoTexture&&xt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&F.__version!==D.version){let J=D.image;if(J===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{O(F,D,x);return}}else D.isExternalTexture&&(F.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+x)}function Z(D,x){let F=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&F.__version!==D.version){O(F,D,x);return}else D.isExternalTexture&&(F.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+x)}function ge(D,x){let F=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&F.__version!==D.version){O(F,D,x);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+x)}function le(D,x){let F=n.get(D);if(D.version>0&&F.__version!==D.version){ne(F,D,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+x)}let ye={[es]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[gr]:i.MIRRORED_REPEAT},Je={[zt]:i.NEAREST,[qc]:i.NEAREST_MIPMAP_NEAREST,[zs]:i.NEAREST_MIPMAP_LINEAR,[Yt]:i.LINEAR,[Fr]:i.LINEAR_MIPMAP_NEAREST,[zn]:i.LINEAR_MIPMAP_LINEAR},we={[Pm]:i.NEVER,[Yh]:i.ALWAYS,[Lm]:i.LESS,[Wh]:i.LEQUAL,[Nm]:i.EQUAL,[Xh]:i.GEQUAL,[Dm]:i.GREATER,[Om]:i.NOTEQUAL};function Ke(D,x){if(x.type===Ln&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Yt||x.magFilter===Fr||x.magFilter===zs||x.magFilter===zn||x.minFilter===Yt||x.minFilter===Fr||x.minFilter===zs||x.minFilter===zn)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,ye[x.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,ye[x.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,ye[x.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Je[x.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Je[x.minFilter]),x.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,we[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===zt||x.minFilter!==zs&&x.minFilter!==zn||x.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function tt(D,x){let F=!1;D.__webglInit===void 0&&(D.__webglInit=!0,x.addEventListener("dispose",N),A(x));let J=x.source,K=f.get(J);K===void 0&&(K={},f.set(J,K));let ue=w(x);if(ue!==D.__cacheKey){K[ue]===void 0&&(K[ue]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),K[ue].usedTimes++;let pe=K[D.__cacheKey];pe!==void 0&&(K[D.__cacheKey].usedTimes--,pe.usedTimes===0&&R(x)),D.__cacheKey=ue,D.__webglTexture=K[ue].texture}return F}function Fe(D,x,F){return Math.floor(Math.floor(D/F)/x)}function gt(D,x,F,J){let ue=D.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,F,J,x.data);else{ue.sort((G,ce)=>G.start-ce.start);let pe=0;for(let G=1;G<ue.length;G++){let ce=ue[pe],oe=ue[G],be=ce.start+ce.count,Se=Fe(oe.start,x.width,4),Te=Fe(ce.start,x.width,4);oe.start<=be+1&&Se===Te&&Fe(oe.start+oe.count-1,x.width,4)===Se?ce.count=Math.max(ce.count,oe.start+oe.count-ce.start):(++pe,ue[pe]=oe)}ue.length=pe+1;let te=t.getParameter(i.UNPACK_ROW_LENGTH),re=t.getParameter(i.UNPACK_SKIP_PIXELS),xe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let G=0,ce=ue.length;G<ce;G++){let oe=ue[G],be=Math.floor(oe.start/4),Se=Math.ceil(oe.count/4),Te=be%x.width,me=Math.floor(be/x.width),Ne=Se,Me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(i.UNPACK_SKIP_ROWS,me),t.texSubImage2D(i.TEXTURE_2D,0,Te,me,Ne,Me,F,J,x.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function O(D,x,F){let J=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(J=i.TEXTURE_3D);let K=tt(D,x),ue=x.source;t.bindTexture(J,D.__webglTexture,i.TEXTURE0+F);let pe=n.get(ue);if(ue.version!==pe.__version||K===!0){if(t.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let Me=ut.getPrimaries(ut.workingColorSpace),Xe=x.colorSpace===zi?null:ut.getPrimaries(x.colorSpace),st=x.colorSpace===zi||Me===Xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let re=b(x.image,!1,s.maxTextureSize);re=Oe(x,re);let xe=r.convert(x.format,x.colorSpace),G=r.convert(x.type),ce=E(x.internalFormat,xe,G,x.normalized,x.colorSpace,x.isVideoTexture);Ke(J,x);let oe,be=x.mipmaps,Se=x.isVideoTexture!==!0,Te=pe.__version===void 0||K===!0,me=ue.dataReady,Ne=M(x,re);if(x.isDepthTexture)ce=y(x.format===Bi,x.type),Te&&(Se?t.texStorage2D(i.TEXTURE_2D,1,ce,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,ce,re.width,re.height,0,xe,G,null));else if(x.isDataTexture)if(be.length>0){Se&&Te&&t.texStorage2D(i.TEXTURE_2D,Ne,ce,be[0].width,be[0].height);for(let Me=0,Xe=be.length;Me<Xe;Me++)oe=be[Me],Se?me&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,oe.width,oe.height,xe,G,oe.data):t.texImage2D(i.TEXTURE_2D,Me,ce,oe.width,oe.height,0,xe,G,oe.data);x.generateMipmaps=!1}else Se?(Te&&t.texStorage2D(i.TEXTURE_2D,Ne,ce,re.width,re.height),me&&gt(x,re,xe,G)):t.texImage2D(i.TEXTURE_2D,0,ce,re.width,re.height,0,xe,G,re.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Se&&Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,ce,be[0].width,be[0].height,re.depth);for(let Me=0,Xe=be.length;Me<Xe;Me++)if(oe=be[Me],x.format!==kn)if(xe!==null)if(Se){if(me)if(x.layerUpdates.size>0){let st=nd(oe.width,oe.height,x.format,x.type);for(let Pe of x.layerUpdates){let Tt=oe.data.subarray(Pe*st/oe.data.BYTES_PER_ELEMENT,(Pe+1)*st/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,Pe,oe.width,oe.height,1,xe,Tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,oe.width,oe.height,re.depth,xe,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,ce,oe.width,oe.height,re.depth,0,oe.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,oe.width,oe.height,re.depth,xe,G,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,ce,oe.width,oe.height,re.depth,0,xe,G,oe.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{Se&&Te&&t.texStorage2D(i.TEXTURE_2D,Ne,ce,be[0].width,be[0].height);for(let Me=0,Xe=be.length;Me<Xe;Me++)oe=be[Me],x.format!==kn?xe!==null?Se?me&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,oe.width,oe.height,xe,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,ce,oe.width,oe.height,0,oe.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?me&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,oe.width,oe.height,xe,G,oe.data):t.texImage2D(i.TEXTURE_2D,Me,ce,oe.width,oe.height,0,xe,G,oe.data)}else if(x.isDataArrayTexture)if(Se){if(Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,ce,re.width,re.height,re.depth),me)if(x.layerUpdates.size>0){let Me=nd(re.width,re.height,x.format,x.type);for(let Xe of x.layerUpdates){let st=re.data.subarray(Xe*Me/re.data.BYTES_PER_ELEMENT,(Xe+1)*Me/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xe,re.width,re.height,1,xe,G,st)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,xe,G,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ce,re.width,re.height,re.depth,0,xe,G,re.data);else if(x.isData3DTexture)Se?(Te&&t.texStorage3D(i.TEXTURE_3D,Ne,ce,re.width,re.height,re.depth),me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,xe,G,re.data)):t.texImage3D(i.TEXTURE_3D,0,ce,re.width,re.height,re.depth,0,xe,G,re.data);else if(x.isFramebufferTexture){if(Te)if(Se)t.texStorage2D(i.TEXTURE_2D,Ne,ce,re.width,re.height);else{let Me=re.width,Xe=re.height;for(let st=0;st<Ne;st++)t.texImage2D(i.TEXTURE_2D,st,ce,Me,Xe,0,xe,G,null),Me>>=1,Xe>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let Me=i.canvas;if(Me.hasAttribute("layoutsubtree")||Me.setAttribute("layoutsubtree","true"),re.parentNode!==Me){Me.appendChild(re),h.add(x),Me.onpaint=Xe=>{let st=Xe.changedElements;for(let Pe of h)st.includes(Pe.image)&&(Pe.needsUpdate=!0)},Me.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,re);else{let st=i.RGBA,Pe=i.RGBA,Tt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,st,Pe,Tt,re)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(be.length>0){if(Se&&Te){let Me=He(be[0]);t.texStorage2D(i.TEXTURE_2D,Ne,ce,Me.width,Me.height)}for(let Me=0,Xe=be.length;Me<Xe;Me++)oe=be[Me],Se?me&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,xe,G,oe):t.texImage2D(i.TEXTURE_2D,Me,ce,xe,G,oe);x.generateMipmaps=!1}else if(Se){if(Te){let Me=He(re);t.texStorage2D(i.TEXTURE_2D,Ne,ce,Me.width,Me.height)}me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,G,re)}else t.texImage2D(i.TEXTURE_2D,0,ce,xe,G,re);T(x)&&x.mipmapsAutoUpdate===!0&&S(J),pe.__version=ue.version,x.onUpdate&&x.onUpdate(x)}D.__version=x.version}function ne(D,x,F){if(x.image.length!==6)return;let J=tt(D,x),K=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+F);let ue=n.get(K);if(K.version!==ue.__version||J===!0){t.activeTexture(i.TEXTURE0+F);let pe=ut.getPrimaries(ut.workingColorSpace),te=x.colorSpace===zi?null:ut.getPrimaries(x.colorSpace),re=x.colorSpace===zi||pe===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let xe=x.isCompressedTexture||x.image[0].isCompressedTexture,G=x.image[0]&&x.image[0].isDataTexture,ce=[];for(let Pe=0;Pe<6;Pe++)!xe&&!G?ce[Pe]=b(x.image[Pe],!0,s.maxCubemapSize):ce[Pe]=G?x.image[Pe].image:x.image[Pe],ce[Pe]=Oe(x,ce[Pe]);let oe=ce[0],be=r.convert(x.format,x.colorSpace),Se=r.convert(x.type),Te=E(x.internalFormat,be,Se,x.normalized,x.colorSpace),me=x.isVideoTexture!==!0,Ne=ue.__version===void 0||J===!0,Me=K.dataReady,Xe=M(x,oe);Ke(i.TEXTURE_CUBE_MAP,x);let st;if(x.isDepthTexture){if(Te=y(x.format===Bi,x.type),Ne)if(me)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Te,oe.width,oe.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Te,oe.width,oe.height,0,be,Se,null)}else if(xe){me&&Ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,Te,oe.width,oe.height);for(let Pe=0;Pe<6;Pe++){st=ce[Pe].mipmaps;for(let Tt=0;Tt<st.length;Tt++){let Jt=st[Tt];x.format!==kn?be!==null?me?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Tt,0,0,Jt.width,Jt.height,be,Jt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Tt,Te,Jt.width,Jt.height,0,Jt.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Tt,0,0,Jt.width,Jt.height,be,Se,Jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Tt,Te,Jt.width,Jt.height,0,be,Se,Jt.data)}}}else{if(st=x.mipmaps,me&&Ne){st.length>0&&Xe++;let Pe=He(ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,Te,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(G){me?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,ce[Pe].width,ce[Pe].height,be,Se,ce[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Te,ce[Pe].width,ce[Pe].height,0,be,Se,ce[Pe].data);for(let Tt=0;Tt<st.length;Tt++){let Hi=st[Tt].image[Pe].image;me?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Tt+1,0,0,Hi.width,Hi.height,be,Se,Hi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Tt+1,Te,Hi.width,Hi.height,0,be,Se,Hi.data)}}else{me?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,be,Se,ce[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Te,be,Se,ce[Pe]);for(let Tt=0;Tt<st.length;Tt++){let Jt=st[Tt];me?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Tt+1,0,0,be,Se,Jt.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Tt+1,Te,be,Se,Jt.image[Pe])}}}T(x)&&x.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ue.__version=K.version,x.onUpdate&&x.onUpdate(x)}D.__version=x.version}function he(D,x,F,J,K,ue){let pe=r.convert(F.format,F.colorSpace),te=r.convert(F.type),re=E(F.internalFormat,pe,te,F.normalized,F.colorSpace),xe=n.get(x),G=n.get(F);if(G.__renderTarget=x,!xe.__hasExternalTextures){let ce=Math.max(1,x.width>>ue),oe=Math.max(1,x.height>>ue);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,ue,re,ce,oe,x.depth,0,pe,te,null):t.texImage2D(K,ue,re,ce,oe,0,pe,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),ve(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,K,G.__webglTexture,0,$e(x)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,K,G.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(D,x,F){if(i.bindRenderbuffer(i.RENDERBUFFER,D),x.depthBuffer){let J=x.depthTexture,K=J&&J.isDepthTexture?J.type:null,ue=y(x.stencilBuffer,K),pe=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ve(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$e(x),ue,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,$e(x),ue,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ue,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,D)}else{let J=x.textures;for(let K=0;K<J.length;K++){let ue=J[K],pe=r.convert(ue.format,ue.colorSpace),te=r.convert(ue.type),re=E(ue.internalFormat,pe,te,ue.normalized,ue.colorSpace);ve(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$e(x),re,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,$e(x),re,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,re,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function L(D,x,F){let J=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(x.depthTexture);K.__renderTarget=x;let ue=J?x.depthTexture.image[0]:x.depthTexture.image;(!K.__webglTexture||ue.width!==x.width||ue.height!==x.height)&&(ue.width=x.width,ue.height=x.height,x.depthTexture.needsUpdate=!0),J?le(x.depthTexture,0):z(x.depthTexture,0);let pe=K.__webglTexture,te=$e(x),re=J?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,xe=x.depthTexture.format===Bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Ci)ve(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,re,pe,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,xe,re,pe,0);else if(x.depthTexture.format===Bi)ve(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,re,pe,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,xe,re,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function j(D){let x=n.get(D),F=D.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==D.depthTexture){let J=D.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),J){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,J.removeEventListener("dispose",K)};J.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=J}if(D.depthTexture&&!x.__autoAllocateDepthBuffer)if(F)for(let J=0;J<6;J++)L(x.__webglFramebuffer[J],D,J);else D.texture.mipmaps.length>0?L(x.__webglFramebuffer[0],D,0):L(x.__webglFramebuffer,D,0);else if(F){x.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[J]),x.__webglDepthbuffer[J]===void 0)x.__webglDepthbuffer[J]=i.createRenderbuffer(),Re(x.__webglDepthbuffer[J],D,!1);else{let K=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=x.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ue)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Re(x.__webglDepthbuffer,D,!1);else{let K=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(D,x,F){let J=n.get(D);x!==void 0&&he(J.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&j(D)}function Ae(D){let x=D.texture,F=n.get(D),J=n.get(x);D.addEventListener("dispose",U),A(D);let K=D.textures,ue=D.isWebGLCubeRenderTarget===!0,pe=K.length>1;if(pe||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=x.version,o.memory.textures++),ue){F.__webglFramebuffer=[];for(let te=0;te<6;te++)if(x.mipmaps.length>0){F.__webglFramebuffer[te]=[];for(let re=0;re<x.mipmaps.length;re++)F.__webglFramebuffer[te][re]=i.createFramebuffer()}else F.__webglFramebuffer[te]=i.createFramebuffer()}else{if(x.mipmaps.length>0){F.__webglFramebuffer=[];for(let te=0;te<x.mipmaps.length;te++)F.__webglFramebuffer[te]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(pe)for(let te=0,re=K.length;te<re;te++){let xe=n.get(K[te]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&ve(D)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let te=0;te<K.length;te++){let re=K[te];F.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[te]);let xe=r.convert(re.format,re.colorSpace),G=r.convert(re.type),ce=E(re.internalFormat,xe,G,re.normalized,re.colorSpace,D.isXRRenderTarget===!0),oe=$e(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,ce,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,F.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Re(F.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Ke(i.TEXTURE_CUBE_MAP,x);for(let te=0;te<6;te++)if(x.mipmaps.length>0)for(let re=0;re<x.mipmaps.length;re++)he(F.__webglFramebuffer[te][re],D,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,re);else he(F.__webglFramebuffer[te],D,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);T(x)?S(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let te=0,re=K.length;te<re;te++){let xe=K[te],G=n.get(xe),ce=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ce=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,G.__webglTexture),Ke(ce,xe),he(F.__webglFramebuffer,D,xe,i.COLOR_ATTACHMENT0+te,ce,0),T(xe)&&S(ce)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(te=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,J.__webglTexture),Ke(te,x),x.mipmaps.length>0)for(let re=0;re<x.mipmaps.length;re++)he(F.__webglFramebuffer[re],D,x,i.COLOR_ATTACHMENT0,te,re);else he(F.__webglFramebuffer,D,x,i.COLOR_ATTACHMENT0,te,0);T(x)?S(te):x.mipmaps.length>0&&i.texParameteri(te,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&j(D)}function W(D){let x=D.textures;for(let F=0,J=x.length;F<J;F++){let K=x[F];if(T(K)&&K.mipmapsAutoUpdate===!0){let ue=v(D),pe=n.get(K).__webglTexture;t.bindTexture(ue,pe),S(ue),t.unbindTexture()}}}let qe=[];function _e(D){if(D.samples>0){if(ve(D)===!1){let x=D.textures,F=D.width,J=D.height,K=i.COLOR_BUFFER_BIT,ue=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(D),te=x.length>1;if(te)for(let xe=0;xe<x.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let xe=0;xe<x.length;xe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[xe]);let G=n.get(x[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,G,0)}i.blitFramebuffer(0,0,F,J,0,0,F,J,K,i.NEAREST),l===!0&&(qe.length=0,qe.push(i.COLOR_ATTACHMENT0+xe),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&qe.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let xe=0;xe<x.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,pe.__webglColorRenderbuffer[xe]);let G=n.get(x[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,G,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let x=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function $e(D){return Math.min(s.maxSamples,D.samples)}function ve(D){let x=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function xt(D){let x=o.render.frame;u.get(D)!==x&&(u.set(D,x),D.update())}function Oe(D,x){let F=D.colorSpace,J=D.format,K=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||F!==yn&&F!==zi&&(ut.getTransfer(F)===Mt?(J!==kn||K!==An)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",F)),x}function He(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=de,this.resetTextureUnits=P,this.getTextureUnits=V,this.setTextureUnits=Q,this.setTexture2D=z,this.setTexture2DArray=Z,this.setTexture3D=ge,this.setTextureCube=le,this.rebindTextures=Ee,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=he,this.useMultisampledRTT=ve,this.dispose=$}function cE(i,e){function t(n,s=zi){let r,o=ut.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===Zc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fh)return i.BYTE;if(n===Bh)return i.SHORT;if(n===Br)return i.UNSIGNED_SHORT;if(n===Kc)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===Jn)return i.HALF_FLOAT;if(n===Vh)return i.ALPHA;if(n===Gh)return i.RGB;if(n===kn)return i.RGBA;if(n===Ci)return i.DEPTH_COMPONENT;if(n===Bi)return i.DEPTH_STENCIL;if(n===Jc)return i.RED;if(n===$c)return i.RED_INTEGER;if(n===rs)return i.RG;if(n===Qc)return i.RG_INTEGER;if(n===el)return i.RGBA_INTEGER;if(n===Zo||n===jo||n===Jo||n===$o)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tl||n===nl||n===il||n===sl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rl||n===ol||n===al||n===cl||n===ll||n===Qo||n===ul)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rl||n===ol)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===al)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===cl)return r.COMPRESSED_R11_EAC;if(n===ll)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Qo)return r.COMPRESSED_RG11_EAC;if(n===ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===hl||n===dl||n===fl||n===pl||n===ml||n===gl||n===_l||n===yl||n===xl||n===vl||n===Sl||n===bl||n===Ml||n===El)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ml)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_l)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ml)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===El)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tl||n===Al||n===wl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Tl)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Il||n===Rl||n===ea||n===Cl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Il)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var lE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uE=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,hd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Uo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ri({vertexShader:lE,fragmentShader:uE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new Zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dd=class extends Kn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,_=null,g=typeof XRWebGLBinding<"u",m=new hd,p={},b=t.getContextAttributes(),T=null,S=null,v=[],E=[],y=new We,M=null,A=null,C=new Xt;C.viewport=new At;let N=new Xt;N.viewport=new At;let U=[C,N],X=new Hc,B=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(w){let z=v[w];return z===void 0&&(z=new br,v[w]=z),z.getTargetRaySpace()},this.getControllerGrip=function(w){let z=v[w];return z===void 0&&(z=new br,v[w]=z),z.getGripSpace()},this.getHand=function(w){let z=v[w];return z===void 0&&(z=new br,v[w]=z),z.getHandSpace()};function ee(w){let z=E.indexOf(w.inputSource);if(z===-1)return;let Z=v[z];Z!==void 0&&(Z.update(w.inputSource,w.frame,c||o),Z.dispatchEvent({type:w.type,data:w.inputSource}))}function R(){s.removeEventListener("select",ee),s.removeEventListener("selectstart",ee),s.removeEventListener("selectend",ee),s.removeEventListener("squeeze",ee),s.removeEventListener("squeezestart",ee),s.removeEventListener("squeezeend",ee),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",k);for(let w=0;w<v.length;w++){let z=E[w];z!==null&&(E[w]=null,v[w].disconnect(z))}B=null,$=null,m.reset();for(let w in p)delete p[w];if(e.setRenderTarget(T),f=null,d=null,h=null,s=null,S=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(y.width,y.height,!1),A!==null){let w=A.camera;w.fov=A.fov,w.zoom=A.zoom,w.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(w){r=w,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(w){a=w,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(w){c=w},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(w){if(s=w,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",ee),s.addEventListener("selectstart",ee),s.addEventListener("selectend",ee),s.addEventListener("squeeze",ee),s.addEventListener("squeezestart",ee),s.addEventListener("squeezeend",ee),s.addEventListener("end",R),s.addEventListener("inputsourceschange",k),b.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(y),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,ge=null,le=null;b.depth&&(le=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=b.stencil?Bi:Ci,ge=b.stencil?ks:jn);let ye={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ye),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Cn(d.textureWidth,d.textureHeight,{format:kn,type:An,depthTexture:new Li(d.textureWidth,d.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Z={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Z),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Cn(f.framebufferWidth,f.framebufferHeight,{format:kn,type:An,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),de.setContext(s),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(w){for(let z=0;z<w.removed.length;z++){let Z=w.removed[z],ge=E.indexOf(Z);ge>=0&&(E[ge]=null,v[ge].disconnect(Z))}for(let z=0;z<w.added.length;z++){let Z=w.added[z],ge=E.indexOf(Z);if(ge===-1){for(let ye=0;ye<v.length;ye++)if(ye>=E.length){E.push(Z),ge=ye;break}else if(E[ye]===null){E[ye]=Z,ge=ye;break}if(ge===-1)break}let le=v[ge];le&&le.connect(Z)}}function H(w,z){z===null?w.matrixWorld.copy(w.matrix):w.matrixWorld.multiplyMatrices(z.matrixWorld,w.matrix),w.matrixWorldInverse.copy(w.matrixWorld).invert()}this.updateCamera=function(w){if(s===null)return;let z=w.near,Z=w.far;m.texture!==null&&(m.depthNear>0&&(z=m.depthNear),m.depthFar>0&&(Z=m.depthFar)),X.near=N.near=C.near=z,X.far=N.far=C.far=Z,(B!==X.near||$!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),B=X.near,$=X.far),X.layers.mask=w.layers.mask|6,C.layers.mask=X.layers.mask&-5,N.layers.mask=X.layers.mask&-3;let ge=w.parent,le=X.cameras;H(X,ge);for(let ye=0;ye<le.length;ye++)H(le[ye],ge);X.projectionMatrix.copy(C.projectionMatrix),X.projectionMatrixInverse.copy(C.projectionMatrixInverse),A===null&&w.isPerspectiveCamera&&(A={camera:w,fov:w.fov,zoom:w.zoom}),P(w,X,ge)};function P(w,z,Z){Z===null?w.matrix.copy(z.matrixWorld):(w.matrix.copy(Z.matrixWorld),w.matrix.invert(),w.matrix.multiply(z.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(z.projectionMatrix),w.projectionMatrixInverse.copy(z.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=As*2*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(w){l=w,d!==null&&(d.fixedFoveation=w),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=w)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(X)},this.getCameraTexture=function(w){return p[w]};let V=null;function Q(w,z){if(u=z.getViewerPose(c||o),_=z,u!==null){let Z=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let ge=!1;Z.length!==X.cameras.length&&(X.cameras.length=0,ge=!0);for(let we=0;we<Z.length;we++){let Ke=Z[we],tt=null;if(f!==null)tt=f.getViewport(Ke);else{let gt=h.getViewSubImage(d,Ke);tt=gt.viewport,we===0&&(e.setRenderTargetTextures(S,gt.colorTexture,gt.depthStencilTexture),e.setRenderTarget(S))}let Fe=U[we];Fe===void 0&&(Fe=new Xt,Fe.layers.enable(we),Fe.viewport=new At,U[we]=Fe),Fe.matrix.fromArray(Ke.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(Ke.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(tt.x,tt.y,tt.width,tt.height),we===0&&(X.matrix.copy(Fe.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),ge===!0&&X.cameras.push(Fe)}let le=s.enabledFeatures;if(le&&le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){h=n.getBinding();let we=h.getDepthInformation(Z[0]);we&&we.isValid&&we.texture&&m.init(we,s.renderState)}if(le&&le.includes("camera-access")&&g){e.state.unbindTexture(),h=n.getBinding();for(let we=0;we<Z.length;we++){let Ke=Z[we].camera;if(Ke){let tt=p[Ke];tt||(tt=new Uo,p[Ke]=tt);let Fe=h.getCameraImage(Ke);tt.sourceTexture=Fe}}}}for(let Z=0;Z<v.length;Z++){let ge=E[Z],le=v[Z];ge!==null&&le!==void 0&&le.update(ge,z,c||o)}V&&V(w,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),_=null}let de=new hg;de.setAnimationLoop(Q),this.setAnimationLoop=function(w){V=w},this.dispose=function(){}}},hE=new it,Sg=new Qe;Sg.set(-1,0,0,0,1,0,0,0,1);function dE(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Qh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,T,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===on&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===on&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),T=b.envMap,S=b.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(hE.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Sg),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=T*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function fE(i,e,t,n){let s={},r={};function o(b,T){let S=T.program;n.uniformBlockBinding(b,S,s[b.id])}function a(b,T){let S=s[b.id];S===void 0&&(_(b),S=l(b),s[b.id]=S,b.addEventListener("dispose",m));let v=T.program;n.updateUBOMapping(b,v);let E=e.render.frame;r[b.id]!==E&&(c(b),r[b.id]=E)}function l(b){let T=i.createBuffer(),S=b.__size,v=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,S,v),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(b){let T=s[b.id],S=b.uniforms,v=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let E=0,y=S.length;E<y;E++){let M=S[E];if(Array.isArray(M))for(let A=0,C=M.length;A<C;A++)u(M[A],E,A,v);else u(M,E,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(b,T,S,v){if(d(b,T,S,v)===!0){let E=b.__offset,y=b.value;if(Array.isArray(y)){let M=0;for(let A=0;A<y.length;A++){let C=y[A],N=g(C,!0);h(C,b.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(y,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,b.__data)}}function h(b,T,S){typeof b=="number"||typeof b=="boolean"?T[S]=b:b.isMatrix3?(T[S]=b.elements[0],T[S+1]=b.elements[1],T[S+2]=b.elements[2],T[S+3]=0,T[S+4]=b.elements[3],T[S+5]=b.elements[4],T[S+6]=b.elements[5],T[S+7]=0,T[S+8]=b.elements[6],T[S+9]=b.elements[7],T[S+10]=b.elements[8],T[S+11]=0):ArrayBuffer.isView(b)?T.set(b.subarray(0,T.length-S),S):b.toArray(T,S)}function d(b,T,S,v){let E=b.value,y=T+"_"+S;if(Array.isArray(E)){v[y]===void 0&&(v[y]=[]);let M=v[y],A=!1;for(let C=0;C<E.length;C++)f(E[C],M,C)===!0&&(A=!0);return A}return f(E,v,y)}function f(b,T,S){if(T[S]===void 0)return typeof b=="number"||typeof b=="boolean"?T[S]=b:ArrayBuffer.isView(b)?T[S]=b.slice():T[S]=b.clone(),!0;{let v=T[S];if(typeof b=="number"||typeof b=="boolean"){if(v!==b)return T[S]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(v.equals(b)===!1)return v.copy(b),!0}}return!1}function _(b){let T=b.uniforms,S=0,v=16;for(let y=0,M=T.length;y<M;y++){let A=Array.isArray(T[y])?T[y]:[T[y]];for(let C=0,N=A.length;C<N;C++){let U=A[C],X=Array.isArray(U.value)?U.value:[U.value],B=Array.isArray(T[y])||Array.isArray(U.value),$=S;for(let R=0,k=X.length;R<k;R++){let H=X[R],P=g(H,B),V=S%v,Q=V%P.boundary,de=V+Q;S+=Q,de!==0&&v-de<P.storage&&(S+=v-de),R===0&&($=S),S+=P.storage}let ee=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new ee((S-$)/Float32Array.BYTES_PER_ELEMENT),U.__offset=$}}let E=S%v;return E>0&&(S+=v-E),b.__size=S,b.__cache={},this}function g(b,T){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=16,S.storage=48):b.isMatrix4?(S.boundary=16,S.storage=64):b.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",b),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(b){let T=b.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:p}}var pE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;function mE(){return hi===null&&(hi=new Ar(pE,16,16,rs,Jn),hi.name="DFG_LUT",hi.minFilter=Yt,hi.magFilter=Yt,hi.wrapS=Un,hi.wrapT=Un,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var Dl=class{constructor(e={}){let{canvas:t=Um(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=An}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let g=f,m=new Set([el,Qc,$c]),p=new Set([An,jn,Br,ks,Zc,jc]),b=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},v=null,E=null,y=[],M=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,U=null,X=null,B=null,$=null;this._outputColorSpace=Pt;let ee=0,R=0,k=null,H=-1,P=null,V=new At,Q=new At,de=null,w=new Ye(0),z=0,Z=t.width,ge=t.height,le=1,ye=null,Je=null,we=new At(0,0,Z,ge),Ke=new At(0,0,Z,ge),tt=!1,Fe=new ts,gt=new Cc,O=!1,ne=!1,he=new it,Re=new Y,L=new At,j={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function Ae(){return k===null?le:1}let W=n;function qe(I,q){return t.getContext(I,q)}let _e,$e,ve,xt,Oe,He,D,x,F,J,K,ue,pe,te,re,xe,G,ce,oe,be,Se,Te,me;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),W===null){let q="webgl2";if(W=qe(q,I),W===null)throw qe(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ne()}catch(I){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),je("WebGLRenderer: "+I.message),I}function Ne(){_e=new Ab(W),_e.init(),Se=new cE(W,_e),$e=new mb(W,_e,e,Se),ve=new oE(W,_e),$e.reversedDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),X=W.createFramebuffer(),B=W.createFramebuffer(),$=W.createFramebuffer(),xt=new Rb(W),Oe=new YM,He=new aE(W,_e,ve,Oe,$e,Se,xt),D=new Tb(C),x=new Px(W),Te=new fb(W,x),F=new wb(W,x,xt,Te),J=new Pb(W,F,x,Te,xt),ce=new Cb(W,$e,He),re=new gb(Oe),K=new XM(C,D,_e,$e,Te,re),ue=new dE(C,Oe),pe=new KM,te=new eE(_e),G=new db(C,D,ve,J,_,l),xe=new rE(C,J,$e),me=new fE(W,xt,$e,ve),oe=new pb(W,_e,xt),be=new Ib(W,_e,xt),xt.programs=K.programs,C.capabilities=$e,C.extensions=_e,C.properties=Oe,C.renderLists=pe,C.shadowMap=xe,C.state=ve,C.info=xt}g!==An&&(A=new Nb(g,t.width,t.height,a,s,r));let Me=new dd(C,W);this.xr=Me,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let I=_e.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=_e.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(I){I!==void 0&&(le=I,this.setSize(Z,ge,!1))},this.getSize=function(I){return I.set(Z,ge)},this.setSize=function(I,q,ae=!0){if(Me.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Z=I,ge=q,t.width=Math.floor(I*le),t.height=Math.floor(q*le),ae===!0&&(t.style.width=I+"px",t.style.height=q+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,I,q)},this.getDrawingBufferSize=function(I){return I.set(Z*le,ge*le).floor()},this.setDrawingBufferSize=function(I,q,ae){Z=I,ge=q,le=ae,t.width=Math.floor(I*ae),t.height=Math.floor(q*ae),this.setViewport(0,0,I,q)},this.setEffects=function(I){if(g===An){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let q=0;q<I.length;q++)if(I[q].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(V)},this.getViewport=function(I){return I.copy(we)},this.setViewport=function(I,q,ae,ie){I.isVector4?we.set(I.x,I.y,I.z,I.w):we.set(I,q,ae,ie),ve.viewport(V.copy(we).multiplyScalar(Ae()).round())},this.getScissor=function(I){return I.copy(Ke)},this.setScissor=function(I,q,ae,ie){I.isVector4?Ke.set(I.x,I.y,I.z,I.w):Ke.set(I,q,ae,ie),ve.scissor(Q.copy(Ke).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(I){ve.setScissorTest(tt=I)},this.setOpaqueSort=function(I){ye=I},this.setTransparentSort=function(I){Je=I},this.getClearColor=function(I){return I.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(I=!0,q=!0,ae=!0){let ie=0;if(I){let se=!1;if(k!==null){let Ce=k.texture.format;se=m.has(Ce)}if(se){let Ce=k.texture.type,Be=p.has(Ce),Ie=G.getClearColor(),Ue=G.getClearAlpha(),Ve=Ie.r,nt=Ie.g,pt=Ie.b;Be?(b[0]=Ve,b[1]=nt,b[2]=pt,b[3]=Ue,W.clearBufferuiv(W.COLOR,0,b)):(T[0]=Ve,T[1]=nt,T[2]=pt,T[3]=Ue,W.clearBufferiv(W.COLOR,0,T))}else ie|=W.COLOR_BUFFER_BIT}q&&(ie|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(ie|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&W.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),U=I},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),G.dispose(),pe.dispose(),te.dispose(),He.dispose(),Oe.dispose(),D.dispose(),J.dispose(),F.dispose(),Te.dispose(),me.dispose(),K.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",sf),Me.removeEventListener("sessionend",rf),ls.stop()};function Xe(I){I.preventDefault(),To("WebGLRenderer: Context Lost."),N=!0}function st(){To("WebGLRenderer: Context Restored."),N=!1;let I=xt.autoReset,q=xe.enabled,ae=xe.autoUpdate,ie=xe.needsUpdate,se=xe.type;Ne(),xt.autoReset=I,xe.enabled=q,xe.autoUpdate=ae,xe.needsUpdate=ie,xe.type=se}function Pe(I){je("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Tt(I){let q=I.target;q.removeEventListener("dispose",Tt),Jt(q)}function Jt(I){Hi(I),Oe.remove(I)}function Hi(I){let q=Oe.get(I).programs;q!==void 0&&(q.forEach(function(ae){K.releaseProgram(ae)}),I.isShaderMaterial&&K.releaseShaderCache(I))}this.renderBufferDirect=function(I,q,ae,ie,se,Ce){q===null&&(q=j);let Be=se.isMesh&&se.matrixWorld.determinantAffine()<0,Ie=i0(I,q,ae,ie,se);ve.setMaterial(ie,Be);let Ue=ae.index,Ve=1;if(ie.wireframe===!0){if(Ue=F.getWireframeAttribute(ae),Ue===void 0)return;Ve=2}let nt=ae.drawRange,pt=ae.attributes.position,ze=nt.start*Ve,mt=(nt.start+nt.count)*Ve;Ce!==null&&(ze=Math.max(ze,Ce.start*Ve),mt=Math.min(mt,(Ce.start+Ce.count)*Ve)),Ue!==null?(ze=Math.max(ze,0),mt=Math.min(mt,Ue.count)):pt!=null&&(ze=Math.max(ze,0),mt=Math.min(mt,pt.count));let Vt=mt-ze;if(Vt<0||Vt===1/0)return;Te.setup(se,ie,Ie,ae,Ue);let Ct,It=oe;if(Ue!==null&&(Ct=x.get(Ue),It=be,It.setIndex(Ct)),se.isMesh)ie.wireframe===!0?(ve.setLineWidth(ie.wireframeLinewidth*Ae()),It.setMode(W.LINES)):It.setMode(W.TRIANGLES);else if(se.isLine){let cn=ie.linewidth;cn===void 0&&(cn=1),ve.setLineWidth(cn*Ae()),se.isLineSegments?It.setMode(W.LINES):se.isLineLoop?It.setMode(W.LINE_LOOP):It.setMode(W.LINE_STRIP)}else se.isPoints?It.setMode(W.POINTS):se.isSprite&&It.setMode(W.TRIANGLES);if(se.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))It.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let cn=se._multiDrawStarts,ke=se._multiDrawCounts,gn=se._multiDrawCount,vt=Ue?x.get(Ue).bytesPerElement:1,us=Oe.get(ie).currentProgram.getUniforms();for(let ln=0;ln<gn;ln++)us.setValue(W,"_gl_DrawID",ln),It.render(cn[ln]/vt,ke[ln])}else if(se.isInstancedMesh)It.renderInstances(ze,Vt,se.count);else if(ae.isInstancedBufferGeometry){let cn=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,ke=Math.min(ae.instanceCount,cn);It.renderInstances(ze,Vt,ke)}else It.render(ze,Vt)};function nf(I,q,ae,ie){U!==null&&I.isNodeMaterial&&U.setObject(ie,I),O===!0&&re.setState(I,ae,!1),I.transparent===!0&&I.side===Bn&&I.forceSinglePass===!1?(I.side=on,I.needsUpdate=!0,$r(I,q,ie),I.side=ci,I.needsUpdate=!0,$r(I,q,ie),I.side=Bn):$r(I,q,ie)}this.compile=function(I,q,ae=null){ae===null&&(ae=I),U!==null&&U.renderStart(I,q,ae),E=te.get(ae),E.init(q),M.push(E),ae.traverseVisible(function(se){se.isLight&&se.layers.test(q.layers)&&(E.pushLight(se),se.castShadow&&E.pushShadow(se))}),I!==ae&&I.traverseVisible(function(se){se.isLight&&se.layers.test(q.layers)&&(E.pushLight(se),se.castShadow&&E.pushShadow(se))}),E.setupLights(),U!==null&&U.updateLights(E.state.lightsArray),ne=this.localClippingEnabled,O=re.init(this.clippingPlanes,ne),O===!0&&re.setGlobalState(this.clippingPlanes,q),U!==null&&xe.render(E.state.shadowsArray,ae,q);let ie=new Set;return I.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let Ce=se.material;if(Ce)if(Array.isArray(Ce))for(let Be=0;Be<Ce.length;Be++){let Ie=Ce[Be];nf(Ie,ae,q,se),ie.add(Ie)}else nf(Ce,ae,q,se),ie.add(Ce)}),E=M.pop(),U!==null&&U.renderEnd(),ie},this.compileAsync=function(I,q,ae=null){let ie=this.compile(I,q,ae);return new Promise(se=>{function Ce(){if(ie.forEach(function(Be){let Ue=Oe.get(Be).currentProgram;(Ue===void 0||Ue.isReady())&&ie.delete(Be)}),ie.size===0){se(I);return}setTimeout(Ce,10)}_e.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let jl=null;function t0(I){jl&&jl(I)}function sf(){ls.stop()}function rf(){ls.start()}let ls=new hg;ls.setAnimationLoop(t0),typeof self<"u"&&ls.setContext(self),this.setAnimationLoop=function(I){jl=I,Me.setAnimationLoop(I),I===null?ls.stop():ls.start()},Me.addEventListener("sessionstart",sf),Me.addEventListener("sessionend",rf),this.render=function(I,q){if(q!==void 0&&q.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(I,q);let ae=Me.enabled===!0&&Me.isPresenting===!0,ie=A!==null&&(k===null||ae)&&A.begin(C,k);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(q),q=Me.getCamera()),I.isScene===!0&&I.onBeforeRender(C,I,q,k),E=te.get(I,M.length),E.init(q),E.state.textureUnits=He.getTextureUnits(),M.push(E),he.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?gt.setFromArrayCamera(q):Fe.setFromProjectionMatrix(he,Fn,q.reversedDepth),ne=this.localClippingEnabled,O=re.init(this.clippingPlanes,ne),v=pe.get(I,y.length),v.init(),y.push(v),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let Be=C.xr.getDepthSensingMesh();Be!==null&&Jl(Be,q,-1/0,C.sortObjects)}Jl(I,q,0,C.sortObjects),v.finish(),U!==null&&U.updateLights(E.state.lightsArray),C.sortObjects===!0&&v.sort(ye,Je),Ee=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,Ee&&G.addToRenderList(v,I),this.info.autoReset===!0&&this.info.reset(),O===!0&&re.beginShadows();let se=E.state.shadowsArray;if(xe.render(se,I,q),O===!0&&re.endShadows(),(ie&&A.hasRenderPass())===!1){let Be=v.opaque,Ie=v.transmissive;if(E.setupLights(),q.isArrayCamera){let Ue=q.cameras;if(Ie.length>0)for(let Ve=0,nt=Ue.length;Ve<nt;Ve++){let pt=Ue[Ve];af(Be,Ie,I,pt)}Ee&&G.render(I);for(let Ve=0,nt=Ue.length;Ve<nt;Ve++){let pt=Ue[Ve];of(v,I,pt,pt.viewport)}}else Ie.length>0&&af(Be,Ie,I,q),Ee&&G.render(I),of(v,I,q)}k!==null&&R===0&&(He.updateMultisampleRenderTarget(k),He.updateRenderTargetMipmap(k)),ie&&A.end(C),I.isScene===!0&&I.onAfterRender(C,I,q),Te.resetDefaultState(),H=-1,P=null,M.pop(),M.length>0?(E=M[M.length-1],He.setTextureUnits(E.state.textureUnits),O===!0&&re.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,y.pop(),y.length>0?v=y[y.length-1]:v=null,U!==null&&U.renderEnd()};function Jl(I,q,ae,ie){if(I.visible===!1)return;if(I.layers.test(q.layers)){if(I.isGroup)ae=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(q);else if(I.isLight)E.pushLight(I),I.castShadow&&E.pushShadow(I);else if(I.isSprite){let Be=q.isArrayCamera?gt:Fe;if(!I.frustumCulled||I.intersectsFrustum(Be)){ie&&L.setFromMatrixPosition(I.matrixWorld).applyMatrix4(he);let Ie=J.update(I),Ue=I.material;Ue.visible&&v.push(I,Ie,Ue,ae,L.z,null,q)}}else if(I.isMesh||I.isLine||I.isPoints){let Be=q.isArrayCamera?gt:Fe;if(!I.frustumCulled||I.intersectsFrustum(Be)){let Ie=J.update(I),Ue=I.material;if(ie&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),L.copy(I.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),L.copy(Ie.boundingSphere.center)),L.applyMatrix4(I.matrixWorld).applyMatrix4(he)),Array.isArray(Ue)){let Ve=Ie.groups;for(let nt=0,pt=Ve.length;nt<pt;nt++){let ze=Ve[nt],mt=Ue[ze.materialIndex];mt&&mt.visible&&v.push(I,Ie,mt,ae,L.z,ze,q)}}else Ue.visible&&v.push(I,Ie,Ue,ae,L.z,null,q)}}}let Ce=I.children;for(let Be=0,Ie=Ce.length;Be<Ie;Be++)Jl(Ce[Be],q,ae,ie)}function of(I,q,ae,ie){let{opaque:se,transmissive:Ce,transparent:Be}=I;E.setupLightsView(ae),O===!0&&re.setGlobalState(C.clippingPlanes,ae),ie&&ve.viewport(V.copy(ie)),se.length>0&&pa(se,q,ae),Ce.length>0&&pa(Ce,q,ae),Be.length>0&&pa(Be,q,ae),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function af(I,q,ae,ie){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[ie.id]===void 0){let ze=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[ie.id]=new Cn(1,1,{generateMipmaps:!0,type:ze?Jn:An,minFilter:zn,samples:Math.max(4,$e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let Ce=E.state.transmissionRenderTarget[ie.id],Be=ie.viewport||V;Ce.setSize(Be.z*C.transmissionResolutionScale,Be.w*C.transmissionResolutionScale);let Ie=C.getRenderTarget(),Ue=C.getActiveCubeFace(),Ve=C.getActiveMipmapLevel();C.setRenderTarget(Ce),C.getClearColor(w),z=C.getClearAlpha(),z<1&&C.setClearColor(16777215,.5),C.clear(),Ee&&G.render(ae);let nt=C.toneMapping;C.toneMapping=li;let pt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),E.setupLightsView(ie),O===!0&&re.setGlobalState(C.clippingPlanes,ie),pa(I,ae,ie),He.updateMultisampleRenderTarget(Ce),He.updateRenderTargetMipmap(Ce),_e.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let mt=0,Vt=q.length;mt<Vt;mt++){let Ct=q[mt],{object:It,geometry:cn,material:ke,group:gn}=Ct;if(ke.side===Bn&&It.layers.test(ie.layers)){let vt=ke.side;ke.side=on,ke.needsUpdate=!0,cf(It,ae,ie,cn,ke,gn),ke.side=vt,ke.needsUpdate=!0,ze=!0}}ze===!0&&(He.updateMultisampleRenderTarget(Ce),He.updateRenderTargetMipmap(Ce))}C.setRenderTarget(Ie,Ue,Ve),C.setClearColor(w,z),pt!==void 0&&(ie.viewport=pt),C.toneMapping=nt}function pa(I,q,ae){let ie=q.isScene===!0?q.overrideMaterial:null;for(let se=0,Ce=I.length;se<Ce;se++){let Be=I[se],{object:Ie,geometry:Ue,group:Ve}=Be,nt=Be.material;nt.allowOverride===!0&&ie!==null&&(nt=ie),Ie.layers.test(ae.layers)&&cf(Ie,q,ae,Ue,nt,Ve)}}function cf(I,q,ae,ie,se,Ce){U!==null&&se.isNodeMaterial&&U.setObject(I,se),I.onBeforeRender(C,q,ae,ie,se,Ce),I.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),se.onBeforeRender(C,q,ae,ie,I,Ce),se.transparent===!0&&se.side===Bn&&se.forceSinglePass===!1?(se.side=on,se.needsUpdate=!0,C.renderBufferDirect(ae,q,ie,se,I,Ce),se.side=ci,se.needsUpdate=!0,C.renderBufferDirect(ae,q,ie,se,I,Ce),se.side=Bn):C.renderBufferDirect(ae,q,ie,se,I,Ce),I.onAfterRender(C,q,ae,ie,se,Ce)}function lf(I){let q=0;for(let ae of I)ae.texture!==null&&q++;return q}function $r(I,q,ae){q.isScene!==!0&&(q=j);let ie=Oe.get(I),se=E.state.lights,Ce=E.state.shadowsArray,Be=se.state.version,Ie=K.getParameters(I,se.state,Ce,q,ae,E.state.lightProbeGridArray),Ue=K.getProgramCacheKey(Ie),Ve=ie.programs;ie.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?q.environment:null,ie.fog=q.fog;let nt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;ie.envMap=D.get(I.envMap||ie.environment,nt),ie.envMapRotation=ie.environment!==null&&I.envMap===null?q.environmentRotation:I.envMapRotation,Ve===void 0&&(I.addEventListener("dispose",Tt),Ve=new Map,ie.programs=Ve,ie.programVariants=new Map);let pt=Ve.get(Ue);if(pt!==void 0){if(ie.currentProgram===pt&&ie.lightsStateVersion===Be)return hf(I,Ie),pt}else Ie.uniforms=K.getUniforms(I),U!==null&&I.isNodeMaterial&&U.build(I,ae,Ie),I.onBeforeCompile(Ie,C),pt=K.acquireProgram(Ie,Ue),Ve.set(Ue,pt),ie.uniforms=Ie.uniforms;let ze=ie.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(ze.clippingPlanes=re.uniform),hf(I,Ie),ie.needsLights=r0(I),ie.lightsStateVersion=Be,ie.needsLights&&(ze.ambientLightColor.value=se.state.ambient,ze.lightProbe.value=se.state.probe,ze.sunLights.value=se.state.sun,ze.sunLightShadows.value=se.state.sunShadow,ze.directionalLights.value=se.state.directional,ze.directionalLightShadows.value=se.state.directionalShadow,ze.spotLights.value=se.state.spot,ze.spotLightShadows.value=se.state.spotShadow,ze.rectAreaLights.value=se.state.rectArea,ze.ltc_1.value=se.state.rectAreaLTC1,ze.ltc_2.value=se.state.rectAreaLTC2,ze.pointLights.value=se.state.point,ze.pointLightShadows.value=se.state.pointShadow,ze.hemisphereLights.value=se.state.hemi,ze.sunShadowMatrix.value=se.state.sunShadowMatrix,ze.sunShadowCascade.value=se.state.sunShadowCascade,ze.directionalShadowMatrix.value=se.state.directionalShadowMatrix,ze.spotLightMatrix.value=se.state.spotLightMatrix,ze.spotLightMap.value=se.state.spotLightMap,ze.pointShadowMatrix.value=se.state.pointShadowMatrix),ie.numLightProbeGrids=lf(E.state.lightProbeGridArray),ie.currentProgram=pt,ie.uniformsList=null,pt}function n0(I,q,ae,ie,se){let Ce=Oe.get(I),Be=Ce.currentProgram.id+","+ie+","+se,Ie=Ce.programVariants.get(Be);return Ie===void 0?(Ie=$r(I,q,ae),Ce.programVariants.set(Be,Ie)):(Ce.currentProgram=Ie,Ce.uniformsList=null,Ce.outputColorSpace=ie,Ce.toneMapping=se),Ie}function uf(I){if(I.uniformsList===null){let q=I.currentProgram.getUniforms();I.uniformsList=Vr.seqWithValue(q.seq,I.uniforms)}return I.uniformsList}function hf(I,q){let ae=Oe.get(I);ae.outputColorSpace=q.outputColorSpace,ae.batching=q.batching,ae.batchingColor=q.batchingColor,ae.instancing=q.instancing,ae.instancingColor=q.instancingColor,ae.instancingMorph=q.instancingMorph,ae.skinning=q.skinning,ae.morphTargets=q.morphTargets,ae.morphNormals=q.morphNormals,ae.morphColors=q.morphColors,ae.morphTargetsCount=q.morphTargetsCount,ae.numClippingPlanes=q.numClippingPlanes,ae.numIntersection=q.numClipIntersection,ae.vertexAlphas=q.vertexAlphas,ae.vertexTangents=q.vertexTangents,ae.toneMapping=q.toneMapping}function i0(I,q,ae,ie,se){q.isScene!==!0&&(q=j),He.resetTextureUnits();let Ce=q.fog,Be=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?q.environment:null,Ie=k===null?C.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ut.workingColorSpace,Ue=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,Ve=D.get(ie.envMap||Be,Ue),nt=ie.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,pt=!!ae.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),ze=!!ae.morphAttributes.position,mt=!!ae.morphAttributes.normal,Vt=!!ae.morphAttributes.color,Ct=li;ie.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Ct=C.toneMapping);let It=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,cn=It!==void 0?It.length:0,ke=Oe.get(ie),gn=E.state.lights;if(O===!0&&(ne===!0||I!==P)){let Dt=I===P&&ie.id===H;re.setState(ie,I,Dt)}let vt=!1,us=!1;ie.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==gn.state.version||se.isBatchedMesh&&ke.batching===!1||!se.isBatchedMesh&&ke.batching===!0||se.isBatchedMesh&&ke.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&ke.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&ke.instancing===!1||!se.isInstancedMesh&&ke.instancing===!0||se.isSkinnedMesh&&ke.skinning===!1||!se.isSkinnedMesh&&ke.skinning===!0||se.isInstancedMesh&&ke.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&ke.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&ke.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&ke.instancingMorph===!1&&se.morphTexture!==null||ke.envMap!==Ve||ie.fog===!0&&ke.fog!==Ce||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==re.numPlanes||ke.numIntersection!==re.numIntersection)||ke.vertexAlphas!==nt||ke.vertexTangents!==pt||ke.morphTargets!==ze||ke.morphNormals!==mt||ke.morphColors!==Vt||ke.morphTargetsCount!==cn||ke.numLightProbeGrids!==lf(E.state.lightProbeGridArray)?vt=!0:(ke.outputColorSpace!==Ie||ke.toneMapping!==Ct)&&(us=!0):(vt=!0,ke.__version=ie.version);let ln=ke.currentProgram;(vt===!0||us===!0)&&(ln=us===!0?n0(ie,q,se,Ie,Ct):$r(ie,q,se),U&&ie.isNodeMaterial&&U.onUpdateProgram(ie,ln,ke));let ma=!1,Wi=!1,hs=!1,_t=ln.getUniforms(),en=ke.uniforms;if(ve.useProgram(ln.program)&&(ma=!0,Wi=!0,hs=!0),ie.id!==H&&(H=ie.id,Wi=!0),ma||P!==I){ve.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),_t.setValue(W,"projectionMatrix",I.projectionMatrix),_t.setValue(W,"viewMatrix",I.matrixWorldInverse);let $t=_t.map.cameraPosition;$t!==void 0&&$t.setValue(W,Re.setFromMatrixPosition(I.matrixWorld)),$e.logarithmicDepthBuffer&&_t.setValue(W,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&_t.setValue(W,"isOrthographic",I.isOrthographicCamera===!0),P!==I&&(P=I,Wi=!0,hs=!0)}if(ke.needsLights&&(gn.state.sunShadowMap.length>0&&_t.setValue(W,"sunShadowMap",gn.state.sunShadowMap,He),gn.state.directionalShadowMap.length>0&&_t.setValue(W,"directionalShadowMap",gn.state.directionalShadowMap,He),gn.state.spotShadowMap.length>0&&_t.setValue(W,"spotShadowMap",gn.state.spotShadowMap,He),gn.state.pointShadowMap.length>0&&_t.setValue(W,"pointShadowMap",gn.state.pointShadowMap,He)),se.isSkinnedMesh){_t.setOptional(W,se,"bindMatrix"),_t.setOptional(W,se,"bindMatrixInverse");let Dt=se.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),_t.setValue(W,"boneTexture",Dt.boneTexture,He))}se.isBatchedMesh&&(_t.setOptional(W,se,"batchingTexture"),_t.setValue(W,"batchingTexture",se._matricesTexture,He),_t.setOptional(W,se,"batchingIdTexture"),_t.setValue(W,"batchingIdTexture",se._indirectTexture,He),_t.setOptional(W,se,"batchingColorTexture"),se._colorsTexture!==null&&_t.setValue(W,"batchingColorTexture",se._colorsTexture,He));let Hn=ae.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&ce.update(se,ae,ln),(Wi||ke.receiveShadow!==se.receiveShadow)&&(ke.receiveShadow=se.receiveShadow,_t.setValue(W,"receiveShadow",se.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&q.environment!==null&&(en.envMapIntensity.value=q.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=mE()),Wi){if(_t.setValue(W,"toneMappingExposure",C.toneMappingExposure),ke.needsLights&&s0(en,hs),Ce&&ie.fog===!0&&ue.refreshFogUniforms(en,Ce),ue.refreshMaterialUniforms(en,ie,le,ge,E.state.transmissionRenderTarget[I.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Dt=S,$t=0;for(let pi of E.state.lightProbeGridArray)pi.texture!==null&&(Dt.textures[$t]=pi.texture,Dt.min[$t]=pi.boundingBox.min,Dt.max[$t]=pi.boundingBox.max,Dt.resolution[$t]=pi.resolution,$t++);for(let pi in Dt)Dt[pi].length=$t;en.probesSH.value=Dt.textures,en.probesMin.value=Dt.min,en.probesMax.value=Dt.max,en.probesResolution.value=Dt.resolution}Vr.upload(W,uf(ke),en,He)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Vr.upload(W,uf(ke),en,He),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&_t.setValue(W,"center",se.center),_t.setValue(W,"modelViewMatrix",se.modelViewMatrix),_t.setValue(W,"normalMatrix",se.normalMatrix),_t.setValue(W,"modelMatrix",se.matrixWorld),ie.uniformsGroups!==void 0){let Dt=ie.uniformsGroups;for(let $t=0,pi=Dt.length;$t<pi;$t++){let ff=Dt[$t];me.update(ff,ln),me.bind(ff,ln)}}return ln}function s0(I,q){I.ambientLightColor.needsUpdate=q,I.lightProbe.needsUpdate=q,I.sunLights.needsUpdate=q,I.sunLightShadows.needsUpdate=q,I.directionalLights.needsUpdate=q,I.directionalLightShadows.needsUpdate=q,I.pointLights.needsUpdate=q,I.pointLightShadows.needsUpdate=q,I.spotLights.needsUpdate=q,I.spotLightShadows.needsUpdate=q,I.rectAreaLights.needsUpdate=q,I.hemisphereLights.needsUpdate=q}function r0(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(I,q,ae){let ie=Oe.get(I);ie.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),Oe.get(I.texture).__webglTexture=q,Oe.get(I.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ae,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,q){let ae=Oe.get(I);ae.__webglFramebuffer=q,ae.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(I,q=0,ae=0){k=I,ee=q,R=ae;let ie=null,se=!1,Ce=!1;if(I){let Ie=Oe.get(I);if(Ie.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(W.FRAMEBUFFER,Ie.__webglFramebuffer),V.copy(I.viewport),Q.copy(I.scissor),de=I.scissorTest,ve.viewport(V),ve.scissor(Q),ve.setScissorTest(de),H=-1;return}else if(Ie.__webglFramebuffer===void 0)He.setupRenderTarget(I);else if(Ie.__hasExternalTextures)He.rebindTextures(I,Oe.get(I.texture).__webglTexture,Oe.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let nt=I.depthTexture;if(Ie.__boundDepthTexture!==nt){if(nt!==null&&Oe.has(nt)&&(I.width!==nt.image.width||I.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(I)}}let Ue=I.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Ce=!0);let Ve=Oe.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Ve[q])?ie=Ve[q][ae]:ie=Ve[q],se=!0):I.samples>0&&He.useMultisampledRTT(I)===!1?ie=Oe.get(I).__webglMultisampledFramebuffer:Array.isArray(Ve)?ie=Ve[ae]:ie=Ve,V.copy(I.viewport),Q.copy(I.scissor),de=I.scissorTest}else V.copy(we).multiplyScalar(le).floor(),Q.copy(Ke).multiplyScalar(le).floor(),de=tt;if(ae!==0&&(ie=X),ve.bindFramebuffer(W.FRAMEBUFFER,ie)&&ve.drawBuffers(I,ie),ve.viewport(V),ve.scissor(Q),ve.setScissorTest(de),se){let Ie=Oe.get(I.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ie.__webglTexture,ae)}else if(Ce){let Ie=q;for(let Ue=0;Ue<I.textures.length;Ue++){let Ve=Oe.get(I.textures[Ue]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Ue,Ve.__webglTexture,ae,Ie)}}else if(I!==null&&ae!==0){let Ie=Oe.get(I.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ie.__webglTexture,ae)}H=-1};function df(I){let q=Oe.get(I);return(q.__readFormat!==I.format||q.__readType!==I.type)&&(q.__readFormat=I.format,q.__readType=I.type,q.__formatReadable=$e.textureFormatReadable(I.format),q.__typeReadable=$e.textureTypeReadable(I.type)),q}this.readRenderTargetPixels=function(I,q,ae,ie,se,Ce,Be,Ie=0){if(!(I&&I.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Oe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Be!==void 0&&(Ue=Ue[Be],Array.isArray(Ue)&&(Ue=Ue[0])),Ue){ve.bindFramebuffer(W.FRAMEBUFFER,Ue);try{let Ve=I.textures[Ie],nt=Ve.format,pt=Ve.type;I.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ie);let ze=df(Ve);if(ze.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=I.width-ie&&ae>=0&&ae<=I.height-se&&W.readPixels(q,ae,ie,se,Se.convert(nt),Se.convert(pt),Ce)}finally{let Ve=k!==null?Oe.get(k).__webglFramebuffer:null;ve.bindFramebuffer(W.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(I,q,ae,ie,se,Ce,Be,Ie=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Oe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Be!==void 0&&(Ue=Ue[Be],Array.isArray(Ue)&&(Ue=Ue[0])),Ue)if(q>=0&&q<=I.width-ie&&ae>=0&&ae<=I.height-se){ve.bindFramebuffer(W.FRAMEBUFFER,Ue);let Ve=I.textures[Ie],nt=Ve.format,pt=Ve.type;I.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ie);let ze=df(Ve);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,mt),W.bufferData(W.PIXEL_PACK_BUFFER,Ce.byteLength,W.STREAM_READ),W.readPixels(q,ae,ie,se,Se.convert(nt),Se.convert(pt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let Vt=k!==null?Oe.get(k).__webglFramebuffer:null;ve.bindFramebuffer(W.FRAMEBUFFER,Vt);let Ct=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Bm(W,Ct,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,mt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ce),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(mt),W.deleteSync(Ct),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,q=null,ae=0){let ie=Math.pow(2,-ae),se=Math.floor(I.image.width*ie),Ce=Math.floor(I.image.height*ie),Be=q!==null?q.x:0,Ie=q!==null?q.y:0;He.setTexture2D(I,0),W.copyTexSubImage2D(W.TEXTURE_2D,ae,0,0,Be,Ie,se,Ce),ve.unbindTexture()},this.copyTextureToTexture=function(I,q,ae=null,ie=null,se=0,Ce=0){let Be,Ie,Ue,Ve,nt,pt,ze,mt,Vt,Ct=I.isCompressedTexture?I.mipmaps[Ce]:I.image;if(ae!==null)Be=ae.max.x-ae.min.x,Ie=ae.max.y-ae.min.y,Ue=ae.isBox3?ae.max.z-ae.min.z:1,Ve=ae.min.x,nt=ae.min.y,pt=ae.isBox3?ae.min.z:0;else{let _t=Math.pow(2,-se);Be=Math.floor(Ct.width*_t),Ie=Math.floor(Ct.height*_t),I.isDataArrayTexture?Ue=Ct.depth:I.isData3DTexture?Ue=Math.floor(Ct.depth*_t):Ue=1,Ve=0,nt=0,pt=0}ie!==null?(ze=ie.x,mt=ie.y,Vt=ie.z):(ze=0,mt=0,Vt=0);let It=Se.convert(q.format),cn=Se.convert(q.type),ke;q.isData3DTexture?(He.setTexture3D(q,0),ke=W.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(He.setTexture2DArray(q,0),ke=W.TEXTURE_2D_ARRAY):(He.setTexture2D(q,0),ke=W.TEXTURE_2D),ve.activeTexture(W.TEXTURE0),ve.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,q.flipY),ve.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),ve.pixelStorei(W.UNPACK_ALIGNMENT,q.unpackAlignment);let gn=ve.getParameter(W.UNPACK_ROW_LENGTH),vt=ve.getParameter(W.UNPACK_IMAGE_HEIGHT),us=ve.getParameter(W.UNPACK_SKIP_PIXELS),ln=ve.getParameter(W.UNPACK_SKIP_ROWS),ma=ve.getParameter(W.UNPACK_SKIP_IMAGES);ve.pixelStorei(W.UNPACK_ROW_LENGTH,Ct.width),ve.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ct.height),ve.pixelStorei(W.UNPACK_SKIP_PIXELS,Ve),ve.pixelStorei(W.UNPACK_SKIP_ROWS,nt),ve.pixelStorei(W.UNPACK_SKIP_IMAGES,pt);let Wi=I.isDataArrayTexture||I.isData3DTexture,hs=q.isDataArrayTexture||q.isData3DTexture;if(I.isDepthTexture){let _t=Oe.get(I),en=Oe.get(q),Hn=Oe.get(_t.__renderTarget),Dt=Oe.get(en.__renderTarget);ve.bindFramebuffer(W.READ_FRAMEBUFFER,Hn.__webglFramebuffer),ve.bindFramebuffer(W.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let $t=0;$t<Ue;$t++)Wi&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Oe.get(I).__webglTexture,se,pt+$t),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Oe.get(q).__webglTexture,Ce,Vt+$t)),W.blitFramebuffer(Ve,nt,Ve+Be,nt+Ie,ze,mt,ze+Be,mt+Ie,W.DEPTH_BUFFER_BIT,W.NEAREST);ve.bindFramebuffer(W.READ_FRAMEBUFFER,null),ve.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(se!==0||I.isRenderTargetTexture||Oe.has(I)){let _t=Oe.get(I),en=Oe.get(q);ve.bindFramebuffer(W.READ_FRAMEBUFFER,B),ve.bindFramebuffer(W.DRAW_FRAMEBUFFER,$);for(let Hn=0;Hn<Ue;Hn++)Wi?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,_t.__webglTexture,se,pt+Hn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,_t.__webglTexture,se),hs?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,en.__webglTexture,Ce,Vt+Hn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,en.__webglTexture,Ce),se!==0?W.blitFramebuffer(Ve,nt,Ve+Be,nt+Ie,ze,mt,ze+Be,mt+Ie,W.COLOR_BUFFER_BIT,W.NEAREST):hs?W.copyTexSubImage3D(ke,Ce,ze,mt,Vt+Hn,Ve,nt,Be,Ie):W.copyTexSubImage2D(ke,Ce,ze,mt,Ve,nt,Be,Ie);ve.bindFramebuffer(W.READ_FRAMEBUFFER,null),ve.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else hs?I.isDataTexture||I.isData3DTexture?W.texSubImage3D(ke,Ce,ze,mt,Vt,Be,Ie,Ue,It,cn,Ct.data):q.isCompressedArrayTexture?W.compressedTexSubImage3D(ke,Ce,ze,mt,Vt,Be,Ie,Ue,It,Ct.data):W.texSubImage3D(ke,Ce,ze,mt,Vt,Be,Ie,Ue,It,cn,Ct):I.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Ce,ze,mt,Be,Ie,It,cn,Ct.data):I.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Ce,ze,mt,Ct.width,Ct.height,It,Ct.data):W.texSubImage2D(W.TEXTURE_2D,Ce,ze,mt,Be,Ie,It,cn,Ct);ve.pixelStorei(W.UNPACK_ROW_LENGTH,gn),ve.pixelStorei(W.UNPACK_IMAGE_HEIGHT,vt),ve.pixelStorei(W.UNPACK_SKIP_PIXELS,us),ve.pixelStorei(W.UNPACK_SKIP_ROWS,ln),ve.pixelStorei(W.UNPACK_SKIP_IMAGES,ma),Ce===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&W.generateMipmap(ke),ve.unbindTexture()},this.initRenderTarget=function(I){Oe.get(I).__webglFramebuffer===void 0&&He.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?He.setTextureCube(I,0):I.isData3DTexture?He.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?He.setTexture2DArray(I,0):He.setTexture2D(I,0),ve.unbindTexture()},this.resetState=function(){ee=0,R=0,k=null,ve.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var gE="gachabox-f54-asset-bytes-v2",Fl="bytes",Bl="meta";function pd(i,e){return Error(i+(e?.name?":"+e.name:""))}function zl({databaseName:i=gE,idb:e,timeoutMs:t=5e3}={}){function n(){return new Promise((l,c)=>{let u,h=!1,d=setTimeout(()=>f(Error("ASSET_DB_OPEN_TIMEOUT")),t);function f(_){h||(h=!0,clearTimeout(d),c(_))}try{let _=e??globalThis.indexedDB;if(!_)throw Error("ASSET_DB_UNAVAILABLE");u=_.open(i,1)}catch(_){f(_);return}u.onupgradeneeded=()=>{if(h){u.transaction.abort();return}u.result.objectStoreNames.contains(Fl)||u.result.createObjectStore(Fl),u.result.objectStoreNames.contains(Bl)||u.result.createObjectStore(Bl)},u.onblocked=()=>f(Error("ASSET_DB_BLOCKED")),u.onerror=()=>f(pd("ASSET_DB_OPEN",u.error)),u.onsuccess=()=>{let _=u.result;if(h){_.close();return}h=!0,clearTimeout(d),_.onversionchange=()=>_.close(),l(_)}})}async function s(l,c){let u=await n();try{return await new Promise((h,d)=>{let f,_,g,m=!1;try{f=u.transaction([Fl,Bl],l)}catch(S){d(pd("ASSET_DB_TX",S));return}let p=(S,v)=>{m||(m=!0,clearTimeout(b),S?h(v):d(v))},b=setTimeout(()=>{g=Error("ASSET_DB_TX_TIMEOUT");try{f.abort()}catch{}p(!1,g)},t);function T(S){g=S;try{f.abort()}catch{p(!1,S)}}f.oncomplete=()=>p(!0,_),f.onabort=()=>p(!1,g||pd("ASSET_DB_ABORT",f.error)),f.onerror=()=>{};try{c(f.objectStore(Fl),f.objectStore(Bl),S=>{_=S},T)}catch(S){T(S)}})}finally{u.close()}}function r(l){return s("readonly",(c,u,h)=>{let d=c.get(l);d.onsuccess=()=>h(d.result??null)})}function o(l){return s("readwrite",(c,u)=>{c.delete(l),u.delete(l)})}function a(l,c,u){if(!(c instanceof ArrayBuffer)||c.byteLength<1||c.byteLength>u)throw Error("ASSET_DB_SIZE");return s("readwrite",(h,d,f,_)=>{let g=[],m=0,p=d.openCursor();p.onsuccess=()=>{try{let b=p.result;if(b){let T=b.value;b.key===l||!T||!Number.isSafeInteger(T.bytes)||T.bytes<=0||T.bytes>u||!Number.isFinite(T.time)?(h.delete(b.key),b.delete()):(m+=T.bytes,g.push({key:b.key,bytes:T.bytes,time:T.time})),b.continue();return}g.sort((T,S)=>T.time-S.time||String(T.key).localeCompare(String(S.key)));for(let T of g){if(m+c.byteLength<=u)break;h.delete(T.key),d.delete(T.key),m-=T.bytes}h.put(c,l),d.put({bytes:c.byteLength,time:Date.now()},l),f(!0)}catch(b){_(b)}}})}return{get:r,remove:o,put:a}}var aa=()=>new DOMException("Asset request cancelled","AbortError");function os(i){if(i.aborted)throw aa()}async function bg(i,e,t){if(e.byteLength!==i.bytes)throw Error("ASSET_SIZE");if(Array.from(new Uint8Array(await t.digest("SHA-256",e)),s=>s.toString(16).padStart(2,"0")).join("")!==i.sha256)throw Error("ASSET_HASH")}function _E(i,e){return e.aborted?Promise.reject(aa()):new Promise((t,n)=>{let s=()=>{e.removeEventListener("abort",s),n(aa())};e.addEventListener("abort",s,{once:!0}),i.then(r=>{e.removeEventListener("abort",s),t(r)},r=>{e.removeEventListener("abort",s),n(r)})})}function Mg({assetBase:i,storage:e=zl(),fetcher:t=globalThis.fetch.bind(globalThis),subtle:n=globalThis.crypto.subtle,memoryLimit:s=12*1024*1024,diskLimit:r=24*1024*1024,timeoutMs:o=2e4}={}){let a=new Map,l=new Map,c=0,u=0,h=Promise.resolve(),d="unknown",f=null,_=new URL(i);function g(v){if(!(typeof v.file=="string"&&v.file.split("/").every(y=>/^[a-zA-Z0-9_-][a-zA-Z0-9._-]*$/.test(y)&&y!=="."&&y!=="..")&&v.file.endsWith(".glb"))||!/^[a-f0-9]{64}$/.test(v.sha256)||!Number.isSafeInteger(v.bytes)||v.bytes<1||v.bytes>s)throw Error("ASSET_MANIFEST");let E=new URL(v.file,_);return E.searchParams.set("sha256",v.sha256),E.href}function m(v,E){for(a.has(v)&&(c-=a.get(v).byteLength,a.delete(v));c+E.byteLength>s&&a.size;){let y=a.keys().next().value;c-=a.get(y).byteLength,a.delete(y)}a.set(v,E),c+=E.byteLength}function p(v,E){d=v,f=String(E?.message||E)}async function b(v,E,y){if(os(y),e){let C=null;try{C=await e.get(E),d="available",os(y)}catch(N){os(y),p("read-failed",N)}if(C!==null)try{if(!(C instanceof ArrayBuffer))throw Error("ASSET_TYPE");return await bg(v,C,n),os(y),{bytes:C,source:"persistent"}}catch(N){os(y),p("corrupt",N);try{await e.remove(E)}catch{}}}else d="unavailable";os(y);let M=await t(E,{cache:"no-store",signal:y});if(!M.ok)throw Error("ASSET_HTTP_"+M.status);let A=await M.arrayBuffer();return await bg(v,A,n),os(y),{bytes:A,source:"network"}}function T(v,E){!e||E.byteLength>r||u+E.byteLength>s||(u+=E.byteLength,h=h.then(async()=>{try{await e.put(v,E,r),d="available"}catch(y){p("write-failed",y)}}).catch(y=>p("write-failed",y)).finally(()=>{u-=E.byteLength}))}function S(v,{signal:E}={}){let y=performance.now(),M=g(v);if(E?.aborted)return Promise.reject(aa());if(a.has(M)){let C=a.get(M);return m(M,C),Promise.resolve({bytes:C,source:"memory",elapsedMs:Math.round(performance.now()-y)})}let A=l.get(M);if(!A){let C=new AbortController;A={controller:C,users:0},l.set(M,A);let N=A,U=setTimeout(()=>C.abort(),o);A.promise=_E(b(v,M,C.signal),C.signal).then(X=>(os(C.signal),m(M,X.bytes),X.source==="network"&&T(M,X.bytes),X)).finally(()=>{clearTimeout(U),l.get(M)===N&&l.delete(M)})}return A.users++,new Promise((C,N)=>{let U=!1,X=()=>U?!1:(U=!0,E?.removeEventListener("abort",B),A.users--,!0),B=()=>{X()&&(N(aa()),A.users||(l.get(M)===A&&l.delete(M),A.controller.abort()))};E?.addEventListener("abort",B,{once:!0}),A.promise.then($=>{X()&&C({...$,elapsedMs:Math.round(performance.now()-y)})},$=>{X()&&N($)})})}return{get:S,clearMemory(){a.clear(),c=0},flush(){return h},stats(){return{ramBytes:c,ramEntries:a.size,queuedBytes:u,pending:l.size,diskState:d,lastStorageError:f,memoryLimit:s,diskLimit:r}}}}var kl=(i,e=!1)=>bi.modelFor(i,e),Tg=i=>bi.displayFor(i),Eg;async function md(i,{signal:e}={}){return Eg??=Mg({assetBase:new URL("./assets/",document.baseURI).href,storage:zl({databaseName:"gachabox-c6-assets-v1"}),memoryLimit:12*1024*1024,diskLimit:48*1024*1024}),(await Eg.get(i,{signal:e})).bytes}var Ag={type:"change"},_d={type:"start"},Ig={type:"end"},Vl=new ii,wg=new dn,yE=Math.cos(70*kr.DEG2RAD),jt=new Y,wn=2*Math.PI,St={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},gd=1e-6,Gl=class extends Yo{constructor(e,t=null){super(e,t),this.state=St.NONE,this.target=new Y,this.cursor=new Y,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:is.ROTATE,MIDDLE:is.DOLLY,RIGHT:is.PAN},this.touches={ONE:ss.ROTATE,TWO:ss.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new Y,this._lastQuaternion=new fn,this._lastTargetPosition=new Y,this._quat=new fn().setFromUnitVectors(e.up,new Y(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Nr,this._sphericalDelta=new Nr,this._scale=1,this._panOffset=new Y,this._rotateStart=new We,this._rotateEnd=new We,this._rotateDelta=new We,this._panStart=new We,this._panEnd=new We,this._panDelta=new We,this._dollyStart=new We,this._dollyEnd=new We,this._dollyDelta=new We,this._dollyDirection=new Y,this._mouse=new We,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=vE.bind(this),this._onPointerDown=xE.bind(this),this._onPointerUp=SE.bind(this),this._onContextMenu=IE.bind(this),this._onMouseWheel=EE.bind(this),this._onKeyDown=TE.bind(this),this._onTouchStart=AE.bind(this),this._onTouchMove=wE.bind(this),this._onMouseDown=bE.bind(this),this._onMouseMove=ME.bind(this),this._interceptControlDown=RE.bind(this),this._interceptControlUp=CE.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=St.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ag),this.update(),this.state=St.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;jt.copy(t).sub(this.target),jt.applyQuaternion(this._quat),this._spherical.setFromVector3(jt),this.autoRotate&&this.state===St.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=wn:n>Math.PI&&(n-=wn),s<-Math.PI?s+=wn:s>Math.PI&&(s-=wn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(jt.setFromSpherical(this._spherical),jt.applyQuaternion(this._quatInverse),t.copy(this.target).add(jt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=jt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new Y(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new Y(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Vl.origin.copy(this.object.position),Vl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Vl.direction))<yE?this.object.lookAt(this.target):(wg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Vl.intersectPlane(wg,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>gd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>gd||this._lastTargetPosition.distanceToSquared(this.target)>gd?(this.dispatchEvent(Ag),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?wn/60*this.autoRotateSpeed*e:wn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){jt.setFromMatrixColumn(t,0),jt.multiplyScalar(-e),this._panOffset.add(jt)}_panUp(e,t){this.screenSpacePanning===!0?jt.setFromMatrixColumn(t,1):(jt.setFromMatrixColumn(t,0),jt.crossVectors(this.object.up,jt)),jt.multiplyScalar(e),this._panOffset.add(jt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;jt.copy(s).sub(this.target);let r=jt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/t.clientHeight),this._rotateUp(wn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/t.clientHeight),this._rotateUp(wn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new We,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function xE(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function vE(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function SE(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ig),this.state=St.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function bE(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case is.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=St.DOLLY;break;case is.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=St.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=St.ROTATE}break;case is.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=St.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=St.PAN}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(_d)}function ME(i){switch(this.state){case St.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case St.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case St.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function EE(i){this.enabled===!1||this.enableZoom===!1||this.state!==St.NONE||(i.preventDefault(),this.dispatchEvent(_d),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Ig))}function TE(i){this.enabled!==!1&&this._handleKeyDown(i)}function AE(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ss.ROTATE:if(this.enableRotate===!1){this.state=St.NONE;break}this._handleTouchStartRotate(i),this.state=St.TOUCH_ROTATE;break;case ss.PAN:if(this.enablePan===!1){this.state=St.NONE;break}this._handleTouchStartPan(i),this.state=St.TOUCH_PAN;break;default:this.state=St.NONE}break;case 2:switch(this.touches.TWO){case ss.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=St.TOUCH_DOLLY_PAN;break;case ss.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=St.TOUCH_DOLLY_ROTATE;break;default:this.state=St.NONE}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(_d)}function wE(i){switch(this._trackPointer(i),this.state){case St.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case St.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case St.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case St.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=St.NONE}}function IE(i){this.enabled!==!1&&i.preventDefault()}function RE(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function CE(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function yd(i,e){if(e===Hh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===zr||e===ta){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===zr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Rg(i){let e=new Map,t=new Map,n=i.clone();return Cg(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Cg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Cg(i.children[n],e.children[n],t)}var la=class extends ai{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Td(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new Hl(t,dt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Hl(t,dt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new zd(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Fi.extractUrlBase(e);o=Fi.resolveURL(c,this.path)}else o=Fi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Cr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Og){try{o[dt.KHR_BINARY_GLTF]=new kd(e)}catch(h){s&&s(h);return}r=JSON.parse(o[dt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new qd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case dt.KHR_MATERIALS_UNLIT:o[h]=new Md;break;case dt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Vd(r,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:o[h]=new Gd;break;case dt.KHR_MESH_QUANTIZATION:o[h]=new Hd;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function PE(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Ut(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},bd=class{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ye(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],yn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Os(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ns(u),c.distance=h;break;case"spot":c=new Ho(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),fi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Md=class{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return Pn}extendParams(e,t,n){let s=[];e.color=new Ye(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],yn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Pt))}return Promise.all(s)}},Ed=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Td=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new We(r,r)}return Promise.all(s)}},Ad=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},wd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Id=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Rd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ye(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],yn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Pt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Cd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Pd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ye().setRGB(r[0],r[1],r[2],yn),Promise.all(s)}},Ld=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Nd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ye().setRGB(r[0],r[1],r[2],yn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Pt)),Promise.all(s)}},Dd=class{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Od=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ut(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Ut(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Ud=class{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Fd=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Bd=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Hl=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},zd=class{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Vn.TRIANGLES&&c.mode!==Vn.TRIANGLE_STRIP&&c.mode!==Vn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let _ of h){let g=new it,m=new Y,p=new fn,b=new Y(1,1,1),T=new Is(_.geometry,_.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&b.fromBufferAttribute(l.SCALE,v),T.setMatrixAt(v,g.compose(m,p,b));let S=null;for(let v in l)if(v==="_COLOR_0"){let E=l[v];T.instanceColor=new Pi(E.array,E.itemSize,E.normalized)}else if(v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"){if(S===null){let y=T.geometry;S=new rn,S.name=y.name;for(let M in y.attributes)S.setAttribute(M,y.attributes[M]);for(let M in y.morphAttributes)S.morphAttributes[M]=y.morphAttributes[M];y.index!==null&&S.setIndex(y.index),S.morphTargetsRelative=y.morphTargetsRelative;for(let M of y.groups)S.addGroup(M.start,M.count,M.materialIndex);y.boundingBox!==null&&(S.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(S.boundingSphere=y.boundingSphere.clone()),S.drawRange.start=y.drawRange.start,S.drawRange.count=y.drawRange.count,S.userData=Object.assign({},y.userData),T.geometry=S}let E=l[v];S.setAttribute(v,new Pi(E.array,E.itemSize,E.normalized))}Lt.prototype.copy.call(T,_),this.parser.assignFinalMaterial(T),f.push(T)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Og="glTF",ca=12,Pg={JSON:1313821514,BIN:5130562},kd=class{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ca),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Og)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ca,r=new DataView(e,ca),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Pg.JSON){let c=new Uint8Array(e,ca+o,a);this.content=n.decode(c)}else if(l===Pg.BIN){let c=ca+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Vd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Xd[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Xd[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Wr[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let _ in f.attributes){let g=f.attributes[_],m=l[_];m!==void 0&&(g.normalized=m)}h(f)},a,c,yn,d)})})}},Gd=class{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Hd=class{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}},Wl=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,_=e*c,g=_-c,m=-2*f+3*d,p=f-d,b=1-m,T=p-d+h;for(let S=0;S!==a;S++){let v=o[g+S+a],E=o[g+S+l]*u,y=o[_+S+a],M=o[_+S]*u;r[S]=b*v+T*E+m*y+p*M}return r}},LE=new fn,Wd=class extends Wl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return LE.fromArray(r).normalize().toArray(r),r}},Vn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Wr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Lg={9728:zt,9729:Yt,9984:qc,9985:Fr,9986:zs,9987:zn},Ng={33071:Un,33648:gr,10497:es},xd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Xd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},as={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},NE={CUBICSPLINE:void 0,LINEAR:Ts,STEP:Es},vd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function DE(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new En({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ci})),i.DefaultMaterial}function Gs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function fi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function OE(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function UE(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function FE(i){let e,t=i.extensions&&i.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Sd(t.attributes):e=i.indices+":"+Sd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Sd(i.targets[n]);return e}function Sd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Yd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function BE(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var zE=new it,qd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new PE,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new ko(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Wo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Cr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Gs(r,a,s),fi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Fi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=xd[s.type],a=Wr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new sn(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=xd[s.type],c=Wr[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,_=s.normalized===!0,g,m;if(f&&f!==h){let p=Math.floor(d/f),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,T=t.cache.get(b);T||(g=new c(a,p*f,s.count*f/u),T=new Mr(g,f/u),t.cache.add(b,T)),m=new Er(T,l,d%f/u,_)}else a===null?g=new c(s.count*l):g=new c(a,d,s.count*l),m=new sn(g,l,_);if(s.sparse!==void 0){let p=xd.SCALAR,b=Wr[s.sparse.indices.componentType],T=s.sparse.indices.byteOffset||0,S=s.sparse.values.byteOffset||0,v=new b(o[1],T,s.sparse.count*p),E=new c(o[2],S,s.sparse.count*l);a!==null&&(m=new sn(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let y=0,M=v.length;y<M;y++){let A=v[y];if(m.setX(A,E[y*l]),l>=2&&m.setY(A,E[y*l+1]),l>=3&&m.setZ(A,E[y*l+2]),l>=4&&m.setW(A,E[y*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=_}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Lg[d.magFilter]||Yt,u.minFilter=Lg[d.minFilter]||zn,u.wrapS=Ng[d.wrapS]||es,u.wrapT=Ng[d.wrapT]||es,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==zt&&u.minFilter!==Yt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,_){t.parse(d,f,_)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(f,_){let g=f;t.isImageBitmapLoader===!0&&(g=function(m){let p=new qt(m);p.needsUpdate=!0,f(p)}),t.load(Fi.resolveURL(d,r.path),g,void 0,_)})})}let h=u.then(function(d){return c===!0&&a.revokeObjectURL(l),fi(d,o),d.userData.mimeType=o.mimeType||BE(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[dt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ir,xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new wr,xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return En}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[dt.KHR_MATERIALS_UNLIT]){let h=s[dt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Ye(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],yn),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Pt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Bn);let u=r.alphaMode||vd.OPAQUE;if(u===vd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===vd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Pn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new We(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Pn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Pn){let h=r.emissiveFactor;a.emissive=new Ye().setRGB(h[0],h[1],h[2],yn)}return r.emissiveTexture!==void 0&&o!==Pn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Pt)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),fi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Gs(s,h,r),h})}createUniqueName(e){let t=Rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Dg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=FE(c),h=s[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Dg(new rn,c,t),c.mode===Vn.TRIANGLE_STRIP?d=d.then(f=>yd(f,ta)):c.mode===Vn.TRIANGLE_FAN&&(d=d.then(f=>yd(f,zr))),s[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?DE(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,_=u.length;f<_;f++){let g=u[f],m=o[f],p,b=c[f];if(m.mode===Vn.TRIANGLES||m.mode===Vn.TRIANGLE_STRIP||m.mode===Vn.TRIANGLE_FAN||m.mode===void 0){let T=r.isSkinnedMesh===!0,S=g.hasAttribute("skinIndex")&&g.hasAttribute("skinWeight");T&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=T&&S?new Ro(g,b):new Et(g,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===Vn.LINES)p=new Po(g,b);else if(m.mode===Vn.LINE_STRIP)p=new Rs(g,b);else if(m.mode===Vn.LINE_LOOP)p=new Lo(g,b);else if(m.mode===Vn.POINTS)p=new No(g,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&UE(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),fi(p,r),m.extensions&&Gs(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,_=h.length;f<_;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Gs(s,h[0],r),h[0];let d=new wt;r.extensions&&Gs(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,_=h.length;f<_;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Xt(kr.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ds(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),fi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new it;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Co(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],_=s.samplers[f.sampler],g=f.target,m=g.node,p=s.parameters!==void 0?s.parameters[_.input]:_.input,b=s.parameters!==void 0?s.parameters[_.output]:_.output;g.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",b)),c.push(_),u.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],_=h[2],g=h[3],m=h[4],p=[];for(let T=0,S=d.length;T<S;T++){let v=d[T],E=f[T],y=_[T],M=g[T],A=m[T];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let C=n._createAnimationTracks(v,E,y,M,A);if(C)for(let N=0;N<C.length;N++)p.push(C[N])}let b=new zo(r,void 0,p);return fi(b,s),b})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,zE)});for(let f=0,_=h.length;f<_;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,_=h[0];u.pivot=new Y().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],_.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Tr:c.length>1?u=new wt:c.length===1?u=c[0]:u=new Lt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),fi(u,r),r.extensions&&Gs(n,u,r),r.matrix!==void 0){let h=new it;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new wt;n.name&&(r.name=s.createUniqueName(n.name)),fi(r,n),n.extensions&&Gs(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let d=l[u];d.parent!==null?r.add(Rg(d)):r.add(d)}let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof xn||d instanceof qt)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}as[r.path]===as.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(as[r.path]){case as.weights:u=Di;break;case as.rotation:u=Oi;break;case as.translation:case as.scale:u=ns;break;default:n.itemSize===1?u=Di:u=ns;break}let h=s.interpolation!==void 0?NE[s.interpolation]:Ts,d=this._getArrayFromAccessor(n);for(let f=0,_=l.length;f<_;f++){let g=new u(l[f]+"."+as[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Yd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Oi?Wd:Wl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function kE(i,e,t){let n=e.attributes,s=new Ft;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new Y(l[0],l[1],l[2]),new Y(c[0],c[1],c[2])),a.normalized){let u=Yd(Wr[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new Y,l=new Y;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,_=d.max;if(f!==void 0&&_!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(_[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(_[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(_[2]))),d.normalized){let g=Yd(Wr[d.componentType]);l.multiplyScalar(g)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Mn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Dg(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Xd[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return ut.workingColorSpace!==yn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),fi(i,e),kE(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?OE(i,e.targets,t):i})}var Xl=class extends ws{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new pn;e.deleteAttribute("uv");let t=new En({side:on}),n=new En,s=new Ns(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Et(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Is(e,n,6),a=new Lt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Et(e,Xr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Et(e,Xr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Et(e,Xr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new Et(e,Xr(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new Et(e,Xr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Et(e,Xr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Xr(i){return new Fo({color:0,emissive:16777215,emissiveIntensity:i})}var ua=new Y;function Gn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ua.copy(e),ua[n]=0,ua.normalize();let c=.5*o/(o+a),u=1-ua.angleTo(i)/l;return Math.sign(ua[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Yr=class i extends pn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new Y,c=new Y,u=new Y(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,_=h.length/6,g=new Y,m=.5/o;for(let p=0,b=0;p<h.length;p+=3,b+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*r,h[p+1]=u.y*Math.sign(l.y)+c.y*r,h[p+2]=u.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/_)){case 0:g.set(1,0,0),f[b+0]=Gn(g,c,"z","y",r,n),f[b+1]=1-Gn(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),f[b+0]=1-Gn(g,c,"z","y",r,n),f[b+1]=1-Gn(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),f[b+0]=1-Gn(g,c,"x","z",r,e),f[b+1]=Gn(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),f[b+0]=1-Gn(g,c,"x","z",r,e),f[b+1]=1-Gn(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),f[b+0]=1-Gn(g,c,"x","y",r,e),f[b+1]=1-Gn(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),f[b+0]=Gn(g,c,"x","y",r,e),f[b+1]=1-Gn(g,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Ug(){let i=new wt,e=new Map,t=new wt,n=new wt;i.add(t,n);let s=new wt,r=new wt,o=new wt,a=new Map([["cabinet",n]]);t.add(s,r,o);let l=O=>{let ne=new wt;return ne.userData.furnitureId=O,i.add(ne),a.set(O,ne),ne};n.userData.furnitureId="cabinet";let c=(O,ne=.7,he=0,Re={})=>new En({color:O,roughness:ne,metalness:he,...Re}),u=c("#dceaf4",.83),h=c("#f7f4ee",.8),d=c("#c9d6e3",.78),f=c("#789bb8",.64),_=c("#52748f",.68),g=c("#d8c3a5",.38,.55),m=c("#acc4d7",.8),p=c("#bfd7ea",.87),b=c("#bfa184",.71),T=c("#fff3d4",.66,0,{emissive:"#ffe4b2",emissiveIntensity:.65}),S=c("#80675a",.81),v=c("#7c9983",.8),E=(O,ne,he,Re,L,j=t)=>{let Ee=new Et(O,ne);return Ee.position.set(he,Re,L),j.add(Ee),Ee},y=(O,ne,he,Re,L,j,Ee,Ae=t,W=0)=>E(W?new Yr(O,ne,he,2,Math.min(W,O/2,ne/2,he/2)):new pn(O,ne,he),Ee,Re,L,j,Ae),M=(O,ne,he,Re,L,j,Ee,Ae=t,W=32)=>E(new Cs(O,ne,he,W),Ee,Re,L,j,Ae),A=(O,ne,he,Re,L,j,Ee,Ae=t)=>{let W=new Ps(1,20,12);return W.scale(O,ne,he),E(W,Ee,Re,L,j,Ae)},{width:C,depth:N,height:U}=xa.room;y(C+.08,.13,N+.08,0,-.085,0,_,t,.045),y(C+.04,.025,N+.04,0,-.019,0,g,t,.01),y(C,.038,N,0,-.024,0,d,s);for(let O=0;O<6;O++)for(let ne=0;ne<5;ne++)y(C/6-.012,.009,N/5-.012,-C/2+(O+.5)*C/6,-.0045,-N/2+(ne+.5)*N/5,O%2===0?h:u,s);y(C,.004,.018,0,.002,1.33,g,s),y(.018,.004,N-.25,1.64,.002,0,g,s),y(C,U,.09,0,U/2,-N/2-.045,u,r),y(.09,U,N,-C/2-.045,U/2,0,h,o),y(C,.78,.024,0,.39,-1.49,f,r),y(.024,.78,N,-1.79,.39,0,f,o);for(let O of[.055,.76,2.53])y(C,.038,.045,0,O,-1.455,O===.76?g:m,r),y(.045,.038,N,-1.755,O,0,O===.76?g:m,o);for(let O of[-1.52,-.96,.96,1.52])y(.018,1.53,.022,O,1.64,-1.438,m,r);for(let O of[-1.23,-.27,.68])y(.022,1.52,.022,-1.748,1.64,O,m,o);y(1.6,.14,.64,0,.07,0,_,n,.022),y(1.6,.1,.64,0,.19,0,f,n,.015),y(.08,1.76,.64,-.76,1.1,0,h,n,.012),y(.08,1.76,.64,.76,1.1,0,h,n,.012),y(1.44,1.76,.04,0,1.1,-.3,f,n),y(1.6,.05,.64,0,1.995,0,h,n,.012),y(1.63,.022,.66,0,2.016,0,g,n,.007);for(let O of xa.supports.filter(ne=>ne.parentId==="cabinet")){let ne=y(O.width,.05,O.depth,0,O.y-.025,0,h,n);ne.userData.supportId=O.id,e.set(O.id,ne),y(O.width,.022,.025,0,O.y-.014,O.depth/2+.0125,g,n,.005),y(O.width-.09,.014,.025,0,O.y+O.height+.022,-.275,T,n,.004),y(O.width-.03,.016,.018,0,O.y+.035,-.278,g,n,.004)}for(let O of[-.795,.795])y(.018,1.77,.018,O,1.12,.315,g,n,.004),y(.018,1.77,.018,O,1.12,-.315,g,n,.004);for(let O of[-.36,.36])y(.69,.13,.025,O,.155,.325,f,n,.008),y(.1,.017,.024,O,.163,.344,g,n,.005);let X=y(.54,.75,.035,1.26,1.65,-1.39,g,r,.016),B=y(.48,.69,.01,1.26,1.65,-1.365,h,r),$=A(.13,.13,.005,1.26,1.76,-1.354,p,r);for(let O=0;O<5;O++){let ne=O*Math.PI*2/5,he=A(.035,.087,.007,1.26+Math.cos(ne)*.12,1.51+Math.sin(ne)*.12,-1.35,f,r);he.rotation.z=ne}let ee=y(1.65,.004,1.12,0,.002,.69,p,t,.002);y(1.52,.002,1,0,.005,.69,u,t,.001),y(1.46,.002,.94,0,.007,.69,p,t,.001);let R=l("pouffe");M(.26,.26,.055,0,.0275,0,g,R),M(.29,.25,.25,0,.1725,0,f,R),A(.3,.105,.3,0,.3125,0,p,R);let k=l("lamp");M(.15,.16,.04,0,.02,0,g,k),M(.025,.025,1.43,0,.735,0,g,k),M(.16,.27,.25,0,1.495,0,T,k),A(.09,.03,.09,0,1.365,0,h,k);let H=l("plant");M(.16,.12,.25,0,.125,0,h,H),M(.17,.17,.035,0,.255,0,g,H);for(let O=0;O<7;O++){let ne=O*2.399963;A(.055,.2,.032,Math.cos(ne)*.11,.365+O%3*.07,Math.sin(ne)*.11,v,H).rotation.set(Math.sin(ne)*.5,0,Math.cos(ne)*.65)}let P=l("console"),V=l("pedestal");for(let O of[-.32,.32])for(let ne of[-.19,.19])y(.065,.65,.065,O,.325,ne,g,P,.012);y(.8,.075,.52,0,.6725,0,f,P,.012);let Q=y(.74,.05,.46,0,.735,0,h,P);Q.userData.supportId="console-top",e.set("console-top",Q),y(.48,.07,.48,0,.035,0,g,V,.012),y(.4,.4,.4,0,.27,0,f,V,.025),y(.48,.025,.48,0,.4575,0,g,V,.008);let de=y(.43,.05,.43,0,.495,0,h,V);de.userData.supportId="pedestal-top",e.set("pedestal-top",de);let w=document.createElement("canvas");w.width=768,w.height=144;let z=w.getContext("2d");z.fillStyle="#f7f4ee",z.fillRect(0,0,768,144),z.strokeStyle="#9b764f",z.lineWidth=3,z.strokeRect(10,10,748,124),z.textAlign="center",z.textBaseline="middle",z.fillStyle="#30485e",z.font="36px Georgia",z.fillText("G A L L E R I E   0 1",384,61),z.font="20px system-ui",z.fillText("\u041B\u0415\u0421\u041D\u042B\u0415 \u0421\u0415\u041A\u0420\u0415\u0422\u042B",384,104);let Z=new si(w);Z.colorSpace=Pt;let ge=E(new Zn(1.42,.265),c("#ffffff",.87,0,{map:Z}),0,2.25,-1.437,r);function le(O,ne){let he=new Map(ne.map(Re=>[Re,Re.clone()]));for(let Re of O)Re.traverse(L=>{L.isMesh&&he.has(L.material)&&(L.material=he.get(L.material))});return Re=>ne.forEach((L,j)=>he.get(L).color.set(Re[j]))}let ye=le([r,o],[u,h,f,m]),Je=le([s],[u,h,d]),we=le([n,P,V],[h,f,_,g]),Ke={ivory:["#dceaf4","#eaf3f8","#9bbbd5","#acc4d7"],rose:["#ead6dc","#f3e1e3","#956f81","#c7a2ac"],lavender:["#d9d4e4","#ede6f1","#776985","#b6a8c6"]},tt={stone:["#e4eaf0","#f7f4ee","#c9d6e3"],oak:["#c9ad8b","#dcc29f","#bd9d77"],walnut:["#947563","#a78972","#876956"]},Fe={champagne:["#bfd7ea","#789bb8","#52748f","#d8c3a5"],rose:["#efdce1","#a77f8f","#785463","#c49b71"],plum:["#d8c6dc","#5f4863","#48374e","#d8c3a5"]};function gt(O){ye(Ke[O.walls]),Je(tt[O.floor]),we(Fe[O.display])}for(let O of nu){let ne=a.get(O.id);ne.position.set(O.x,0,O.z),ne.rotation.y=O.yaw}return{root:i,cabinet:n,shelfMeshes:e,furnishings:a,style:gt,walls(O,ne){r.visible=ne==="overview"||O.z>-1.46,o.visible=ne==="overview"||O.x>-1.76}}}function VE(){let i=document.createElement("canvas");i.width=768,i.height=544;let e=i.getContext("2d"),t=84651,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;e.fillStyle="#9caf88",e.fillRect(0,0,i.width,i.height);for(let o=0;o<110;o++){let a=n()*i.width,l=n()*i.height,c=18+n()*72,u=e.createRadialGradient(a,l,0,a,l,c);u.addColorStop(0,o%3===0?"rgba(75,109,78,.28)":"rgba(220,224,166,.26)"),u.addColorStop(1,"rgba(130,156,111,0)"),e.fillStyle=u,e.fillRect(a-c,l-c,2*c,2*c)}e.lineCap="round",e.lineJoin="round";let s=()=>{e.beginPath(),e.moveTo(420,570),e.bezierCurveTo(440,438,216,421,275,296),e.bezierCurveTo(336,175,510,211,480,108),e.bezierCurveTo(459,39,386,26,393,-32)};s(),e.strokeStyle="#92a37e",e.lineWidth=118,e.stroke(),s(),e.strokeStyle="#c2b49a",e.lineWidth=94,e.stroke(),s(),e.strokeStyle="#d5c7aa",e.lineWidth=69,e.stroke();for(let o=0;o<3100;o++){let a=n()*i.width,l=n()*i.height,c=n()*.23+.08;e.fillStyle=o%3===0?"rgba(62,95,67,"+c+")":o%3===1?"rgba(238,234,189,"+c+")":"rgba(113,131,87,"+c+")",e.beginPath(),e.ellipse(a,l,1+n()*3,.7+n()*1.9,n()*Math.PI,0,Math.PI*2),e.fill()}for(let o=0;o<52;o++){let a=n()*i.width,l=n()*i.height;a>220&&a<520&&n()<.7||(e.fillStyle=o%4===0?"#ead6a5":"#829c75",e.beginPath(),e.ellipse(a,l,3.3,1.5,n()*Math.PI,0,Math.PI*2),e.fill())}let r=new si(i);return r.colorSpace=Pt,r.anisotropy=2,r}function Fg(){let i=new wt,e=new wt,t=new Map;i.add(e);let n=(k,H=.8,P={})=>new En({color:k,roughness:H,...P}),s=n("#92715a",.78),r=n("#c2a789",.72),o=n("#d8c3a5",.44,{metalness:.28}),a=n("#778f71"),l=n("#9ca6a2"),c=n("#e9debf"),u=n("#896b51"),h=n("#705444"),d=[n("#739480"),n("#91ad85"),n("#afbf93"),n("#638c80")],f=n("#8ea86f"),_=n("#c88e73"),g=n("#d3aa79"),m=n("#667a80",.48,{metalness:.3}),p=n("#f6df9e",.5,{emissive:"#ffdb8d",emissiveIntensity:.42}),b=(k,H,P,V,Q,de=e)=>{let w=new Et(k,H);return w.position.set(P,V,Q),de.add(w),w},T=(k,H,P,V,Q,de,w,z=e,Z=0)=>b(Z?new Yr(k,H,P,2,Math.min(Z,k/2,H/2,P/2)):new pn(k,H,P),w,V,Q,de,z),S=(k,H,P,V,Q,de,w,z=e)=>{let Z=new Ps(1,16,10);return Z.scale(k,H,P),b(Z,w,V,Q,de,z)},v=(k,H,P,V,Q,de,w,z=e,Z=16)=>b(new Cs(k,H,P,Z),w,V,Q,de,z);T(2.12,.1,1.78,0,.05,-.17,s,e,.038),T(2.1,.026,1.76,0,.107,-.17,o,e,.011),T(2.06,.044,1.72,0,.142,-.17,a,e,.018);let E=n("#ffffff",.92,{map:VE()}),y=T(ds.width,.035,ds.depth,0,ds.y-.0175,0,[a,a,E,a,a,a]);y.userData.supportId=ds.id,T(1.86,.014,.025,0,.169,.66,r,e,.004),T(.025,.014,1.32,-.925,.169,0,r,e,.004),T(.025,.014,1.32,.925,.169,0,r,e,.004);for(let[k,H,P,V]of[[-.83,-.88,.75,0],[-.47,-.88,.57,1],[-.08,-.89,.87,2],[.35,-.87,.63,0],[.78,-.89,.79,3]]){v(.024,.043,P*.57,k,.164+P*.285,H,u,e,12);for(let Q=0;Q<3;Q++){let de=.153-Q*.024;S(de,P*.18,.12-Q*.009,k+(Q%2?.025:-.015),.164+P*(.48+Q*.17),H,d[(V+Q)%d.length])}S(.058,.034,.052,k-.035,.195,H+.035,f)}for(let[k,H,P]of[[-.98,.42,.045],[.98,.32,.045],[-.98,-.25,.04],[.97,-.44,.037],[-.96,-.74,.045],[.96,-.76,.045]])S(P,.023,P*.72,k,.177,H,l),S(P*.6,.022,P*.6,k,.192,H,f);let M=document.createElement("canvas");M.width=512,M.height=84;let A=M.getContext("2d");A.fillStyle="#eadcc5",A.fillRect(0,0,512,84),A.strokeStyle="#94775a",A.lineWidth=3,A.strokeRect(7,7,498,70),A.fillStyle="#40596a",A.font="25px Georgia",A.textAlign="center",A.textBaseline="middle",A.fillText("\u041B\u0415\u0421\u041D\u042B\u0415 \u0421\u0415\u041A\u0420\u0415\u0422\u042B",256,43);let C=new si(M);C.colorSpace=Pt,b(new Zn(.76,.071),n("#ffffff",.9,{map:C}),0,.061,.723);let N=k=>{let H=new wt;return H.userData.furnitureId=k,i.add(H),t.set(k,H),H},U=N("log"),X=v(.067,.07,.3,0,.07,0,h,U);X.rotation.z=Math.PI/2;for(let k of[-1,1]){let H=v(.057,.057,.006,k*.153,.07,0,r,U);H.rotation.z=Math.PI/2;for(let P of[.02,.036,.049]){let V=b(new Rr(P,.002,6,24),u,k*.157,.07,0,U);V.rotation.y=Math.PI/2}}for(let k=0;k<4;k++)S(.032,.016,.027,-.105+k*.055,.137,0,f,U);let B=N("mushrooms");for(let[k,H,P,V,Q]of[[-.046,-.026,.175,.064,_],[.049,.039,.127,.053,g]]){v(.014,.019,P*.75,k,P*.375,H,c,B,14),S(V,.038,V,k,P*.77+.015,H,Q,B);for(let de=0;de<5;de++){let w=de*2.399963,z=V*.48;S(.009,.004,.009,k+Math.cos(w)*z,P*.77+.047,H+Math.sin(w)*z,c,B)}}let $=N("lantern");T(.148,.032,.148,0,.016,0,m,$,.009),T(.108,.151,.108,0,.108,0,p,$,.008);for(let k of[-.06,.06])for(let H of[-.06,.06])T(.012,.173,.012,k,.118,H,m,$,.003);T(.148,.016,.148,0,.207,0,m,$,.006);let ee=v(0,.098,.061,0,.245,0,m,$,4);ee.rotation.y=Math.PI/4;let R=b(new Rr(.025,.005,8,18),m,0,.285,0,$);R.rotation.y=0;for(let k of iu){let H=t.get(k.id);H.position.set(k.x,ds.y,k.z),H.rotation.y=k.yaw}return{root:i,scenery:e,support:y,decor:t}}var ki=i=>{let e=new Set,t=new Set,n=new Set;i.traverse(s=>{if(s.isMesh){e.add(s.geometry);for(let r of Array.isArray(s.material)?s.material:[s.material]){t.add(r);for(let o of Object.values(r))o?.isTexture&&n.add(o)}}}),n.forEach(s=>s.dispose()),t.forEach(s=>s.dispose()),e.forEach(s=>s.dispose())},Bg=i=>i.toArray().every(Number.isFinite);function zg(i,e=()=>{}){let t=new Dl({canvas:i,antialias:!0,alpha:!1,powerPreference:"low-power"});t.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),t.outputColorSpace=Pt,t.toneMapping=Ko,t.toneMappingExposure=.86;let n=new ws;n.background=new Ye("#dceaf4");let s=new Gr(t),r=new Xl,o=s.fromScene(r,.05);n.environment=o.texture,n.environmentIntensity=.5,r.dispose(),s.dispose();let a=new Vo(16774117,10531522,.62),l=[];n.add(a);for(let[x,F,J]of[[[-3,5,4],2.2,16773081],[[3,2,2],.48,15265279],[[0,4,-3],.9,16770770]]){let K=new Os(J,F);K.position.set(...x),n.add(K),l.push(K)}let c=Ug(),u=Fg(),h=new wt,d=new wt;n.add(c.root,u.root,h,d),u.root.visible=!1,d.visible=!1;let f=new Xt(36,1,.02,40),_=new Gl(f,i);_.enablePan=!1,_.enableDamping=!1,_.minPolarAngle=.4,_.maxPolarAngle=Math.PI*.48,_.minAzimuthAngle=-.62,_.maxAzimuthAngle=.9,_.rotateSpeed=.65,_.zoomSpeed=.8;let g=new Xo,m=new We,p=new Map,b=new Map,T=new Map,S=0,v=null,E=!1,y="overview",M=null,A=!1,C=null,N=0,U=new Map,X=0,B=ku({source:null,items:[]}),$="",ee="room",R=new Et(new pn(1,.008,1),new Pn({color:"#78ae8c",transparent:!0,opacity:.46,depthWrite:!1}));R.visible=!1,R.renderOrder=2,n.add(R);let k=document.createElement("canvas");k.width=k.height=64;let H=k.getContext("2d"),P=H.createRadialGradient(32,32,1,32,32,32);P.addColorStop(0,"rgba(70,46,55,.27)"),P.addColorStop(1,"rgba(70,46,55,0)"),H.fillStyle=P,H.fillRect(0,0,64,64);let V=new si(k),Q=new Pn({map:V,transparent:!0,depthWrite:!1}),de=new Zn(1,1);function w(){!E&&!S&&!document.hidden&&(S=requestAnimationFrame(z))}function z(x){if(S=0,!(E||document.hidden)){if(v){let F=Math.min(1,(x-v.start)/v.duration),J=1-Math.pow(1-F,3);f.position.lerpVectors(v.from,v.to,J),_.target.lerpVectors(v.targetFrom,v.targetTo,J),_.update(),F===1?(v=null,_.enabled=!A):w()}c.walls(f,y),t.render(n,f)}}_.addEventListener("change",w);function Z(x,F){let J=Math.max(.35,f.aspect),K,ue,pe;if(x==="inspect")K=new Y(0,.52,0),ue=new Y(.26,.2,1),pe=Math.max(2.05,1.5/J);else if(x==="glade"||x==="glade-top"||x==="shelf"&&F===Ot.id)K=new Y(0,.34,-.08),ue=x==="glade"?new Y(.36,.72,1):new Y(.08,1,.4),pe=Math.max(3.8,3.72/J);else if(x==="floor")K=new Y(0,0,0),ue=new Y(.04,1,.04),pe=Math.max(6.6,6.35/J);else if(x==="shelf"){let te=zu(B,F);K=new Y(te.x,te.y+.23,te.z),ue=new Y(.12,.38,1).applyAxisAngle(new Y(0,1,0),te.yaw),pe=Math.max(1.85,2.13/J)}else if(x==="cabinet"){let te=B.furniture.find(re=>re.id==="cabinet");K=new Y(te.x,1.12,te.z),ue=new Y(.22,.25,1).applyAxisAngle(new Y(0,1,0),te.yaw),pe=Math.max(3.65,2.65/J)}else K=new Y(0,.99,-.1),ue=new Y(.49,.43,1),pe=Math.max(6.65,4.75/J);return{target:K,position:K.clone().add(ue.normalize().multiplyScalar(pe)),dist:pe}}function ge(x,F=null,J=!1){if(E)return;y=x,M=F;let K=Z(x,F);_.minDistance=x==="inspect"?.68:ee==="glade"?1.1:x==="shelf"?1:x==="cabinet"?2:3.7,_.maxDistance=x==="inspect"?4.5:ee==="glade"?9:x==="shelf"?7:x==="cabinet"?9:18,_.minPolarAngle=x==="floor"?.04:x==="glade-top"?.18:x==="inspect"?.23:ee==="glade"?.25:.4,_.maxPolarAngle=x==="floor"?.11:x==="glade-top"?.62:x==="inspect"?Math.PI*.73:Math.PI*.48,_.minAzimuthAngle=x==="overview"?-.62:-1/0,_.maxAzimuthAngle=x==="overview"?.9:1/0,J?(v=null,f.position.copy(K.position),_.target.copy(K.target),_.enabled=!A,_.update()):(_.enabled=!1,v={from:f.position.clone(),to:K.position,targetFrom:_.target.clone(),targetTo:K.target,start:performance.now(),duration:330}),w()}function le(x){if(!["room","glade"].includes(x))throw Error("BAD_ZONE");x!==ee&&(ee=x,$="",ge(ee==="glade"?"glade":"overview",null,!0))}function ye(){let x=Math.max(1,i.clientWidth),F=Math.max(1,i.clientHeight);t.setSize(x,F,!1),f.aspect=x/F,f.updateProjectionMatrix(),ge(y,M,!0)}let Je=new ResizeObserver(ye);Je.observe(i);let we=x=>T.get(x)?.catalogId;function Ke(x){let F=b.get(x);F&&(F.root.removeFromParent(),b.delete(x))}let tt=x=>x.catalogId+(x.inspect&&kl(x.catalogId,!0).sha256!==kl(x.catalogId).sha256?"|detail":"");function Fe(x,F){let J=tt(F),K=p.get(J);if(!K?.model)return;let ue=b.get(x);ue&&ue.key!==J&&(Ke(x),ue=null);let pe=Fu(F.catalogId),te=F.inspect?1:pe.height;if(!ue){let re=new wt,xe=new wt,G=K.model.clone(!0);G.position.sub(new Y(...pe.sourcePivot)),xe.add(G),re.add(xe);let ce=new Et(de,Q);ce.rotation.x=-Math.PI/2,ce.position.y=.001,re.add(ce),re.userData.instanceId=F.instanceId,b.set(x,ue={root:re,scaled:xe,shadow:ce,catalogId:F.catalogId,key:J})}if(ue.scaled.scale.setScalar(te/pe.sourceHeight),ue.shadow.scale.set(pe.halfExtentsXZ[0]*te*2.25,pe.halfExtentsXZ[1]*te*2.25,1),F.inspect)d.add(ue.root),ue.root.position.set(0,0,0),ue.root.rotation.y=0;else{let re=Ya(B,F.pose);h.add(ue.root),ue.root.position.set(re.x,re.y,re.z),ue.root.rotation.y=re.yaw}}function gt(x){let[F,J]=x.split("|"),K=kl(F,J==="detail");if(p.has(x)||U.has(x))return;let ue=Fu(F),pe=new AbortController,te={controller:pe,model:null};p.set(x,te),X++,e(),(async()=>{let re;try{let xe=await md(K,{signal:pe.signal});if(E||p.get(x)!==te)return;if(re=(await new la().parseAsync(xe,"")).scene,E||p.get(x)!==te){ki(re);return}re.updateMatrixWorld(!0);let ce=new Ft().setFromObject(re,!0);if(!Bg(ce.min)||!Bg(ce.max)||ce.min.toArray().some((oe,be)=>Math.abs(oe-(K.bounds??ue.sourceBounds)[0][be])>1e-5)||ce.max.toArray().some((oe,be)=>Math.abs(oe-(K.bounds??ue.sourceBounds)[1][be])>1e-5))throw ki(re),Error("MODEL_BOUNDS");te.model=re;for(let[oe,be]of T)tt(be)===x&&Fe(oe,be)}catch(xe){!E&&p.get(x)===te&&!pe.signal.aborted&&(p.delete(x),U.set(x,String(xe?.message||xe)))}finally{X--,E||(w(),e())}})()}let O="standard",ne=null,he=null,Re=null,L=[...c.cabinet.children];function j(x){if(x===O&&!Re)return;O=x,Re=null,ne?.abort(),ne=null,he&&(ki(he),he.removeFromParent(),he=null),L.forEach(K=>K.visible=!0);let F=Tg(x)?.cabinet;if(!F||x==="standard")return;let J=new AbortController;ne=J,(async()=>{let K;X++;try{let ue=await md(F,{signal:J.signal});if(K=(await new la().parseAsync(ue,"")).scene,E||ne!==J){ki(K);return}K.updateMatrixWorld(!0);let pe=new Ft().setFromObject(K,!0);if(pe.min.toArray().some((te,re)=>Math.abs(te-F.bounds[0][re])>1e-5)||pe.max.toArray().some((te,re)=>Math.abs(te-F.bounds[1][re])>1e-5))throw ki(K),Error("CABINET_BOUNDS");he=K,L.forEach(te=>te.visible=!1),c.cabinet.add(K)}catch(ue){!E&&ne===J&&!J.signal.aborted&&(Re=String(ue?.message??ue))}finally{X--,E||(w(),e())}})()}function Ee({owned:x,layout:F,draft:J=null,verdict:K=null,inspection:ue=null,furnitureDraft:pe=null,furnitureVerdict:te=null,displayTheme:re="standard"}){if(j(re),E)return;B=F??ku({source:null,items:[]}),pe&&(B=ee==="glade"?{...B,decor:B.decor.map(me=>me.id===pe.id?pe:me)}:{...B,furniture:B.furniture.map(me=>me.id===pe.id?pe:me)});for(let me of B.furniture){let Ne=c.furnishings.get(me.id);Ne.position.set(me.x,0,me.z),Ne.rotation.y=me.yaw}for(let me of B.decor){let Ne=u.decor.get(me.id);Ne.position.set(me.x,Ot.y,me.z),Ne.rotation.y=me.yaw}let xe=JSON.stringify([ee,B.style,B.gladeStyle]);if(xe!==$)if($=xe,c.style(B.style),ee==="glade"){let me=B.gladeStyle,Ne=me.light==="twilight",Me=me.light==="golden";n.background.set({mist:"#dceaf4",woodland:"#b6c8b7",night:"#344a65"}[me.background]),t.toneMappingExposure=Ne?.77:Me?.89:.91,n.environmentIntensity=Ne?.38:.5,a.intensity=Ne?.48:.76,l[0].intensity=Ne?1.2:2.2,l[0].color.set(Ne?12638719:Me?16766373:16773335),l[1].intensity=Ne?.62:.44,l[2].intensity=Ne?.75:.85}else{n.background.set("#dceaf4");let me=B.style.light;t.toneMappingExposure=me==="evening"?.7:me==="warm"?.82:.86,n.environmentIntensity=me==="evening"?.34:.5,a.intensity=me==="evening"?.38:.62,l[0].intensity=me==="evening"?1.5:2.2,l[0].color.set(me==="studio"?16773081:me==="warm"?16768183:16763802),l[1].intensity=me==="evening"?.26:.48,l[2].intensity=me==="evening"?.58:.9}let G=new Map(x.items.map(me=>[me.instanceId,me])),ce=new Map,oe=(F?.placements||[]).filter(me=>me.supportId===Ot.id==(ee==="glade"));N=oe.length;for(let me of oe){let Ne=G.get(me.instanceId);Ne&&me.instanceId!==J?.instanceId&&ce.set(me.instanceId,{instanceId:me.instanceId,catalogId:Ne.catalogId,pose:me})}let be=J&&J.supportId===Ot.id==(ee==="glade")&&G.get(J.instanceId);be&&ce.set(J.instanceId,{instanceId:J.instanceId,catalogId:be.catalogId,pose:J});let Se=ue&&G.get(ue);if(Se&&ce.set("inspection",{instanceId:ue,catalogId:Se.catalogId,inspect:!0}),C=Se?ue:null,c.root.visible=!Se&&ee==="room",u.root.visible=!Se&&ee==="glade",h.visible=!Se,d.visible=!!Se,R.visible=!!(be||pe)&&!Se,R.visible)if(pe){let me=ee==="glade"?lp(pe.id):dp(pe.id);R.scale.set(me.width+.065,1,me.depth+.065),R.position.set(pe.x,(ee==="glade"?Ot.y:0)+.012,pe.z),R.rotation.y=pe.yaw,R.material.color.set(te?.valid?"#77ae87":"#d16b75")}else{let me=pp(be.catalogId,J),Ne=Ya(B,J);R.scale.set(2*me.half[0],1,2*me.half[1]),R.position.set(Ne.x,Ne.y+.008,Ne.z),R.rotation.y=Ne.yaw,R.material.color.set(K?.valid?"#77ae87":"#d16b75")}T.clear();for(let[me,Ne]of ce)T.set(me,Ne);for(let me of b.keys())(!T.has(me)||b.get(me).key!==tt(T.get(me)))&&Ke(me);let Te=new Set([...T.values()].map(tt));for(let[me,Ne]of p)Te.has(me)||(Ne.controller.abort(),Ne.model&&ki(Ne.model),p.delete(me));for(let me of U.keys())Te.has(me)||U.delete(me);for(let me of Te)gt(me);for(let[me,Ne]of T)Fe(me,Ne);w()}function Ae(x,F){let J=i.getBoundingClientRect();m.set((x-J.left)/J.width*2-1,-((F-J.top)/J.height)*2+1),f.updateMatrixWorld(),g.setFromCamera(m,f)}function W(x,F,J){Ae(x,F);let K=zu(B,J),ue=new dn(new Y(0,1,0),-K.y),pe=new Y;return g.ray.intersectPlane(ue,pe)?fp(K,pe.x,pe.z):null}function qe(x){let F=x.supportId?Ya(B,x):{x:x.x,y:ee==="glade"?Ot.y:0,z:x.z},J=i.getBoundingClientRect();f.updateMatrixWorld();let K=new Y(F.x,F.y,F.z).project(f);return{x:J.left+(K.x+1)*J.width/2,y:J.top+(1-K.y)*J.height/2}}function _e(x,F){Ae(x,F);let J=new Y;return g.ray.intersectPlane(new dn(new Y(0,1,0),ee==="glade"?-Ot.y:0),J)?{x:J.x,z:J.z}:null}function $e(x,F){Ae(x,F),(ee==="glade"?u.root:c.root).updateMatrixWorld(!0);let K=g.intersectObjects([...(ee==="glade"?u.decor:c.furnishings).values()],!0)[0]?.object;for(;K&&!K.userData.furnitureId;)K=K.parent;return K?.userData.furnitureId||null}function ve(x,F){if(C)return null;Ae(x,F);let J=g.intersectObjects([...b.entries()].filter(([ue])=>ue!=="inspection").map(([,ue])=>ue.root),!0).find(ue=>ue.object.geometry!==de);if(!J)return null;let K=J.object;for(;K&&!K.userData.instanceId;)K=K.parent;return K?.userData.instanceId||null}function xt(x,F){return Ae(x,F),ee==="room"&&g.intersectObject(c.cabinet,!0).length>0}function Oe(){u.root.updateWorldMatrix(!0,!0);let x=new Ft().setFromObject(u.support,!0),F=x.getSize(new Y),J=[-Ot.width/2,Ot.y,-Ot.depth/2],K=[Ot.width/2,Ot.y+Ot.height,Ot.depth/2],ue=0;return u.scenery.traverse(pe=>{if(!pe.isMesh||pe===u.support)return;let te=new Ft().setFromObject(pe,!0),re=te.min.toArray(),xe=te.max.toArray();J.every((G,ce)=>Math.min(K[ce],xe[ce])-Math.max(G,re[ce])>1e-5)&&ue++}),{width:F.x,depth:F.z,top:x.max.y,intrusions:ue,decor:[...u.decor].map(([pe,te])=>{let re=te.position.clone(),xe=te.quaternion.clone();te.position.set(0,0,0),te.quaternion.identity(),te.updateWorldMatrix(!0,!0);try{let G=new Ft().setFromObject(te,!0);return{id:pe,min:G.min.toArray(),max:G.max.toArray()}}finally{te.position.copy(re),te.quaternion.copy(xe),te.updateWorldMatrix(!0,!0)}})}}function He(){if(E||X||U.size||v||C||R.visible)throw Error("PHOTO_NOT_READY");c.walls(f,y),t.render(n,f);let x=i.toDataURL("image/png");if(!x.startsWith("data:image/png;base64,")||x.length<200)throw Error("PHOTO_FAILED");return x}let D=()=>{document.hidden?(S&&cancelAnimationFrame(S),S=0,v&&ge(y,M,!0)):w()};return document.addEventListener("visibilitychange",D),ye(),{sync:Ee,setZone:le,setFocus:ge,capturePNG:He,measureGlade:Oe,projectSupport:W,projectFloor:_e,pickFurniture:$e,screenPoint:qe,pick:ve,pickCabinet:xt,lock(x){A=!!x,_.enabled=!A&&!v},retry(){if(U.clear(),Re){let x=O;O="standard",j(x)}for(let x of new Set([...T.values()].map(tt)))gt(x);w()},stats(){return{zone:ee,focus:y,focusSupport:M,settling:!!v,inspectId:C,pending:X,errors:U.size+(Re?1:0),cabinetTheme:O,cabinetReady:!!he||O==="standard",templates:[...p].filter(([,x])=>x.model).map(([x])=>x),rootIds:[...b.keys()].filter(x=>x!=="inspection"),placedCount:N,triangles:t.info.render.triangles,geometries:t.info.memory.geometries,textures:t.info.memory.textures,camera:f.position.toArray(),poses:[...b].filter(([x])=>x!=="inspection").map(([x,F])=>({id:x,x:F.root.position.x,y:F.root.position.y,z:F.root.position.z,yaw:F.root.rotation.y})),furniture:[...c.furnishings].map(([x,F])=>({id:x,x:F.position.x,z:F.position.z,yaw:F.rotation.y})),style:{...B.style},gladeStyle:{...B.gladeStyle},decor:[...u.decor].map(([x,F])=>({id:x,x:F.position.x,y:F.position.y,z:F.position.z,yaw:F.rotation.y})),buffer:[i.width,i.height]}},measureSupports(){return[...c.shelfMeshes].map(([x,F])=>{let J=Qs(x),K=c.furnishings.get(J.parentId),ue=K.position.clone(),pe=K.quaternion.clone();K.position.set(0,0,0),K.quaternion.identity(),K.updateWorldMatrix(!0,!0);try{let te=new Ft().setFromObject(F,!0),re=te.getSize(new Y),xe=[J.x-J.width/2,J.y,J.z-J.depth/2],G=[J.x+J.width/2,J.y+J.height,J.z+J.depth/2],ce=0;return K.traverse(oe=>{if(!oe.isMesh||oe===F)return;let be=new Ft().setFromObject(oe,!0),Se=be.min.toArray(),Te=be.max.toArray();xe.every((me,Ne)=>Math.min(G[Ne],Te[Ne])-Math.max(me,Se[Ne])>1e-5)&&ce++}),{id:x,width:re.x,depth:re.z,top:te.max.y,intrusions:ce}}finally{K.position.copy(ue),K.quaternion.copy(pe),K.updateWorldMatrix(!0,!0)}})},measureFurniture(){return[...c.furnishings].map(([x,F])=>{let J=F.position.clone(),K=F.quaternion.clone();F.position.set(0,0,0),F.quaternion.identity(),F.updateWorldMatrix(!0,!0);try{let ue=new Ft().setFromObject(F,!0);return{id:x,min:ue.min.toArray(),max:ue.max.toArray()}}finally{F.position.copy(J),F.quaternion.copy(K),F.updateWorldMatrix(!0,!0)}})},dispose(){if(!E){E=!0,ne?.abort(),Je.disconnect(),document.removeEventListener("visibilitychange",D),S&&cancelAnimationFrame(S),_.dispose();for(let x of b.keys())Ke(x);for(let x of p.values())x.controller.abort(),x.model&&ki(x.model);p.clear(),T.clear(),ki(c.root),ki(u.root),R.geometry.dispose(),R.material.dispose(),de.dispose(),Q.dispose(),V.dispose(),o.dispose(),t.dispose()}}}}var fe=i=>document.getElementById(i),cs=fe("canvas"),Kd={decor:"\u0423\u043A\u0440\u0430\u0448\u0435\u043D\u0438\u0435",common:"\u041E\u0431\u044B\u0447\u043D\u0430\u044F",rare:"\u0420\u0435\u0434\u043A\u0430\u044F",ultra:"\u0423\u043B\u044C\u0442\u0440\u0430\u0440\u0435\u0434\u043A\u0430\u044F",secret:"\u0421\u0435\u043A\u0440\u0435\u0442\u043D\u0430\u044F"},Wg={layout:null,owned:{source:null,items:[]}},Kr,ct,De=Wg,ft="browse",et=null,bt=null,Sn=null,Vi=!1,Ze=!1,jr="",Zr=0,Gi=!1,Nn=null,$n=null,ot=!1,rt="room",fa=()=>rt==="glade"?"glade":"overview",Xg=()=>rt==="glade"?"glade":"cabinet",Yg=()=>rt==="glade"?"glade-top":"floor",Zd=()=>rt==="glade"?[Qs(Ot.id)]:Ou.supports,qg=i=>De.layout?{room:"\u041D\u0430 \u043F\u043E\u043B\u043A\u0435",glade:"\u0412 \u0434\u0438\u043E\u0440\u0430\u043C\u0435",storage:"\u0412 \u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0438"}[up(De.layout,i)]:"\u0412 \u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0438",GE={FLOOR_BOUNDARY:"\u041C\u0435\u0431\u0435\u043B\u044C \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u0437\u0430 \u0433\u0440\u0430\u043D\u0438\u0446\u044B \u043A\u043E\u043C\u043D\u0430\u0442\u044B",FURNITURE_OVERLAP:"\u0417\u0434\u0435\u0441\u044C \u0443\u0436\u0435 \u0441\u0442\u043E\u0438\u0442 \u043C\u0435\u0431\u0435\u043B\u044C",INVALID_FURNITURE:"\u041D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E\u0435 \u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u043C\u0435\u0431\u0435\u043B\u0438",OUTSIDE_GLADE:"\u041F\u0440\u0435\u0434\u043C\u0435\u0442 \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u0437\u0430 \u043A\u0440\u0430\u0439 \u043F\u043E\u043B\u044F\u043D\u044B",DECOR_OVERLAP:"\u0417\u0434\u0435\u0441\u044C \u0443\u0436\u0435 \u0441\u0442\u043E\u0438\u0442 \u043C\u0438\u043D\u0438\u0430\u0442\u044E\u0440\u0430",DECOR_TOY_OVERLAP:"\u0418\u0433\u0440\u0443\u0448\u043A\u0430 \u0438 \u043C\u0438\u043D\u0438\u0430\u0442\u044E\u0440\u0430 \u043F\u0435\u0440\u0435\u0441\u0435\u043A\u0430\u044E\u0442\u0441\u044F",INVALID_DECOR:"\u041D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E\u0435 \u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u043C\u0438\u043D\u0438\u0430\u0442\u044E\u0440\u044B",INVALID_GLADE_STYLE:"\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0439 \u0432\u0430\u0440\u0438\u0430\u043D\u0442 \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u044F",PHOTO_NOT_READY:"\u0414\u043E\u0436\u0434\u0438\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0444\u0438\u0433\u0443\u0440\u043E\u043A \u0438 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u044F \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430",PHOTO_FAILED:"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0441\u043D\u0438\u043C\u043E\u043A",INVALID_STYLE:"\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0439 \u0432\u0430\u0440\u0438\u0430\u043D\u0442 \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u044F",OVERLAP:"\u0417\u0434\u0435\u0441\u044C \u0443\u0436\u0435 \u0441\u0442\u043E\u0438\u0442 \u0438\u0433\u0440\u0443\u0448\u043A\u0430",OUTSIDE_SUPPORT:"\u0418\u0433\u0440\u0443\u0448\u043A\u0430 \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u0437\u0430 \u043A\u0440\u0430\u0439 \u043F\u043E\u043B\u043A\u0438",UNOWNED_INSTANCE:"\u042D\u043A\u0437\u0435\u043C\u043F\u043B\u044F\u0440 \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435 \u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D",SOURCE_MISSING:"\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430. \u0420\u0430\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0430.",SOURCE_CHANGED:"\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0441\u044F. \u0420\u0430\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0430 \u0434\u043B\u044F \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F.",SOURCE_ROLLBACK:"\u0412\u0435\u0440\u0441\u0438\u044F \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 \u0441\u0442\u0430\u0440\u0435\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u043E\u0439 \u0440\u0430\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438.",STALE_LAYOUT:"\u0420\u0430\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0430 \u0432 \u0434\u0440\u0443\u0433\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0435. \u041E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u043E.",OWNERSHIP_INVALID:"\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0430 \u0438\u043B\u0438 \u043D\u0435\u0441\u043E\u0432\u043C\u0435\u0441\u0442\u0438\u043C\u0430.",RESTORE_REQUIRES_EMPTY_DB:"\u0418\u043C\u043F\u043E\u0440\u0442 \u043D\u0435 \u0437\u0430\u043C\u0435\u043D\u044F\u0435\u0442 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u044E\u0449\u0443\u044E \u0440\u0430\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0443."},Jr=i=>GE[i?.message||i]||"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u044C \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435. \u041F\u043E\u0432\u0442\u043E\u0440\u0438 \u043F\u043E\u043F\u044B\u0442\u043A\u0443.";var Kl=()=>et&&De.layout?Lu(De.layout,De.owned,et):null,Zl=()=>bt&&De.layout?(rt==="glade"?op:rp)(De.layout,De.owned,bt):null,Qd=i=>De.layout?.placements.find(e=>e.instanceId===i),Ht=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t!==void 0&&(n.textContent=t),n};function Kg(){if(Gi||!ct)return;let i=ct.stats();fe("retry").hidden=i.errors===0||ot,fe("status").textContent=ot?"\u0420\u0430\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430":i.errors?"\u041C\u043E\u0434\u0435\u043B\u044C \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0430\u0441\u044C; \u0438\u0433\u0440\u0443\u0448\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0430":i.pending?"\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u0444\u0438\u0433\u0443\u0440\u043A\u0438\u2026":et||bt?"\u041F\u043E\u0437\u0438\u0446\u0438\u044F \u043D\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0430":ft==="inspect"?"\u041F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0439 \u0438 \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0439":De.owned.items.length||rt==="glade"?"":"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0436\u0434\u0451\u0442 \u043F\u0435\u0440\u0432\u044B\u0435 \u0438\u0433\u0440\u0443\u0448\u043A\u0438",ft==="photo"&&Bt("photo-save",Ze||ot||!!i.pending||!!i.errors||!!i.settling)}function ef(){ct&&(ct.sync({owned:De.owned,layout:De.layout,draft:et,verdict:Kl(),inspection:Sn,furnitureDraft:bt,furnitureVerdict:Zl(),displayTheme:De.displayTheme??"standard"}),Kg())}function Bt(i,e){fe(i).disabled=!!e}function Zg(){let i=et?.instanceId||"",e=fe("instance"),t=JSON.stringify([De.owned.source?.sessionId,De.owned.source?.revision,De.layout?.revision,De.owned.items.length,rt]);if(fe("support").dataset.zone!==rt){fe("support").replaceChildren();for(let n of Zd()){let s=Ht("option",null,n.name);s.value=n.id,fe("support").append(s)}fe("support").dataset.zone=rt}if(e.dataset.signature!==t){e.replaceChildren(Ht("option",null,"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0438\u0433\u0440\u0443\u0448\u043A\u0443")),e.options[0].value="";for(let n of ho(De.owned,De.layout).cards)for(let[s,r]of n.copies.entries()){if(r.placeable===!1)continue;let o=Ht("option",null,n.name+" \xB7 "+(s+1)+" \xB7 "+qg(r.instanceId));o.value=r.instanceId,e.append(o)}e.dataset.signature=t}if(e.value=i,fe("pose-tools").hidden=!et,fe("editor-hint").hidden=!!et,Bt("instance",Ze||ot||!De.owned.items.length),Bt("auto",Ze||ot||!!et||!De.owned.items.length),Bt("editor-done",Ze),et){let n=Kl();fe("support").value=et.supportId;let s=Qs(et.supportId);fe("pos-x").min=String(-s.width/2),fe("pos-x").max=String(s.width/2),fe("pos-z").min=String(-s.depth/2),fe("pos-z").max=String(s.depth/2),fe("pos-x").value=String(et.x),fe("pos-z").value=String(et.z),fe("snap").setAttribute("aria-pressed",String(Vi)),fe("verdict").dataset.valid=String(!!n?.valid),fe("verdict").textContent=n?.valid?"\u041C\u043E\u0436\u043D\u043E \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C":Jr(n?.reason);for(let r of["support","pos-x","pos-z","rotate","snap","cancel"])Bt(r,Ze||ot);Bt("confirm",Ze||ot||!n?.valid),Bt("store-toy",Ze||ot||!Qd(et.instanceId))}}function jg(){let i=fe("furniture-select");if(i.dataset.zone!==rt){i.replaceChildren(Ht("option",null,"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u043F\u0440\u0435\u0434\u043C\u0435\u0442")),i.options[0].value="";for(let n of rt==="glade"?cp:hp){let s=Ht("option",null,n.name);s.value=n.id,i.append(s)}i.dataset.zone=rt}if(fe("furniture-title").textContent=rt==="glade"?"\u041C\u0438\u043D\u0438\u0430\u0442\u044E\u0440\u044B":"\u041F\u0435\u0440\u0435\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u043C\u0435\u0431\u0435\u043B\u0438",fe("floor-x").min=String(rt==="glade"?-Ot.width/2:-1.7),fe("floor-x").max=String(rt==="glade"?Ot.width/2:1.76),fe("floor-z").min=String(rt==="glade"?-Ot.depth/2:-1.36),fe("floor-z").max=String(rt==="glade"?Ot.depth/2:1.46),fe("furniture-select").value=bt?.id||"",fe("furniture-tools").hidden=!bt,Bt("furniture-select",Ze||ot||!De.layout),Bt("furniture-done",Ze),!bt)return;fe("floor-x").value=String(bt.x),fe("floor-z").value=String(bt.z);let e=Zl();fe("furniture-verdict").dataset.valid=String(!!e?.valid),fe("furniture-verdict").textContent=e?.valid?"\u041C\u043E\u0436\u043D\u043E \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C":Jr(e?.reason);let t=rt==="glade"?0:De.layout.placements.filter(n=>Qs(n.supportId).parentId===bt.id).length;fe("contents-count").textContent=rt==="glade"?"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u0430\u044F \u0440\u0430\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430":t?"\u0418\u0433\u0440\u0443\u0448\u0435\u043A \u043D\u0430 \u043C\u0435\u0431\u0435\u043B\u0438: "+t+" \xB7 \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0430\u044E\u0442\u0441\u044F \u0432\u043C\u0435\u0441\u0442\u0435":"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u043E",fe("furniture-snap").setAttribute("aria-pressed",String(Vi));for(let n of["floor-x","floor-z","furniture-rotate","furniture-snap","furniture-cancel"])Bt(n,Ze||ot);Bt("furniture-confirm",Ze||ot||!e?.valid)}function HE(){let i=fe("display-theme"),e=De.displayThemes??[];if(!i)return;fe("display-theme-choice").hidden=rt!=="room"||e.length<2;let t=JSON.stringify(e);i.dataset.signature!==t&&(i.replaceChildren(...e.map(n=>{let s=Ht("option",null,n.name);return s.value=n.id,s})),i.dataset.signature=t),i.value=De.displayTheme??"standard",i.disabled=Ze||ot}function jd(){HE(),fe("room-styles").hidden=rt!=="room",fe("glade-styles").hidden=rt!=="glade";for(let i of Object.keys(Uu))fe("style-"+i).value=De.layout?.style[i]||"",Bt("style-"+i,Ze||ot||!De.layout);for(let i of Object.keys(Du))fe("glade-"+i).value=De.layout?.gladeStyle[i]||"",Bt("glade-"+i,Ze||ot||!De.layout)}function kt(){if(Gi)return;let i=ho(De.owned,De.layout);fe("unique").textContent=i.unique+"/"+i.totalTypes,fe("copies").textContent="\u0418\u0433\u0440\u0443\u0448\u043A\u0438: "+i.totalCopies;let e=(De.layout?.placements||[]).filter(t=>t.supportId===Ot.id).length;if(fe("placed-count").textContent="\u041D\u0430 \u043F\u043E\u043B\u043A\u0430\u0445: "+(i.displayed-e)+" \xB7 \u0412 \u043B\u0435\u0441\u0443: "+e,fe("hint").textContent=ot?"\u0421\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u0430\u044F \u0440\u0430\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u0437\u0430\u0449\u0438\u0449\u0435\u043D\u0430. \u041E\u0442\u043A\u0440\u043E\u0439 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u0434\u043B\u044F \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F.":rt==="glade"?"\u0421\u043E\u0437\u0434\u0430\u0439 \u0441\u0432\u043E\u0439 \u043B\u0435\u0441\u043D\u043E\u0439 \u0443\u0433\u043E\u043B\u043E\u043A \u0438\u0437 \u0438\u0433\u0440\u0443\u0448\u0435\u043A \u0438 \u043C\u0438\u043D\u0438\u0430\u0442\u044E\u0440.":i.totalCopies?"\u041A\u043E\u0441\u043D\u0438\u0441\u044C \u0438\u0433\u0440\u0443\u0448\u043A\u0438 \u0434\u043B\u044F \u043E\u0441\u043C\u043E\u0442\u0440\u0430 \u0438\u043B\u0438 \u0432\u0438\u0442\u0440\u0438\u043D\u044B \u0434\u043B\u044F \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0435\u043D\u0438\u044F.":"\u041E\u0442\u043A\u0440\u043E\u0439 \u043A\u043E\u0440\u043E\u0431\u043E\u0447\u043A\u0438, \u0447\u0442\u043E\u0431\u044B \u043D\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u044C \u0433\u0430\u043B\u0435\u0440\u0435\u044E.",fe("browse").hidden=ft!=="browse",fe("editor").hidden=ft!=="arrange",fe("inspect").hidden=ft!=="inspect",fe("furniture-editor").hidden=ft!=="furniture",fe("photo-panel").hidden=ft!=="photo",fe("home").setAttribute("aria-pressed",String(rt==="room")),fe("glade").setAttribute("aria-pressed",String(rt==="glade")),fe("furniture").textContent=rt==="glade"?"\u041C\u0438\u043D\u0438\u0430\u0442\u044E\u0440\u044B":"\u041C\u0435\u0431\u0435\u043B\u044C",fe("focus").hidden=ft==="inspect"||ft==="furniture"||ft==="photo",fe("focus").textContent=rt==="glade"?ct?.stats().focus==="glade-top"?"\u041E\u0431\u0449\u0438\u0439 \u0432\u0438\u0434":"\u0421\u0432\u0435\u0440\u0445\u0443":ct?.stats().focus==="overview"?"\u041A \u0432\u0438\u0442\u0440\u0438\u043D\u0435":"\u0412\u0441\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430",fe("scene-label").textContent=ft==="inspect"?"\u041E\u0441\u043C\u043E\u0442\u0440":ft==="photo"?"\u0424\u043E\u0442\u043E\u0440\u0435\u0436\u0438\u043C":ft==="arrange"?"\u041E\u0431\u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E":ft==="furniture"?rt==="glade"?"\u041C\u0438\u043D\u0438\u0430\u0442\u044E\u0440\u044B":"\u041C\u0435\u0431\u0435\u043B\u044C":rt==="glade"?"\u041B\u0435\u0441\u043D\u043E\u0439 \u0443\u0433\u043E\u043B\u043E\u043A":"\u0413\u0430\u043B\u0435\u0440\u0435\u044F 01",fe("error").hidden=!jr,fe("error").textContent=jr,Bt("arrange",Ze||ot||!De.layout||!De.owned.items.length),Bt("furniture",Ze||ot||!De.layout),Bt("style",Ze||ot||!De.layout),Bt("album",Ze||ot),Bt("browse-album",Ze||ot),Bt("photo",Ze||ot||!De.layout),Bt("photo-style",Ze||ot||!De.layout),Bt("home",Ze),Bt("glade",Ze),ft==="arrange"&&Zg(),ft==="furniture"&&jg(),jd(),ft==="inspect"){let t=i.cards.find(n=>n.copies.some(s=>s.instanceId===Sn));fe("inspect-name").textContent=t?.name||"",fe("inspect-meta").textContent=(Kd[t?.rarity]||"")+" \xB7 "+(t?.material||""),fe("inspect-description").textContent=t?.description||""}ef()}function da(){let i=$n?.id;$n=null,Nn=null,i!==void 0&&cs.hasPointerCapture(i)&&cs.releasePointerCapture(i),ct?.lock(!1)}function an(){da(),et=null,bt=null}function Yl(){Ze||(an(),Sn=null,ft="browse",ct?.setFocus(fa()),kt())}function kg(i){Ze||(an(),Sn=null,ft="browse",rt=i,ct?.setZone(i),ct?.setFocus(fa(),null,!0),kt())}function WE(){Ze||ot||!De.layout||(an(),Sn=null,ft="photo",fe("photo-status").textContent="\u041F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0439 \u0438 \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0439 \u0441\u0446\u0435\u043D\u0443. \u0412 \u043A\u0430\u0434\u0440\u0435 \u0442\u043E\u043B\u044C\u043A\u043E 3D-\u043C\u0438\u0440.",ct.setFocus(fa(),null,!0),kt())}function XE(){Ze||ot||!De.layout||!De.owned.items.length||(an(),Sn=null,ft="arrange",ct.setFocus(Xg()),kt())}function YE(){Ze||ot||!De.layout||(an(),Sn=null,ft="furniture",ct.setFocus(Yg()),kt())}function Vg(i){if(Ze||ot||!De.layout)return;let e=(rt==="glade"?De.layout.decor:De.layout.furniture).find(t=>t.id===i);e&&(an(),Sn=null,ft="furniture",bt={...e},ct.setFocus(Yg()),kt())}function qr(i){!bt||Ze||(bt={...bt,...i},jg(),ef())}function Jd(i){if(Ze||ot||!De.layout||!De.owned.items.some(n=>n.instanceId===i))return;an(),Sn=null,ft="arrange";let e=Qd(i),t=e&&e.supportId===Ot.id==(rt==="glade");if(et=t?{...e}:{instanceId:i,supportId:Zd()[0].id,x:0,z:rt==="glade"?.1:0,yaw:e?.yaw??0},!t)e:for(let n of Zd())for(let[s,r]of rt==="glade"?[[0,.1],[-.52,-.12],[.52,-.12],[-.52,.34],[0,.34],[.52,.34]]:n.parentId==="cabinet"?Ou.autoAnchors:[[0,0]]){let o={...et,supportId:n.id,x:s,z:r};if(Lu(De.layout,De.owned,o).valid){et=o;break e}}ct.setFocus("shelf",et.supportId),kt()}function Hs(i,e=!1){!et||Ze||(et={...et,...i},e&&ct.setFocus("shelf",et.supportId),Zg(),ef())}function Jg(i){Ze||ot||!De.owned.items.some(e=>e.instanceId===i)||(an(),ft="inspect",Sn=i,ct.setFocus("inspect"),kt())}function tf(i){ot=!0,jr=Jr(i),an(),Sn=null,ft="browse",De=Wg,ct?.setFocus(fa(),null,!0),kt()}async function Gg(){if(Ze||Gi||document.hidden)return;let i=++Zr;try{let e=await Kr.getState();if(Gi||Ze||i!==Zr)return;let t=e.layout?.revision!==De.layout?.revision||e.owned.source?.sessionId!==De.owned.source?.sessionId;De=e,ot=!1,jr="",t&&(et||bt)&&an(),Sn&&!De.owned.items.some(n=>n.instanceId===Sn)&&(Sn=null,ft="browse",ct.setFocus(fa())),kt()}catch(e){!Gi&&!Ze&&i===Zr&&tf(e)}}async function Ws(i){if(Ze||ot||!De.layout)return;let e=De.layout;Ze=!0,Zr++,jr="",kt();try{let t=await Kr.commit(i,e.revision,e.source?.sessionId??null,De.owned.source?.revision);if(Gi)return;De=t,an(),i.type==="auto"&&ct.setFocus(Xg())}catch(t){if(Gi)return;jr=Jr(t),an();try{De=await Kr.getState(),ot=!1}catch(n){tf(n)}}finally{Gi||(Ze=!1,kt())}}var $g=new WeakMap,ql=!1;document.addEventListener("pointerdown",()=>{ql=!1},!0);document.addEventListener("click",i=>{!ql||!(i.detail>0||["touch","pen","mouse"].includes(i.pointerType)||i.sourceCapabilities?.firesTouchEvents)||(ql=!1,i.preventDefault(),i.stopImmediatePropagation())},!0);var Hg=()=>JSON.stringify([rt,ft,Sn,et,bt,De.layout?.revision,De.owned.source?.sessionId,De.owned.source?.revision,ot,fe("album-sheet").open,fe("backup-sheet").open,fe("style-sheet").open]);function $d(i,e){let t={press:null,suppressPointerClick:!1};$g.set(i,t),i.onclick=null;let n=()=>!document.hidden&&!Ze&&!i.disabled&&!i.hidden&&i.isConnected&&i.getClientRects().length>0;t.cancel=()=>{let s=t.press;t.press=null,s&&(t.suppressPointerClick=!0,i.hasPointerCapture(s.id)&&i.releasePointerCapture(s.id))},i.addEventListener("pointerdown",s=>{s.button!==0||t.press||(t.suppressPointerClick=!0,n()&&((s.pointerType==="touch"||s.pointerType==="pen")&&s.preventDefault(),t.press={id:s.pointerId,x:s.clientX,y:s.clientY,key:Hg()},i.setPointerCapture(s.pointerId)))}),i.addEventListener("pointerup",s=>{if(t.press?.id!==s.pointerId)return;let r=t.press;t.cancel(),s.preventDefault();let o=i.getBoundingClientRect();n()&&r.key===Hg()&&Math.hypot(s.clientX-r.x,s.clientY-r.y)<=18&&s.clientX>=o.left&&s.clientX<=o.right&&s.clientY>=o.top&&s.clientY<=o.bottom&&(ql=!0,e())});for(let s of["pointercancel","lostpointercapture"])i.addEventListener(s,r=>{t.press?.id===r.pointerId&&t.cancel()});i.addEventListener("click",s=>{if(n()){if(s.detail>0||["touch","pen","mouse"].includes(s.pointerType)){s.preventDefault();return}e()}})}function Qg(){for(let i of document.querySelectorAll("button"))$g.get(i)?.cancel()}var ha="all";function e0(){let i=ho(De.owned,De.layout),e=fe("album-series"),t=i.series??[];fe("album-series-choice").hidden=t.length<2;let n=[{seriesId:"all",name:"\u0412\u0441\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438"},...t],s=JSON.stringify(n.map(a=>[a.seriesId,a.name]));e.dataset.signature!==s&&(e.replaceChildren(...n.map(a=>{let l=Ht("option",null,a.name);return l.value=a.seriesId,l})),e.dataset.signature=s),n.some(a=>a.seriesId===ha)||(ha="all"),e.value=ha,e.onchange=()=>{ha=e.value,e0()};let r=t.find(a=>a.seriesId===ha)??i,o=fe("cards");o.replaceChildren(),fe("album-summary").textContent=r.unique+" \u0438\u0437 "+r.totalTypes+" \u0432\u0438\u0434\u043E\u0432 \xB7 "+r.totalCopies+" \u044D\u043A\u0437\u0435\u043C\u043F\u043B\u044F\u0440\u043E\u0432";for(let a of r.cards){let l=Ht("article","toy-card"+(a.discovered?"":" locked"));if(l.dataset.discovered=String(a.discovered),!a.discovered)l.append(Ht("div","lock","\u2727"),Ht("strong",null,a.name),Ht("small",null,Kd[a.rarity]));else{let c=Ht("img");c.alt=a.name,c.loading="lazy",a.preview!==null&&(c.src="./assets/"+(a.preview??"previews/"+a.assetId+"-v"+a.assetVersion+"-r2.png")),a.preview!==null&&l.append(c),l.append(Ht("strong",null,a.name),Ht("small",null,Kd[a.rarity]+" \xB7 "+a.copies.length+" \u044D\u043A\u0437."));for(let[u,h]of a.copies.entries()){let d=Ht("div","copy-row");d.append(Ht("span",null,"\u2116"+(u+1)+" \xB7 "+qg(h.instanceId)));let f=Ht("div","copy-actions"),_=Ht("button",null,h.placed?"\u041F\u0435\u0440\u0435\u043C\u0435\u0441\u0442\u0438\u0442\u044C":"\u0420\u0430\u0437\u043C\u0435\u0441\u0442\u0438\u0442\u044C"),g=Ht("button",null,"\u041E\u0441\u043C\u043E\u0442\u0440");_.disabled=g.disabled=h.placeable===!1,_.dataset.place=h.instanceId,g.dataset.inspect=h.instanceId,$d(_,()=>{fe("album-sheet").close(),Jd(h.instanceId)}),$d(g,()=>{fe("album-sheet").close(),Jg(h.instanceId)}),f.append(_,g),d.append(f),l.append(d)}}o.append(l)}}function qE(){Ze||ot||(e0(),fe("album-sheet").showModal())}function KE(i,e){let t=URL.createObjectURL(i),n=Ht("a");n.href=t,n.download=e,document.body.append(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(t),4e3)}function ZE(){try{let i=ct.capturePNG(),e=Uint8Array.from(atob(i.slice(22)),t=>t.charCodeAt(0));KE(new Blob([e],{type:"image/png"}),"gachabox-"+rt+"-"+Date.now()+".png"),fe("photo-status").textContent="PNG \u043F\u0435\u0440\u0435\u0434\u0430\u043D \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0443 \u0434\u043B\u044F \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F."}catch(i){fe("photo-status").textContent=Jr(i)}}function jE(){let i=fe("display-theme");i&&(i.onchange=()=>{Ws({type:"display-theme",seriesId:i.value})}),fe("home").onclick=()=>kg("room"),fe("glade").onclick=()=>kg("glade"),fe("arrange").onclick=XE,fe("photo").onclick=WE,fe("photo-back").onclick=Yl,fe("photo-save").onclick=ZE,fe("photo-frame").onclick=()=>{let n=ct.stats().focus,s=rt==="glade"?n==="glade-top"?"glade":"glade-top":n==="overview"?"cabinet":"overview";ct.setFocus(s,null,!0),kt()},fe("photo-style").onclick=()=>{!Ze&&!ot&&De.layout&&(jd(),fe("style-sheet").showModal())},fe("album").onclick=fe("browse-album").onclick=qE,fe("album-close").onclick=()=>fe("album-sheet").close(),fe("editor-done").onclick=Yl,fe("inspect-back").onclick=Yl,fe("focus").onclick=()=>{if(Ze)return;let n=ct.stats().focus,s=rt==="glade"?n==="glade-top"?"glade":"glade-top":n==="overview"?"cabinet":"overview";ct.setFocus(s),kt()},fe("instance").onchange=()=>{let n=fe("instance").value;n?Jd(n):(an(),kt())},fe("support").onchange=()=>Hs({supportId:fe("support").value},!0),fe("pos-x").oninput=()=>Hs({x:Number(fe("pos-x").value)}),fe("pos-z").oninput=()=>Hs({z:Number(fe("pos-z").value)}),fe("rotate").onclick=()=>{et&&Hs({yaw:Bu(et.yaw+Math.PI/12)})},fe("snap").onclick=()=>{if(Vi=!Vi,et){let n=Vi?{x:Math.round(et.x/.05)*.05,z:Math.round(et.z/.05)*.05}:{};Hs(n)}},fe("confirm").onclick=()=>{et&&Kl()?.valid&&Ws({type:"place",...et})},fe("cancel").onclick=()=>{an(),kt()},fe("store-toy").onclick=()=>{et&&Qd(et.instanceId)&&Ws({type:"store",instanceId:et.instanceId})},fe("auto").onclick=()=>{et||Ws({type:"auto",target:rt})},fe("retry").onclick=()=>ct.retry(),fe("furniture").onclick=YE,fe("furniture-done").onclick=Yl,fe("furniture-select").onchange=()=>{let n=fe("furniture-select").value;n?Vg(n):(an(),kt())},fe("floor-x").oninput=()=>qr({x:Number(fe("floor-x").value)}),fe("floor-z").oninput=()=>qr({z:Number(fe("floor-z").value)}),fe("furniture-rotate").onclick=()=>{bt&&qr({yaw:Bu(bt.yaw+Math.PI/12)})},fe("furniture-snap").onclick=()=>{Vi=!Vi,bt&&qr(Vi?{x:Math.round(bt.x/.05)*.05,z:Math.round(bt.z/.05)*.05}:{})},fe("furniture-confirm").onclick=()=>{Zl()?.valid&&Ws({type:rt==="glade"?"decor":"furniture",...bt})},fe("furniture-cancel").onclick=()=>{an(),kt()},fe("style").onclick=()=>{!Ze&&!ot&&De.layout&&(jd(),fe("style-sheet").showModal())},fe("style-close").onclick=()=>fe("style-sheet").close();for(let n of Object.keys(Uu))fe("style-"+n).onchange=()=>{let s=fe("style-"+n).value;!Ze&&!ot&&De.layout&&Ws({type:"style",key:n,value:s})};for(let n of Object.keys(Du))fe("glade-"+n).onchange=()=>{let s=fe("glade-"+n).value;!Ze&&!ot&&De.layout&&Ws({type:"glade-style",key:n,value:s})};function e(n){let s=$n?.kind==="furniture"?ct.projectFloor(n.clientX,n.clientY):et?ct.projectSupport(n.clientX,n.clientY,et.supportId):null;if(!s||![s.x,s.z].every(Number.isFinite))return;let r=a=>Vi?Math.round(a/.05)*.05:Math.round(a*1e3)/1e3,o={x:Math.max(-2,Math.min(2,r(s.x))),z:Math.max(-2,Math.min(2,r(s.z)))};$n?.kind==="furniture"?qr(o):Hs(o)}cs.addEventListener("pointerdown",n=>{if(!(Ze||ot||document.hidden||n.button!==0||fe("album-sheet").open||fe("backup-sheet").open||fe("style-sheet").open)){if(ft==="arrange"&&et||ft==="furniture"&&bt){if(n.preventDefault(),n.stopImmediatePropagation(),$n)return;$n={id:n.pointerId,kind:ft==="furniture"?"furniture":"toy",previous:{...ft==="furniture"?bt:et}},ct.lock(!0),cs.setPointerCapture(n.pointerId),e(n);return}Nn?Nn.moved=!0:Nn={id:n.pointerId,x:n.clientX,y:n.clientY,moved:!1}}},{capture:!0}),cs.addEventListener("pointermove",n=>{$n?.id===n.pointerId&&(et||bt)?(n.preventDefault(),n.stopImmediatePropagation(),e(n)):Nn?.id===n.pointerId&&Math.hypot(n.clientX-Nn.x,n.clientY-Nn.y)>7&&(Nn.moved=!0)},{capture:!0}),cs.addEventListener("pointerup",n=>{if($n?.id===n.pointerId){n.preventDefault(),n.stopImmediatePropagation(),(et||bt)&&e(n),da();return}if(Nn?.id!==n.pointerId)return;let s=Nn;if(Nn=null,s.moved||Math.hypot(n.clientX-s.x,n.clientY-s.y)>7||Ze||ot||ft==="inspect"||ft==="photo")return;if(ft==="furniture"){let o=ct.pickFurniture(n.clientX,n.clientY);o&&Vg(o);return}let r=ct.pick(n.clientX,n.clientY);r?ft==="arrange"?Jd(r):Jg(r):ft==="browse"&&ct.pickCabinet(n.clientX,n.clientY)&&(ct.setFocus("cabinet"),kt())});for(let n of["pointercancel","lostpointercapture"])cs.addEventListener(n,s=>{if($n?.id===s.pointerId){let r=$n.previous,o=$n.kind;da(),o==="furniture"&&bt?qr(r):et&&Hs(r)}Nn?.id===s.pointerId&&(Nn=null)});document.addEventListener("contextmenu",n=>n.preventDefault());let t=()=>{Zr++,Qg(),et||bt?(an(),kt()):da()};document.addEventListener("visibilitychange",()=>{document.hidden?t():Gg()}),window.addEventListener("blur",t),window.addEventListener("focus",Gg),fe("backup").onclick=()=>Wa("index.html");for(let n of document.querySelectorAll("button")){let s=n.onclick;typeof s=="function"&&$d(n,()=>s.call(n))}}async function JE(){try{if(Kr=await ap(),Xa())return;ct=zg(cs,Kg),Jf({canLeave:()=>!Ze,stop:()=>{Gi=!0,Zr++,Qg(),da(),ct?.dispose(),Kr?.close()}}),jE();try{De=await Kr.getState()}catch(i){tf(i)}kt(),ep(),window.galleryState=()=>({zone:rt,mode:ft,busy:Ze,stale:ot,draft:et?{...et}:null,verdict:Kl(),furnitureDraft:bt?{...bt}:null,furnitureVerdict:Zl(),owned:structuredClone(De.owned),layout:structuredClone(De.layout),album:ho(De.owned,De.layout),visual:ct.stats(),supports:ct.measureSupports(),furnitureBounds:ct.measureFurniture(),gladeBounds:ct.measureGlade()}),window.galleryScreenPoint=i=>ct.screenPoint(i)}catch(i){fe("status").textContent="\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0433\u0430\u043B\u0435\u0440\u0435\u044E",fe("error").hidden=!1,fe("error").textContent=Jr(i),tp(i)}}JE();
/*! For license information please see room.js.LEGAL.txt */
