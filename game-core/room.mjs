// R3's geometry contract historically required box-shaped IDs. The mapping below
// exists only at the geometry boundary; neither persistent nor public game IDs
// are aliases. No lab file or storage namespace is modified.
import * as R3 from '../room-r3/core/placement.mjs';
import {albumView as labAlbum} from '../room/core/album.mjs';
import {SERIES_ID,CATALOG_VERSION} from '../forest-box/core.mjs';
const clone=structuredClone;
function bridge(s){
 const source={sessionId:'forest-geometry-'+s.profileId,seriesId:SERIES_ID,catalogVersion:CATALOG_VERSION,revision:s.revision};
 const ids=new Map(),reverse=new Map();
 const items=s.inventory.map((i,n)=>{
  const alias='toy:'+source.sessionId+':'+(n+1);
  ids.set(i.instanceId,alias);reverse.set(alias,i.instanceId);
  return {instanceId:alias,catalogId:i.catalogId,catalogVersion:i.catalogVersion};
 });
 const map=(m,id)=>{if(!m.has(id))throw Error('UNOWNED_INSTANCE');return m.get(id)};
 const identity={sessionId:s.profileId,seriesId:SERIES_ID,catalogVersion:CATALOG_VERSION};
 const internal={sessionId:source.sessionId,seriesId:SERIES_ID,catalogVersion:CATALOG_VERSION};
 const project=l=>{
  if(!l||!l.source||Object.keys(l.source).length!==3||Object.entries(identity).some(([k,v])=>l.source[k]!==v))throw Error('SOURCE_CHANGED');
  return {...clone(l),source:internal,placements:l.placements.map(p=>({...p,instanceId:map(ids,p.instanceId)}))};
 };
 const unproject=l=>({...clone(l),source:identity,placements:l.placements.map(p=>({...p,instanceId:map(reverse,p.instanceId)}))});
 return {owned:{source,items},project,unproject,ids,reverse,map,identity};
}
export function initialRoom(s){const b=bridge(s);return b.unproject(R3.readLayout(undefined,b.owned))}
export function validateRoom(s){const b=bridge(s);R3.validateLayout(b.project(s.layout),b.owned);return s.layout}
export function roomTransition(s,command){
 const b=bridge(s),l=b.project(s.layout);
 const c=Object.hasOwn(command,'instanceId')?{...command,instanceId:b.map(b.ids,command.instanceId)}:command;
 const next=R3.transition(l,b.owned,c);
 return next===l?s.layout:b.unproject(next);
}
export function roomView(s){
 const b=bridge(s),album=labAlbum(b.owned,b.project(s.layout));
 return {layout:clone(s.layout),owned:{source:{...b.identity,revision:s.revision},items:s.inventory.map(({instanceId,catalogId,catalogVersion})=>({instanceId,catalogId,catalogVersion}))},
 album:{...album,cards:album.cards.map(c=>({...c,copies:c.copies.map(i=>({...i,instanceId:b.map(b.reverse,i.instanceId)}))}))}};
}
