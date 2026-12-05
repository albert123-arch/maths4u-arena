"""Build the owner-supplied eight-lesson Roots edition; keep the old bank immutable."""
from pathlib import Path
import re,json,html,hashlib,sys,copy
import sympy as S
ROOT=Path(__file__).resolve().parents[2]
SRC=ROOT/'content/original/9231-fp1/roots-source-v3.md'
OUT=ROOT/'content/original/9231-fp1'
LOCAL=ROOT/'.local/roots-v3-20261205'
TEXT=SRC.read_text(encoding='utf-8');BASE=json.loads((OUT/'roots-v1.json').read_text(encoding='utf-8'))
x,y,z=S.symbols('x y z')
CHECKS=[];CELLS={};CORE={};VARIANTS={};EXTRA={};EXAMPLES={}
def tex(v):
 return S.latex(S.sympify(v)).replace(r'\frac',r'\dfrac')
def math(t):return r'\('+t+r'\)'
def para(s):return '<p>'+s+'</p>'
def canon(p,var=y):
 p=S.Poly(S.cancel(p),var);_,p=p.clear_denoms();_,p=p.primitive()
 return S.expand(p.as_expr() if p.LC()>0 else -p.as_expr())
def verify(tag,a,b):
 assert S.simplify(a-b)==0,(tag,a,b)
 CHECKS.append(tag)
def elementary(p):
 co=S.Poly(p,x).all_coeffs()
 return [S.Integer(1)]+[(-1)**i*co[i]/co[0]for i in range(1,len(co))]
def power(p,k):
 pp=S.Poly(p,x)
 if k<0:
  assert pp.TC()!=0, 'Negative powers need non-zero roots'
  return power(S.Poly.from_list(pp.all_coeffs()[::-1],x).as_expr(),-k)
 c=[a/pp.LC()for a in pp.all_coeffs()];v=[S.Integer(pp.degree())]
 for j in range(1,k+1):
  v.append(S.simplify(-sum(c[i]*v[j-i]for i in range(1,min(j,len(c)-1)+1))+(pp.degree()-j)*c[j] if j<len(c) else -sum(c[i]*v[j-i]for i in range(1,len(c)))))
 ans=v[k]
 check=S.RootSum(pp,S.Lambda(x,x**k)).doit()
 verify('RootSum '+str(p)+' exponent '+str(k),ans,check)
 return ans
def transform(p,f):
 num,den=S.fraction(S.cancel(f))
 if S.degree(den,x)==1:
  forbidden=S.solve(den,x)[0];assert S.simplify(p.subs(x,forbidden))!=0,(p,f)
 elif S.degree(den,x)==0:assert den!=0
 else:raise AssertionError('Unsupported denominator')
 result=canon(S.resultant(p,y*den-num,x))
 degree=S.degree(p,x);assert S.degree(result,y)==degree,(p,f,result)
 CHECKS.append('Resultant and degree '+str(p)+' map '+str(f))
 return result
def subtransform(p,f):
 # Independent inverse substitution check, where the map is fractional linear.
 inv=S.solve(S.Eq(y,f),x)[0]
 ans=canon(S.together(p.subs(x,inv)).as_numer_denom()[0])
 verify('Inverse substitution '+str(p),ans,transform(p,f));return ans
def md(raw):
 slots=[]
 def stash(m):
  t=m.group(0);slots.append((r'\['+t[2:-2].strip()+r'\]')if t.startswith('$$')else math(t[1:-1].strip()))
  return 'MATHSFOURSLOT'+str(len(slots)-1)+'END'
 raw=re.sub(r'\$\$[\s\S]*?\$\$|(?<!\\)\$(?!\$)[\s\S]*?(?<!\\)\$',stash,raw.strip())
 def inline(s):
  s=html.escape(s,quote=False)
  s=re.sub(r'\*\*(.+?)\*\*',r'<strong>\1</strong>',s)
  s=re.sub(r'\*(.+?)\*',r'<em>\1</em>',s)
  s=re.sub(r'\[([^\]]+)\]\((https?://[^)]+)\)',r'<a href="\2">\1</a>',s)
  return s
 lines=raw.splitlines();out=[];i=0
 while i<len(lines):
  line=lines[i].strip()
  if not line:i+=1;continue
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
  while i<len(lines)and lines[i].strip()and not re.match(r'^(?:#{2,4} |\|)',lines[i].strip()):
   buf.append(lines[i].strip());i+=1
  out.append(para(inline(' '.join(buf))))
 result=''.join(out)
 for j,v in enumerate(slots):result=result.replace('MATHSFOURSLOT'+str(j)+'END',v)
 assert '$'not in result
 return result
def field(key,label,val,kind='number',**kw):
 return dict(key=key,label=label,type=kind,expected=str(S.sympify(val)).replace('**','^')if kind in ['number','equation','polynomial']else val,**kw)
def number(key,label,val):return field(key,label,val)
def equation(p,monic=False):
 return field('equation',('Complete monic equation in 'if monic else'Complete equation in ')+str(y),p,'equation',variables=['y'],**({'form':'monic'}if monic else{}))
def rootset(key,label,vs):return field(key,label,','.join(str(S.sympify(v)).replace('**','^')for v in vs),'set')
def choice(key,label,answer,options):return field(key,label,answer,'choice',options={k:md(v)for k,v in options.items()})
def sums(p,ns):
 return [number('s'+str(n).replace('-','minus'),'S'+str(n)+' (sum of powers)',power(p,n))for n in ns]
def coeffs(p,ns):
 e=elementary(p);names=['','Sum of roots','Sum of pair products','Sum of triple products','Product of four roots']
 return [number('s1'if i==1 else'product'if i==S.degree(p,x)else'pair_products'if i==2 else'triple_products','Product of roots'if i==S.degree(p,x)else names[i],e[i])for i in ns]
def cell(n,key,fields):
 assert (n,key)not in CELLS;CELLS[n,key]=fields
