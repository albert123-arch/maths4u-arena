"""Optional readiness and presentation-only links; no task identity changes."""
import re
from prepare_mechanics_shared import scalar,interval

def diagnostic(convert,source):
 text=(source/'practice/diagnostic.md').read_text(encoding='utf8');qs=[(int(m[1]),m[2],m[3])for m in re.finditer(r'^\| (\d+) \| (.*?) \| (.*?) \|',text,re.M)]
 fields=[[scalar('angle','Angle in radians','5*pi/6','radian',True)],[scalar('length','Arc length','12/5','m')],[scalar('force','Horizontal component','10*sqrt(3)','N')],[scalar('a','Acceleration','7','m/s^2')],[scalar('R','Normal reaction','40','N')],[scalar('maximum','Maximum friction','12','N')],[scalar('actual','Actual friction','5','N')],[scalar('KE','Kinetic energy','24','J')],[scalar('PE','Potential energy increase','30','J')],[scalar('speed','New speed','2*sqrt(6)','m/s')],[scalar('side','Horizontal side','3','m')],[scalar('x','Value of x','4','',True),scalar('y','Value of y','4','',True)],[interval('range','Complete interval for x','1','5','x','',exact=True)],[scalar('rise','Additional rise','9/5','m')],[scalar('T','Tension','10','N')]]
 solutions=[r'$150\pi/180=5\pi/6$ radians.',r'$s=r\theta=3(0.8)=12/5$ m.',r'$F_x=20\cos30^\circ=10\sqrt3$ N.',r'$a=F/m=14/2=7$ m/s².',r'No vertical acceleration: $R=mg=4(10)=40$ N.',r'$F_{\max}=\mu R=0.4(30)=12$ N.',r'Static friction supplies the required $5$ N, which is below the maximum $12$ N.',r'$KE=mv^2/2=3(4)^2/2=24$ J.',r'$\Delta PE=mg\Delta h=2(10)(1.5)=30$ J.',r'$v^2=8^2-2(10)(2)=24$, so speed is $2\sqrt6$ m/s.',r'Pythagoras: $x=\sqrt{5^2-4^2}=3$ m.',r'Use $y=8-x$: $3x-2(8-x)=4$, giving $5x=20$ and $x=4,y=4$.',r'$-4\leq2x-6\leq4$, so $2\leq2x\leq10$ and $1\leq x\leq5$.',r'At the apex $v_y=0$: $H=6^2/(2g)=36/20=9/5$ m.',r'Optional Hooke readiness: $T=\lambda x/l=40(0.25)/1=10$ N. This is not required for core §3.3.']
 assert len(qs)==len(fields)==len(solutions)==15
 return [dict(kind='check',id='fm-circular-v1-diagnostic-'+str(n),title='Optional prerequisite '+str(n)+(' · Hooke cross-topic only'if n==15 else''),prompt=convert(prompt),fields=fields[n-1],hint=convert('Review: '+skill),solution=convert(solutions[n-1]))for n,prompt,skill in qs]

def legacy_paths(base,studies,mapping):
 report=[];hooke='/courses/maths4u-9231-mechanics/chapters/hookes-law';momentum='/courses/maths4u-9231-mechanics/chapters/momentum-and-impacts'
 for q in base['questions']:
  family=q['family_uid'];s=q['prompt_html'].lower();numbers=[];cross=[]
  if re.search(r'peg|catches',s):numbers=[10]
  elif re.search(r'strikes|collision|impact',s):numbers=[10];cross=[momentum]
  elif re.search(r'projectile|flight|landing|leaves|release velocit',s):numbers=[9]
  elif re.search(r'elastic',s):numbers=[5];cross=[hooke]
  elif re.search(r'two strings|separate.*string|both stri',s):numbers=[5]
  elif re.search(r'bank',s):numbers=[4]
  elif re.search(r'conical|pendulum|bowl|horizontal.*hemisphere',s):numbers=[3]
  elif re.search(r'outside|outer surface|convex|crest',s):numbers=[8]
  elif re.search(r'slack|turning|turns|complete|least.*speed|minimum.*speed',s):numbers=[6,7]
  elif re.search(r'friction|turntable|cylinder.*rotat',s):numbers=[2]
  elif q['lesson']=='horizontal':numbers=[1]
  else:numbers=[6]
  if q['lesson']=='stages'and 10 not in numbers:numbers=list(dict.fromkeys(numbers+[9]))
  targets=[mapping[n-1][1]for n in numbers];ident=next(r[1]for r in mapping if r[0]==q['lesson']);study=studies[ident]
  for href in cross:
   related=study.setdefault('related',[])
   if not any(r['href']==href for r in related):related.append(dict(title=('Hooke’s law'if href==hooke else'Momentum')+' — optional prerequisite',href=href))
  links=[t for t in targets if t!=ident]+cross
  if links:study['examPractice']['needs'][family]=list(dict.fromkeys(study['examPractice']['needs'].get(family,[])+links))
  report.append(dict(questionId=q['id'],family=family,unchangedLesson=q['lesson'],teachingLessons=targets,crossTopicPrerequisites=cross))
 return report
