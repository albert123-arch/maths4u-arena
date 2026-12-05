"""Owner-reviewed Rational functions v2; immutable old bank, new teaching identities."""
from pathlib import Path
import re,json,html,hashlib,copy,sys,xml.etree.ElementTree as ET
import sympy as S
ROOT=Path(__file__).resolve().parents[2]
OUT=ROOT/'content/original/9231-fp1'
LOCAL=ROOT/'.local/fp1-rational-learning-v2'
SRC=OUT/'rational-source-v2.md'
SOURCE=LOCAL/'Maths4U_9231_Chapter02_Rational_Functions_v2.md'
if not SRC.exists():SRC.write_bytes(SOURCE.read_bytes().replace(b'\r\n',b'\n'))
TEXT=SRC.read_text(encoding='utf8')
BASE=json.loads((OUT/'rational-v1.json').read_text(encoding='utf8'))
x,y=S.symbols('x y',real=True)
CHECKS=[];CELLS={};VARIANTS={};ASSET_MAP={};MANIFEST=[]
def val(v):return str(S.sympify(v)).replace('**','^')
def tex(v):return S.latex(S.sympify(v)).replace(r'\frac',r'\dfrac')
def math(t):return r'\('+t+r'\)'
def para(t):return '<p>'+t+'</p>'
def verify(tag,a,b):
 assert S.simplify(a-b)==0,(tag,a,b)
 CHECKS.append(tag)
def realroots(p):
 if S.simplify(p)==0:return []
 return sorted([S.simplify(a)for a in S.solve(p,x)if a.is_real is True],key=lambda a:float(a))
def unique(v):return sorted(set(v),key=lambda a:float(a))
def interval_text(a):
 if a==S.S.Reals:return '(-inf,inf)'
 if a==S.S.EmptySet:return 'none'
 if isinstance(a,S.Union):return ' U '.join(interval_text(b)for b in a.args)
 if isinstance(a,S.FiniteSet):return ','.join(val(t)for t in sorted(a,key=lambda v:float(v)))
 assert isinstance(a,S.Interval),a
 return ('('if a.left_open else'[')+('-inf'if a.start==-S.oo else val(a.start))+','+('inf'if a.end==S.oo else val(a.end))+(')'if a.right_open else']')
def allreal(excluded=()):return S.Complement(S.S.Reals,S.FiniteSet(*excluded))
def pairtext(coords):return ';'.join('('+val(a)+','+val(b)+')'for a,b in coords)or'none'
def field(key,label,expected,kind='number',**kw):
 return dict(key=key,label=label,type=kind,expected=val(expected)if kind in ['number','polynomial','equation']and not isinstance(expected,str)else expected,**kw)
def number(k,l,v):return field(k,l,v)
def aset(k,l,v,var='x'):return field(k,l,interval_text(v)if isinstance(v,S.Set)else v,'set',variables=[var])
def points(k,l,v):return field(k,l.replace('(coordinates, or none)','(x, y), or none').replace('(coordinates)','(x, y)'),pairtext(v),'pairs')
def equation(k,l,v):return field(k,l,val(v),'equation',variables=['x','y'])
def choice(k,l,ans,opts):return field(k,l,ans,'choice',options={a:para(b)for a,b in opts.items()})
def ratio(k,l,v):
 n,d=S.fraction(S.cancel(v));return field(k,l,[val(n),val(d)],'ratio',variables=['x'])
def rational(n,d=1):return S.Mul(n,S.Pow(d,-1,evaluate=False),evaluate=False)
def features(f,excluded=()):
 n,d=S.fraction(f);r=S.cancel(f);rn,rd=S.fraction(r)
 exclusions=unique(realroots(d)+list(excluded));poles=realroots(rd)
 holes=[(a,S.simplify(S.limit(r,x,a)))for a in exclusions if a not in poles]
 roots=[a for a in realroots(rn)if a not in exclusions]
 coords=[(a,S.Integer(0))for a in roots]
 if S.Integer(0)not in exclusions:coords.append((S.Integer(0),S.simplify(r.subs(x,0))))
 coords=list(dict.fromkeys(coords))
 stat=[(a,S.simplify(r.subs(x,a)))for a in realroots(S.fraction(S.cancel(S.diff(r,x)))[0])if a not in exclusions]
 q,rem=S.div(rn,rd,x)
 return dict(f=r,n=rn,d=rd,excluded=exclusions,poles=poles,holes=holes,roots=roots,intercepts=coords,stationary=stat,quotient=q,remainder=rem)
def rational_range(f,excluded=()):
 z=features(f,excluded);p=S.Poly(z['n']-y*z['d'],x)
 co=p.all_coeffs();degree=p.degree()
 if degree==0:return S.FiniteSet(S.cancel(f))
 breaks=[]
 if degree==2:breaks+=S.solve(S.discriminant(p.as_expr(),x),y)
 breaks+=S.solve(co[0],y)
 breaks+=[b for a,b in z['holes']]
 breaks=unique([S.simplify(b)for b in breaks if b.is_real is True])
 def reachable(t):
  roots=S.solve(S.simplify(p.as_expr().subs(y,t)),x)
  if S.simplify(p.as_expr().subs(y,t))==0:return True
  return any(r.is_real is True and not any(S.simplify(r-a)==0 for a in z['excluded'])for r in roots)
 answer=S.S.EmptySet;bounds=[-S.oo]+breaks+[S.oo]
 for a,b in zip(bounds,bounds[1:]):
  t=b-1 if a==-S.oo and b!=S.oo else a+1 if b==S.oo and a!=-S.oo else S.Integer(0)if a==-S.oo else (a+b)/2
  if reachable(t):answer=S.Union(answer,S.Interval.open(a,b))
 for b in breaks:
  if reachable(b):answer=S.Union(answer,S.FiniteSet(b))
 CHECKS.append('range:'+str(f)+' => '+str(answer));return answer

def ffields(f,stat=False,domain=True,intercepts=True,holes=False,derivative=False,exclude=()):
 z=features(f,exclude);fs=[]
 if domain:fs.append(aset('domain','Domain (values of x)',allreal(z['excluded'])))
 fs.append(aset('poles','Vertical asymptotes: x-values (or none)',','.join(val(a)for a in z['poles'])or'none'))
 if S.degree(z['quotient'],x)<=1 and S.degree(z['d'],x)>0:fs.append(equation('end','Horizontal or oblique asymptote',y-z['quotient']))
 if intercepts:fs.append(points('intercepts','Axis intercepts (coordinates, or none)',z['intercepts']))
 if holes:fs.append(points('holes','Missing points (coordinates, or none)',z['holes']))
 if derivative:fs.append(ratio('derivative','Derivative',S.diff(z['f'],x)))
 if stat:fs.append(points('stationary','Stationary points (coordinates, or none)',z['stationary']))
 return fs

def solve_ineq(f,op,rhs=0,exclude=()):
 rel={'<':S.Lt,'<=':S.Le,'>':S.Gt,'>=':S.Ge}[op](S.cancel(f)-rhs,0)
 ans=S.solve_univariate_inequality(rel,x,relational=False)
 z=features(f,exclude);ans=S.Intersection(ans,allreal(z['excluded']))
 CHECKS.append(str(rel)+' => '+str(ans));return ans

def image_html(path,alt):
 figures=ASSET_MAP.get(path)
 assert figures,('Missing graph',path)
 return ''.join(para('<img src="'+src+'" alt="'+html.escape(alt+(f' Panel {i+1} of {len(figures)}.'if len(figures)>1 else''),quote=True)+'" width="560" height="'+str(round(560*h/w))+'">')for i,(src,w,h)in enumerate(figures))+para('<em>'+html.escape(alt)+'</em>')

def md(raw):
 slots=[]
 def stash(m):
  t=m.group(0);slots.append((r'\['+t[2:-2].strip()+r'\]')if t.startswith('$$')else math(t[1:-1].strip()))
  return 'RATIONALMATHSLOT'+str(len(slots)-1)+'END'
 raw=re.sub(r'\$\$[\s\S]*?\$\$|(?<!\\)\$(?!\$)[\s\S]*?(?<!\\)\$',stash,raw.strip())
 images=[]
 def img(m):
  images.append(image_html(m[2],m[1]));return '\n\nRATIONALIMAGE'+str(len(images)-1)+'END\n\n'
 raw=re.sub(r'!\[([^\]]*)\]\((graphs/[a-zA-Z0-9_]+\.svg)\)',img,raw)
 def inline(s):
  s=html.escape(s,quote=False);s=re.sub(r'\*\*(.+?)\*\*',r'<strong>\1</strong>',s);s=re.sub(r'\*(.+?)\*',r'<em>\1</em>',s);return s
 lines=raw.splitlines();out=[];i=0
 while i<len(lines):
  line=lines[i].strip()
  if not line or line=='---'or line.startswith('**LESSON')or line.startswith('**TEACHER SOLUTIONS'):i+=1;continue
  if re.match(r'^RATIONALIMAGE\d+END$',line):out.append(line);i+=1;continue
  if re.match(r'^#{2,4} ',line):
   level=min(4,len(line.split(' ')[0]));out.append('<h'+str(level)+'>'+inline(line[level+1:])+'</h'+str(level)+'>');i+=1;continue
  if line.startswith('|'):
   rows=[]
   while i<len(lines)and lines[i].strip().startswith('|'):
    row=[c.strip()for c in lines[i].strip().strip('|').split('|')];i+=1
    if all(re.fullmatch('[: -]+',c)for c in row):continue
    rows.append(row)
   out.append('<div class="table-scroll"><table><thead><tr>'+''.join('<th scope="col">'+inline(c)+'</th>'for c in rows[0])+'</tr></thead><tbody>'+''.join('<tr>'+''.join('<td>'+inline(c)+'</td>'for c in row)+'</tr>'for row in rows[1:])+'</tbody></table></div>');continue
  if re.match(r'^(?:\d+\.\s+|- )',line):
   ordered=bool(re.match(r'^\d+\.',line));tag='ol'if ordered else'ul';items=[]
   while i<len(lines):
    l=lines[i].strip()
    if not l:i+=1;continue
    if not re.match(r'^(?:\d+\.\s+|- )',l):break
    items.append(re.sub(r'^(?:\d+\.\s+|- )','',l));i+=1
   out.append('<'+tag+'>'+''.join('<li>'+inline(v)+'</li>'for v in items)+'</'+tag+'>');continue
  buf=[line];i+=1
  while i<len(lines)and lines[i].strip()and not re.match(r'^(?:#{2,4} |\||RATIONALIMAGE)',lines[i].strip()):buf.append(lines[i].strip());i+=1
  out.append(para(inline(' '.join(buf))))
 result=''.join(out)
 for j,v in enumerate(images):result=result.replace('RATIONALIMAGE'+str(j)+'END',v)
 for j,v in enumerate(slots):result=result.replace('RATIONALMATHSLOT'+str(j)+'END',v)
 assert '$'not in result and ':::'not in result,result[:100]
 return result

