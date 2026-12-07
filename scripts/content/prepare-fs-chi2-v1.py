"""Owner 9231 Chi-squared teaching edition: complete manuscript and new-data review."""
from fs_owner_learning import *
import fs_owner_learning as F
import mpmath as mp
from functools import lru_cache
mp.mp.dps=32
F.DISPLAY_SUBSTITUTIONS.update({
 r'\sum (O_i-E_i)^2/E_i':r'\sum\frac{(O_i-E_i)^2}{E_i}',
 r'\sum O_i^2/E_i':r'\sum\frac{O_i^2}{E_i}',
 r'e^{-x/3}':r'e^{-\frac{x}{3}}',r'e^{-x/4}':r'e^{-\frac{x}{4}}'})
SOURCE,raw,text,PARSED=source('chi2',3)
text=text.replace('probabilities 1/8, 3/8, 4/8','probabilities $\\frac18$, $\\frac38$, $\\frac48$')
PARSED=parse_review_source(text,3)
BASE=json.loads((OUT/'chi2-v1.0.1.json').read_text(encoding='utf8'))
MANIFEST,IMAGES=images('chi2',raw)
CELLS={};HINTS={};STOPS={};CHECKS=[];VARIANTS={};MODELS={};FRESH_LEDGER=[];ERRATA=[dict(source='3.1-P5',kind='condition',reason='Make the positive expected-frequency assumption explicit before dividing in the identity.'),dict(source='3.2-Y1',kind='valid_alternative',reason='Retain both maximum-size adjacent groupings: (6,35,28,11) and (6,35,31,8).'),dict(source='3.7-P5',kind='valid_alternative',reason='Both Video cells have the same largest contribution; accept their opposite signed deviations.')]
Q=S.Rational
def rational(x):return Q(str(x))
def num(x):return float(S.N(x,17))
def sf(x):return S.Float(str(x),30)
def fmt(x,d=6):return format(num(x),'.'+str(d)+'g')
def V(tag,a,b,tol=None):
 if tol is None:assert S.simplify(S.sympify(a)-S.sympify(b))==0,(tag,a,b)
 else:assert abs(num(a)-num(b))<=tol,(tag,a,b,tol)
 CHECKS.append(tag)
def N(k,label,x,minimum=None):
 value=S.sympify(x);return Approx(k,label,value if value.is_Integer else sf(S.N(value,30)),minimum=minimum)
E=Exact
def phi(z):return (1+mp.erf(mp.mpf(str(S.N(z,30)))/mp.sqrt(2)))/2
def chisurvival(x,df):return mp.gammainc(mp.mpf(df)/2,mp.mpf(str(S.N(x,30)))/2,mp.inf,regularized=True)
@lru_cache(None)
def chicrit(alpha,df):
 a=mp.mpf(str(alpha));lo=mp.mpf(0);hi=mp.mpf(max(2,df))
 while chisurvival(hi,df)>a:hi*=2
 for _ in range(100):
  mid=(lo+hi)/2
  if chisurvival(mid,df)>a:lo=mid
  else:hi=mid
 return (lo+hi)/2
def tables(s):
 return [[[c.strip()for c in row.strip().strip('|').split('|')]for row in block.splitlines()if not re.fullmatch(r'[\s|:\-]+',row)]for block in re.findall(r'(?m)(?:^\|[^\n]*\n?)+',s)]
def observed(s):
 t=tables(s)[0]
 if t[0][0]=='Group':
  rows=[r for r in t[1:]if r[0]!='Total'];return [[int(c)for c in r[1:-1]]for r in rows],t[0][1:-1],[r[0]for r in rows]
 if t[0][1]=='Observed frequency':return [int(r[1])for r in t[1:]],[r[0]for r in t[1:]],None
 return [int(v)for v in t[1][1:]],t[0][1:],None
def question(n,key):
 if isinstance(key,str)and key.startswith('w'):
  m=next(m for m in re.finditer(r'^### Worked Example 3\.'+str(n)+r'\.(\d+):[^\n]*\n(.*?)(?=^###|\Z)',PARSED[n-1]['main'],re.M|re.S)if int(m[1])==int(key[1:]));a,b=m[2].split('**Solution.**',1);return dict(prompt=a.strip(),solution=b.strip())
 return (PARSED[n-1]['yt']if isinstance(key,str)else PARSED[n-1]['practice'])[int(key[2:])if isinstance(key,str)else key]
def tag(n,key):return '3.'+str(n)+'-'+('W'+key[1:]if isinstance(key,str)and key.startswith('w')else'Y'+key[2:]if isinstance(key,str)else'P'+str(key))
def rotate(fields,salt):
 for f in fields:
  if f['type']!='choice':continue
  correct=f['options'][f['expected']];opts=list(f['options'].values());shift=hashlib.sha256((salt+f['key']).encode()).digest()[0]%len(opts);opts=opts[shift:]+opts[:shift];f['options']={str(i):o for i,o in enumerate(opts)};f['expected']=str(opts.index(correct))
 return fields
def add(n,key,fields,hint):
 assert len(fields)<=12,(n,key,len(fields))
 CELLS[n,key]=rotate(fields,tag(n,key));HINTS[n,key]=hint
def stop(n,fields):STOPS[n]=rotate(fields,'3.'+str(n)+'-stop')
def hint(n,key):return STOP_HINTS[n-1]if key=='stop'else HINTS[n,'yt'+key.removeprefix('your-turn-')if key.startswith('your-turn-')else int(key.removeprefix('practice-'))]
def poolgroups(expect):
 groups=[[i]for i in range(len(expect))]
 while True:
  bad=next((i for i,g in enumerate(groups)if num(sum(expect[j]for j in g))<5-1e-10),None)
  if bad is None:break
  assert len(groups)>1,'No valid positive-df grouping'
  j=bad-1 if bad==len(groups)-1 else bad
  groups[j:j+2]=[groups[j]+groups[j+1]]
 return groups
def gof(O,probabilities,q=0,params=(),family='specified',labels=None,alpha=.05,groups=None):
 O=list(O);total=sum(O);probs=[S.sympify(v)for v in probabilities];assert abs(num(sum(probs))-1)<1e-12
 expect=[total*v for v in probs];groups=groups or poolgroups(expect)
 obs=[sum(O[j]for j in g)for g in groups];ex=[sum(expect[j]for j in g)for g in groups]
 assert all(num(e)>=5-1e-10 for e in ex)
 contributions=[(o-e)**2/e for o,e in zip(obs,ex)];df=len(groups)-1-q;assert df>0
 return dict(kind='gof',original=O,originalE=expect,O=obs,E=ex,contributions=contributions,statistic=sum(contributions),df=df,q=q,groups=groups,params=list(params),family=family,labels=labels or[str(i+1)for i in range(len(O))],alpha=alpha)
def probabilities(kind,parameter,size=None):
 if kind=='binomial':
  p=rational(parameter);return [S.binomial(size,i)*p**i*(1-p)**(size-i)for i in range(size+1)]
 if kind=='geometric':
  p=rational(parameter);return [p*(1-p)**i for i in range(size-1)]+[(1-p)**(size-1)]
 if kind=='poisson':
  rate=mp.mpf(str(S.N(parameter,30)));ps=[mp.exp(-rate)*rate**i/mp.factorial(i)for i in range(size-1)];return [sf(v)for v in ps]+[sf(1-sum(ps))]
 raise AssertionError(kind)
def category(O,p,labels=None,alpha=.05):return gof(O,[rational(a)for a in p],labels=labels,alpha=alpha)
def discrete(O,kind,parameter=None,size=None,fitted=False,alpha=.05,labels=None):
 params=[]
 if fitted:
  count=sum(O);first=1 if kind=='geometric'else 0;mean=Q(sum((i+first)*o for i,o in enumerate(O)),count)
  parameter=mean/size if kind=='binomial'else 1/mean if kind=='geometric'else mean
  params=[('estimate','Fitted success probability'if kind!='poisson'else'Fitted Poisson mean',parameter)]
 support=size if kind=='binomial'else len(O)
 m=gof(O,probabilities(kind,parameter,support),int(fitted),params,kind,labels,alpha);m['modelParameter']=parameter;m['modelSize']=support;return m
def continuous(O,bounds,kind,power=1,scale=None,alpha=.05,labels=None):
 bounds=[S.sympify(b)for b in bounds]
 if kind=='uniform':prob=[(b-a)/(bounds[-1]-bounds[0])for a,b in zip(bounds,bounds[1:])]
 elif kind=='power':prob=[(b**power-a**power)/bounds[-1]**power for a,b in zip(bounds,bounds[1:])]
 else:
  rate=1/rational(scale);cdf=lambda x:S.Integer(1)if x==S.oo else sf(1-mp.exp(-mp.mpf(str(rate*x))))
  prob=[cdf(b)-cdf(a)for a,b in zip(bounds,bounds[1:])]
 return gof(O,prob,family=kind,labels=labels,alpha=alpha)
def normal(O,bounds,mean=None,variance=None,total=None,squares=None,alpha=.05,labels=None):
 count=sum(O);params=[]
 if mean is None:mean=Q(total,count);params.append(('mean','Fitted normal mean',mean))
 if variance is None:variance=(rational(squares)-Q(total*total,count))/(count-1);params.append(('variance','Fitted unbiased variance',variance))
 mean=S.sympify(mean);variance=S.sympify(variance);assert variance>0
 cdf=[mp.mpf(0)]+[phi((rational(x)-mean)/S.sqrt(variance))for x in bounds]+[mp.mpf(1)]
 m=gof(O,[sf(b-a)for a,b in zip(cdf,cdf[1:])],len(params),params,'normal',labels,alpha)
 table_cdf=[mp.mpf(0)]+[mp.nint(phi(rational(format(num((rational(x)-mean)/S.sqrt(variance)),'.2f')))*10000)/10000 for x in bounds]+[mp.mpf(1)]
 raw_table=[sum(O)*(b-a)for a,b in zip(table_cdf,table_cdf[1:])]
 m['rawMean']=mean;m['rawVariance']=variance;m['rawTotal']=total;m['rawSquares']=squares
 m['tableE']=[sf(sum(raw_table[j]for j in group))for group in m['groups']]
 m['tableStatistic']=sum((o-e)**2/e for o,e in zip(m['O'],m['tableE']))
 assert (num(m['statistic'])>float(chicrit(alpha,m['df'])))==(num(m['tableStatistic'])>float(chicrit(alpha,m['df'])))
 return m
