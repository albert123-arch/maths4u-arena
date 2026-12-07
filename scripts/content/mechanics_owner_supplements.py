# Optional owner diagnostics and three complete marked review tasks.
import re
from mechanics_owner_teaching import numeric,choice,scalar,symbolic_field,pair

def projectiles_diagnostic(convert,source):
 text=(source/'practice/diagnostic.md').read_text(encoding='utf-8');questions=[]
 for line in text.splitlines():
  m=re.match(r'\| (\d+) \| (.*?) \| (.*?) \|',line)
  if m:questions.append((int(m[1]),m[2],m[3]))
 fields=[
 [dict(key='roots',label='Both roots',type='set',expected='{1,3}',mechanics=dict(kind='set',items=[scalar('1','','exact'),scalar('3','','exact')]))],
 [dict(key='interval',label='Allowed values of k',type='set',expected='[2,3]',mechanics=dict(kind='interval',lower=scalar('2','','exact'),upper=scalar('3','','exact'),lowerInclusive=True,upperInclusive=True,variable='k'))],
 [choice('identity','Choose the identity',r'$1+\tan^2\theta$',r'$1-\tan^2\theta$',r'$\tan^2\theta-1$')],
 [choice('identity','Choose the double-angle identity',r'$2\sin\theta\cos\theta$',r'$\sin^2\theta+\cos^2\theta$',r'$\sin\theta\cos\theta$')],
 [numeric('ux','Horizontal component','10*sqrt(3)','m/s'),numeric('uy','Vertical component','10','m/s')],
 [numeric('ux','Horizontal component','8*sqrt(3)','m/s'),numeric('uy','Vertical component','8','m/s')],
 [numeric('speed','Speed','13','m/s')],[numeric('vy','Signed vertical velocity','-2','m/s')],[numeric('time','Landing time','3','s')],[numeric('height','Greatest height','20','m')],[numeric('angle','Acute angle below horizontal in degrees','36.86989764584402','degree','1dp')],[symbolic_field('derivative','Derivative in x','3-x/2',['x'])],[numeric('gradient','Perpendicular gradient','-2/3')],[numeric('speed','New speed','8','m/s')]]
 solutions=[r'$5(t-1)(t-3)=0$, so both roots are $1$ and $3$.',r'$(k-2)(k-3)\leq0$. The upward quadratic is non-positive on $2\leq k\leq3$.',r'Divide $\sin^2\theta+\cos^2\theta=1$ by $\cos^2\theta$ to obtain $\tan^2\theta+1=\sec^2\theta$, where $\cos\theta\ne0$.',r'In $\sin(A+B)=\sin A\cos B+\cos A\sin B$, put $A=B=\theta$.',r'$u_x=20\cos30^\circ=10\sqrt3$ and $u_y=20\sin30^\circ=10$ m/s.',r'The reference is the upward vertical: $u_x=16\sin60^\circ=8\sqrt3$, $u_y=16\cos60^\circ=8$ m/s.',r'$v=\sqrt{12^2+(-5)^2}=13$ m/s.',r'With upwards positive, $v_y=18-10(2)=-2$ m/s.',r'$0=45-5t^2$. Take the positive root $t=3$ s.',r'Use $v_y^2=u_y^2-2gH$ at $v_y=0$: $H=20^2/20=20$ m.',r'$\tan\beta=6/8$ for the acute angle below horizontal, so $\beta\approx36.9^\circ$.',r'Differentiate each term: $dy/dx=3-2x/4=3-x/2$.',r'For finite perpendicular gradients $m_1m_2=-1$, hence $m_2=-2/3$.',r'Energy gives $v^2=12^2-2(10)(4)=64$, so the positive speed is $8$ m/s.']
 assert len(questions)==14
 return [dict(kind='check',id='fm-projectiles-v1-diagnostic-'+str(n),title='Optional prerequisite '+str(n),prompt=convert(q),fields=fields[n-1],hint=convert('Review the prerequisite: '+skill),solution=convert(solutions[n-1]))for n,q,skill in questions]

