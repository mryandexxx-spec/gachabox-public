"""F5 offline experiment: compact fur only; preserve exact base bytes/accessors.
Static GLBs from GachaBox's F2/R6 pipeline. KHR_mesh_quantization (no decoder).
full = preserve topology; mobile = 1 triangle per 5-vertex/3-face ribbon.
Never overwrite the accepted baseline. No third-party meshes or runtime changes.
"""
import argparse, copy, gzip, hashlib, json, struct
from pathlib import Path
import numpy as np

DT={5120:'i1',5121:'u1',5122:'<i2',5123:'<u2',5125:'<u4',5126:'<f4'}
COLS={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}
def sha(b): return hashlib.sha256(b).hexdigest()
def read(path):
    b=Path(path).read_bytes();magic,version,size,jlen,jtype=struct.unpack_from('<5I',b);assert (magic,version,size,jtype)==(0x46546c67,2,len(b),0x4e4f534a)
    d=json.loads(b[20:20+jlen]);blen,btype=struct.unpack_from('<2I',b,20+jlen);assert btype==0x004e4942 and 28+jlen+blen==len(b)
    return d,b[28+jlen:]
def acc(d,b,i,normalized=True):
    a=d['accessors'][i];v=d['bufferViews'][a['bufferView']];dt=np.dtype(DT[a['componentType']]);k=COLS[a['type']]
    stride=v.get('byteStride',k*dt.itemsize);o=v.get('byteOffset',0)+a.get('byteOffset',0)
    assert o>=v.get('byteOffset',0) and o+(a['count']-1)*stride+k*dt.itemsize<=v.get('byteOffset',0)+v['byteLength']<=len(b)
    x=np.ndarray((a['count'],k),dtype=dt,buffer=b,offset=o,strides=(stride,dt.itemsize)).copy()
    if normalized and a.get('normalized'):
        info=np.iinfo(dt);return np.maximum(x.astype(np.float32)/info.max,-1) if info.min<0 else x.astype(np.float32)/info.max
    return x
def put(d,b,x,typ,ct,target,normalized=False,padcols=None):
    x=np.asarray(x,dtype=DT[ct]);k=COLS[typ];assert x.ndim==2 and x.shape[1]==k
    b.extend(b'\0'*(-len(b)%4));o=len(b);stride=x.dtype.itemsize*(padcols or k)
    if padcols:
        padded=np.zeros((len(x),padcols),dtype=x.dtype);padded[:,:k]=x;data=padded.tobytes()
    else:data=x.tobytes()
    b.extend(data);v=dict(buffer=0,byteOffset=o,byteLength=len(data),target=target)
    if padcols:v['byteStride']=stride
    vi=len(d['bufferViews']);d['bufferViews'].append(v);a=dict(bufferView=vi,componentType=ct,count=len(x),type=typ)
    if normalized:a['normalized']=True
    if typ=='VEC3' and ct==5122:a.update(min=x.min(0).tolist(),max=x.max(0).tolist())
    i=len(d['accessors']);d['accessors'].append(a);return i

def export(d,b,path):
    b.extend(b'\0'*(-len(b)%4));d['buffers'][0]['byteLength']=len(b);j=json.dumps(d,separators=(',',':'),ensure_ascii=True).encode();j+=b' '*(-len(j)%4)
    raw=struct.pack('<5I',0x46546c67,2,28+len(j)+len(b),len(j),0x4e4f534a)+j+struct.pack('<2I',len(b),0x004e4942)+b;Path(path).write_bytes(raw)
    return dict(file=Path(path).name,bytes=len(raw),sha256=sha(raw),gzip_bytes=len(gzip.compress(raw,compresslevel=6,mtime=0)),triangles=triangle_count(d),draws=sum(len(m['primitives']) for m in d['meshes']))
