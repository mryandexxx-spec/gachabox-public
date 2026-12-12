"""Generate synthetic dense-pile calibration data on independently authored originals.
No external models. Not a new artistic or production baseline.
Usage: python neutral_fur.py BASE.glb OUTPUT_DIR fox|mossling
"""
import json,sys,hashlib,copy
from pathlib import Path
import numpy as np
from compact_fur import read,acc,put,export,compact,sha

def unit(a):return a/np.maximum(np.linalg.norm(a,axis=-1,keepdims=True),1e-12)
def make(base,out,kind):
 out.mkdir(exist_ok=True,parents=True);d,b=read(base);buf=bytearray(b)
 pr=next(m for m in d['meshes'] if m['name']=='cloth')['primitives'][0];a=pr['attributes'];p,n,c=[acc(d,b,a[k]) for k in ('POSITION','NORMAL','COLOR_0')];faces=acc(d,b,pr['indices']).reshape(-1,3)
 def mask(v):
  x,y,z=v.T
  if kind=='fox':
   # Exclude original face, scarf, front pocket, toe pads, inner ears.
   return ((z>.12)&(y>.80)&(y<1.38)&(abs(x)<.31))|((z>.055)&(y>.63)&(y<.85))|((z>.15)&(y<.49)&(abs(x+.13)<.17))|((y<.18)&(z>.24))|((y>1.31)&(z>.0)&(abs(x)>.24))|(y<.014)
  return ((z>.09)&(y>.72)&(y<1.28)&(abs(x)<.37))|((z>.18)&(y>.16)&(y<.65)&(abs(x)<.25))|((z>.12)&(y<.28)&(abs(x)>.13))|((y>1.12)&(z>.0)&(abs(x)>.38))|(y<.014)
 count=55000;rng=np.random.default_rng(20261212);tri=p[faces];area=np.linalg.norm(np.cross(tri[:,1]-tri[:,0],tri[:,2]-tri[:,0]),axis=1)*.5
 idx=faces[rng.choice(len(faces),count*6,p=area/area.sum())];bar=rng.random((len(idx),2));flip=bar.sum(1)>1;bar[flip]=1-bar[flip];bar=np.column_stack([1-bar.sum(1),bar]);roots=np.einsum('ni,nij->nj',bar,p[idx]);nor=unit(np.einsum('ni,nij->nj',bar,n[idx]));col=np.einsum('ni,nij->nj',bar,c[idx]);valid=~mask(roots);roots,nor,col=roots[valid],nor[valid],col[valid];k=len(roots)
 down=np.broadcast_to([0.,-1.,0.],(k,3));random=rng.normal(size=(k,3));direction=down+.38*random;guide=unit(direction-nor*np.sum(direction*nor,axis=1,keepdims=True));side=unit(np.cross(nor,guide));length=rng.uniform(.028,.065,(k,1))*np.where((roots[:,1]>.8)[:,None],1.25,1);width=rng.uniform(.0015,.0029,(k,1));lift=rng.uniform(.49,.72,(k,1));length*=np.clip((roots[:,1,None]-.016)/.07,.20,1)
 start=roots-nor*.0015;mid=roots+nor*length*lift*.66+guide*length*.38;tip=roots+nor*length*lift+guide*length*.85
 pv=np.stack([start-side*width,start+side*width,mid-side*width*.60,mid+side*width*.60,tip],axis=1);keep=np.flatnonzero(~mask(pv.reshape(-1,3)).reshape(k,5).any(1))[:count];assert len(keep)==count
 pv=pv[keep].reshape(-1,3);nn=np.repeat(nor[keep],5,axis=0);cc=np.clip(col[keep,None,:3]*rng.uniform(.91,1.10,(count,1,1))*np.array([.91,.91,1.04,1.04,1.19])[None,:,None],0,1).reshape(-1,3);rgba=np.column_stack([np.rint(cc*255),np.full(len(cc),255)]).astype('u1');ff=(np.arange(count)[:,None,None]*5+np.array([[0,2,1],[1,2,3],[2,4,3]])).reshape(-1,1)
 attrs=dict(POSITION=put(d,buf,pv,'VEC3',5126,34962),NORMAL=put(d,buf,nn,'VEC3',5126,34962),COLOR_0=put(d,buf,rgba,'VEC4',5121,34962,True));d['accessors'][attrs['POSITION']].update(min=pv.astype('f4').min(0).tolist(),max=pv.astype('f4').max(0).tolist());mi=len(d['materials']);d['materials'].append(dict(name='synthetic calibration long pile',doubleSided=True,pbrMetallicRoughness=dict(baseColorFactor=[1,1,1,1],metallicFactor=0,roughnessFactor=.98)));d['meshes'].append(dict(name='calibration pile',primitives=[dict(attributes=attrs,indices=put(d,buf,ff,'SCALAR',5125,34963),material=mi)]));d['nodes'].append(dict(name='calibration pile',mesh=len(d['meshes'])-1));d['scenes'][0]['nodes'].append(len(d['nodes'])-1);assert bytes(buf[:len(b)])==b
 full=export(d,buf,out/'reference.glb');full.update(fibres=count);c=compact(base,out/'reference.glb',out/'compact.glb','full');m=compact(base,out/'reference.glb',out/'mobile.glb','mobile');(out/'base.glb').write_bytes(Path(base).read_bytes());bd,_=read(base);from compact_fur import triangle_count;records=[dict(id='base',file='base.glb',bytes=Path(base).stat().st_size,sha256=sha(Path(base).read_bytes()),triangles=triangle_count(bd),fibres=0),dict(id='reference',**full),dict(id='compact',**c),dict(id='mobile',**m)];(out/'manifest.json').write_text(json.dumps(records,indent=2)+'\n');print(json.dumps(records,indent=2))
if __name__=='__main__':make(Path(sys.argv[1]),Path(sys.argv[2]),sys.argv[3])
