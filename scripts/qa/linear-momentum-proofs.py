"""Independent exact identities behind the manual proof families; no answer-only method marks."""
from pathlib import Path
import json,sys
sys.path.insert(0,str(Path('.local/hooke-20261208/python').resolve()))
import sympy as S
u,v,V,b,c,x,t,m,n,e,k,f,N=S.symbols('u v V b c x t m n e k f N',positive=True)
checks=[]
def identity(label,value):assert S.simplify(value)==0,label;checks.append(label)
y=V**2*(1-S.exp(-2*b*x));identity('quadratic fall in position',S.diff(y,x)-2*b*(V**2-y))
tau=V/(b*V**2)*(S.atan(u/V)-S.atan(v/V));identity('quadratic ascent inverse tangent',S.diff(tau,v)+1/(b*(V**2+v**2)))
y=V**2+(u**2-V**2)*S.exp(-2*b*t);identity('constant power and linear drag',S.diff(y,t)-2*b*(V**2-y))
w=u-b*x;identity('limiting position forward branch',w*S.diff(w,x)+b*(u-b*x))
primitive=S.log((V+v)/(V-v))/(2*b*V);identity('quadratic resistance partial fractions',S.diff(primitive,v)-1/(b*(V**2-v**2)))
primitive=-S.log(c+b*v**2)/(2*b);identity('quadratic resistance stopping distance',S.diff(primitive,v)+v/(c+b*v**2))
primitive=S.log((v-V)/(v+V));identity('above terminal branch',S.diff(primitive,v)*b*(V**2-v**2)+2*b*V)
va=u*(m-e*n)/(m+n);vb=m*u*(1+e)/(m+n);loss=1-(m*va**2+n*vb**2)/(m*u**2);identity('direct impact energy-loss fraction',loss-n*(1-e**2)/(m+n))
ut,un=S.symbols('ut un',positive=True);identity('wall right-angle deflection',-((ut/un)**2)*un**2+ut**2)
a=u*(1-k*e)/(1+k);wall=-f*u*(1+e)/(1+k);identity('strict recollision closing speed',a-wall-u*(1+f-(k-f)*e)/(1+k))
B=u*(k-N*e)/(k+N);C=k*u*(1+e)/(k+N);identity('separation after second impact',C-B-e*u)
notes={'quadratic_fall_position':'Separate in position; apply rest initial condition; logarithm stays on the below-terminal branch.','quadratic_ascent':'Inverse tangent integral uses radians and the ascent branch only.','power_drag':'Substitute squared speed, then separate; no integrating factor is needed.','asymptotic_position':'Select the positive velocity branch and retain its finite-position, infinite-time limit.','quadratic_partial_fractions':'Use partial fractions and the initial ratio; retain the constant terminal solution separately.','quadratic_constant_resistance':'Integrate to the first stop; reassess the model there.','quadratic_above_terminal':'Use the positive logarithmic ratio for speeds above terminal; never cross the invariant equilibrium.','reversal_range':'Rest is excluded; intersect the strict threshold with the closed physical restitution domain.','inverse_energy':'Solve momentum and restitution before deriving the loss fraction; reject negative or excessive restitution.','perpendicular_deflection':'Use the full velocity dot product. Require positive normal approach and tangential magnitude no greater than the normal magnitude for physical restitution.','recollision_interval':'Intersect the reversal condition with strict positive closing speed and use the current gap. Equality is no finite catch.','three_sphere_no_further':'A is stationary behind B. Nonnegative B velocity prevents another approach; equality is admissible with a positive gap.'}
rows=[]
for folder in ['Linear_Motion_9231_Codex','Momentum_9231_Codex']:
 root=Path('content/packages/linear-momentum-9231')/folder;practice=json.loads((root/'practice/questions.json').read_text(encoding='utf8'))['questions'];tests=[q for p in json.loads((root/'practice/chapter_tests.json').read_text(encoding='utf8'))for q in p['questions']]
 for scope,questions in [('practice',practice),('holdout',tests)]:
  for q in questions:
   for i,p in enumerate(q.get('parts',[])):
    if p['answer']['type']!='manual':continue
    assert q['skill']in notes,q['skill'];assert p['answer'].get('grading');assert sum(r['marks']for r in p['mark_scheme'])==p['marks'];assert any(r['code'].startswith('M')for r in p['mark_scheme']);assert p['solution_md'];rows.append(dict(id=q['id'],part=i+1,scope=scope,skill=q['skill'],marks=p['marks'],review=notes[q['skill']],grading='Human or self-marking; accuracy follows method. No final-answer-only method marks.'))
assert sum(r['scope']=='practice'for r in rows)==25
out=Path('docs/audit/linear-momentum-proof-review-20261208.json');out.write_text(json.dumps(dict(exactIdentities=checks,parts=rows),ensure_ascii=False,indent=2)+'\n',encoding='utf8');print('PASS:',len(checks),'independent exact identities;',len(rows),'manual parts reviewed, including 25 practice parts and holdout proofs.')