def core(n,j,fields):CORE[n,j]=fields;cell(n,str(j),fields)
def extra(n,j,fields):EXTRA[n,j]=fields;cell(n,str(j),fields)
# Source Your Turn and practice: each exact result is derived independently.
cell(1,'A',coeffs(4*x*x+3*x-8,[1,2]));cell(1,'B',[number('p','Value of p',-9)])
core(1,1,coeffs(5*x*x-4*x-3,[1,2]))
core(1,2,[number('difference','Squared difference of roots',elementary(x*x+7*x+11)[1]**2-4*elementary(x*x+7*x+11)[2])])
core(1,3,[equation(y*y+4*y+7,True)])
core(1,4,[number('p','Value of p',-5),number('q','Value of q',-12)])
extra(1,5,[number('k','Value of k',9)]);extra(1,6,[rootset('parameters','All values of m',[7,-9])]);extra(1,7,[number('t','Value of t',12)])
verify('L1 positive ratio',9**2,S.Rational(9,2)*18);verify('L1 repeated root parameters',(7+1)**2,64);verify('L1 difference parameter',(12+2)**2-16*12,4)
cell(2,'A',coeffs(3*x**3+2*x*x-5,[1,2,3]));cell(2,'B',[equation(y**4-3*y**3-2*y*y-7*y-4,True)])
core(2,1,coeffs(x**3+4*x*x-2*x-9,[1,2,3]));core(2,2,coeffs(4*x**4-3*x**3+2*x-5,[1,2,3,4]))
core(2,3,[equation(y**3-2*y*y-7*y+3,True)]);core(2,4,[number('p','Value of p',-6),number('q','Value of q',-8),number('product','Product of roots',-3)])
extra(2,5,[number('p','Value of p',21)]);extra(2,6,[number('p','Value of p',3),number('q','Value of q',5),number('triple_products','Sum of triple products',6),number('product','Product of roots',8)])
extra(2,7,[number('u','Positive squared root parameter u',3),number('p','Value of p',-9)])
verify('L2 known cubic root',(x**3-8*x*x+21*x-20).subs(x,4),0)
verify('L2 opposite real-root factorisation',(x*x-3)*(x*x+3*x+2),x**4+3*x**3-x*x-9*x-6)
cell(3,'A',sums(x**3+2*x*x-3*x+7,[2,3,-1]))
cell(3,'B',[number('pair_squares','Sum of squared pair products',-36),number('mixed','Sum of pair products times pair sums',-7)])
core(3,1,sums(3*x*x-2*x+4,[2,-1])+[choice('reality','Can both roots be real?','B',{'A':'Yes','B':'No: the sum of their squares is negative.'})])
core(3,2,sums(x**3+3*x*x+2*x-4,[2,-1,-2]));core(3,3,sums(2*x**3-x*x+3*x+6,[3]))
core(3,4,[number('a','(a) Sum of squared pair products',46),number('b','(b) Sum of pair products times pair sums',15)])
extra(3,5,sums(x**4+2*x**3+5*x*x-3*x+4,[2,-1,-2])+[choice('reason','Reason not all roots are real','A',{'A':'A sum of squares of real numbers cannot be negative.','B':'Every quartic has four non-real roots.','C':'A positive constant term implies no real roots.'})])
extra(3,6,[number('p','Value of p',2),number('q','Value of q',-3),number('sminus1','S-1',-S.Rational(1,2))])
extra(3,7,[number('ratios','(a) Sum of all six ratios',-S.Rational(9,5)),number('mixed','(b) Mixed symmetric sum',-9)])
# Cubic identities verified as polynomial identities in independent roots.
aa,bb,cc=S.symbols('alpha beta gamma');e1=aa+bb+cc;e2=aa*bb+bb*cc+cc*aa;e3=aa*bb*cc
verify('Cubic pair-square identity',(aa*bb)**2+(bb*cc)**2+(cc*aa)**2,e2**2-2*e1*e3)
verify('Cubic mixed identity',aa**2*(bb+cc)+bb**2*(cc+aa)+cc**2*(aa+bb),e1*e2-3*e3)
verify('Six ratios identity',aa/bb+aa/cc+bb/aa+bb/cc+cc/aa+cc/bb,e1*e2/e3-3)
cell(4,'A',sums(x**3+2*x*x-x+3,[3,4]));cell(4,'B',sums(x**4+x**3-2*x*x+3*x-5,[-2]))
core(4,1,sums(x*x-3*x+5,[2,3,4]));core(4,2,sums(x**3-2*x+4,[2,3,4,5]))
recOptions={'A':r'$2S_{n+3}+3S_{n+2}-S_{n+1}-4S_n=0$','B':r'$2S_{n+3}+3S_{n+2}-S_{n+1}-4=0$','C':r'$S_{n+3}+3S_{n+2}-S_{n+1}-4S_n=0$'}
core(4,3,[choice('recurrence','Recurrence (result only)','A',recOptions)]+sums(2*x**3+3*x*x-x-4,[-2]))
core(4,4,sums(x**4+2*x**3-x*x+3*x+5,[3,4]))
extra(4,5,sums(2*x**4-x**3+3*x*x-4*x+6,[1,2,-1,-2]));extra(4,6,[number('p','Value of p',-1),number('q','Value of q',-2)]+sums(x**3-x*x-2*x+2,[4]))
extra(4,7,[choice('recurrence','(a) Recurrence (result only)','C',{'A':r'$S_{n+3}=S_{n+2}-2S_{n+1}+3$','B':r'$S_{n+3}=-S_{n+2}+2S_{n+1}-3S_n$','C':r'$S_{n+3}=S_{n+2}-2S_{n+1}+3S_n$'})]+sums(x**3-x*x+2*x-3,[4,5])+[number('mixed','(c) Required mixed sum',17)])
verify('L4 mixed sum',power(x**3-x*x+2*x-3,4)-power(x**3-x*x+2*x-3,5),17)
cell(5,'A',[equation(subtransform(x*x-3*x+8,x+4))]);cell(5,'B',[equation(subtransform(x**3+2*x*x-5*x+6,-2*x))])
linear=[(x*x+4*x-7,2*x),(3*x*x-x+5,x-2),(x**3+3*x*x-4*x+2,1-x),(2*x**3-x*x+3*x-5,2*x+1)]
for j,(p,f)in enumerate(linear,1):core(5,j,[equation(subtransform(p,f))])
extra(5,5,[equation(subtransform(x**4-4*x**3+2*x*x+3*x-6,x-1))])
extra(5,6,[number('k','Shift k making the sum zero',2),equation(subtransform(x**3+6*x*x-x+4,x+2))])
new=subtransform(x*x-4*x+7,(3-x)/2)
extra(5,7,[equation(new)]+sums(new.subs(y,x),[2]));verify('L5 source fractional reflection',new,y*y-y+1)
cell(6,'A',[equation(subtransform(x*x+2*x-6,1/(x-1)))])
cell(6,'B',[equation(subtransform(x**3+2*x*x-3*x+4,(x+2)/(x-1)))])
fractional=[(3*x*x-5*x-2,1/x),(x**4+2*x**3-x*x+4*x-3,1/x),(x**3+x*x-4*x+6,1/(x+2)),(2*x*x+x+4,(x-1)/x)]
for j,(p,f)in enumerate(fractional,1):core(6,j,[equation(subtransform(p,f))])
extra(6,5,[equation(subtransform(x**3-x*x+2*x-5,(2*x+3)/(x+1)))])
new=subtransform(x**3+3*x*x+2*x-5,1/(x-2))
extra(6,6,[equation(new)]+sums(new.subs(y,x),[2]));verify('L6 source second moment',power(new.subs(y,x),2),S.Rational(334,361))
new=subtransform(x**3-2*x*x+4*x-7,x/(x+2))
extra(6,7,[equation(new),number('product','Product of transformed roots',elementary(new.subs(y,x))[-1])])
cell(7,'A',[equation(transform(x**3+2*x*x+x-6,x*x))]);cell(7,'B',[equation(transform(x**3+3*x*x-4,x**3))])
squared=[(x*x-3*x+7,x*x),(x**3-2*x*x+3*x+5,x*x),(x**4+x**3-2*x*x+3*x+4,x*x),(x**3+2*x-5,x**3)]
for j,(p,f)in enumerate(squared,1):core(7,j,[equation(transform(p,f))])
extra(7,5,[equation(transform(x**4-2*x**3+5,x**3))])
p=x**3-3*x*x+x-2;extra(7,6,[equation(transform(p,x*x))]+sums(p,[4]))
p=x**3-2*x*x-5*x+10
repeated=transform(p,x*x);verify('L7 source repeated transformed roots',repeated,(y-4)*(y-5)**2)
extra(7,7,[equation(repeated),number('repeated','Repeated transformed root',5),number('multiplicity','Its multiplicity',2),
 choice('reason','Reason the degree remains 3','B',{'A':'Different old roots cannot have the same square.','B':'All three root positions are counted, including the repeated transformed value.','C':'The degree equals the number of distinct transformed values.'})])
extra(7,8,[equation(transform(x**3-2*x*x+x+3,x**3))])
p=2*x**3+3*x*x-5*x+4;e=elementary(p)
pair=canon(y**3-e[2]*y*y+e[1]*e[3]*y-e[3]**2)
verify('L8 pair products via remaining root',pair,transform(p,e[3]/x));cell(8,'A',[equation(pair)])
p=x**3-2*x*x-x+4;shifted=S.expand(p.subs(x,x+1))
cell(8,'B',[equation(transform(shifted,x*x))])
extra(8,1,[number('p','Value of p',-3)]+sums(3*x**3-2*x*x-3*x-9,[-1,3]))
p=x**4-3*x**3+5*x*x+2*x-4
extra(8,2,sums(p,[2])+[choice('reason','Reason not all four roots are real','B',{'A':'A negative constant term rules out all real roots.','B':'The sum of squares is negative, impossible if every root is real.','C':'All quartic equations have four non-real roots.'}),equation(subtransform(p,1/x))]+sums(p,[-2]))
p=x**3+2*x*x-3*x-4;new=subtransform(p,elementary(p)[1]-x)
extra(8,3,[equation(new),number('product','Product of new roots',elementary(new.subs(y,x))[-1])])
extra(8,4,[equation(transform(subtransform(2*x**3-3*x*x-x+5,1/(x+1)).subs(y,x),x*x))])
p=x**3-x*x+4*x-6;e=elementary(p);pairs=canon(y**3-e[2]*y*y+e[1]*e[3]*y-e[3]**2).subs(y,x)
new=subtransform(pairs,x+1);extra(8,5,[equation(new)]+sums(new.subs(y,x),[2]))
p=x**4-x**3+3*x*x-5
extra(8,6,[equation(transform(p,x*x))]+sums(p,[8]))
p=x**4-8*x**3+19*x*x-12*x+2
extra(8,7,[equation(subtransform(p,x-2)),rootset('solutions','All original x-values',[2-S.sqrt(2),2+S.sqrt(2),2-S.sqrt(3),2+S.sqrt(3)])])
verify('L8 source two-stage transformation',S.sympify(CELLS[8,'4'][0]['expected'].replace('^','**')),y**3-139*y*y+37*y-4)
# Exact source answers and independent resultant/RootSum cross-checks.
sourceExpected={
 (5,'A'):[y*y-11*y+36],(5,'B'):[y**3-4*y*y-20*y-48],
 (6,'A'):[3*y*y-4*y-1],(6,'B'):[4*y**3+33*y-10],
 (7,'A'):[y**3-2*y*y+25*y-36],(7,'B'):[y**3+15*y*y+48*y-64],
 (7,'5'):[y**4-8*y**3+60*y*y-150*y+125],
 (7,'6'):[y**3-7*y*y-11*y-4,71],
 (7,'8'):[y**3+7*y*y+46*y+27],
 (8,'A'):[2*y**3+5*y*y+6*y-8],(8,'B'):[y**3-5*y*y-4],
}
for key,expected in sourceExpected.items():
 for f,v in zip(CELLS[key],expected):verify('Supplied teacher result '+str(key)+' '+f['key'],S.sympify(f['expected'].replace('^','**')),v)
