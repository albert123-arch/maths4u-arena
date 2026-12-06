"""Independent reference checks against every owner inference solution.

Numerical fixtures are transcribed from the supplied solution appendix; contextual
reasoning is explicitly distinguished from automated numerical re-calculation.
"""
def verify_source(c):
 S,V=c['S'],c['V'];stat,sums,data=c['stat'],c['sums'],c['data'];one,pool,normal=c['one'],c['pool'],c['normal'];result,interval=c['result'],c['interval'];phi,zcrit,tcrit=c['phi'],c['zcrit'],c['tcrit'];Q=S.Rational
 worked=[];reasoning=[];numerical=[];source=[]
 def close(tag,actual,expected,tol=None):
  V(tag,actual,expected,tol or max(1e-6,abs(float(expected))*5e-6))
 def w(tag,*pairs):
  for j,pair in enumerate(pairs):close('owner '+tag+' '+str(j+1),*pair)
  worked.append(tag)
 def test(tag,m,null,tail,alpha,statistic,variance=None):
  z,critical,reject=result(m,null,tail,alpha);pairs=[(z,statistic)]
  if variance is not None:pairs.append((m['variance'],variance))
  w(tag,*pairs)
 def ci(tag,m,confidence,lower,upper,tol=None):
  lo,hi,cr=interval(m,confidence);w(tag,(lo,lower,tol),(hi,upper,tol))
 def manual(tag):worked.append(tag);reasoning.append(tag)
 # Source worked examples, independent data and reference answers.
 A=data([18,20,19,21,17,23]);w('2.1.1',(A['mean'],19.6667),(A['variance'],4.66667),(S.sqrt(A['variance']/6),.881917))
 A=sums(12,438,16182);w('2.1.2',(A['mean'],36.5),(A['variance'],17.7273),(S.sqrt(A['variance']),4.21038))
 w('2.1.3',(1-phi('1.5'),.0668072));w('2.1.4',(phi('-1.6'),.0547993))
 manual('2.2.1');test('2.2.2',normal(stat(25,'49.1',4),known=True),50,'left',.05,-2.25)
 w('2.2.3',(2*(1-phi('1.78')),.075076))
 w('2.3.1',(tcrit('.95',9),1.833,.00051),(-tcrit('.99',5),-3.365,.00051),(tcrit('.975',12),2.179,.00051))
 test('2.3.2',one(data(['19.4','19.6','19.8','19.2',20,'19.7','19.5','19.6'])),20,'left',.05,-4.6188,.06)
 test('2.3.3',one(sums(10,514,26502)),50,'two',.05,1.46314,9.15556)
 w('2.3.4',(40+S.Float(str(tcrit('.95',8)))*S.Rational(5,3),43.0992))
 m=pool(data([18,19,21,20,22]),data([23,19,20,24,21,22,25]));w('2.4.1',(m['variance'],3.8))
 m=pool(sums(8,72,676),sums(10,110,1264));w('2.4.2',(m['variance'],5.125),(m['df'],16))
 w('2.4.3',((14*Q(15,2)-5*Q(24,5))/9,9))
 test('2.5.1',pool(data([16,17,19,20,18,21]),data([14,16,13,17,15,18,16])),0,'right',.05,2.94202,3.2013)
 test('2.5.2',pool(stat(8,'28.4','5.2'),stat(12,'30.1','7.3')),0,'two',.05,-1.46275,6.48333)
 test('2.5.3',pool(sums(6,312,16284),sums(9,414,19134)),4,'right',.05,1.11714,11.5385)
 m=pool(stat(7,0,9),stat(11,40,16));w('2.5.4',(m['variance'],13.375),(40+S.Float(str(tcrit('.95',16)))*m['se'],43.0871))
 test('2.6.1',one(data([4,2,-1,5,0,4,6,3]),True),0,'right',.05,3.36514,5.83929)
 test('2.6.2',one(data([4,5,-1,3,8,2,7,4]),True),2,'right',.05,2,8)
 test('2.6.3',one(sums(6,8,20),True),0,'two',.05,2.39046,1.86667);manual('2.6.4')
 test('2.7.1',normal(stat(8,28,9),stat(12,24,16),True),0,'right',.05,2.55117)
 test('2.7.2',normal(stat(64,'42.8',36),stat(50,'45.5',49)),0,'left',.05,-2.17396)
 m=normal(stat(80,'16.1',9),stat(60,'14.8',16));z,cr,reject=result(m);w('2.7.3',(z,2.11119),(2*(1-phi(str(S.N(z,30)))),.0347556))
 ci('2.8.1',one(data(['12.4','11.6','13.8','12.1',14,'13.2','11.9'])),.95,11.833,13.5956)
 ci('2.8.2',normal(stat(25,'83.4',16),known=True),.9,82.0841,84.7159)
 ci('2.8.3',one(stat(9,53,16)),.95,49.9253,56.0747)
 ci('2.9.1',pool(stat(8,24,4),stat(10,'21.5',9)),.95,-.124587,5.12459)
 ci('2.9.2',normal(stat(64,'52.8',36),stat(81,'50.1',25)),.9,1.16478,4.23522)
 ci('2.9.3',one(data([1,2,3,1,-1,3,2,0]),True),.95,.197978,2.55202)
 w('2.9.4',(-Q(-12,10),1.2),(-Q(-47,10),4.7))
 se=Q(14804,10000)/S.Float(str(zcrit('.95')));m=normal(stat(1,'8.5',se**2),known=True);ci('2.10.1',m,.99,6.18175,10.8182,.0001)
 se=Q(180973,100000)/S.Float(str(tcrit('.975',9)));w('2.10.2',(10*se**2,6.4,.0001))
 w('2.10.3',(int(c['mp'].ceil((zcrit('.975')*8/c['mp'].mpf('1.5'))**2)),110))
 m=one(data([4,5,-1,3,8,2,7,4]),True);lo,hi,cr=interval(m,.95);w('2.10.4',(result(m,2,'right')[0],2),(lo,1.63538),(hi,6.36462))
 manual('2.11.1');manual('2.11.2')
 m=one(data([3,2,3,1,3,2,2,3]),True);bad=pool(data([43,47,33,61,45,54,38,58]),data([40,45,30,60,42,52,36,55]))
 w('2.11.3',(result(m,0,'right')[0],9.02863),(result(bad,0,'right')[0],.479146))
 ci('2.12.1',one(data([2,1,-1,3,2,1,3,1]),True),.95,.405392,2.59461)
 ci('2.12.2',pool(sums(7,168,4104),sums(9,189,4029)),.9,.274485,5.72551)
 ci('2.12.3',normal(stat(80,'14.4',16),stat(64,'13.2',25)),.95,-.306274,2.70627)
 # The source appendix is the separate numeric oracle, not the generated field key.
 fixtures={
 (1,'yt1'):{'mean':9,'variance':2.5,'se':.707107},
 (1,'yt2'):{'variance':27.5,'se':1.58114},
 (1,1):{'mean':32.4286,'variance':7.95238},(1,2):{'ss':160,'variance':11.4286},
 (1,3):{'total':160,'squares':1451},(1,4):{'variance':.64,'z':1.5,'probability':.0668072},(1,5):{'mean':80,'se':1.5},(1,6):{'divisor':9},
 (2,'yt1'):{'cumulative':.995,'lower':-2.576,'upper':2.576},(2,'yt2'):{'statistic':2.8,'se':1.5},
 (2,1):{'lower':-1.645,'upper':1.645},(2,2):{'critical':-1.960},(2,3):{'p':.034006},(2,4):{'statistic':-1.2,'se':1},
 (3,'yt1'):{'statistic':2.38118,'variance':4,'df':6},(3,'yt2'):{'statistic':-1.94145,'variance':2.16667,'df':5},
 (3,1):{'upper_a':2.201,'lower_b':-2.896,'upper_b':2.896},(3,2):{'statistic':.423659,'variance':2.78571},(3,3):{'statistic':-3.1921,'variance':5.27778},
 (3,5):{'lower':(9.869,.00051),'upper':(14.131,.00051)},
 (4,'yt1'):{'pooled':11.8},(4,'yt2'):{'pooled':4.85714,'df':14},(4,1):{'pooled':19.5,'sd':4.41588},
 (4,2):{'pooled':3.05556},(4,3):{'pooled':46/7,'df':14},(4,4):{'variance_y':7},(4,5):{'pooled':12.5},
 (5,'yt1'):{'variance':2.27143,'statistic':2.36992,'df':14},(5,'yt2'):{'variance':5.78571,'statistic':-1.44914},
 (5,1):{'variance':3.05556,'statistic':-2.36189},(5,2):{'variance':5.26562,'statistic':1.28621},(5,3):{'variance':10.8571,'statistic':1.20443},
 (5,4):{'df':18,'lower':-2.101,'upper':2.101},(5,5):{'boundary':17.6757},
 (6,'yt1'):{'variance':3.5,'statistic':1.96396},(6,'yt2'):{'variance':4.4,'statistic':-1.20605},
 (6,1):{'variance':1.2381,'statistic':4.0762},(6,2):{'variance':2.57143,'statistic':2.64575},(6,3):{'variance':5,'statistic':2.32379},
 (6,4):{'df':8,'critical':-2.896},(6,5):{'total':16,'squares':56,'mean':2,'variance':24/7},
 (7,'yt1'):{'se':.957031,'statistic':-2.0898},(7,'yt2'):{'se':2.08167,'statistic':1.44115},
 (7,1):{'se':1.8071,'statistic':-1.66011},(7,2):{'se':1.41421,'statistic':1.41421},(7,3):{'p':.030054,'boundary':3.0054},(7,4):{'multiplier':1},(7,5):{'lower':45.6141,'upper':48.3859},
 (8,'yt1'):{'lower':14.0603,'upper':16.7397,'df':7},(8,'yt2'):{'lower':74.3901,'upper':77.6099},
 (8,1):{'lower':47.5367,'upper':51.4633},(8,2):{'lower':20.0799,'upper':22.3201},(8,3):{'lower':31.76,'upper':33.44},
 (8,5):{'df':11,'ninety':1.796,'ninety_five':2.201,'ninety_nine':3.106},(8,6):{'df':6,'critical':2.447},
 (9,'yt1'):{'lower':-.868085,'upper':3.26808},(9,'yt2'):{'lower':.327958,'upper':3.67204},
 (9,1):{'lower':.2064,'upper':7.1936},(9,2):{'lower':-.386106,'upper':2.78611},(9,3):{'lower':-.466758,'upper':3.46676},
 (9,4):{'lower':-2.8,'upper':1.6},(9,5):{'lower':1.61515,'upper':3.98485},
 (10,'yt1'):{'midpoint':13,'se':(1,.00005),'lower':(11.355,.0002),'upper':(14.645,.0002)},
 (10,'yt2'):{'mean':11,'variance':(9,.0001)},(10,1):{'lower':(25.25,.005),'upper':(28.75,.005)},(10,2):{'se':.866025,'lower':27.3103,'upper':32.6897},(10,3):{'n':116},(10,6):{'p':.0375255,'confidence':96.2474},
 (11,'yt2'):{'df':5},(11,4):{'lost':2},
 (12,'yt1'):{'statistic':1.75,'variance':1.44,'lower':5.95618,'upper':7.44382},
 (12,'yt2'):{'se':1.34495,'statistic':1.48704},
 (12,1):{'variance':3.98214,'statistic':3.36628,'lower':.706695,'upper':4.04331},
 (12,2):{'variance':7.025,'statistic':1.27264,'lower':-1.06521,'upper':4.26521},
 (12,3):{'statistic':-2.32439,'lower':-4.05508,'upper':-.344924,'reverse_lower':.344924,'reverse_upper':4.05508},
 (12,4):{'estimate':7.97143,'variance':.082381,'lower':7.56923,'upper':8.37362},
 (12,5):{'total':8,'squares':20,'variance':1.86667,'statistic':.597614},
 (12,6):{'mean':24,'variance':(4,.0001),'lower':22.9631,'upper':25.0369},
 (12,7):{'statistic':1.71868,'p':.0856734,'boundary':8.56734},
 (12,8):{'pooled':21.0625,'df':16,'boundary':81.8007},
 (12,9):{'sd':(4,.0001)},
 (12,10):{'se':1.12114,'statistic':1.78391,'lower':1.1559,'upper':4.8441},
 (12,12):{'variance':2.44444,'statistic':3.41121,'lower':.575987,'upper':2.97957}
 }
 for (n,key),fields in c['CELLS'].items():
  tag=f'2.{n}-'+('Y'+key[2:]if isinstance(key,str)else'P'+str(key));source.append(tag)
  values=fixtures.get((n,key))
  if values is None:
   assert all(f['type']=='choice'for f in fields),(tag,'Missing numeric fixture')
   reasoning.append(tag);continue
  for k,ref in values.items():
   f=next(f for f in fields if f['key']==k);value=S.sympify(f['expected']);tol=None
   if isinstance(ref,tuple):ref,tol=ref
   if k in ['critical','lower_b','upper_a','upper_b','ninety','ninety_five','ninety_nine']or(n==2 and k in ['lower','upper'])or(n==5 and key==4 and k in ['lower','upper']):tol=.00051
   close('owner '+tag+' '+k,value,ref,tol)
  numerical.append(tag)
 # Cross-check the quantile algorithm against printed MF19 table values.
 rows={5:[1.476,2.015,2.571,3.365],7:[1.415,1.895,2.365,2.998],8:[1.397,1.860,2.306,2.896],10:[1.372,1.812,2.228,2.764],16:[1.337,1.746,2.120,2.583],20:[1.325,1.725,2.086,2.528]}
 for df,row in rows.items():
  for p,reference in zip(['.9','.95','.975','.99'],row):close('MF19 row '+str(df)+' p '+p,tcrit(p,df),reference,.00051)
 assert len(worked)==42 and len(source)==102
 return dict(independentlyVerifiedWorkedExamples=worked,independentlyVerifiedSourceExercises=source,numericalSourceExercises=numerical,manuallyReviewedReasoning=reasoning,mf19ReferenceQuantiles=24)