# Static first-party SVG only. Crop multi-panel drawings rather than shrinking
# both axes into an unreadable mobile thumbnail. Source colours are unchanged.
NS='http://www.w3.org/2000/svg';ET.register_namespace('',NS);ET.register_namespace('xlink','http://www.w3.org/1999/xlink')
ASSETDIR=ROOT/'public/assets/study/9231/fp1-rational-v2';ASSETDIR.mkdir(parents=True,exist_ok=True)
for file in sorted((LOCAL/'graphs').glob('*.svg')):
 data=file.read_bytes();root=ET.fromstring(data)
 # Matplotlib stores shared glyph definitions inside the first axis. Hoist
 # definitions before dropping another panel, or labels lose their letters.
 shared=ET.Element('{'+NS+'}defs')
 for node in list(root.iter()):
  for child in list(node):
   if child.tag=='{'+NS+'}defs':
    for definition in child:shared.append(copy.deepcopy(definition))
    node.remove(child)
 root.insert(0,shared)
 assert not re.search(rb'<(?:image|script|foreignObject)\b|(?:href|src)=["\'](?:https?:|data:|//)',data),file
 allaxes=[n for n in root.iter()if n.attrib.get('id','').startswith('axes_')]
 # Ignore Matplotlib's deliberately empty subplot. Do not mistake a 2x2
 # arrangement of three curves for four side-by-side panels.
 axes=[n for n in allaxes if any(c.attrib.get('id','').startswith('patch_')for c in n)]
 boxes=[]
 for ax in axes:
  patch=next(c for c in ax if c.attrib.get('id','').startswith('patch_'))
  nums=list(map(float,re.findall(r'-?\d+(?:\.\d+)?',next(iter(patch)).attrib['d'])))
  boxes.append(((min(nums[0::2])+max(nums[0::2]))/2,(min(nums[1::2])+max(nums[1::2]))/2))
 def clusters(vs):
  out=[]
  for v in sorted(vs):
   if not out or abs(v-out[-1])>3:out.append(v)
  return out
 cols=clusters([a for a,b in boxes]);rows=clusters([b for a,b in boxes])
 assert axes and len(cols)*len(rows)<=4,file
 view=list(map(float,root.attrib['viewBox'].split()));w,h=view[2:]
 paths=[]
 for i in range(len(axes)if len(axes)>1 else 1):
  tree=copy.deepcopy(root)
  if len(axes)>1:
   selected=axes[i].attrib['id']
   for parent in tree.iter():
    for child in list(parent):
     if child.attrib.get('id','').startswith('axes_')and child.attrib['id']!=selected:parent.remove(child)
   if len(rows)>1:
    col=min(range(len(cols)),key=lambda j:abs(cols[j]-boxes[i][0]));row=min(range(len(rows)),key=lambda j:abs(rows[j]-boxes[i][1]))
    left=w*col/len(cols);top=h*row/len(rows);pw=w/len(cols);ph=h/len(rows)
    tree.set('viewBox',f'{left:.6f} {top:.6f} {pw:.6f} {ph:.6f}')
   else:
    left=w*i/len(axes);pw=w/len(axes);ph=h;tree.set('viewBox',f'{left:.6f} 0 {pw:.6f} {h:.6f}')
  else:pw=w;ph=h
  tree.set('width',str(round(pw,5)));tree.set('height',str(round(ph,5)))
  name=file.stem.replace('_','-')+(f'-panel-{i+1}'if len(axes)>1 else'')+'.svg'
  output=ASSETDIR/name
  output.write_bytes(re.sub(rb'[\t ]+$',b'',ET.tostring(tree,encoding='utf8',xml_declaration=True),flags=re.M))
  paths.append(('/assets/study/9231/fp1-rational-v2/'+name,pw,ph))
  MANIFEST.append(dict(source='graphs/'+file.name,file=str(output.relative_to(ROOT)).replace('\\','/'),sourceSha256=hashlib.sha256(data).hexdigest(),sha256=hashlib.sha256(output.read_bytes()).hexdigest(),panel=i+1,panels=len(axes),width=pw,height=ph))
 ASSET_MAP['graphs/'+file.name]=paths

# Parse repeated print-page headings without dropping their continuation text.
lessonmatches=list(re.finditer(r'^## Lesson (\d+): (.+)$',TEXT,re.M));PARSED=[]
solutions={}
for chunk in re.split(r'^## Solutions: ',TEXT,flags=re.M)[1:]:
 tag=re.search(r'\*\*TEACHER SOLUTIONS\s*\|\s*LESSON (\d+)',chunk);assert tag
 n=int(tag[1]);clean=re.sub(r'^\*\*TEACHER SOLUTIONS[^\n]*\n','',chunk,flags=re.M)
 for m in re.finditer(r'^### ([^\n]+)\n(.*?)(?=^### |\Z)',clean,re.M|re.S):
  key=m[1].replace('Question ','');assert (n,key)not in solutions,(n,key);solutions[n,key]=m[2].strip().removesuffix('---').strip()
for i,m in enumerate(lessonmatches):
 n=int(m[1]);raw=TEXT[m.end():lessonmatches[i+1].start()if i+1<len(lessonmatches)else TEXT.index('## Revision sheet:')]
 main,practice=re.split(r'^## Practice: [^\n]+\n',raw,maxsplit=1,flags=re.M)
 your,independent=practice.split('### Independent practice',1)
 yt={t[1]:t[2].strip()for t in re.finditer(r'^\*\*([AB])\.\*\*\s*(.*?)(?=^\*\*[AB]\.\*\*|\Z)',your,re.M|re.S)}
 qs={int(t[1]):t[2].strip().removesuffix('---').strip()for t in re.finditer(r'^\*\*(\d+)\.\*\*\s*(.*?)(?=^\*\*\d+\.\*\*|\Z)',independent,re.M|re.S)}
 assert len(yt)==2 and len(qs)==(8 if n==10 else 6),(n,len(yt),len(qs))
 PARSED.append(dict(n=n,title=m[2],main=main,yt=yt,practice=qs,answers={k:v for(a,k),v in solutions.items()if a==n}))
assert len(PARSED)==10 and len(solutions)==92

def put(n,key,fields):
 assert (n,key)not in CELLS and len(fields)<=12,(n,key,len(fields));CELLS[n,key]=fields

def divisionfields(f):
 z=features(f);cross=[]
 if z['remainder']!=0:cross=[(a,S.simplify(z['quotient'].subs(x,a)))for a in realroots(z['remainder'])if a not in z['excluded']]
 return [field('quotient','Polynomial quotient',z['quotient'],'polynomial',variables=['x']),field('remainder','Remainder',z['remainder'],'polynomial',variables=['x']),aset('poles','Vertical asymptotes: x-values (or none)',','.join(val(a)for a in z['poles'])or'none'),equation('end','Horizontal or oblique asymptote',y-z['quotient']),points('crossing','Intersections with the non-vertical asymptote (coordinates, or none)',cross)]

def rangefields(f,extra=()):
 z=features(f);p=S.Poly(z['n']-y*z['d'],x)
 fs=[aset('range','Range (values of y)',rational_range(f),var='y')]
 if p.degree()==2:fs.append(field('discriminant','Discriminant as a polynomial in y',S.expand(S.discriminant(p.as_expr(),x)),'polynomial',variables=['y']))
 return fs+list(extra)

def reciprocalfields(f,stat=True):
 old=features(f);r=1/old['f']
 return [ratio('reciprocal','Reciprocal function',r)]+ffields(r,stat=stat,holes=bool(old['excluded']),exclude=old['excluded'])

def modulusfields(f,mode):
 z=features(f);q=z['quotient'];fs=[]
 if mode=='output':
  fs=[aset('reflected','Original intervals reflected in the x-axis',solve_ineq(f,'<'))]
  roots=z['roots'];poles=z['poles'];ex=z['excluded'];yi=S.Abs(z['f'].subs(x,0))if 0 not in ex else None
  left=S.simplify(q*(-1 if S.limit(z['f'],x,-S.oo)<0 else 1));right=S.simplify(q*(-1 if S.limit(z['f'],x,S.oo)<0 else 1))
 else:
  roots=unique([s*a for a in z['roots']if a>=0 for s in [-1,1]])
  poles=unique([s*a for a in z['poles']if a>=0 for s in [-1,1]])
  ex=unique([s*a for a in z['excluded']if a>=0 for s in [-1,1]])
  yi=z['f'].subs(x,0)if 0 not in ex else None;left=q.subs(x,-x);right=q
  fs=[aset('domain','Domain (values of x)',allreal(ex))]
 fs+=[aset('poles','Vertical asymptotes: x-values (or none)',','.join(val(a)for a in poles)or'none')]
 if S.degree(z['d'],x)>0 and S.degree(q,x)<=1:fs += [equation('left_end','Left-tail asymptote',y-left),equation('right_end','Right-tail asymptote',y-right)]
 coords=[(r,S.Integer(0))for r in roots]+([(S.Integer(0),yi)]if yi is not None else[])
 fs.append(points('intercepts','Axis intercepts (coordinates, or none)',list(dict.fromkeys(coords))))
 return fs

def squaredfields(f):
 z=features(f);dom=solve_ineq(f,'>=');poles=[]
 for p in z['poles']:
  near=dom.intersect(S.Interval.open(p-S.Rational(1,1000000),p+S.Rational(1,1000000)))
  if near!=S.S.EmptySet:poles.append(p)
 coords=[(a,S.Integer(0))for a in z['roots']]
 if dom.contains(0)==True:
  b=S.sqrt(z['f'].subs(x,0));coords+=list(dict.fromkeys([(S.Integer(0),-b),(S.Integer(0),b)]))
 fs=[aset('domain','Domain of the real relation (values of x)',dom),aset('poles','Vertical asymptotes: x-values (or none)',','.join(val(a)for a in poles)or'none'),points('intercepts','Axis intercepts (coordinates, or none)',coords)]
 # A positive finite limit produces two horizontal asymptotes; zero produces one.
 lim=S.limit(z['f'],x,S.oo)
 if lim.is_finite and lim>=0:fs.append(aset('horizontal','Horizontal asymptotes: y-values',','.join(val(a)for a in unique([-S.sqrt(lim),S.sqrt(lim)])),var='y'))
 return fs

def appendineq(fs,f,op,rhs=0,key='intervals',label='Solution set (values of x)',exclude=()):return fs+[aset(key,label,solve_ineq(f,op,rhs,exclude))]

