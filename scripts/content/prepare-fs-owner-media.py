"""Extract the owner's Further Statistics SVG graph panels without rasterising formulae."""
from pathlib import Path
from zipfile import ZipFile
import argparse,hashlib,json,re,xml.etree.ElementTree as ET
ROOT=Path(__file__).resolve().parents[2];SOURCE_ROOT=Path(r'D:/new_books/my books/further 9231')
SOURCES={'crv':'Maths4U_9231_FS_Chapter01_Continuous_Random_Variables','inference':'Maths4U_9231_FS_Chapter02_Inferential_Statistics'}
FLOWS={'crv':{'cdf_transform_flow'},'inference':set()}
p=argparse.ArgumentParser();p.add_argument('chapter',choices=SOURCES);p.add_argument('--package',type=Path)
def prepare(name,package=None):
 stem=SOURCES[name];package=package or SOURCE_ROOT/(stem+'_Codex_Package.zip');out=ROOT/('public/assets/study/9231/fs-'+name+'-v1');out.mkdir(parents=True,exist_ok=True)
 source=ROOT/('content/original/9231-statistics/'+name+'-source-v1.md');rows=[]
 with ZipFile(package)as z:
  assert z.read(stem+'.md')==source.read_bytes()
  for name_in_zip in sorted(set(re.findall(r'!\[[^\n]*?\]\(([^)]+\.svg)\)',source.read_text(encoding='utf8')))):
   raw=z.read(name_in_zip);svg=ET.fromstring(raw);assert svg.tag.endswith('svg');assert not re.search(rb'<(?:image|script|foreignObject)\b|(?:href|src)=["\'](?:https?:|data:|//)',raw,re.I)
   fig=Path(name_in_zip).stem;files=[]
   if fig not in FLOWS[name]:
    width,height=map(float,svg.attrib['viewBox'].split()[2:]);count=len([e for e in svg.iter()if re.fullmatch(r'axes_\d+',e.attrib.get('id',''))]);assert 1<=count<=4,(fig,count)
    for j in range(count):
     filename=fig+(('-panel-'+str(j+1))if count>1 else'')+'.svg';fw,fh=width/count,height
     # Padding is inside the same physical size: preserve all owner paths and colours.
     panel=re.sub(rb'viewBox="[^"]+"',(f'viewBox="{j*fw-2:g} -2 {fw+4:g} {height+4:g}"').encode(),raw,count=1)
     if count>1:panel=re.sub(rb'width="[^"]+"',(f'width="{fw:g}pt"').encode(),panel,count=1)
     (out/filename).write_bytes(panel);files.append(dict(src='/assets/study/9231/fs-'+name+'-v1/'+filename,width=fw,height=fh,sha256=hashlib.sha256(panel).hexdigest()))
   rows.append(dict(source=name_in_zip,sourceSvgSha256=hashlib.sha256(raw).hexdigest(),presentation='html-katex'if fig in FLOWS[name]else'svg-geometry',files=files))
 pdf=SOURCE_ROOT/(stem+'_Review.pdf');manifest=dict(package=package.name,packageSha256=hashlib.sha256(package.read_bytes()).hexdigest(),sourceSha256=hashlib.sha256(source.read_bytes()).hexdigest(),reviewPdf=pdf.name,reviewSha256=hashlib.sha256(pdf.read_bytes()).hexdigest(),illustrations=rows)
 (ROOT/('content/original/9231-statistics/'+name+'-owner-verification-v1.json')).write_bytes((json.dumps(manifest,ensure_ascii=False,indent=2)+'\n').encode('utf8'))
 print(json.dumps(dict(chapter=name,sourceFigures=len(rows),nativePanels=sum(len(r['files'])for r in rows),htmlReplacements=len(FLOWS[name]))))
if __name__=='__main__':a=p.parse_args();prepare(a.chapter,a.package)
