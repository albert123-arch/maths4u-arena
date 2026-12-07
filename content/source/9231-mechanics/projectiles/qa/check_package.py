"""Independent answer recalculation, physical-domain and structure checks.
Run: python qa/check_package.py from any directory (standard library only).
"""
from pathlib import Path
from math import *
from fractions import Fraction
from collections import Counter
import json,re
ROOT=Path(__file__).resolve().parents[1]
bank=json.loads((ROOT/'practice/questions.json').read_text());questions=bank['questions'];checks=Counter();G=10

def test(condition,name):
    if not condition:raise AssertionError(name)
    checks[name]+=1

def close(a,b):return abs(a-b)<=1e-7*max(1,abs(a),abs(b))
def angle(x,y):return degrees(atan2(y,x))
def flight(y,h=0):return y/G+sqrt((y/G)**2+2*h/G)
def height(y,t,h=0):return h+t*(y-G*t/2)
def coeff(x,y):return ('coeff',y/x,G/(2*x*x))
def expected(s,p):
    ux=p.get('ux');uy=p.get('uy');t=p.get('t');h=p.get('h',0);th=p.get('theta');u=p.get('u');
    if s=='resolve_elevation':return [[ux,uy],ux*t,hypot(ux,uy-G*t)]
    if s=='angle_from_vertical':return [ux,height(uy,t),uy-G*t]
    if s=='signed_downward_components':test(height(uy,t,h)>0,'physical domain');return [height(uy,t,h),uy-G*t,hypot(ux,uy-G*t)]
    if s=='position_velocity_same_clock':return [[ux*t,height(uy,t)],angle(ux,uy-G*t),G]
    if s=='recover_components_at_time':return [ux,uy,[hypot(ux,uy),angle(ux,uy)]]
    if s=='level_ground_results':return [flight(uy),ux*flight(uy),uy*uy/(2*G)]
    if s=='raised_upward_flight':return [flight(uy,h),ux*flight(uy,h),hypot(ux,uy-G*flight(uy,h))]
    if s=='horizontal_projection':return [flight(0,h),ux*flight(0,h),angle(ux,G*flight(0,h))]
    if s=='raised_downward_flight':return [flight(uy,h),ux*flight(uy,h),h]
    if s=='two_height_crossings':
        t1,t2=p['t1'],p['t2'];test(close(height(uy,t1),height(uy,t2)) and 0<t1<t2<flight(uy),'physical domain');return [[t1,t2],t2-t1,ux*(t2-t1)]
    if s=='complementary_angles':
        x=u*cos(radians(th));y=u*sin(radians(th));return [x*flight(y),90-th,x*x/(y*y)]
    if s=='reconstruct_from_exact_trajectory':return [ux,[hypot(ux,uy),angle(ux,uy)],[ux*flight(uy),uy*uy/(2*G)]]
    if s=='trajectory_from_two_points':
        t1,t2=p['t1'],p['t2'];test(0<t1<t2<flight(uy),'physical domain');return [coeff(ux,uy),uy,uy*uy/(2*G)]
    if s=='cartesian_height_two_positions':
        t1,t2=p['t1'],p['t2'];test(close(height(uy,t1),height(uy,t2)) and 0<t1<t2<flight(uy),'physical domain');return [[ux*t1,ux*t2],ux*t2,hypot(ux,uy-G*t2)]
    if s=='derive_cartesian':return [None,height(uy,p['d']/ux),ux*flight(uy)]
    if s=='eliminate_projection_angle':return [None,hypot(ux,uy),angle(ux,uy)]
    if s in ('quadratic_in_tan_two_angles','fixed_speed_clearance_interval'):
        d=p['d'];y=p.get('h',p.get('w'));c=G*d*d/(2*u*u);# sum/product of roots rather than reuse stored results
        mid=d/(2*c);delta=sqrt(mid*mid-(y+c)/c);k=[mid-delta,mid+delta];angles=[degrees(atan(x)) for x in k]
        for k0 in k:
            x=u/sqrt(1+k0*k0);yy=k0*x;tt=d/x;test(close(height(yy,tt),y) and 0<tt<=flight(yy),'physical target')
        rr=[2*u*u*j/(G*(1+j*j)) for j in k];return [None,angles,rr if s=='quadratic_in_tan_two_angles' else rr[0]]
    if s=='unknown_speed_fixed_angle':
        d=p['d'];theta=radians(th);x=d/sqrt(2*(d*tan(theta)-h)/G);y=x*tan(theta);tt=d/x;test(close(height(y,tt),h),'physical target');return [hypot(x,y),tt,hypot(x,y-G*tt)]
    if s=='recover_speed_angle_range_height':
        y=sqrt(2*G*p['hh']);x=p['rr']/flight(y);return [y,x,[hypot(x,y),angle(x,y)]]
    if s=='recover_speed_angle_range_time':
        x=p['rr']/p['tt'];y=G*p['tt']/2;return [[x,y],hypot(x,y),angle(x,y)]
    if s=='fixed_point_discriminant':
        d=p['d'];c=G*d*d/(2*u*u);k=d/(2*c);m=d*k-c*(1+k*k);test(p['h']>m,'unreachable target');return [m,degrees(atan(k)),None]
    if s=='tangent_from_trajectory':
        t=p['tt'];return [('derivative',uy/ux,-G/(ux*ux)),angle(ux,uy-G*t),hypot(ux,uy-G*t)]
    if s=='inverse_position_and_tangent':return [coeff(ux,uy),hypot(ux,uy),angle(ux,uy)]
    if s=='time_at_direction':
        vy=-ux*tan(radians(th));t=(uy-vy)/G;test(0<t<flight(uy),'physical domain');return [t,height(uy,t),hypot(ux,vy)]
    if s=='perpendicular_impact_on_incline':
        m=p['m'];t=(uy+ux/m)/G;x=ux*t;y=height(uy,t);test(close(m*(uy-G*t)/ux,-1) and y>0 and x-y/m>0,'perpendicular impact');return [t,[x,y],x-y/m]
    if s=='two_perpendicular_velocity_directions':
        t1,t2=p['t1'],p['t2'];v1=uy-G*t1;test(close(ux*ux+v1*(uy-G*t2),0) and 0<t1<t2<flight(uy),'perpendicular directions');return [v1,t2,height(uy,t2)]
    if s=='minimum_speed_fixed_angle_wall':
        d,w=p['d'],p['w'];m=tan(radians(th));tt=sqrt(2*(m*d-w)/G);x=d/tt;y=m*x;test(close(height(y,tt),w) and tt<flight(y),'physical wall');return [hypot(x,y),tt,None]
    if s=='landing_on_rising_slope':
        m=p['m'];t=(uy-m*ux)*2/G;x=ux*t;y=height(uy,t);test(t>0 and close(y,m*x),'physical incline');return [t,hypot(x,y),angle(ux,uy-G*t)]
    if s=='landing_zone_speed_interval':
        a=radians(th);u1=sqrt(G*p['lo']/(2*sin(a)*cos(a)));u2=sqrt(G*p['hi']/(2*sin(a)*cos(a)));return [[u1,u2],(u1*sin(a))**2/(2*G),flight(u2*sin(a))]
    if s=='finite_width_obstacle':
        y1=height(uy,p['d1']/ux);y2=height(uy,p['d2']/ux);c=min(y1,y2)-p['w'];test(c>0,'physical clearance');return [[y1,y2],c,None]
    if s=='simultaneous_meeting':return [t,[p['ua']*t,height(uy,t)],p['ua']+p['ub']]
    if s=='delayed_launch_meeting':
        tau=t-p['delay'];y=height(uy,t);w=y/tau+G*tau/2;test(y>0 and tau>0 and close(height(w,tau),y),'physical meeting');return [t,w,[p['ua']*t,y]]
    if s=='horizontal_rebound':
        e=p['e'];x=ux*flight(uy);x2=ux*flight(e*uy);return [x,[ux,e*uy],[x+x2,(e*uy)**2/(2*G)]]
    if s=='smooth_oblique_rebound':
        # use vector reflection formula v_after=v_before-(1+e)*(v_before dot n)*n
        th=radians(th);vy=p['vy'];e=p['e'];nx,ny=-sin(th),cos(th);dot=ux*nx+vy*ny;vx2=ux-(1+e)*dot*nx;vy2=vy-(1+e)*dot*ny;test(dot<0 and close(vx2*nx+vy2*ny,-e*dot),'restitution');return [[ux*cos(th)+vy*sin(th),dot],[vx2,vy2],hypot(vx2,vy2)]
    if s=='horizontal_release_then_rebound':
        v=G*flight(0,h);t2=flight(p['e']*v);return [v,t2,ux*t2]
    if s in ('energy_ramp_to_flight','ramp_flight_rebound_three_stages'):
        v=sqrt(p['u0']**2-2*G*h);x=v*cos(radians(th));y=v*sin(radians(th));t=flight(y,h);vy=y-G*t;test(close(height(y,t,h),0) and vy<0,'physical landing');
        if s=='energy_ramp_to_flight':return [v,h+y*y/(2*G),x*t]
        return [v,[x,vy],x*(t+flight(-p['e']*vy))]
    if s=='zero_tension_release':
        r=p['radius'];k=p['k'];b=p['b'];ph=acos(-k);v2=G*r*k;H=b+r*(1-cos(ph));test(close(G*r*(2+3*k)-2*G*r*(1-cos(ph)),v2),'zero tension energy');return [None,degrees(ph),H,H+v2*sin(ph)**2/(2*G)]
    if s=='elastic_energy_horizontal_release':
        E=p['mod']*p['extension']**2/(2*p['L']);u=sqrt(2*E/p['mass']);test(p['extension']<p['L'],'physical spring');return [E,u,u*flight(0,h)]
    if s=='energy_descent_then_horizontal_flight':
        v=sqrt(p['u0']**2+2*G*p['d']);return [v,v*flight(0,h),hypot(v,G*flight(0,h))]
    raise ValueError(s)

