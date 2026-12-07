"""Independent source comparison: printed appendix, original counts and MF19."""
import re
def verify_source(c):
 S=c['S'];V=c['V'];num=c['num'];Q=S.Rational
 worked=[];exercises=[];numerical=[];reasoning=[];table_cells=0
 def close(label,a,b,tol=None):
  tol=tol or max(1e-7,abs(float(b))*5e-6)
  V(label,a,b,tol)
 def fixture(n,key,values):
  label=c['tag'](n,key)
  if not(isinstance(key,str)and key.startswith('w')):
   fields={f['key']:f for f in c['CELLS'][n,key]}
   for name,value in values.items():close(label+' '+name,S.sympify(fields[name]['expected'].replace('^','**')),value)
  if isinstance(key,str)and key.startswith('w'):worked.append(label)
  else:exercises.append(label);numerical.append(label)
 def manual(n,key,reason):
  label=c['tag'](n,key);reasoning.append(dict(id=label,review=reason))
  (worked if isinstance(key,str)and key.startswith('w')else exercises).append(label)
 for (n,key),m in c['MODELS'].items():
  label=c['tag'](n,key);q=c['question'](n,key);sol=q['solution']
  c['validate_model'](m,'source '+label)
  values=re.search(r'\\chi\^2=(\d+(?:\.\d+)?)',sol);assert values,label
  close(label+' printed statistic',m['statistic'],values[1])
  critical=re.search(r'\\chi\^2_\{(\d+(?:\.\d+)?),(\d+)\}=(\d+(?:\.\d+)?)',sol)
  if critical:
   close(label+' stated cumulative column',1-m['alpha'],critical[1],1e-10)
   assert int(critical[2])==m['df'],label
   close(label+' MF19 cutoff',c['chicrit'](m['alpha'],m['df']),critical[3],.005)
  tables=c['tables'](sol)
  if m['kind']=='gof':
   t=[t for t in tables if'O'in t[0]and'E'in t[0]][-1];oi=t[0].index('O');ei=t[0].index('E');ci=next((j for j,s in enumerate(t[0])if s=='Contribution'),None)
   assert len(t)-1==len(m['E']),label
   for i,row in enumerate(t[1:]):
    close(label+' observed final '+str(i),m['O'][i],row[oi],1e-10);close(label+' expected final '+str(i),m['E'][i],row[ei]);table_cells+=1
    if ci is not None:close(label+' contribution '+str(i),m['contributions'][i],row[ci])
  else:
   original=c['tables'](q['prompt'])[0]
   for row in original[1:-1]:assert sum(map(int,row[1:-1]))==int(row[-1]),label
   for j,margin in enumerate(original[-1][1:]):assert sum(int(r[j+1])for r in original[1:-1])==int(margin),label
   t=[t for t in tables if t[0][-1]=='Total'][-1];rows=[r for r in t[1:]if r[0]!='Total']
   assert len(rows)==len(m['E']),label
   for i,row in enumerate(rows):
    assert len(row)-2==len(m['E'][i]),label
    for j,value in enumerate(row[1:-1]):close(label+' expected final '+str((i,j)),m['E'][i][j],value);table_cells+=1
  reject=num(m['statistic'])>float(c['chicrit'](m['alpha'],m['df']))
  assert ('Do not reject'not in sol)if reject else('Do not reject'in sol),label
  (worked if isinstance(key,str)and key.startswith('w')else exercises).append(label)
  if not(isinstance(key,str)and key.startswith('w')):numerical.append(label)
 # Numeric source exercises outside a full model, with literal independent oracles.
 fixtures={
 (1,'yt2'):{'c1':3.5,'c2':81/28,'c3':1/7,'statistic':183/28},
 (1,1):{'e1':40,'e2':60,'e3':80},(1,4):{'df':4},
 (2,'yt1'):{'groups':4,'df':3},(2,'yt2'):{'df':2},(2,2):{'expected':10.5306034687422},(2,3):{'df':0},(2,4):{'df':4},(2,5):{'combined':4.9},
 (3,4):{'expected':11.59353},(3,5):{'expected':18.984375},
 (4,4):{'estimate':.4,'df':4},(4,5):{'estimate':.4,'expected':19.44},(4,6):{'df':3},
 (5,3):{'e1':12,'e2':36,'e3':48},(5,6):{'boundary':19.5},
 (6,4):{'middle':136.537898427417,'tail':4.55002638963584},(6,5):{'df':4},
 (7,'yt2'):{'df':6},(7,3):{'e11':8,'e12':6,'e13':10,'e21':12,'e22':9,'e23':15},(7,6):{'df':1},
 (8,'yt2'):{'rows':3,'cols':3,'df':4},(8,3):{'df':0},
 (9,'yt1'):{'multiplier':3},(9,1):{},(9,2):{'multiplier':6},(9,3):{'c1':6,'c2':6},(9,6):{'original':1.2,'tripled':3.6},
 (10,11):{'df':2,'multiplier':3},(10,12):{'df':4}}
 for (n,k),values in fixtures.items():fixture(n,k,values)
 for n,k,x,df in [(9,'yt2',6.2,2),(10,12,11,4)]:
  probability=float(c['chisurvival'](x,df));assert .025<probability<.05
  fields={f['key']:f for f in c['CELLS'][n,k]};assert fields['p']['expected']=='(1/40,1/20)'
  if(n,k)not in fixtures:fixture(n,k,{})
 for n,key,reason in [
 (1,2,'Theoretical expected counts may be fractional; actual observation counts are non-negative integers.'),
 (1,5,'Expand each square under positive expectations; both total constraints reduce the linear terms to minus N.'),
 (5,4,'Positive observations outside zero-probability support contradict the model or signal data problems; division by zero is undefined.'),
 (6,6,'A normal model has both unbounded tails; a finite observed range does not truncate it.'),
 (7,4,'The chi-squared evidence depends on actual count scale, not percentages alone.'),
 (8,5,'Selecting mergers to force significance changes the intended error properties.'),
 (9,5,'Association without a suitable causal design does not establish causation.')]:manual(n,key,reason)
 # Worked numerical arguments not represented by a full frequency model.
 numeric_worked={(1,'w3'):(Q(3),Q(6,5)),(1,'w4'):(5,9.236,11.07),(2,'w3'):(Q(13,3),Q(9,7)),(2,'w4'):(2,5.991),(3,'w4'):(0,.4,.216),(5,'w4'):(3.95,4.45),(6,'w4'):(50.35,44.5,49.5,54.5),(7,'w3'):(13,16,17,22,21,4),(7,'w4'):(18,),(9,'w2'):(4,10.8),(9,'w3'):(.025,.05)}
 calculations={
 (1,'w3'):[Q((18-12)**2,12),Q((36-30)**2,30)],(1,'w4'):[6-1,c['chicrit'](.1,5),c['chicrit'](.05,5)],
 (2,'w3'):[Q((2-3)**2,3)+Q((8-4)**2,4),Q((10-7)**2,7)],(2,'w4'):[5-1-2,c['chicrit'](.05,2)],
 (3,'w4'):[0,Q(2,5),Q(3,5)**3],(5,'w4'):[Q(4)-Q(1,20),Q(44,10)+Q(1,20)],
 (6,'w4'):[Q(8*42+32*47+45*52+15*57,100),Q(89,2),Q(99,2),Q(109,2)],
 (7,'w3'):[40-12-15,50-16-18,45-12-16,55-15-18,60-(45-12-16)-(55-15-18),4],
 (7,'w4'):[Q(48*75,200)],(9,'w2'):[int(c['mp'].floor(c['chicrit'](.01,2)/c['mp'].mpf('2.7')))+1,Q(27,10)*4],
 (9,'w3'):[.025,.05]}
 for (n,k),values in numeric_worked.items():
  for i,(actual,expected)in enumerate(zip(calculations[n,k],values)):close(c['tag'](n,k)+' independently calculated '+str(i),actual,expected,.005 if(n,k)in[(1,'w4'),(2,'w4')]else 1e-10)
  fixture(n,k,{})
 manual(4,'w4','A Poisson rate estimated from these same data costs one extra degree of freedom; a pre-specified rate does not.')
 manual(8,'w4','A one-cell-only merger destroys consistent row/column categories; complete categories must be merged.')
 # Independently enumerate the valid maximal partitions, rather than enforce one arbitrary key.
 expected=[2,4,35,28,3,8];valid=[]
 for mask in range(1<<5):
  groups=[];current=expected[0]
  for i in range(5):
   if mask&(1<<i):groups.append(current);current=expected[i+1]
   else:current+=expected[i+1]
  groups.append(current)
  if min(groups)>=5:valid.append(tuple(groups))
 best=[g for g in valid if len(g)==max(map(len,valid))]
 assert set(best)=={(6,35,28,11),(6,35,31,8)}
 m=c['MODELS'][7,5];maximum=max(v for r in m['contributions']for v in r)
 assert [(i,j)for i,r in enumerate(m['contributions'])for j,v in enumerate(r)if v==maximum]==[(0,1),(1,1)]
 assert m['O'][0][1]-m['E'][0][1]==8 and m['O'][1][1]-m['E'][1][1]==-8
 assert c['chicrit'](.1,5)<10.1<c['chicrit'](.05,5)
 assert .025<float(c['chisurvival'](10.8,4))<.05
 # Printed MF19 chi-squared reference entries, not copied from generated grading keys.
 reference={1:[2.706,3.841,6.635],2:[4.605,5.991,9.210],3:[6.251,7.815,11.34],4:[7.779,9.488,13.28],5:[9.236,11.07,15.09],6:[10.64,12.59,16.81]}
 for df,values in reference.items():
  for alpha,value in zip([.1,.05,.01],values):close('MF19 df '+str(df)+' alpha '+str(alpha),c['chicrit'](alpha,df),value,.005)
 for df,value in [(2,7.378),(4,11.14)]:close('MF19 0.975 df '+str(df),c['chicrit'](.025,df),value,.005)
 assert len(set(worked))==len(worked)==39,(len(worked),worked)
 assert len(set(exercises))==len(exercises)==86,(len(exercises),exercises)
 assert len(numerical)==79,len(numerical)
 return dict(independentlyVerifiedWorkedExamples=sorted(worked),independentlyVerifiedSourceExercises=sorted(exercises),numericalSourceExercises=sorted(numerical),manuallyReviewedReasoning=reasoning,sourceExpectedCellsCompared=table_cells,mf19ReferenceQuantiles=20)