def projectiles_mixed(convert,source):
 text=(source/'practice/revision.md').read_text(encoding='utf-8');qtext,stext=text.split('## Solutions and marking guidance',1);heads=list(re.finditer(r'^\*\*([1-3])\. (.+?) \[(\d+) marks\]\*\*',qtext,re.M));parts={}
 for m in re.finditer(r'^\*\*([1-3])\(([a-c])\)\*\* ([\s\S]*?)(?=^\*\*[1-3]\([a-c]\)\*\*|\Z)',stext,re.M):parts.setdefault(int(m[1]),[]).append('**Part ('+m[2]+')** '+m[3].strip())
 assert len(heads)==3 and all(len(parts[n])==3 for n in [1,2,3])
 starters=[]
 for i,m in enumerate(heads):
  prompt=qtext[m.end():heads[i+1].start()if i+1<len(heads)else len(qtext)].strip();solution='\n\n'.join(parts[int(m[1])]);starters.append(dict(id='fm-projectiles-v1-mixed-'+m[1],title=m[2],marks=int(m[3]),question=convert(prompt),solution=convert(solution),hint=convert('Use the position condition and the instantaneous direction or physical flight interval. Write full working before revealing the solution.'),marking=convert('Maths4U author-written guidance. The M/A/B criteria are stated beside the worked steps; they are not an official Cambridge scheme.')))
 return dict(starters=starters,needs={})


def equilibrium_diagnostic(convert,source):
 text=(source/'practice/diagnostic.md').read_text(encoding='utf-8');prompts=dict((int(m[1]),m[2])for m in re.finditer(r'^(\d+)\. (.+)$',text,re.M));skills=dict((int(m[1]),m[3])for m in re.finditer(r'^\| (\d+) \| (.*?) \| (.*?) \|',text,re.M))
 fields=[[numeric('weight','Weight','70','N')],[numeric('horizontal','Horizontal component','10*sqrt(3)','N'),numeric('vertical','Vertical component','10','N')],[numeric('parallel','Down-slope weight component','25','N'),numeric('normal','Into-plane weight component','25*sqrt(3)','N')],[numeric('maximum','Maximum static friction','28','N')],[numeric('magnitude','Resultant magnitude','13','N'),numeric('angle','Angle above horizontal','22.61986494804043','degree','1dp')],[numeric('area','Triangle area','9')],[numeric('angle','Angle in radians','2*pi/3','radian','exact')],[numeric('length','Arc length','2*pi','cm')],[numeric('area','Sector area','6*pi','cm^2')],[numeric('volume','Cylinder volume','20*pi','cm^3')],[numeric('volume','Cone volume','12*pi','cm^3')],[numeric('volume','Hemisphere volume','18*pi','cm^3')],[numeric('angle','Angle above horizontal','22.61986494804043','degree','1dp')],[numeric('x','Value of x','10'),numeric('y','Value of y','10')],[dict(key='range',label='Complete range of P',type='set',expected='[4,20]',mechanics=dict(kind='interval',lower=scalar('4','','exact'),upper=scalar('20','','exact'),variable='P',lowerInclusive=True,upperInclusive=True))]]
 solutions=[r'$W=mg=7(10)=70$ N.',r'$F_x=20\cos30^\circ=10\sqrt3$ N and $F_y=20\sin30^\circ=10$ N.',r'Parallel to the plane the weight component is $50\sin30^\circ=25$ N downwards. Perpendicular into the plane it is $50\cos30^\circ=25\sqrt3$ N.',r'$F_{\max}=\mu R=0.35(80)=28$ N; actual friction can be smaller.',r'$R=\sqrt{12^2+5^2}=13$ N; $\theta=\tan^{-1}(5/12)=22.6^\circ$.',r'Triangle area is $6(3)/2=9$.',r'$120\pi/180=2\pi/3$ radians.',r'$L=r\theta=3(2\pi/3)=2\pi$ cm.',r'$A=r^2\theta/2=36(\pi/3)/2=6\pi$ cm².',r'$V=\pi r^2h=\pi(4)(5)=20\pi$ cm³.',r'$V=\pi r^2h/3=\pi(9)(4)/3=12\pi$ cm³.',r'$V=2\pi r^3/3=2\pi(27)/3=18\pi$ cm³.',r'$\tan\theta=5/12$ for an upward slope, hence $\theta=22.6^\circ$.',r'Subtract $3(x+y)=60$ from the second equation: $4y=40$. Thus $y=10$ and $x=10$.',r'$-8\leq12-P\leq8$ gives $4\leq P\leq20$. This already satisfies $P\geq0$.']
 import sympy as S
 assert len(prompts)==len(fields)==len(solutions)==len(skills)==15
 assert S.Rational(50,2)==25 and S.Rational(35,100)*80==28 and S.sqrt(144+25)==13
 assert S.Rational(120,180)==S.Rational(2,3) and S.Rational(36,2*3)==6
 assert S.Rational(9*4,3)==12 and S.Rational(2*27,3)==18 and 3*10+7*10==100
 return [dict(kind='check',id='fm-equilibrium-v1-diagnostic-'+str(n),title='Optional prerequisite '+str(n),prompt=convert(prompts[n]),fields=fields[n-1],hint=convert('Review the prerequisite: '+skills[n]),solution=convert(solutions[n-1]))for n in range(1,16)]