# Every supplied Your Turn and independent question has a complete result map.
put(1,'A',ffields(5/(x+2)));put(1,'B',ffields((2*x-1)/(x-3)))
put(1,1,ffields(-4/(x+1)));put(1,2,ffields((x-4)/(x+2)))
put(1,3,[aset('domain','Domain (values of x)',allreal([3])),points('holes','Missing point (coordinates)',[(3,6)]),choice('pole','Is x = 3 a vertical asymptote?','B',{'A':'Yes: the original denominator is zero.','B':'No: the finite limit is 6, so there is a hole.'})])
put(1,4,[aset('domain','Domain (values of x)',allreal([-2,1])),aset('poles','Vertical asymptotes: x-values','1'),points('holes','Missing point (coordinates)',[(-2,-S.Rational(1,3))])])
put(1,5,[aset('poles','Vertical asymptotes: x-values (or none)','none'),equation('end','Horizontal asymptote',y),points('crossing','Intersection with the horizontal asymptote (coordinates)',[(2,0)])])
put(1,6,[choice('left','As x approaches 2 from the left','A',{'A':r'$y\to+\infty$','B':r'$y\to-\infty$','C':r'$y\to0$'}),choice('right','As x approaches 2 from the right','C',{'A':r'$y\to-\infty$','B':r'$y\to0$','C':r'$y\to+\infty$'})])
put(2,'A',divisionfields((3*x*x-2*x+1)/(x+2)));put(2,'B',divisionfields((4*x*x+x-2)/(2*x*x+3)))
for j,f in [(1,(5*x-3)/(2*x+1)),(2,(x*x+2*x+7)/(x-3)),(4,(3*x*x+2*x+4)/(x*x+2)),(5,(x-4)/(x*x+9))]:put(2,j,divisionfields(f))
put(2,3,[number('a','Value of a',-5),number('c','Value of c',13),aset('poles','Vertical asymptotes: x-values','-3/2')]);verify('L2 parameter division',(2*x*x-5*x+1)-(2*x+3)*(x-4),13)
put(2,6,appendineq(divisionfields((2*x*x+x-1)/(x*x-4)),(2*x*x+x-1)/(x*x-4),'>',2,label='Intervals above the horizontal asymptote'))
LINEAR={1:(x*x+2*x+5)/(x+1),2:(x*x-4)/(x-1),3:(2*x*x-3*x+5)/(2*x-1),4:(x*x-6*x+6)/(x-3),5:(4*x+5)/(2*x-3),6:(-x*x+3*x+2)/(x+1),'A':(x*x+9)/x,'B':(x*x-5*x+4)/(x-2)}
for j,f in LINEAR.items():put(3,j,ffields(f,stat=True,derivative=True))
QUADRATIC={1:x/((x-2)*(x+3)),2:(x*x+1)/(x*x-4),3:(x+3)/(x+1)**2,4:3*x/(x*x+9),5:(x*x-1)/(x*x+4),6:(x*x+x+2)/(x*x-1),'A':3/(x*x-9),'B':(x-1)/(x*x+1)}
for j,f in QUADRATIC.items():put(4,j,ffields(f,stat=True,derivative=True))
CELLS[4,4]+= [number('lower','Exact lower bound',-S.Rational(1,2)),number('upper','Exact upper bound',S.Rational(1,2))]
CELLS[4,6]+=[points('crossing','Intersection with the horizontal asymptote (coordinates)',[(-3,1)])]
RANGES={1:(3*x-2)/(x+1),2:(x*x-4)/x,3:(x*x+2*x+2)/(x*x+1),4:(2*x*x+1)/(x*x+1),5:x/(x*x+1),6:(x*x+2*x+5)/(x-1),'A':(x*x+9)/x,'B':2/(x*x+2)}
for j,f in RANGES.items():put(5,j,rangefields(f))
CELLS[5,3]+=[points('stationary','Points attaining the bounds (coordinates)',features(RANGES[3])['stationary'])]
CELLS[5,5]+=[choice('zero_count','Number of solutions at level k = 0','B',{'A':'0','B':'1','C':'2'}),choice('inner_count','Number of solutions when 0 < |k| < 1/2','C',{'A':'0','B':'1','C':'2'}),choice('end_count','Number at each endpoint |k| = 1/2','B',{'A':'0','B':'1','C':'2'}),choice('outer_count','Number when |k| > 1/2','A',{'A':'0','B':'1','C':'2'})]
CELLS[5,6]+=[points('stationary','Points attaining the bounds (coordinates)',features(RANGES[6])['stationary'])]
f=(2*x+1)/(x-2);put(6,'A',appendineq(ffields(f),f,'>',1))
f=(x*x-4)/(x*x-9);put(6,'B',appendineq(ffields(f,stat=True),f,'<='))
f=(x-3)/(x+2);put(6,1,appendineq(ffields(f),f,'>'))
f=(x*x+9)/x;put(6,2,ffields(f,stat=True)+[number('k5','Number of solutions when k = 5',0),number('k6','Number of solutions when k = 6',1),number('k8','Number of solutions when k = 8',2)])
for j,f,op,rhs in [(3,(x*x-1)/(x-3),'>=',0),(4,(x+2)/((x-1)*(x+3)),'>',1),(6,(x-1)/(x+2)**2,'<=',0)]:put(6,j,appendineq(ffields(f,stat=True),f,op,rhs))
f=(x*x+1)/(x*x-4);put(6,5,ffields(f,stat=True)+[aset('intervals','Solution set for 1 < f(x) <= 2',S.Intersection(solve_ineq(f,'>',1),solve_ineq(f,'<=',2)))])
RECIP={1:x*x-x-6,2:(x+2)**2,3:(x-3)/(x+2),4:(2*x+1)/(x*x+1),5:(x*x+4)/(x-1),6:(x*x-4)/(x*x+1),'A':x*x-9,'B':x*x+2*x+5}
for j,f in RECIP.items():put(7,j,reciprocalfields(f))
CELLS[7,1]+=[points('level','Intersections with y = 1 (coordinates)',[(a,1)for a in realroots(RECIP[1]-1)])]
CELLS[7,2]+=[aset('range','Range of the reciprocal (values of y)',S.Interval.open(0,S.oo),var='y')]
CELLS[7,6]+=[aset('intervals','Solution set for 1/f(x) >= 1',solve_ineq(1/RECIP[6],'>=',1))]
MODULUS={1:((x*x-4)/(x-1),'output'),2:((x*x-4)/(x-1),'input'),3:((x+1)/(x-3),'output'),4:((2*x-3)/(x+2),'input'),5:((x*x-1)/(x*x-4),'output'),6:((x*x+1)/(x-2),'input'),'A':((x-3)/(x+1),'output'),'B':((x+2)/(x-1),'input')}
for j,(f,mode)in MODULUS.items():put(8,j,modulusfields(f,mode))
CELLS[8,3]+=[aset('intervals','Solution set for |f(x)| < 1',S.Intersection(solve_ineq(MODULUS[3][0],'>',-1),solve_ineq(MODULUS[3][0],'<',1)))];CELLS[8,5]+=[aset('intervals','Solution set for |f(x)| <= 1',S.Intersection(solve_ineq(MODULUS[5][0],'>=',-1),solve_ineq(MODULUS[5][0],'<=',1)))];CELLS[8,6]+=[aset('negative','Intervals where f(|x|) is negative',S.Interval.open(-2,2))]
SQUARED={1:x*x-4,2:(9-x*x)/(x*x+1),3:(2*x+3)/(x-1),4:(x+2)/(x-1)**2,5:(x*x+1)/(x+1),6:(x*x-1)/(x*x+1),'A':x-2,'B':(x-1)/(x+2)}
for j,f in SQUARED.items():put(9,j,squaredfields(f))
CELLS[9,1]+=[equation('oblique1','One oblique asymptote',y-x),equation('oblique2','The other oblique asymptote',y+x)]
CELLS[9,2]+=[aset('range','Range (values of y)',S.Interval(-3,3),var='y')]
CELLS[9,4]+=[aset('levels','x-coordinates at which y = 1 or y = -1',','.join(val(a)for a in realroots((x-1)**2-x-2)))]
CELLS[9,6]+=[choice('inside','Number of points when |k| < 1, including k = 0','C',{'A':'0','B':'1','C':'2'}),choice('outside','Number of points when |k| >= 1','A',{'A':'0','B':'1','C':'2'})]
f=(x*x+4)/(x-1);put(10,'A',ffields(f,stat=True)+rangefields(f))
f=(x*x-1)/(x*x+2);put(10,'B',appendineq(ffields(f,stat=True),f,'>=',S.Rational(1,2))+[aset('reflected','Intervals reflected for |f(x)|',solve_ineq(f,'<'))])
f=(x*x-3*x+6)/(x-1);put(10,1,appendineq(ffields(f,stat=True)+rangefields(f),f,'>',x-2))
f=(2*x*x+x-3)/(x*x-4);put(10,2,appendineq(ffields(f,stat=True)+[points('crossing','Intersection with the horizontal asymptote (coordinates)',[(-5,2)])],f,'<=',2))
f=(x*x+2*x+4)/(x*x+1);put(10,3,ffields(f,stat=True)+rangefields(f)+[points('crossing','Intersection with the horizontal asymptote (coordinates)',[(-S.Rational(3,2),1)])])
f=(x*x+3*x-4)/(x-2);base=ffields(f,stat=True)
trans=modulusfields(f,'input');trans=[{**a,'key':'trans_'+a['key'],'label':'f(|x|): '+a['label']}for a in trans if a['key']in ['poles','intercepts','left_end','right_end']]
put(10,4,base+trans+[aset('intervals','Solution set for f(|x|) >= 0',S.Union(S.Interval(-1,1),S.Interval.open(-S.oo,-2),S.Interval.open(2,S.oo)))])
f=x*x-2*x-3;rec=features(1/f);put(10,5,[points('parabola_axis','Parabola: axis intercepts (coordinates)',features(f)['intercepts']),points('parabola_vertex','Parabola: stationary point (coordinates)',features(f)['stationary']),aset('recip_poles','Reciprocal: vertical asymptotes (x-values)','-1,3'),equation('recip_end','Reciprocal: horizontal asymptote',y),points('recip_stat','Reciprocal: stationary point (coordinates)',rec['stationary']),aset('squared_domain','Domain of the real relation y^2 = f(x)',solve_ineq(f,'>='))])
f=(x*x-4*x+7)/(x-2);put(10,6,[number('a','Value of a',-4),number('b','Value of b',7)]+ffields(f,stat=True)+rangefields(f))
f=(x*x+1)/(x*x-1);a=S.Intersection(solve_ineq(f,'>=',-2),solve_ineq(f,'<=',2))
put(10,7,ffields(f,stat=True)+[aset('negative','Solution set for f(x) <= -2',solve_ineq(f,'<=',-2)),aset('absolute','Solution set for |f(x)| <= 2',a)])
put(10,8,[aset('poles','Vertical asymptotes: x-values','0'),equation('end','Oblique asymptote',y-x),choice('derivative','Correct derivative for general k','B',{'A':r'$1+k/x^2$','B':r'$1-k/x^2$','C':r'$2x+k$'}),choice('points','Stationary points when k > 0','A',{'A':r'$(-\sqrt{k},-2\sqrt{k})$ and $(\sqrt{k},2\sqrt{k})$','B':r'$(-k,-2k)$ and $(k,2k)$','C':'There are no stationary points.'}),choice('negative_k','When k < 0','C',{'A':'There are two stationary points.','B':'The graph is decreasing on both branches.','C':r'$f\prime(x)>0$ throughout its domain; no stationary points.'}),choice('counts','For k > 0, the number of real solutions','B',{'A':r'Two for every real $m$.','B':r'$0,1,2$ as $|m|$ is less than, equal to, greater than $2\sqrt{k}$, respectively.','C':r'$2,1,0$ as $|m|$ is less than, equal to, greater than $2\sqrt{k}$, respectively.'})])
# Closed-endpoint, holes and the degenerate equation are independently checked.
assert rational_range((x*x+1)/(x*x+2))==S.Interval(S.Rational(1,2),1,right_open=True)
assert rational_range((x*x+2*x+3)/(x*x+1))==S.Interval(2-S.sqrt(2),2+S.sqrt(2))
assert rational_range((2*x*x+1)/(x*x+1))==S.Interval(1,2,right_open=True)
assert len(CELLS)==82
for key,fs in CELLS.items():
 assert len(fs)<=12 and len({f['key']for f in fs})==len(fs),key
 for f in fs:
  if f['type']=='choice':f['options']={k:md(re.sub(r'^<p>|</p>$','',v))for k,v in f['options'].items()}

