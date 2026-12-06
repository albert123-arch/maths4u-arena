"""Import owner-supplied vector graphs without rasterisation or PDF screenshots."""
from pathlib import Path
from zipfile import ZipFile
import argparse,hashlib,json,re,xml.etree.ElementTree as ET
ROOT=Path(__file__).resolve().parents[2]
p=argparse.ArgumentParser();p.add_argument('--package',type=Path,default=Path(r'C:/Users/tash3/Downloads/Maths4U_9231_FP2_Chapter01_Hyperbolic_Functions_v2_Codex_Package.zip'))
def prepare(package):
 out=ROOT/'public/assets/study/9231/fp2-hyperbolic-v2';out.mkdir(parents=True,exist_ok=True)
 source=ROOT/'content/original/9231-fp2/hyperbolic-source-v2.md'
 illustrations=[];written=set()
 with ZipFile(package) as z:
  data=z.read('chapter.md');assert data==source.read_bytes(),'Different manuscript: review before replacing'
  for name in sorted(set(re.findall(r'!\[[^\]]*\]\(([^)]+\.svg)\)',data.decode('utf-8-sig')))):
   raw=z.read(name);svg=ET.fromstring(raw);assert svg.tag.endswith('svg')
   assert not re.search(rb'<(?:image|script|foreignObject)\b|(?:href|src)=[\"\'](?:https?:|data:|//)',raw,re.I)
   width,height=map(float,svg.attrib['viewBox'].split()[2:]);axes=[e for e in svg.iter()if re.fullmatch(r'axes_\d+',e.attrib.get('id',''))]
   count=len(axes);assert 1<=count<=4
   # These owner graphs use one horizontal row. Each crop retains native paths,
   # glyphs and colours; separate panels remain legible on a narrow screen.
   assert count==1 or width/height>count*.6
   files=[]
   for j in range(count):
    filename=Path(name).stem+(('-panel-'+str(j+1))if count>1 else'')+'.svg'
    panel=raw
    if count>1:
     crop=f'{j*width/count:g} 0 {width/count:g} {height:g}'
     panel=re.sub(rb'viewBox="[^"]+"',('viewBox="'+crop+'"').encode(),panel,count=1)
     panel=re.sub(rb'width="[^"]+"',('width="'+str(width/count)+'pt"').encode(),panel,count=1)
    (out/filename).write_bytes(panel);written.add(filename)
    files.append(dict(src='/assets/study/9231/fp2-hyperbolic-v2/'+filename,width=width/count,height=height,sha256=hashlib.sha256(panel).hexdigest()))
   illustrations.append(dict(source=name,sourceSvgSha256=hashlib.sha256(raw).hexdigest(),files=files))
 # Only remove obsolete, untracked media created by the preceding PDF rehearsal.
 for f in out.glob('*.svg'):
  assert f.resolve().parent==out.resolve()
  if f.name not in written:f.unlink()
 manifest=dict(package=package.name,packageSha256=hashlib.sha256(package.read_bytes()).hexdigest(),sourceSha256=hashlib.sha256(source.read_bytes()).hexdigest(),illustrations=illustrations)
 (ROOT/'content/original/9231-fp2/hyperbolic-owner-verification-v2.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
 print('Native SVG graphs:',len(illustrations),'responsive panels:',sum(len(r['files'])for r in illustrations))
if __name__=='__main__':prepare(p.parse_args().package)
