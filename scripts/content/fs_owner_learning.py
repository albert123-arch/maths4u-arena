"""Shared owner Further Statistics helpers: typed source, bounded checks and native geometry."""
import fp1_owner_learning as H
from fp1_owner_learning import *
H.OUT=ROOT/'content/original/9231-statistics';OUT=H.OUT
ORIGINAL_MD=H.md;ORIGINAL_ANSWER_HTML=H.answer_html;APPROX_VALUES={}
DISPLAY_SUBSTITUTIONS={
 r'1/y':r'\frac1y',r'1/x':r'\frac1x',

 r'1/(X+1)':r'\frac1{X+1}',r'1/(x+1)':r'\frac1{x+1}',r'1/X^2':r'\frac1{X^2}',r'1/X':r'\frac1X',

 r'e^{-q/3}':r'e^{-\frac{q}{3}}',
 r'(\bar x-\mu_0)/(s/\sqrt n)':r'\frac{\bar x-\mu_0}{\frac{s}{\sqrt n}}',
 r'(\bar x-\mu_0)/\mathrm{SE}':r'\frac{\bar x-\mu_0}{\mathrm{SE}}',
 r'\bar d/(s_d/\sqrt6)':r'\frac{\bar d}{\frac{s_d}{\sqrt6}}',
 r'(U-L)/(2t_{0.95,11})':r'\frac{U-L}{2t_{0.95,11}}',
 r'(c\sigma/M)^2':r'\left(\frac{c\sigma}{M}\right)^2',
 r'\sigma_A^2/n_A':r'\frac{\sigma_A^2}{n_A}',r'\sigma_B^2/n_B':r'\frac{\sigma_B^2}{n_B}',
 r'\sigma_A^2/n_x':r'\frac{\sigma_A^2}{n_x}',r'\sigma_B^2/n_y':r'\frac{\sigma_B^2}{n_y}',
 r's_x^2/n_x':r'\frac{s_x^2}{n_x}',r's_y^2/n_y':r'\frac{s_y^2}{n_y}',
 r's_x^2/45':r'\frac{s_x^2}{45}',r's_y^2/55':r'\frac{s_y^2}{55}',
 r'1/n_x':r'\frac1{n_x}',r'1/n_y':r'\frac1{n_y}',
 r's_d/\sqrt n':r'\frac{s_d}{\sqrt n}',r'S/\sqrt n':r'\frac{S}{\sqrt n}',r's/\sqrt n':r'\frac{s}{\sqrt n}',
 r'\sigma/\sqrt n':r'\frac{\sigma}{\sqrt n}',r'\alpha/2':r'\frac{\alpha}{2}',
 r'2.57583\times5/1.2':r'\frac{2.57583\times5}{1.2}',r'p<k/100':r'p<\frac{k}{100}',r'M/c':r'\frac{M}{c}',r'M/2.201':r'\frac{M}{2.201}'
}
def polish_formula(f):
 for a,b in DISPLAY_SUBSTITUTIONS.items():f=f.replace(a,b)
 # Integer/decimal powers in a numerator are grouped before making the fraction.
 f=re.sub(r'(?<![A-Za-z\\.])([0-9]+(?:\.[0-9]+)?(?:\^[0-9]+)?)/([0-9]+(?:\.[0-9]+)?)',lambda m:r'\frac{'+m[1]+'}{'+m[2]+'}',f)
 f=re.sub(r'\^\{(-?\d+)/(\d+)\}',lambda m:r'^{\frac{'+m[1]+'}{'+m[2]+'}}',f)
 assert '/'not in f,('Unreviewed slash quotient',f)
 return f

def md(raw,images=None):
 result=ORIGINAL_MD(raw,images)
 return re.sub(r'\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]',lambda m:r'\('+polish_formula(m[1])+r'\)'if m[1]is not None else r'\['+polish_formula(m[2])+r'\]',result)
H.md=md

