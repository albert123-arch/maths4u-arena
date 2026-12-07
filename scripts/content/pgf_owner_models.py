"""Independent PGF derivations from question statements, not supplied answer keys."""
from pathlib import Path
from functools import lru_cache
from itertools import product
import json,re
import sympy as S
from fp1_vectors_geometry import expr,t
R=S.Rational
ROOT=Path(__file__).resolve().parents[2]

def maths(raw):return re.findall(r'(?<!\\)\$(?!\$)(.*?)(?<!\\)\$',raw,re.S)
@lru_cache(None)
def read(raw):
 raw=re.sub(r'(?<![\\A-Za-z])([A-Za-z])\(',r'\1\\cdot (',raw)
 value=expr(raw.replace(r'\geq',r'\ge'));return S.simplify(value.xreplace({v:S.E for v in value.free_symbols if str(v)=='e'}))
def canonical(raw):
 tokens=re.findall(r'exp|E|t|\d+(?:\.\d*)?|\.\d+|[()+*/^\-]',raw.replace(' ',''))
 assert ''.join(tokens)==raw.replace(' ',''),raw
 return S.sympify(raw,locals={'t':t,'E':S.E,'exp':S.exp},rational=True)
def normal(g):return S.simplify(S.limit(g,t,1))
def coefficient(g,r):return S.simplify(S.expand(g).coeff(t,r))if g.is_polynomial(t)else S.simplify(S.series(g,t,0,r+1).removeO().expand().coeff(t,r))
def moments(g):
 first=S.simplify(S.limit(S.diff(g,t),t,1));second=S.simplify(S.limit(S.diff(g,t,2),t,1));return first,S.simplify(second+first-first**2),second

def given(raw):
 return [read(b.split('=',1)[1])for b in maths(raw)if re.match(r'G(?:_[A-Za-z]+|_\{[^}]+\})?(?:\(t\))?=',b)]
def law(raw,name):
 return [tuple(read(x)for x in m.split(','))for m in re.findall(r'\\mathrm\{'+name+r'\}\(([^)]*)\)',raw)]
def event(raw):
 m=re.search(r'P\([^=<>]*(?:=|\\geq|\\ge|\\leq|\\le)(\d+)\)',raw);assert m,raw;return int(m[1])
def polynomial_pmf(g):
 p=S.Poly(S.expand(g),t);return {degree[0]:value for degree,value in p.terms()if value}
def finite_moments(g):
 p=polynomial_pmf(g);mu=sum(r*v for r,v in p.items());return S.simplify(mu),S.simplify(sum(r*r*v for r,v in p.items())-mu*mu)