def contingency(O,rows=None,cols=None,alpha=.05,labels=None,rowlabels=None):
 O=[list(r)for r in O];nr=len(O);nc=len(O[0]);rows=rows or[[i]for i in range(nr)];cols=cols or[[j]for j in range(nc)]
 merged=[[sum(O[i][j]for i in r for j in c)for c in cols]for r in rows]
 def expected(A):
  total=sum(map(sum,A));rt=list(map(sum,A));ct=[sum(r[j]for r in A)for j in range(len(A[0]))];return [[Q(a*b,total)for b in ct]for a in rt]
 ex=expected(merged);contrib=[[(o-e)**2/e for o,e in zip(r,s)]for r,s in zip(merged,ex)]
 assert all(e>=5 for r in ex for e in r)
 df=(len(rows)-1)*(len(cols)-1);assert df>0
 return dict(kind='contingency',original=O,originalE=expected(O),O=merged,E=ex,contributions=contrib,statistic=sum(map(sum,contrib)),df=df,q=0,groups=(rows,cols),params=[],family='independence',alpha=alpha,labels=labels or[str(i+1)for i in range(nc)],rowlabels=rowlabels or[str(i+1)for i in range(nr)])
def decision(value,key='decision',label='Conclusion at the stated significance level'):
 return MC(key,label,'Reject the null hypothesis.'if value else'Do not reject the null hypothesis.','Do not reject the null hypothesis.'if value else'Reject the null hypothesis.','The null hypothesis is proved true.')
def modelhyp(m):
 if m['kind']=='contingency':return MC('hypotheses','Population hypotheses',r'$H_0$: the row and column variables are independent; $H_1$: they are associated.',r'$H_0$: the sampled observations are independent; $H_1$: they are dependent.',r'$H_0$: all cell counts are equal; $H_1$: they are unequal.')
 family=m['family']
 return MC('hypotheses','Population hypotheses',r'$H_0$: the population follows the stated '+family+r' model; $H_1$: it does not.',r'$H_0$: every observed count must equal its expected count; $H_1$: at least one differs.',r'$H_0$: the individual observations follow a chi-squared distribution; $H_1$: they do not.')
def plain(s):
 return s.replace('$','').replace(r'\geq','at least ').replace(r'\leq','at most ').replace(r'\infty','infinity').replace(r'\,',' ').replace(r'\times',' x ')
def groupname(m,g):return ' or '.join(m['labels'][j].replace('oo','infinity')for j in g)
def fields_for(m,extra=()):
 crit=chicrit(m['alpha'],m['df']);reject=num(m['statistic'])>float(crit)
 fs=[modelhyp(m)]+[N(k,l,x)for k,l,x in m['params']]
 budget=12-len(fs)-4-len(extra)
 if m['kind']=='gof':
  # The remaining expectation is fixed by the total if not every group is asked.
  order=list(range(len(m['E'])));indices=order if len(order)<=budget else order[:budget-1]+[order[-1]]
  fs+=[N('e'+str(i+1),'Expected frequency: '+groupname(m,m['groups'][i]),m['E'][i],0)for i in indices]
 else:
  rows,cols=m['groups'];positions=[(i,j)for i in range(len(rows)-1)for j in range(len(cols)-1)]
  assert len(positions)<=budget
  fs+=[N('e'+str(i+1)+str(j+1),'Expected count: row '+str(i+1)+', column '+str(j+1)+' (final table)',m['E'][i][j],0)for i,j in positions]
 if m.get('tableE'):
  for f in fs:
   if f['key'].startswith('e')and f['key'][1:].isdigit():
    i=int(f['key'][1:])-1;table_value=num(m['tableE'][i]);rounding=.5*10**int(S.floor(S.log(abs(table_value),10))-2)
    f['absolute_tolerance']=max(f['absolute_tolerance'],abs(table_value-num(m['E'][i]))+rounding+1e-10)
 fs +=[E('df','Degrees of freedom after any grouping',m['df']),N('statistic','Pearson chi-squared statistic',m['statistic'],0),N('critical','Upper-tail critical value',sf(crit),0),decision(reject)]
 if m.get('tableStatistic')is not None:
  f=next(f for f in fs if f['key']=='statistic');v=num(m['tableStatistic']);rounding=.5*10**int(S.floor(S.log(abs(v),10))-2)if v else 1e-12
  f['absolute_tolerance']=max(f['absolute_tolerance'],abs(v-num(m['statistic']))+rounding+1e-10)
 return fs+list(extra)
def register(n,key,factory,extra=(),hint=None,override=None):
 qst=question(n,key)
 if override is not None:O,labels,rowlabels=override
 else:O,labels,rowlabels=observed(qst['prompt'])
 m=factory(O,labels,rowlabels);MODELS[n,key]=m
 if not(isinstance(key,str)and key.startswith('w')):
  add(n,key,fields_for(m,extra(m)if callable(extra)else extra),hint or('Calculate the row and column totals; use their product divided by the grand total, and recompute after a complete row or column merger.'if m['kind']=='contingency'else'Use the model probabilities for expected counts. Combine the same classes in both rows before calculating contributions; count final groups and fitted parameters.'))
 return m
# Full tests from the owner manuscript. Original observed counts are read independently.
reg=register
C=lambda p,alpha=.05:lambda O,l,r:category(O,p,l,alpha)
D=lambda kind,p=None,size=None,fit=False,alpha=.05:lambda O,l,r:discrete(O,kind,p,size,fit,alpha,l)
U=lambda b,alpha=.05:lambda O,l,r:continuous(O,b,'uniform',alpha=alpha,labels=l)
P=lambda b,power,alpha=.05:lambda O,l,r:continuous(O,b,'power',power=power,alpha=alpha,labels=l)
EX=lambda b,scale,alpha=.05:lambda O,l,r:continuous(O,b,'exponential',scale=scale,alpha=alpha,labels=l)
NM=lambda b,mu=None,var=None,total=None,squares=None,alpha=.05:lambda O,l,r:normal(O,b,mu,var,total,squares,alpha,l)
CT=lambda rows=None,cols=None,alpha=.05:lambda O,l,r:contingency(O,rows,cols,alpha,l,r)
reg(1,'w1',C([Q(1,4)]*4));reg(1,'w2',C([Q(1,2),Q(1,3),Q(1,6)]))
reg(1,'yt1',C(['.2','.3','.4','.1']));reg(1,3,C(['.5','.3','.2'],.01));reg(1,6,C(['.1','.2','.2','.5'],.1))
reg(2,'w1',C(['.2','.32','.3','.12','.04','.02']));reg(2,'w2',C(['.02','.08','.4','.4','.08','.02']))
reg(2,1,C(['.025','.175','.4','.35','.05']));reg(2,6,C(['.01','.04','.25','.3','.35','.05']))
reg(3,'w1',D('binomial','.4',5));reg(3,'w2',D('geometric','.5'));reg(3,'w3',D('poisson','2.3'))
reg(3,'yt1',D('geometric','.55'));reg(3,'yt2',D('binomial','.35',4));reg(3,1,D('poisson','1.8',alpha=.1));reg(3,2,D('binomial','.45',6,alpha=.01));reg(3,3,D('geometric','.6'));reg(3,6,C([Q(1,5)]*5))
for key,kind,size in [('w1','binomial',5),('w2','poisson',None),('w3','geometric',None),('yt1','poisson',None),('yt2','binomial',4),(1,'geometric',None),(2,'binomial',6),(3,'poisson',None)]:reg(4,key,D(kind,size=size,fit=True,alpha=.1 if key==1 else .01 if key==3 else .05))
reg(5,'w1',U([0,1,3,6,10]));reg(5,'w2',P([0,1,2,3,4],2));reg(5,'w3',EX([0,1,3,6,9,S.oo],3,.1))
reg(5,'yt1',P([0,Q(1,5),Q(1,2),Q(4,5),1],2));reg(5,'yt2',U([2,3,6,10,12]))
reg(5,1,P([0,Q(1,5),Q(1,2),Q(3,4),1],3));reg(5,2,EX([0,2,4,8,S.oo],4,.01));reg(5,5,P([0,1,Q(3,2),Q(5,2),3],3,.1))
reg(6,'w1',NM([40,45,50,55,60],50,25));reg(6,'w2',NM([17,19,21,23,25],var=9,total=3120));reg(6,'w3',NM([10,12,14,16,18,20],total=2256,squares=35102))
reg(6,'yt1',NM([92,96,104,108],100,25));reg(6,'yt2',NM([30,35,40,45],var=36,total=4580))
reg(6,1,NM([-2,-1,Q(-1,4),Q(1,2),Q(3,2),Q(5,2)],0,1));reg(6,2,NM([46,48,50,52,54],50,total=6970,squares=347836,alpha=.1));reg(6,3,NM([14,16,18,20,22],total=2372,squares=44170))
for key in ['w1','w2','yt1',1,2,5]:reg(7,key,CT(alpha=.01 if key=='w2'else .1 if key==2 else .05))
for key,rows,cols in [('w1',None,[[0],[1],[2,3]]),('w2',[[0],[1],[2,3]],None),('w3',[[0],[1],[2,3]],[[0],[1],[2,3]]),('yt1',None,[[0],[1],[2,3]]),(1,[[0],[1],[2,3]],None),(2,None,[[0],[1],[2,3]]),(4,[[0],[1],[2,3]],None),(6,None,[[0],[1],[2,3]])]:reg(8,key,CT(rows,cols,.1 if key==1 else .01 if key==6 else .05))
reg(9,'w1',CT());reg(9,'w4',C([Q(1,4)]*4,.1),override=([24,39,27,30],['A','B','C','D'],None));reg(9,4,CT())
reg(10,'w1',D('geometric',fit=True));reg(10,'w2',NM([22,24,26,28,30],total=3182,squares=85160));reg(10,'w3',CT([[0],[1],[2,3]]))
reg(10,'yt1',D('poisson','1.9'));reg(10,'yt2',CT())
reg(10,1,D('binomial','.4',5));reg(10,2,D('geometric','.5'));reg(10,3,D('poisson',fit=True));reg(10,4,D('binomial',size=5,fit=True,alpha=.01))
reg(10,5,P([0,1,2,4,6],2),extra=[Poly('cdf','CDF on the given support',Sx**2/36)])
reg(10,6,U([0,2,5,10,20],.1),extra=[MC('width','Why are the expected counts unequal?','Uniform density gives probability proportional to interval width.','Uniform density makes every labelled interval equally likely.','Expected counts must match observed counts.')])
reg(10,7,NM([45,47,49,51,53,55],50,9));reg(10,8,NM([8,10,12,14],var=Q(25,4),total=1378));reg(10,9,CT());reg(10,10,CT(cols=[[0],[1],[2,3]]))


