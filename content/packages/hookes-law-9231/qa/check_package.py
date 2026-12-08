"""Check bank schema, symbolic/numeric consistency and independently solve model variants.
Run with Python 3 + sympy. Only trusted package expressions are parsed, not student input.
"""
import math,json,collections,runpy,re,contextlib,io
from decimal import Decimal, ROUND_HALF_UP, localcontext
from pathlib import Path
import sympy as S
from sympy import Rational as Q
import xml.etree.ElementTree as ET
D=Path(__file__).resolve().parents[1]
counts=collections.Counter()
def ck(b,msg,kind='structural'):
    assert b,msg
    counts[kind]+=1

def near(a,b,msg='numeric',kind='independent'):
    ck(math.isclose(float(a),float(b),abs_tol=1e-8,rel_tol=1e-9),(msg,a,b),kind)

def check_answer(a):
    t=a['type'];ck(bool(a.get('display')),a)
    if t=='numeric':
        v=float(S.sympify(a['expression']).evalf());ck(math.isfinite(v),a);near(v,a['numeric_value'],a,'expression_consistency');ck(a['rounding']['digits'] in (1,3),a)
    elif t=='interval':
        near(float(S.sympify(a['lower_expression'])),a['lower'],a,'expression_consistency');near(float(S.sympify(a['upper_expression'])),a['upper'],a,'expression_consistency');ck(a['lower']<=a['upper'],a);ck(isinstance(a['include_lower'],bool) and isinstance(a['include_upper'],bool),a)
    elif t=='classification':ck(bool(a['accepted']),a)
    elif t=='symbolic':ck({str(v) for v in S.sympify(a['expression']).free_symbols}==set(a['variables']),a)
    elif t=='explanation':ck(a['manual_grading'] is True,a)
    else:ck(t=='choice',a)

qs=json.loads((D/'practice/questions.json').read_text())['questions'];ck(len(qs)==212,'total');ck(len({q['id'] for q in qs})==len(qs),'unique ids');ck(len({q['prompt_md'] for q in qs})==len(qs),'unique complete stems');ck(collections.Counter(q['mode'] for q in qs)=={'MC':72,'SHORT':96,'WRITTEN':44},'counts')
lessons=json.loads((D/'lessons/manifest.json').read_text());ck(len(lessons)==9,'lesson count');ids={x['id'] for x in lessons}
for lesson in lessons:ck((D/'lessons'/lesson['file']).is_file(),lesson)
for q in qs:
    ck(q['topic_id'] in ids,q['id']);ck(q['syllabus']=='9231 §3.4',q['id']);ck(bool(q['prompt_md']),q['id']);ck(q['prompt_md'].count('$')%2==0,q['id'])
    if q['mode']=='WRITTEN':
        ck(q['marks']==sum(p['marks'] for p in q['parts']),q['id']);ck(q['marks']>=4 and q['marks']<=12,q['id']);ck((D/q['diagram']).exists(),q['id']);ET.parse(D/q['diagram']);ck(len(q['parts'])>=3,q['id']);
        for p in q['parts']:
            ck(sum(r['marks'] for r in p['mark_scheme'])==p['marks'],q['id']);ck(bool(p['hint_md']) and bool(p['solution_md']),q['id']);ck(p['solution_md'].count('$')%2==0,q['id']);check_answer(p['answer'])
    else:
        check_answer(q['answer']);ck(bool(q['solution_md']) and bool(q['hint_md']),q['id']);ck(q['solution_md'].count('$')%2==0,q['id'])
        if q['mode']=='MC':
            ck(len(q['options_md'])==4 and len(set(q['options_md']))==4,q['id']);ck(q['options_md'][q['correct_index']]==q['answer']['display'],q['id']);
            if q['answer'].get('underlying_answer'):
                a=q['answer']['underlying_answer'];check_answer(a);rounded=float(q['answer']['display'].split()[0]);v=a['numeric_value'];exact=Decimal(str(S.N(S.sympify(a['expression']),50)));power=-1 if a['rounding']['kind']=='decimal_places' else exact.adjusted()-2 if exact else -2;target=float(exact.quantize(Decimal(1).scaleb(power),rounding=ROUND_HALF_UP));near(rounded,target,q['id'],'expression_consistency')
