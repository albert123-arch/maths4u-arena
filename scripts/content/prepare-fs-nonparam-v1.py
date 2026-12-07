"""Owner 9231 non-parametric edition: complete manuscript, exact ranks and fresh review."""
from fs_owner_learning import *
import fs_owner_learning as F
import mpmath as mp
from functools import lru_cache
from math import comb
mp.mp.dps=35
F.DISPLAY_SUBSTITUTIONS.update({
 r'n/2':r'\frac n2',r'n/4':r'\frac n4',r'P+Q=n(n+1)/2':r'P+Q=\frac{n(n+1)}2',
 r'n(n+1)/2':r'\frac{n(n+1)}2',r'n(n+1)/4':r'\frac{n(n+1)}4',r'n(n+1)(2n+1)/24':r'\frac{n(n+1)(2n+1)}{24}',
 r'm(n+m+1)/2':r'\frac{m(n+m+1)}2',r'mn(n+m+1)/12':r'\frac{mn(n+m+1)}{12}',
 r'(s-0.5-32)/4':r'\frac{s-0.5-32}{4}',r'(s-0.5-n/2)/\sqrt{n/4}':r'\frac{s-0.5-\frac n2}{\sqrt{\frac n4}}',
 r'(R_m-0.5-186)/\sqrt{558}':r'\frac{R_m-0.5-186}{\sqrt{558}}',
 r'(P-0.5-264)/\sqrt{2860}':r'\frac{P-0.5-264}{\sqrt{2860}}',r'(R_m-0.5-270)/30':r'\frac{R_m-0.5-270}{30}',
 r'(15.5-20)/\sqrt{10}':r'\frac{15.5-20}{\sqrt{10}}'})
F.DISPLAY_SUBSTITUTIONS.update({
 r'(m+n)(m+n+1)/2':r'\frac{(m+n)(m+n+1)}2',
 r'2(364+91+14+1)/16384':r'\frac{2(364+91+14+1)}{16384}',
 r'50(51)/2':r'\frac{50(51)}2',r'9(10)/2':r'\frac{9(10)}2',r'14(15)/2':r'\frac{14(15)}2',r'12(13)/2':r'\frac{12(13)}2',
 r'12(31)/2':r'\frac{12(31)}2',r'15(36)/2':r'\frac{15(36)}2',r'20(46)/2':r'\frac{20(46)}2',r'32(33)/4':r'\frac{32(33)}4',
 r'12(18)(31)/12':r'\frac{12(18)(31)}{12}',r'15(20)(36)/12':r'\frac{15(20)(36)}{12}',r'20(25)(46)/12':r'\frac{20(25)(46)}{12}',r'32(33)(65)/24':r'\frac{32(33)(65)}{24}',
 r'(\text{corrected boundary}-\mu)/\sigma':r'\frac{\text{corrected boundary}-\mu}{\sigma}'})
SOURCE,raw,text,PARSED=source('nonparam',4)
BASE=json.loads((OUT/'nonparam-v1.json').read_text(encoding='utf8'))
FLOW=r'''| Method | What is retained | Illustration |
| --- | --- | --- |
| Sign test | Direction only | $+,+,+,+,-$ |
| Signed-rank | Direction and order of absolute deviations | $+1,+3,+4,+5,-2$ |
| Rank-sum | Relative order of the two groups | A, B, B, A, B, A |'''
MANIFEST,IMAGES=images('nonparam',raw,{'information_retained':FLOW})
CELLS={};HINTS={};STOPS={};CHECKS=[];VARIANTS={};MODELS={};FRESH_LEDGER=[];ERRATA=[]
Q=S.Rational

def sf(x):return S.Float(str(x),32)
def num(x):return float(S.N(x,17))
def fmt(x,d=6):return format(num(x),'.'+str(d)+'g')
def N(k,label,x,minimum=None):
 value=S.sympify(x)
 if k=='boundary':return Exact(k,label,value)
 f=Approx(k,label,value,minimum=minimum,tolerance=min(1.,max(1e-12,abs(num(value))*1e-12)))
 f['significant_figures']=3
 if k=='z':f['absolute_tolerance']=max(f['absolute_tolerance'],.0050000001)
 return f
E=Exact

# Use complete inline choice labels, not nested paragraph elements in an answer.
def nonparam_answer_html(fs):
 out=[]
 for f in fs:
  if f['type']=='choice':
   label=md(f['label']).removeprefix('<p>').removesuffix('</p>')
   value=f['options'][f['expected']].removeprefix('<p>').removesuffix('</p>')
   out.append(para(label+': '+value))
  else:out.append(F.answer_html([f]))
 return ''.join(out)
F.H.answer_html=nonparam_answer_html

def V(label,a,b,tolerance=0):
 assert abs(num(S.sympify(a)-S.sympify(b)))<=tolerance,(label,a,b,tolerance)
 CHECKS.append(label)

def phi(x):return (1+mp.erf(mp.mpf(str(S.N(x,33)))/mp.sqrt(2)))/2

def zcrit(alpha):return mp.sqrt(2)*mp.erfinv(1-2*mp.mpf(str(alpha)))