def source(name,chapter):
 path=OUT/(name+'-source-v1.md');raw=path.read_text(encoding='utf-8-sig');text=re.sub(r'\{width=\d+%\}','',raw)
 text=re.split(r'^## Teacher (?:notes and implementation|and implementation notes)\s*$',text,maxsplit=1,flags=re.M)[0]
 text=re.sub(r'\*\*Learning objectives\.\*\*','**Learning goals.**',text)
 text=text.replace('## Teacher solutions\n','## Teacher solutions and self-assessment\n')
 if chapter==4:
  text=re.sub(r'^### Solutions for Lesson (4\.\d+)\s*$',r'### Lesson \1: Answers',text,flags=re.M)
  text=re.sub(r'^### Practice 4\.\d+\s*$','### Independent Practice',text,flags=re.M)
  text=re.sub(r'^### Your Turn 4\.\d+\s*$','### Your Turn',text,flags=re.M)
  text=re.sub(r'^### Stop and Think 4\.\d+\s*$','### Stop and Think',text,flags=re.M)
  text=re.sub(r'^\*\*Stop and Think 4\.\d+\.\*\*','**Stop and Think.**',text,flags=re.M)
  text=re.sub(r'^(### Worked Example 4\.\d+\.\d+) [\u2014\u2013] ',r'\1: ',text,flags=re.M)
  text=re.sub(r'### Stop and Think\n(.*?)(?=\n### Your Turn)',lambda m:'### Stop and Think\n\n::: {.tipbox title="Stop and Think"}\n\n'+m[1].strip()+'\n\n:::\n',text,flags=re.S)
 text=re.sub(r'^### (?:Independent [Pp]ractice|[Mm]ixed examination practice|Examination practice)\s*$','### Independent Practice',text,flags=re.M)
 if chapter>=2:
  text=re.sub(r'^\*\*'+str(chapter)+r'\.\d+-S\.\*\*','**Stop and Think.**',text,flags=re.M)
  text=re.sub(r'### Stop and Think\n\n\*\*Stop and Think\.\*\* ([\s\S]*?)(?=\n### Your Turn)',lambda m:'### Stop and Think\n\n::: {.tipbox title="Stop and Think"}\n\n'+m[1].strip()+'\n\n:::\n',text)
 text=re.sub(r'^### Lesson (\d+\.\d+) answers\s*$',r'### Lesson \1: Answers',text,flags=re.M)
 return path,raw,text,parse_review_source(text,chapter)

Sx,Sy=S.symbols('x y',real=True)
def Exact(k,label,value):
 value=S.sympify(value);f=number(k,label,val(value).replace('log(','ln(').replace('E','e'))
 if value.has(S.log):f['constant']={'kind':'log'}
 elif value.has(S.exp)or value.has(S.E):
  exps=[a.args[0]for a in value.atoms(S.exp)];assert all(a.is_Rational for a in exps),value
  f['constant']={'kind':'exp','argument':val(S.Rational(1,S.ilcm(*([1,1]+[a.q for a in exps]))))}
 elif value.has(S.pi):f['constant']={'kind':'pi'}
 return f

def Approx(k,label,value,minimum=None,maximum=None,tolerance=None):
 value=S.sympify(value);num=float(S.N(value,17));assert num==num and abs(num)<1e12
 exponent=int(S.floor(S.log(abs(value),10)))if value else 0
 f=field(k,label,format(num,'.15g'),'approximate',absolute_tolerance=tolerance or (1e-12 if num==0 else min(1.,float(S.Rational(1,2)*S.Integer(10)**(exponent-2)))))
 APPROX_VALUES[k,label,f['expected']]=value
 if minimum is not None:f['minimum']=minimum
 if maximum is not None:f['maximum']=maximum
 return f

