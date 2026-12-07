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