# Short numerical and reasoning checks retain the entire written question/solution.
add(1,'yt2',[N('c1','First contribution',Q(7,2)),N('c2','Second contribution',Q(81,28)),N('c3','Third contribution',Q(1,7)),N('statistic','Sum of contributions',Q(183,28))],'Square the discrepancy and divide by that category’s expected frequency before adding.')
add(1,1,[N('e1','Expected frequency A',40),N('e2','Expected frequency B',60),N('e3','Expected frequency C',80)],'The ratio has nine units; divide 180 in the ratio 2 to 3 to 4.')
add(1,2,[MC('counts','Meaning of a frequency','Expected counts may be fractional; observed counts are non-negative integers.','Both observed and expected frequencies must be integers.','Fractional observations are valid if the total is an integer.')],'Distinguish a theoretical mean count from a count of actual observations.')
add(1,4,[E('df','Degrees of freedom',4),N('c5','Critical value at 5%',sf(chicrit(.05,4))),decision(True,'d5','Decision at 5%'),N('c1','Critical value at 1%',sf(chicrit(.01,4))),decision(False,'d1','Decision at 1%')],'Use four degrees of freedom and different cumulative columns for the two levels.')
question(1,5)['prompt']+='\n\nAssume every expected frequency is positive.'
add(1,5,[E('coefficient','Coefficient of the total N after expansion',-1),MC('condition','Required equality of totals',r'Both $\sum O_i$ and $\sum E_i$ equal $N$.',r'Only $\sum O_i=N$ is needed.',r'Every $O_i$ must equal $E_i$.')],'Expand the square before summing. The linear and expected terms reduce to minus the common total.')
question(2,'yt1')['solution']+='\n\nAnother equally valid maximum-size adjacent grouping is (6, 35, 31, 8): combine the first two classes and classes 4 and 5. Both have four groups and three degrees of freedom.'
add(2,'yt1',[E('groups','Maximum number of final groups',4),E('df','Degrees of freedom',3),MC('grouping','Valid maximum-size adjacent grouping','Both (6, 35, 28, 11) and (6, 35, 31, 8) are valid.','Keep (6, 35, 28, 3, 8) as five final groups.','Keep (2, 39, 28, 11) as four final groups.')],'Every final expectation must be at least five; there can be more than one equally informative valid merger.')
add(2,'yt2',[E('df','Degrees of freedom',2),MC('five','Does an expectation of exactly 5 meet the condition?','Yes: the condition is at least five.','No: it must be strictly greater than five.')],'Use four final groups and subtract the total constraint and the fitted parameter.')
tail=200*(1-7*S.exp(-2))
add(2,2,[MC('tail','Expression for the full open tail',r'$200\left(1-e^{-2}\sum_{r=0}^4\frac{2^r}{r!}\right)$',r'$200e^{-2}\frac{2^5}{5!}$',r'$200e^{-2}\sum_{r=0}^4\frac{2^r}{r!}$'),N('expected','Numerical check of the tail expectation',tail)],'The final class includes every count from five upwards, not only five.')
add(2,3,[E('df','Calculated degrees of freedom',0),MC('valid','Can this chi-squared reference be used?','No: positive degrees of freedom are required.','Yes: use the zero-degree row.','Yes: ignore the fitted parameters.')],'Subtract the total constraint and both fitted parameters from the final number of groups.')
add(2,4,[E('df','Degrees of freedom',4),N('critical','Upper 2.5% critical value',sf(chicrit(.025,4))),decision(True)],'Use six final groups minus one minus the fitted parameter, then the 0.975 cumulative column.')
add(2,5,[N('combined','Combined expected frequency',Q(49,10)),MC('valid','Next action','Combine further with a coherent adjacent class and add the matching observed counts.','Stop: any combined pair is valid.','Round the expectation up to five.')],'The combined expectation is still below five; rounding does not repair the approximation.')
tail=sum(probabilities('binomial','.3',8)[5:])*200
add(3,4,[N('expected','Expected count at least 5',tail),MC('rule','If a final expectation is below five','Combine it with a coherent adjacent class and combine the matching observations.','Discard the small class.','Set its expectation to five.')],'The binomial tail includes outcomes five, six, seven and eight; use the complement through four.')
add(3,5,[N('expected','Expected count at least 6',80*Q(3,4)**5)],'For a first-success trial number, reaching trial six means five initial failures.')
add(4,4,[N('estimate','Fitted binomial probability',Q(2,5)),E('df','Degrees of freedom after grouping',4)],'Divide the total successes by 120 times eight. One parameter is fitted from these observations.')
add(4,5,[N('estimate','Fitted first-success probability',Q(2,5)),N('expected','Expected count at least 4',Q(486,25))],'Estimate p from successes divided by total trials, then use the probability of at least three initial failures.')
add(4,6,[E('df','Degrees of freedom',3),N('critical','Upper 5% critical value',sf(chicrit(.05,3))),decision(True)],'Count the five final groups and the fitted Poisson rate before reading the critical row.')
add(5,3,[N('e1','Expected count in first interval',12),N('e2','Expected count in second interval',36),N('e3','Expected count in third interval',48)],'Use widths 1, 3 and 4 out of a total width eight, then multiply by 96.')
add(5,4,[MC('support','Meaning of an observation outside the model support','It has model probability zero; check the data/model rather than divide by zero.','Include it with zero contribution.','Give the outside class an expected count of one.')],'The Pearson contribution is undefined when its expected count is zero.')
add(5,6,[N('boundary','Shared boundary in original measurement units',Q(39,2)),MC('reason','Why use this boundary?','The continuous probability refers to the unrounded measurement intervals.','The boundary is the mean of the observed counts.','Observed frequencies must be made continuous.')],'The dividing value is halfway between the adjacent recorded integers.')
add(6,4,[N('middle','Expected count in the central interval',sf(200*(phi(1)-phi(-1)))),N('tail','Expected count in the whole upper tail',sf(200*(1-phi(2)))),MC('pool','Does this upper-tail expectation meet the condition?','No: pool with an appropriate adjacent class.','Yes: the observed tail count is not given.','Yes: round it to five.')],'Standardise the two central endpoints and the upper-tail boundary with SD four.')
add(6,5,[E('df','Degrees of freedom',4),N('critical','Upper 1% critical value',sf(chicrit(.01,4)))],'Use the six final groups and subtract one fitted parameter, not both normal parameters.')
add(6,6,[MC('tails','Missing probability','A normal model assigns positive probability beyond both observed extremes.','Normal density becomes zero at the largest observation.','Expected counts must be rescaled to the observed finite range.')],'The normal support is unbounded even if the observed minimum and maximum are finite.')
add(7,'yt2',[E('df','Degrees of freedom',6),N('critical','Upper 5% critical value',sf(chicrit(.05,6)))],'Ignore the margins when counting the four rows and three columns.')
add(7,3,[N('e11','Expected R1 C1',8),N('e12','Expected R1 C2',6),N('e13','Expected R1 C3',10),N('e21','Expected R2 C1',12),N('e22','Expected R2 C2',9),N('e23','Expected R2 C3',15)],'Each cell uses its row total times its column total divided by the grand total 60.')
add(7,4,[MC('sample','What additional information is needed?','Actual frequencies or a sample size that recovers the frequencies.','Only the number of rows.','No extra information: percentages determine significance.')],'The same proportions with more observations give a different chi-squared statistic.')
question(7,5)['solution']+='\n\nThe Class B, Video contribution is also '+r'$\frac{64}{24}$'+', so the two Video cells are tied for the largest contribution. Class A has an excess of eight; Class B has a deficit of eight. Either cell is a valid example when its direction is stated correctly.'
m=MODELS[7,5]
add(7,5,fields_for(m,[N('largest','Largest individual contribution',Q(8,3)),MC('cell','Cell or cells with the largest contribution','Both Video cells are tied for the largest contribution.','Only Class A, Book.','Only Class B, Website.'),MC('direction','Directions of the two tied discrepancies','Class A, Video is an excess; Class B, Video is a deficit.','Both Video cells have an excess.','Both Video cells have a deficit.')]),'Use squared discrepancies for size, but use the unsquared differences for direction; the largest contribution can be tied.')
add(7,6,[E('df','Degrees of freedom',1),N('critical','Upper 5% critical value',sf(chicrit(.05,1))),decision(True),MC('correction','Correction required in this Cambridge method','No Yates correction is required.','Always subtract one half before squaring.','Replace the method with a t-test.')],'A two by two table has one degree of freedom; use the uncorrected Pearson method.')
add(8,'yt2',[E('rows','Final row count',3),E('cols','Final column count',3),E('df','Final degrees of freedom',4),MC('recompute','What must be recalculated?','Column totals, expected counts, contributions and degrees of freedom for the merged table.','Only the degrees of freedom.','Only add the old chi-squared contributions.')],'Merge the complete columns for every row, then work from the new margins.')
add(8,3,[E('df','Degrees of freedom after either proposed merger',0),MC('valid','Is the prescribed chi-squared approximation available?','No: the expected-count rule cannot be met by a valid positive-df merger.','Yes: use the zero-degree row.','Yes: ignore cells with small expectations.')],'A remaining dimension of one gives no positive independence-test degrees of freedom.')
add(8,5,[MC('grouping','Why avoid selecting the most significant merger?','Outcome-driven selection changes the intended error properties and can manufacture rejection.','The largest statistic always has the best approximation.','Every possible merger is an independent confirmation.')],'Choose coherent categories to meet the expectation condition, rather than to force a preferred decision.')
add(9,'yt1',[N('critical','Upper 5% critical value',sf(chicrit(.05,3))),E('multiplier','Least positive integer multiplier',3)],'The statistic scales by the count multiplier; retain the same final grouping and use a strict rejection inequality.')
add(9,'yt2',[Domain('p','Upper-tail p-value range','(1/40,1/20)','p')],'Convert the bracketing cumulative probabilities to upper-tail probabilities and reverse their order.')
add(9,1,[N('c10','Critical value at 10%',sf(chicrit(.1,5))),decision(True,'d10','Decision at 10%'),N('c5','Critical value at 5%',sf(chicrit(.05,5))),decision(True,'d5','Decision at 5%'),N('c1','Critical value at 1%',sf(chicrit(.01,5))),decision(False,'d1','Decision at 1%')],'Read three columns in the same five-degree row; a smaller significance level needs a larger statistic.')
add(9,2,[N('critical','Upper 5% critical value',sf(chicrit(.05,4))),E('multiplier','Least positive integer multiplier',6)],'Solve 1.84 times m greater than the correct critical value before taking the least integer.')
add(9,3,[N('c1','First contribution',6),N('c2','Second contribution',6),MC('sign','Interpretation','The first cell is an excess of 12 and the second a deficit of 12.','Both contributions indicate an excess.','The smaller observed count has no contribution.')],'Squaring removes direction; compare the original O minus E values as well.')
def interpretation(m):
 rows,cols=m['groups'];flat=[(num(m['contributions'][i][j]),i,j)for i in range(len(rows))for j in range(len(cols))];_,i,j=max(flat)
 row=' + '.join(m['rowlabels'][k]for k in rows[i]);col=' + '.join(m['labels'][k]for k in cols[j]);names=[(' + '.join(m['rowlabels'][k]for k in r))+', '+(' + '.join(m['labels'][k]for k in c))for r in rows for c in cols];name=row+', '+col
 wrong=[s for s in names if s!=name][:2]
 return [MC('cell','Cell with the largest contribution',name,*wrong),N('largest','Largest contribution',m['contributions'][i][j]),N('deviation','Signed O minus E in that cell',m['O'][i][j]-m['E'][i][j])]