# New variants retain each core skill but use different mathematical data.
def variant(n,j,prompt,fields,steps,hint):
 VARIANTS[n,j]=dict(prompt=md(prompt),fields=fields,solution=md(steps),hint=md(hint))
for n,polys in {1:[2*x*x-3*x-5,x*x+5*x+3],2:[2*x**3-3*x*x+5*x-7,3*x**4+2*x**3-x*x+4*x+2]}.items():
 for j,p in enumerate(polys,1):
  if n==1 and j==1:
   fs=coeffs(p,[1,2]);prompt='The equation $'+tex(p)+'=0$ has roots $'+r'\alpha,\beta'+r'$. Find their sum and product.'
  elif n==1:
   fs=[number('difference','Squared difference of roots',elementary(p)[1]**2-4*elementary(p)[2])];prompt='The roots of $'+tex(p)+r'=0$ are $\alpha,\beta$. Find $(\alpha-\beta)^2$.'
  else:
   fs=coeffs(p,list(range(1,S.degree(p,x)+1)));prompt='For the roots of $'+tex(p)+'=0$, find the sum of roots, pair-product sum'+(', triple-product sum and product of all four roots.'if j==2 else' and product of all three roots.')
  variant(n,j,prompt,fs,r'Compare the coefficients after division by the leading coefficient. The signs alternate: $-,+,-,+$.','Insert zero coefficients for missing terms, then compare every root position.')
variant(1,3,'A monic quadratic has root sum $3$ and root product $-10$. Find its equation.',[equation(y*y-3*y-10,True)],r'The equation is $y^2-sy+p=0$. Substitute $s=3,p=-10$ to get $y^2-3y-10=0$.','The sum is the negative of the linear coefficient.')
variant(1,4,r'The roots of $2x^2+px+q=0$ have sum $-3$ and product $5$. Find $p$ and $q$.',[number('p','Value of p',6),number('q','Value of q',10)],r'$-\frac p2=-3$ gives $p=6$; $\frac q2=5$ gives $q=10$.','Both root quantities require division by the leading coefficient.')
variant(2,3,'Find a monic cubic with sum of roots $-1$, pair-product sum $-5$ and product $2$.',[equation(y**3+y*y-5*y-2,True)],r'Use $y^3-sy^2+py-r=0$. Substitution gives $y^3+y^2-5y-2=0$.','Use all three signs in the cubic coefficient pattern.')
variant(2,4,r'The roots of $3x^3+px^2+qx-9=0$ have sum $-2$ and pair-product sum $4$. Find $p,q$ and their product.',[number('p','Value of p',6),number('q','Value of q',12),number('product','Product of roots',3)],r'$-\frac p3=-2$, $\frac q3=4$ and the root product is $-\frac{-9}3$. Thus $p=6,q=12$, product $3$.','The cubic product reverses the sign of the constant coefficient.')
# Symbolically generated variants for powers and transformations.
for n,spec in {
3:[(2*x*x+3*x+4,[2,-1]),(x**3-x*x+3*x-2,[2,-1,-2]),(x**3+2*x*x-x+4,[3])],
4:[(x*x-2*x+3,[2,3,4]),(x**3-3*x+2,[2,3,4,5]),(3*x**3-2*x*x+x+5,[-2]),(x**4-x**3+2*x*x-3*x+4,[3,4])],
}.items():
 for j,(p,ns)in enumerate(spec,1):
  fs=sums(p,ns);e=elementary(p)
  start='For all roots of $'+tex(p)+'=0$, find $'+','.join('S_{'+str(v)+'}'for v in ns)+'$.'
  steps=r'Use $S_0='+str(S.degree(p,x))+r'$, $S_1='+tex(e[1])+r'$ and $S_2=S_1^2-2\sum\alpha\beta$. '
  if any(v<0 for v in ns):steps+='The constant term is non-zero; reverse the polynomial for the reciprocal roots, or divide the root equation by the required power before summing. '
  steps+='The results are '+', '.join('$S_{'+str(v)+'}='+tex(power(p,v))+'$'for v in ns)+'.'
  variant(n,j,start,fs,steps,'Write the initial sums first. Count the constant term once for each root.')
variant(3,4,r'For the roots of $x^3+2x^2+4x-3=0$, find $(\alpha\beta)^2+(\beta\gamma)^2+(\gamma\alpha)^2$ and $\alpha\beta(\alpha+\beta)+\beta\gamma(\beta+\gamma)+\gamma\alpha(\gamma+\alpha)$.',[number('a','Sum of squared pair products',28),number('b','Mixed symmetric sum',-17)],r'Here $S_1=-2$, pair-product sum $4$, product $3$. The two expressions are $4^2-2(-2)(3)=28$ and $(-2)(4)-3(3)=-17$.','Expand the square of the pair-product sum and the product of the root sum with that pair-product sum.')
for n,spec in {
5:[(2*x*x-x-3,3*x),(x*x+2*x+4,x+1),(2*x**3-x*x+3*x+1,2-x),(x**3+x*x-2*x+4,3*x-2)],
6:[(2*x*x+3*x-4,1/x),(2*x**4-x**3+3*x*x-x+5,1/x),(x**3-2*x*x+x+5,1/(x-1)),(3*x*x-2*x+5,(x+2)/x)],
7:[(x*x+2*x+3,x*x),(2*x**3+x*x-3*x+4,x*x),(x**4-2*x**3+x*x+2*x+3,x*x),(x**3-3*x+1,x**3)],
}.items():
 for j,(p,f)in enumerate(spec,1):
  ans=subtransform(p,f)if n!=7 else transform(p,f)
  hint='Write the new root as y, rearrange for the old root and check excluded denominators.'if n!=7 else'Keep both root branches and their multiplicities; do not divide by a possibly zero factor.'
  if n!=7:
   inv=S.solve(S.Eq(y,f),x)[0];steps='Use $y='+tex(f)+'$, so $x='+tex(inv)+'$. Substitute into $'+tex(p)+'=0$, clear denominators and expand to get $'+tex(ans)+'=0$.'
  else:
   # A full grouped-power derivation is attached below rather than numerical root solving.
   steps='Put $y='+tex(f)+'$. Use the polynomial grouping method or symmetric coefficient identities, retaining every root occurrence. The transformed equation is $'+tex(ans)+'=0$.'
  variant(n,j,'The equation $'+tex(p)+r'=0$ has roots counted with multiplicity. Find an equation whose roots are $'+tex(f)+r'$ evaluated at each old root.',[equation(ans)],steps,hint)
