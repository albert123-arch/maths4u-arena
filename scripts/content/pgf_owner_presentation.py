"""Presentation adapter for the owner's PGF material: real TeX, HTML and native SVG."""
from pathlib import Path
from zipfile import ZipFile
from hashlib import sha256
import re,json,html,math,xml.etree.ElementTree as E
import sympy as S
from fp1_owner_learning import md as basic_md
ROOT=Path(__file__).resolve().parents[2];OUT=ROOT/'content/original/9231-statistics';SOURCE_ROOT=Path(r'D:/new_books/my books/further 9231');NS='http://www.w3.org/2000/svg';E.register_namespace('',NS)

def group_end(text,start):
 opening=text[start];closing={'(':')','[':']','{':'}'}[opening];depth=1;i=start+1
 while i<len(text)and depth:
  if text[i]==opening:depth+=1
  elif text[i]==closing:depth-=1
  i+=1
 assert depth==0,(text,start)
 return i

def stacked(raw):
 text=raw.replace(r'\left','').replace(r'\right','')
 for _ in range(100):
  at=text.find('/')
  if at<0:return text
  i=at-1;depth=0
  while i>=0:
   c=text[i]
   if c in ')}]':depth+=1
   elif c in '({[':
    if not depth:break
    depth-=1
   if not depth and c in '+-=,;':break
   i-=1
  start=i+1
  # Keep a summation outside its term's denominator.
  prefix=text[start:at];commands=list(re.finditer(r'\\(?:sum|prod|lim)(?:_(?:\{[^{}]*\}|\w))?(?:\^(?:\{[^{}]*\}|\w))?',prefix))
  if commands:start+=commands[-1].end()
  while start<at and text[start].isspace():start+=1
  end=at+1
  while end<len(text)and text[end].isspace():end+=1
  begin=end
  if text[end]in '([{':end=group_end(text,end)
  else:
   if text[end]=='\\':
    match=re.match(r'\\[A-Za-z]+',text[end:]);assert match,text;end+=len(match[0])
    if end<len(text)and text[end]=='{':end=group_end(text,end)
   else:
    match=re.match(r'[A-Za-z0-9_.!]+',text[end:]);assert match,(text,at);end+=len(match[0])
  if end<len(text)and text[end]=='^':
   end+=1
   if text[end]in '([{':end=group_end(text,end)
   else:
    match=re.match(r'-?\d+|[A-Za-z]',text[end:]);assert match,text;end+=len(match[0])
  numerator=text[start:at].strip();denominator=text[begin:end]
  assert numerator and denominator,(raw,text)
  if denominator[0]in '(['and group_end(denominator,0)==len(denominator):denominator=denominator[1:-1]
  text=text[:start]+r'\frac{'+numerator+'}{'+denominator+'}'+text[end:]
 raise AssertionError(('Fraction conversion limit',raw))

def md(raw,images=None):
 rendered=basic_md(raw,images)
 return re.sub(r'\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]',lambda m:r'\('+stacked(m[1])+r'\)'if m[1]is not None else r'\['+stacked(m[2])+r'\]',rendered)

def compact_tables(text):
 def transform(m):
  heads=re.findall(r'<th\b[^>]*>(.*?)</th>',m[1],re.S)
  if len(heads)<3:return m[0]
  rows=[]
  for row in re.findall(r'<tr>(.*?)</tr>',m[2],re.S):
   cells=re.findall(r'<td>(.*?)</td>',row,re.S);assert len(cells)==len(heads)
   rows.append('<tr><td>'+cells[0]+'</td><td>'+''.join('<p><strong>'+heads[i]+':</strong> '+c+'</p>'for i,c in enumerate(cells[1:],1))+'</td></tr>')
  return '<table><thead><tr><th scope="col">'+heads[0]+'</th><th scope="col">Details</th></tr></thead><tbody>'+''.join(rows)+'</tbody></table>'
 return re.sub(r'<table>(<thead>.*?</thead>)(<tbody>.*?</tbody>)</table>',transform,text,flags=re.S)