for n,k in [(9,4),(10,9)]:
 m=MODELS[n,k];add(n,k,fields_for(m,interpretation(m)),'Identify the largest squared contribution, then return to the original O minus E value to determine excess or deficit.')
add(9,5,[MC('cause','What does a significant result establish?','Evidence of association under the sampling model, not proof of causation.','School year is proved to cause the preference.','Every participant in a year has the same preference.')],'A chi-squared test does not by itself remove other explanations or establish a causal design.')
add(9,6,[N('original','Original statistic',Q(6,5)),N('tripled','Statistic after tripling all counts',Q(18,5))],'Both observed and expected counts scale; the contribution scales by the same multiplier.')
m=MODELS[10,10];before_min=min(e for r in m['originalE']for e in r)
add(10,10,fields_for(m,[N('before','Smallest expected frequency before the merger',before_min)]),'The original very-poor column has low expectations. Merge both full columns, then recompute from the new margins.')
add(10,11,[E('df','Degrees of freedom',2),N('c5','Upper 5% critical value',sf(chicrit(.05,2))),decision(False,'d5','Original decision at 5%'),N('c1','Upper 1% critical value',sf(chicrit(.01,2))),E('multiplier','Least positive integer multiplier for rejection at 1%',3)],'The original comparison uses 5%; the multiplier part uses the more demanding 1% cutoff.')
add(10,12,[E('df','Degrees of freedom',4),Domain('p','Upper-tail p-value range','(1/40,1/20)','p'),decision(True,'d5','Decision at 5%'),decision(False,'d25','Decision at 2.5%'),MC('threshold','Why can the decisions differ?','The 2.5% upper-tail rejection threshold is higher.','The degrees of freedom change with significance level.','One test uses a lower tail.')],'There are seven final groups and two fitted normal parameters; bracket 11 using the 0.95 and 0.975 columns.')
stop(1,[MC('tail','Which rejection tail applies?','The upper tail using the whole significance level.','Both tails, splitting the significance level equally.','The lower tail because some discrepancies are negative.')])
stop(2,[MC('zero','Does an observed count of zero automatically require pooling?','No: use the expected count to decide.','Yes: every observed count must be at least five.')])
stop(3,[MC('parameter','Does a parameter specified in advance cost a fitted-parameter degree of freedom?','No: only an estimate from these data costs an extra degree of freedom.','Yes: every symbol in a distribution costs one.')])
stop(4,[MC('total','Can an open class of 12 observations at least 5 determine their exact total?','No: only the lower bound of 60 is known.','Yes: their exact total is 60.','Yes: their exact total is the class midpoint times twelve.')])
stop(5,[MC('widths','Expected counts under unequal uniform intervals','They are proportional to widths, here in the ratio 1 to 2 to 3.','They are equal whenever the density is uniform.','They are proportional to the density heights only.')])
stop(6,[E('df','Degrees of freedom with six groups and two fitted parameters',3)])
stop(7,[MC('independence','What is assumed before the test?','Independent sampled observations; variable independence is the null hypothesis.','The row and column variables must already be proved independent.','Every cell count is independently sampled without a total constraint.')])
stop(8,[E('df','Degrees of freedom for the final four by four table',9)])
stop(9,[MC('direction','Does a large contribution alone identify a high failure rate?','No: examine signed deviations and row proportions as well.','Yes: a positive contribution means an excess.','Yes: use the row with the largest raw count.')])
stop(10,[MC('method','Procedure for two categorical variables and association','Chi-squared test of independence.','Goodness of fit for a specified Poisson count.','Paired t-test for the category labels.')])
STOP_HINTS=[
'The discrepancies are squared, so only a large positive statistic is extreme.',
'The approximation condition concerns E, not O.',
'Ask whether the parameter was estimated from this same sample.',
'The class gives a lower limit but not every individual value.',
'Area equals uniform density times interval width.',
'Use the final group count, the total constraint and both estimates.',
'Separate the sampling assumption from the population hypothesis.',
'Count final rows and columns after both mergers.',
'A squared discrepancy loses its sign and ignores row size.',
'Decide from the variables and investigation before calculating.']


# Independently authored Practice and Review: three fresh families per lesson.
def table(headers,rows):
 return '| '+' | '.join(map(str,headers))+' |\n|'+'|'.join(['---']*len(headers))+'|\n'+'\n'.join('| '+' | '.join(map(str,row))+' |'for row in rows)
def observed_table(m):
 if m['kind']=='gof':return table(['Class','Observed frequency'],zip(m['labels'],m['original']))
 return table(['Group']+m['labels']+['Total'],[[name]+row+[sum(row)]for name,row in zip(m['rowlabels'],m['original'])]+[['Total']+[sum(row[j]for row in m['original'])for j in range(len(m['labels']))]+[sum(map(sum,m['original']))]])
def result_text(m):
 alpha=m['alpha'];critical=chicrit(alpha,m['df']);reject=num(m['statistic'])>float(critical)
 claim='against the stated population distribution'if m['kind']=='gof'else'of association between the categorical variables'
 return (r'$$\chi^2='+fmt(m['statistic'])+r',\quad \nu='+str(m['df'])+r',\quad c='+fmt(critical)+r'.$$ '+
 ('The statistic exceeds the critical value. Reject 'if reject else'The statistic does not exceed the critical value. Do not reject ')+r'$H_0$ at '+format(100*alpha,'g')+'%. There is '+('sufficient'if reject else'insufficient')+' evidence '+claim+'. '+('A non-rejection is not proof of the null model.'if not reject else'Association alone does not establish causation.'if m['kind']=='contingency'else''))
def solution(m):
 lines=[]
 if m['kind']=='gof':
  lines.append(r'State $H_0$: the population follows the proposed model, against $H_1$: it does not. Assume independent observations and disjoint classes covering the full support.')
  if m['params'] and m['family'] in ['binomial','poisson','geometric']:
   first=1 if m['family']=='geometric'else 0;weighted=sum((j+first)*o for j,o in enumerate(m['original']));count=sum(m['original'])
   lines.append(r'From the original observations, $$\bar x=\frac{\sum x f}{N}=\frac{'+str(weighted)+'}{'+str(count)+'}.$$')
   lines.append((r'Fit $$\widehat p=\frac{\bar x}{'+str(m['modelSize'])+'}='+tex(m['modelParameter'])+'.$$')if m['family']=='binomial'else(r'Fit $$\widehat p=\frac1{\bar x}=\frac{'+str(count)+'}{'+str(weighted)+'}='+tex(m['modelParameter'])+'.$$')if m['family']=='geometric'else r'Fit $$\widehat\lambda=\bar x='+tex(m['modelParameter'])+'.$$')
  elif m['family']=='normal':
   count=sum(m['original'])
   if any(k=='mean'for k,l,v in m['params']):lines.append(r'Estimate $$\widehat\mu=\frac{\sum x}{N}=\frac{'+str(m['rawTotal'])+'}{'+str(count)+'}='+fmt(m['rawMean'])+'.$$')
   if any(k=='variance'for k,l,v in m['params']):
    squares=str(m['rawSquares']);mu=m['rawMean'];centering=(r'\frac{'+str(m['rawTotal'])+'^2}{'+str(count)+'}')if m['rawTotal']is not None else tex(count*mu**2)
    lines.append(r'Use the unbiased estimate $$s^2=\frac{\sum x^2-N\bar x^2}{N-1}=\frac{'+squares+'-'+centering+'}{'+str(count-1)+'}='+fmt(m['rawVariance'])+'.$$')
   lines.append(r'Then standardise each boundary with $$z=\frac{x-'+tex(m['rawMean'])+'}{'+tex(S.sqrt(m['rawVariance']))+r'},\qquad p_i=\Phi(z_b)-\Phi(z_a).$$ Include both infinite tails.')
  if m['family']in ['binomial','poisson','geometric']:
   parameter=m['modelParameter']
   if m['family']=='binomial':rule=r'P(X=j)=\binom{'+str(m['modelSize'])+r'}{j}\left('+tex(parameter)+r'\right)^j\left('+tex(1-parameter)+r'\right)^{'+str(m['modelSize'])+'-j}'
   elif m['family']=='poisson':rule=r'P(X=j)=e^{-'+tex(parameter)+r'}\frac{\left('+tex(parameter)+r'\right)^j}{j!}'
   else:rule=r'P(X=j)=\left('+tex(1-parameter)+r'\right)^{j-1}\left('+tex(parameter)+r'\right),\quad j=1,2,\ldots'
   lines.append('Find the model probabilities from $$'+rule+'.$$ Use a complement for the whole open-ended tail, not just its first outcome.')
  lines.append(r'Calculate $E_i=Np_i$. The original expected counts are '+', '.join(fmt(e)for e in m['originalE'])+'. They sum to '+str(sum(m['original']))+'.')
  lines.append('Use the same final groups for observed and expected counts. Pool only when needed for the expected-count condition.')
  lines.append(table(['Final class','O','E','Contribution'],[[groupname(m,g),o,fmt(e),fmt(c)]for g,o,e,c in zip(m['groups'],m['O'],m['E'],m['contributions'])]))
  lines.append(r'Every final expectation is at least five. Compute $\nu=k-1-q='+str(len(m['groups']))+'-1-'+str(m['q'])+'='+str(m['df'])+'$.')
 else:
  rows,cols=m['groups'];names=[' + '.join(m['rowlabels'][i]for i in g)for g in rows];columns=[' + '.join(m['labels'][j]for j in g)for g in cols]
  lines.append(r'State $H_0$: the row and column variables are independent, against $H_1$: they are associated. The observations must be independent; this is distinct from the null hypothesis.')
  if len(rows)!=len(m['original'])or len(cols)!=len(m['original'][0]):
   lines.append('Combine the requested complete rows or columns, consistently across the table. The merged observations are:')
   lines.append(table(['Group']+columns,[[name]+row for name,row in zip(names,m['O'])]))
  total=sum(map(sum,m['O']));r0=sum(m['O'][0]);c0=sum(row[0]for row in m['O'])
  lines.append(r'Use $E_{ij}=\frac{R_iC_j}{N}$. For the first cell, $$E_{11}=\frac{'+str(r0)+r'\times'+str(c0)+'}{'+str(total)+'}='+fmt(m['E'][0][0])+'.$$')
  lines.append('The full expected table is:')
  lines.append(table(['Group']+columns,[[name]+[fmt(v)for v in row]for name,row in zip(names,m['E'])]))
  lines.append('Every final expectation is at least five. Compute the separate Pearson contributions:')
  lines.append(table(['Group']+columns,[[name]+[fmt(v)for v in row]for name,row in zip(names,m['contributions'])]))
  lines.append(r'Use $\nu=(r-1)(c-1)=('+str(len(rows))+'-1)('+str(len(cols))+'-1)='+str(m['df'])+'$.')
 lines.append(result_text(m));return '\n\n'.join(lines)