def verify_answer(ans,ex,qid):
    typ=ans['type']
    if typ=='number':test(isinstance(ex,(int,float)) and close(ans['value'],ex) and isfinite(ans['value']),'numeric answers')
    elif typ in ('ordered_pair','unordered_set'):
        test(len(ans['items'])==len(ex),'pair lengths')
        for a,x in zip(ans['items'],ex):verify_answer(a,x,qid)
    elif typ=='interval':
        test(ans['lower_inclusive'] and ans['upper_inclusive'] and ex[0]<=ex[1],'interval boundaries');verify_answer(ans['lower'],ex[0],qid);verify_answer(ans['upper'],ex[1],qid)
    elif typ=='expression':
        if ex[0]=='coeff':
            test(close(ans['coefficients']['x'],ex[1]) and close(ans['coefficients']['x^2'],-ex[2]),'trajectory coefficients')
            mm=re.fullmatch(r'\(([-\d/]+)\)\*x-\(([-\d/]+)\)\*x\^2',ans['canonical']);test(mm is not None,'symbolic format');test(close(float(Fraction(mm[1])),ex[1]) and close(float(Fraction(mm[2])),ex[2]),'exact coefficient values')
        else:
            m=re.fullmatch(r'(\d+)/(\d+)-10\*x/(\d+)',ans['canonical']);test(m is not None and close(int(m[1])/int(m[2]),ex[1]) and close(-10/int(m[3]),ex[2]),'exact derivative')
    elif typ=='manual':test(ex is None,'manual item type')
    elif typ=='choice':test(ex is None,'conceptual choice')
    else:raise ValueError(typ)
