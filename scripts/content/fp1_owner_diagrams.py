"""Extract only native vector figures from the owner's PDFs, in actual drawing order.
Never turn a page, formula table or worked calculation into an illustration.
"""
from pathlib import Path
from io import BytesIO
import fitz,re,json,hashlib,copy,xml.etree.ElementTree as ET
from pypdf import PdfReader,PdfWriter
from pypdf.generic import IndirectObject,DictionaryObject,NameObject,DecodedStreamObject
ROOT=Path(__file__).resolve().parents[2]
def extract(SOURCE,MD,dest,manifest,formula_names=(),preserve_outer_bounds=False,split_axes=True):
 dest.mkdir(parents=True,exist_ok=True)
 public_prefix='/'+dest.relative_to(ROOT/'public').as_posix()+'/'
 reader=PdfReader(SOURCE);doc=fitz.open(SOURCE);names=list(re.finditer(r'!\[([^\]]+)\]\(([^)]+\.svg)\)',MD.read_text(encoding='utf8')))
 forms=[]
 from pypdf.generic import ContentStream
 for pn,page in enumerate(doc):
  lookup={name:(xref,bb)for xref,name,parent,bb in page.get_xobjects()if parent==0 and re.fullmatch(r'Im\d+',name)}
  for operands,operator in ContentStream(reader.pages[pn].get_contents(),reader).operations:
   if operator==b'Do' and str(operands[0]).lstrip('/')in lookup:
    name=str(operands[0]).lstrip('/');xref,bb=lookup[name];forms.append((pn+1,xref,name,bb))
 assert len(forms)==len(names),(len(forms),len(names))
 # Panel boundaries follow actual axes frames, not equal-width guesses.
 NS='http://www.w3.org/2000/svg';ET.register_namespace('',NS);ET.register_namespace('xlink','http://www.w3.org/1999/xlink')
 previous=json.loads(manifest.read_text(encoding='utf8'))if manifest.exists()else None
 report=[];seen={}
 for source,(pn,xref,pdfname,bb)in zip(names,forms):
  stem=Path(source[2]).stem
  if stem in formula_names:
   report.append(dict(source=source[2],page=pn,mode='Rebuilt as KaTeX and semantic HTML',files=[]));continue
  writer=PdfWriter();page=writer.add_blank_page(width=bb[2]-bb[0],height=bb[3]-bb[1]);form=IndirectObject(xref,0,reader).get_object().clone(writer);ref=writer._add_object(form)
  page[NameObject('/Resources')]=DictionaryObject({NameObject('/XObject'):DictionaryObject({NameObject('/F'):ref})});stream=DecodedStreamObject();stream.set_data(f'q 1 0 0 1 {-bb[0]} {-bb[1]} cm /F Do Q'.encode());page[NameObject('/Contents')]=writer._add_object(stream)
  data=BytesIO();writer.write(data);fd=fitz.open(stream=data.getvalue(),filetype='pdf');pg=fd[0];raw=pg.get_svg_image(text_as_path=True);root=ET.fromstring(raw);w,h=pg.rect.width,pg.rect.height
  assert not re.search(r'<(?:image|script|foreignObject)\b|(?:href|src)=["\'](?:https?:|data:|//)',raw)
  frames=[d['rect']for d in pg.get_drawings()if d.get('fill')==(1.0,1.0,1.0)and d['rect'].width>40 and d['rect'].height>40 and d['rect'].get_area()<w*h*.95]if split_axes else[pg.rect]
  assert 1<=len(frames)<=3,stem
  frames.sort(key=lambda b:b.x0)
  cuts=[0]+[(a.x1+b.x0)/2 for a,b in zip(frames,frames[1:])]+[w]
  legend=[line['bbox'][1]for b in pg.get_text('dict')['blocks']if 'lines'in b for line in b['lines']if ''.join(s['text']for s in line['spans']).strip()in ['Object','Image','Fixed / invariant line or displacement']]
  if legend:h=min(h,min(legend)-4)
  count=len(frames);files=[]
  if count==1 and not preserve_outer_bounds:
   visible=[line['bbox']for b in pg.get_text('dict')['blocks']if 'lines'in b for line in b['lines']if line['bbox'][3]<=h]
   left=max(0,min([frames[0].x0-38]+[b[0]-3 for b in visible]));right=min(w,max([frames[0].x1+20]+[b[2]+3 for b in visible]));cuts=[left,right]
  for i in range(count):
   tree=copy.deepcopy(root);left=cuts[i];pw=cuts[i+1]-left;assert frames[i].x0>=left and frames[i].x1<=left+pw,stem;tree.set('viewBox',f'{left:.4f} 0 {pw:.4f} {h:.4f}');tree.set('width',str(round(pw,4)));tree.set('height',str(round(h,4)));tree.set('role','img')
   title=ET.Element('{'+NS+'}title');title.text=source[1]+(f' Panel {i+1} of {count}.'if count>1 else'');tree.insert(0,title)
   rect=ET.Element('{'+NS+'}rect',dict(x=str(left),y='0',width=str(pw),height=str(h),fill='#fff'));tree.insert(1,rect)
   filename=stem.replace('_','-')+(f'-panel-{i+1}'if count>1 else'')+'.svg';file=dest/filename;data=re.sub(rb'[\t ]+$',b'',ET.tostring(tree,encoding='utf8',xml_declaration=True),flags=re.M)
   geometry=re.sub(rb'<title>.*?</title>',b'',data,flags=re.S)
   if filename in seen:
    assert seen[filename][0]==geometry,('Repeated source diagram has different vector geometry',filename)
    files.append(copy.deepcopy(seen[filename][1]));continue
   file.write_bytes(data)
   files.append(dict(src=public_prefix+filename,width=pw,height=h,plotFrame=[frames[i].x0,frames[i].y0,frames[i].x1,frames[i].y1],viewBox=[left,0,pw,h],sha256=hashlib.sha256(file.read_bytes()).hexdigest()))
   seen[filename]=(geometry,copy.deepcopy(files[-1]))
  report.append(dict(source=source[2],page=pn,mode='Native vector form; original colours retained',files=files))
 if previous:
  current={f['src']for r in report for f in r['files']}
  for row in previous['illustrations']:
   for f in row['files']:
    if f['src']not in current:
     file=(ROOT/'public'/f['src'].lstrip('/')).resolve();assert file.is_relative_to(dest.resolve())
     if file.exists():assert hashlib.sha256(file.read_bytes()).hexdigest()==f['sha256'];file.unlink()
 value=dict(pdf=SOURCE.name,pdfSha256=hashlib.sha256(SOURCE.read_bytes()).hexdigest(),sourceIllustrations=len(names),formulaIllustrationsRebuilt=len(formula_names),svgAssets=sum(len(r['files'])for r in report),illustrations=report)
 manifest.write_bytes((json.dumps(value,ensure_ascii=False,indent=2)+'\n').encode('utf8'))
 print(json.dumps({k:v for k,v in value.items()if k!='illustrations'}))
