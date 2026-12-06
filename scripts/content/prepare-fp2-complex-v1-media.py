"""Owner-native complex geometry; expansions remain accessible HTML and KaTeX."""
from pathlib import Path
from zipfile import ZipFile
import argparse,hashlib,json,re,xml.etree.ElementTree as ET
ROOT=Path(__file__).resolve().parents[2]
SOURCE_ROOT=Path(r'D:/new_books/my books/further 9231')
p=argparse.ArgumentParser();p.add_argument('--package',type=Path,default=SOURCE_ROOT/'Maths4U_9231_FP2_Chapter05_Complex_Numbers_Codex_Package.zip')
def prepare(package):
 out=ROOT/'public/assets/study/9231/fp2-complex-v1';out.mkdir(parents=True,exist_ok=True)
 source=ROOT/'content/original/9231-fp2/complex-source-v1.md';illustrations=[]
 with ZipFile(package) as z:
  assert z.read('Maths4U_9231_FP2_Chapter05_Complex_Numbers.md')==source.read_bytes()
  for name in sorted(set(re.findall(r'!\[[^\n]*?\]\(([^)]+\.svg)\)',source.read_text(encoding='utf8')))):
   raw=z.read(name);svg=ET.fromstring(raw);assert svg.tag.endswith('svg')
   assert not re.search(rb'<(?:image|script|foreignObject)\b|(?:href|src)=["\'](?:https?:|data:|//)',raw,re.I)
   stem=Path(name).stem;files=[]
   if stem not in ['binomial4','pairing6']:
    width,height=map(float,svg.attrib['viewBox'].split()[2:]);count=len([e for e in svg.iter()if re.fullmatch(r'axes_\d+',e.attrib.get('id',''))]);assert 1<=count<=2
    for j in range(count):
     filename=stem+(('-panel-'+str(j+1))if count>1 else'')+'.svg';panel=raw
     if count>1:
      panel=re.sub(rb'viewBox="[^"]+"',(f'viewBox="{j*width/count:g} 0 {width/count:g} {height:g}"').encode(),panel,count=1)
      panel=re.sub(rb'width="[^"]+"',(f'width="{width/count:g}pt"').encode(),panel,count=1)
     if stem=='unity_three_five':
      # Owner exporter typo: retain glyph definitions used by the second title.
      start=panel.index(b'   <g id="text_12">');end=panel.index(b'\n   </g>',start)+len(b'\n   </g>')
      definitions=re.search(rb'<defs>[\s\S]*?</defs>',panel[start:end])[0]
      title=b'<text x="76.522469" y="19.878281" fill="#14243d" font-family="DejaVu Sans, Arial, sans-serif" font-size="11" font-weight="700">3rd roots of unity</text>'
      panel=panel[:start]+b'   <g id="text_12">'+definitions+title+b'</g>'+panel[end:]
     (out/filename).write_bytes(panel)
     files.append(dict(src='/assets/study/9231/fp2-complex-v1/'+filename,width=width/count,height=height,sha256=hashlib.sha256(panel).hexdigest()))
   illustrations.append(dict(source=name,sourceSvgSha256=hashlib.sha256(raw).hexdigest(),presentation='html-katex'if stem in ['binomial4','pairing6']else'svg-geometry',files=files))
 # Source ZIP stays byte-identical; the only geometry editorial change is its ordinal title.
 pdf=SOURCE_ROOT/'Maths4U_9231_FP2_Chapter05_Complex_Numbers_Review.pdf'
 manifest=dict(package=package.name,packageSha256=hashlib.sha256(package.read_bytes()).hexdigest(),sourceSha256=hashlib.sha256(source.read_bytes()).hexdigest(),reviewPdf=pdf.name,reviewSha256=hashlib.sha256(pdf.read_bytes()).hexdigest(),illustrations=illustrations,editorialCorrections=['unity_three_five title: 3th -> 3rd; geometry and colours unchanged'])
 (ROOT/'content/original/9231-fp2/complex-owner-verification-v1.json').write_bytes((json.dumps(manifest,ensure_ascii=False,indent=2)+'\n').encode('utf8'))
 print(json.dumps({'sourceFigures':len(illustrations),'nativePanels':sum(len(i['files'])for i in illustrations)}))
if __name__=='__main__':prepare(p.parse_args().package)