counts=Counter(q['mode'] for q in questions);test(counts=={'MC':74,'SHORT':122,'WRITTEN':68},'bank counts');test(len({q['id'] for q in questions})==264,'unique IDs');test(len({(q['mode'],q['prompt_md'],json.dumps([p['prompt_md'] for p in q.get('parts',[])],ensure_ascii=False)) for q in questions})==264,'unique full questions')
for q in questions:
    try:
        test(q['g_m_s2']==10 and q['source'].startswith('Original'),'scope metadata');test(q['lesson'] in range(1,9),'lesson mapping');
        if q['mode']=='MC':test(len(q['options_md'])==4 and len(set(q['options_md']))==4 and 0<=q['correct_index']<4,'MC structure')
        if q['skill']=='conceptual_reasoning':test(q['options_md'][q['correct_index']]==q['answer']['display'],'conceptual correct index');continue
        e=expected(q['skill'],q['parameters'])
        if q['mode']=='WRITTEN':
            test(q['marks']==sum(p['marks'] for p in q['parts']) and 5<=q['marks']<=12,'exam mark total');test(len(e)==len(q['parts']),'exam part count')
            for p,x in zip(q['parts'],e):
                test(len(p['mark_scheme'])==p['marks'] and p['solution_md'] and p['hint_md'],'mark scheme and solution');verify_answer(p['answer'],x,q['id'])
        else:
            test(q['solution_md'] and q['hint_md'],'standalone solution and hint');verify_answer(q['answer'],e[q['part_index']],q['id']);
            if q['mode']=='MC' and q['answer']['type']=='number':test(q['options_md'][q['correct_index']]==q['answer']['display'],'numeric correct index')
    except Exception as ex:raise AssertionError(q['id']+' '+q['skill']+': '+str(ex)) from ex
for p in sorted((ROOT/'lessons').glob('*.md')):
    s=p.read_text();test('Learning objectives.' in s and 'Worked example' in s and 'Stop & Think.' in s and 'Your Turn' in s and 'Exam tip.' in s,'lesson structure');
    for asset in re.findall(r'\]\((assets/[^)]+)\)',s):test((ROOT/asset).exists(),'lesson image link')
assert len(list((ROOT/'lessons').glob('*.md')))==8
print('Independent calculation and structural checks PASSED')
for k,v in sorted(checks.items()):print(f'{k}: {v}')
print('Total assertions:',sum(checks.values()))
print('Manual derivations / mark criteria are not machine-graded; review during integration.')