# Fresh, friendly-number practice families for spaced review. Source independent
# questions stay in the lesson, not duplicated as a second bank with the same data.
import math as M
BLUE='#2459d3';ORANGE='#b86625';GREEN='#338064';GREY='#58677c'
def plot_graph(name,f,mode='ordinary',excluded=(),level=None):
 z=features(f,excluded);zplot=features(1/z['f'],z['excluded'])if mode=='reciprocal'else z
 poles=zplot['poles']
 if mode=='input':poles=unique([sg*a for a in poles if a>=0 for sg in [-1,1]])
 stat=zplot['stationary'];xs=[float(a)for a in poles]+[float(a)for a,b in stat]+[float(a)for a in zplot['roots']]
 extent=max(6,min(15,max([abs(a)for a in xs]+[0])+3));bound=max(5,min(20,max([abs(float(b))for a,b in stat if b.is_finite]+[0])+3))
 if mode=='squared':bound=max(3,min(8,M.sqrt(bound)))
 left,top,pw,ph=58,20,554,352
 X=lambda t:left+(t+extent)*pw/(2*extent)
 Y=lambda t:top+(bound-t)*ph/(2*bound)
 parts=['<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420" viewBox="0 0 640 420" role="img"><title>Checked rational-curve solution sketch</title><desc>Blue curve, orange dashed limiting lines and, where needed, a green comparison level. The exact coordinates are stated in the text.</desc><rect width="640" height="420" fill="white"/><defs><clipPath id="plot"><rect x="58" y="20" width="554" height="352"/></clipPath></defs>']
 def line(x1,y1,x2,y2,color,dash='',width=1):return f'<line x1="{X(x1):.3f}" y1="{Y(y1):.3f}" x2="{X(x2):.3f}" y2="{Y(y2):.3f}" stroke="{color}" stroke-width="{width}"'+(f' stroke-dasharray="{dash}"'if dash else'')+'/>'
 step=1 if extent<=7 else 2
 for t in range(-int(extent)+1,int(extent),step):
  parts.append(line(t,-bound,t,bound,'#e9eef6'))
  if t:parts.append(f'<text x="{X(t):.2f}" y="392" text-anchor="middle">{t}</text>')
 for t in range(-int(bound)+1,int(bound),1 if bound<=7 else 2):
  parts.append(line(-extent,t,extent,t,'#e9eef6'))
  if t:parts.append(f'<text x="46" y="{Y(t)+4:.2f}" text-anchor="end">{t}</text>')
 parts.append('<g clip-path="url(#plot)">');parts+=[line(-extent,0,extent,0,GREY),line(0,-bound,0,bound,GREY)]
 for p in poles:
  if abs(float(p))<extent:parts.append(line(float(p),-bound,float(p),bound,ORANGE,'6 5',1.5))
 q=zplot['quotient']
 if S.degree(zplot['d'],x)>0 and S.degree(q,x)<=1 and mode in ['ordinary','reciprocal','input','output']:
  if mode=='input':lines=[(q.subs(x,-x),-extent,0),(q,0,extent)]
  elif mode=='output':
   lsign=-1 if S.limit(zplot['f'],x,-S.oo)<0 else 1;rsign=-1 if S.limit(zplot['f'],x,S.oo)<0 else 1
   lines=[(lsign*q,-extent,0),(rsign*q,0,extent)]
  else:lines=[(q,-extent,extent)]
  for eq,a,b in lines:parts.append(line(a,float(eq.subs(x,a)),b,float(eq.subs(x,b)),ORANGE,'6 5',1.5))
 if mode=='squared':
  lim=S.limit(zplot['f'],x,S.oo)
  if lim.is_finite and lim>=0:
   for at in unique([-S.sqrt(lim),S.sqrt(lim)]):parts.append(line(-extent,float(at),extent,float(at),ORANGE,'6 5',1.5))
  elif S.degree(zplot['n'],x)-S.degree(zplot['d'],x)==2:
   for sign in [-1,1]:parts.append(line(-extent,-sign*extent,extent,sign*extent,ORANGE,'6 5',1.5))
 if level is not None:parts.append(line(-extent,float(level),extent,float(level),GREEN,'3 4',1.5))
 fn=S.lambdify(x,zplot['f'],'math');cuts=[-extent]+[float(p)for p in poles if abs(float(p))<extent]+[extent]
 for a,b in zip(cuts,cuts[1:]):
  for sign in ([-1,1]if mode=='squared'else[1]):
   pts=[]
   def flush():
    if len(pts)>1:parts.append('<polyline fill="none" stroke="'+BLUE+'" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" points="'+' '.join(pts)+'"/>')
    pts.clear()
   for i in range(900):
    t=a+(b-a)*(i+.2)/900
    try:
     value=float(fn(abs(t)if mode=='input'else t))
     if mode=='output':value=abs(value)
     if mode=='squared':value=sign*M.sqrt(value)
     if not M.isfinite(value)or abs(value)>bound*1.1:flush();continue
     pts.append(f'{X(t):.3f},{Y(value):.3f}')
    except(ValueError,ZeroDivisionError,OverflowError):flush()
   flush()
 holes=zplot['holes']if mode=='reciprocal'else z['holes']if mode=='ordinary'else[]
 for a,b in holes:parts.append(f'<circle cx="{X(float(a)):.3f}" cy="{Y(float(b)):.3f}" r="4.5" stroke="{BLUE}" fill="white" stroke-width="2"/>')
 parts.append('</g><text x="612" y="410" text-anchor="end">x</text><text x="18" y="20">y</text><text x="'+str(X(0))+'" y="392" text-anchor="middle">0</text><style>text{font:20px system-ui,Arial,sans-serif;fill:#28364a}</style></svg>')
 path=ASSETDIR/(name+'.svg');path.write_text(''.join(parts),encoding='utf8')
 src='/assets/study/9231/fp1-rational-v2/'+name+'.svg';ASSET_MAP['graphs/'+name+'.svg']=[(src,640,420)]
 MANIFEST.append(dict(source='independently-generated',file=str(path.relative_to(ROOT)).replace('\\','/'),sha256=hashlib.sha256(path.read_bytes()).hexdigest(),width=640,height=420,panels=1,panel=1))
 return image_html('graphs/'+name+'.svg','Solution sketch: '+('original domain retained for the reciprocal curve'if mode=='reciprocal'else'the labelled axes, branches and limiting lines'))

def working_features(f,stat=False,excluded=()):
 z=features(f,excluded);lines=[]
 lines.append('Start with the original denominator. Its real zeros are excluded: $x\\in '+S.latex(allreal(z['excluded']))+'$.')
 if z['holes']:lines.append('Cancellation preserves the excluded values. The missing points are '+', '.join('$('+tex(a)+','+tex(b)+')$'for a,b in z['holes'])+'.')
 if S.degree(z['d'],x)>0:
  lines.append('Divide the polynomials: $f(x)='+tex(z['quotient'])+'+\\dfrac{'+tex(z['remainder'])+'}{'+tex(z['d'])+'}$. The remainder term tends to zero, so the end asymptote is $y='+tex(z['quotient'])+'$.')
 if z['poles']:
  for a in z['poles']:
   left=S.limit(z['f'],x,a,dir='-');right=S.limit(z['f'],x,a,dir='+')
   lines.append('At $x='+tex(a)+'$, the one-sided limits are $'+tex(left)+'$ from the left and $'+tex(right)+'$ from the right. This gives a vertical asymptote.')
 else:lines.append('The reduced denominator has no real zero, so there is no vertical asymptote.')
 lines.append('Solve the numerator equation within the domain, and substitute $x=0$ only if it is allowed. The axis intercepts are '+(', '.join('$('+tex(a)+','+tex(b)+')$'for a,b in z['intercepts'])or'none')+'.')
 if stat:
  dn,dd=S.fraction(S.cancel(S.diff(z['f'],x)));lines.append('Differentiate and factor: $f\\prime(x)=\\dfrac{'+tex(S.factor(dn))+'}{'+tex(S.factor(dd))+'}$. Set its numerator to zero and reject excluded values.')
  if z['stationary']:
   for a,b in z['stationary']:
    curvature=S.simplify(S.diff(z['f'],x,2).subs(x,a));nature='local minimum'if curvature>0 else'local maximum'if curvature<0 else'stationary point requiring a sign check'
    lines.append('Substitution gives $('+tex(a)+','+tex(b)+')$, a '+nature+'.')
  else:lines.append('There are no allowed real roots of the derivative numerator, so no stationary points.')
 return md('\n\n'.join(lines))

def range_working(f):
 z=features(f);poly=S.Poly(y*z['d']-z['n'],x);lines=['Put $y=f(x)$ and rearrange to $'+tex(poly.as_expr())+'=0$.']
 if poly.degree()==2:
  delta=S.factor(S.discriminant(poly.as_expr(),x));lines.append('For a genuine quadratic in $x$, require $\\Delta='+tex(delta)+'\\geq0$.')
  for a in S.solve(poly.LC(),y):lines.append('At the exceptional value $y='+tex(a)+'$, check $'+tex(S.simplify(poly.as_expr().subs(y,a)))+'=0$ directly, rather than using a quadratic discriminant.')
 lines.append('Keep only levels with at least one real input in the original domain. The range is $'+S.latex(rational_range(f))+'$. Finite included endpoints are attained; open endpoints are not.')
 return md('\n\n'.join(lines))

def inequality_working(f,op,rhs=0):
 diff=S.factor(S.cancel(f-rhs));n,d=S.fraction(diff);critical=unique(realroots(n)+realroots(d))
 return md('Subtract the comparison expression without multiplying by an unknown-sign denominator:\n\n$$f(x)-('+tex(rhs)+')='+tex(diff)+'. $$\n\nSolve the numerator for the boundary crossings and exclude the denominator zeros. The critical values are '+(', '.join('$'+tex(a)+'$'for a in critical)or'none')+'. Read the required signs from the sketch or confirm them with one test input in each interval. Include an allowed zero only for a non-strict inequality. This gives $x\\in '+S.latex(solve_ineq(f,op,rhs))+'$.')

