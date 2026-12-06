"""Use the owner's native Matrices 2 vectors; calculations remain selectable KaTeX."""
from pathlib import Path
from zipfile import ZipFile
import argparse,hashlib,json,re,xml.etree.ElementTree as ET
ROOT=Path(__file__).resolve().parents[2]
p=argparse.ArgumentParser();p.add_argument('--package',type=Path,default=Path(r'C:/Users/tash3/Downloads/Maths4U_9231_FP2_Chapter02_Matrices_2_v2_Codex_Package.zip'))
def prepare(package):
 out=ROOT/'public/assets/study/9231/fp2-matrices2-v2';out.mkdir(parents=True,exist_ok=True)
 source=ROOT/'content/original/9231-fp2/matrices2-source-v2.md';illustrations=[];written=set()
 geometry={'eigen_geometry','eigen_sign','planes_consistent','planes_inconsistent','planes_parallel','common_eigen','row_cross'}
 with ZipFile(package) as z:
  data=z.read('chapter.md');assert data==source.read_bytes()
  for name in sorted(set(re.findall(r'!\[[^\]]*\]\(([^)]+\.svg)\)',data.decode('utf-8-sig')))):
   raw=z.read(name);svg=ET.fromstring(raw);assert svg.tag.endswith('svg')
   assert not re.search(rb'<(?:image|script|foreignObject)\b|(?:href|src)=["\'](?:https?:|data:|//)',raw,re.I)
   stem=Path(name).stem;files=[];native=stem in geometry
   if native:
    width,height=map(float,svg.attrib['viewBox'].split()[2:]);axes=[e for e in svg.iter()if re.fullmatch(r'axes_\d+',e.attrib.get('id',''))];count=len(axes);assert 1<=count<=3
    # The second row-cross panel is a formula derivation, replaced with HTML below.
    for j in range(1 if stem=='row_cross'else count):
     filename=stem+(('-panel-'+str(j+1))if count>1 else'')+'.svg';panel=raw
     if count>1:
      crop=f'{j*width/count:g} 0 {width/count:g} {height:g}'
      panel=re.sub(rb'viewBox="[^"]+"',('viewBox="'+crop+'"').encode(),panel,count=1)
      panel=re.sub(rb'width="[^"]+"',('width="'+str(width/count)+'pt"').encode(),panel,count=1)
     (out/filename).write_bytes(panel);written.add(filename)
     files.append(dict(src='/assets/study/9231/fp2-matrices2-v2/'+filename,width=width/count,height=height,sha256=hashlib.sha256(panel).hexdigest()))
   illustrations.append(dict(source=name,sourceSvgSha256=hashlib.sha256(raw).hexdigest(),presentation='svg-geometry-and-katex'if stem=='row_cross'else'svg-geometry'if native else'html-katex',files=files))
  for f in out.glob('*.svg'):
   if f.name not in written:
    assert f.resolve().parent==out.resolve()and f.read_bytes()==z.read('diagrams/'+f.name)
    f.unlink()
 pdf=Path(r'D:/new_books/my books/further 9231/Maths4U_9231_FP2_Chapter02_Matrices_2_v2_Review.pdf')
 manifest=dict(package=package.name,packageSha256=hashlib.sha256(package.read_bytes()).hexdigest(),sourceSha256=hashlib.sha256(source.read_bytes()).hexdigest(),reviewPdf=pdf.name,reviewSha256=hashlib.sha256(pdf.read_bytes()).hexdigest(),illustrations=illustrations)
 (ROOT/'content/original/9231-fp2/matrices2-owner-verification-v2.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
 print('Native geometry:',sum(len(r['files'])for r in illustrations),'panels; calculations in KaTeX/HTML')
if __name__=='__main__':prepare(p.parse_args().package)
