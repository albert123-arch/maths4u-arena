"""Extract the owner's Further Statistics SVG graph panels without rasterising formulae."""
from pathlib import Path
from zipfile import ZipFile
import argparse,hashlib,json,re,xml.etree.ElementTree as ET,base64,io,html
ROOT=Path(__file__).resolve().parents[2];SOURCE_ROOT=Path(r'D:/new_books/my books/further 9231')
SOURCES={'crv':'Maths4U_9231_FS_Chapter01_Continuous_Random_Variables','inference':'Maths4U_9231_FS_Chapter02_Inferential_Statistics','chi2':'Maths4U_9231_FS_Chapter03_Chi_Squared_Tests','nonparam':'Maths4U_9231_FS_Chapter04_Non_Parametric_Tests'}
FLOWS={'crv':{'cdf_transform_flow'},'inference':set(),'chi2':set(),'nonparam':{'information_retained'}}
p=argparse.ArgumentParser();p.add_argument('chapter',choices=SOURCES);p.add_argument('--package',type=Path)
def vectorise_flat_images(raw):
 """Replace palette heat-map PNG cells with exact native SVG rectangles."""
 converted=0
 def image(match):
  nonlocal converted
  elem=ET.fromstring('<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">'+match[0].decode()+'</svg>')[0]
  a=elem.attrib;uri=a.pop('{http://www.w3.org/1999/xlink}href',None)
  assert uri and uri.startswith('data:image/png;base64,')
  from PIL import Image
  im=Image.open(io.BytesIO(base64.b64decode(uri.split(',',1)[1]))).convert('RGBA')
  assert len(im.getcolors(im.width*im.height))<=64,'Only flat grid diagrams may be vectorised'
  x,y,w,h=[float(a[k])for k in ['x','y','width','height']];pixels=im.load();active={};rects=[]
  for yy in range(im.height+1):
   runs={}
   if yy<im.height:
    xx=0
    while xx<im.width:
     end=xx+1;c=pixels[xx,yy]
     while end<im.width and pixels[end,yy]==c:end+=1
     key=(xx,end,c);runs[key]=active.pop(key,(yy,0));start,height=runs[key];runs[key]=(start,height+1);xx=end
   for (left,right,c),(start,height)in active.items():rects.append((left,right,start,height,c))
   active=runs
  assert len(rects)<=100,'Unexpected raster content instead of a flat grid'
  attrs=' '.join(k+'="'+html.escape(v,quote=True)+'"'for k,v in a.items()if k not in ['x','y','width','height'])
  cells=[]
  for left,right,top,height,c in rects:
   if c[3]:cells.append('<rect x="'+format(x+w*left/im.width,'.8g')+'" y="'+format(y+h*top/im.height,'.8g')+'" width="'+format(w*(right-left)/im.width,'.8g')+'" height="'+format(h*height/im.height,'.8g')+'" fill="#'+''.join(format(v,'02x')for v in c[:3])+'" fill-opacity="'+format(c[3]/255,'.8g')+'"/>')
  converted+=1;return ('<g '+attrs+'>'+''.join(cells)+'</g>').encode()
 return re.sub(rb'<image\b[^>]*?/>',image,raw,flags=re.S),converted

def prepare(name,package=None):
 stem=SOURCES[name];package=package or SOURCE_ROOT/(stem+'_Codex_Package.zip');out=ROOT/('public/assets/study/9231/fs-'+name+'-v1');out.mkdir(parents=True,exist_ok=True)
 source=ROOT/('content/original/9231-statistics/'+name+'-source-v1.md');rows=[]
 with ZipFile(package)as z:
  assert z.read(stem+'.md')==source.read_bytes()
  for name_in_zip in sorted(set(re.findall(r'!\[[^\n]*?\]\(([^)]+\.svg)\)',source.read_text(encoding='utf8')))):
   original=z.read(name_in_zip);raw,vectorised=vectorise_flat_images(original);omitted=0
   if name=='nonparam'and Path(name_in_zip).stem=='ranksum_exact':
    def zero_bar(m):
     nonlocal omitted
     path=re.search(rb'<path d="([^"]+)"[^>]*style="([^"]+)"',m[0],re.S)
     if path and b'stroke'not in path[2]and not re.sub(rb'[MLz\s0-9.eE+\-]',b'',path[1]):
      numbers=list(map(float,re.findall(rb'[-+]?(?:\d*\.\d+|\d+)(?:[eE][-+]?\d+)?',path[1])))
      if len(numbers)>=4 and len(set(numbers[1::2]))==1:omitted+=1;return b''
     return m[0]
    raw=re.sub(rb'<g id="patch_\d+">\s*<path\b[^>]+/>\s*</g>',zero_bar,raw,flags=re.S)
   svg=ET.fromstring(raw);assert svg.tag.endswith('svg');assert not re.search(rb'<(?:image|script|foreignObject)\b|(?:href|src)=["\'](?:https?:|data:|//)',raw,re.I)
   fig=Path(name_in_zip).stem;files=[]
   if fig not in FLOWS[name]:
    width,height=map(float,svg.attrib['viewBox'].split()[2:]);count=len([e for e in svg.iter()if re.fullmatch(r'axes_\d+',e.attrib.get('id',''))]);assert 1<=count<=4,(fig,count)
    # This owner figure has two full-width rows, not two side-by-side axes.
    if name=='nonparam'and fig=='sign_outlier':count=1
    for j in range(count):
     filename=fig+(('-panel-'+str(j+1))if count>1 else'')+'.svg';fw,fh=width/count,height
     # Padding is inside the same physical size: preserve all owner paths and colours.
     panel=re.sub(rb'viewBox="[^"]+"',(f'viewBox="{j*fw-2:g} -2 {fw+4:g} {height+4:g}"').encode(),raw,count=1)
     if count>1:panel=re.sub(rb'width="[^"]+"',(f'width="{fw:g}pt"').encode(),panel,count=1)
     (out/filename).write_bytes(panel);files.append(dict(src='/assets/study/9231/fs-'+name+'-v1/'+filename,width=fw,height=fh,sha256=hashlib.sha256(panel).hexdigest()))
   rows.append(dict(source=name_in_zip,sourceSvgSha256=hashlib.sha256(original).hexdigest(),**({'vectorisedEmbeddedImages':vectorised}if vectorised else{}),**({'omittedZeroAreaBars':omitted}if omitted else{}),presentation='html-katex'if fig in FLOWS[name]else'svg-geometry',files=files))
 pdf=SOURCE_ROOT/(stem+'_Review.pdf');manifest=dict(package=package.name,packageSha256=hashlib.sha256(package.read_bytes()).hexdigest(),sourceSha256=hashlib.sha256(source.read_bytes()).hexdigest(),reviewPdf=pdf.name,reviewSha256=hashlib.sha256(pdf.read_bytes()).hexdigest(),illustrations=rows)
 (ROOT/('content/original/9231-statistics/'+name+'-owner-verification-v1.json')).write_bytes((json.dumps(manifest,ensure_ascii=False,indent=2)+'\n').encode('utf8'))
 print(json.dumps(dict(chapter=name,sourceFigures=len(rows),nativePanels=sum(len(r['files'])for r in rows),htmlReplacements=len(FLOWS[name]))))
if __name__=='__main__':a=p.parse_args();prepare(a.chapter,a.package)
