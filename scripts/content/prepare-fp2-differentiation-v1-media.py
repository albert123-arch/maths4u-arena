"""Owner Differentiation diagrams: native SVG for labelled mathematical graphs."""
from pathlib import Path
from zipfile import ZipFile
import argparse,hashlib,json,re,xml.etree.ElementTree as ET
ROOT=Path(__file__).resolve().parents[2];SOURCE_ROOT=Path(r'D:/new_books/my books/further 9231');STEM='Maths4U_9231_FP2_Chapter03_Differentiation'
p=argparse.ArgumentParser();p.add_argument('--package',type=Path,default=Path.home()/'Downloads'/(STEM+'_Codex_Package.zip'))
def prepare(package):
 out=ROOT/'public/assets/study/9231/fp2-differentiation-v1';out.mkdir(parents=True,exist_ok=True);source=ROOT/'content/original/9231-fp2/differentiation-source-v1.md';rows=[]
 with ZipFile(package)as z:
  assert z.read(STEM+'.md')==source.read_bytes()
  for name in sorted(set(re.findall(r'!\[[^\n]*?\]\(([^)]+\.svg)\)',source.read_text(encoding='utf8')))):
   raw=z.read(name);svg=ET.fromstring(raw);assert svg.tag.endswith('svg');assert not re.search(rb'<(?:image|script|foreignObject)\b|(?:href|src)=["\'](?:https?:|data:|//)',raw,re.I)
   stem=Path(name).stem;files=[]
   width,height=map(float,svg.attrib['viewBox'].split()[2:]);count=len([e for e in svg.iter()if re.fullmatch(r'axes_\d+',e.attrib.get('id',''))]);assert 1<=count<=3
   for j in range(count):
    filename=stem+(('-panel-'+str(j+1))if count>1 else'')+'.svg';panel=raw
    fw,fh=width/count,height
    # Confirmed source-export clipping: extend only the drawing viewport.
    # Keep the declared physical dimensions and owner paths/colours unchanged.
    if stem in {'implicit_stationary','implicit_tangent','mac_product','mixed_param','param_log'}:
     assert count==1
     panel=re.sub(rb'viewBox="[^"]+"',(f'viewBox="-2 -2 {width+4:g} {height+4:g}"').encode(),panel,count=1)
    if count>1:
     panel=re.sub(rb'viewBox="[^"]+"',(f'viewBox="{j*width/count:g} 0 {width/count:g} {height:g}"').encode(),panel,count=1)
     panel=re.sub(rb'width="[^"]+"',(f'width="{width/count:g}pt"').encode(),panel,count=1)
    (out/filename).write_bytes(panel);files.append(dict(src='/assets/study/9231/fp2-differentiation-v1/'+filename,width=fw,height=fh,sha256=hashlib.sha256(panel).hexdigest()))
   rows.append(dict(source=name,sourceSvgSha256=hashlib.sha256(raw).hexdigest(),presentation='svg-geometry',files=files))
 pdf=SOURCE_ROOT/(STEM+'_Review.pdf');manifest=dict(package=package.name,packageSha256=hashlib.sha256(package.read_bytes()).hexdigest(),sourceSha256=hashlib.sha256(source.read_bytes()).hexdigest(),reviewPdf=pdf.name,reviewSha256=hashlib.sha256(pdf.read_bytes()).hexdigest(),illustrations=rows)
 (ROOT/'content/original/9231-fp2/differentiation-owner-verification-v1.json').write_bytes((json.dumps(manifest,ensure_ascii=False,indent=2)+'\n').encode('utf8'))
 print(json.dumps({'sourceFigures':len(rows),'nativePanels':sum(len(r['files'])for r in rows)}))
if __name__=='__main__':prepare(p.parse_args().package)
