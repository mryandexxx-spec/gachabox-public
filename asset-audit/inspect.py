# Inspect only the downloaded archive; never execute archive content.
import hashlib,json,struct,zipfile,os,re,sys,pathlib
from pathlib import Path
src=Path(sys.argv[1]);out=Path(sys.argv[2]);out.mkdir(parents=True,exist_ok=True)
sha=lambda b:hashlib.sha256(b).hexdigest()
print("ARCHIVE_SHA256 "+sha(src.read_bytes()))
patterns={"bear":r"teddy|bear","puppy":r"puppy|dog","duckling":r"duck","dino":r"dino","ginger-cat":r"ginger|cat"}
rows=[]
with zipfile.ZipFile(src) as z:
 infos=z.infolist()
 if len(infos)>500 or sum(i.file_size for i in infos)>150*1024*1024: raise ValueError("archive limits")
 glbs=[i for i in infos if not i.is_dir() and i.filename.lower().endswith(".glb")]
 if not glbs:raise ValueError("no GLB files")
 for i in infos:
  if re.search(r"(license|licence|readme|credits|attribution)",Path(i.filename).name,re.I) and i.file_size<20000 and i.filename.lower().endswith((".txt",".md")):
   print("ARCHIVE_NOTICE "+json.dumps({"name":i.filename,"text":z.read(i).decode("utf-8","replace")[:2000]},ensure_ascii=False))
 for i in glbs:
  if i.file_size>15*1024*1024:raise ValueError("GLB too large")
  data=z.read(i);magic,version,length=struct.unpack_from("<4sII",data)
  if magic!=b"glTF" or version!=2 or length!=len(data):raise ValueError("bad GLB "+i.filename)
  n,typ=struct.unpack_from("<I4s",data,12)
  if typ!=b"JSON" or 20+n>len(data):raise ValueError("bad GLB JSON")
  j=json.loads(data[20:20+n].decode("utf-8").rstrip(" \0"))
  a=j.get("accessors",[]);prims=[p for m in j.get("meshes",[]) for p in m.get("primitives",[])]
  triangles=sum(a[p["indices"]]["count"]//3 if "indices" in p else a[p["attributes"]["POSITION"]]["count"]//3 for p in prims if p.get("mode",4)==4)
  external=[v["uri"] for v in j.get("buffers",[])+j.get("images",[]) if "uri" in v and not v["uri"].startswith("data:")]
  row={"name":i.filename,"bytes":len(data),"sha256":sha(data),"triangles":triangles,"materials":len(j.get("materials",[])),"images":len(j.get("images",[])),"externalUris":len(external),"extensionsRequired":j.get("extensionsRequired",[]),"animations":len(j.get("animations",[]))}
  rows.append(row);print("GLB_METADATA "+json.dumps(row,ensure_ascii=False))
 print("ARCHIVE_GLB_COUNT "+str(len(rows)))
 selected={}
 for id,pat in patterns.items():
  candidates=[r for r in rows if re.search(pat,Path(r["name"]).stem,re.I)]
  if len(candidates)!=1:raise ValueError("ambiguous/missing candidate "+id+" "+str([r["name"] for r in candidates]))
  r=candidates[0]
  if r["externalUris"] or r["extensionsRequired"] or not r["triangles"]:raise ValueError("unsupported candidate "+id)
  selected[id]=r
  (out/(id+".glb")).write_bytes(z.read(r["name"]))
 print("SELECTED_MODELS "+json.dumps(selected,ensure_ascii=False))
(out/"manifest.json").write_text(json.dumps(selected),encoding="utf-8")