def prefixed(fields,prefix,label):return [{**f,'key':prefix+f['key'],'label':label+f['label']}for f in fields]

for n in range(1,11):
 for j in range(1,5 if n==10 else 4):
  for v in [0,1]:
   k=2+v;h=1+v;stat=False;excluded=[];mode='ordinary';level=None
   if n==1:
    if j==1:
     f=rational((x-h)*(x+k),x-h);fs=ffields(f,holes=True);prompt='Factorise $f(x)='+tex(f)+'$. State the domain, any vertical asymptotes and axis intercepts, and locate any missing point. Sketch the graph, using an open circle where needed.';hint='Factor the numerator first. Record the original restriction before cancelling.'
    else:
     f=(k if j==2 else k*x-1)/(x-h);fs=ffields(f);prompt='Sketch $f(x)='+tex(f)+'$, stating the domain and labelling every asymptote and axis intercept.';hint='Find the excluded input, then divide if the numerator contains x. Check the signs on both sides of the pole.'
   elif n==2:
    f=(x*x+(j+v)*x+k)/(x-h)if j==1 else ((j+v)*x*x+x-k)/(x*x+1)if j==2 else(x-k)/(x*x+h)
    fs=divisionfields(f);prompt='Use polynomial division for $f(x)='+tex(f)+'$. Give the quotient, remainder and asymptotes. Find every intersection with the non-vertical asymptote, or state that none exists.';hint='Write P = Q times quotient plus remainder. An asymptote crossing requires the remainder to be zero at an allowed input.'
   elif n==3:
    f=x+j+(k*k if j!=2 else-k)/(x-h);stat=True;fs=ffields(f,stat=True,derivative=True);prompt='For $f(x)='+tex(S.factor(f))+'$, obtain a divided form, determine the stationary points and sketch the curve. Label asymptotes and intercepts.';hint='Differentiate the divided form. A positive remainder and a negative remainder give different stationary-point cases.'
   elif n==4:
    f=(k+1)/(x*x-k*k)if j==1 else(x+k)/(x-h)**2 if j==2 else k*x/(x*x+k*k)
    stat=True;fs=ffields(f,stat=True,derivative=True);prompt='Sketch $f(x)='+tex(f)+'$. Use the denominator and derivative to establish asymptotes, intercepts and stationary points before drawing.';hint=['Separate the two simple poles from the middle branch.','A repeated denominator root has the same denominator sign on both sides.','The denominator is always positive; find turning points without inventing a pole.'][j-1]
   elif n==5:
    f=(x*x+k*k)/x if j==1 else (x*x+2*v*x+k)/(x*x+1)if j==2 else (k*x*x+1)/(x*x+1)
    fs=rangefields(f);prompt='Find the exact range of $f(x)='+tex(f)+'$. Give the discriminant polynomial where the equation in x is quadratic. Check any vanishing leading coefficient and whether the finite endpoints are attained.';hint='Make y the fixed output and solve for a real input. The discriminant alone does not settle an exceptional linear or constant equation.'
   elif n==6:
    f=(x+k)/(x-h)if j==1 else (x*x+1)/(x*x-k*k)if j==2 else (k*x*x+x-1)/(x*x+1)
    level=0 if j==1 else 2 if j==2 else k;op='>'if j==1 else'<='if j==2 else'<'
    fs=appendineq(ffields(f),f,op,level);prompt='Sketch $f(x)='+tex(f)+'$, labelling its asymptotes and intercepts. Use the sketch to solve $f(x)'+op.replace('<=',r'\leq')+str(level)+'$ exactly.';hint='Establish the curve first, draw the comparison level, and find exact boundary crossings. A pole can never be included.'
   elif n==7:
    f=x*x-k*k if j==1 else (x-k)/(x+h)if j==2 else (x+k)/(x*x+1)
    fs=reciprocalfields(f);mode='reciprocal';prompt='Given $f(x)='+tex(f)+'$, sketch the literal reciprocal $g(x)=1/f(x)$. Give its expression and domain, and label asymptotes, intercepts, stationary points and any missing points.';hint='Keep exclusions from f as well as excluding its zeros. Simplifying the reciprocal does not fill an original hole.'
   elif n==8:
    f=(x-k)/(x+h)if j in [1,2]else(x*x-1)/(x*x-k*k);mode='output'if j!=2 else'input';fs=modulusfields(f,mode)
    prompt='For $f(x)='+tex(f)+'$, sketch $y='+('\\lvert f(x)\\rvert'if mode=='output'else'f(\\lvert x\\rvert)')+'$. Label asymptotes and intercepts. '+('State which original intervals are reflected.'if mode=='output'else'State the domain of the transformed function.')
    hint='Reflect negative outputs in the x-axis for output modulus. For input modulus, discard the old left half and copy the right half in the y-axis.'
   elif n==9:
    f=(x+k)/(x-h)if j==1 else(k*k-x*x)/(x*x+1)if j==2 else x*x-k*k;fs=squaredfields(f);mode='squared'
    prompt='Sketch the real relation $y^2='+tex(f)+'$. State its domain, label all axis intercepts and vertical asymptotes, and give finite horizontal asymptotes if any. Draw both square-root branches.';hint='First solve f(x) >= 0 within the original domain. A non-zero permitted output gives two reflected points.'
   else:
    if j==1:
     f=x-h+k*k/(x-h);stat=True;fs=appendineq(ffields(f,stat=True)+rangefields(f),f,'>',x-h)
     prompt='For $f(x)='+tex(S.factor(f))+'$, find the asymptotes, stationary points and range. Sketch the curve and solve $f(x)>x-'+str(h)+'$.';hint='Use the divided form for differentiation and the comparison inequality; use the two stationary heights for the range.'
    elif j==2:
     f=(x*x+2*x+k)/(x*x+1);stat=True;fs=ffields(f,stat=True)+rangefields(f)
     prompt='For $f(x)='+tex(f)+'$, find the asymptotes, intercepts and stationary points. Prove the exact upper and lower bounds and sketch the curve.';hint='Use the discriminant for bounds and differentiation to confirm where equality is attained. Check the exceptional output y = 1.'
    elif j==3:
     f=(x+k)/(x-h);mode='input';fs=modulusfields(f,'input')+[aset('intervals','Solution set for f(|x|) >= 0',S.Union(S.Interval.open(-S.oo,-h),S.Interval.open(h,S.oo)))]
     prompt='Let $f(x)='+tex(f)+'$. Sketch $y=f(|x|)$, labelling asymptotes and intercepts, and solve $f(|x|)\\geq0$.';hint='On the non-negative input half, the numerator is positive, so the sign is the sign of |x| minus the pole value. Reflect the allowed interval.'
    else:
     a=-2*h;b=h*h+k*k;f=(x*x+a*x+b)/(x-h);stat=True
     fs=[number('a','Coefficient a',a),number('b','Coefficient b',b)]+ffields(f,stat=True)+rangefields(f)
     prompt='The curve $y=(x^2+ax+b)/(x-'+str(h)+')$ has oblique asymptote $y=x-'+str(h)+'$ and y-intercept $'+tex(-S.Rational(b,h))+'$. Find a and b, the stationary points and the range, and sketch the curve.';hint='Divide with a and b still present. Compare the quotient with the stated line, then use the intercept to obtain the remaining coefficient.'
   # A complete on-paper solution stays separate from the automatic checkpoints.
   plot=plot_graph(f'practice-l{n:02d}-f{j}-'+('variant'if v else'primary'),f,mode,excluded,level)
   if n==5:sol=range_working(f)+working_features(f,excluded=excluded)
   elif n==7:sol=md('The new function is $g(x)='+tex(S.cancel(1/f))+'$. Its domain must retain every exclusion of the original function, and also exclude every zero of the original numerator.')+working_features(1/S.cancel(f),True,features(f)['excluded'])
   elif n==8 or(n==10 and j==3):
    sol=md('Use the appropriate mapping, not a horizontal translation. '+('For $|f(x)|$, keep non-negative output unchanged and reflect negative output across the x-axis.'if mode=='output'else'For $f(|x|)$, keep only $x\\geq0$, then reflect that half across the y-axis.'))
   elif n==9:sol=md('The real relation requires $f(x)\\geq0$, giving $x\\in '+S.latex(solve_ineq(f,'>='))+'$. Draw both $y=+\\sqrt{f(x)}$ and $y=-\\sqrt{f(x)}$. Their common zeros join on the x-axis; a negative original output contributes no point.')
   else:sol=working_features(f,stat,excluded)
   if n==6:sol+=inequality_working(f,op,level)
   if n==10 and j in [1,2,4]:sol+=range_working(f)
   if n==10 and j==1:sol+=inequality_working(f,'>',x-h)
   if n==10 and j==3:sol+=md('The numerator $|x|+'+str(k)+'$ is positive. The denominator is positive exactly when $|x|>'+str(h)+'$, giving $x<-'+str(h)+'$ or $x>'+str(h)+'$. Equality is impossible.')
   if n==10 and j==4:sol=md('Division gives $y=x+(a+'+str(h)+')+\\dfrac{b+'+str(h)+'a+'+str(h*h)+'}{x-'+str(h)+'}$. Comparing the quotient with the stated asymptote gives $a='+tex(a)+'$. At $x=0$, $y=-b/'+str(h)+'$, so $b='+tex(b)+'$.')+sol
   assert len(fs)<=12,(n,j,len(fs))
   VARIANTS[n,j,v]=dict(prompt=md(prompt)+para('Make the sketch and any proof on paper. The fields check its defining results; compare the drawing and reasoning with the solution.'),fields=fs,solution=sol,hint=md(hint),plot=plot)