@lru_cache(None)
def signed_counts(n):
 counts=[0]*(n*(n+1)//2+1);counts[0]=1
 for rank in range(1,n+1):
  for total in range(len(counts)-1,rank-1,-1):counts[total]+=counts[total-rank]
 assert sum(counts)==2**n
 return tuple(counts)

@lru_cache(None)
def rank_counts(m,n):
 size=m+n;limit=m*(2*size-m+1)//2
 counts=[[0]*(limit+1)for _ in range(m+1)];counts[0][0]=1
 for rank in range(1,size+1):
  for chosen in range(min(m,rank),0,-1):
   for total in range(limit,rank-1,-1):counts[chosen][total]+=counts[chosen-1][total-rank]
 assert sum(counts[m])==comb(size,m)
 return tuple(counts[m])

def lower_critical(counts,alpha):
 total=sum(counts);acc=0;valid=-1
 for value,count in enumerate(counts):
  acc+=count
  if Q(acc,total)<=Q(str(alpha)):valid=value
  else:break
 return valid

def exact_tail(counts,value,alternative):
 total=sum(counts);lower=Q(sum(counts[:value+1]),total);upper=Q(sum(counts[value:]),total)
 return lower if alternative=='lower'else upper if alternative=='upper'else min(S.Integer(1),2*min(lower,upper))

def normal_tail(value,mean,variance,alternative):
 tail=('lower'if value<=mean else'upper')if alternative=='two'else alternative
 boundary=S.sympify(value)+(Q(1,2)if tail=='lower'else-Q(1,2));z=(boundary-mean)/S.sqrt(variance)
 single=phi(z)if tail=='lower'else 1-phi(z);prob=min(mp.mpf(1),2*single)if alternative=='two'else single
 table_z=Q(format(num(z),'.2f'));cdf=mp.nint(phi(table_z)*10000)/10000;table_single=cdf if tail=='lower'else 1-cdf;table_p=min(mp.mpf(1),2*table_single)if alternative=='two'else table_single
 return dict(boundary=boundary,z=z,p=sf(prob),tableP=sf(table_p),tail=tail)

def sign_model(n,positive,alternative,alpha=.05,approx=False,differences=None,paired=False,reference=0):
 assert 0<=positive<=n and n>0
 m=dict(kind='sign',n=n,positive=positive,negative=n-positive,alternative=alternative,alpha=Q(str(alpha)),approx=approx,paired=paired,reference=reference,differences=differences)
 if approx:
  m.update(mean=Q(n,2),variance=Q(n,4));m.update(normal_tail(positive,m['mean'],m['variance'],alternative))
 else:m['p']=exact_tail(tuple(comb(n,k)for k in range(n+1)),positive,alternative)
 m['reject']=num(m['p'])<=alpha
 return m

def ranked(values):
 values=list(map(S.sympify,values));assert len(set(values))==len(values),'No tied ranks in this Cambridge edition'
 order=sorted(values);return [order.index(v)+1 for v in values]

def signed_model(n,positive,alternative,alpha=.05,approx=False,differences=None,paired=False,reference=0):
 total=n*(n+1)//2;assert 0<=positive<=total
 if differences is not None:
  assert len(differences)==n and all(d!=0 for d in differences)
  ranks=ranked([abs(d)for d in differences]);assert positive==sum(r for r,d in zip(ranks,differences)if d>0)
 else:ranks=None
 negative=total-positive
 m=dict(kind='signed',n=n,P=positive,Q=negative,T=min(positive,negative),total=total,alternative=alternative,alpha=Q(str(alpha)),approx=approx,differences=differences,ranks=ranks,paired=paired,reference=reference)
 if approx:
  m.update(mean=Q(n*(n+1),4),variance=Q(n*(n+1)*(2*n+1),24));m.update(normal_tail(positive,m['mean'],m['variance'],alternative))
 else:
  crit=lower_critical(signed_counts(n),Q(str(alpha))/(2 if alternative=='two'else 1));assert crit>=0
  relevant=positive if alternative=='lower'else negative if alternative=='upper'else min(positive,negative)
  m.update(critical=crit,relevant=relevant,relevantName='P'if alternative=='lower'else'Q'if alternative=='upper'else'T',p=exact_tail(signed_counts(n),positive,alternative))
 m['reject']=num(m['p'])<=alpha
 if not approx:assert m['reject']==(m['relevant']<=m['critical'])
 return m

def ranksum_model(na,nb,ra,alternative,alpha=.05,approx=False,a=None,b=None):
 size=na+nb;total=size*(size+1)//2;rb=total-ra;assert min(na,nb)>0
 if a is not None:
  ranks=ranked(a+b);assert len(a)==na and len(b)==nb;assert ra==sum(ranks[:na])
 else:ranks=None
 group='A'if na<=nb else'B';m,n=min(na,nb),max(na,nb);rm=ra if group=='A'else rb;direction=alternative if group=='A'or alternative=='two'else('lower'if alternative=='upper'else'upper');reflected=m*(size+1)-rm
 assert m*(m+1)//2<=rm<=m*(2*size-m+1)//2
 model=dict(kind='rank',na=na,nb=nb,RA=ra,RB=rb,total=total,group=group,m=m,n=n,rm=rm,reflected=reflected,W=min(rm,reflected),alternative=alternative,direction=direction,alpha=Q(str(alpha)),approx=approx,a=a,b=b,ranks=ranks)
 if approx:
  model.update(mean=Q(m*(size+1),2),variance=Q(m*n*(size+1),12));model.update(normal_tail(rm,model['mean'],model['variance'],direction))
 else:
  counts=rank_counts(m,n);critical=lower_critical(counts,Q(str(alpha))/(2 if direction=='two'else 1));assert critical>=0
  relevant=rm if direction=='lower'else reflected if direction=='upper'else min(rm,reflected)
  model.update(critical=critical,relevant=relevant,relevantName='R_m'if direction=='lower'else'reversed R_m'if direction=='upper'else'W',p=exact_tail(counts,rm,direction))
 model['reject']=num(model['p'])<=alpha
 if not approx:assert model['reject']==(model['relevant']<=model['critical'])
 return model

def tables(s):return [[[c.strip()for c in row.strip().strip('|').split('|')]for row in block.splitlines()if not re.fullmatch(r'[\s|:\-]+',row)]for block in re.findall(r'(?m)(?:^\|[^\n]*\n?)+',s)]

def question(n,key):
 if isinstance(key,str)and key.startswith('w'):
  m=next(m for m in re.finditer(r'^### Worked Example 4\.'+str(n)+r'\.(\d+):[^\n]*\n(.*?)(?=^###|\Z)',PARSED[n-1]['main'],re.M|re.S)if int(m[1])==int(key[1:]));prompt,solution=m[2].split('**Solution.**',1);return dict(prompt=prompt.strip(),solution=solution.strip())
 return (PARSED[n-1]['yt']if isinstance(key,str)else PARSED[n-1]['practice'])[int(key[2:])if isinstance(key,str)else key]

def tag(n,key):return '4.'+str(n)+'-'+('W'+key[1:]if isinstance(key,str)and key.startswith('w')else'Y'+key[2:]if isinstance(key,str)else'P'+str(key))

def differences(prompt,reference):
 t=tables(prompt)
 if t and t[0][0][:3]==['Pair','First','Second']:return [Q(row[2])-Q(row[1])for row in t[0][1:]],True
 m=re.search(r'(?:Measurements:|observations are)\s*([\d.,\s-]+)',prompt,re.I)
 if m:return [Q(v.strip())-reference for v in m[1].strip().removesuffix('.').split(',')],False
 return None,'pairs' in prompt.lower()or'matched'in prompt.lower()

def from_sign(n,key,reference,alternative,alpha=.05,approx=False):
 prompt=question(n,key)['prompt'];ds,paired=differences(prompt,reference)
 if ds is not None:
  assert all(d!=0 for d in ds);size=len(ds);positive=sum(bool(d>0)for d in ds)
 else:
  m=re.search(r'Of (\d+) independent (?:observations|pairs), (\d+)',prompt);assert m,(n,key,prompt);size,positive=map(int,m.groups())
 return sign_model(size,positive,alternative,alpha,approx,ds,paired,reference)

def from_signed(n,key,reference,alternative,alpha=.05,approx=False):
 prompt=question(n,key)['prompt'];ds,paired=differences(prompt,reference)
 if ds is not None:
  ranks=ranked(list(map(abs,ds)));size=len(ds);positive=sum(r for r,d in zip(ranks,ds)if d>0)
 else:
  size=int(re.search(r'(?:sample size is |\$n=)(\d+)',prompt)[1]);positive=int(re.search(r'\$P=(\d+)',prompt)[1]);negative=int(re.search(r'\$Q=(\d+)',prompt)[1]);assert positive+negative==size*(size+1)//2
 return signed_model(size,positive,alternative,alpha,approx,ds,paired,reference)

def from_rank(n,key,alternative,alpha=.05,approx=False):
 prompt=question(n,key)['prompt'];t=tables(prompt)
 if t:
  a=[Q(v.strip())for v in t[0][1][1].split(',')];b=[Q(v.strip())for v in t[0][2][1].split(',')];ranks=ranked(a+b);return ranksum_model(len(a),len(b),sum(ranks[:len(a)]),alternative,alpha,approx,a,b)
 na=int(re.search(r'n_A=(\d+)',prompt)[1]);nb=int(re.search(r'n_B=(\d+)',prompt)[1]);ra=int(re.search(r'R_A=(\d+)',prompt)[1]);rb=int(re.search(r'R_B=(\d+)',prompt)[1]);assert ra+rb==(na+nb)*(na+nb+1)//2
 return ranksum_model(na,nb,ra,alternative,alpha,approx)

def rotate(fields,salt):
 for f in fields:
  if f['type']!='choice':continue
  right=f['options'][f['expected']];values=list(f['options'].values());shift=hashlib.sha256((salt+f['key']).encode()).digest()[0]%len(values);values=values[shift:]+values[:shift];f['options']={str(i):v for i,v in enumerate(values)};f['expected']=str(values.index(right))
 return fields

def add(n,key,fields,hint):
 assert fields and len(fields)<=12,(n,key,len(fields));CELLS[n,key]=rotate(fields,tag(n,key));HINTS[n,key]=hint

def hint(n,key):return STOP_HINTS[n-1]if key=='stop'else HINTS[n,'yt'+key.removeprefix('your-turn-')if key.startswith('your-turn-')else int(key.removeprefix('practice-'))]

def choice_decision(reject,key='decision',label='Conclusion at the stated significance level'):
 return MC(key,label,'Reject the null hypothesis.'if reject else'Do not reject the null hypothesis.','Do not reject the null hypothesis.'if reject else'Reject the null hypothesis.','The null hypothesis is proved true.')

def method_field(m,key='method'):
 if m['kind']=='sign':name='Paired sign test on within-pair differences.'if m['paired']else'Single-sample sign test.';wrong=['Wilcoxon signed-rank.','Wilcoxon rank-sum on pooled groups.','A t-test for a population median.']
 elif m['kind']=='signed':name='Wilcoxon matched-pairs signed-rank on within-pair differences.'if m['paired']else'Wilcoxon signed-rank for the stated design.';wrong=['Sign test, retaining no magnitude ordering.','Rank-sum on pooled original measurements.','A t-test without its distribution assumptions.']
 else:name='Wilcoxon rank-sum on the pooled independent samples.';wrong=['Signed-rank on arbitrarily paired rows.','Paired sign test.','A t-test for a median without model assumptions.']
 return MC(key,'Chosen test',name,*wrong)

def tail_field(alt,key='tail'):
 return MC(key,'Tail for the named individual statistic',{'upper':'Upper inclusive tail.','lower':'Lower inclusive tail.','two':'Two-sided: double the smaller inclusive tail (capped at one).'}[alt],*[s for a,s in [('upper','Upper inclusive tail.'),('lower','Lower inclusive tail.'),('two','Two-sided: double the smaller inclusive tail (capped at one).')]if a!=alt])

def probability_field(m,key='p'):
 f=N(key,'P-value for the stated alternative',m['p'],0);f['maximum']=1
 if 'tableP'in m:
  tv=num(m['tableP']);rounding=.5*10**int(S.floor(S.log(abs(tv),10))-2)if tv else 1e-12
  f['absolute_tolerance']=max(f['absolute_tolerance'],abs(tv-num(m['p']))+rounding+1e-12)
 return f

def fields_for(m):
 fs=[method_field(m)]
 if m['kind']=='sign':
  fs +=[E('n','Number of usable observations or pairs',m['n']),E('positive','Positive sign count S',m['positive']),E('negative','Negative sign count',m['negative']),tail_field(m['alternative'])]
  if m['approx']:fs +=[N('mean','Null mean of the sign count',m['mean']),N('variance','Null variance of the sign count',m['variance']),N('boundary','Continuity-corrected boundary for S',m['boundary']),N('z','Signed z-value using S',m['z'])]
  fs +=[probability_field(m),choice_decision(m['reject'])]
 elif m['kind']=='signed':
  fs +=[E('n','Number of ranked non-zero differences',m['n']),E('P','Positive rank sum P',m['P']),E('Q','Negative rank sum Q',m['Q'])]
  if m['approx']:
   fs +=[N('mean','Null mean of P',m['mean']),N('variance','Null variance of P',m['variance']),N('boundary','Continuity-corrected boundary for P',m['boundary']),N('z','Signed z-value using P',m['z']),tail_field(m['alternative']),probability_field(m)]
  else:
   fs +=[E('T','Minimum T of the two rank sums',m['T']),E('relevant','Relevant lower-tail rank sum for this alternative',m['relevant']),E('critical','MF19 critical value for the stated level and tail',m['critical'])]
   if m['ranks']:
    positions=list(dict.fromkeys([0,max(range(m['n']),key=lambda i:abs(m['differences'][i]))]))
    for i in positions:fs.append(E('rank'+str(i+1),'Rank of absolute difference '+str(i+1)+' in original order',m['ranks'][i]))
  fs +=[choice_decision(m['reject'])]
 else:
  fs +=[MC('group','Selected smaller sample (choose A when sizes are equal)',m['group'],'B'if m['group']=='A'else'A'),E('m','Size m of the selected sample',m['m']),E('n','Size n of the other sample',m['n']),E('rm','Selected sample rank sum R_m',m['rm']),E('reflected','Rank sum after reversing the same selected ranks',m['reflected'])]
  if m['approx']:fs +=[N('mean','Null mean of the selected R_m',m['mean']),N('variance','Null variance of the selected R_m',m['variance']),N('boundary','Continuity-corrected boundary for selected R_m',m['boundary']),N('z','Signed z-value using selected R_m',m['z']),probability_field(m)]
  else:
   fs +=[E('W','Smaller of R_m and its reversed sum',m['W']),E('relevant','Relevant lower-tail sum for the stated alternative',m['relevant']),E('critical','MF19 critical value for the stated level and tail',m['critical'])]
   if m['ranks']:fs +=[E('rankA1','Pooled rank of the first observation in A',m['ranks'][0]),E('rankB1','Pooled rank of the first observation in B',m['ranks'][m['na']])]
  fs +=[choice_decision(m['reject'])]
 assert len(fs)<=12
 return fs

def model_hint(m):
 if m['kind']=='sign':
  return ('Form one second-minus-first change per pair and count its sign. 'if m['paired']else'Compare each observation with the hypothesised median and count positive signs. ')+('Use an inclusive binomial tail in the stated direction; double only for a two-sided test.'if not m['approx']else'Use the binomial mean and variance, then move the boundary half a unit outwards for the inclusive tail.')
 if m['kind']=='signed':return ('Use second-minus-first differences. 'if m['paired']else'Subtract the stated median. ')+('Rank absolute differences and restore signs; an increase needs a small negative-rank sum, not simply the smaller sum.'if not m['approx']else'Approximate the individual positive rank sum P, not its folded minimum T. Use its mean/variance and the continuity-corrected tail in the stated direction.')
 return 'Rank both groups together. Select the smaller sample and keep its identity when translating the alternative. '+('Reverse the ranks of that same group; the other group’s rank sum is different.'if not m['approx']else'Approximate that selected raw rank sum, not W; correct its appropriate inclusive tail and divide by the standard deviation.')

def register(n,key,model):
 MODELS[n,key]=model
 if not(isinstance(key,str)and key.startswith('w')):add(n,key,fields_for(model),model_hint(model))
 return model

# Each model is specified independently from the printed solution appendix.
SIGN_SPECS=[
(2,'w1',50,'upper',.05,False),(2,'w2',400,'two',.05,False),(2,'w3',30,'upper',.05,False),
(2,'yt1',20,'lower',.05,False),(2,'yt2',60,'two',.1,False),(2,1,25,'upper',.05,False),(2,2,80,'lower',.1,False),(2,3,12,'two',.05,False),(2,5,40,'lower',.05,False),
(3,'w1',0,'upper',.05,False),(3,'w2',0,'lower',.1,False),(3,'w3',0,'upper',.05,True),(3,'w4',100,'lower',.05,True),
(3,'yt1',0,'two',.05,False),(3,'yt2',80,'two',.05,True),(3,1,0,'lower',.05,False),(3,2,0,'upper',.01,False),(3,3,0,'upper',.05,True),(3,4,30,'two',.02,True),
(10,'w1',70,'two',.05,False),(10,'yt1',0,'lower',.05,False),(10,1,45,'upper',.05,False),(10,3,0,'lower',.05,False),(10,6,100,'upper',.05,True)]
for n,k,r,a,level,approx in SIGN_SPECS:register(n,k,from_sign(n,k,r,a,level,approx))
SIGNED_SPECS=[
(4,'w1',100,'upper',.05,False),(4,'w2',50,'upper',.05,False),(4,'w3',35,'upper',.05,False),(4,'w4',75,'two',.05,False),
(4,'yt1',20,'upper',.05,False),(4,'yt2',0,'lower',.05,False),(4,1,30,'upper',.05,False),(4,2,70,'lower',.01,False),(4,3,25,'two',.1,False),(4,5,45,'lower',.05,False),
(5,'w1',0,'upper',.05,False),(5,'w2',0,'lower',.05,False),(5,'w3',0,'two',.1,False),(5,'w4',0,'upper',.05,False),(5,'yt1',0,'upper',.05,False),(5,'yt2',0,'two',.05,False),(5,1,0,'upper',.01,False),(5,2,0,'lower',.05,False),(5,3,0,'two',.05,False),(5,5,0,'upper',.05,False),
(6,'w1',25,'upper',.05,True),(6,'w2',0,'lower',.01,True),(6,'w3',100,'two',.05,True),(6,'yt1',0,'upper',.05,True),(6,'yt2',55,'two',.1,True),(6,1,15,'upper',.01,True),(6,2,0,'lower',.05,True),(6,3,72,'two',.05,True),(6,4,0,'upper',.05,True),
(10,'w3',0,'upper',.05,True),(10,2,30,'upper',.05,False),(10,4,0,'lower',.05,False),(10,7,0,'two',.05,True)]
for n,k,r,a,level,approx in SIGNED_SPECS:register(n,k,from_signed(n,k,r,a,level,approx))
RANK_SPECS=[(7,'w1','upper',.05,False),(7,'w2','upper',.05,False),(7,'w3','two',.1,False),(7,'w4','lower',.05,False),(7,'yt1','upper',.05,False),(7,1,'upper',.05,False),(7,2,'lower',.05,False),(7,3,'two',.05,False),(7,4,'lower',.01,False),
(8,'w1','upper',.05,True),(8,'w2','upper',.05,True),(8,'w3','two',.02,True),(8,'yt1','lower',.05,True),(8,'yt2','two',.05,True),(8,1,'upper',.01,True),(8,2,'lower',.05,True),(8,3,'two',.1,True),(8,4,'upper',.05,True),
(10,'w2','two',.05,False),(10,'yt2','two',.05,True),(10,5,'upper',.05,False),(10,8,'lower',.01,True)]
for n,k,a,level,approx in RANK_SPECS:register(n,k,from_rank(n,k,a,level,approx))

# Conceptual responses are explicit decisions; full prose remains for self-assessment.
def logic(n,key,label,right,*wrong):add(n,key,[MC('reason',label,right,*wrong)],'Read the target, the sample design and the exact assumption before choosing a method or interpreting evidence.')
logic(1,'yt1','Suitable test','Single-sample sign test; symmetry is not required.','One-sample t-test for a median.','Wilcoxon signed-rank without symmetry.')
logic(1,'yt2','Rank-based method after discovering matching','Wilcoxon matched-pairs signed-rank on within-person differences.','Wilcoxon rank-sum on pooled original observations.','Independent-samples t-test.')
logic(1,1,'Valid methods and information','Both sign and signed-rank; signed-rank also uses the order of absolute deviations.','Only the sign test is valid under symmetry.','Signed-rank uses only the signs.')
logic(1,2,'Error in arbitrary subtraction','Independent observations have no meaningful row-by-row matching; use pooled ranks under the required assumptions.','Any two rows can be treated as matched pairs.','Subtract the group medians and rank that one difference.')
logic(1,3,'Population requiring symmetry','The population of within-pair differences.','Each original population separately, regardless of the differences.','Only the sample of positive differences.')
logic(1,4,'Required independence','Observations, or pairs, must be independent; other method-specific assumptions still apply.','Non-parametric means no sampling assumptions.','Within-pair readings must be independent and pairs need not be.')
logic(1,5,'Defensible median test','Sign test, using independent continuous observations without assuming symmetry.','Small-sample t-test, because the target is a median.','Signed-rank, regardless of the long right tail.')
logic(1,6,'Meaning of non-rejection','Insufficient evidence against the null at this level; limited power can hide a real difference.','The null is proved true.','The probability of equal medians is the significance level.')
logic(5,6,'Method when paired differences are skewed','Paired sign test; it discards the ordering of magnitudes but does not require symmetry.','Rank-sum on the two original columns.','Matched-pairs signed-rank needs no symmetry.')
logic(9,'yt2','Method and assumptions','Paired sign test; independent pairs and continuous differences, with no symmetry requirement.','Independent rank-sum; ignore the matching.','Paired signed-rank; no symmetry is needed.')
logic(9,2,'What should be ranked?','Absolute within-pair differences, restoring their signs.','The two original columns pooled together.','The two sample means only.')
logic(9,3,'Effect of increasing the largest negative magnitude','Both sign count and signed-rank totals are unchanged while its sign and rank remain unchanged.','The sign count changes with the numerical size.','The largest rank grows in proportion to the magnitude.')
logic(9,4,'Interpreting rank-sum with different shapes','A significant result need not be a pure median shift; shape or spread may differ.','Every rank-sum rejection proves different medians.','Symmetry alone guarantees identical shape and spread.')
logic(9,5,'Interpretation of 5% significance','It controls null-model rejection error, not a probability that a hypothesis is true.','There is a 95% posterior probability of the alternative.','The alternative has been proved true.')
logic(9,6,'Improve the paired design','Randomise or counterbalance the order and control conditions.','Always use the old method first to preserve matching.','Replace the paired analysis by arbitrary independent samples.')

# Short numerical arguments retain the full written question and explanation.
def normal_boundary(kind,n,other=None,alpha=.05):
 mean=Q(n,2)if kind=='sign'else Q(n*(n+1),4)if kind=='signed'else Q(n*(n+other+1),2)
 variance=Q(n,4)if kind=='sign'else Q(n*(n+1)*(2*n+1),24)if kind=='signed'else Q(n*other*(n+other+1),12)
 raw=mp.mpf(str(mean))+mp.mpf('.5')+zcrit(alpha)*mp.sqrt(mp.mpf(str(variance)));least=int(mp.ceil(raw))
 assert num(normal_tail(least,mean,variance,'upper')['p'])<=alpha<num(normal_tail(least-1,mean,variance,'upper')['p'])
 return dict(kind='boundary',family=kind,n=n,other=other,mean=mean,variance=variance,least=least,raw=sf(raw),alpha=Q(str(alpha)))

def boundary_fields(m):return [N('mean','Null mean of the named statistic',m['mean']),N('variance','Null variance of the named statistic',m['variance']),E('least','Least integer in the upper rejection region',m['least'])]

def short(n,key,fields,hint,model=None):
 if model is not None:MODELS[n,key]=model
 add(n,key,fields,hint)

counts9=tuple(comb(9,k)for k in range(10));short(2,4,[E('least','Least positive-sign count in the rejection region',8),N('p7','Upper-tail probability at S = 7',exact_tail(counts9,7,'upper')),N('p8','Upper-tail probability at S = 8',exact_tail(counts9,8,'upper'))],'Include equality in each upper tail; find the first count whose full tail is at most 0.05.')
m=sign_model(14,11,'two');short(2,6,[probability_field(m),choice_decision(False),MC('event','Correct probability event','Both inclusive tails at least as extreme as the observation.','The point probability at eleven.','Only the upper tail in this two-sided test.')],'Add every outcome at least as extreme; a point probability omits other extreme outcomes.',m)
m=normal_boundary('sign',64);short(3,5,boundary_fields(m),'Include the minus-half correction, solve the upper-tail inequality and check the adjacent integer.',m)
m=sign_model(40,15,'lower',approx=True);short(3,6,[N('mean','Null mean',m['mean']),N('variance','Null variance',m['variance']),N('boundary','Correct lower-tail boundary',m['boundary']),N('z','Corrected signed z-value',m['z']),probability_field(m)],'An inclusive lower tail includes the whole unit interval centred at fifteen.',m)
for n,key,size,positive,level in [(4,4,12,69,.01),(5,4,16,105,.05),(10,10,12,7,.01)]:
 m=signed_model(size,positive,'upper',level,paired=n==5);fields=fields_for(m)
 if n==10:fields.append(MC('assumption','Required shape assumption','Continuous symmetric observations, or continuous symmetric within-pair differences.','No shape or independence assumption.','Normality is required for every signed-rank test.'))
 short(n,key,fields,'An increase corresponds to a small Q. Equality with the correct critical value belongs to the rejection region.',m)
for n,key,size,positive,negative in [(4,6,9,32,14),(6,5,50,720,550)]:
 short(n,key,[E('required','Required total rank sum',size*(size+1)//2),E('reported','Reported P + Q',positive+negative),MC('valid','Is the reported calculation valid?','No: correct the ranks or arithmetic before testing.','Yes: use the smaller reported rank sum.','Yes: normal approximation repairs the total.')],'Ranks one through n must sum to n(n+1)/2 before any test is interpreted.')
m=signed_model(30,155,'two',approx=True);short(6,6,[N('mean','Null mean of P',m['mean']),N('variance','Null variance of P',m['variance']),N('boundary','Continuity-corrected lower boundary',m['boundary']),N('z','Signed z-value using P',m['z']),probability_field(m),tail_field('two')],'P is below its mean: include its observed integer with a plus-half correction, then double the smaller normal tail.',m)
m=ranksum_model(5,7,46,'two');short(7,'yt2',[E('reflected','Reversed sum for the same five ranks',m['reflected']),E('W','MF19 statistic W',m['W']),E('critical','5% two-sided MF19 critical value',m['critical']),choice_decision(m['reject'])],'Reflect each selected rank about the combined ordering; use the two-sided column.',m)
m=ranksum_model(6,8,31,'lower');short(7,5,[E('total','Required combined rank total',m['total']),E('rm','Rank sum of the smaller sample',m['rm']),E('critical','5% one-tailed MF19 critical value',m['critical']),choice_decision(m['reject'])],'Verify the common total, use the smaller sample and include equality at the critical boundary.',m)
short(7,6,[E('other','Rank sum of the other sample',58),E('reflected','Reversed sum for the same seven ranks',41),E('W','Correct MF19 statistic W',41)],'Subtracting from the grand total changes groups; reversing ranks keeps the same group.')
short(8,5,[E('reflected','Reversed sum for the same selected sample',247),MC('tail','Tail needed for a greater-median claim','Upper tail of the selected R_m.','Whichever tail has the smaller probability.','Lower tail of R_m, regardless of the claim.')],'The observed rank sum is below its null mean; that is evidence in the opposite direction to a greater-median claim.')
short(8,6,[N('mean','Null mean of selected R_m',460),N('variance','Null variance of selected R_m',Q(5750,3)),N('sd','Null standard deviation',S.sqrt(Q(5750,3)))],'Use the MF19 mean and variance formulae, then square-root the variance only when a standard deviation is needed.')
m=normal_boundary('rank',12,18);short(10,11,boundary_fields(m)+[MC('condition','Condition for a median-shift interpretation','Independent continuous symmetric populations with comparable shapes.','Arbitrary population shapes with equal sample sizes.','Matching between the two independent groups.')],'Use the selected smaller-group rank sum, include the upper-tail continuity correction and verify the adjacent integer.',m)
short(10,12,[MC('initial','Initially independent groups','Wilcoxon rank-sum.','Paired sign test.','Matched-pairs signed-rank.'),MC('paired','Revised method for symmetric paired differences','Wilcoxon matched-pairs signed-rank.','Rank-sum on the original columns.','Independent-samples t-test.'),MC('skew','Method if paired differences are skewed','Paired sign test.','Wilcoxon signed-rank without symmetry.','Rank-sum without regard to pairing.'),MC('design','Remaining design issue','Fixed order can introduce practice or fatigue effects; counterbalance or randomise.','Matching removes every possible confounder.','Significance proves the treatment caused the difference.')],'Revise the analysis when matching is discovered; separately evaluate assumptions and the fixed order of measurements.')

def comparison(n,key,reference,alternative):
 a=from_sign(n,key,reference,alternative);b=from_signed(n,key,reference,alternative)
 fs=[E('n','Number of independent units',a['n']),E('positive','Number of positive signs',a['positive']),probability_field(a,'signP'),choice_decision(a['reject'],'signDecision','Conclusion from the sign test'),E('P','Positive rank sum P',b['P']),E('Q','Negative rank sum Q',b['Q']),E('critical','Signed-rank MF19 critical value',b['critical']),E('relevant','Relevant lower-tail signed-rank sum',b['relevant']),choice_decision(b['reject'],'rankDecision','Conclusion from the signed-rank test'),MC('information','Why can conclusions differ?','Signed-rank uses magnitude ordering as well as signs; the two tests need not have the same power.','The two methods must always give identical conclusions.','Signed-rank automatically proves the alternative.')]
 MODELS[n,key]=dict(kind='comparison',sign=a,signed=b)
 if not(isinstance(key,str)and key.startswith('w')):add(n,key,fs,'Apply each valid test separately to the same differences. Keep its own statistic, null reference and decision, then compare the information used.')
for n,key,r,alt in [(9,'w1',0,'upper'),(9,'yt1',45,'upper'),(9,1,0,'lower'),(10,9,0,'upper')]:comparison(n,key,r,alt)
# Boundary worked examples are independently checked even though their full working is not machine input.
MODELS[2,'w4']=dict(kind='sign_boundary',n=12,least=10)
MODELS[6,'w4']=normal_boundary('signed',32)
MODELS[8,'w4']=normal_boundary('rank',15,20)

STOP_HINTS=[
'Which statistic keeps both a sign and an ordering of deviation magnitudes?',
'Include the observed count and all smaller counts for this lower-tail event.',
'An observed integer occupies the whole unit interval centred on that integer.',
'Rank the absolute sizes first; restore a sign only after the ranks have been assigned.',
'The paired analysis reduces the data to one difference for each independent pair.',
'The minimum of two dependent rank sums is folded and does not have the same mean and variance as P.',
'Reverse each rank in the same selected sample; do not switch to the other group.',
'Translate the population claim to the selected smaller group before choosing a tail.',
'Different valid statistics can retain different information and have different power.',
'For a directional alternative, evidence in the opposite direction cannot support the stated claim.']
for i,l in enumerate(PARSED,1):
 m=re.search(r'::: \{\.tipbox title="Stop and Think"\}\n(.*?)\n:::',l['main'],re.S);assert m
 table=tables(m[1])[0];assert table[0]==['Option','Answer']
 options={row[0]:row[0]+'. '+row[1]for row in table[1:]};correct=re.match(r'\*\*([A-D])\.\*\*',l['stopSolution'])[1]
 STOPS[i]=[choice('answer','Choose one answer',correct,options)]
 prompt=re.split(r'^\|',m[1],maxsplit=1,flags=re.M)[0].strip();l['main']=l['main'][:m.start()]+('::: {.tipbox title="Stop and Think"}\n\n'+prompt+'\n\n:::')+l['main'][m.end():]
 # Add the reason to the unusually terse answer instead of checking a letter alone.
 if len(l['stopSolution'])<30:l['stopSolution']+=' '+STOP_HINTS[i-1]
assert len(CELLS)==86

# Independently authored new data: three Practice families and a Review partner per lesson.
def table(headers,rows):return '| '+' | '.join(map(str,headers))+' |\n|'+'|'.join(['---']*len(headers))+'|\n'+'\n'.join('| '+' | '.join(map(str,r))+' |'for r in rows)

def paired_table(ds):
 first=[60+5*(j%5)+2*(j//5)for j in range(len(ds))]
 return table(['Pair','First','Second'],[[j+1,x,x+d]for j,(x,d)in enumerate(zip(first,ds))])

def input_text(m):
 if m['kind']=='rank':
  if m['a']is not None:return table(['Group','Measurements'],[['A',', '.join(map(str,m['a']))],['B',', '.join(map(str,m['b']))]])
  return math('n_A='+str(m['na'])+r',\ n_B='+str(m['nb'])+r',\ R_A='+str(m['RA'])+r',\ R_B='+str(m['RB']))+'.'
 if m['differences']is not None:
  return paired_table(m['differences'])if m['paired']else'Measurements: '+', '.join(str(d+m['reference'])for d in m['differences'])+'.'
 if m['kind']=='sign':return str(m['positive'])+' of '+str(m['n'])+' observations or independent pairs have positive deviations from the null; the remainder have negative deviations.'
 return math('n='+str(m['n'])+r',\ P='+str(m['P'])+r',\ Q='+str(m['Q']))+'.'

def hypotheses(m):
 alt={'upper':'>','lower':'<','two':r'\ne '}[m['alternative']]
 if m['kind']=='rank':return r'State $H_0$: the population distributions are identical, against the stated location alternative $m_A'+alt+r'm_B$. Independent continuous symmetric populations with comparable shapes permit the median-shift interpretation.'
 symbol='m_D'if m['paired']else'm';target=tex(m['reference']);assumptions='independent pairs and continuous differences'if m['paired']else'independent continuous observations'
 if m['kind']=='signed':assumptions+=' with a symmetric difference distribution'if m['paired']else' from a symmetric population'
 return r'State $$H_0:'+symbol+'='+target+r',\qquad H_1:'+symbol+alt+target+'.$$ Use '+assumptions+'.'

def full_solution(m):
 lines=[hypotheses(m)]
 if m['kind']=='sign':
  if m['differences']is not None:lines.append('Use second minus first.'if m['paired']else'Subtract the stated null median from each observation.');lines.append('Deviations: '+', '.join(map(str,m['differences']))+'.')
  lines.append('There are '+str(m['positive'])+' positive and '+str(m['negative'])+r' negative signs. Under the null, $$S\sim B('+str(m['n'])+r',\tfrac12).$$')
  stat=m['positive'];symbol='S'
  if not m['approx']:
   if m['alternative']=='two':rule=r'2\sum_{j=0}^{'+str(min(m['positive'],m['negative']))+r'}\binom{'+str(m['n'])+r'}j\left(\frac12\right)^{'+str(m['n'])+'}'
   else:rule=r'\sum_{j='+('0'if m['alternative']=='lower'else str(stat))+'}^{'+(str(stat)if m['alternative']=='lower'else str(m['n']))+r'}\binom{'+str(m['n'])+r'}j\left(\frac12\right)^{'+str(m['n'])+'}'
   lines.append(r'The inclusive tail probability is $$p='+rule+'='+tex(m['p'])+r'\approx '+fmt(m['p'])+'.$$ Cap a doubled probability at one.')
 elif m['kind']=='signed':
  if m['differences']is not None:
   lines.append('Form second-minus-first differences.'if m['paired']else'Subtract the hypothesised median.');lines.append('Rank absolute deviations together and then restore the signs:')
   lines.append(table(['Original position','Difference','Absolute size','Rank','Signed rank'],[[j+1,d,abs(d),r,r if d>0 else-r]for j,(d,r)in enumerate(zip(m['differences'],m['ranks']))]))
  lines.append(r'$$P='+str(m['P'])+r',\quad Q='+str(m['Q'])+r',\quad P+Q=\frac{'+str(m['n'])+'('+str(m['n'])+'+1)}2='+str(m['total'])+r',\quad T='+str(m['T'])+'.$$')
  stat=m['P'];symbol='P'
  if not m['approx']:lines.append('The appropriate MF19 critical value is '+str(m['critical'])+'. The relevant lower-tail sum for this claim is '+math(m['relevantName']+'='+str(m['relevant']))+'. Compare it with the critical value, including equality. The folded minimum alone cannot establish a directional claim.')
 else:
  if m['ranks']is not None:
   lines.append('Rank both original groups together from smallest to largest:')
   lines.append(table(['Group','Pooled ranks','Rank sum'],[['A',', '.join(map(str,m['ranks'][:m['na']])),m['RA']],['B',', '.join(map(str,m['ranks'][m['na']:])),m['RB']]]))
  lines.append('Select group '+m['group']+'; '+math('m='+str(m['m'])+r',\ n='+str(m['n']))+'. Its rank sum is '+math('R_m='+str(m['rm']))+'.')
  lines.append(r'Reverse the ranks of that same sample: $$m(m+n+1)-R_m='+str(m['m'])+'('+str(m['m']+m['n'])+'+1)-'+str(m['rm'])+'='+str(m['reflected'])+r',\quad W='+str(m['W'])+'.$$ This is not the other sample’s rank sum.')
  stat=m['rm'];symbol='R_m'
  if not m['approx']:lines.append('For the alternative as applied to group '+m['group']+', use the '+m['direction']+' direction. The relevant lower-tail sum is '+str(m['relevant'])+' and MF19 critical value is '+str(m['critical'])+'. Equality with the critical value is included in the rejection region.')
 if m['approx']:
  lines.append('Approximate the individual '+math(symbol)+r' statistic, keeping the variance distinct from the standard deviation: $$Y\sim N('+tex(m['mean'])+','+tex(m['variance'])+').$$')
  event=r'\leq'if m['tail']=='lower'else r'\geq';continuous='<'if m['tail']=='lower'else'>'
  lines.append(r'Use $$P('+symbol+event+str(stat)+r')\approx P(Y'+continuous+tex(m['boundary'])+r'),\qquad z=\frac{'+tex(m['boundary'])+'-'+tex(m['mean'])+'}{'+tex(S.sqrt(m['variance']))+'}='+fmt(m['z'])+'.$$')
  lines.append(('Double the smaller corrected normal tail, capped at one. 'if m['alternative']=='two'else'Use the requested direction even if it gives a probability above one half. ')+r'Thus $p\approx '+fmt(m['p'])+'$. Consistent MF19 values give approximately '+fmt(m['tableP'])+'.')
 lines.append(('Reject'if m['reject']else'Do not reject')+r' $H_0$ at '+fmt(100*m['alpha'])+'%. There is '+('sufficient'if m['reject']else'insufficient')+' evidence for the stated population alternative. '+('This does not prove the null hypothesis.'if not m['reject']else'A statistical difference alone does not identify its cause.'))
 return '\n\n'.join(lines)

def validate_model(m,salt):
 verified=['correct directional inclusive probability','decision at the stated level']
 if m['kind']=='sign':
  V(salt+' signs total',m['positive']+m['negative'],m['n'])
  if m['differences']is not None:V(salt+' original positive signs',sum(bool(d>0)for d in m['differences']),m['positive'])
 elif m['kind']=='signed':
  V(salt+' rank total',m['P']+m['Q'],m['n']*(m['n']+1)//2)
  if m['ranks']is not None:
   V(salt+' ranks cover 1 to n',sum(m['ranks']),m['total']);assert sorted(m['ranks'])==list(range(1,m['n']+1))
   V(salt+' positive ranks from original deviations',sum(r for r,d in zip(m['ranks'],m['differences'])if d>0),m['P'])
 else:
  V(salt+' pooled rank total',m['RA']+m['RB'],(m['na']+m['nb'])*(m['na']+m['nb']+1)//2)
  V(salt+' reflection centre',m['rm']+m['reflected'],m['m']*(m['m']+m['n']+1))
  assert m['m']<=m['n'];verified+=['same-sample reflection','correct smaller-group alternative']
 if m['approx']:
  assert (num(m['tableP'])<=num(m['alpha']))==m['reject'],salt
  verified+=['MF19 and calculator decisions agree','outward half-unit inclusive boundary','individual statistic rather than folded minimum']
  if m['kind']=='signed':
   # Sum of independent r*Bernoulli(1/2) moments, independent of the closed formula.
   V(salt+' variance from squared ranks',sum(Q(r*r,4)for r in range(1,m['n']+1)),m['variance'])
  elif m['kind']=='rank':
   Ntotal=m['na']+m['nb'];V(salt+' finite population rank variance',m['m']*Q(m['n'],Ntotal-1)*Q(Ntotal*Ntotal-1,12),m['variance'])
 return verified

def fresh(n,j,v,prompt,fields,sol,hint,model=None,facts=()):
 salt='4.'+str(n)+'-fresh-'+str(j)+'-'+str(v);verified=validate_model(model,salt)if model else[]
 for label,a,b in facts:V(salt+' '+label,a,b);verified.append(label)
 assert fields and len(fields)<=12,(salt,len(fields));VARIANTS[n,j,v]=dict(prompt=prompt,fields=rotate(fields,salt),solution=sol,hint=hint);FRESH_LEDGER.append(dict(id=salt,verified=verified or['Reviewed design, assumptions and inference']))

def full(n,j,v,prompt,m):
 assumptions=' Assume independent continuous observations.'if m['kind']=='sign'and not m['paired']else' Assume independent pairs with continuous differences.'if m['kind']=='sign'else' Assume independent pairs with continuous symmetric differences.'if m['kind']=='signed'and m['paired']else' Assume independent observations from a continuous symmetric population.'if m['kind']=='signed'else' Assume independent continuous symmetric populations of comparable shape.'
 numeric=' Use the normal approximation.'if m['approx']else''
 return fresh(n,j,v,prompt+'\n\n'+input_text(m)+assumptions+numeric,fields_for(m),full_solution(m),model_hint(m),m)

def sample_sign(n,positive,ref,alt,level=.05):
 ds=[-3*j-1 for j in range(n-positive)]+[2*j+1 for j in range(positive)];ds=ds[::2]+ds[1::2]
 return sign_model(n,positive,alt,level,differences=ds,reference=ref)

def sample_signed(ds,alt,level=.05,paired=False,ref=0):
 ranks=ranked(list(map(abs,ds)));return signed_model(len(ds),sum(r for r,d in zip(ranks,ds)if d>0),alt,level,differences=ds,paired=paired,reference=ref)

for v in range(2):
 # 1: design, target and assumptions, with genuinely different decision contexts.
 scenarios=[
 [('A small random sample of parcel waiting times is skewed. Test a population median against 25 minutes.','Single-sample sign test.','Independent continuous observations; symmetry is not required.'),('A small random sample of call lengths has a long right tail. Test the median against 6 minutes.','Single-sample sign test.','Independent continuous observations; symmetry is not required.')],
 [('The same nine sensors are measured before and after calibration. Differences are symmetric but not normal. Choose a rank-based test.','Matched-pairs signed-rank.','Independent pairs and continuous symmetric differences.'),('The same eleven runners use each of two settings. Changes are symmetric and continuous. Choose a rank-based test.','Matched-pairs signed-rank.','Independent pairs and continuous symmetric differences.')],
 [('Two separately sampled production lines have continuous symmetric populations of comparable shape. Test a median shift.','Wilcoxon rank-sum.','Independent groups; rank the combined measurements.'),('Two unrelated groups of saplings are measured. The populations are symmetric with comparable shape. Test a location difference.','Wilcoxon rank-sum.','Independent groups; rank the combined measurements.')]]
 for j,rows in enumerate(scenarios,1):
  prompt,method,assumption=rows[v];fields=[MC('method','Suitable method',method,*[name for name in ['Single-sample sign test.','Matched-pairs signed-rank.','Wilcoxon rank-sum.']if name!=method]),MC('condition','Required design or assumption',assumption,'No sampling assumptions are required.','Random matching can be invented after collection.')]
  fresh(1,j,v,prompt,fields,method+' '+assumption+' The population parameter and the sampling design determine the test, before looking at a result.','Separate a population median from a mean; then check whether the observations are genuinely matched.')
 # 2: original observations, both directions and inverse exact rejection regions.
 m=sample_sign(11+v,9+v,40+10*v,'upper');full(2,1,v,'Test whether the population median service reading exceeds '+str(m['reference'])+' at 5%.',m)
 m=sample_sign(13+v,2+v,30+10*v,'lower',.01 if v==0 else .05);full(2,2,v,'Test whether the population median completion time is below '+str(m['reference'])+' at '+fmt(100*m['alpha'])+'%.',m)
 size=10+2*v;counts=tuple(comb(size,k)for k in range(size+1));least=next(k for k in range(size+1)if exact_tail(counts,k,'upper')<=Q(1,20));pb=exact_tail(counts,least,'upper');pp=exact_tail(counts,least-1,'upper')
 fresh(2,3,v,'For a 5% upper-tail sign test based on '+str(size)+' independent continuous observations, find the least positive-sign count in the rejection region, and compare its full tail with the previous integer.',[E('least','Least rejecting count',least),N('p','Upper-tail probability at that count',pb),N('previous','Upper-tail probability at the previous count',pp)],'Sum the inclusive binomial tails. The first rejecting count is '+str(least)+', with tail '+math(tex(pb))+'. The previous count has tail '+math(tex(pp))+', above 0.05.','Use the whole binomial tail, not a point probability.',facts=[('previous fails',int(bool(pp>Q(1,20))),1),('boundary rejects',int(bool(pb<=Q(1,20))),1)])
 # 3: paired exact signs, a one-sided approximation, a two-sided approximation.
 ds=[-11,-8,-7,-6,-4,-3,-2,-1,2,5,9]if v==0 else[-12,-10,-9,-8,-7,-6,-5,-4,-3,-2,3,7]
 m=sign_model(len(ds),sum(d>0 for d in ds),'lower',differences=ds,paired=True);full(3,1,v,'Independent workers use two measurement procedures. Test whether the population median second-minus-first change is negative at 5%.',m)
 size,positive=[(60,40),(72,45)][v];m=sign_model(size,positive,'upper',approx=True,paired=True);full(3,2,v,'Use signs from independent pairs to test a positive population median change at 5%. Define each change as second minus first.',m)
 size,positive=[(80,49),(100,62)][v];m=sign_model(size,positive,'two',approx=True,reference=50);full(3,3,v,'Test whether the population median differs from 50 at 5%. Positive signs refer to observations above 50.',m)
 # 4: absolute sizes are deliberately not their ranks.
 ds=[[6,11,-2,9,4,15,8,-1,20],[7,12,-3,10,5,16,9,2,21,-1]][v];m=sample_signed(ds,'upper',ref=40);full(4,1,v,'Test whether the population median reading exceeds 40 at 5%.',m)
 ds=[[-4,-12,-3,-9,-2,-17,-7,1,-23,-6,-15],[-5,-13,-4,-10,-3,-18,-8,2,-24,-7,-16,1]][v];m=sample_signed(ds,'lower',.01,ref=50);full(4,2,v,'Test whether the population median reading is below 50 at 1%.',m)
 ds=[[-1,4,7,-12,3,20,-8,5,16,10,-2,14],[-2,5,8,-13,4,21,-9,6,17,11,-1,15,3]][v];m=sample_signed(ds,'two',.1,ref=35);full(4,3,v,'Test whether the population median differs from 35 at 10%.',m)
 # 5: retain real paired observations and the second-minus-first direction.
 ds=[[-3,11,6,15,8,1,4,20],[-4,12,7,16,9,2,5,21,1]][v];m=sample_signed(ds,'upper',paired=True);full(5,1,v,'The same instruments use two settings. Test a positive median second-minus-first change at 5%.',m)
 ds=[[-4,-12,3,-9,-2,-17,-7,-1,-23,-6],[-5,-13,4,-10,-3,-18,-8,-2,-24,-7,1]][v];m=sample_signed(ds,'lower',paired=True);full(5,2,v,'Measurements are taken from the same objects. Test a negative median second-minus-first change at 5%.',m)
 ds=[[-2,5,-8,13,4,-21,9,6,-17,11,-1,15],[-3,6,-9,14,5,-22,10,7,-18,12,-2,16,1]][v];m=sample_signed(ds,'two',paired=True);full(5,3,v,'Two procedures measure the same items. Test whether the median second-minus-first difference is nonzero at 5%.',m)
 # 6: individual P, inclusive continuity corrections, wrong-direction safeguards.
 size,pos=[(36,440),(40,500)][v];m=signed_model(size,pos,'upper',approx=True,reference=30);full(6,1,v,'Test whether the population median exceeds 30 at 5%.',m)
 size,pos=[(28,100),(32,180)][v];m=signed_model(size,pos,'lower',.01,approx=True,paired=True);full(6,2,v,'For second-minus-first changes, test whether the population median change is negative at 1%.',m)
 size,pos=[(30,350),(34,350)][v];m=signed_model(size,pos,'two',approx=True,reference=50);full(6,3,v,'Test whether the population median differs from 50 at 5%.',m)
 # 7: pooled ranking, smaller B, then equal sizes.
 a,b=[([14,18,23,27],[8,10,12,16,19,21]),([16,20,25,29,31],[7,9,11,13,17,22])][v];r=ranked(a+b);m=ranksum_model(len(a),len(b),sum(r[:len(a)]),'upper',a=a,b=b);full(7,1,v,'Compare two separately sampled groups. Test whether A has the greater population median at 5%.',m)
 a,b=[([20,24,28,31,34,38],[6,11,15,26]),([19,23,27,30,33,37,41],[5,10,14,25,36])][v];r=ranked(a+b);m=ranksum_model(len(a),len(b),sum(r[:len(a)]),'lower',a=a,b=b);full(7,2,v,'Test whether the population median for A is below that for B at 5%. Preserve the alternative when the selected smaller sample is B.',m)
 a,b=[([12,18,21,27,32],[7,10,15,24,29]),([13,19,22,28,33,35],[6,9,14,23,30,34])][v];r=ranked(a+b);m=ranksum_model(len(a),len(b),sum(r[:len(a)]),'two',.1,a=a,b=b);full(7,3,v,'Test whether the population medians differ at 10%. Choose A as the selected sample when the sizes are equal.',m)
 # 8: normal rank sum is the selected raw R_m, never folded W.
 na,nb,ra,alt=[(12,15,210,'upper'),(13,18,147,'lower')][v];m=ranksum_model(na,nb,ra,alt,approx=True);full(8,1,v,'Test whether the population median of A is '+('greater'if alt=='upper'else'less')+' than that of B at 5%.',m)
 na,nb,ra=[(22,16,500),(25,18,650)][v];m=ranksum_model(na,nb,ra,'upper',approx=True);full(8,2,v,'Test whether the population median of A exceeds that of B at 5%; identify the smaller group first.',m)
 na,nb,ra=[(18,18,360),(16,20,220)][v];m=ranksum_model(na,nb,ra,'two',approx=True);full(8,3,v,'Test whether the population medians differ at 5%.',m)
 # 9: same data, different information; robust order; appropriate interpretation.
 ds=[[-1,-2,3,5,7,9,11,13,15,17],[-20,-22,2,4,6,8,10,12,14,16,18]][v];a=sign_model(len(ds),sum(d>0 for d in ds),'upper',differences=ds,paired=True);b=sample_signed(ds,'upper',paired=True)
 fields=[E('positive','Positive sign count',a['positive']),probability_field(a,'signP'),choice_decision(a['reject'],'signDecision','Sign-test decision'),E('P','Positive rank sum P',b['P']),E('Q','Negative rank sum Q',b['Q']),E('critical','Signed-rank 5% one-tailed critical value',b['critical']),choice_decision(b['reject'],'rankDecision','Signed-rank decision'),MC('compare','Why may the decisions differ?','Signed-rank additionally uses absolute magnitude ordering; neither method must reject on every sample.','A valid signed-rank test must always give a smaller p-value.','A non-rejection proves no change.')]
 sol='Apply each method to the same differences.\n\n'+full_solution(a)+'\n\n'+full_solution(b)+'\n\nThe tests retain different information and need not make the same decision.'
 fresh(9,1,v,'For independent pairs with continuous symmetric differences, apply both a sign test and signed-rank test for a positive median change at 5%. Changes are second minus first.\n\n'+paired_table(ds),fields,sol,'Compute the sign probability and signed-rank reference separately, retaining the same population alternative.',facts=[('sign count',sum(d>0 for d in ds),a['positive']),('rank total',b['P']+b['Q'],len(ds)*(len(ds)+1)//2)])
 ds=[[-25,2,4,-6,8,10,12,-14,16],[25,-2,-4,6,-8,-10,12,14,-16]][v];changed=ds.copy();changed[0]*=4;r=ranked(list(map(abs,ds)));r2=ranked(list(map(abs,changed)));p=sum(rank for rank,d in zip(r,ds)if d>0);q=sum(r)-p
 fresh(9,2,v,'Continuous symmetric differences are '+', '.join(map(str,ds))+'. Multiply the magnitude of the first observation by four, retaining its sign. Find the positive sign count and both signed-rank sums before the change, and describe what happens.',[E('positive','Positive signs before the change',sum(d>0 for d in ds)),E('P','Positive rank sum before the change',p),E('Q','Negative rank sum before the change',q),MC('effect','Effect on sign and signed-rank statistics','Both are unchanged: the altered magnitude remains the largest and its sign is unchanged.','The largest rank is multiplied by four.','The sign count changes by four.')],'The first observation already has the largest absolute size. The ordering and signs do not change, so the two statistics retain the same values.','Rank is an order position, not the numerical magnitude.',facts=[('rank order invariant',int(r==r2),1)])
 if v==0:prompt='A paired treatment study uses the old method first for every participant. A significant result is reported. Evaluate the design and causal claim.';right='Counterbalance order; a significant paired difference alone does not exclude a practice or fatigue effect.'
 else:prompt='Two independent samples have substantially different population shapes. A rank-sum test is significant. Evaluate the claim that it proves a pure median shift.';right='Different shape or spread may explain ranks; a pure median-shift interpretation needs comparable shapes.'
 fresh(9,3,v,prompt,[MC('evaluation','Defensible evaluation',right,'Statistical significance proves a causal effect.','Non-parametric testing removes all design and distribution assumptions.')],right,'State what the design and model justify, then distinguish evidence of a difference from its cause or a pure location interpretation.')
 # 10: mixed selection and complete tests, then an inverse normal rank boundary.
 size,pos,alt=[(80,52,'upper'),(90,34,'lower')][v];m=sign_model(size,pos,alt,approx=True,paired=True);full(10,1,v,'Paired differences are continuous but skewed. Choose an appropriate test at 5% for a '+('positive'if alt=='upper'else'negative')+' median second-minus-first change.',m)
 size=32+4*v;m=normal_boundary('signed',size);fresh(10,2,v,'A continuous symmetric population is assessed by a signed-rank test with '+str(size)+' independent readings. Find the null mean and variance of P and the least P that rejects an increase at 5% using a normal approximation.',boundary_fields(m),'Use '+math(r'\mu=\frac{n(n+1)}4,\ \sigma^2=\frac{n(n+1)(2n+1)}{24}')+'. Solve '+math(r'\frac{P-0.5-\mu}{\sigma}\geq '+fmt(zcrit(.05)))+'. The unrounded threshold is '+fmt(m['raw'])+'; the least integer is '+str(m['least'])+'. Its previous integer does not reject.','Approximate individual P, include its half-unit boundary, and check the two adjacent integers.',facts=[('selected boundary rejects',int(num(normal_tail(m['least'],m['mean'],m['variance'],'upper')['p'])<=.05),1),('previous does not reject',int(num(normal_tail(m['least']-1,m['mean'],m['variance'],'upper')['p'])>.05),1)])
 a,b,alt=[([28,33,38,42,46],[17,20,23,26,30,35,40],'upper'),([18,21,24,27,31,34,39],[12,16,23,29,36],'lower')][v];r=ranked(a+b);m=ranksum_model(len(a),len(b),sum(r[:len(a)]),alt,a=a,b=b);full(10,3,v,'Two independent groups have continuous symmetric populations of comparable shape. Select a test at 5% for A to have a '+('greater'if alt=='upper'else'lower')+' median than B.',m)
assert len(VARIANTS)==60

# The same Arena components present complete source lessons, not a shortened summary.
KEYS=['introduction','sign','paired_sign','signed','paired','signed_normal','rank_sum','rank_normal','comparison','mixed']
IDS=['stats_nonparam_'+k for k in KEYS]
DESCRIPTIONS=[
'Choose sign, signed-rank or rank-sum tests from the target, sampling design and symmetry assumptions in Cambridge 9231 Further Statistics.',
'Test a population median using exact binomial sign probabilities, inclusive tails and carefully chosen one-sided or two-sided rejection regions.',
'Analyse paired sign differences and large-sample binomial approximations with the correct half-unit boundary, tail and contextual conclusion.',
'Rank absolute deviations for a single-sample Wilcoxon test. Use MF19, the correct directional rank sum and inclusive critical boundaries.',
'Apply matched-pairs signed-rank tests to within-pair differences, keeping their direction, symmetry assumption, ranks and MF19 reference clear.',
'Use the normal approximation to an individual Wilcoxon signed-rank sum. Calculate its moments, continuity correction, p-value and inverse cutoff.',
'Pool independent samples for Wilcoxon rank-sum tests. Select the smaller group, reflect its ranks and apply the correct MF19 column and direction.',
'Approximate the selected raw rank sum using its null mean and variance. Translate the claim correctly when the smaller independent group is B.',
'Compare sign and Wilcoxon procedures, examine what ranks retain, evaluate sampling design and interpret significance without causal overclaims.',
'Select and complete non-parametric tests, normal approximations and inverse rejection problems, with checks on design, assumptions and direction.']
assert all(len(d)<=160 for d in DESCRIPTIONS)
HEADINGS=[
('What is being tested, and how were the data collected?','Which assumptions make the chosen method valid?'),
('How does a median become a binomial sign count?','Which full inclusive tail answers the claim?'),
('What should I do with matched observations?','Where does the half-unit correction belong?'),
('How do I turn absolute deviations into signed ranks?','Which rank sum supports this alternative?'),
('Which one difference represents each pair?','How do direction and symmetry affect the conclusion?'),
('Which individual rank sum can be approximated?','Can I correct its tail and reverse a critical inequality?'),
('Which observations must be ranked together?','Am I reversing the same selected sample?'),
('Which raw rank sum has the normal reference?','What happens when the smaller sample is B?'),
('What information does each valid test use?','What conclusions do the design and evidence justify?'),
('Which complete analysis fits this problem?','Can I justify method, tail and conclusion independently?')]
TERMS=[
[('Population median','A population centre with half the probability on either side for a continuous distribution.'),('Matched pairs','Linked readings on the same or meaningfully matched independent units.'),('Independent samples','Groups collected without matching their individual observations.'),('Symmetry','A distribution balanced about its centre; it need not be normal.'),('Non-parametric test','A procedure based here on signs or ranks, with specific sampling assumptions.')],
[('Positive sign','An observation exceeding the hypothesised population median.'),('Inclusive tail','The observed count and every count at least as extreme in the required direction.'),('Directional alternative','A claim that selects an upper or lower population direction before testing.'),('Actual size','The null rejection probability, which may be below the chosen level for a discrete test.'),('Critical region','All statistic values for which the selected test rejects the null.')],
[('Paired difference','One consistently defined change, such as second minus first, for each independent pair.'),('Median difference','The median of the difference population; not generally the difference of marginal medians.'),('Continuity correction','Moving an inclusive integer boundary half a unit when approximating it by continuous area.'),('Binomial reference','The null sign-count distribution with success probability one half.'),('Normal approximation','A large-sample reference for the individual count, with variance distinct from SD.')],
[('Absolute deviation','The size of a deviation before attaching its sign to a rank.'),('Positive rank sum',r'$P$, the sum of ranks belonging to positive deviations.'),('Negative rank sum',r'$Q$, the sum of ranks belonging to negative deviations.'),('Folded minimum',r'$T=\min(P,Q)$, which must not be mistaken for the signed direction.'),('Inclusive critical value','A tabulated boundary whose equality is included in rejection, in the correct tail.')],
[('Independent pairs','Different pairs are independent, while the two readings within each pair are linked.'),('Symmetric differences','The symmetry assumption applies to the population of differences.'),('Restored sign','The original sign attached after ranking all absolute differences together.'),('Direction convention','A fixed first/second subtraction used throughout hypotheses and calculations.'),('Matched-pairs signed-rank','The one-sample Wilcoxon signed-rank method applied to within-pair differences.')],
[('Individual rank sum',r'$P$ or $Q$, rather than their folded minimum.'),('Null moment','The expectation or variance of a statistic under the null model.'),('Corrected boundary','The half-unit endpoint that includes the entire observed integer.'),('Signed standardised value','The corrected boundary minus its null mean, divided by its SD.'),('Inverse rejection problem','Solving for an integer statistic using an unrounded normal critical comparison.')],
[('Pooled rank','An order position in the combined independent samples.'),('Selected sample','The smaller group used for the MF19 row/block; choose A for an equal-size named check.'),('Reversed rank',r'The same observation receives rank $N+1-r$ when the order is reversed.'),('Rank-sum statistic',r'$W=\min\{R_m,m(m+n+1)-R_m\}$.'),('Common-shape location model','Comparable population shapes permit interpreting a rank shift as a median shift.')],
[('Raw rank sum',r'$R_m$, the selected sample sum before any folding or reflection.'),('Smaller-group alternative','The direction of the selected group implied by the original population claim.'),('Finite-population ranks','The selected ranks are sampled without replacement from the combined ordering.'),('Null variance','The variance of the individual rank sum, not its standard deviation.'),('Directional p-value','The specified tail even when the observed shift is in the opposite direction.')],
[('Information retained','Signs retain direction; signed ranks also retain magnitude order.'),('Statistical power','The probability a procedure detects a specified false null under its assumptions.'),('Order effect','Practice, fatigue or carryover associated with which condition comes first.'),('Counterbalancing','Varying the order of conditions to address an order-related confounder.'),('Contextual inference','An evidence statement about the population claim, with its design and model limits.')],
[('Method selection','Choosing a procedure from the population target, design and assumptions.'),('Reference check','Selecting the right exact table or individual-statistic normal approximation.'),('Direction check','Ensuring small or large ranks support the stated alternative.'),('Model condition','Independence, continuity, symmetry and comparable shapes where required.'),('Complete test','Hypotheses, statistic, reference, comparison, contextual conclusion and conditions.')]]
METHODS=[
'Identify the population target and whether observations are single, paired or independent. Check continuity, symmetry and comparable shapes where required. Select a sign or Wilcoxon procedure before calculating.',
'State the median hypotheses, compare each observation with the null median, count positive signs, use the correct inclusive binomial tail and compare its full p-value with the level.',
'Form one consistent difference per pair. Use exact binomial signs for small samples or the appropriate normal count reference, with an outward half-unit boundary for the required inclusive tail.',
'Subtract the null median, rank all absolute deviations, restore signs and total P and Q. Check their sum, choose the directional rank sum and compare inclusively with the correct MF19 entry.',
'Form within-pair differences consistently, check continuity and symmetric differences, rank their absolute sizes, restore signs and carry out the signed-rank test on those differences.',
'Use the MF19 moments of an individual rank sum, correct its observed integer in the requested tail, standardise with the SD and compare the p-value. For a cutoff, check the two adjacent integers.',
'Rank both independent samples together, select the smaller group, check the combined rank total and reverse that same group if needed. Use the correct directional statistic and MF19 row/column.',
'Use the smaller group’s raw rank sum and its null mean/variance. Translate the original claim to that group, apply the correct half-unit boundary and calculate the specified normal tail.',
'Apply each valid method separately under its own assumptions. Compare the information used, avoid posterior-probability claims and evaluate order effects, causality and location interpretations.',
'Identify the target and design; state population hypotheses; choose exact or approximate reference; show sign/rank working, conditions, direction, comparison and a qualified contextual conclusion.']
REVISION=[
r'''## Choose from the target and design
A sign test uses directions and does not require symmetry. Signed-rank also uses the ordering of absolute deviations and requires symmetry. For paired data, analyse within-pair differences. Independent samples require pooled ranks for rank-sum, with the Cambridge assumptions and comparable shapes for a median-shift interpretation.
**Illustration.** A symmetric population need not be normal. Small-sample non-normality alone does not rule out a valid signed-rank test.
**Check.** Independence of pairs does not mean independence of the two readings within each pair.''',
r'''## A median becomes a binomial count
$$S\sim B\left(n,\frac12\right)\quad\text{under }H_0.$$
For an increase use the upper inclusive tail; for a decrease use the lower inclusive tail. Double the smaller tail only for a two-sided claim, capped at one.
**Example shown below.** Twelve observations give ten positive signs. The upper-tail p-value is $\frac{79}{4096}\approx0.0193$. Reject a 5% increase test. The critical region includes $S\geq10$.
**Check.** A point probability is not a tail probability.''',
r'''## One difference per pair; one boundary per tail
Define $D=\text{second}-\text{first}$. The median of $D$ need not equal the difference of the two original medians. Under the null,
$$\mu=\frac n2,\quad \sigma^2=\frac n4,\quad P(S\geq s)\approx P(Y>s-0.5),\quad P(S\leq s)\approx P(Y<s+0.5).$$
**Example shown below.** For $n=40$, $s=27$, use mean 20, variance 10 and upper boundary 26.5. The upper-tail p-value is about 0.0199; reject at 5%.
**Check.** Symmetry of the paired differences is not required for the sign test.''',
r'''## Rank sizes, then restore signs
$$P+Q=\frac{n(n+1)}2,\qquad T=\min(P,Q).$$
Rank every absolute deviation together. For an increase use a small $Q$; for a decrease use a small $P$. Use $T$ for a two-sided comparison and the correct MF19 column. Equality with a critical value is included in rejection.
**Example shown below.** Eight deviations give $P=29$, $Q=7$. For a 5% increase test the critical value is 5. Since $Q=7>5$, do not reject.
**Check.** The smaller sum is not enough to establish the direction of an effect.''',
r'''## Signed-rank is applied to the differences
Use independent pairs and a continuous symmetric population of within-pair differences. Rank absolute differences, restore signs and retain the same subtraction order throughout the hypotheses and conclusion.
**Example shown below.** Ten pairs give $P=45$, $Q=10$, with total 55. For a 5% increase test the critical value is 10. Reject at equality because the relevant negative-rank sum is $Q=10$.
**Check.** Do not rank the two original columns as independent samples.''',
r'''## Approximate the individual rank sum
$$P\approx N\left(\frac{n(n+1)}4,\frac{n(n+1)(2n+1)}{24}\right).$$
Use $P$ or $Q$, not the folded minimum $T$. Include the observed integer with a half-unit correction and use the requested direction even if its probability exceeds one half.
**Example shown below.** With $n=30$, $P=330$, the mean is 232.5 and variance 2363.75. Use the upper boundary 329.5. The p-value is about 0.0230, giving rejection at 5%.
**Check.** For a two-sided test double the smaller corrected tail, capped at one.''',
r'''## Pool ranks and keep the sample identity
Choose the smaller sample, of size $m$, with the other of size $n$. Reversing each selected rank gives
$$m(m+n+1)-R_m,\qquad W=\min\{R_m,m(m+n+1)-R_m\}.$$
**Example shown below.** Group A has ranks 3, 5, 8, 9 among nine combined observations. Thus $R_m=25$, the reversed sum is $4(10)-25=15$, and $W=15$. The other group’s rank sum is 20, not 15. The 5% one-tailed critical value is 12, so do not reject the greater-median claim.
**Check.** Under a directional claim use the orientation supporting that claim.''',
r'''## Use the selected raw rank sum
$$R_m\approx N\left(\frac{m(m+n+1)}2,\frac{mn(m+n+1)}{12}\right).$$
If the smaller group is B, translate the original claim to B before selecting the tail. Approximate $R_m$, not folded $W$.
**Example shown below.** With $m=12$, $n=15$, $R_m=205$, the mean is 168 and variance 420. The upper boundary is 204.5. The p-value is about 0.0375; reject at 5%.
**Check.** Divide by the standard deviation, not the variance.''',
r'''## Compare information and judge the design
Signs retain direction only. Signed ranks also retain the ordering of absolute deviations; pooled ranks retain relative group ordering. Valid methods need not make identical decisions on the same sample.
**Illustration shown below.** If a largest-magnitude observation becomes still larger without changing sign, its sign and rank remain unchanged. The sign and signed-rank statistics are unchanged, while a mean-based statistic may change.
**Check.** Non-rejection is not proof. Significance alone does not remove order effects, establish causation or prove a pure median shift for different population shapes.''',
r'''## Plan and check the full analysis
Choose the method from the target, matching and distribution conditions. State population hypotheses. Calculate signs or pooled/signed ranks; select the correct exact MF19 entry or an individual-statistic normal model; show a justified directional comparison and conclude in context.
**Illustration shown below.** Nine combined ranks reverse by $r\mapsto10-r$. Four selected ranks 3, 5, 8, 9 sum to 25 and reverse to $4(10)-25=15$. Subtracting from the total 45 gives the other group’s sum 20 instead. Retain the same selected group and the original alternative.
**Check.** Cambridge examination questions here have no tied ranks, zero differences or observations equal to the null median.''']
REVISION_CHECKS=[
'Check target, independence, matching, continuity and the relevant symmetry/comparable-shape assumptions.',
'Check the positive count and the full inclusive tail. Double only for a two-sided test; use an actual rejection region with size at most the stated level.',
'Check the subtraction order, independent pairs and the plus/minus half-unit boundary. Do not assume a median difference equals a difference of medians.',
'Check every absolute rank, restore the original signs and verify P + Q. Compare the rank sum in the claimed direction with the correct MF19 column.',
'Check one within-pair difference per unit and symmetry of the difference population. Include equality at the critical boundary.',
'Check the moments of individual P or Q, use SD and an inclusive half-unit boundary, and retain the signed direction of the alternative.',
'Check combined ranking, the smaller sample, the common rank total and reversal of that same sample. Do not substitute the other group’s sum.',
'Check the selected sample’s identity, its translated alternative, raw R_m moments and outward inclusive continuity correction.',
'Check the assumptions of each proposed method and distinguish population evidence from proof, causation or a posterior probability.',
'Check method, design, target, hypotheses, statistic, reference, assumptions, direction, precision and contextual conclusion.']
REVISION_TIPS=[
'Symmetry is a requirement for the Cambridge Wilcoxon methods, not for a sign test.',
'Choose the direction from the alternative before calculating any probability.',
'An inclusive integer tail includes the complete observed unit interval.',
'A small rank sum in the opposite direction cannot support the stated alternative.',
'The symmetry assumption belongs to the population of within-pair differences.',
'For an inverse cutoff, keep the normal critical value unrounded and check the adjacent integer.',
'Reverse the order of the selected sample’s ranks, not its group membership.',
'If A is claimed greater and B is the smaller sample, the selected B alternative is lower.',
'A more informative test need not reject on every sample for which another valid test rejects.',
'State which population parameter is being tested and what the design permits you to conclude.']
FIGURES=['symmetric_shape','sign_upper_12','sign_cc_upper','signed_ranks','matched_ranks','signed_normal_upper','pooled_ranks','rank_normal_upper','sign_outlier','rank_reversal']
for i,stem in enumerate(FIGURES):REVISION[i]+='\n\n'+next('![Revision illustration]('+r['source']+')'for r in MANIFEST['illustrations']if Path(r['source']).stem==stem)
bridge='Recall population hypotheses, significance levels, binomial tails and normal standardisation. Here use signs or ranks under the stated sampling assumptions. Unless another precision is requested, enter exact values or 3 significant figures; consistent MF19 normal-table calculations are accepted. Named normal fields use positive sign count S, positive rank sum P or the selected smaller-group raw R_m, as labelled.'
notation=re.search(r'^Use \$S\$.*$',text,re.M)[0]
PARSED[0]['main']='### Before you begin\n\n'+bridge+'\n\n'+notation+'\n\n'+PARSED[0]['main']
PARSED[-1]['main']+='\n\n### Why does reversing ranks keep the same group?\n\nFor four selected observations among nine, ranks $3,5,8,9$ sum to $25$. Reversing the order gives ranks $7,5,2,1$, sum $15$. The other group sums to $20$: it is a different quantity.\n\n'+next('![The same four observations under reversed ranks]('+r['source']+')'for r in MANIFEST['illustrations']if Path(r['source']).stem=='rank_reversal')
PARSED[-1]['main']+='\n\n### Chapter formula reference\n\n'+text.split('## Revision Sheet',1)[1].split('## Teacher solutions',1)[0]
CONFIG=dict(updatedOn='2026-12-07',preservePreamble=True,preserveInsetTail=True,name='nonparam',edition='v1',prefix='fs-nonparam-v1',code='FS-NP-V2',title='Non-parametric tests',courseKey='maths4u-9231-statistics',source=SOURCE,base=BASE,parsed=PARSED,cells=CELLS,stops=STOPS,variants=VARIANTS,checks=CHECKS,hints=STOP_HINTS,hint=hint,images=IMAGES,workedParser=worked_review,ids=IDS,keys=KEYS,descriptions=DESCRIPTIONS,headings=HEADINGS,terms=TERMS,revision=REVISION,revisionChecks=REVISION_CHECKS,mistakes=[['Do not interpret non-rejection as proof.','Use the direction of the stated alternative.','Do not confuse a variance with a standard deviation.']for _ in range(10)],prerequisites=[bridge]*10,methods=METHODS)

if __name__=='__main__':
 assert (len(PARSED),len(CELLS),len(STOPS),len(VARIANTS))==(10,86,10,60)
 # The separate verifier checks the original input and printed answer appendix.
 from verify_fs_nonparam_owner import verify_source
 source_report=verify_source(globals())
 report=build(CONFIG);report.update(independentFreshChecks=FRESH_LEDGER,sourceErrata=ERRATA,diagrams=MANIFEST['illustrations'],**source_report)
 study=json.loads((OUT/'nonparam-study-v1.json').read_text(encoding='utf8'))
 # The nested two-sided expression exceeds a phone's table cell. Define its
 # smaller sign count explicitly on a separate line; the probability is unchanged.
 wide=r'\min\{1,2P(S\leq\min(s,n-s))\}'
 readable=r'\begin{gathered}q=\min(s,n-s)\\p=\min\{1,2P(S\leq q)\}\end{gathered}'
 hits=0
 for lid in IDS:
  for sec in study[lid]['sections']:
   for b in sec['blocks']:
    if b.get('kind')=='text'and wide in b.get('html',''):
     hits+=b['html'].count(wide);b['html']=b['html'].replace(wide,readable)
 assert hits==1
 for i,lid in enumerate(IDS):study[lid]['revision']['examTip']=md(REVISION_TIPS[i])
 writejson('nonparam-study-v1.json',compact(study));writejson('nonparam-learning-v1-verification.json',report)