def triangle_count(d):return sum(d['accessors'][p['indices'] if 'indices'in p else p['attributes']['POSITION']]['count']//3 for m in d['meshes'] for p in m['primitives'])
def fur_data(d,b):
    ids=[i for i,m in enumerate(d['meshes']) if 'pile' in m['name']];assert len(ids)==1;mi=ids[0];pr=d['meshes'][mi]['primitives'][0];a=pr['attributes'];p,n,c=[acc(d,b,a[k]) for k in ('POSITION','NORMAL','COLOR_0')];faces=acc(d,b,pr['indices']).reshape(-1,3)
    assert len(p)==len(n)==len(c) and p.shape[1]==3 and c.shape[1]==4 and np.isfinite(p).all()
    return mi,pr,p,n,c,faces

def compact(base,detail,out,mode):
    d,b=read(base);old,ob=read(detail);base_len=len(b);buf=bytearray(b)
    for key in ['accessors','bufferViews','materials','meshes','nodes','textures','images','samplers']:
        assert d.get(key,[])==old.get(key,[])[:len(d.get(key,[]))],key
    assert ob[:base_len]==b and not any('uri'in x for x in d['buffers']+d.get('images',[]))
    mi,pr,p,n,c,f=fur_data(old,ob);name=old['meshes'][mi]['name'];long=len(p)%5==0 and len(f)*5==len(p)*3
    if long:
        count=len(p)//5;expected=(np.arange(count)[:,None,None]*5+np.array([[0,2,1],[1,2,3],[2,4,3]])).reshape(-1,3);assert np.array_equal(f,expected)
        if mode=='mobile':
            # Keep every root/tip and correct front orientation; only replace bent strip with a triangle.
            sel=(np.arange(count)[:,None]*5+np.array([0,4,1])).reshape(-1)
            p,n,c=p[sel],n[sel],c[sel];f=np.arange(len(p),dtype=np.uint32).reshape(-1,3)
    else:
        count=len(p)//3;assert len(p)%3==0 and np.array_equal(f.reshape(-1),np.arange(len(p)))
    nonindexed=np.array_equal(f.reshape(-1),np.arange(len(p)))
    # Signed, unnormalized position integers; one uniform scale/offset on fur node only.
    lo,hi=p.min(0).astype(float),p.max(0).astype(float);center=(lo+hi)*.5;scale=float(np.max(hi-lo)/65500)
    qp=np.rint((p-center)/scale).astype('<i2');assert qp.min()>-32768 and qp.max()<32767
    decoded=qp.astype(float)*scale+center
    qn=np.rint(np.clip(n,-1,1)*127).astype('i1');nn=qn.astype(float)/127;nn/=np.linalg.norm(nn,axis=1)[:,None]
    qc=np.rint(np.clip(c,0,1)*255).astype('u1');assert np.max(abs(qc.astype(float)/255-c))<1e-7
    err=float(np.max(np.linalg.norm(decoded-p,axis=1)));angle=float(np.degrees(np.arccos(np.clip(np.einsum('ij,ij->i',nn,n)/np.linalg.norm(n,axis=1),-1,1))).max())
    areas=np.linalg.norm(np.cross(decoded[f[:,1]]-decoded[f[:,0]],decoded[f[:,2]]-decoded[f[:,0]]),axis=1)/2;assert areas.min()>1e-12
    assert err<.00005 and angle<.9
    attrs=dict(POSITION=put(d,buf,qp,'VEC3',5122,34962,padcols=4),NORMAL=put(d,buf,qn,'VEC3',5120,34962,True,4),COLOR_0=put(d,buf,qc,'VEC4',5121,34962,True))
    mat=len(d['materials']);d['materials'].append(copy.deepcopy(old['materials'][pr['material']]));primitive=dict(attributes=attrs,material=mat)
    if not nonindexed:primitive['indices']=put(d,buf,f.reshape(-1,1),'SCALAR',5123 if len(p)<65536 else 5125,34963)
    d['meshes'].append(dict(name=name,primitives=[primitive]));d['nodes'].append(dict(name=name,mesh=len(d['meshes'])-1,translation=center.tolist(),scale=[scale]*3));d['scenes'][0]['nodes'].append(len(d['nodes'])-1)
    d['extensionsUsed']=['KHR_mesh_quantization'];d['extensionsRequired']=['KHR_mesh_quantization'];d['asset']['generator']='GachaBox F5 compact groom candidate'
    assert bytes(buf[:base_len])==b
    result=export(d,buf,out);rd,rb=read(out)
    assert rb[:base_len]==b and triangle_count(rd)==result['triangles']
    for key in ['accessors','bufferViews','materials','meshes','nodes','textures','images','samplers']:
        bd,_=read(base);assert rd.get(key,[])[:len(bd.get(key,[]))]==bd.get(key,[])
    # Decode output accessors independently and compare geometry/color against chosen source topology.
    ra=rd['meshes'][-1]['primitives'][0]['attributes'];nd=rd['nodes'][-1];rp=acc(rd,rb,ra['POSITION']).astype(float)*np.array(nd['scale'])+nd['translation'];rn=acc(rd,rb,ra['NORMAL']);rc=acc(rd,rb,ra['COLOR_0']);assert np.array_equal(rp,decoded) and np.array_equal(rc,c)
    rf=acc(rd,rb,rd['meshes'][-1]['primitives'][0]['indices']).reshape(-1,3) if not nonindexed else np.arange(len(rp)).reshape(-1,3);assert np.array_equal(rf,f)
    result.update(mode=mode,source_sha256=sha(Path(detail).read_bytes()),base_sha256=sha(Path(base).read_bytes()),fibres=count,fur_vertices=len(p),fur_triangles=len(f),position_error_max=err,normal_angle_deg_max=angle,min_fur_area=float(areas.min()),preserved_base=True,nonindexed=nonindexed)
    return result
if __name__=='__main__':
    ap=argparse.ArgumentParser();ap.add_argument('base');ap.add_argument('detail');ap.add_argument('out');ap.add_argument('--mode',choices=['full','mobile'],default='mobile');args=ap.parse_args();print(json.dumps(compact(args.base,args.detail,args.out,args.mode),indent=2))
