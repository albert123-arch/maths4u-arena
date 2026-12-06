"""Native owner Integration figures; keep calculation flow as live HTML/KaTeX."""
from pathlib import Path
from zipfile import ZipFile
import argparse,hashlib,json,re,xml.etree.ElementTree as ET
ROOT=Path(__file__).resolve().parents[2]
SOURCE_ROOT=Path(r'D:/new_books/my books/further 9231')
p=argparse.ArgumentParser();p.add_argument('--package',type=Path,default=SOURCE_ROOT/'Maths4U_9231_FP2_Chapter04_Integration_Codex_Package.zip')
def prepare(package):
 out=ROOT/'public/assets/study/9231/fp2-integration-v1';out.mkdir(parents=True,exist_ok=True)
 source=ROOT/'content/original/9231-fp2/integration-source-v1.md';illustrations=[]
 with ZipFile(package) as z:
  assert z.read('Maths4U_9231_FP2_Chapter04_Integration.md')==source.read_bytes()
  for name in sorted(set(re.findall(r'!\[[^\]]*\]\(([^)]+\.svg)\)',source.read_text(encoding='utf8')))):
   raw=z.read(name);svg=ET.fromstring(raw);assert svg.tag.endswith('svg')
   assert not re.search(rb'<(?:image|script|foreignObject)\b|(?:href|src)=["\'](?:https?:|data:|//)',raw,re.I)
   stem=Path(name).stem;files=[]
   if stem!='reduction_tree':
    width,height=map(float,svg.attrib['viewBox'].split()[2:]);axes=[e for e in svg.iter()if re.fullmatch(r'axes_\d+',e.attrib.get('id',''))];count=len(axes);assert 1<=count<=3,(stem,count)
    for j in range(count):
     filename=stem+(('-panel-'+str(j+1))if count>1 else'')+'.svg';panel=raw
     if count>1:
      # The 3D axes have unequal projection extents; equal halves clip the x-axis label.
      crop=(["20 12 284 190","414 0 122 213"][j]if stem=='surface_axes'else f'{j*width/count:g} 0 {width/count:g} {height:g}')
      panel=re.sub(rb'viewBox="[^"]+"',('viewBox="'+crop+'"').encode(),panel,count=1)
      panel=re.sub(rb'width="[^"]+"',('width="'+str(width/count)+'pt"').encode(),panel,count=1)
     (out/filename).write_bytes(panel)
     files.append(dict(src='/assets/study/9231/fp2-integration-v1/'+filename,width=width/count,height=height,sha256=hashlib.sha256(panel).hexdigest()))
   illustrations.append(dict(source=name,sourceSvgSha256=hashlib.sha256(raw).hexdigest(),presentation='html-katex'if stem=='reduction_tree'else'svg-geometry',files=files))
 pdf=SOURCE_ROOT/'Maths4U_9231_FP2_Chapter04_Integration_Review.pdf'
 manifest=dict(package=package.name,packageSha256=hashlib.sha256(package.read_bytes()).hexdigest(),sourceSha256=hashlib.sha256(source.read_bytes()).hexdigest(),reviewPdf=pdf.name,reviewSha256=hashlib.sha256(pdf.read_bytes()).hexdigest(),illustrations=illustrations)
 (ROOT/'content/original/9231-fp2/integration-owner-verification-v1.json').write_bytes((json.dumps(manifest,ensure_ascii=False,indent=2)+'\n').encode('utf8'))
 print(json.dumps({'sourceFigures':len(illustrations),'nativePanels':sum(len(i['files'])for i in illustrations)}))
if __name__=='__main__':prepare(p.parse_args().package)