def derive(q):
 raw=q['prompt_md'];skill=q['skill'];blocks=maths(raw);g=None;extra={};kind='scalar'
 if skill=='construct_from_table':
  atoms=re.findall(r'P\(X=(\d+)\)=([^,$]+)',blocks[0]);assert len(atoms)==3,(q['id'],blocks)
  g=sum(read(v)*t**int(r)for r,v in atoms);answer=g;kind='pgf'
 elif skill in ['normalise','missing_coefficient']:
  g=given(raw)[0];symbol=next(v for v in g.free_symbols if v!=t);answer=S.solve(normal(g)-1,symbol)[0];g=g.subs(symbol,answer);extra.update(parameter=str(symbol))
 elif skill in ['missing_power','cumulative_probability']:
  g=given(raw)[0];p=polynomial_pmf(g);r=event(raw);answer=p.get(r,0)if skill=='missing_power'else sum(v for j,v in p.items()if j>=r);extra.update(event=r)
 elif skill=='uniform_closed_form':
  m=re.search(r'from \$(\d+),(\d+),\\ldots,(\d+)\$',raw);assert m,raw
  start,second,end=map(int,m.groups());assert second==start+1;g=sum(t**j for j in range(start,end+1))/(end-start+1);answer=g;kind='pgf'
 elif skill=='binomial':
  n,p=law(raw,'Bin')[0];g=(1-p+p*t)**n;answer=g;kind='pgf'
 elif skill in ['geometric_trials','geometric_failures']:
  p=read(re.search(r'probability \$(.*?)\$',raw)[1]);g=p*(t if skill=='geometric_trials'else 1)/(1-(1-p)*t);answer=g;kind='pgf'
 elif skill=='poisson':
  lam,=law(raw,'Po')[0];g=S.exp(lam*(t-1));answer=g;kind='pgf'
 elif skill in ['binomial_coefficient','geometric_coefficient','negative_binomial_expansion','exponential_coefficient','rational_product','gapped_support']:
  g=given(raw)[0];r=event(raw);answer=coefficient(g,r);extra.update(event=r)
 elif '_moments_' in skill:
  g=given(raw)[0];mu,var,sec=moments(g);answer=var if skill.endswith('_variance')else mu;extra.update(mean=mu,variance=var,second=sec)
  if g.is_polynomial(t):assert finite_moments(g)==(mu,var)
 elif skill=='inverse_moments':
  mu=read(next(b.split('=',1)[1]for b in blocks if b.startswith('E(X)=')));var=read(next(b.split('=',1)[1]for b in blocks if b.startswith(r'\operatorname{Var}(X)=')))
  c=(var+mu*mu-mu)/2;b=mu-2*c;a=1-b-c;g=a+b*t+c*t*t;answer=c;assert min(a,b,c)>=0;assert moments(g)[:2]==(mu,var);extra.update(a=a,b=b,c=c,mean=mu,variance=var)
 elif skill=='finite_convolution':
  gx,gy=map(read,blocks[1:3]);r=event(raw);g=gx*gy;answer=coefficient(g,r)
  total=sum(v*w for i,v in polynomial_pmf(gx).items()for j,w in polynomial_pmf(gy).items()if i+j==r);assert answer==total;extra.update(event=r,gx=gx,gy=gy)
 elif skill=='poisson_sum':
  (a,),(b,)=law(raw,'Po');g=S.exp((a+b)*(t-1));answer=g;kind='pgf';assert moments(g)[:2]==(a+b,a+b)
 elif skill=='different_finite_laws':
  n,p=law(raw,'Bin')[0];gx=(1-p+p*t)**n;gy=read(blocks[-2]);g=gx*gy;answer=coefficient(g,1);assert answer==S.simplify(((1-p)**n+n*p*(1-p)**(n-1))/2);extra.update(event=1,gx=gx,gy=gy)
 elif skill=='two_geometric':
  (p,),(v,)=law(raw,'Geo');r=event(raw);gx=p*t/(1-(1-p)*t);gy=v*t/(1-(1-v)*t);g=gx*gy
  answer=S.simplify(sum(p*(1-p)**(i-1)*v*(1-v)**(r-i-1)for i in range(1,r)));assert S.simplify(answer-coefficient(g,r))==0;extra.update(event=r,gx=gx,gy=gy)
 elif skill=='recover_summand':
  gs,gx=given(raw);g=S.cancel(gs/gx);answer=g;kind='pgf';assert S.simplify(g*gx-gs)==0
 elif skill in ['shift','scale','negative_transform','weighted_difference']:
  if skill=='weighted_difference':gx,gy=map(read,blocks[1:3])
  else:gx=given(raw)[0];gy=None
  target=re.findall(r'G_\{([^{}]+)\}',raw)[-1];linear=read(target);X,Y=S.symbols('X Y');linear=linear.xreplace({v: X if str(v)=='X'else Y if str(v)=='Y'else v for v in linear.free_symbols});a=linear.coeff(X);b=linear.coeff(Y);c=linear.subs({X:0,Y:0});g=S.cancel(t**c*gx.subs(t,t**a)*(gy.subs(t,t**b)if gy is not None else 1));answer=g;kind='pgf';extra.update(a=a,b=b,c=c,gx=gx,gy=gy)
 elif skill=='copies_not_scale':
  gx=given(raw)[0];d=int(re.search(r'sum of (\d+) independent',raw)[1]);g=gx**d;answer=g;kind='pgf';extra.update(copies=d)
 elif skill=='one_success':
  d=int(re.search(r'^(\d+) independent',raw)[1]);p=read(blocks[0]);g=(1-p+p*t)**d;answer=d*p*(1-p)**(d-1);extra.update(event=1,copies=d)
 elif skill=='minimum_sum':
  d=int(re.search(r'^(\d+) independent',raw)[1]);gx=read(blocks[0]);pmf=polynomial_pmf(gx);least=min(pmf);g=gx**d;answer=pmf[least]**d;extra.update(event=d*least,copies=d);assert S.simplify(coefficient(g,d*least)-answer)==0
 elif skill=='repeated_geometric':
  d=int(re.search(r'Add (\d+) independent',raw)[1]);p,=law(raw,'Geo')[0];r=event(raw);g=(p*t/(1-(1-p)*t))**d;answer=S.binomial(r-1,d-1)*p**d*(1-p)**(r-d);extra.update(event=r,copies=d)
  # Count all compositions of r into d positive counts, independently of the series.
  tuples=[vals for vals in product(range(1,r-d+2),repeat=d)if sum(vals)==r];assert len(tuples)==S.binomial(r-1,d-1);assert S.simplify(sum(p**d*(1-p)**(sum(vals)-d)for vals in tuples)-answer)==0
 elif skill=='root_pgf':
  d=int(re.search(r'sum of (\d+) independent',raw)[1]);gs=read(blocks[0]);coefficient0,factors=S.factor_list(gs,t);assert all(power%d==0 for _,power in factors)
  g=S.real_root(coefficient0,d)*S.prod(factor**(power//d)for factor,power in factors);assert S.simplify(g**d-gs)==0;answer=g;kind='pgf';extra.update(copies=d)
 elif skill=='variance_copies':
  d=int(re.findall(r'X_(\d+)',raw)[-1]);p=read(blocks[-1]);g=(1-p+p*t)**d;answer=d*p*(1-p);assert moments(g)[1]==answer
 elif skill=='alternating_trials':
  p,v=map(read,blocks[:2]);g=(p*t+(1-p)*v*t*t)/(1-(1-p)*(1-v)*t*t);answer=g;kind='pgf'
  for j in range(3):assert S.simplify(coefficient(g,2*j+1)-p*((1-p)*(1-v))**j)==0;assert S.simplify(coefficient(g,2*j+2)-(1-p)*v*((1-p)*(1-v))**j)==0
 elif skill=='capped_attempts':
  p=read(blocks[0]);d=int(re.search(r'after (\d+) attempts',raw)[1]);g=sum(p*(1-p)**(j-1)*t**j for j in range(1,d))+(1-p)**(d-1)*t**d;answer=g;kind='pgf';assert coefficient(g,d)==(1-p)**(d-1)
 elif skill=='mixture_mean':
  p=read(blocks[0]);b=int(re.search(r'means 1 and (\d+)',raw)[1]);g=p*S.exp(t-1)+(1-p)*S.exp(b*(t-1));answer=p+(1-p)*b;assert S.simplify(moments(g)[0]-answer)==0
 elif skill=='zero_truncated_poisson':
  lam,=law(raw,'Po')[0];g=(S.exp(lam*t)-1)/(S.exp(lam)-1);answer=S.exp(-lam)*lam**2/(2*(1-S.exp(-lam)));assert S.simplify(coefficient(g,2)-answer)==0;extra.update(event=2)
 elif skill=='nonstandard_score':
  p=read(blocks[0]);g=(p*t+(1-p)*t**3)**2;answer=2*p*(1-p);assert coefficient(g,4)==answer;extra.update(event=4)
 else:raise AssertionError(('Unhandled skill',q['id'],skill))
 assert g is not None and normal(g)==1,(q['id'],g,normal(g))
 if g.is_polynomial(t):assert all(v>=0 for v in polynomial_pmf(g).values()),q['id']
 return dict(answer=S.simplify(answer),g=S.factor(g),kind=kind,**extra)

def verify_auto(questions):
 result=[];models={}
 for q in questions:
  if q['mode']=='WRITTEN':continue
  m=derive(q);expected=canonical(q['answer']['canonical']);assert S.simplify(m['answer']-expected)==0,(q['id'],m['answer'],expected)
  if q['mode']=='MC':
   values=[read(x.strip('$'))for x in q['options_md']];assert [S.simplify(x-expected)==0 for x in values].count(True)==1,(q['id'],values,expected);assert S.simplify(values[q['correct_index']]-expected)==0
   assert all(S.simplify(a-b)!=0 for i,a in enumerate(values)for b in values[i+1:]),q['id']
  models[q['id']]=m;result.append(dict(id=q['id'],skill=q['skill'],normalised=True,independentlyDerived=True,answer=str(m['answer']),model=str(m['g'])))
 return models,result

if __name__=='__main__':
 questions=json.loads((ROOT/'content/original/9231-statistics/pgf-practice-source-v1.json').read_text(encoding='utf8'))['questions'];models,report=verify_auto(questions);print(json.dumps({'independentlyVerifiedAuto':len(report),'skills':len(set(q['skill']for q in questions if q['mode']!='WRITTEN'))}))