def validate_model(m,salt):
 obs=m['O']if m['kind']=='gof'else[v for row in m['O']for v in row]
 exp=m['E']if m['kind']=='gof'else[v for row in m['E']for v in row]
 total=sum(obs);V(salt+' expectation total',sum(exp),total,1e-9)
 V(salt+' alternative Pearson identity',sum(S.sympify(o)**2/e for o,e in zip(obs,exp))-total,m['statistic'],1e-9)
 assert all(num(e)>=5-1e-10 for e in exp)
 if m['kind']=='contingency':
  for i,row in enumerate(m['E']):V(salt+' row margin '+str(i),sum(row),sum(m['O'][i]))
  for j in range(len(m['E'][0])):V(salt+' column margin '+str(j),sum(row[j]for row in m['E']),sum(row[j]for row in m['O']))
 return ['expectation total','independent expanded Pearson identity','all final expectations at least five','positive reference df']
def fresh(n,j,v,prompt,fields,sol,hint,model=None,facts=()):
 name='3.'+str(n)+'-fresh-'+str(j)+'-'+str(v);verified=validate_model(model,name)if model else[]
 for label,a,b in facts:V(name+' '+label,a,b);verified.append(label)
 assert fields and len(fields)<=12
 VARIANTS[n,j,v]=dict(prompt=prompt,fields=rotate(fields,name),solution=sol,hint=hint)
 FRESH_LEDGER.append(dict(id=name,verified=verified or['Reviewed assumptions and reasoning']))
def full(n,j,v,prompt,m,hint,extra=()):
 return fresh(n,j,v,prompt+'\n\n'+observed_table(m),fields_for(m,extra),solution(m),hint,m)