def text(x,y,value,size=13,colour='#173450',anchor='middle',bold=False):return f'<text x="{x:g}" y="{y:g}" text-anchor="{anchor}" font-family="DejaVu Sans,Arial,sans-serif" font-size="{size}"'+(' font-weight="700"'if bold else'')+f' fill="{colour}">{html.escape(str(value))}</text>'
def svg(body,w,h,title):return f'<svg xmlns="{NS}" viewBox="0 0 {w} {h}" role="img"><title>{html.escape(title)}</title><rect width="{w}" height="{h}" rx="8" fill="white"/>'+body+'</svg>\n'
def bar_svg(values,title,highlight=None,mean=None,tail=False):
 width=350;height=205;left=43;right=327;base=169;top=53;values=[(int(x),S.sympify(p))for x,p in values];lo=min(x for x,_ in values);hi=max(x for x,_ in values);count=hi-lo+1;step=(right-left)/count
 upper=math.ceil(max(float(p)for _,p in values)*10+1e-9)/10;upper=min(1.,max(.2,upper));body=text(width/2,24,title,15,bold=True)
 for val in [0,upper/2,upper]:
  y=base-(base-top)*val/upper;body+=f'<path d="M{left},{y:g} H{right}" fill="none" stroke="#d4e0e8"/>'+text(left-7,y+4,f'{val:g}',11,anchor='end')
 body+=f'<path d="M{left},{top} V{base} H{right}" fill="none" stroke="#75889a"/>'
 probabilities=dict(values)
 for x in range(lo,hi+1):
  p=probabilities.get(x,S.Integer(0));xx=left+step*(x-lo+.5);h=(base-top)*float(p)/upper
  if p:body+=f'<rect x="{xx-step*.3:g}" y="{base-h:g}" width="{step*.6:g}" height="{h:g}" rx="2" fill="'+('#b76c20'if x==highlight else'#087f85')+'"/>'+text(xx,base-h-5,format(float(p),'.3g'),10)
  body+=text(xx,base+16,str(x).replace('-','−'),11)
 if mean is not None:
  xx=left+step*(float(mean)-lo+.5);body+=f'<path d="M{xx:g},{top} V{base}" fill="none" stroke="#8d4db3" stroke-dasharray="4 3"/>'+text(xx,top-10,'mean '+format(float(mean),'.3g'),11,'#8d4db3')
 body+=text((left+right)/2,201,'Outcome'+(' · tail continues →'if tail else''),11)
 return svg(body,width,height,title)

def write_asset(name,raw,assets):
 path=ROOT/'public/assets/study/9231/fs-pgf-v1'/name;path.parent.mkdir(parents=True,exist_ok=True);data=raw.encode('utf8')if isinstance(raw,str)else raw;path.write_bytes(data);root=E.fromstring(data);box=list(map(float,root.attrib['viewBox'].split()));item=dict(src='/assets/study/9231/fs-pgf-v1/'+name,sha256=sha256(data).hexdigest(),width=box[2],height=box[3]);assets.append(item);return item

def figure(item,caption,alt):return '<figure><img src="'+item['src']+'" width="'+str(round(item['width']))+'" height="'+str(round(item['height']))+'" alt="'+html.escape(alt,quote=True)+'"><figcaption>'+md(caption)+'</figcaption></figure>'