KEYS=['introduction','division','asymptotes','quadratic','ranges','graph_solving','relationships','modulus','squared','parameters']
IDS=['fp1_rational_introduction','fp1_rational_division','fp1_rational_asymptotes','fp1_rational_quadratic','fp1_rational_ranges','fp1_rational_graph_solving','fp1_rational_relationships','fp1_rational_modulus','fp1_rational_squared','fp1_rational_parameters']
DESCRIPTIONS=[
 'Read domains and intercepts from rational functions. Distinguish removable holes from poles and predict one-sided behaviour.',
 'Use polynomial division to find and justify horizontal or oblique asymptotes, crossings and the position of each branch.',
 'Sketch rational curves with linear denominators using division, intercepts, derivative signs and stationary points.',
 'Distinguish simple poles, repeated poles and positive quadratic denominators. Build accurate multi-branch sketches.',
 'Find exact rational-function ranges using bounds, turning points or discriminants, checking exceptional equations and endpoints.',
 'Use labelled rational sketches to count intersections and solve exact inequalities without losing denominator restrictions.',
 'Construct reciprocal graphs from zeros, signs, stationary points and limiting behaviour, retaining the original domain.',
 'Distinguish output modulus from input modulus. Transform rational sketches and solve inequalities from their branches.',
 'Sketch both branches of y squared equals f(x), restricting real inputs and finding intercepts and transformed asymptotes.',
 'Combine asymptotes, stationary points, ranges, parameters and related graphs in multi-part rational-function problems.'
]
HINTS=[
 'Record every original denominator zero before cancelling. Distinguish an infinite limit from a finite missing point; use numerator zeros for intercepts.',
 'Divide the numerator by the denominator and keep the remainder. A crossing with the polynomial asymptote requires the remainder to vanish at an allowed input.',
 'Write the curve as a line plus a simple fraction. Differentiate that form, solve the derivative equation in the domain and substitute to obtain both coordinates.',
 'Factor the denominator and distinguish its root multiplicities. Determine branch signs before differentiating, then check each derivative root in the original domain.',
 'Regard y as a fixed output and rearrange into an equation for x. Use the discriminant only when the quadratic coefficient is non-zero; check the remaining case and endpoint attainment.',
 'Draw the curve and the comparison level. Find exact intersection inputs, then read whole intervals from the branches; exclude every pole even in a non-strict inequality.',
 'Keep the original domain, then also exclude zeros of f. Replace non-zero output by its reciprocal, preserving its sign. An original pole becomes a missing point, not an added intercept.',
 'For output modulus reflect negative outputs in the x-axis. For input modulus retain the right half only, then reflect it in the y-axis. Work with the correct transformed domain.',
 'First find where f(x) is non-negative within its domain. Every positive output gives two reflected square-root points, while a zero gives one point on the axis.',
 'Use each earlier result in the next part. Division simplifies differentiation and inequalities; verify range endpoints and preserve domain restrictions in every related graph.'
]
MISTAKES=[
 ['Calling every excluded input a vertical asymptote.','Cancelling a factor and filling the original missing point.','Using a numerator zero as an intercept when the denominator is also zero.'],
 ['Dividing only the leading terms and dropping a constant in the quotient.','Treating an asymptote as a line the curve can never cross.','Ignoring the sign of the remainder when positioning a branch.'],
 ['Looking for turning points before simplifying the quotient.','Assuming two zeros force a turning point across a disconnected domain.','Giving only the stationary x-value without its y-coordinate and nature.'],
 ['Assuming signs on opposite sides of a repeated pole must differ.','Inventing vertical asymptotes for a strictly positive quadratic denominator.','Connecting separate branches across a pole.'],
 ['Including an asymptote height that is never attained.','Applying a quadratic discriminant after its leading coefficient has become zero.','Including a boundary input excluded by the original denominator.'],
 ['Multiplying an inequality by an expression of unknown sign.','Including a vertical asymptote in a closed interval.','Finding boundary crossings without determining which whole intervals are required.'],
 ['Confusing the reciprocal with the inverse function.','Turning an original pole into an included zero.','Reversing the sign of a non-zero output when taking its reciprocal.'],
 ['Reflecting the original left half when the transformation is f(|x|).','Copying a negative original pole into an input-modulus graph.','Reflecting in the wrong axis or forgetting the changed tail asymptote.'],
 ['Drawing only the positive square-root branch.','Keeping inputs where the original output is negative.','Copying an old oblique asymptote unchanged after taking square roots.'],
 ['Treating the parts as unrelated instead of reusing the divided form.','Dropping the exceptional parameter or output case.','Giving an unlabelled sketch or an inequality interval containing a pole.']
]
TERMS=[
 [('Rational function','A quotient of polynomials, with the original denominator non-zero.'),('Domain','All inputs for which the original function is defined.'),('Intercept','A point where the curve meets a coordinate axis.'),('Pole','An input near which the curve becomes unbounded.'),('Removable discontinuity','A missing point with a finite limiting output.'),('One-sided limit','The behaviour as an input approaches from only the left or only the right.')],
 [('Quotient','The polynomial obtained by division.'),('Remainder','The leftover polynomial, of degree lower than the divisor.'),('Horizontal asymptote','A horizontal line approached at an unbounded end of a curve.'),('Oblique asymptote','A sloping line for which the curve-minus-line difference tends to zero.'),('Crossing','An allowed finite point shared by a curve and a comparison line.'),('Branch position','Whether the curve lies above or below a stated line on an interval.')],
 [('Divided form','A polynomial plus a proper fraction.'),('Stationary point','An allowed point where the derivative is zero.'),('Local maximum','An output greater than nearby outputs on the same branch.'),('Local minimum','An output smaller than nearby outputs on the same branch.'),('Increasing branch','A connected interval on which outputs rise as inputs increase.'),('Disconnected domain','Allowed intervals separated by excluded inputs.')],
 [('Simple pole','A non-cancelled linear denominator factor occurring once.'),('Repeated pole','A non-cancelled denominator zero of multiplicity greater than one.'),('Even function','A function with $f(-x)=f(x)$ and a domain symmetric about zero.'),('Positive quadratic','A quadratic that is positive at every real input.'),('Sign chart','The signs on intervals separated by numerator and denominator zeros.'),('Central branch','A connected piece between two vertical asymptotes.')],
 [('Range','The output values actually taken by a function.'),('Discriminant','For $Ax^2+Bx+C=0$, the quantity $B^2-4AC$.'),('Degenerate equation','An equation whose leading coefficient is zero, lowering its degree.'),('Attained endpoint','A boundary output reached at an allowed finite input.'),('Bound','An upper or lower restriction that all outputs satisfy.'),('Horizontal level','A line $y=k$ used to test whether an output is possible.')],
 [('Boundary equation','The equality that locates crossings for an inequality.'),('Critical input','A numerator zero, pole or other point separating sign intervals.'),('Strict inequality','An inequality that does not include equality.'),('Non-strict inequality','An inequality that includes allowed equality points.'),('Intersection count','The number of distinct common points of a curve and a line.'),('Graphical justification','A conclusion supported by established features of a labelled sketch.')],
 [('Reciprocal',r'The value $1/u$, defined for $u\ne0$.'),('Literal reciprocal','The function $1/f(x)$ retaining every original domain restriction.'),('Fixed point of the mapping','An output unchanged by the reciprocal mapping: $1$ or $-1$.'),('Zero of f','A non-excluded input where $f(x)=0$.'),('Missing point','An open point not included even when the simplified expression is finite.'),('Reciprocal derivative',r'Where defined, $(1/f)\prime=-f\prime/f^2$.')],
 [('Output modulus','The graph $y=|f(x)|$, reflecting only negative outputs.'),('Input modulus','The graph $y=f(|x|)$, built from the original non-negative-input half.'),('Even symmetry','Reflection symmetry about the y-axis.'),('Reflected interval','An interval whose negative original outputs are reflected above the axis.'),('Tail asymptote','A line approached by only the left or only the right end.'),('Cusp','A point at which a graph has an abrupt change in tangent direction.')],
 [('Real relation','Pairs of real coordinates satisfying an equation.'),('Upper branch',r'The choice $y=+\sqrt{f(x)}$ where $f(x)\geq0$.'),('Lower branch',r'The reflected choice $y=-\sqrt{f(x)}$.'),('Allowed input','An original input for which the right side exists and is non-negative.'),('Double zero','A zero of multiplicity two; related branches can meet differently from a simple zero.'),('Implicit derivative',r'From $y^2=f(x)$, $2y\,dy/dx=f\prime(x)$; do not divide by $y$ at a zero.')],
 [('Parameter','A fixed but unspecified constant describing a family of curves.'),('Reconstruction','Finding coefficients from known geometric or algebraic features.'),('Exact bound','A sharp bound expressed without rounding.'),('Distinct solution','A different input, counting a repeated root only once.'),('Hence','Use an earlier established result in the next step.'),('Consistency check','A comparison of independent features such as a discriminant boundary and a stationary height.')]
]
REVISION=[
 r'''| Feature | Check |
|---|---|
| Domain | Exclude every original denominator zero. |
| Pole or hole? | Cancel common factors; a finite excluded limit gives a hole. |
| Axis intercepts | Numerator zero within the domain; substitute $x=0$ if allowed. |
| Sides of a pole | Use the sign of each factor on either side. |
For $a/(x-h)$ with $a>0$, the left limit is $-\infty$ and the right limit $+\infty$. A squared denominator can give the same infinity on both sides.''',
 r'''$$P(x)=Q(x)A(x)+R(x),\qquad f(x)=A(x)+\frac{R(x)}{Q(x)}.$$
| Request | Method |
|---|---|
| End asymptote | Use $y=A(x)$ when $R/Q\to0$. |
| Crossing with that line | Solve $R(x)=0$ within the original domain. |
| Above or below | Find the sign of $R/Q$. |
A horizontal asymptote can be crossed. A vertical asymptote is an excluded input, so cannot be crossed at a finite point.''',
 r'''For a linear denominator, divide before differentiating:
$$f(x)=mx+c+\frac{A}{x-h},\qquad f\prime(x)=m-\frac{A}{(x-h)^2}.$$
When $m\ne0$, stationary inputs satisfy $(x-h)^2=A/m$. Require real roots, reject excluded inputs, find both coordinates and check their nature. Sketch each connected branch separately; two zeros on disconnected branches do not force a turning point.''',
 r'''| Denominator | Behaviour to check |
|---|---|
| $(x-a)(x-b)$ | Separate branches; numerator sign at each simple pole. |
| $(x-a)^2$ | Same denominator sign on both sides. |
| $x^2+c$, $c>0$ | No real denominator zero. |
$$f\prime(x)=\frac{P\prime Q-PQ\prime}{Q^2}.$$
Use derivative zeros in the domain to locate turning points. Check symmetry and intercepts to avoid a reversed or missing central branch.''',
 r'''For $y=P(x)/Q(x)$, solve $yQ(x)-P(x)=0$ for a real allowed input.
$$Ax^2+Bx+C=0\quad\Rightarrow\quad\Delta=B^2-4AC\geq0\quad(A\ne0).$$
1. Solve the discriminant inequality in $y$.
2. Check $A=0$ as a linear or constant equation.
3. Reject any input outside the original domain.
4. Include an endpoint only if it is attained.
A limiting height is not automatically excluded: check whether another point reaches it.''',
 r'''1. Establish poles, end asymptotes, intercepts and turning points.
2. Draw the comparison line or curve.
3. Solve the boundary equality exactly.
4. Read the required whole intervals from the branches.
5. Include equality only at allowed zeros; exclude every pole.
For $f(x)=k$, count distinct intersections. Tangency gives one point, not two. Never multiply an inequality by an unknown-sign denominator without handling its sign.''',
 r'''$$g(x)=\frac1{f(x)},\qquad g\prime(x)=-\frac{f\prime(x)}{[f(x)]^2}.$$
| Original feature | Reciprocal feature |
|---|---|
| $(a,b)$, $b\ne0$ | $(a,1/b)$ |
| Zero | Usually a pole; check its one-sided signs. |
| Original pole | Excluded point; often a hole at height zero. |
| Non-zero horizontal height $L$ | Height $1/L$ |
Retain the original domain before simplifying. Taking a reciprocal is not finding an inverse function.''',
 r'''| New graph | Construction |
|---|---|
| $y=|f(x)|$ | Keep non-negative outputs; reflect negative outputs in the x-axis. |
| $y=f(|x|)$ | Keep the right half, then reflect it in the y-axis. |
The second graph is even. A negative original pole can disappear; a positive pole is copied to its negative input. Recompute the left-tail asymptote. For $|f|<c$ with $c>0$, require $-c<f<c$ within the original domain.''',
 r'''$$y^2=f(x)\quad\Longleftrightarrow\quad y=\pm\sqrt{f(x)},\quad f(x)\geq0.$$
1. Keep the original domain and solve $f(x)\geq0$.
2. Map positive outputs to two reflected square-root points.
3. Keep a zero as one point on the x-axis.
4. Transform finite limiting heights; $L>0$ gives $y=\pm\sqrt L$.
5. Recheck any old oblique asymptote; square-root growth need not be linear.
Use $2y\,dy/dx=f\prime(x)$ away from $y=0$.''',
 r'''| First establish | Then reuse for |
|---|---|
| Original domain and divided form | Poles, end asymptote, derivative and branch position |
| Stationary coordinates | Sketch, exact range and intersection counts |
| Numerator zeros and signs | Reciprocal, modulus and square-root relations |
| Sharp bounds | Parameter cases and horizontal levels |
For a parameter, handle its separate sign cases explicitly. Verify the range endpoints algebraically and label every requested feature on the sketch.'''
]
REV_SOURCES=['01_basic.svg','02_cross.svg','03_two.svg','04_repeat.svg','05_endpoint.svg','v2_06b.svg','07_hole.svg','08_absx.svg','09_rational.svg','10_oblique.svg']
STOP_FIELDS={
1:[choice('choice','Curve with a vertical asymptote at x = 2','B',{'A':r'$\frac{x-2}{x^2-4}$','B':r'$\frac1{(x-2)^2}$','C':r'$\frac{x^2-4}{x-2}$'})],
2:[choice('choice','Oblique asymptote','B',{'A':r'$y=x$','B':r'$y=x-1$','C':r'$y=x+1$'})],
3:[choice('choice','Can this curve have a stationary point?','B',{'A':'Yes: every rational curve has a turning point.','B':r'No: $f\prime(x)=1+5/(x-1)^2>0$ everywhere it is defined.','C':'No: rational functions cannot have stationary points.'})],
4:[choice('choice','The two one-sided limits','A',{'A':r'Both $+\infty$.','B':'Opposite signs.','C':r'Both $-\infty$.'})],
5:[choice('choice','Is the discriminant interval alone enough?','C',{'A':'Yes: the discriminant proves every endpoint is reached.','B':'No: both endpoints must always be excluded.','C':'No: check the degenerate equation and original domain, then decide endpoint attainment.'})],
6:[number('three','Number of solutions at level 3',0),number('minus4','Number at level -4',1),number('minus6','Number at level -6',2)],
7:[choice('choice','Point on the reciprocal graph','B',{'A':r'$(4,2)$','B':r'$(4,-\frac12)$','C':r'$(-\frac12,4)$'})],
8:[choice('choice','Always symmetric about the y-axis','B',{'A':r'$y=|f(x)|$','B':r'$y=f(|x|)$','C':'Both for every function.'})],
9:[choice('choice','Real points with x-coordinate 3','C',{'A':r'$(3,2)$ and $(3,-2)$','B':r'$(3,-2)$ only','C':'None.'})],
10:[choice('choice','Can the curve meet its horizontal asymptote?','A',{'A':'Yes: a limiting height can also occur at a finite input.','B':'No: every asymptote height is excluded from the range.'})]
}
for fs in STOP_FIELDS.values():
 for f in fs:
  if f['type']=='choice':f['options']={k:md(re.sub(r'^<p>|</p>$','',v))for k,v in f['options'].items()}