for v in [0,1]:
 # 1. Proportions, contributions and table decisions.
 obs=[[27,34,39],[31,45,44]][v];p=[[Q(1,4),Q(1,3),Q(5,12)],[Q(1,5),Q(2,5),Q(2,5)]][v];m=category(obs,p,labels=['A','B','C'])
 full(1,1,v,'Independent allocations use the stated category probabilities '+', '.join(math(tex(a))for a in p)+'. Carry out a 5% goodness-of-fit test.',m,'Multiply each probability by the total; the null concerns the population distribution.')
 pairs=[[(17,12),(32,27)],[(25,18),(47,40)]][v];contributions=[Q((a-b)**2,b)for a,b in pairs]
 prompt='Two categories have '+', '.join(r'$O='+str(o)+', E='+str(e)+'$'for o,e in pairs)+'. Calculate both contributions, their sum, and explain which relative discrepancy contributes more.'
 fields=[N('c1','First contribution',contributions[0]),N('c2','Second contribution',contributions[1]),N('sum','Combined contribution',sum(contributions)),MC('larger','Larger contribution','The first category, because the same squared discrepancy is divided by a smaller expectation.','The second category, because its observed count is larger.','The contributions are equal whenever absolute discrepancies are equal.')]
 sol=r'Compute $\frac{(O-E)^2}{E}$ separately: '+math(tex(contributions[0]))+' and '+math(tex(contributions[1]))+'. Their sum is '+math(tex(sum(contributions)))+'. The absolute discrepancies match, so the smaller denominator produces the larger contribution.'
 fresh(1,2,v,prompt,fields,sol,'Compare squared discrepancies relative to E rather than the raw observed counts.',facts=[('first relative contribution',Q((pairs[0][0]-pairs[0][1])**2,pairs[0][1]),contributions[0])])
 k=[5,6][v];df=k-1;statistic=[10,12][v]
 fields=[E('df','Degrees of freedom',df),N('c5','Upper 5% critical value',sf(chicrit(.05,df))),decision(True,'d5','Decision at 5%'),N('c1','Upper 1% critical value',sf(chicrit(.01,df))),decision(False,'d1','Decision at 1%')]
 fresh(1,3,v,'A specified model has '+str(k)+' final categories, all expectations at least five, no fitted parameters and statistic '+str(statistic)+'. Decide at 5% and 1%.',fields,'The total constraint gives '+str(df)+' degrees of freedom. The critical values are '+fmt(chicrit(.05,df))+' and '+fmt(chicrit(.01,df))+'. Reject at 5%, but do not reject at 1%.','Use the same df row and separate cumulative columns.',facts=[('df total constraint',k-1,df)])
 # 2. Pool before summing, including both tails and fitted parameters.
 O=[[19,27,23,8,3],[2,11,34,39,9,5]][v];p=[[Q(1,4),Q(7,20),Q(3,10),Q(1,20),Q(1,20)],[Q(1,50),Q(2,25),Q(2,5),Q(2,5),Q(2,25),Q(1,50)]][v];m=category(O,p)
 full(2,1,v,'Ordered classes have model probabilities '+', '.join(math(tex(a))for a in p)+'. Combine adjacent classes as necessary and test at 5%.',m,'Use expectations, not observations, to identify sparse tails. Recompute each merged contribution.')
 a,b=[((1,2),(9,5)),((3,4),(10,6))][v];old=Q((a[0]-a[1])**2,a[1])+Q((b[0]-b[1])**2,b[1]);combined=Q((a[0]+b[0]-a[1]-b[1])**2,a[1]+b[1])
 fresh(2,2,v,'Two adjacent categories have '+r'$(O_1,E_1)=('+str(a[0])+','+str(a[1])+r')$ and $(O_2,E_2)=('+str(b[0])+','+str(b[1])+')$. Find the old sum and the contribution after pooling.',[N('old','Old sum of contributions',old),N('pooled','Contribution of combined class',combined)],'The old sum is '+math(tex(old))+'. Add O and E separately first; the pooled contribution is '+math(tex(combined))+'. These differ because the merged discrepancy is squared after combining.','Do not add pre-computed contributions as a substitute for pooling.',facts=[('pooled discrepancy',Q((a[0]+b[0]-a[1]-b[1])**2,a[1]+b[1]),combined)])
 initial,final,qfit=[(8,5,1),(9,6,2)][v];df=final-1-qfit
 fresh(2,3,v,'There are '+str(initial)+' original classes, '+str(final)+' final classes and '+str(qfit)+' parameters estimated from these observations. The smallest final expectation is exactly five. Find df and state whether this minimum is acceptable.',[E('df','Final degrees of freedom',df),MC('condition','Expected-count condition','Exactly five meets the at-least-five condition.','Exactly five must be pooled again.')],r'Use $\nu='+str(final)+'-1-'+str(qfit)+'='+str(df)+'$. The condition includes equality at five.','Count final groups and estimates, then apply the stated inclusive condition.',facts=[('df',final-1-qfit,df)])
 # 3. Known binomial, geometric and Poisson distributions.
 O,n,p=[([4,22,39,28,7],4,Q(1,2)),([4,20,37,42,21,4],5,Q(1,2))][v];m=discrete(O,'binomial',p,n,labels=[str(i)for i in range(n+1)])
 full(3,1,v,'Each independent batch has '+str(n)+' trials with success probability '+math(tex(p))+'. Test the specified binomial model at 5%.',m,'The binomial parameters are specified, so do not subtract a fitted-parameter degree of freedom.')
 O,p=[([40,25,15,9,7,4],Q(2,5)),([56,35,15,9,4,1],Q(1,2))][v];m=discrete(O,'geometric',p,labels=['1','2','3','4','5','at least 6'])
 full(3,2,v,'The first-success trial has the specified geometric model with '+math('p='+tex(p))+'. Include the entire final tail and test at 5%.',m,'The support begins at one; the open tail is the probability of the preceding failures.')
 O,rate=[([14,30,28,17,8,3],Q(2)),([36,55,42,20,5,2],Q(3,2))][v];m=discrete(O,'poisson',rate,labels=['0','1','2','3','4','at least 5'])
 full(3,3,v,'Independent equal-length time intervals have proposed Poisson mean '+math(tex(rate))+'. Carry out a 5% goodness-of-fit test.',m,'Subtract the probabilities through four from one for the last class; observed zeroes would not themselves require pooling.')
 # 4. Estimate from the complete original observations before grouping.
 O,n=[([8,25,35,22,10],4),([4,22,51,46,29,8],5)][v];m=discrete(O,'binomial',size=n,fitted=True,labels=[str(i)for i in range(n+1)])
 full(4,1,v,'The count of successes in '+str(n)+' trials is recorded in independent groups. Fit a binomial model from these exact original counts and test at 5%.',m,'Recover the total successes and divide by the total number of individual trials.')
 O=[[24,31,25,13,5,2],[18,32,32,23,11,4]][v];m=discrete(O,'poisson',fitted=True,labels=['0','1','2','3','4','at least 5'])
 full(4,2,v,'The original interval counts contain no value above five. Fit the Poisson mean from the exact original observations, then test at 5%, retaining the model’s full upper tail.',m,'The original mean includes the exact values in the last recorded class; estimating it costs one degree of freedom.')
 O=[[49,26,13,7,3,2],[52,32,18,10,6,2]][v];m=discrete(O,'geometric',fitted=True,labels=['1','2','3','4','5','at least 6'])
 full(4,3,v,'Independent runs record the first-success trial. No original observation exceeds six. Fit the geometric model using the exact total number of trials and test at 5%.',m,'There is one success per run, and the last model class remains an infinite tail even though the original maximum was six.')
 # 5. Continuous probability is class area.
 O,bounds=[([15,28,36,41],[0,1,3,6,10]),([23,39,50,32],[2,4,7,11,14])][v];m=continuous(O,bounds,'uniform',labels=[str(a)+' to '+str(b).replace('oo','infinity')for a,b in zip(bounds,bounds[1:])])
 full(5,1,v,'Test a uniform model on ['+str(bounds[0])+','+str(bounds[-1])+'] for these independent measurements, at 5%.',m,'Expected counts are proportional to interval widths, not simply equal across listed intervals.')
 O,bounds,power=[([8,27,51,74],[0,1,2,3,4],2),([3,16,37,72],[0,Q(1,2),1,Q(3,2),2],3)][v];m=continuous(O,bounds,'power',power=power,labels=[str(a)+' to '+str(b).replace('oo','infinity')for a,b in zip(bounds,bounds[1:])])
 cdf=Sx**power/bounds[-1]**power
 full(5,2,v,'On the support, the proposed CDF is '+math('F(x)='+tex(cdf))+', zero below and one above. Test at 5%.',m,'Take the difference of CDF values at each pair of endpoints; include all support.')
 O,bounds,scale=[([32,43,28,17],[0,1,3,6,S.oo],3),([61,34,32,23],[0,1,2,4,S.oo],2)][v];m=continuous(O,bounds,'exponential',scale=scale,labels=[str(a)+' to '+str(b).replace('oo','infinity')for a,b in zip(bounds,bounds[1:])])
 full(5,3,v,'Independent waiting times have proposed CDF '+math(r'F(x)=1-e^{-\frac{x}{'+str(scale)+'}}')+' for non-negative x. Carry out a 5% test.',m,'Use the survival probability for the infinite final interval instead of truncating the density.')
 # 6. Known, one-fitted and two-fitted normal parameters.
 O,mu,var,bounds=[([3,14,31,34,15,3],20,16,[12,16,20,24,28]),([2,20,38,40,17,3],50,9,[44,47,50,53,56])][v];m=normal(O,bounds,mu,var,labels=['below '+str(bounds[0])]+[str(a)+' to '+str(b).replace('oo','infinity')for a,b in zip(bounds,bounds[1:])]+['at least '+str(bounds[-1])])
 full(6,1,v,'Test the specified normal distribution '+math('N('+str(mu)+','+str(var)+')')+' at 5%, including both exterior tails.',m,'Both normal parameters are specified. Standardise with the SD and pool sparse exterior tails.')
 O,mu,var,bounds=[([3,16,38,43,17,3],30,9,[24,27,30,33,36]),([4,20,44,49,19,4],42,16,[34,38,42,46,50])][v];count=sum(O);m=normal(O,bounds,variance=var,total=count*mu,labels=['below '+str(bounds[0])]+[str(a)+' to '+str(b).replace('oo','infinity')for a,b in zip(bounds,bounds[1:])]+['at least '+str(bounds[-1])])
 full(6,2,v,'The normal population variance is '+str(var)+'. The exact raw-data total is '+math(r'\sum x='+str(count*mu))+'. Estimate the mean and test at 5%.',m,'Only the mean is fitted. Do not estimate the given population variance or lose the normal tails.')
 O,mu,var,bounds=[([2,14,32,35,15,2],10,4,[6,8,10,12,14]),([3,18,35,41,19,4],20,9,[14,17,20,23,26])][v];count=sum(O);total=count*mu;squares=count*mu**2+(count-1)*var;m=normal(O,bounds,total=total,squares=squares,labels=['below '+str(bounds[0])]+[str(a)+' to '+str(b).replace('oo','infinity')for a,b in zip(bounds,bounds[1:])]+['at least '+str(bounds[-1])])
 full(6,3,v,'Fit a normal model using the exact original summaries '+math(r'N='+str(count)+r',\ \sum x='+str(total)+r',\ \sum x^2='+str(squares))+'. Use the unbiased variance estimate. Test at 5%.',m,'Estimate both parameters from the original summaries before counting the final groups.')
 # 7. Independence, rectangular expected tables and free observed cells.
 O=[[[32,18],[20,30]],[[27,33],[36,24]]][v];m=contingency(O,labels=['On','Off'],rowlabels=['A','B'])
 full(7,1,v,'Independent users are classified by group and switch setting. Test independence at 5%.',m,'Use the product of margins for each expectation; use the uncorrected Pearson statistic.')
 O=[[[18,27,15],[31,19,20]],[[22,18,30],[15,33,22]]][v];m=contingency(O,labels=['Book','Video','Website'],rowlabels=['A','B'])
 full(7,2,v,'Independent students choose a study resource. Test association between group and preference at 5%.',m,'One participant contributes to one cell; row and column variables are what the null asserts independent.')
 O=[[[14,12,19],[18,21,16],[23,17,20]],[[11,19,20],[20,16,24],[24,22,14]]][v];rt=list(map(sum,O));ct=[sum(row[j]for row in O)for j in range(3)]
 fields=[E('o13','Observed R1 C3',O[0][2]),E('o23','Observed R2 C3',O[1][2]),E('o31','Observed R3 C1',O[2][0]),E('o32','Observed R3 C2',O[2][1]),E('o33','Observed R3 C3',O[2][2]),E('df','Degrees of freedom',4)]
 prompt='An observed three by three table has row totals '+', '.join(map(str,rt))+' and column totals '+', '.join(map(str,ct))+'. The upper-left two by two block is '+str(O[0][:2])+', '+str(O[1][:2])+'. Complete the five remaining cells and state df.'
 fresh(7,3,v,prompt,fields,'Subtract known entries from each margin. The completed observations are:\n\n'+table(['Row','C1','C2','C3'],[[str(i+1)]+r for i,r in enumerate(O)])+r'\n\nThere are $(3-1)(3-1)=4$ freely varying observed cells with margins fixed.','Use every row and column total, and check the recovered final corner against both margins.',facts=[('common margins',sum(rt),sum(ct))])
 # 8. Whole-column, whole-row and simultaneous mergers.
 O=[[[30,25,4,1],[24,28,5,2],[20,23,6,2]],[[26,19,7,1],[23,27,6,2],[29,24,5,1]]][v];m=contingency(O,cols=[[0],[1],[2,3]],labels=['Good','Fair','Poor','Very poor'],rowlabels=['A','B','C'])
 full(8,1,v,'Independent respondents are grouped by service and rating. Combine the final two rating columns and test independence at 5%.',m,'Merge both rating columns for every service, and recompute the expected table from the new margins.')
 O=[[[28,20,12],[24,25,16],[5,4,5],[4,3,4]],[[20,25,15],[22,21,17],[7,3,3],[4,2,2]]][v];m=contingency(O,rows=[[0],[1],[2,3]],labels=['A','B','C'],rowlabels=['Morning','Afternoon','Evening','Night'])
 full(8,2,v,'Independent passengers are classified by time band and response. Merge Evening and Night, then test association at 5%.',m,'Combine the complete rows, preserving every observation and all column totals.')
 O=[[[26,24,6,2],[21,28,5,1],[8,10,3,1],[5,9,2,1]],[[30,21,7,1],[23,26,6,2],[7,11,3,1],[6,8,2,1]]][v];m=contingency(O,rows=[[0],[1],[2,3]],cols=[[0],[1],[2,3]],labels=['A','B','C','D'],rowlabels=['Daily','Weekly','Monthly','Rarely'])
 full(8,3,v,'Independent survey responses are grouped by visit frequency and preference. Merge the final two rows and final two columns, then carry out the 5% test.',m,'Both dimensions change. Recompute expected counts and df using the final rectangular table.')
 # 9. Interpret signed deviations; reverse a comparison; bracket p.
 O=[[[35,5],[28,12],[20,20]],[[40,10],[31,19],[20,30]]][v];m=contingency(O,labels=['On time','Late'],rowlabels=['A','B','C'])
 full(9,1,v,'Independent trips are classified by operator and arrival status. Test independence at 5% and identify the largest contribution and its signed discrepancy.',m,'A large positive contribution can reflect an excess or a deficit.',interpretation(m))
 statistic,df=[(Q(8,5),3),(Q(12,5),4)][v];critical=chicrit(.05,df);least=int(mp.floor(critical/mp.mpf(str(statistic))))+1
 fresh(9,2,v,'A valid test has statistic '+math(tex(statistic))+' and '+str(df)+' degrees of freedom. With fixed grouping, multiply every count by the positive integer m. Find the least m giving 5% rejection.',[N('critical','Upper 5% critical value',sf(critical)),E('multiplier','Least positive integer multiplier',least)],'With unchanged groups, the new statistic is '+math(tex(statistic)+'m')+'. Compare with '+fmt(critical)+'. The least positive integer is '+str(least)+'.','Do not change df when all counts are scaled with grouping fixed.',facts=[('least integer below fails',int(num(statistic)*(least-1)<float(critical)),1),('least integer rejects',int(num(statistic)*least>float(critical)),1)])
 statistic,df,lo,hi=[(Q(67,10),2,Q(1,40),Q(1,20)),(Q(13),4,Q(1,100),Q(1,40))][v]
 fresh(9,3,v,'A chi-squared statistic is '+math(tex(statistic))+' with '+str(df)+' degrees of freedom. Use MF19 to bracket its upper-tail p-value and decide at 5% and 1%.',[Domain('p','Upper-tail p-value range','('+val(lo)+','+val(hi)+')','p'),decision(True,'d5','Decision at 5%'),decision(False,'d1','Decision at 1%')],'The cumulative table probabilities bound the statistic; subtract those probabilities from one. Thus '+math(tex(lo)+r'<p<'+tex(hi))+'. Reject at 5%, but do not reject at 1%.','A cumulative table column is one minus an upper-tail probability.',facts=[('lower cutoff brackets statistic',int(float(chicrit(float(hi),df))<num(statistic)),1),('upper cutoff brackets statistic',int(num(statistic)<float(chicrit(float(lo),df))),1)])
 # 10. Mixed distribution fitting, normal fitting and table interpretation.
 O=[[30,42,35,21,8,4],[25,45,44,27,14,5]][v];m=discrete(O,'poisson',fitted=True,labels=['0','1','2','3','4','at least 5'])
 full(10,1,v,'The exact original interval counts contain no value above five. Estimate the Poisson rate, show expected counts over the full support, justify any pooling and test at 5%.',m,'Fit from unpooled observations; an observed maximum is not the model’s upper support.')
 O,mu,var,bounds=[([3,14,34,41,22,6],15,4,[11,13,15,17,19]),([4,18,39,46,27,6],25,9,[19,22,25,28,31])][v];count=sum(O);total=count*mu;squares=count*mu**2+(count-1)*var;m=normal(O,bounds,total=total,squares=squares,labels=['below '+str(bounds[0])]+[str(a)+' to '+str(b).replace('oo','infinity')for a,b in zip(bounds,bounds[1:])]+['at least '+str(bounds[-1])])
 full(10,2,v,'Normality is proposed for these independent measurements. Exact raw-data summaries are '+math(r'N='+str(count)+r',\ \sum x='+str(total)+r',\ \sum x^2='+str(squares))+'. Estimate both parameters with the unbiased variance estimate, include both tails and test at 5%.',m,'Keep fitted-parameter constraints separate from the reduction due to combining sparse classes.')
 O=[[[28,25,17],[25,27,18],[7,5,3],[5,4,3]],[[33,21,16],[26,28,16],[8,3,4],[6,3,3]]][v];m=contingency(O,rows=[[0],[1],[2,3]],labels=['Basic','Standard','Premium'],rowlabels=['Heavy','Regular','Occasional','Rare'])
 full(10,3,v,'Independent subscribers choose a plan. Combine Occasional and Rare. Carry out a full 5% independence test and interpret the largest contribution without a causal claim.',m,'Recompute from the merged table and interpret the unsquared signed discrepancy.',interpretation(m))