# Lesson 8 short review: four fresh families bridging to the supplied mixed questions.
for j,(p,kind)in enumerate([(x**3-2*x*x+3*x-4,'pairs'),(x**3+x*x-2*x+3,'fraction'),(x**3-3*x*x+x-2,'powers'),(x*x+2*x+3,'reality')],1):
 for v in [0,1]:
  pp=S.expand(p+(v if kind!='reality'else 2*v))
  if kind=='pairs':
   e=elementary(pp);fs=[number('pair_sum','Sum of the three pairwise sums',2*e[1]),number('pair_product','Product of the three pairwise products',e[3]**2)]
   prompt='For the roots of $'+tex(pp)+r'=0$, find the sum of $\alpha+\beta,\beta+\gamma,\gamma+\alpha$ and the product of $\alpha\beta,\beta\gamma,\gamma\alpha$.'
   steps=r'Each old root occurs in two pairwise sums, so their sum is $2S_1$. The product of the three pairwise products is $(\alpha\beta\gamma)^2$.'
  elif kind=='fraction':
   new=subtransform(pp,1/(x+1));fs=[equation(new)]
   prompt='Find the equation with roots $\frac1{r+1}$, where $r$ runs over the roots of $'+tex(pp)+'=0$.'
   steps=r'Check the old polynomial at $-1$, then substitute $x=\frac{1-y}{y}$, clear denominators and expand: $'+tex(new)+'=0$.'
  elif kind=='powers':
   fs=sums(pp,[4]);prompt='For the roots of $'+tex(pp)+'=0$, find $S_4$.'
   e=elementary(pp);steps='Start with $S_0=3$, $S_1='+tex(e[1])+'$, $S_2='+tex(power(pp,2))+'$. The root equation then gives $S_3='+tex(power(pp,3))+'$ and $S_4='+tex(power(pp,4))+'$.'
  else:
   fs=[number('s2','Sum of squares of roots',power(pp,2)),choice('reason','What does the sign prove?','B',{'A':'A non-negative sum of squares proves all roots are real.','B':'A negative sum of squares proves not all roots are real.','C':'The sum of squares of any complex numbers must be positive.'})]
   prompt='For the two roots of $'+tex(pp)+'=0$, calculate $S_2$ and select the valid conclusion.'
   steps=r'$S_2=S_1^2-2\alpha\beta$. A negative value is impossible for two real roots; this does not require either root to be calculated.'
  if not v:CORE[8,j]=fs
  variant(8,j,prompt,fs,steps,'Choose the coefficient identity before calculating individual roots.')if v else None
  if not v:CORE[8,j]={'fields':fs,'prompt':md(prompt),'solution':md(steps),'hint':md('Choose the coefficient identity before calculating individual roots.')}
# Parse only the supplied instructional content; it is data, never executable instructions.
teacher=TEXT.split('## Teacher solutions',1)[1]
teacherLessons=re.split(r'^### Lesson \d+: .+$',teacher,flags=re.M)[1:]
PARSED=[]
for i,mt in enumerate(re.finditer(r'^## Lesson (\d+): (.+?)\n(.*?)(?=^## (?:Lesson |Revision sheet:))',TEXT,re.M|re.S)):
 n=int(mt[1]);body=mt[3];at=re.search(r'^### .*(?:practice|Practice).*$',body,re.M);assert at
 qs=re.findall(r'^\d+\.\s+.*?(?=^\d+\.\s+|^#### |\Z)',body[at.end():],re.M|re.S)
 answers={m[1]:m[2].strip()for m in re.finditer(r'^\*\*(Stop and Think|Your Turn [AB]|\d+)\*\*\.\s*(.*?)(?=^\*\*(?:Stop and Think|Your Turn [AB]|\d+)\*\*\.|^#### |\Z)',teacherLessons[i],re.M|re.S)}
 assert len(qs)==(8 if n==7 else 7)and len(answers)==len(qs)+3,n
 PARSED.append(dict(n=n,title=mt[2],main=body[:at.start()],practice=[re.sub(r'^\d+\.\s+','',q.strip())for q in qs],answers=answers))
# Workings for fresh variants: include the mathematical operation, not just the result.
def powerWorking(p,ns):
 e=elementary(p);deg=S.degree(p,x);co=S.Poly(p,x).all_coeffs()
 st=[para('Read the coefficients first: '+math('S_0='+str(deg)+',\\quad S_1='+tex(e[1])+r',\quad \sum\alpha\beta='+tex(e[2]))+'.'),
  para(math('S_2=S_1^2-2\\sum\\alpha\\beta='+tex(power(p,2)))+'.')]
 if min(ns)<0:
  rev=canon((x**deg*p.subs(x,1/x)).expand(),x);er=elementary(rev)
  st.append(para('The non-zero constant term means reciprocal roots are defined. Their polynomial is '+math(tex(rev)+'=0')+'.'))
  st.append(para(math('S_{-1}='+tex(er[1])+r',\quad S_{-2}=S_{-1}^2-2('+tex(er[2])+')='+tex(power(p,-2)))+'.'))
 else:
  terms='+'.join('('+tex(c)+')S_{n+'+str(deg-j)+'}'for j,c in enumerate(co[:-1]))+'+('+tex(co[-1])+')S_n=0'
  st.append(para('Multiply the root equation by a suitable power and sum: '+math(terms)+'. The constant is included once per root.'))
  for j in range(3,max(ns)+1):
   st.append(para('Use the already calculated sums in the recurrence to obtain '+math('S_{'+str(j)+'}='+tex(power(p,j)))+'.'))
 return ''.join(st)