def plain_title(t):return t.replace('$','').replace('\\lvert','|').replace('\\rvert','|').replace('^2','²').replace('\\geq','≥').replace('\\leq','≤')
def answer_html(fields):
 out=[]
 for f in fields:
  kind=f['type'];value=f['expected']
  if kind=='choice':shown=re.sub(r'^<p>|</p>$','',f['options'][value])
  elif kind=='ratio':shown=math(r'\dfrac{'+tex(value[0].replace('^','**'))+'}{'+tex(value[1].replace('^','**'))+'}')
  elif kind=='pairs':shown='No such point.'if value=='none'else math(r',\quad'.join('('+','.join(tex(a.replace('^','**'))for a in pair[1:-1].split(','))+')'for pair in value.split(';')))
  elif kind=='set':
   if value=='none':shown='None.'
   elif value[0]in'[(':
    terms=[]
    for item in value.split(' U '):
     if item[0]in'[('and item[-1]in'])':
      a,b=item[1:-1].split(',');convert=lambda v:r'-\infty'if v=='-inf'else r'\infty'if v=='inf'else tex(v.replace('^','**'))
      terms.append(item[0]+convert(a)+','+convert(b)+item[-1])
     else:terms.append(r'\{'+tex(item)+r'\}')
    shown=math(r'\;\cup\;'.join(terms))
   else:shown=math(r'\{'+','.join(tex(v.replace('^','**'))for v in value.split(','))+r'\}')
  else:shown=math(tex(value.replace('^','**'))+('=0'if kind=='equation'else''))
  out.append(para(html.escape(f['label'])+': '+shown))
 return ''.join(out)

def hint_for(n,key):
 tailored={
 (1,3):'Factor x squared minus 9, retain x = 3 as an exclusion and calculate the limiting height using the reduced line.',
 (1,4):'Cancel the common x + 2 factor only after recording both excluded inputs. At -2, evaluate the reduced expression to locate the hole.',
 (1,6):'Near x = 2 the numerator is close to 3 and positive. The squared denominator is positive on both sides.',
 (2,3):'Divide symbolically: the quotient is x + (a - 3)/2. Compare the constant term, then calculate the remainder.',
 (3,2):'Division gives x + 1 minus 3/(x - 1). Differentiate the negative reciprocal term carefully.',
 (5,4):'Rewrite as 2 minus 1/(x squared + 1). The subtracted fraction is positive and at most 1.',
 (5,5):'At k = 0 the equation in x is linear. At a non-zero k use the discriminant, counting a repeated root once.',
 (6,4):'Solve f(x) = 1 to locate the two crossings, then read the middle and right branches separately. Do not include either pole.',
 (7,3):'The reciprocal simplifies to (x + 2)/(x - 3), but the original input -2 remains excluded, giving an open point.',
 (7,5):'The original numerator never vanishes, so the reciprocal has no poles. Keep the original exclusion x = 1 as a hole.',
 (8,5):'For |f| <= 1, require -1 <= f <= 1. The boundary f = 1 is impossible; f = -1 gives x squared = 5/2.',
 (9,4):'For y = 1 and y = -1, the same equation x + 2 = (x - 1) squared results. Check both real roots against the domain.',
 (10,6):'Compare the quotient with x - 2 to find a; then use the y-intercept to find b. Only then differentiate.',
 (10,8):'The derivative is 1 - k/x squared. For k > 0 compare the horizontal level with the two stationary heights; for k < 0 it is positive everywhere in the domain.'
 }
 return md(tailored.get((n,key),HINTS[n-1]))

def decorate_fields(fs):
 fs=copy.deepcopy(fs)
 for f in fs:
  if f['key']=='range'and isinstance(f['expected'],str)and f['expected'].endswith(')')and ',inf)'not in f['expected']:
   f['retry']=[dict(answer=f['expected'][:-1]+']',feedback=md('The upper endpoint is approached but not attained. Check the equation at that output before including it.'))]
 return fs

def checkpoint(n,key,prompt,fields,solution,title):
 text=md(prompt)+para('Work on paper before checking. The fields check the listed results. Compare your sketch or explanation with the worked solution; a correct result alone does not establish a proof.')
 return dict(kind='check',id=f'rational-v2-l{n:02d}-{str(key).lower()}',title=title,prompt=text,fields=decorate_fields(fields),hint=hint_for(n,key),solution=md(solution.replace("Differentiate: $f' (x)=", r'Differentiate the displayed curve: $\dfrac{\mathrm{d}y}{\mathrm{d}x}=')))

def split_steps(raw):
 raw=re.sub(r'!\[[^\]]*\]\(graphs/[^)]+\)','',raw)
 chunks=re.split(r'(?=^\*\*(?:Step \d+|\([a-e]\)|Sketch|First sketch|Output modulus|Input modulus))',raw.strip(),flags=re.M)
 if len(chunks)<=1:chunks=re.split(r'\n\s*\n',raw.strip())
 return [md(c)for c in chunks if c.strip()and c.strip()!='---']