# No escaped paragraph artefact enters public text.
for d in VARIANTS.values():d['solution']=d['solution'].replace(r'\n\n','\n\n')


# Student-facing layout follows the existing Arena components and colour tokens.
KEYS=['introduction','pooling','specified','estimated','continuous','normal','contingency','merging','interpretation','mixed']
IDS=['stats_chi2_'+k for k in KEYS]
DESCRIPTIONS=[
'Convert model probabilities to expected counts, calculate Pearson chi-squared and choose the correct MF19 upper-tail reference in Cambridge 9231.',
'Combine adjacent categories using expected counts, recalculate contributions and count final groups and fitted parameters in chi-squared tests.',
'Test specified binomial, geometric, Poisson and categorical models. Include complete support and open tails before assessing goodness of fit.',
'Fit binomial, Poisson and geometric parameters from original observations, then pool expected counts and adjust chi-squared degrees of freedom.',
'Find expected frequencies from PDF areas or CDF differences. Test uniform, rising-density and exponential models with complete support.',
'Test known and fitted normal distributions using original summaries, correct class boundaries, complete tails and adjusted degrees of freedom.',
'Calculate contingency-table expectations from margins. Test independence, complete missing cells and distinguish observations from variables.',
'Merge complete contingency-table rows and columns, recompute margins and check the final expected counts before testing association.',
'Interpret chi-squared contributions and signed discrepancies, compare proportions, bracket p-values and solve sample-size scaling problems.',
'Combine fitted distributions, continuous and normal models, grouping, independence tests and contextual conclusions in Cambridge 9231 practice.']
assert all(len(d)<=160 for d in DESCRIPTIONS)
HEADINGS=[
('How does a model predict frequency?','Which discrepancies provide evidence against the model?'),
('Which classes need to be combined?','Why must the contributions and degrees of freedom be recalculated?'),
('Which probability belongs to each class?','Have I included every possible outcome?'),
('Which parameters were estimated from these data?','What information is lost when I fit and pool?'),
('How does probability area become a count?','Have the intervals covered the whole model?'),
('Which normal parameters are known?','How do fitted parameters, boundaries and tails affect the test?'),
('What does independence predict in each cell?','Which observations and constraints determine the test?'),
('Which whole categories can be merged?','Is the final rectangular table valid?'),
('What does the discrepancy mean in context?','How do scaling and tail probabilities change the evidence?'),
('Which full test does this problem require?','Can I justify the complete argument independently?')]
TERMS=[
[('Observed frequency','A count of actual observations in a category.'),('Expected frequency',r'The theoretical mean count $Np_i$ under the null model.'),('Pearson statistic','A sum of squared discrepancies divided by their expected counts.'),('Upper tail','The large-statistic region used for rejection in these frequency tests.'),('Significance level','The pre-selected probability of rejecting a true null under the model.')],
[('Pooling','Combining matching observed and expected counts into coherent groups.'),('Adjacent classes','Neighbouring categories of an ordered variable.'),('Final group count','The number of categories after every required merger.'),('Fitted parameter','A model parameter estimated from the same tested data.'),('Degrees of freedom','The remaining independent variation after model constraints.')],
[('Full support','Every outcome allowed by the proposed probability model.'),('Open tail','A category containing all outcomes beyond a boundary.'),('Specified parameter','A value proposed before using this sample.'),('First-success trial','A geometric count including the successful trial, starting at one.'),('Goodness of fit','Compatibility of a population model with an observed frequency pattern.')],
[('Original observations','The data before categories are combined for the test.'),('Parameter estimate','A sample-based value fitted to the proposed distribution.'),('Exact total','A known sum of the original values, not an assumed endpoint total.'),('Constraint','A restriction affecting independently varying expected frequencies.'),('Fitted family','A proposed distribution whose parameter value is estimated from the data.')],
[('Class probability',r'The area $\int_a^b f(x)\,dx$, or the CDF difference $F(b)-F(a)$.'),('Density height','A value of the PDF, not itself the probability of an interval.'),('Class boundary','An endpoint for the original continuous measurements.'),('Model support','The values to which the proposed model assigns probability.'),('Infinite tail','The entire remaining continuous probability beyond a finite endpoint.')],
[('Standardised boundary',r'A boundary expressed as $z=\frac{x-\mu}{\sigma}$.'),('Known normal parameter','A population mean or variance supplied independently of this sample.'),('Unbiased sample variance','The corrected raw-data sum of squares divided by one less than sample size.'),('Exterior tails','The lower and upper unbounded classes of a normal model.'),('Rounded measurement','A recorded value representing an interval of original measurements.')],
[('Contingency table','A joint frequency table for two categorical variables.'),('Marginal total','A row or column total excluding the joint detail.'),('Population independence','The null assertion that joint probabilities factor into marginal probabilities.'),('Independent observations','The sampling requirement that one observation does not determine another.'),('Free observed cells','Cells that can vary before the fixed margins determine the remaining entries.')],
[('Whole-category merger','Combining a complete row or column consistently across the table.'),('Recomputed expectation','An expected frequency calculated using the new margins after merging.'),('Rectangular table','A consistent set of column categories for every row.'),('Sparse expected cell','A cell whose theoretical count is below the required minimum.'),('Outcome-driven grouping','Choosing categories to force a preferred result rather than meet valid conditions.')],
[('Contribution','One non-negative squared relative discrepancy in the statistic.'),('Signed deviation',r'The original difference $O-E$, retaining excess or deficit.'),('Conditional proportion','A within-group fraction accounting for the row size.'),('Upper-tail p-value','The null-model probability of a statistic at least as large as observed.'),('Fixed-group scaling','Multiplying every count changes the statistic by that same multiplier.')],
[('Test selection','Choosing a distributional fit or a test of categorical independence.'),('Model fitting','Estimating unknown parameters from the original observations.'),('Expected-count check','Confirming every final theoretical count is at least five.'),('Reference distribution','The approximate chi-squared law with the appropriate final degrees of freedom.'),('Contextual conclusion','An evidence statement about the actual population claim, with its limits.')]]
METHODS=[
'State the population model and alternative. Calculate expected frequencies, confirm totals and the expected-count condition, sum Pearson contributions, select df and the upper-tail critical value, and conclude in context.',
'Estimate any required parameters from the original observations. Combine coherent adjacent classes in both frequency rows, check each final expectation, recompute every contribution and use final groups minus constraints.',
'Identify the model support and class probabilities. Include a complete final tail for infinite discrete models, multiply by sample size, pool if required and use df based on the specified parameters.',
'Estimate each unknown parameter from the complete original data. Build model probabilities with the estimate, pool matching classes, subtract one df per fitted parameter and complete the full test.',
'Integrate the PDF or subtract CDF values at the true class boundaries. Include all model support, multiply by sample size, group if needed and carry out the goodness-of-fit test.',
'Identify known and fitted normal parameters. Estimate from raw summaries where requested, standardise true boundaries, include both unbounded tails and use the correct final group/parameter constraints.',
'State independence as the population null while assuming independent observations. Obtain every expected count from its margins, verify conditions, sum cell contributions and use one fewer row times one fewer column.',
'Choose coherent complete rows or columns to combine. Recompute the joint table and margins, check every final expectation, recalculate contributions and use the final row and column dimensions.',
'First complete a valid test. Use signed discrepancies and within-group proportions for interpretation, retain grouping when scaling counts, and reverse cumulative probabilities when bracketing the upper-tail p-value.',
'Identify the model or independence question before calculating. Show hypotheses, complete expected frequencies, justified grouping, df, statistic, reference and contextual conclusion; distinguish association from causation.']
REVISION=[
r'''## Compare the full frequency pattern
$$E_i=Np_i,\qquad \chi^2=\sum_i\frac{(O_i-E_i)^2}{E_i},\qquad \nu=k-1-q.$$
Use independent observations and categories covering the full support. Each final expected count must be at least five. Read MF19 at cumulative probability $1-\alpha$ and reject for a large statistic.
**Example shown below.** Four equally likely layouts give observed counts 32, 28, 33, 27. Every expectation is 30. Thus $\chi^2=0.867$ with 3 df; compare with 7.815 at 5%. Do not reject the model.
**Check.** Expected counts may be fractional; observations count actual outcomes.''',
r'''## Combine first, then square
Add the observed counts and expected counts for the same coherent classes. Check every final expectation, recalculate contributions and use
$$\nu=k-1-q.$$
Do not add old contributions to obtain a merged contribution.
**Example shown below.** The final two original expectations 4 and 2 combine to 6, with combined observed count 6. The five final expectations are 20, 32, 30, 12, 6. Their statistic is 0.515; 4 df give cutoff 9.488 at 5%. Do not reject.
**Check.** An expectation of exactly five meets Cambridge's condition.''',
r'''## Include the model's entire support
For a specified model, calculate each class probability before multiplying by sample size. Infinite final classes use a complement or survival probability. A specified parameter does not cost a fitted-parameter degree of freedom.
**Example shown below.** In 130 independent groups of five trials, test $B(5,0.4)$. Observed counts for 0 to 5 are 12, 31, 43, 32, 10, 2. Combine outcomes 4 and 5 because the expectation at 5 is below five. The statistic is 0.834, with 4 df; do not reject at 5%.
**Check.** A first-success geometric count begins at one.''',
r'''## Fit from the original observations
For counts in $m$ binomial trials, Poisson counts and first-success geometric counts respectively,
$$\widehat p=\frac{\bar x}{m},\qquad \widehat\lambda=\bar x,\qquad \widehat p=\frac1{\bar x}.$$
Estimate before pooling, and subtract one extra df for each estimate from these tested data.
**Example shown below.** The six binomial counts are 7, 24, 46, 41, 22, 10 for outcomes 0 to 5. There are 150 groups and 377 successes, so the fitted probability is $\frac{377}{750}$. Pool the two sparse tails: 4 final groups give 2 df. The statistic is 1.61; do not reject at 5%.
**Check.** An open group does not determine its exact raw-data total.''',
r'''## Use probability area, not density height
$$E_i=N\int_a^b f(x)\,dx=N\{F(b)-F(a)\}.$$
Use true boundaries for the original measurements. Unequal uniform intervals have expected counts proportional to width. Include the entire infinite tail when the model has one.
**Example shown below.** Under $U[0,10]$, 120 observations in intervals of widths 1, 2, 3 and 4 have expectations 12, 24, 36, 48. Observations are 15, 27, 39, 39. The statistic is 3.06 with 3 df; do not reject at 5%.
**Check.** A positive observed count in a zero-probability class is not handled by dividing by zero.''',
r'''## Fit, standardise, include both tails
$$z=\frac{x-\mu}{\sigma},\qquad E=N\{\Phi(z_b)-\Phi(z_a)\},\qquad \nu=k-1-q.$$
The parameter count $q$ is 0, 1 or 2 according to what is estimated from this sample. Use the requested variance estimator and boundaries for unrounded measurements.
**Example shown below.** The proposed model is $N(50,25)$. The two exterior expectations are below five, so combine each with its neighbour. Four final groups give 3 df. The statistic is 4.97, below the 5% cutoff 7.815.
**Check.** The normal support is not truncated at the observed minimum and maximum.''',
r'''## Independence predicts products of margins
$$E_{ij}=\frac{R_iC_j}{N},\qquad \nu=(r-1)(c-1).$$
Assume independent observations. Independence of the categorical variables is the null hypothesis to test. Ignore margin rows/columns in the dimensions; no Yates correction is required here.
**Example shown below.** Desktop counts are 35 On, 25 Off; Mobile counts are 20 On, 40 Off. Expected counts are 27.5 and 32.5 in each row. The statistic 7.55 exceeds 3.841 with 1 df: reject at 5%.
**Check.** Inspect signed differences before describing excesses or deficits.''',
r'''## Merge complete rows or columns
Every row must use the same column categories. After merging, recompute margins, the whole expected table, contributions and final dimensions.
$$E_{ij}=\frac{R_iC_j}{N},\qquad \nu=(r-1)(c-1).$$
**Example shown below.** Merge Low and Very low for the three services in the source table. Their combined observations are 6, 10 and 6. The final table is 3 by 3; all expectations exceed five. The statistic is 3.56 with 4 df, below 9.488: do not reject at 5%.
**Check.** Adding one isolated cell to its neighbour destroys the common categorical structure.''',
r'''## Interpret direction and strength separately
A contribution is non-negative and has no direction. Compare $O-E$ for excess/deficit and use within-group proportions when row sizes differ. Association does not establish causation.
With unchanged grouping and constraints,
$$\chi^2_{\mathrm{new}}=m\chi^2_{\mathrm{old}}.$$
**Example shown below.** Three operators have 80 trips each, with late counts 8, 15 and 30. Independence predicts $\frac{53}{3}$ late trips per operator. The statistic is 18.4 with 2 df, so reject at 5%. Operator C's late cell has the largest contribution and an excess.
**Check.** An upper-tail p-value is one minus a cumulative table probability.''',
r'''## Plan a complete test
Identify goodness of fit or categorical independence. State the population hypotheses; estimate only unknown parameters; calculate expectations covering all support; justify grouping; give df, statistic, reference and contextual conclusion.
**Example shown below.** The first-success counts 54, 39, 24, 13, 8, 2 come from 140 runs, with no original value beyond six. The exact trial total is 308, so $\widehat p=\frac5{11}$. The model's final class still includes every trial number at least six. Six groups and one fitted parameter give 4 df. The statistic is 8.38; do not reject at 5%.
**Check.** A defensible non-rejection is not proof of the null model.''']
REVISION_CHECKS=[
'Check the population hypotheses, expected total, count condition, each contribution, df and the correct upper-tail comparison.',
'Pool the same classes in O and E before computing a contribution. Count final groups, including expectations of exactly five.',
'Check the support, the full final tail and whether the parameters were specified independently of this sample.',
'Recover estimates from original values or exact summaries. Do not replace an open class by its endpoint unless the original values are explicitly known.',
'Use interval probability, true boundaries and the full support. Uniform density does not make unequal-width classes equally likely.',
'Distinguish known parameters from fitted ones. Check both exterior tails and use the final group count after pooling.',
'Calculate expectations from the observed margins, excluding the margins from r and c. Independent observations are an assumption, not the variable-independence hypothesis.',
'Check complete-category mergers and all final expectations. Recompute rather than add old contributions.',
'Use signed deviations and conditional proportions. Preserve grouping for scaling and reverse cumulative limits for an upper-tail p-value.',
'Compare the complete written argument with the model, including conditions, grouping, parameters, reference and contextual interpretation.']
FIGURES=['layout_fit','count_pooled','binomial_known','binomial_fitted','uniform_unequal','normal_known','device_association','pool_columns','reliability_heat','exam_geo']
for i,stem in enumerate(FIGURES):REVISION[i]+='\n\n'+next('![Revision illustration]('+row['source']+')'for row in MANIFEST['illustrations']if Path(row['source']).stem==stem)
bridge=r'Recall 9709 Statistics 2 probability models and normal tables, the continuous-variable methods of Chapter 1 and the hypothesis-test reasoning of Chapter 2. In this chapter all frequency tests use the upper tail. Unless exact values or another precision are requested, enter exact values or 3 significant figures; consistent MF19-table calculations are accepted.'
notation=re.search(r'^Use \$O_i\$.*$',text,re.M)[0]
PARSED[5]['stopSolution']+=' With six final groups, subtract one total-frequency constraint and one constraint for each of the two parameters fitted from these data.'
PARSED[5]['main']=PARSED[5]['main'].replace('### Normal goodness-of-fit: include the tails','Use unrounded calculator values, or consistent MF19 values from two-decimal standardised boundaries and four-decimal cumulative probabilities. The check fields accept both routes.\n\n### Normal goodness-of-fit: include the tails')
PARSED[0]['main']='### Before you begin\n\n'+bridge+'\n\n'+notation+'\n\n'+PARSED[0]['main']
PARSED[-1]['main']+='\n\n### Chapter formula reference\n\n'+text.split('## Revision Sheet',1)[1].split('## Teacher solutions',1)[0]
# Turn existing semantic labels into the site's existing callout components.
for l in PARSED:
 l['main']=re.sub(r'^\*\*(Exam tip|Common mistake)\.\*\* ([^\n]+)',lambda m:'::: {.'+('tipbox'if m[1]=='Exam tip'else'mistakebox')+' title="'+m[1]+'"}\n\n'+m[2]+'\n\n:::',l['main'],flags=re.M)