def legacy_review_paths(chapter,base,studies,mapping,root):
 # Presentation only: canonical old question/lesson objects are never changed.
 if chapter=='projectiles':
  short={'C2':[2],'C3':[2],'T2':[4],'T3':[6],'T4':[6],'S3':[8]}
  written={3:[2,4],4:[5],5:[2],8:[3],10:[2],11:[2],12:[5],13:[2],14:[2,5],16:[6],17:[6],18:[4,5],22:[4,6],23:[4],24:[4,5],25:[8],26:[4],27:[4]}
  prefix='M4U-9231-MPROJ-';wprefix='maths4u_9231_mechanics_01_original_'
 else:
  short={'M2':[2],'M3':[3,6],'L2':[6],'L3':[8],'S1':[8],'S3':[6],'C3':[2]}
  written={1:[2],2:[3],3:[2],4:[3,6],5:[3,6],6:[3,8],7:[3,8],8:[8],9:[8],10:[8],11:[8],12:[6],13:[6],14:[6],15:[8],17:[8],19:[8],20:[8],21:[2,5],22:[3,6],24:[2,9],25:[8],26:[6],28:[8],29:[8],30:[6],31:[6],32:[6],33:[8],34:[2],40:[2],41:[2]}
  prefix='M4U-9231-MEQU-';wprefix='maths4u_9231_mechanics_02_variant_'
 hooke='/courses/maths4u-9231-mechanics/chapters/hookes-law'
 for q in base['questions']:
  family=q['family_uid'];numbers=short.get(family.removeprefix(prefix),[])if family.startswith(prefix)else written.get(int(family.removeprefix(wprefix).split('_')[0]),[])if family.startswith(wprefix)else[]
  targets=[mapping[n-1][1]for n in numbers if mapping[n-1][1]in studies and mapping[n-1][0]!=q['lesson']]
  ident=next(i for key,i,_ in mapping if key==q['lesson']);study=studies[ident]
  if chapter=='equilibrium'and re.search(r'\belastic\b',q['prompt_html'],re.I):
   targets.append(hooke);related=study.setdefault('related',[])
   if not any(x['href']==hooke for x in related):related.append(dict(title="Hooke's law — optional cross-topic application",href=hooke))
  if targets:
   study.setdefault('examPractice',dict(starters=[],needs={}))['needs'][family]=list(dict.fromkeys(targets))
 if chapter=='projectiles':
  for n,files in [(7,['momentum-v1.json']),(8,['circular-v1.json'])]:
   ident=mapping[n-1][1]
   if ident not in studies:continue
   related=studies[ident].setdefault('related',[])
   for file in files:
    p=__import__('json').loads((root/'content/original/9231-mechanics'/file).read_text(encoding='utf-8'));related.append(dict(title=p['chapter']['title']+' — optional prerequisite',href='/courses/'+p['course']['slug']+'/chapters/'+p['chapter']['slug']))
   energy=root/'content/original/9709-m1/energy-work-power-v1.json'
   if n==8 and energy.exists():
    p=__import__('json').loads(energy.read_text(encoding='utf-8'));related.append(dict(title='Energy and work — prerequisite',href='/courses/'+p['course']['slug']+'/chapters/'+p['chapter']['slug']))