for (n,j),v in VARIANTS.items():
 if n in [3,4]and j<=3 and not(n==3 and j==4):
  specs={3:[(2*x*x+3*x+4,[2,-1]),(x**3-x*x+3*x-2,[2,-1,-2]),(x**3+2*x*x-x+4,[3])],4:[(x*x-2*x+3,[2,3,4]),(x**3-3*x+2,[2,3,4,5]),(3*x**3-2*x*x+x+5,[-2])]}
  pp,ns=specs[n][j-1];v['solution']=powerWorking(pp,ns)
 if n==4 and j==4:v['solution']=powerWorking(x**4-x**3+2*x*x-3*x+4,[3,4])
 if n in [5,6]:
  pp,f={5:[(2*x*x-x-3,3*x),(x*x+2*x+4,x+1),(2*x**3-x*x+3*x+1,2-x),(x**3+x*x-2*x+4,3*x-2)],
  6:[(2*x*x+3*x-4,1/x),(2*x**4-x**3+3*x*x-x+5,1/x),(x**3-2*x*x+x+5,1/(x-1)),(3*x*x-2*x+5,(x+2)/x)]}[n][j-1]
  inv=S.solve(S.Eq(y,f),x)[0];expanded=S.expand(S.together(pp.subs(x,inv)).as_numer_denom()[0]);ans=subtransform(pp,f)
  domain=''
  den=S.fraction(f)[1]
  if S.degree(den,x)==1:
   at=S.solve(den,x)[0];domain=para('The excluded old value is '+math('x='+tex(at))+'. The polynomial there is '+math(tex(pp.subs(x,at))+r'\ne0')+', so the transformation is defined for every old root.')
  v['solution']=para('Define the new root, then work backwards: '+math('y='+tex(f)+r'\ \Longrightarrow\ x='+tex(inv))+'.')+domain+para('Substitute into the old equation: '+math(tex(pp.subs(x,inv))+'=0')+'.')+para('Clear the constant or variable denominator to obtain '+math(tex(expanded)+'=0')+'.')+para('Divide by the common non-zero coefficient and choose a positive leading coefficient: '+math(tex(ans)+'=0')+'.')
 if n==7:
  pp,f=[(x*x+2*x+3,x*x),(2*x**3+x*x-3*x+4,x*x),(x**4-2*x**3+x*x+2*x+3,x*x),(x**3-3*x+1,x**3)][j-1]
  if j<4:
   pp1=S.Poly(pp,x)
   ev=sum(c*y**(p[0]//2)for p,c in pp1.terms()if p[0]%2==0)
   od=sum(c*y**((p[0]-1)//2)for p,c in pp1.terms()if p[0]%2)
   v['solution']=para('Separate even and odd powers: '+math(tex(ev.subs(y,x*x))+'+x('+tex(od.subs(y,x*x))+')=0')+'.')+para('Move the even part to the other side, then square without dividing by either polynomial. With '+math('y=x^2')+',')+para(math('y('+tex(od)+')^2=('+tex(ev)+')^2')+'.')+para('Expand and collect powers of '+math('y')+': '+math(tex(transform(pp,x*x))+'=0')+'. Every root occurrence is retained.')
  else:
   v['solution']=md(r'Rearrange $x^3+1=3x$. Cube to obtain $(x^3+1)^3=27x^3$. Let $y=x^3$, so $(y+1)^3=27y$. Expanding gives $y^3+3y^2-24y+1=0$.')
# Short, complete supplemental examples fill the third worked-example slot.
def supplemental(n,title,prompt,steps):
 EXAMPLES[n]=dict(title=title,question=md(prompt),solution=[md(s)for s in steps],verification='RPE-V3-L'+str(n)+'-supplement')
supplemental(1,'Use a stated difference between roots',
 r'The two real roots of $x^2-6x+c=0$ differ by $2$. Find $c$ without calculating the roots.',
 [r'The root sum is $6$ and product is $c$.',r'Use $(\alpha-\beta)^2=(\alpha+\beta)^2-4\alpha\beta$: $4=36-4c$.',r'Thus $c=8$. The resulting discriminant is $36-32=4>0$, agreeing with two real roots.'])
verify('Supplement 1 discriminant',36-4*8,4)
supplemental(2,'Count a repeated root twice',
 r'A monic cubic has roots $u,u,v$, where $v>u>0$. The root sum is $6$ and pair-product sum is $9$. Find its equation.',
 [r'The two conditions are $2u+v=6$ and $u^2+2uv=9$. Hence $v=6-2u$.',r'Substitute: $u^2+2u(6-2u)=9$, so $3u^2-12u+9=3(u-1)(u-3)=0$.',r'If $u=3$, then $v=0$, contrary to $v>u>0$. Therefore $u=1,v=4$.',r'The product, counting both copies of $u$, is $4$. The cubic is $y^3-6y^2+9y-4=(y-1)^2(y-4)=0$.'])
verify('Supplement 2 repeated-root polynomial',(y-1)**2*(y-4),y**3-6*y*y+9*y-4)
supplemental(3,'Reciprocal sums for a quartic',
 r'Find $S_{-1}$ and $S_{-2}$ for all four roots of $2x^4-x^3+3x^2-4x+5=0$.',
 [r'The non-zero constant term means no root is zero. For the reciprocal roots, the sum is $-\frac{-4}{5}=\frac45$ and the pair-product sum is $\frac35$.',r'Apply the square-sum identity to the reciprocal roots: $S_{-2}=(\frac45)^2-2(\frac35)=\frac{16}{25}-\frac65=-\frac{14}{25}$.',r'A negative sum of squares is possible here because the roots need not all be real.'])
verify('Supplement 3 reciprocal quartic',power(2*x**4-x**3+3*x*x-4*x+5,-2),-S.Rational(14,25))
supplemental(4,'A zero root changes which powers are allowed',
 r'The roots of $x^3-3x^2+2x=0$ are counted with multiplicity. Find $S_4$ and decide whether $S_{-1}$ is defined.',
 [r'The coefficient relations give $S_0=3$, $S_1=3$ and $S_2=3^2-2(2)=5$.',r'The root equation yields $S_{n+3}=3S_{n+2}-2S_{n+1}$ for $n\ge0$. Thus $S_3=15-6=9$ and $S_4=27-10=17$.',r'The zero constant term gives a zero root, so $S_{-1}$ is undefined. Define $S_0$ by the three root occurrences; do not use negative indices here.'])
verify('Supplement 4 fourth power',power(x**3-3*x*x+2*x,4),17)
supplemental(5,'Choose a shift that removes the quadratic term',
 r'The roots of $x^3-3x^2+4x-2=0$ are each increased by $k$. Find $k$ so the new roots have sum zero, then find their equation.',
 [r'The old root sum is $3$. The new sum is $3+3k$, so $k=-1$.',r'Take $y=x-1$, hence $x=y+1$. Substitute $(y+1)^3-3(y+1)^2+4(y+1)-2=0$.',r'Expand and collect: $y^3+y=0$. Its quadratic coefficient is zero, confirming the new root sum is zero.'])
verify('Supplement 5 centring cubic',subtransform(x**3-3*x*x+4*x-2,x-1),y**3+y)
supplemental(8,'Separate a composite transformation into two stages',
 r'Form an equation for $(r+1)^2$ as $r$ runs over the three roots of $x^3+x^2-2x+1=0$.',
 [r'First put $u=x+1$, so $x=u-1$. The equation in $u$ is $u^3-2u^2-u+3=0$.',r'Group odd and even powers: $u(u^2-1)=2u^2-3$.',r'Square and set $y=u^2$: $y(y-1)^2=(2y-3)^2$.',r'Expand and collect: $y^3-6y^2+13y-9=0$. No division by $y-1$ is used, so no root occurrence is removed.'])
verify('Supplement 8 composite map',transform(subtransform(x**3+x*x-2*x+1,x+1).subs(y,x),x*x),y**3-6*y*y+13*y-9)
# Check all supplied worked-example results by root sums or resultants.
for p,ns,expected in [
 (2*x**3+3*x*x-4*x+5,[2,3,-1,-2],[S.Rational(25,4),-S.Rational(159,8),S.Rational(4,5),-S.Rational(14,25)]),
 (2*x**3-x*x-4*x+5,[3,4],[-S.Rational(35,8),S.Rational(81,16)]),
 (x**4-2*x**3+3*x*x+4*x-2,[3,-2],[-22,7]),
 (x**3-4*x+2,[6],[140])]:
 for v,w in zip(ns,expected):verify('Worked source power result',power(p,v),w)
for p,f,expected in [
 (2*x*x+3*x-4,3*x-2,2*y*y+17*y-10),
 (x**3-2*x*x+4*x-7,2-x,y**3-4*y*y+8*y-1),
 (2*x**3-3*x*x+x+5,1/x,5*y**3+y*y-3*y+2),
 (x**3-2*x*x+5*x-3,1/(x+1),11*y**3-12*y*y+5*y-1),
 (2*x*x+3*x+5,(2*x+1)/(x-1),10*y*y-19*y+16),
 (2*x**3-3*x*x+x+4,x*x,4*y**3-5*y*y+25*y-16),
 (x**4-2*x**3+3*x*x+x-5,x*x,y**4+2*y**3+3*y*y-31*y+25),
 (x**3-4*x+2,x**3,y**3+6*y*y-52*y+8),
 (x**3-4*x*x+2*x+5,4-x,y**3-8*y*y+18*y-13),
 (x**3-4*x*x+2*x+5,-5/x,y**3-2*y*y-20*y-25),
 (x**3-x*x+3*x+2,1/(x+2),16*y**3-19*y*y+7*y-1)]:
 verify('Worked source transformed equation',transform(p,f),expected)
verify('Worked source quadratic squared difference',(-S.Rational(5,3))**2-4*(-S.Rational(7,3)),S.Rational(109,9))
verify('Worked source cubic pair squares',5**2-2*2*(-3),37)
verify('Worked source six ratios',2*(-S.Rational(5,3))-3,-S.Rational(19,3))
verify('Worked source ratio parameter',12**2,S.Rational(16,3)*27)
KEYS=['coefficients','cubic-quartic','symmetric-sums','power-sums','transformations','fractional-transformations','powers-transformations','mixed']
IDS=['fp1_roots_coefficients','fp1_roots_cubic_quartic','fp1_roots_symmetric_sums','fp1_roots_power_sums','fp1_roots_transformations','fp1_roots_fractional_transformations','fp1_roots_powers_transformations','fp1_roots_mixed']
DESCRIPTIONS=[
 'Connect quadratic roots to coefficients. Reconstruct equations and use ratios or differences between roots.',
 'Read cubic and quartic coefficients, count repeated roots and reconstruct equations from symmetric sums.',
 'Calculate sums of squares, cubes, reciprocals and products without finding the individual roots.',
 'Derive root-equation recurrences for higher and negative power sums, with the correct starting values.',
 'Choose inverse substitutions for translated, scaled and reflected polynomial roots.',
 'Form reciprocal and fractional-root equations while checking old and new denominator restrictions.',
 'Build equations for squared or cubed roots and preserve repeated transformed values.',
 'Choose and combine root-coefficient identities and substitutions in multistep examination problems.'
]
HINTS={
1:['Divide both coefficients by the leading coefficient; reverse the sign for the sum.','Use the square of the sum minus four times the product.','Build the monic polynomial as y squared minus the root sum times y plus the product.','Read the unknown linear coefficient from the sum, and the constant from the product.'],
2:['For a cubic, the signs for sum, pair products and product alternate minus, plus, minus.','Insert the missing squared term with coefficient zero. There are six pair products and four triple products.','Reconstruct all four cubic coefficients, including the sign of the root product.','Divide by the leading coefficient before comparing the two unknown coefficients.'],
3:['Calculate the square sum from the sum and product, then interpret its sign over the real numbers.','The reciprocal root sum is the pair-product sum divided by the product. Apply the square identity to the reciprocals.','Expand the cube of the root sum and remove the mixed terms.','Treat the pairwise products as three new numbers; expand their square sum and their product with the root sum.'],
4:['Use S0 = 2; sum the quadratic root equation before moving to the next power.','Use S0 = 3 and sum the cubic root equation in increasing powers.','Multiply by x to a general power and sum; for a negative index first check the constant term.','Find the initial root sums and count each constant once for all four root positions.'],
5:['Write y = 2x, then express x in terms of y before substituting.','A decrease in the roots requires the opposite shift inside the old equation.','Use y = 1 - x, and check the sign of the leading cubic term after expansion.','Rearrange the scale-and-shift rule first; clear all constant denominators together.'],
6:['The constant is non-zero. Reverse all three coefficients, then choose a positive leading coefficient.','Reverse all five coefficients, retaining the zero or missing terms.','Set y = 1/(x+2), rearrange for x and check the old polynomial at -2.','Rewrite the new root as 1 - 1/x before rearranging for x.'],
7:['Find the sum and product of the squared roots from the original two root quantities.','Separate the even powers from x times the odd-power polynomial, then square without dividing.','Group both even terms together and both odd terms together before squaring.','Isolate x cubed and cube the rearrangement so every exponent becomes a multiple of three.']
}
ADVANCED_HINTS={
1:['Write the positive roots as u and 2u, then use their sum and product.','Use the zero-discriminant condition and keep both signs of the square root.','Write the squared difference in terms of the sum and product, then use t > 0.'],
2:['Use the stated relation to deduce one root from the total sum, then substitute that root.','Read each requested quantity from the appropriate coefficient, including the cubic sign change.','Put the opposite real roots at r and -r with u = r squared > 0, then compare the two quadratic factors.'],
3:['Use the quartic root sums; apply the same square identity to reciprocal roots.','Find p from S1, then q from S2; only then calculate the reciprocal sum.','The six ratios are S1 times the reciprocal sum minus three. For the other expression, expand S1 times the pair-product sum.'],
4:['Find the initial sums, divide the quartic root equation by x squared and sum.','Find the unknown coefficients first, then use the cubic recurrence twice.','Sum the root equation times x to a general power. For the last part use beta + gamma = S1 - alpha.'],
5:['Use x = y+1 and collect all five quartic coefficients.','The shift changes the sum by three times k; substitute the shift that makes that sum zero.','Write the new root as y = (3-x)/2, then express the requested square sum using the new equation.'],
6:['Derive the inverse fractional expression and check the original polynomial at the denominator zero.','Translate by -2 before taking reciprocals; use the new coefficients for the square sum.','Rearrange y = x/(x+2), clear the cubic denominator, then read the new root product.'],
7:['Cube a rearrangement in which the exponents all become multiples of three.','Form the equation of squared roots; the old fourth-power sum is its second-power sum.','Keep the factor (y-5) squared; cancelling it would remove two root positions.','Apply the cube-sum identity to the three pair products as well as to the original roots.'],
8:['Find the unknown coefficient using S2 before starting a higher-power recurrence.','Use the sign of S2 for reality. Reverse all five coefficients for the reciprocal-root equation.','Each pairwise sum is the total sum minus the remaining root.','First form the equation of shifted reciprocals, then square the roots of that equation.','First form an equation for the pair products, then increase each of its roots by one.','Find the squared-root equation; the old eighth-power sum is its fourth-power sum.','Shift all roots by -2, then regard the resulting quartic as a quadratic in y squared.']
}
TITLES=[
 ['Sum and product','A difference between roots','Reconstruct a monic quadratic','Two unknown coefficients'],
 ['Three cubic quantities','Four quartic quantities','Reconstruct a monic cubic','Unknown cubic coefficients'],
 ['Squares, reciprocals and reality','Reciprocal square sum','Sum of cubes','Less familiar symmetric sums'],
 ['Quadratic power recurrence','Cubic power recurrence','Negative powers and a recurrence','Quartic power sums'],
 ['Scale both roots','Translate both roots','Reflect three roots','Combine scaling and translation'],
 ['Reciprocals of two roots','Reciprocals of four roots','Shift then invert','A root in numerator and denominator'],
 ['Squared quadratic roots','Squared cubic roots','Squared quartic roots','Cubed roots'],
 ['Pairwise sums and products','Shifted reciprocal equation','Higher-power review','Use a square sum to test reality']
]
TERMS={
1:[('Root','A value that makes the polynomial zero.'),('Multiplicity','How many root positions contain the same value.'),('Monic','A polynomial with leading coefficient 1.'),('Coefficient','The multiplier of a particular power.'),('Vieta relation','A link between coefficients and symmetric root quantities.'),('Discriminant',r'For a quadratic, $b^2-4ac$ determines whether its roots are distinct real, repeated or non-real.')],
2:[('Cubic','A polynomial of degree 3.'),('Quartic','A polynomial of degree 4.'),('Pair-product sum','The sum of every unordered product of two root positions.'),('Triple-product sum','The sum of every unordered product of three root positions.'),('Missing term','A term whose coefficient is zero.'),('Repeated root','A root counted in more than one position.')],
3:[('Symmetric','Unchanged when root positions are interchanged.'),('Power sum',r'$S_n$ is the sum of the nth powers of all root positions.'),('Reciprocal',r'The number $1/r$, defined only when $r\ne0$.'),('Mixed term','A product involving more than one root position.'),('Non-real root','A root that is not a real number.'),('Pair product',r'An expression such as $\alpha\beta$.')],
4:[('Recurrence','An equation linking different indexed power sums.'),('Initial values','The first sums needed before the recurrence can be used.'),('Zero index',r'$S_0$ counts root positions and equals the polynomial degree.'),('Negative index','A power sum involving reciprocals; all roots must be non-zero.'),('Root equation','The original polynomial evaluated at any one of its roots.'),('Sum over roots','Add one equation for every root position.')],
5:[('Transformation','A rule applied to every old root.'),('Inverse substitution','Expressing the old root using the new variable.'),('Translation','Adding the same constant to every root.'),('Scaling','Multiplying every root by a non-zero constant.'),('Reflection','A transformation with a negative scale factor.'),('Equivalent equation','An equation with the same roots; non-zero constant multiples are equivalent.')],
6:[('Reciprocal root',r'$1/r$, where the original root $r$ is non-zero.'),('Excluded value','A value that makes a denominator zero.'),('Fractional linear','A ratio of two linear expressions.'),('Invertible','A transformation that can be uniquely reversed on the relevant roots.'),('Clear denominators','Multiply by a common denominator while retaining the excluded values.'),('Constant term','Its non-zero value rules out zero as a root.')],
7:[('Squared root','The square of an old root, not a chosen square-root branch.'),('Even part','The terms with even powers of the old variable.'),('Odd part','The terms with odd powers of the old variable.'),('Multiplicity','Repeated transformed values retain all their original root occurrences.'),('Cubed root','The cube of an old root.'),('Eliminate','Remove the old variable to obtain an equation in the new one.')],
8:[('Remaining root','The third root used to express a pairwise sum or product.'),('Composite transformation','A transformation performed in two simpler stages.'),('Hence','Use a result already obtained, rather than start again.'),('Method selection','Choose the identity or substitution before expanding.'),('Primitive coefficients','Integer coefficients with no common integer factor other than 1.'),('Restriction','A condition that must survive a rearrangement or division.')]
}
REVISION=[
 r'''| Information | Formula |
|---|---|
| Sum of two roots | $\alpha+\beta=-\dfrac ba$ |
| Product | $\alpha\beta=\dfrac ca$ |
| Monic quadratic | $y^2-sy+p=0$ |
| Squared difference | $(\alpha-\beta)^2=s^2-4p$ |
For roots in ratio $1:t$, write the roots as $u,tu$. Use the stated sign and reality conditions.''',
 r'''| Degree | Monic equation |
|---|---|
| 3 | $y^3-sy^2+py-r=0$ |
| 4 | $y^4-sy^3+py^2-qy+r=0$ |
For a cubic, the root sum, pair-product sum and product are $-\dfrac ba,\dfrac ca,-\dfrac da$. For a quartic, add the triple-product sum $-\dfrac da$ and the product $\dfrac ea$. Count repeated positions and insert missing zero coefficients.''',
 r'''Use $S_2=S_1^2-2\sum\alpha\beta$ and $S_3=S_1^3-3S_1\sum\alpha\beta+3\sum\alpha\beta\gamma$; omit the last term for a quadratic.
For a cubic with non-zero roots:
$$S_{-1}=\frac{\sum\alpha\beta}{\alpha\beta\gamma},\qquad S_{-2}=S_{-1}^2-\frac{2S_1}{\alpha\beta\gamma}.$$
Also, $(\alpha\beta)^2+(\beta\gamma)^2+(\gamma\alpha)^2=(\sum\alpha\beta)^2-2S_1\alpha\beta\gamma$.''',
 r'''Start with $S_0=$ degree, $S_1=\sum\alpha$ and $S_2=S_1^2-2\sum\alpha\beta$.
| Root equation | Recurrence |
|---|---|
| $ax^2+bx+c=0$ | $aS_{n+2}+bS_{n+1}+cS_n=0$ |
| $ax^3+bx^2+cx+d=0$ | $aS_{n+3}+bS_{n+2}+cS_{n+1}+dS_n=0$ |
| $ax^4+bx^3+cx^2+dx+e=0$ | $aS_{n+4}+bS_{n+3}+cS_{n+2}+dS_{n+1}+eS_n=0$ |
Negative indices require every old root to be non-zero.''',
 r'''For $y=mx+k$ with $m\ne0$, use $x=\dfrac{y-k}{m}$.
1. Identify the forward rule.
2. Rearrange for the old root.
3. Substitute into the old equation and clear denominators.
4. Expand and check the degree.
For a degree-$d$ polynomial, the new root sum is $mS_1+dk$. An increase of $k$ in the roots requires $x=y-k$ in the old equation.''',
 r'''| New root | Inverse substitution |
|---|---|
| $1/x$ | $x=1/y$; reverse every coefficient |
| $1/(x-h)$ | $x=h+1/y$ |
| $(Ax+B)/(Cx+D)$ | $x=(B-Dy)/(Cy-A)$ |
Use $AD-BC\ne0$. Check the old denominator zero in $P(x)$, then check the excluded new value in the cleared polynomial. Never divide by a factor that might be zero.''',
 r'''Write $P(x)=E(x^2)+xO(x^2)$, then set $y=x^2$:
$$E(y)^2-yO(y)^2=0.$$
Do not divide by $E$ or $O$. The new degree counts all old root positions, even if different roots have equal squares.
For cubed roots, choose a suitable rearrangement or use symmetric sums. The old $S_6$ is the second-power sum of the cubed roots; the old $S_4$ is the second-power sum of the squared roots.''',
 r'''| Request | First choice |
|---|---|
| Symmetric expression | Coefficients, expansion and common denominators |
| Higher powers | Root-equation recurrence |
| New equation | Inverse substitution |
| Cubic pairwise sums | $y=S_1-x$ |
| Cubic pairwise products | New sums: $\sum\alpha\beta$, $S_1\alpha\beta\gamma$, $(\alpha\beta\gamma)^2$ |
For a composite rule, perform the two transformations separately. Check degree, forbidden values, multiplicities and any stated reality conditions.'''
]
def answerHTML(fields):
 out=[]
 for f in fields:
  if f['type']=='choice':value=re.sub(r'^<p>|</p>$','',f['options'][f['expected']])
  elif f['type']=='set':
   vals=[tex(S.sympify(v.replace('^','**')))for v in f['expected'].split(',')];value=math(r'\{'+','.join(vals)+r'\}')
  else:value=math(tex(S.sympify(f['expected'].replace('^','**')))+('=0'if f['type']=='equation'else''))
  out.append(para(md(f['label']).removeprefix('<p>').removesuffix('</p>')+': '+value))
 return ''.join(out)
def checkpoint(n,key,prompt,fields,solution,hint,title=None):
 return dict(kind='check',id=f'roots-v3-l{n:02d}-{key}',title=title or('Your turn '+key),prompt=prompt,fields=fields,hint=hint,solution=solution)
def splitSteps(raw):
 chunks=re.split(r'(?=^\*\*(?:Step \d+|Part \([ab]\)|\([ab]\)))',raw.strip(),flags=re.M)
 if len(chunks)==1:chunks=re.split(r'\n\s*\n',raw.strip())
 return [md(s)for s in chunks if s.strip()]
LESSONS=[];STUDY={};QUESTIONS=[]
for lesson in PARSED:
 n=lesson['n'];idx=n-1;main=lesson['main'];key=KEYS[idx];lid=IDS[idx]
 goals=re.search(r'\*\*Learning goals\.\*\*\s*(.+)',main)[1]
 stRaw=re.search(r'^#### Stop and Think\n(.*?)(?=^#### |\Z)',main,re.M|re.S)[1]
 opts={m[1]:md(m[2].strip())for m in re.finditer(r'^- \*\*([A-D])\*\*\s*(.*?)(?=^- \*\*[A-D]\*\*|\Z)',stRaw,re.M|re.S)}
 stPrompt=re.split(r'^- \*\*[A-D]\*\*',stRaw,flags=re.M)[0].strip()
 stAnswer=re.match(r'([A-D])\.',lesson['answers']['Stop and Think'])[1]
 st=checkpoint(n,'stop',md(stPrompt),[field('choice','Choose one answer',stAnswer,'choice',options=opts)],md(lesson['answers']['Stop and Think']),md('Use the definition or identity in the nearby key idea.'),'Stop and Think')
 ytRaw=re.search(r'^#### Your Turn\n(.*?)(?=^#### |\Z)',main,re.M|re.S)[1]
 yt={m[1]:m[2].strip()for m in re.finditer(r'^\*\*([AB])\.\*\*\s*(.*?)(?=^\*\*[AB]\.\*\*|^\*Check|\Z)',ytRaw,re.M|re.S)}
 assert set(yt)=={'A','B'},n
 ytHints={1:['Use minus the linear coefficient divided by the leading coefficient for the sum; use the constant divided by the leading coefficient for the product.','Write the positive roots as u and u+1. Use their product to find u, then read p from their sum.'],2:['Include a zero coefficient for the missing x term and keep the cubic product sign.','Build y to the fourth power minus the root sum times y cubed, plus the pair-product sum times y squared, minus the triple-product sum times y, plus the product.'],3:['Find the first two symmetric quantities and the product before expanding the square and cube sums.','Treat the three pair products as a new triple; expand the pair-product sum squared and its product with the root sum.'],4:['Start with S0 = 3. Sum the cubic root equation, then multiply it by x and sum again.','Divide the quartic root equation by x squared and sum, after checking that the constant term is non-zero.'],5:['An increase of 4 in each root means x = y - 4 in the old equation.','Set y = -2x, so the inverse substitution is x = -y/2. Clear all cubic denominators together.'],6:['Reverse all three coefficients, then multiply by -1 if necessary. Check that zero is not an old root.','Set y = (x+2)/(x-1), so x = (y+2)/(y-1). Check the old polynomial at x = 1 before clearing denominators.'],7:['Find the sum, pair-product sum and product of the squared roots from the original cubic.','Isolate x cubed, cube both sides, and replace x cubed by y.'],8:['Each pairwise sum equals the total root sum minus the remaining root.','Put u = x - 1 first, so x = u + 1. Then square the roots of the equation in u, keeping every root occurrence.']}
 ytChecks={c:checkpoint(n,'your-turn-'+c.lower(),md(yt[c]),CELLS[n,c],md(lesson['answers']['Your Turn '+c]),md(ytHints[n]['AB'.index(c)]),'Your turn '+c)for c in ['A','B']}
 # Extract content pieces; the source order inside Learn and Apply is retained.
 segments=list(re.finditer(r'^(#{3,4}) ([^\n]+)\n(.*?)(?=^#{3,4} |\Z)',main,re.M|re.S))
 blocks=[[],[]];examples=[];side=0
 for sg in segments:
  head=sg[2].strip();raw=sg[3].strip()
  if sg[1]=='###':
   if head.startswith('Apply'):side=1
   continue
  if head in ['Stop and Think','Your Turn','Exam tip','Before moving on']:continue
  if head.startswith('Worked Example'):
   title=head.split(':',1)[1].strip().replace('$x$','x')
   if n==8 and 'Example 2:'in head:
    q,sol=raw.split('**Part (a).',1);sol='**Part (a).'+sol
   else:
    q,_,sol=raw.partition('\n\n')
    for marker in (['The coefficients give']if n==3 and 'Example 1:'in head else['Here $']if n==3 and 'Example 2:'in head else['Substitute these values']if n==2 and 'Example 2:'in head else[]):
     if marker in q:q,tail=q.split(marker,1);sol=marker+tail+'\n\n'+sol
   examples.append(dict(title=title,question=md(q),solution=splitSteps(sol),verification=f'RPE-V3-L{n:02d}-E{len(examples)+1}'))
   blocks[side].append({'kind':'example','index':len(examples)-1})
  elif head.startswith('Key idea'):
   blocks[side].append({'kind':'key','html':md(raw)})
  elif head=='Common mistake':blocks[side].append({'kind':'mistake','html':md(raw)})
  else:blocks[side].append({'kind':'text','title':re.sub(r'^\d+\.\s*','',head).replace('The notation $S_n$','Power-sum notation').replace('Why is $y=x^2$ different?','Why does squaring roots need a different method?'),'html':md(raw)})
 if len(examples)==2:
  examples.append(EXAMPLES[n]);blocks[1].append({'kind':'example','index':2})
 assert len(examples)==3,(n,len(examples))
 blocks[0].append(ytChecks['A']);blocks[1].append(st);blocks[1].append(ytChecks['B'])
 tips=[m[1].strip()for m in re.finditer(r'^#### Exam tip\n(.*?)(?=^#### |^### |\Z)',main,re.M|re.S)]
 tip=md(tips[0]if tips else'Use every condition, check the final degree and keep repeated root positions.')
 blocks[1].append({'kind':'tip','html':tip})
 extraChecks=[]
 for j in range(1,len(lesson['practice'])+1):
  if (n,j)not in EXTRA:continue
  prompt=md(lesson['practice'][j-1])
  if re.search(r'\b(?:show|explain|prove)\b',lesson['practice'][j-1],re.I):
   prompt+=para('Write the explanation or derivation on paper. These fields check key results; they do not certify a proof.')
  extraChecks.append(checkpoint(n,'practice-'+str(j),prompt,EXTRA[n,j],md(lesson['answers'][str(j)]),md(ADVANCED_HINTS[n][j-5]if n!=8 else ADVANCED_HINTS[n][j-1]),('Extension checkpoint'if n==7 and j==8 else'Exam-style checkpoint')+' '+str(j)))
 intro=md('Choose the method before calculating. Complete the short Practice, then try the exam-style checkpoints below. Show your working before using a hint.')
 body=md(REVISION[idx])
 # No SVG formula images: all method tables and worked steps remain semantic HTML/KaTeX.
 study=dict(updatedOn='2026-12-05',description=DESCRIPTIONS[idx],sections=[
  dict(id='learn-v3',title='How does the method work?',label='Learn the method',minutes=12,level='core',intro=md('Start with the root quantities and the conditions that make the method valid.'),blocks=blocks[0]),
  dict(id='apply-v3',title='How can I use the method in a less familiar question?',label='Apply and check',minutes=15,level='core',intro=md('Follow the algebra, then try the checks before looking at a solution.'),blocks=blocks[1]),
  dict(id='independent-v3',title='Can I choose and justify the method independently?',label='Independent practice',minutes=13,level='core',intro=intro,blocks=[{'kind':'key','html':md('Check the result and the reasoning separately. A correct final value does not, on its own, establish a proof.')},{'kind':'text','html':para('Use <a href="#practice">Practice</a> for short checked questions and fresh variants. Use <a href="#review">Review</a> later to revisit a skill with different data.')}])
 ],examples=[{k:v for k,v in e.items()if k!='verification'}for e in examples],extraPractice=extraChecks,glossary=[dict(term=t,definition=md(d))for t,d in TERMS[n]],
 revision=dict(body=body,checks=md('Try a short question without the notes. State the domain, choose the identity or inverse substitution, and check the final degree and signs.'),examTip=tip),
 related=[dict(title='Roots: all eight lessons and the original chapter bank',href='/courses/maths4u-9231-fp1/chapters/roots-of-polynomial-equations')]+([dict(title=PARSED[n]['title'],href='/courses/maths4u-9231-fp1/topics/'+IDS[n])]if n<8 else[]))
 STUDY[lid]=study
 lessonExamples=[dict(title=e['title'],question=e['question'],solution=''.join(e['solution']),verification=e['verification'])for e in examples]
 before=md('You need expansion, factorisation and exact fraction arithmetic.') if n==1 else para('Build on <a href="/courses/maths4u-9231-fp1/topics/'+IDS[idx-1]+'">'+html.escape(PARSED[idx-1]['title'])+'</a>.')
 mistakes=['Forgetting to divide every coefficient by the leading coefficient.','Ignoring a stated sign, denominator restriction or repeated root.','Reading a power sum as the square or cube of the root sum.']if n<=4 else['Substituting the forward rule in place of its inverse.','Dividing by an expression that could be zero at a root.','Dropping repeated transformed values or failing to check the final degree.']
 if n==1:mistakes[1]='Discarding a sign without using the given positive-root condition.'
 LESSONS.append(dict(key=key,id=lid,title=lesson['title'],summary=DESCRIPTIONS[idx],objective=goals,before=before,
 ideas=''.join(b.get('html','')for bs in blocks for b in bs if b['kind']in['text','key']),
 method=md('1. State the relevant root quantities and restrictions.\n2. Choose an identity or inverse substitution.\n3. Keep the intermediate algebra visible.\n4. Check every requested result and condition.'),
 mistakes=mistakes,examples=lessonExamples))
 for j in range(1,5):
  original=CORE[n,j]
  if n==8:fs=original['fields'];pr=original['prompt'];sol=original['solution'];hint=original['hint']
  else:
   fs=original;pr=md(lesson['practice'][j-1]);sol=md(lesson['answers'][str(j)]);hint=md(HINTS[n][j-1])
   if re.search(r'\b(?:show|explain|prove)\b',lesson['practice'][j-1],re.I):pr+=para('Show the method on paper. The check confirms the listed results, not the written proof.')
  for v in [1,2]:
   data=dict(fields=fs,prompt=pr,solution=sol,hint=hint)if v==1 else VARIANTS[n,j]
   uid=f'M4U-9231-RPE-V3-L{n:02d}-'+('P'if v==1 else'V')+f'{j:02d}';fam=f'M4U-9231-RPE-V3-L{n:02d}-F{j:02d}'
   count=len(data['fields']);answer=answerHTML(data['fields'])
   QUESTIONS.append(dict(id=uid,family_uid=fam,lesson=key,title=TITLES[idx][j-1],collection='short'if v==1 else'variant',
    prompt_html=data['prompt'],answer_html=answer,solution_html=data['solution'],hint_html=data['hint'],
    marks=count,difficulty=2 if j<=2 else 3,fields=data['fields'],
    parts=[dict(label='',marking_criteria=[dict(code='B1',marks=1,description_html=para('Complete checked result: '+html.escape(f['label'])))for f in data['fields']])],
    verification=uid))
assert len(LESSONS)==8 and len(QUESTIONS)==64
assert len({q['id']for q in QUESTIONS})==64
retired=[q['id']for q in BASE['questions']if q['collection']!='exam']
assert len(retired)==32 and sum(q['collection']=='exam'for q in BASE['questions'])==62
edition=dict(version='1.1.0',sourceMarkdownSha256=hashlib.sha256(SRC.read_bytes()).hexdigest(),lessons=LESSONS,questions=QUESTIONS,retiredQuestions=retired)
for f,value in [('roots-learning-v3.json',edition),('roots-study-v3.json',STUDY)]:
 raw=json.dumps(value,ensure_ascii=False,indent=2)+'\n'
 assert not re.search(r'[\x00-\x08\x0b\x0c\x0e-\x1f]',str(value)),f
 (OUT/f).write_text(raw,encoding='utf-8')
report=dict(sourceSha256=edition['sourceMarkdownSha256'],lessons=8,suppliedWorkedExamples=18,supplementalWorkedExamples=6,workedExamples=24,
 suppliedCorePractice=28,suppliedAdvancedPractice=29,inlineChecks=24,advancedCheckpoints=sum(len(v['extraPractice'])for v in STUDY.values()),
 shortPracticeQuestions=32,freshVariants=32,preservedAuthoredExams=62,retiredLearningChecks=retired,symbolicChecks=len(CHECKS),checks=CHECKS)
(OUT/'roots-learning-v3-verification.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print(json.dumps({k:v for k,v in report.items()if k not in ['checks','retiredLearningChecks']},ensure_ascii=False))
