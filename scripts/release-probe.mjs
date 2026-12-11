// Shared regression probe: exact same synthetic initial conditions for R6 and candidate.
export function probePerch(ClawRig){
 const r=new ClawRig('empty');try{
  r.phase='settle';r.elapsed=0;r.x=-1.08;r.z=0;r.y=2.08;r.radius=.55;r.aim={x:.4,z:0};r.pose(true);
  r.spawn({id:'perched',shape:'ball',size:[.16],position:[-.62,1.57+.0475+.16+.004,0],color:'#fff',density:1});
  r.eligible.add('perched');
  for(let i=0;i<500;i++)r.tick();
  const d=r.diagnostics();return {wins:d.wins,remaining:d.remaining,high:Object.entries(d.positions).filter(([,p])=>p.y>.85).map(([id,p])=>({id,y:p.y})),positions:d.positions};
 }finally{r.dispose();}
}
export function probeSweep(ClawRig){
 const out=[];
 for(const shape of ['ball','box'])for(const x of [-.12,0,.09,.16,.23])for(const z of [0,.10,-.10]){
  const r=new ClawRig('empty');try{
   r.spawn({id:'test',shape,size:shape==='ball'?[.23]:[.34,.33,.32],position:[.4+x,.35,z],color:'#fff',density:1});
   for(let i=0;i<100;i++)r.tick();
   r.drop();for(let i=0;i<800;i++)r.tick();
   const d=r.diagnostics(),y=d.positions.test?.y??null;
   out.push({shape,x,z,win:d.wins,y,hang:y!==null&&y>.85});
  }finally{r.dispose();}
 }
 return out;
}
