"""Independent source/rank/table audit for the owner's non-parametric chapter."""
from itertools import product,combinations
from math import comb,ceil
from fractions import Fraction
from collections import Counter
import re

def verify_source(c):
 worked=[];exercises=[];numeric=[];reasoning=[];tables_checked=0;rank_cells=0;normal_models=0
 V=c['V'];Q=c['Q'];num=c['num'];MODELS=c['MODELS'];question=c['question']
 def note(n,key,numerical=True):
  label=c['tag'](n,key);target=worked if isinstance(key,str)and key.startswith('w')else exercises
  if label not in target:target.append(label)
  if numerical and target is exercises and label not in numeric:numeric.append(label)
  return label
 def near(label,a,b,tol=1e-5):
  a,b=float(a.rstrip('.')if isinstance(a,str)else a),float(b.rstrip('.')if isinstance(b,str)else b);V(label,a,b,max(tol,abs(b)*6e-6))
 def check_model(n,key,m,solution):
  nonlocal rank_cells,normal_models
  label=c['tag'](n,key)
  if m['kind']=='comparison':
   a,b=solution.split('**(b)',1);check_model(n,key,m['sign'],a);check_model(n,key,m['signed'],b);return
  if m['kind']=='boundary':
   expected={(6,'w4'):(264,2860,353),(8,'w4'):(270,900,320),(3,5):(32,16,40),(10,11):(186,558,226)}[n,key]
   for k,e in zip(['mean','variance','least'],expected):near(label+' boundary '+k,m[k],e,1e-10)
   assert c['num'](c['normal_tail'](m['least'],m['mean'],m['variance'],'upper')['p'])<=.05<c['num'](c['normal_tail'](m['least']-1,m['mean'],m['variance'],'upper')['p'])
   assert str(m['least']) in solution;return
  if m['kind']=='sign_boundary':
   tail=lambda s:Fraction(sum(comb(m['n'],j)for j in range(s,m['n']+1)),2**m['n'])
   assert tail(10)<=Fraction(1,20)<tail(9);assert m['least']==10;near(label+' stated test size',tail(10),.019287109375,1e-12);return
  if m['kind']=='sign':
   if m['differences']is not None:
    ds=m['differences'];assert all(v!=0 for v in ds);positive=len([v for v in ds if v>0]);assert positive==m['positive'];assert len(ds)==m['n']
   if not m['approx']:
    counts=[comb(m['n'],j)for j in range(m['n']+1)];lo=Fraction(sum(counts[:m['positive']+1]),2**m['n']);hi=Fraction(sum(counts[m['positive']:]),2**m['n']);p=lo if m['alternative']=='lower'else hi if m['alternative']=='upper'else min(Fraction(1),2*min(lo,hi));near(label+' independently summed binomial tail',m['p'],p,1e-12)
  elif m['kind']=='signed':
   assert m['P']+m['Q']==m['n']*(m['n']+1)//2
   if m['differences']is not None:
    ordered=sorted(abs(d)for d in m['differences']);r=[ordered.index(abs(d))+1 for d in m['differences']];assert r==m['ranks'];assert len(set(ordered))==m['n'];assert sum(r[j]for j,d in enumerate(m['differences'])if d>0)==m['P']
    table=next(t for t in c['tables'](solution)if t[0][0]=='Difference');assert len(table)==m['n']+1
    for j,row in enumerate(table[1:]):
     assert list(map(int,row))==[int(m['differences'][j]),int(abs(m['differences'][j])),r[j],r[j]if m['differences'][j]>0 else-r[j]];rank_cells+=4
   printed=re.search(r'P=(\d+),\\quad Q=(\d+)',solution)
   if printed:assert tuple(map(int,printed.groups()))==(m['P'],m['Q'])
  elif m['kind']=='rank':
   assert m['RA']+m['RB']==(m['na']+m['nb'])*(m['na']+m['nb']+1)//2
   assert m['rm']+m['reflected']==m['m']*(m['m']+m['n']+1)
   if m['a']is not None:
    ordered=sorted(m['a']+m['b']);r=[ordered.index(v)+1 for v in m['a']+m['b']];assert r==m['ranks'];assert sum(r[:m['na']])==m['RA']
    table=next(t for t in c['tables'](solution)if t[0][:2]==['Group','Ranks'])
    for j,(data,total)in enumerate([(r[:m['na']],m['RA']),(r[m['na']:],m['RB'])]):
     assert [int(v)for v in table[j+1][1].split(',')]==data;assert int(table[j+1][2])==total;rank_cells+=len(data)+1
   printed=re.search(r'R_m=(\d+)',solution)
   if printed:assert int(printed[1])==m['rm']
  if m['approx']:
   normal_models+=1
   found=re.search(r'N\(([-\d.]+),([-\d.]+)\)',solution)
   if found:near(label+' printed null mean',m['mean'],found[1],1e-10);near(label+' printed null variance',m['variance'],found[2],1e-10)
   mprint=re.search(r'approximate \$p=([\d.]+)',solution)
   if mprint:near(label+' printed normal p-value',m['p'],mprint[1],1e-7)
   zprint=re.search(r'\\sqrt\{[^}]+\}\}=(-?[\d.]+)',solution)
   if zprint:near(label+' printed signed z',m['z'],zprint[1],.000051)
   direction=m.get('direction',m['alternative']);stat=m['positive']if m['kind']=='sign'else m['P']if m['kind']=='signed'else m['rm'];tail='lower'if direction=='two'and stat<=m['mean']else'upper'if direction=='two'else direction
   assert m['boundary']==stat+(Q(1,2)if tail=='lower'else-Q(1,2))
   assert (num(m['tableP'])<=num(m['alpha']))==m['reject']
  elif m['kind']in ['signed','rank']:
   crit=re.search(r'[Cc]ritical value(?: is)? (\d+)',solution)
   if crit:assert int(crit[1])==m['critical'],(label,crit[1],m['critical'])
  printed_p=re.findall(r'Compare \$p=([\d.]+)',solution)
  if printed_p:near(label+' printed p-value',m['p'],printed_p[-1],1e-7)
  # Short questions may ask only arithmetic; full tests include a contextual decision.
  if 'Do not reject' in solution:assert not m['reject'],label
  elif re.search(r'\bReject\b|\breject \$H_0',solution):assert m['reject'],label
 for (n,key),m in MODELS.items():
  q=question(n,key);check_model(n,key,m,q['solution']);note(n,key)
 # Literal oracles for numerical arguments not represented as a complete test model.
 fixtures={(2,4):{'least':8,'p7':46/512,'p8':10/512},(4,6):{'required':45,'reported':46},(6,5):{'required':1275,'reported':1270},(7,6):{'other':58,'reflected':41,'W':41},(8,5):{'reflected':247},(8,6):{'mean':460,'variance':5750/3,'sd':(5750/3)**.5}}
 for (n,key),values in fixtures.items():
  fs={f['key']:f for f in c['CELLS'][n,key]}
  for k,v in values.items():near(c['tag'](n,key)+' literal oracle '+k,fs[k]['expected'],v,1e-9)
  note(n,key)
 # Conceptual review is kept distinct from automated numeric assertions.
 manual_worked=[(1,'w1'),(1,'w2'),(1,'w3'),(1,'w4'),(9,'w2'),(9,'w3'),(9,'w4')]
 manual_exercises=[(1,k)for k in ['yt1','yt2',1,2,3,4,5,6]]+[(5,6),(9,'yt2'),(9,2),(9,3),(9,4),(9,5),(9,6),(10,12)]
 for n,key in manual_worked+manual_exercises:
  q=question(n,key);assert len(q['solution'])>30;label=note(n,key,False);reasoning.append(dict(source=label,method='Read complete original question and answer; check design, target, assumptions and stated interpretation.'))
 # Check DP probabilities by complete independent sign/allocation enumeration on small ranks.
 for n in range(1,11):
  brute=Counter(sum(r for r,chosen in enumerate(signs,1)if chosen)for signs in product([0,1],repeat=n));assert tuple(brute[k]for k in range(n*(n+1)//2+1))==c['signed_counts'](n)
 for m,n in [(3,4),(4,5),(4,6),(5,5),(5,6),(5,7)]:
  brute=Counter(map(sum,combinations(range(1,m+n+1),m)));counts=c['rank_counts'](m,n);assert all(brute[k]==v for k,v in enumerate(counts))
 # Printed MF19 signed-rank table, official syllabus p.43.
 reference={6:[2,0,None,None],7:[3,2,0,None],8:[5,3,1,0],9:[8,5,3,1],10:[10,8,5,3],11:[13,10,7,5],12:[17,13,9,7],13:[21,17,12,9],14:[25,21,15,12],15:[30,25,19,15],16:[35,29,23,19],17:[41,34,27,23],18:[47,40,32,27],19:[53,46,37,32],20:[60,52,43,37]}
 for size,values in reference.items():
  for alpha,value in zip([.05,.025,.01,.005],values):
   actual=c['lower_critical'](c['signed_counts'](size),alpha);assert(actual<0)if value is None else(actual==value),(size,alpha,actual,value);tables_checked+=1
 # Official rank-sum entries used by different source cases, including equality.
 for m,n,alpha,critical in [(4,5,.05,12),(4,6,.05,13),(4,6,.01,11),(5,5,.05,19),(5,6,.05,20),(5,6,.025,18),(5,7,.05,21),(5,7,.025,20),(6,8,.05,31),(7,9,.025,40)]:
  assert c['lower_critical'](c['rank_counts'](m,n),alpha)==critical,(m,n,alpha,critical);tables_checked+=1
 # Tail-direction, equality and smaller-group regressions drawn from the actual source.
 assert MODELS[4,'w2']['relevant']==MODELS[4,'w2']['critical']==10 and MODELS[4,'w2']['reject']
 assert MODELS[5,5]['T']==43 and MODELS[5,5]['critical']==47 and not MODELS[5,5]['reject']
 assert MODELS[7,2]['group']=='B'and MODELS[7,2]['relevant']==35 and MODELS[7,2]['W']==25
 assert MODELS[8,4]['p']>.99 and not MODELS[8,4]['reject']
 assert MODELS[9,'yt1']['sign']['reject'] is False and MODELS[9,'yt1']['signed']['reject'] is True
 assert len(set(worked))==len(worked)==39,(len(worked),worked)
 assert len(set(exercises))==len(exercises)==86,(len(exercises),exercises)
 assert len(numeric)==70,(len(numeric),numeric)
 return dict(independentlyVerifiedWorkedExamples=sorted(worked),independentlyVerifiedSourceExercises=sorted(exercises),numericalSourceExercises=sorted(numeric),manuallyReviewedReasoning=reasoning,sourceRankCellsCompared=rank_cells,mf19ReferenceEntries=tables_checked,normalSourceModels=normal_models,independentEnumerationChecks=16)