def Probability(k,label,value,exact=False):return Exact(k,label,value)if exact else Approx(k,label,value,minimum=0,maximum=1)
def Poly(k,label,value,var='x'):return poly(k,label,S.expand(value),var)
def Expr(k,label,value,var='x'):return expr(k,label,value,var)
def Domain(k,label,value,var='x'):return field(k,label,value,'set',variables=[var])
def MC(k,label,correct,*wrong):
 opts=list(wrong)+[correct];offset=hashlib.sha256((label+correct).encode()).digest()[0]%len(opts);opts=opts[offset:]+opts[:offset]
 assert len(set(opts))==len(opts)
 return choice(k,label,str(opts.index(correct)),{str(i):v for i,v in enumerate(opts)})

def images(name,raw,flows=None):
 manifest=json.loads((OUT/(name+'-owner-verification-v1.json')).read_text(encoding='utf8'));mapping={}
 for row in manifest['illustrations']:
  if row['presentation']=='html-katex':mapping[row['source']]=md((flows or {})[Path(row['source']).stem]);continue
  alt=re.search(r'!\[([^\n]*?)\]\('+re.escape(row['source'])+r'\)',raw)[1]
  plain=re.sub(r'\$([^$]+)\$',lambda m:re.sub(r'\\[a-z]+|[{}]','',m[1]),alt)
  if name=='crv'and Path(row['source']).stem=='weighted_expectation':
   captions=['Original radius density: its area is the total probability, 1.','Weighted integrand for expected area: its integral is the expectation, not a probability.']
   mapping[row['source']]=''.join('<figure><img src="'+f['src']+'" width="'+str(round(f['width']))+'" height="'+str(round(f['height']))+'" alt="'+captions[j]+'"><figcaption>'+md(captions[j])+'</figcaption></figure>'for j,f in enumerate(row['files']));continue
  mapping[row['source']]=''.join('<figure><img src="'+f['src']+'" width="'+str(round(f['width']))+'" height="'+str(round(f['height']))+'" alt="'+html.escape(plain,quote=True)+((' - panel '+str(j+1))if len(row['files'])>1 else'')+'"><figcaption>'+md(alt)+'</figcaption></figure>'for j,f in enumerate(row['files']))
 return manifest,mapping

def compact(value):
 if isinstance(value,list):return[compact(v)for v in value if not(isinstance(v,dict)and v.get('kind')=='text'and v.get('title')=='Stop and Think'and not v.get('html','').strip())]
 if isinstance(value,dict):return{k:compact(v)for k,v in value.items()}
 if not isinstance(value,str):return value
 # Decision tables retain all source cells as labelled paragraphs instead of narrow columns.
 def table(m):
  heads=re.findall(r'<th\b[^>]*>(.*?)</th>',m[1],re.S)
  if len(heads)<3:return m[0]
  rows=[]
  for row in re.findall(r'<tr>(.*?)</tr>',m[2],re.S):
   cells=re.findall(r'<td>(.*?)</td>',row,re.S);assert len(cells)==len(heads)
   rows.append('<tr><td>'+cells[0]+'</td><td>'+''.join('<p><strong>'+heads[i]+':</strong> '+c+'</p>'for i,c in enumerate(cells[1:],1))+'</td></tr>')
  return '<table><thead><tr><th scope="col">'+heads[0]+'</th><th scope="col">Details</th></tr></thead><tbody>'+''.join(rows)+'</tbody></table>'
 return re.sub(r'<table>(<thead>.*?</thead>)(<tbody>.*?</tbody>)</table>',table,value,flags=re.S)


def answer_html(fs):
 out=[]
 for f in fs:
  label=md(f['label']);label=label.removeprefix('<p>').removesuffix('</p>')
  if f['type']!='approximate':out.append(ORIGINAL_ANSWER_HTML([f]).replace(html.escape(f['label']),label));continue
  value=APPROX_VALUES[f['key'],f['label'],f['expected']];rounded=S.latex(S.N(value,3))
  display=tex(value)if value.is_Integer else(tex(value)+r'\approx '+rounded)if not value.has(S.Float) else rounded
  out.append(para(label+': '+math(display)))
 return ''.join(out)
H.answer_html=answer_html