LESSONS=[];STUDY={};QUESTIONS=[];EXAMPLE_REPORT=[]
for lesson in PARSED:
 n=lesson['n'];idx=n-1;key=KEYS[idx];lid=IDS[idx];title=plain_title(lesson['title']);main=lesson['main']
 goals=re.search(r'\*\*Learning goals\.\*\*\s*(.+)',main)[1]
 fences=[]
 def inset(m):
  fences.append((m[1],m[2].strip(),m[3].strip()));return '\n\n### __INSET'+str(len(fences)-1)+'__\n\n'
 main=re.sub(r'::: \{\.([a-z]+) title="([^"]+)"\}\n(.*?)\n:::',inset,main,flags=re.S)
 main=re.sub(r'^## [^\n]+\n','',main,flags=re.M);main=re.sub(r'^\*\*LESSON[^\n]+\n','',main,flags=re.M);main=main.replace('\n---\n','\n')
 segments=list(re.finditer(r'^### ([^\n]+)\n(.*?)(?=^### |\Z)',main,re.M|re.S));blocks=[];examples=[];stop_prompt=None;tip=None
 for seg in segments:
  head,raw=seg[1].strip(),seg[2].strip()
  insetmatch=re.fullmatch(r'__INSET(\d+)__',head)
  if insetmatch:
   tone,ititle,body=fences[int(insetmatch[1])]
   if ititle=='Stop and Think':stop_prompt=body;continue
   kind='mistake'if tone=='mistakebox'or ititle=='Common mistake'else'tip'if tone=='tipbox'else'key'
   blocks.append(dict(kind=kind,html=md(body)))
   if kind=='tip':tip=md(body)
  elif head.startswith('Worked Example'):
   label=head.split(':',1)[0].replace('Worked Example ','');etitle=head.split(':',1)[1].strip();parts=raw.split('\n\n')
   q=parts.pop(0);rest='\n\n'.join(parts)
   if label in ['6.1','6.3','10.1','10.2']:
    until=re.search(r'(?=^\*\*(?:\(a\)|Sketch|Step))',rest,re.M)
    if until:q+='\n\n'+rest[:until.start()];rest=rest[until.start():]
   prompts={
   '1.3':r'For $g(x)=\dfrac{x^2-4}{x-2}$, describe the graph and decide whether $x=2$ is a vertical asymptote or a removable discontinuity.',
   '2.3':r'Find the asymptotes of $h(x)=\dfrac{2x-1}{x^2+4}$ and determine from which side it approaches its horizontal asymptote at each end.',
   '3.3':r'Sketch $h(x)=\dfrac{3x-2}{2x+4}$, labelling the asymptotes and intercepts, and establish whether it has any stationary points.',
   '4.2':r'Sketch $y=\dfrac4{x^2-4}$, showing its asymptotes, signs and turning point.',
   '4.3':r'Sketch $y=\dfrac{x+1}{(x-2)^2}$. Explain the behaviour at the repeated pole and find any stationary point.',
   '4.4':r'Sketch $y=\dfrac{2x}{x^2+4}$, explaining why it has no vertical asymptote and finding its stationary points.',
   '4.5':r'Sketch $y=\dfrac{x^2+2}{x^2-1}$, showing all asymptotes, intercepts and stationary points.',
   '5.3':r'Find the range of $h(x)=\dfrac{x^2+1}{x^2+2}$ and justify which endpoints are included.',
   '5.4':r'Find the exact range of $y=\dfrac1{x^2+4}$ using a bound. Explain why a discriminant calculation needs an endpoint check.',
   '7.3':r'For $f(x)=\dfrac{x+1}{x^2+4}$, construct $1/f(x)$ and find its asymptotes.',
   '8.3':r'For $g(x)=\dfrac{x-2}{x+1}$, sketch $y=g(|x|)$ and determine whether its original pole remains.',
   '9.3':r'Sketch the real relation $y^2=\dfrac{x^2+1}{x-1}$ and explain why the old oblique asymptote does not carry over unchanged.'}
   if label in prompts:rest=q+'\n\n'+rest;q=prompts[label]
   imgs=re.findall(r'!\[[^\]]*\]\(graphs/[^)]+\)',raw)
   steps=split_steps(rest);assert steps,(n,label)
   examples.append(dict(title=label+' · '+plain_title(etitle),question=md(q),solution=steps));blocks.append(dict(kind='example',index=len(examples)-1))
   if imgs:blocks.append(dict(kind='text',html=md('\n\n'.join(imgs))))
   EXAMPLE_REPORT.append(dict(lesson=n,sourceExample=label,steps=len(steps)))
  else:blocks.append(dict(kind='text',title=plain_title(re.sub(r'^\d+\.\s*','',head)),html=md(raw)))
 assert stop_prompt and examples,n
 stop_prompt=re.split(r'\s+A:',stop_prompt,maxsplit=1)[0]
 if n==6:stop_prompt=r'For $f(x)=(x^2+4)/x$, how many distinct real solutions do $f(x)=3$, $f(x)=-4$ and $f(x)=-6$ have? Explain using the sketch from Example 6.2.'
 stop=checkpoint(n,'stop',stop_prompt,STOP_FIELDS[n],lesson['answers']['Stop and Think'],'Stop and Think')
 yt={c:checkpoint(n,'your-turn-'+c.lower(),lesson['yt'][c],CELLS[n,c],lesson['answers']['Your Turn '+c],'Your turn '+c)for c in ['A','B']}
 practice=[checkpoint(n,'practice-'+str(j),lesson['practice'][j],CELLS[n,j],lesson['answers'][str(j)],'Independent question '+str(j))for j in lesson['practice']]
 first_end=next((i for i,b in enumerate(blocks)if b['kind']=='example'),0)+1
 if first_end<len(blocks)and blocks[first_end]['kind']=='text'and '<img 'in blocks[first_end].get('html',''):first_end+=1
 learn=blocks[:first_end]+[yt['A']];apply=blocks[first_end:]+[stop,yt['B']]
 if len(examples)<3:
  extra=dict(title='Recover coefficients from the asymptote and an intercept',question=md(r'The curve $y=(x^2+ax+b)/(x-1)$ has oblique asymptote $y=x-1$ and y-intercept $(0,-5)$. Find $a,b$ and the range.'),solution=[md(r'Division gives $y=x+a+1+\dfrac{b+a+1}{x-1}$. Comparing the polynomial part with $x-1$ gives $a=-2$.'),md(r'At $x=0$, $y=-b=-5$, so $b=5$. The function is $y=x-1+\dfrac4{x-1}$.'),md(r'The derivative is $1-4/(x-1)^2$. The stationary points are $(-1,-4)$, a local maximum, and $(3,4)$, a local minimum. The two branches give $y\leq-4$ or $y\geq4$.')])
  examples.append(extra);apply.append(dict(kind='example',index=len(examples)-1));EXAMPLE_REPORT.append(dict(lesson=n,sourceExample='supplement',steps=3))
 tip=tip or md('Label every requested feature and retain exact values. Use the original domain in every calculation, and use earlier results when a question says hence.')
 apply.append(dict(kind='mistake',html=md(MISTAKES[idx][0]+' '+MISTAKES[idx][1])));apply.append(dict(kind='tip',html=tip))
 path,w,h=ASSET_MAP['graphs/'+REV_SOURCES[idx]][-1]
 revision_image=para('<img src="'+path+'" alt="'+html.escape(title+' revision sketch',quote=True)+'" width="300" height="'+str(round(300*h/w))+'">')
 study=dict(updatedOn='2026-12-06',description=DESCRIPTIONS[idx],sections=[
 dict(id='learn-v2',label='Understand and predict',title='What should I establish before drawing?',minutes=10,level='core',intro=md(goals),blocks=learn),
 dict(id='apply-v2',label='Examples and decisions',title='How do I apply the method and check its conditions?',minutes=15,level='core',intro=md('Predict each result before revealing the working. The diagrams stay visible beside the explanation.'),blocks=apply),
 dict(id='independent-v2',label='Independent practice',title='Can I solve the questions independently?',minutes=25 if n==10 else 20,level='core',intro=md('Attempt the questions in order on paper. Use the fields to check the key results, and open a hint before the full solution. Continue with the remaining independent questions below, then use Practice for fresh data.'),blocks=practice[:2])
 ],examples=examples,extraPractice=practice[2:],glossary=[dict(term=t,definition=md(d))for t,d in TERMS[idx]],revision=dict(body=md(REVISION[idx])+revision_image,checks=md('Draw one curve without the notes. Check domain, all branches and labels. Justify a range endpoint or an inequality interval from exact algebra.'),examTip=tip),related=[dict(title='Rational functions: all ten lessons',href='/courses/maths4u-9231-fp1/chapters/'+BASE['chapter']['slug'])]+([dict(title=plain_title(PARSED[n]['title']),href='/courses/maths4u-9231-fp1/topics/'+IDS[n])]if n<10 else[]))
 STUDY[lid]=study
 metadataexamples=[dict(title=re.sub(r'^\d+\.\d+ · ','',e['title']),question=e['question'],solution=''.join(e['solution']),verification=f'RAT-V2-L{n:02d}-E{i+1}')for i,e in enumerate(examples[:3])]
 lessonsourcehtml=''.join(b['html']for b in blocks if b['kind']in ['text','key'])
 before=md('You need quadratic factorisation, exact arithmetic, polynomial division, the discriminant and basic differentiation.')if n==1 else md('Build on the preceding lesson: '+plain_title(PARSED[idx-1]['title'])+'. Keep the original domain visible throughout.')
 LESSONS.append(dict(key=key,id=lid,title=title,summary=DESCRIPTIONS[idx],objective=goals,before=before,ideas=lessonsourcehtml,method=md('1. State the original restrictions.\n2. Establish the algebraic features before drawing.\n3. Keep intermediate calculations visible.\n4. Check every branch, boundary and requested coordinate.'),mistakes=MISTAKES[idx],examples=metadataexamples))
 for j in range(1,5 if n==10 else 4):
  for v in [0,1]:
   data=VARIANTS[n,j,v];uid=f'M4U-9231-RAT-V2-L{n:02d}-'+('V'if v else'P')+f'{j:02d}';fam=f'M4U-9231-RAT-V2-L{n:02d}-F{j:02d}';fs=data['fields'];answer=answer_html(fs)
   QUESTIONS.append(dict(id=uid,family_uid=fam,lesson=key,title=title+' · '+str(j),collection='variant'if v else'short',prompt_html=data['prompt'],answer_html=answer,solution_html=data['solution']+answer+data['plot'],hint_html=data['hint'],marks=len(fs),difficulty=2 if j==1 else 3 if n<10 else 4,fields=fs,parts=[dict(label='',marking_criteria=[dict(code='B1',marks=1,description_html=para('Correct checked result: '+html.escape(f['label'])))for f in fs])],verification=uid))
retired=[q['id']for q in BASE['questions']if q['collection']!='exam']
assert len(retired)==40 and sum(q['collection']=='exam'for q in BASE['questions'])==53
assert len(QUESTIONS)==62 and len(LESSONS)==10
COVERAGE=[]
for l in PARSED:
 for k in ['A','B']+list(l['practice']):COVERAGE.append(dict(lesson=l['n'],source='Your Turn '+k if isinstance(k,str)else'Question '+str(k),checkpoint=f'rational-v2-l{l["n"]:02d}-'+('your-turn-'+k.lower()if isinstance(k,str)else'practice-'+str(k)),fields=[f['key']for f in CELLS[l['n'],k]]))
edition=dict(version='1.1.0',sourceMarkdownSha256=hashlib.sha256(SRC.read_bytes()).hexdigest(),lessons=LESSONS,questions=QUESTIONS,retiredQuestions=retired)
REPORT=dict(sourceSha256=edition['sourceMarkdownSha256'],lessons=10,suppliedWorkedExamples=len(EXAMPLE_REPORT)-1,supplementalWorkedExamples=1,workedExamples=len(EXAMPLE_REPORT),yourTurn=20,stopAndThink=10,independentPractice=62,inlineCheckpoints=92,shortPractice=31,freshVariants=31,preservedAuthoredExams=53,retiredLearningChecks=retired,sourceGraphs=len([a for a in ASSET_MAP if not a.startswith('graphs/practice-')]),svgAssets=len(MANIFEST),symbolicChecks=len(CHECKS),checks=CHECKS,coverage=COVERAGE,examples=EXAMPLE_REPORT,assets=MANIFEST)
for name,value in [('rational-learning-v2.json',edition),('rational-study-v2.json',STUDY),('rational-learning-v2-verification.json',REPORT)]:
 raw=json.dumps(value,ensure_ascii=False,indent=2)+'\n';assert not re.search(r'[\x00-\x08\x0b\x0c\x0e-\x1f]',str(value)),name
 (OUT/name).write_bytes(raw.encode('utf8'))
print(json.dumps({k:v for k,v in REPORT.items()if k not in ['checks','retiredLearningChecks','coverage','examples','assets']},ensure_ascii=False))