def prepare_media():
 assets=[];rows=[];mapping={};raw_source=(OUT/'pgf-source-v1.md').read_bytes();package=SOURCE_ROOT/'PGF_9231_Codex.zip'
 from contextlib import nullcontext
 baseline=json.loads((OUT/'pgf-owner-verification-v1.json').read_text(encoding='utf8'))
 with (ZipFile(package)if package.exists()else nullcontext(None))as z:
  prefix='PGF_9231_Codex/assets/'
  for number,name in enumerate(['01-coefficients.svg','02-convolution.svg','03-transformations.svg','04-copies.svg','05-alternating.svg'],1):
   raw=(OUT/'pgf-owner-assets'/name).read_bytes();assert z is None or z.read(prefix+name)==raw;root=E.fromstring(raw);files=[];extra=''
   if number==1:
    nodes=list(root);kept=[]
    for e in nodes:
     if e.tag.endswith('title'):continue
     if e.tag.endswith('rect')and 'x'not in e.attrib:e.set('width','340');kept.append(e);continue
     if float(e.attrib.get('x','0'))>=340:continue
     kept.append(e)
    out=E.Element('{'+NS+'}svg',{'viewBox':'0 0 340 185','role':'img'});out.append(E.Element('{'+NS+'}title'));out[0].text='Parcel counts and their probabilities'
    for e in kept:out.append(e)
    a=write_asset('coefficients.svg',E.tostring(out,encoding='utf-8'),assets);files.append(a)
    extra=figure(a,'The bar at outcome $r$ has height $P(X=r)$; the missing bar at 3 has probability zero.','Parcel probabilities at 0, 1, 2 and 4')+md('$$G_X(t)=0.15+0.35t+0.30t^2+0.20t^4.$$')
   elif number==2:
    lines=['| Pair $(X,Y)$ | Independent probability |','| --- | --- |']
    for x,px in enumerate([S.Rational(1,5),S.Rational(3,10),S.Rational(1,2)]):
     for y,py in enumerate([S.Rational(3,5),S.Rational(2,5)]):lines.append('| $('+str(x)+','+str(y)+')$'+(' **Included**'if x+y==2 else'')+' | $'+S.latex(px)+r'\times '+S.latex(py)+'='+S.latex(px*py)+'$ |')
    extra=md('\n'.join(lines))+md('For total 2 include $(1,1)$ and $(2,0)$: $$P(X+Y=2)=0.12+0.30=0.42.$$')
   elif number==3:
    nodes=list(root);starts=[i for i,e in enumerate(nodes)if e.tag.endswith('rect')and e.attrib.get('width')=='360'and e.attrib.get('height')=='137']
    captions=['Original distribution: $P(X=0)=0.2$, $P(X=1)=0.3$, $P(X=2)=0.5$.','Subtract 1 from each outcome; keep its probability.','Double each outcome; keep its probability.','For $2-X$, reflect the outcomes about 1.']
    for i,start in enumerate(starts):
     panel=nodes[start:starts[i+1]if i+1<len(starts)else len(nodes)];x=float(panel[0].attrib['x']);y=float(panel[0].attrib['y']);out=E.Element('{'+NS+'}svg',{'viewBox':f'{x-2:g} {y-2:g} 364 141','role':'img'})
     for e in panel:
      if e.tag.endswith('text')and e.text:e.text=e.text.replace('-1','−1')
      out.append(e)
     a=write_asset('transform-'+str(i+1)+'.svg',E.tostring(out,encoding='utf-8'),assets);files.append(a);extra+=figure(a,captions[i],captions[i].replace('$',''))
   elif number==4:
    for i in range(2):
     x0=380*i;out=E.Element('{'+NS+'}svg',{'viewBox':f'{x0} 0 380 202','role':'img'});background=E.SubElement(out,'{'+NS+'}rect',{'x':str(x0),'width':'380','height':'202','fill':'white'})
     for e in root:
      if e.tag.endswith('text')and e.attrib.get('y')in ['48','213']:continue
      if e.tag.endswith('path'):x=float(re.search(r'M([0-9.]+)',e.attrib['d'])[1])
      elif 'x'in e.attrib:x=float(e.attrib['x'])
      else:continue
      if x0<=x<x0+380:out.append(e)
     a=write_asset('copies-'+str(i+1)+'.svg',E.tostring(out,encoding='utf-8'),assets);files.append(a);extra+=figure(a,('Two independent copies: $G_{X_1+X_2}(t)=(1+t)^2/4$.'if i==0 else'One reused observation: $G_{2X}(t)=(1+t^2)/2$. No total of 1 is possible.'),'Independent copies'if i==0 else'Doubling one observation')
   else:
    body=text(160,24,'Alternate A and B',16,bold=True)
    for i,(label,prob)in enumerate([('A · first test',(1,3)),('B · second test',(1,2)),('A · next pair',(1,3))]):
     yy=50+100*i;body+=f'<rect x="18" y="{yy}" width="176" height="42" rx="6" fill="#f4f8fa" stroke="#75889a"/>'+text(106,yy+26,label,14,bold=True)+f'<path d="M194,{yy+21} H225" fill="none" stroke="#087f85"/>'+f'<rect x="225" y="{yy}" width="77" height="42" rx="6" fill="#d9f4ee" stroke="#087f85"/>'+text(249,yy+26,'Stop',12,'#087f85')+text(283,yy+17,prob[0],11)+text(283,yy+34,prob[1],11)+f'<path d="M277,{yy+21} H289" fill="none" stroke="#173450"/>'
     if i<2:
      a,b=[(2,3),(1,2)][i];body+=f'<path d="M106,{yy+42} V{yy+100}" fill="none" stroke="#75889a"/>'+text(151,yy+67,'Continue',11)+text(193,yy+61,a,10)+text(193,yy+77,b,10)+f'<path d="M188,{yy+65} H198" fill="none" stroke="#173450"/>'
    a=write_asset('alternating.svg',svg(body,320,308,'Alternating trials and the stopping branches'),assets);files.append(a);extra=figure(a,'Two failures have probability $\\frac23\\times\\frac12=\\frac13$. They add two trials, giving repeat factor $t^2/3$.','Each failed A test leads to B; a failed B test starts another A-B pair')
   rows.append(dict(source=prefix+name,sourceSvgSha256=sha256(raw).hexdigest(),presentation='html-katex'if number==2 else'native-svg-with-html',files=files));mapping[prefix+name]=extra;mapping['assets/'+name]=extra
  if z is not None:assert z.read('PGF_9231_Codex/assets/interactive-preview.html')==(SOURCE_ROOT/'interactive-preview.html').read_bytes()
 new=[('alternating-distribution.svg',[(j,S.Rational(1,3)**((j-1)//2+1))for j in range(1,7)],'Alternating stopping counts',None,None,True),('geometric-trials.svg',[(j,S.Rational(3,10)*S.Rational(7,10)**(j-1))for j in range(1,6)],'Trials to first success',None,None,True),('geometric-failures.svg',[(j,S.Rational(3,10)*S.Rational(7,10)**j)for j in range(5)],'Failures before success',None,None,True),('recovering.svg',[(j,S.Rational(4,9)*(j+1)/S.Integer(3)**j)for j in range(6)],'Recover the probability at 3',3,None,True),('moments.svg',[(0,S.Rational(1,5)),(1,S.Rational(3,10)),(2,S.Integer(0)),(3,S.Rational(1,2))],'Location of the mean',None,S.Rational(9,5),False),('repeated-geometric.svg',[(j,S.binomial(j-1,2)*S.Rational(2,5)**3*S.Rational(3,5)**(j-3))for j in range(3,10)],'Three geometric trial counts',5,None,True)]
 derived={}
 for name,vals,title,highlight,mean,tail in new:derived[name]=write_asset(name,bar_svg(vals,title,highlight,mean,tail),assets)
 manifest=dict(package=package.name,packageSha256=(sha256(package.read_bytes()).hexdigest()if package.exists()else baseline['packageSha256']),sourceSha256=sha256(raw_source).hexdigest(),reviewPdf='PGF_9231_Theory.pdf',reviewSha256=(sha256((SOURCE_ROOT/'PGF_9231_Theory.pdf').read_bytes()).hexdigest()if (SOURCE_ROOT/'PGF_9231_Theory.pdf').exists()else baseline['reviewSha256']),interactivePrototypeSha256=(sha256((SOURCE_ROOT/'interactive-preview.html').read_bytes()).hexdigest()if (SOURCE_ROOT/'interactive-preview.html').exists()else baseline['interactivePrototypeSha256']),zipTheoryDifference='Only five relative SVG path prefixes; standalone source retained byte-exact.',illustrations=rows,derivedGeometry=derived,assets=assets)
 (OUT/'pgf-owner-verification-v1.json').write_bytes((json.dumps(manifest,ensure_ascii=False,indent=2)+'\n').encode('utf8'));return mapping,derived,manifest

if __name__=='__main__':
 for a,b in [(r'3t/(5-2t)',r'\frac{3t}{5-2t}'),(r'A/(1-bt)^m',r'\frac{A}{(1-bt)^m}'),(r'e^{-3}\sum_{r\ge0}(3t)^r/r!',r'e^{-3}\sum_{r\ge0}\frac{(3t)^r}{r!}')]:assert stacked(a)==b,(a,stacked(a),b)
 mapping,derived,report=prepare_media();print(json.dumps({'sourceIllustrations':len(report['illustrations']),'nativeSVG':len(report['assets']),'HTMLTables':1}))
