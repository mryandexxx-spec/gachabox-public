"""One-time exact C6D preview transport, not a game rebuild."""
import hashlib
import json
import pathlib
import re
import stat
import sys
import zipfile

ARCHIVE_SHA = "5dbfa33751726261aaa17ee51d872ed3c948a7a36874561b62f764e58c0574ed"
INDEX_SHA = "b23b4c11ec79af34e1eaa93ccdd9dae05650ae0a35372d760aa0a09f949bb2e4"
CONTENT_SHA = "151dea1aabbee1c7bad5c4116c756ecacd646b7014a24c03865e47e49aedc7f9"
HEAD = "40bc09b746becb7fbc0ed9b6a5dc018d67938176"
SERIES = {"forest-secrets": 6, "fan-macaron": 7, "fan-smiling-critters": 8, "fan-huggy-friends": 4}
TOP = set("""README.txt RELEASE-INDEX.json activities.css box.css boxes.html boxes.js boxes.js.LEGAL.txt build-meta.json claw.css claw.html claw.js claw.js.LEGAL.txt collector.css content-pack.mjs game.css hub.css hub.js icon.svg index.html manifest.webmanifest r1-style.css room.css room.html room.js room.js.LEGAL.txt assets/NOTICE.txt licenses/ORIGINAL-ASSETS.txt licenses/rapier-LICENSE.txt licenses/three-LICENSE.txt""".split())
def digest(data):
    return hashlib.sha256(data).hexdigest()
def allowed(name):
    if name in TOP:
        return True
    return re.fullmatch(r"assets/(?:models/[a-z0-9-]+(?:/[a-z0-9-]+)?/[a-z0-9-]+\.glb|previews/(?:[a-z0-9-]+/)?[a-z0-9-]+\.png|display/[a-z0-9-]+/(?:cabinet-v1\.glb|reward-v1\.glb|reward\.png|certificate-background\.svg)|packaging/[a-z0-9-]+/(?:bag-(?:front|back)|carton-(?:front|back|left|right|top|bottom))\.png)",name) is not None
def check(path, destination):
    assert path.stat().st_size == 61193317, "ZIP_SIZE"
    with path.open("rb") as f:
        assert hashlib.file_digest(f,"sha256").hexdigest() == ARCHIVE_SHA, "ZIP_SHA256"
    assert not destination.exists(), "OUTPUT_EXISTS"
    with zipfile.ZipFile(path) as z:
        entries=z.infolist()
        names=[i.filename for i in entries]
        assert len(entries)==137 and len(set(names))==137, "ZIP_COUNT"
        assert set(TOP).issubset(names) and all(allowed(n) for n in names), "ZIP_ALLOWLIST"
        assert all(not i.is_dir() and stat.S_IFMT(i.external_attr>>16) in (0,stat.S_IFREG) and 0<i.file_size<=12*1024*1024 for i in entries), "ZIP_ENTRY"
        assert sum(i.file_size for i in entries)<=110*1024*1024, "ZIP_BUDGET"
        assert z.testzip() is None, "ZIP_CRC"
        index_raw=z.read("RELEASE-INDEX.json")
        assert digest(index_raw)==INDEX_SHA, "INDEX_HASH"
        index=json.loads(index_raw)
        assert index["schemaVersion"]==1 and index["head"]==HEAD and index["kind"]=="public-preview", "INDEX_BINDING"
        files=index["files"]
        assert len(files)==136 and set(files)==set(names)-{"RELEASE-INDEX.json"}, "INDEX_FILES"
        for name, row in files.items():
            data=z.read(name)
            assert len(data)==row["bytes"] and digest(data)==row["sha256"], "FILE_HASH "+name
        meta=json.loads(z.read("build-meta.json"))
        assert meta["head"]==HEAD and meta["stage"]=="GACHA-06-C6D-public-preview" and meta["ruleset"]=="economy-b-series-v5" and meta["saveVersion"]==5, "BUILD_META"
        assert meta["seriesCounts"]==SERIES and meta["reviewOnly"] is True and meta["publish"] is True and meta["fixtureOnly"] is False and meta["assemblyOnly"] is False and meta["verifiedAssetCount"]==108, "PREVIEW_SCOPE"
        assert meta["contentSha256"]==CONTENT_SHA and digest(z.read("content-pack.mjs"))==CONTENT_SHA, "CONTENT_BINDING"
        assets=[n for n in names if n.startswith("assets/") and n.endswith((".glb",".png",".svg"))]
        assert len(assets)==108, "ASSET_COUNT"
        assert sum(n.endswith(".glb") for n in assets)==51 and sum(n.endswith(".png") for n in assets)==53 and sum(n.endswith(".svg") for n in assets)==4, "ASSET_TYPES"
        for row in meta["assetBindings"]:
            data=z.read(row["file"])
            assert len(data)==row["bytes"] and digest(data)==row["sha256"], "FOREST_BINDING"
        for name,size in meta["bundles"].items():
            assert len(z.read(name))==size, "BUNDLE_BINDING"
        destination.mkdir(parents=True)
        for name in names:
            target=destination/name
            target.parent.mkdir(parents=True,exist_ok=True)
            target.write_bytes(z.read(name))
    print("C6D_TRANSFER_PASS "+json.dumps({"archiveSha256":ARCHIVE_SHA,"indexedFiles":136,"files":137,"assets":108,"series":4,"toys":25,"head":HEAD}))
if __name__=="__main__":
    check(pathlib.Path(sys.argv[1]),pathlib.Path(sys.argv[2]))