CONFIG=dict(updatedOn='2026-12-07',preservePreamble=True,preserveInsetTail=True,name='chi2',edition='v1',prefix='fs-chi2-v1',code='FS-CHI-V2',title='Chi-squared tests',courseKey='maths4u-9231-statistics',source=SOURCE,base=BASE,parsed=PARSED,cells=CELLS,stops=STOPS,variants=VARIANTS,checks=CHECKS,hints=STOP_HINTS,hint=hint,images=IMAGES,workedParser=worked_review,ids=IDS,keys=KEYS,descriptions=DESCRIPTIONS,headings=HEADINGS,terms=TERMS,revision=REVISION,revisionChecks=REVISION_CHECKS,mistakes=[[STOP_HINTS[i],'Do not round expected counts to integers.','A non-rejection does not prove the null hypothesis.']for i in range(10)],prerequisites=[bridge]+['Use the preceding probability and testing methods. Some preserved authored mixed problems require the later fitting, normal-model or contingency-table lessons.']*9,methods=METHODS)
if __name__=='__main__':
 assert(len(PARSED),len(CELLS),len(VARIANTS),len(STOPS))==(10,86,60,10)
 from verify_fs_chi2_owner import verify_source
 source_report=verify_source(globals())
 report=build(CONFIG);report.update(independentFreshChecks=FRESH_LEDGER,sourceErrata=ERRATA,diagrams=MANIFEST['illustrations'],**source_report)
 study=json.loads((OUT/'chi2-study-v1.json').read_text(encoding='utf8'))
 study['stats_chi2_normal']['revision']['examTip']=md(r'Use $\nu=k-1-q$ with the final group count. Subtract one extra constraint for each parameter fitted from these data. Specified parameters cost none.')
 writejson('chi2-study-v1.json',compact(study));writejson('chi2-learning-v1-verification.json',report)