for f in (D/'assets').glob('*.svg'):ET.parse(f);ck(f.with_suffix('.png').is_file(),str(f))

# Independent float calculations. Solve force/energy balances in a different representation
# (linear system or potential difference, and quadratic roots when relevant).
def positive_root(a,b,c):return max((-b+math.sqrt(b*b-4*a*c))/(2*a),(-b-math.sqrt(b*b-4*a*c))/(2*a))
def reference(skill,i):
    g=10.; R=math.sqrt
    if skill=='force_extension':
        l=(8+i)/10;k=20+5*i;x=(2+i%5)/10;return [x,k,k*x]
    if skill=='inverse_natural_length':
        l=(6+i)/10;k=30+5*i;return [k,l,k*l]
    if skill=='cut_string':
        l=(12+i)/10;lam=24+6*i;f=1/3 if i%2 else .5;x=(1+i%3)/10;return [lam,lam/(l*f),lam*x/(l*f)]
    if skill=='compression_vs_slack':
        k=40+10*i;c=(2+i%3)/10;return [k*c,.5*k*c*c,0]
    if skill=='added_load':
        l=(10+i)/10;k=40+10*i;m=(2+i)/2;T0=m*g;T1=(m+.5)*g;return [l+T0/k,l+T1/k,(T1*T1-T0*T0)/(2*k)]
    if skill=='inclined_equilibrium':
        W=(4+i)*g/2;H=.75*W;T=math.hypot(W,H);return [T,math.degrees(math.atan2(H,W)),T*(6+i)/(3+i%3)]
    if skill=='two_spring_configurations':
        L=(12+i)/10;W=(1+i)*g*.5;lam=40+20*i;return [W,L/(1+W/lam),L/(1-W/lam)]
    if skill=='sudden_load_removal':
        m=2+i;k=40+10*i;return [m*g/k,.5*g/(m-.5),(m-.5)*g/k]
    if skill=='opposed_vertical_strings':
        l1=(9+i)/10;l2=(8+i)/10;k1=40+10*i;k2=20+5*i;W=(1+i)*g;D=l1+l2+2;y=(W+k1*l1+k2*(D-l2))/(k1+k2);T1=k1*(y-l1);T2=k2*(D-y-l2);near(T1-T2,W,skill);return [y,T2,T1*T1/(2*k1)+T2*T2/(2*k2)]
    if skill=='midpoint_geometry_energy':
        a=(2+i)/2;W=(1+i)*g;L=math.hypot(3*a,4*a);T=W*L/(8*a);k=T/(L-2*a);return [T,k*2*a,R(2*(W*4*a+k*a*a-k*9*a*a)/(1+i))]
    if skill=='asymmetric_geometry':
        m=2+i;a=(2+i)/2;ux1,uy1=3/5,4/5;ux2,uy2=2/R(13),3/R(13);T1=m*g/(uy1+uy2*ux1/ux2);T2=T1*ux1/ux2;return [T1,T2,R(13)*a-T2/(25+5*i)]
    if skill=='series_springs':
        k1=30+5*i;k2=k1*2;d=(3+i%4)/10;F=d/(1/k1+1/k2);return [F,F/k2,.5*F*d]
    if skill=='tension_and_thrust':
        d=3+i;l1=d/3;l2=2*d/3+.5;k1=30+10*i;k2=20+5*i;W=k1*.25+k2*.75;y=(W+k1*l1+k2*(d-l2))/(k1+k2);return [y,k2*(l2-d+y),.5*k1*(y-l1)**2+.5*k2*(l2-d+y)**2]
    if skill=='work_between_states':
        k=40+5*i;x1=(2+i%3)/10;x2=x1+(4+i%3)/10;E1=.5*k*x1*x1;E2=.5*k*x2*x2;return [E1,E2,E2-E1]
    if skill=='hanging_chain_energy':
        m=1+i;M=2+i;k1=60+10*i;k2=40+10*i;l1=(10+i)/10;l2=(8+i)/10;T1=(m+M)*g;T2=M*g;return [T1/k1,l1+l2+T1/k1+T2/k2,T1*T1/(2*k1)+T2*T2/(2*k2)]
    if skill=='signed_work_spring':
        k=25+5*i;c=(3+i%3)/10;x=c/2;return [.5*k*c*c,.5*k*c*c,.5*k*(x*x-c*c)]
    if skill=='free_fall_speed_expression':
        m=1+i;l=(10+i)/10;k=20+10*i;xe=m*g/k;root=positive_root(.5*k,-m*g,-m*g*l);near(.5*k*root*root,m*g*(l+root),skill);return [R(2*g*l),None,R(2*g*(l+xe)-k*xe*xe/m),root]
    if skill=='turning_inverse':
        m=1+i;l=(8+i)/10;d=(6+i%5)/10;k=m*g*d/(.5*d*d);xe=m*g/k;return [k*l,xe,R(2*g*xe-k*xe*xe/m),(m*g-k*d)/m]
    if skill=='release_from_equilibrium_offset':
        m=2+i;k=40+10*i;l=(15+i)/10;e=m*g/k;x0=1.5*e;x1=.5*e;E=lambda x:.5*k*x*x-m*g*x;near(E(x0),E(x1),skill);return [l+x0,l+x1,R(2*(E(x0)-E(e))/m)]
    if skill=='horizontal_general_position':
        m=2+i;k=25+5*i;d=(5+i%3)/10;u=(2+i%3)/2;x=d/2;return [R(u*u+k*(d*d-x*x)/m),k*x/m,R(u*u+k*d*d/m)]
    if skill=='rough_stop_before_slack':
        m=2+i;k=40+10*i;d=(6+i%3)/10;F=.75*k*d;s=2*(d-F/k);near(.5*k*d*d,.5*k*(d-s)**2+F*s,skill);ck(0<s<d and k*(d-s)<=F,skill,'independent');return [(k*d-F)/m,s,None]
    if skill=='friction_threshold_no_slack':
        m=2+i;k=30+10*i;d=(6+i%4)/10;mu=.5*k*d/(m*g);return [mu,k*d/(m*g),R(2*(.5*k*d*d-.5*mu*m*g*d)/m)]
    if skill=='rough_incline_two_phases':
        m=1+i;k=40+10*i;D=.6*m*g;d=4*D/k;l=3*d;x=D/k;v=R(2*(.5*k*(d*d-x*x)-D*(d-x))/m);s=(.5*k*d*d-D*d)/D;ck(s<l,skill,'independent');return [(k*d-D)/m,v,l-s]
    if skill=='static_friction_extension_range':
        m=2+i;k=30+5*i;W=.5*m*g;F=.2*m*g*R(3)/2;return [F,((W-F)/k,(W+F)/k),W/k]
    if skill=='upward_slack_then_free_motion':
        m=1+i;k=40+10*i;d=3*m*g/k;l=3*d;KE=.5*k*d*d-m*g*d;return [(k*d-m*g)/m,R(2*KE/m),l-KE/(m*g)]
    if skill=='pass_anchor_then_retaut':
        m=1+i;l=(10+i)/10;k=20+10*i;d=(3+i%3)/10;H=l+d;E=.5*k*d*d;xm=positive_root(.5*k,-m*g,-(E+m*g*(H+l)));near(.5*k*xm*xm,E+m*g*(H+l+xm),skill);return [R(2*(E+m*g*H)/m),R(2*(E+m*g*(H+l))/m),l+xm]
    if skill=='changing_active_string':
        m=1+i;l=(10+i)/10;k1=30+5*i;y=2.4*l;return [None,2*l,R(k1*((y-l)**2-l*l)/m)]
    if skill=='turning_before_slack':
        m=1+i;k=30+10*i;e=m*g/k;return [e,.5*e,None]
    if skill=='elastic_conical_pendulum':
        m=(2+i)/2;l=(10+i)/10;k=40+10*i;c=.6 if i%2==0 else .8;T=m*g/c;x=T/k;L=l+x;r=L*R(1-c*c);v=R(T*R(1-c*c)*r/m);return [x,r,v/r,T*T/(2*k)]
    if skill=='inverse_disc_radius':
        m=1+i;l=(8+i)/10;k=40+10*i;w=R(k/2/m);r=k*l/(k-m*w*w);Rdisc=3*l;return [r,.5*k*(r-l)**2,R(k*(Rdisc-l)/(m*Rdisc))]
    if skill=='elastic_rough_disc':
        m=2+i;l=(10+i)/10;k=30+10*i;r=l+.5;T=k*(r-l);f=.2*m*g;lo=R(max(0,(T-f)/(m*r)));hi=R((T+f)/(m*r));near(m*r*hi*hi-T,f,skill);return [T,(lo,hi),R(T/(m*r))]
    if skill=='elastic_smooth_ring':
        m=2+i;M=2*m;l=(18+i)/10;lam=60+10*i;T=M*g;x=T*l/lam;L=(l+x)*2/3;r=L*R(1-(m/M)**2);return [x,r,R(T/(m*L))]
    if skill=='pulley_motion_onset':
        m=3+i;M=2+i;k=40+10*i;F=m*g/3;x=F/k;return [.5,x,R(2*(M*g*(.5+x)-.5*k*x*x)/M)]
    if skill=='impact_then_compression':
        m=1+i;M=2+i;k=100+20*i;u=6+i;V=m*u/(m+M);c=R((m+M)*V*V/k);return [V,c,k*c/(m+M)]
    if skill=='symbolic_speed_proof':return [None,None,None]
    if skill=='midpoint_inverse_turning':
        m=1+i;b=3+i;y=4*b/3;L=math.hypot(b,y);l=b/2;k=m*g*y/((L-l)**2-(b-l)**2);z=y/2;Lm=math.hypot(b,z);KE=m*g*z+k*((b-l)**2-(Lm-l)**2);return [k*l,R(2*KE/m),(2*k*(L-l)*y/L-m*g)/m]
    raise ValueError(skill)

# Regenerate model definitions; variant reference values independently recomputed.
with contextlib.redirect_stdout(io.StringIO()):ns=runpy.run_path(str(D/'practice/build_bank.py'))
for lesson,skill,fn,diagram,cross in ns['models']:
    for i in [0,1,3,4,5,8,9]:
        base,parts,params=fn(i);expected=reference(skill,i);ck(len(parts)==len(expected),skill)
        for p,e in zip(parts,expected):
            a=p['answer'];
            if e is None:
                if skill=='symbolic_speed_proof' and a['type']=='symbolic':
                    ex=S.sympify(a['expression']);v=ex.subs({'a':2,'g':10});near(v,4 if p['prompt_md']=='Find the maximum extension.' else math.sqrt(20),skill)
                continue
            if isinstance(e,tuple):near(a['lower'],e[0],skill);near(a['upper'],e[1],skill)
            else:near(a['numeric_value'],e,skill)
print('Bank: 212 items, 36 model families, 44 written diagrams, 9 lesson figures.')
print(json.dumps(dict(counts),indent=2));print('Total assertions:',sum(counts.values()))
print('Scope: model variants and trusted expression/schema consistency; native Arena renderer, progress and answer checker not tested.')
