"""Deterministic author-generated practice for 9231 §3.1; no external dependencies."""
from math import sqrt, sin, cos, atan, atan2, tan, radians, degrees, isfinite, acos
from pathlib import Path
from collections import Counter
import json, random, hashlib
ROOT=Path(__file__).resolve().parent
G=10
R=random.Random(9231031)
TOPICS=['fm_projectiles_components','fm_projectiles_flight_events','fm_projectiles_trajectories','fm_projectiles_inverse','fm_projectiles_direction','fm_projectiles_constraints','fm_projectiles_stages','fm_projectiles_combined']
SOURCE='Original Maths4U practice; not an official Cambridge question.'
def f(x):
    if abs(x)<1e-11:return '0'
    return f'{x:.10g}'
def n(x):return '0' if abs(x)<1e-11 else f'{x:.3g}'
def a(x):return f'{x:.1f}'
def num(x,unit='',angle=False,exact=False):
    return {'type':'number','value':float(x),'canonical':f(x),'display':(a(x) if angle else n(x)) + ('°' if angle else (' '+unit if unit else '')),'unit':'degree' if angle else unit,'rounding':'1dp' if angle else '3sf','accept_equivalent':True}
def pair(vals,labels,units=None,kind='ordered_pair',angles=False):
    units=units or ['']*len(vals)
    return {'type':kind,'items':[num(v,u,angle=angles) for v,u in zip(vals,units)],'labels':labels,'display':'; '.join((l+' = '+(a(v)+'°' if angles else n(v)+(' '+u if u else ''))) for l,v,u in zip(labels,vals,units)),'rounding':'per_item'}
def mixed(items,labels):return {'type':'ordered_pair','items':items,'labels':labels,'display':'; '.join(l+' = '+v['display'] for l,v in zip(labels,items)),'rounding':'per_item'}
def interval(lo,hi,unit='',angle=False):
    return {'type':'interval','lower':num(lo,unit,angle),'upper':num(hi,unit,angle),'lower_inclusive':True,'upper_inclusive':True,'display':f'[{a(lo) if angle else n(lo)}, {a(hi) if angle else n(hi)}]'+('°' if angle else (' '+unit if unit else '')),'rounding':'per_item'}
def expr(A,C):
    from fractions import Fraction
    Aex=str(Fraction(A).limit_denominator(100000)); Cex=str(Fraction(C).limit_denominator(100000))
    return {'type':'expression','canonical':f'({Aex})*x-({Cex})*x^2','coefficients':{'x':A,'x^2':-C},'variable':'x','display':f'y = ({Aex})x − ({Cex})x²','rounding':'equivalent symbolic or coefficients within numeric tolerance','accept_equivalent':True}
def manual(answer):return {'type':'manual','display':answer,'rounding':'manual'}
def part(q,ans,sol,method,wrong=None,marks=2,hint=None):
    assert marks>=1
    if marks==1: scheme=[{'mark':'B1','criterion':method}]
    else:
        scheme=[{'mark':'M1','criterion':method}]
        if marks==4:scheme.append({'mark':'M1','criterion':'Apply the second independent condition or complete the algebraic elimination as shown in the solution.'})
        if marks>=3:scheme.append({'mark':'A1','criterion':'Obtain the correct intermediate quantities or simplified relation shown in the worked solution, with the relevant physical root or sign.'})
        scheme += [{'mark':'A1','criterion':'Obtain '+ans['display']+'; accept equivalent correct form and units.'}]
    return {'prompt_md':q,'answer':ans,'solution_md':sol,'hint_md':hint or method,'marks':marks,'mark_scheme':scheme,'distractors':wrong or []}
def scalar(q,value,unit,sol,method,wrong=None,marks=2,angle=False):return part(q,num(value,unit,angle),sol,method,wrong,marks)
def scenario(skill,stem,parts,level='core',**params):return {'skill':skill,'stem_md':stem,'parts':parts,'difficulty':level,'parameters':params}
def pos(ux,uy,t,h=0):return ux*t,h+uy*t-5*t*t
def T(uy,h=0):return (uy+sqrt(uy*uy+20*h))/10
def ab(ux,uy):return degrees(atan2(uy,ux))
def launch(ux,uy,h=0):return f'A particle is projected from a point {f(h)+" m above horizontal ground" if h else "on horizontal ground"}. Its initial horizontal and signed upward vertical velocity components are ${f(ux)}$ and ${f(uy)}$ m/s, respectively.'
def check_close(a,b):assert abs(a-b)<1e-7*max(1,abs(a),abs(b)),(a,b)
# Each family supplies a different mathematical model. Parameters vary by deterministic RNG.
def c_resolve(r):
    u=r.choice([15,20,25,30,35,40]);angle=r.randint(24,72);ux=u*cos(radians(angle));uy=u*sin(radians(angle));t=r.choice([.3,.4,.5,.6,.7,.8]);x,y=pos(ux,uy,t);vy=uy-10*t
    return scenario('resolve_elevation',f'A particle is projected from ground with speed {u} m/s at {angle}° above horizontal.',[
        part('Find the initial horizontal and vertical components.',pair([ux,uy],['horizontal','vertical'],['m/s','m/s']),f'$u_x={u}\\cos {angle}^\\circ={n(ux)}$, $u_y={u}\\sin {angle}^\\circ={n(uy)}$ m/s.','Resolve using cosine horizontally and sine vertically.'),
        scalar(f'Find the horizontal displacement after {t} s.',x,'m',f'$x={u}\\cos {angle}^\\circ\\times {t}={n(x)}$ m.','Use constant horizontal velocity.',[u*t,uy*t,ux]),
        scalar(f'Find the speed after {t} s.',sqrt(ux*ux+vy*vy),'m/s',f'$v_x={n(ux)}$, $v_y={u}\\sin {angle}^\\circ-10({t})={n(vy)}$. Using unrounded components, $v=\\sqrt{{v_x^2+v_y^2}}={n(sqrt(ux*ux+vy*vy))}$ m/s.','Find both velocity components and use Pythagoras.',[u,abs(vy),ux],3)],ux=ux,uy=uy,t=t)
def c_vertical(r):
    u=r.randint(16,36);ang=r.randint(16,64);ux=u*sin(radians(ang));uy=u*cos(radians(ang));t=r.choice([.4,.6,.8]);x,y=pos(ux,uy,t)
    return scenario('angle_from_vertical',f'A ball is thrown towards the right with speed {u} m/s at an angle of {ang}° to the upward vertical, from ground.',[
        scalar('Find the horizontal component of initial velocity.',ux,'m/s',f'$u_x={u}\\sin {ang}^\\circ={n(ux)}$ m/s, because the angle is measured from vertical.','Use sine for the component opposite the stated angle.',[uy,u,u/2]),
        scalar(f'Find the height after {t} s.',y,'m',f'$y={u}\\cos {ang}^\\circ({t})-5({t})^2={n(y)}$ m.','Use the vertical component and signed acceleration.',[uy*t,ux*t-5*t*t,uy*t+5*t*t],3),
        scalar(f'Find the vertical component of velocity after {t} s.',uy-10*t,'m/s',f'$v_y={u}\\cos {ang}^\\circ-10({t})={n(uy-10*t)}$ m/s.','Apply $v=u+at$ vertically.',[uy,uy+10*t,ux])],ux=ux,uy=uy,t=t)
def c_down(r):
    ux=r.randint(8,20);uy=-r.randint(2,9);h=r.randint(18,30);t=r.choice([.5,.7,.9]);x,y=pos(ux,uy,t,h);vy=uy-10*t;v=sqrt(ux*ux+vy*vy)
    return scenario('signed_downward_components',launch(ux,uy,h),[
        scalar(f'Find the height above ground after {t} s.',y,'m',f'$H={h}+({uy})({t})-5({t})^2={n(y)}$ m.','Add launch height to signed vertical displacement.',[y-h,h-uy*t-5*t*t,h+uy*t]),
        scalar(f'Find the vertical component of velocity after {t} s, taking upwards as positive.',vy,'m/s',f'$v_y={uy}-10({t})={n(vy)}$ m/s.','Keep the negative sign.',[-vy,uy,uy+10*t]),
        scalar(f'Find the speed after {t} s.',v,'m/s',f'$v=\\sqrt{{{ux}^2+({f(vy)})^2}}={n(v)}$ m/s.','Use the magnitude of the resultant velocity.',[abs(vy),ux,ux+abs(vy)])],ux=ux,uy=uy,h=h,t=t)
def c_at_time(r):
    ux=r.randint(6,24);uy=r.randint(12,26);t=r.choice([.6,.8,1.0,1.2,1.4]);x,y=pos(ux,uy,t);vy=uy-10*t
    return scenario('position_velocity_same_clock',launch(ux,uy),[
        part(f'Find the coordinates of the particle after {t} s.',pair([x,y],['x','y'],['m','m']),f'$x={ux}({t})={n(x)}$, $y={uy}({t})-5({t})^2={n(y)}$.','Use the same elapsed time in the two component equations.',marks=3),
        scalar(f'Find the signed direction angle (positive above horizontal) after {t} s.',ab(ux,vy),'',f'$v_y={uy}-10({t})={n(vy)}$, $v_x={ux}$. $\\beta=\\tan^{{-1}}({f(vy)}/{ux})={a(ab(ux,vy))}^\\circ$.','Use the ratio of velocity components, not the ratio of positions.',[ab(ux,uy),ab(x,y),-ab(ux,vy)],3,True),
        scalar('Find the magnitude of the acceleration throughout the flight.',10,'m/s²','Only gravity acts, so acceleration has magnitude 10 m/s².','State the acceleration of free flight.',[0,ux,uy],1)],ux=ux,uy=uy,t=t)
def c_recover(r):
    ux=r.randint(7,19);uy=r.randint(12,24);t=r.choice([.5,.8,1,1.3]);x,y=pos(ux,uy,t);vy=uy-10*t;u=sqrt(ux*ux+uy*uy)
    return scenario('recover_components_at_time',f'At time {t} s after projection from horizontal ground, a particle has horizontal displacement {f(x)} m and signed vertical velocity component {f(vy)} m/s (upwards positive).',[
        scalar('Find the constant horizontal velocity component.',ux,'m/s',f'$u_x={f(x)}/{t}={ux}$ m/s.','Use $x=u_xt$.',[x,uy,ux*t]),
        scalar('Find the initial vertical velocity component.',uy,'m/s',f'$u_y=v_y+gt={f(vy)}+10({t})={uy}$ m/s.','Rearrange the vertical velocity equation.',[vy,vy-10*t,10*t]),
        part('Find the initial speed and projection angle.',mixed([num(u,'m/s'),num(ab(ux,uy),angle=True)],['speed','angle']),f'Using $u_x={ux}$, $u_y={uy}$, $u=\\sqrt{{{ux}^2+{uy}^2}}={n(u)}$ and $\\theta=\\tan^{{-1}}({uy}/{ux})={a(ab(ux,uy))}^\\circ$.','Reconstruct the magnitude and direction.',marks=3)],ux=ux,uy=uy,t=t)
# Lesson 2
def e_level(r):
    ux=r.randint(9,26);uy=r.randint(10,30);tt=T(uy);rr=ux*tt;hh=uy*uy/20
    return scenario('level_ground_results',launch(ux,uy),[
        scalar('Find the total time of flight.',tt,'s',f'$0={uy}t-5t^2$ gives $t=0$ or $t={f(tt)}$ s.','Reject the launch root.',[tt/2,tt*2,uy]),
        scalar('Find the horizontal range.',rr,'m',f'$R={ux}\\times {f(tt)}={n(rr)}$ m.','Multiply horizontal velocity by total flight time.',[rr/2,ux*uy,2*rr]),
        scalar('Find the greatest height above the ground.',hh,'m',f'$v_y=0$ at $t={f(uy/10)}$. $H={uy}^2/20={n(hh)}$ m.','Use $v_y=0$ at maximum height.',[hh*2,hh/2,uy],3)],ux=ux,uy=uy)
def e_raised(r):
    ux=r.randint(9,21);uy=r.randint(5,18);h=r.randint(5,24);tt=T(uy,h);rr=ux*tt;v=sqrt(ux*ux+uy*uy+20*h)
    return scenario('raised_upward_flight',launch(ux,uy,h),[
        scalar('Find the time to hit the ground.',tt,'s',f'$0={h}+{uy}t-5t^2$, so $T=({uy}+\\sqrt{{{uy}^2+20({h})}})/10={n(tt)}$ s; the other root is negative.','Use ground height zero, not vertical displacement zero.',[2*uy/10,uy/10,sqrt(2*h/10)],3),
        scalar('Find the horizontal distance to impact.',rr,'m',f'$T=({uy}+\\sqrt{{{uy}^2+20({h})}})/10$ is the positive ground-impact time. $R={ux}T={n(rr)}$ m.','Find the positive ground-impact time, then use $x=u_xt$.',[ux*2*uy/10,rr/2,ux]),
        scalar('Find the impact speed.',v,'m/s',f'$v^2={ux}^2+{uy}^2+20({h})$, so $v={n(v)}$ m/s.','Use the speed-height relation or both impact components.',[sqrt(ux*ux+uy*uy),sqrt(uy*uy+20*h),sqrt(ux*ux+20*h)],3)],ux=ux,uy=uy,h=h)
def e_horizontal(r):
    ux=r.randint(8,24);h=r.randint(4,35);tt=sqrt(h/5);rr=ux*tt;v=sqrt(ux*ux+20*h)
    return scenario('horizontal_projection',f'A particle is projected horizontally at {ux} m/s from a ledge {h} m above the floor.',[
        scalar('Find the time to reach the floor.',tt,'s',f'$h=5t^2$, giving $T=\\sqrt{{{h}/5}}={n(tt)}$ s.','Vertical initial velocity is zero.',[sqrt(h/10),h/5,ux/10]),
        scalar('Find the horizontal distance travelled.',rr,'m',f'$R={ux}\\sqrt{{{h}/5}}={n(rr)}$ m.','Use the falling time in the horizontal equation.',[ux*h/5,ux,rr/2]),
        scalar('Find the angle below horizontal at impact.',abs(ab(ux,-10*tt)),'',f'$v_y=-10T$; the downward angle is $\\tan^{{-1}}(10T/{ux})={a(abs(ab(ux,-10*tt)))}^\\circ$.','Use the impact velocity triangle.',[abs(ab(ux,-h)),90-abs(ab(ux,-10*tt)),0],3,True)],ux=ux,uy=0,h=h)
def e_down(r):
    ux=r.randint(8,22);uy=-r.randint(2,12);h=r.randint(8,32);tt=T(uy,h);rr=ux*tt;v=sqrt(ux*ux+uy*uy+20*h)
    return scenario('raised_downward_flight',launch(ux,uy,h),[
        scalar('Find the positive impact time.',tt,'s',f'$0={h}{uy:+}t-5t^2$; $T=({uy}+\\sqrt{{{uy}^2+20({h})}})/10={n(tt)}$ s.','Use negative initial vertical component and negative acceleration.',[T(-uy,h),sqrt(h/5),abs(uy)/10],3),
        scalar('Find horizontal distance travelled.',rr,'m',f'$x={ux}T={n(rr)}$ m.','Use the physical root in the horizontal equation.',[ux*T(-uy,h),ux*sqrt(h/5),rr/2]),
        scalar('Find the greatest height above the ground during flight, including launch.',h,'m','Initial vertical velocity is downward and acceleration is downward. The height decreases throughout, so the maximum is the launch height.','Check whether an apex occurs after launch.',[h+uy*uy/20,uy*uy/20,0],1)],ux=ux,uy=uy,h=h)
def e_crossings(r):
    t1=r.choice([.4,.6,.8,1,1.2]);t2=t1+r.choice([.6,.8,1,1.2,1.4]);uy=5*(t1+t2);height=5*t1*t2;ux=r.randint(9,22)
    return scenario('two_height_crossings',launch(ux,uy),[
        part(f'Find the two times when the height is {f(height)} m.',pair([t1,t2],['first time','second time'],['s','s'],kind='unordered_set'),f'$5t^2-{f(uy)}t+{f(height)}=0=5(t-{f(t1)})(t-{f(t2)})$. Both roots are positive and before landing.','Solve the height equation and retain both physical roots.',marks=3),
        scalar(f'Find the duration for which height is at least {f(height)} m.',t2-t1,'s',f'Height is at least the given value for ${f(t1)}\\le t\\le {f(t2)}$, so duration $={f(t2-t1)}$ s.','Use the interval between the two roots.',[t1,t2,t2+t1]),
        scalar(f'Find the horizontal distance between the two crossings of height {f(height)} m.',ux*(t2-t1),'m',f'$\\Delta x={ux}({f(t2)}-{f(t1)})={n(ux*(t2-t1))}$ m.','Multiply horizontal velocity by the time difference.',[ux*t1,ux*t2,ux*(t1+t2)])],ux=ux,uy=uy,t1=t1,t2=t2)
def e_equal_range(r):
    u=r.randint(15,38);angle=r.randint(18,40);theta2=90-angle;rr=u*u*sin(radians(2*angle))/10;h1=u*u*sin(radians(angle))**2/20;h2=u*u*sin(radians(theta2))**2/20
    return scenario('complementary_angles',f'A ball is projected from level ground with initial speed {u} m/s at {angle}° above horizontal.',[
        scalar('Find its horizontal range.',rr,'m',f'$R={u}^2\\sin({2*angle}^\\circ)/10={n(rr)}$ m.','Use the same-level range result.',[u*u*sin(radians(angle))/10,u*u/10,rr/2]),
        scalar('Find the other upward launch angle giving the same range at the same speed.',theta2,'',f'$\\sin2\\theta=\\sin {2*angle}^\\circ$. The distinct root is $2\\theta=180^\\circ-{2*angle}^\\circ$, so $\\theta={theta2}^\\circ$.','Solve the trigonometric equation for both possible angles.',[angle,2*angle,180-angle],3,True),
        scalar('Find the ratio of the greatest height of the steeper trajectory to that of the shallower trajectory.',h2/h1,'',f'$H_2/H_1=\\sin^2({theta2}^\\circ)/\\sin^2({angle}^\\circ)={n(h2/h1)}$.','Use maximum-height formula with each angle.',[h1/h2,sqrt(h2/h1),1])],u=u,theta=angle)
# Lesson 3
def tr_coeff(r):
    ux=r.randint(8,25);uy=r.randint(8,25);A=uy/ux;C=5/(ux*ux);rr=2*ux*uy/10;hh=uy*uy/20;u=sqrt(ux*ux+uy*uy)
    return scenario('reconstruct_from_exact_trajectory',f'A projectile from horizontal ground follows $y=\\frac{{{uy}}}{{{ux}}}x-\\frac{{5}}{{{ux*ux}}}x^2$.',[
        scalar('Find its horizontal velocity component.',ux,'m/s',f'$5/u_x^2=5/{ux*ux}$ gives $u_x={ux}$ m/s.','Compare the quadratic coefficient.',[uy,ux*ux,ux/2]),
        part('Find the initial speed and angle.',mixed([num(u,'m/s'),num(ab(ux,uy),angle=True)],['speed','angle']),f'$u_x={ux}$ and $u_y=({uy}/{ux}){ux}={uy}$. Hence $u={n(u)}$ m/s and $\\theta={a(ab(ux,uy))}^\\circ$.','Compare the linear coefficient, then reconstruct speed and angle.',marks=3),
        part('Find range and greatest height.',pair([rr,hh],['range','height'],['m','m']),f'The nonzero root is $x={f(A)}/{f(C)}={n(rr)}$ m, using the exact coefficients. Vertex height $A^2/(4C)={n(hh)}$ m.','Use the ground intercept and the vertex.',marks=3)],ux=ux,uy=uy)
def tr_two_points(r):
    ux=r.choice([10,12,15,20]);uy=r.randint(15,25);t1=r.choice([.4,.6,.8,1]);t2=t1+r.choice([.6,.8,1]);x1,y1=pos(ux,uy,t1);x2,y2=pos(ux,uy,t2);A=uy/ux;C=5/(ux*ux)
    return scenario('trajectory_from_two_points',f'A particle projected from ground passes through $({f(x1)},{f(y1)})$ and $({f(x2)},{f(y2)})$, with coordinates in metres.',[
        part('Find the equation of its trajectory in the form $y=Ax-Cx^2$.',expr(A,C),f'$A-{f(x1)}C={f(y1)}/{f(x1)}$, $A-{f(x2)}C={f(y2)}/{f(x2)}$. Subtract to obtain $C=5/{ux*ux}$ and $A={uy}/{ux}$. Thus $y=({uy}/{ux})x-(5/{ux*ux})x^2$.','Divide each point equation by its nonzero x-coordinate and solve the simultaneous equations.',marks=4),
        scalar('Find its initial vertical velocity component.',uy,'m/s',f'$u_x=\\sqrt{{5/C}}={ux}$ and $u_y=Au_x={uy}$ m/s.','Use both trajectory coefficients.',[ux,uy/2,ux+uy]),
        scalar('Find its greatest height.',uy*uy/20,'m',f'$H=u_y^2/20={n(uy*uy/20)}$ m.','Recover initial vertical speed, then use zero vertical velocity at the apex.',[uy*uy/10,uy,uy*uy/40])],ux=ux,uy=uy,t1=t1,t2=t2)
def tr_height(r):
    ux=r.randint(9,20);t1=r.choice([.4,.6,.8]);t2=t1+r.choice([.8,1,1.2,1.4]);uy=5*(t1+t2);h=5*t1*t2;A=uy/ux;C=5/(ux*ux)
    return scenario('cartesian_height_two_positions',f'A particle from ground has trajectory $y=\\frac{{{f(uy)}}}{{{ux}}}x-\\frac{{5}}{{{ux*ux}}}x^2$.',[
        part(f'Find both horizontal displacements at height {f(h)} m.',pair([ux*t1,ux*t2],['first','second'],['m','m'],kind='unordered_set'),f'Set $y={f(h)}$. The quadratic factors (up to a nonzero factor) as $(x-{f(ux*t1)})(x-{f(ux*t2)})=0$. Both points precede landing.','Solve the trajectory as a quadratic in x.',marks=3),
        scalar(f'Find the horizontal displacement when the particle is descending through height {f(h)} m.',ux*t2,'m',f'The two displacements are ${f(ux*t1)}$ and ${f(ux*t2)}$ m. Horizontal velocity is positive, so the later, descending point is ${f(ux*t2)}$ m.','Select the later of the two positive x roots.',[ux*t1,ux*(t1+t2),ux*(t2-t1)]),
        scalar(f'Find its speed when descending through height {f(h)} m.',sqrt(ux*ux+(uy-10*t2)**2),'m/s',f'$u_x={ux}$, $t={f(t2)}$, $v_y={f(uy)}-10t={f(uy-10*t2)}$. Speed $={n(sqrt(ux*ux+(uy-10*t2)**2))}$ m/s.','Recover the elapsed time and both velocity components.',[ux,abs(uy-10*t2),sqrt(ux*ux+uy*uy)],3)],ux=ux,uy=uy,t1=t1,t2=t2)
def tr_derive(r):
    ux=r.randint(9,22);uy=r.randint(12,28);d=r.randint(5,15);height=uy/ux*d-5*d*d/(ux*ux)
    return scenario('derive_cartesian',f'A projectile is launched from $O$ with speed $u$ at angle $\\theta$ above horizontal, with $0<\\theta<90^\\circ$.',[
        part('Derive the Cartesian equation of its trajectory from the horizontal and vertical displacement equations.',manual('$y=x\\tan\\theta-gx^2/(2u^2\\cos^2\\theta)$'),r'$x=ut\cos\theta$ and $y=ut\sin\theta-gt^2/2$. Hence $t=x/(u\cos\theta)$. Substitute into the second equation to obtain $y=x\tan\theta-gx^2/(2u^2\cos^2\theta)$.','Write both displacement equations and eliminate time explicitly.',marks=3),
        scalar(f'For initial components ({ux}, {uy}) m/s, find the height when $x={d}$ m.',height,'m',f'$y=({uy}/{ux})({d})-5({d})^2/{ux*ux}={n(height)}$ m.','Apply the derived trajectory with the specified components.',[uy/ux*d,5*d*d/(ux*ux),height/2]),
        scalar(f'For these components, find the nonzero horizontal intercept.',2*ux*uy/10,'m',f'$0=x({uy}/{ux}-5x/{ux*ux})$, so the nonzero root is ${f(2*ux*uy/10)}$ m.','Factor the trajectory at y = 0.',[ux*uy/10,uy/ux,ux],2)],ux=ux,uy=uy,d=d)
def tr_identity(r):
    ux=r.randint(8,22);uy=r.randint(14,26);t=r.choice([.6,.8,1,1.2,1.4]);x,y=pos(ux,uy,t);u=sqrt(ux*ux+uy*uy)
    return scenario('eliminate_projection_angle',f'At time {t} s after launch from ground, a projectile is at $({f(x)},{f(y)})$ m.',[
        part('Show that at any time $t$, $x^2+(y+5t^2)^2=u^2t^2$, where $u$ is initial speed.',manual('Derivation using squared horizontal and vertical displacement equations.'),r'$x=u\cos\theta\,t$ and $y+5t^2=u\sin\theta\,t$. Squaring and adding gives $u^2t^2(\cos^2\theta+\sin^2\theta)=u^2t^2$.','Square the two component displacement equations and add.',marks=3),
        scalar('Find the initial speed.',u,'m/s',f'$u=\\sqrt{{{f(x)}^2+({f(y)}+5({t})^2)^2}}/{t}={n(u)}$ m/s.','Apply the identity at the given point and time.',[sqrt(x*x+y*y)/t,ux,uy],3),
        scalar('Find the initial projection angle.',ab(ux,uy),'',f'$\\tan\\theta=({f(y)}+5({t})^2)/{f(x)}={f(uy/ux)}$; $\\theta={a(ab(ux,uy))}^\\circ$.','Use the ratio of corrected vertical and horizontal displacements.',[ab(x,y),90-ab(ux,uy),ab(ux,uy-10*t)],2,True)],ux=ux,uy=uy,t=t)
# Lesson 4
def inv_two_angles(r):
    # choose u,d and target y between zero and the vertex of the k quadratic
    u=r.choice([18,20,22,24,25,26,30]);d=r.randint(10,25);aa=5*d*d/(u*u);maxh=d*d/(4*aa)-aa;h=max(1,round(maxh*r.uniform(.28,.7),1));D=d*d-4*aa*(h+aa);assert D>0
    k1=(d-sqrt(D))/(2*aa);k2=(d+sqrt(D))/(2*aa);th1=degrees(atan(k1));th2=degrees(atan(k2));v1=u/sqrt(1+k1*k1);v2=u/sqrt(1+k2*k2);r1=2*v1*v1*k1/10;r2=2*v2*v2*k2/10
    check_close(d*k1-aa*(1+k1*k1),h);check_close(d*k2-aa*(1+k2*k2),h)
    return scenario('quadratic_in_tan_two_angles',f'A particle is projected from horizontal ground with speed {u} m/s and passes through the point $({d},{f(h)})$ m. Both possible projection angles are above horizontal.',[
        part('Obtain a quadratic equation in $k=\\tan\\theta$.',manual(f'({f(aa)})k² - {d}k + ({f(h+aa)}) = 0 (or equivalent)'),f'Using $\\sec^2\\theta=1+k^2$, ${f(h)}={d}k-\\frac{{5\\cdot{d}^2}}{{{u}^2}}(1+k^2)$. Rearranging gives $\\frac{{{5*d*d}}}{{{u*u}}}k^2-{d}k+({f(h)}+\\frac{{{5*d*d}}}{{{u*u}}})=0$.','Substitute the point into MF19 and use the secant identity.',marks=3),
        part('Find both possible angles of projection.',pair([th1,th2],['smaller angle','larger angle'],kind='unordered_set',angles=True),f'Using the exact quadratic coefficients gives $k={f(k1)}$ or ${f(k2)}$. Taking inverse tangent yields ${a(th1)}^\\circ$ and ${a(th2)}^\\circ$. Both are upward and the target is above ground.','Solve the quadratic before applying inverse tangent.',marks=3),
        part('Find the ranges corresponding to the smaller and larger angles respectively.',pair([r1,r2],['smaller-angle range','larger-angle range'],['m','m']),f'$R=u^2\\sin2\\theta/10$ gives ${n(r1)}$ m and ${n(r2)}$ m, using unrounded angles.','Use the equal-level range formula for each root.',marks=3)],'exam',u=u,d=d,h=h,k1=k1,k2=k2)
def inv_fixed_angle(r):
    theta=r.choice([30,35,40,45,50,55,60]);d=r.randint(15,38);h=-r.randint(2,14);den=d*tan(radians(theta))-h;u=sqrt(5*d*d/(cos(radians(theta))**2*den));tt=d/(u*cos(radians(theta)))
    return scenario('unknown_speed_fixed_angle',f'A particle is projected at {theta}° above horizontal from a platform {-h} m above horizontal ground and lands {d} m horizontally from the launch point.',[
        scalar('Find the initial speed.',u,'m/s',f'$-{abs(h)}={d}\\tan {theta}^\\circ-5({d})^2/(u^2\\cos^2 {theta}^\\circ)$. Rearrange to obtain $u={n(u)}$ m/s (positive root).','Use the vertical displacement relative to the platform.',[u*sqrt(2),u/2,d],3),
        scalar('Find time of flight.',tt,'s',f'$T={d}/(u\\cos {theta}^\\circ)={n(tt)}$ s, using unrounded speed.','Use the horizontal equation with the recovered initial speed.',[2*u*sin(radians(theta))/10,d/u,tt/2]),
        scalar('Find impact speed.',sqrt(u*u+20*abs(h)),'m/s',f'$v^2=u^2+20({abs(h)})$, hence $v={n(sqrt(u*u+20*abs(h)))}$ m/s.','Use the change in vertical height.',[u,u+sqrt(20*abs(h)),sqrt(20*abs(h))],2)],'exam',d=d,h=h,theta=theta,u=u)
def inv_range_height(r):
    rr=r.randint(24,72);hh=r.randint(4,18);uy=sqrt(20*hh);ux=5*rr/uy;u=sqrt(ux*ux+uy*uy);angle=ab(ux,uy)
    return scenario('recover_speed_angle_range_height',f'A projectile from horizontal ground has range {rr} m and greatest height {hh} m.',[
        scalar('Find the initial vertical velocity component.',uy,'m/s',f'$u_y=\\sqrt{{20({hh})}}={n(uy)}$ m/s.','Use zero vertical velocity at the highest point.',[sqrt(10*hh),hh,2*uy]),
        scalar('Find its horizontal velocity component.',ux,'m/s',f'$T=2u_y/10$ and $u_x={rr}/T={n(ux)}$ m/s.','Recover total flight time from the vertical component.',[rr/uy,2*ux,ux/2],3),
        part('Find the initial speed and projection angle.',mixed([num(u,'m/s'),num(angle,angle=True)],['speed','angle']),f'$u=\\sqrt{{u_x^2+u_y^2}}={n(u)}$ m/s and $\\theta=\\tan^{{-1}}(u_y/u_x)={a(angle)}^\\circ$.','Combine the two initial components.',marks=3)],'exam',rr=rr,hh=hh,ux=ux,uy=uy)
def inv_range_time(r):
    rr=r.randint(28,75);tt=r.choice([2.4,2.6,2.8,3,3.2,3.4,3.6]);ux=rr/tt;uy=5*tt;u=sqrt(ux*ux+uy*uy)
    return scenario('recover_speed_angle_range_time',f'A ball is projected upwards from horizontal ground, lands {rr} m away and remains in the air for {tt} s.',[
        part('Find the initial horizontal and vertical components.',pair([ux,uy],['horizontal','vertical'],['m/s','m/s']),f'$u_x={rr}/{tt}={n(ux)}$, and $0=u_y({tt})-5({tt})^2$ gives $u_y={n(uy)}$ m/s.','Use both displacement equations at landing.',marks=3),
        scalar('Find the initial speed.',u,'m/s',f'$u=\\sqrt{{u_x^2+u_y^2}}={n(u)}$ m/s.','Use Pythagoras on the initial components.',[ux,uy,ux+uy]),
        scalar('Find the angle of projection.',ab(ux,uy),'',f'$\\theta=\\tan^{{-1}}(u_y/u_x)={a(ab(ux,uy))}^\\circ$.','Use the ratio of initial components.',[90-ab(ux,uy),ab(ux,0),ab(uy,ux)],2,True)],'exam',rr=rr,tt=tt)
def inv_one_none(r):
    # exact discriminant with u=20, d=24: a=7.2, max target y=12.8
    u=r.choice([20,25,30,35,40]);d=u;aa=5;maxh=d*d/(4*aa)-aa;h=maxh+r.choice([1,2,3,4]);k=d/(2*aa);th=degrees(atan(k))
    return scenario('fixed_point_discriminant',f'A particle is projected from ground with fixed speed {u} m/s towards a point at horizontal distance {d} m.',[
        scalar('Find the largest height at that particular horizontal distance, by completing the square in $k=\\tan\\theta$.',maxh,'m',f'$y={d}k-5(1+k^2)=-5(k-{f(k)})^2+{f(maxh)}$. Its largest value is ${n(maxh)}$ m.','Complete the square for this fixed distance only.',[maxh+5,maxh/2,2*maxh],3),
        scalar('Find the angle that maximises the height at the stated fixed horizontal distance.',th,'',f'$k={f(k)}$ at the vertex of the quadratic, so $\\theta=\\tan^{{-1}}{f(k)}={a(th)}^\\circ$.','Take inverse tangent of the vertex k-value.',[45,90-th,2*th],2,True),
        part(f'Explain whether the particle can pass through the point $({d},{f(h)})$.',manual('No: the specified height exceeds the maximum at this horizontal distance.'),f'The quadratic expression at $x={d}$ is at most ${f(maxh)}$ m; ${f(h)}$ is larger. Equivalently the quadratic in k has negative discriminant.','Compare the target height with the fixed-distance maximum.',marks=2)],'exam',u=u,d=d,h=h)
# Lesson 5
def dir_slope(r):
    ux=r.randint(9,22);uy=r.randint(12,26);tt=r.choice([1.5,1.6,1.8,2,2.2]);tt=min(tt,1.8*uy/10);x,y=pos(ux,uy,tt);vy=uy-10*tt;v=sqrt(ux*ux+vy*vy);beta=ab(ux,vy)
    return scenario('tangent_from_trajectory',f'A particle from ground follows $y=\\frac{{{uy}}}{{{ux}}}x-\\frac{{5}}{{{ux*ux}}}x^2$.',[
        part('Find an expression for $dy/dx$.',{'type':'expression','canonical':f'{uy}/{ux}-10*x/{ux*ux}','variable':'x','display':f'{uy}/{ux} − 10x/{ux*ux}','rounding':'exact','accept_equivalent':True},f'Differentiate term by term: $dy/dx={uy}/{ux}-10x/{ux*ux}$.','Differentiate the trajectory.',marks=2),
        scalar(f'Find the signed direction angle (positive above horizontal) at $x={f(x)}$ m.',beta,'',f'$dy/dx={uy}/{ux}-10({f(x)})/{ux*ux}={f(vy/ux)}$. Thus $\\beta={a(beta)}^\\circ$.','Evaluate the tangent gradient and take inverse tangent.',[ab(x,y),ab(ux,uy),-beta],3,True),
        scalar(f'Find the speed at $x={f(x)}$ m.',v,'m/s',f'$u_x={ux}$ from the quadratic coefficient, $v_y=u_x(dy/dx)={f(vy)}$. Hence speed $={n(v)}$ m/s.','Use the horizontal component and slope to obtain vertical velocity.',[ux,abs(vy),ux+abs(vy)],3)],'exam',ux=ux,uy=uy,tt=tt)
def dir_pos_tangent(r):
    ux=r.choice([10,12,15,16,20]);uy=r.randint(12,24);tt=r.choice([1.4,1.6,1.8,2]);tt=min(tt,1.7*uy/10);x,y=pos(ux,uy,tt);m=(uy-10*tt)/ux;A=uy/ux;C=5/(ux*ux)
    return scenario('inverse_position_and_tangent',f'A projectile from horizontal ground passes through $({f(x)},{f(y)})$ m, where its velocity has gradient $\\frac{{{f(uy-10*tt)}}}{{{ux}}}$ relative to the horizontal.',[
        part('Find the equation of the trajectory $y=Ax-Cx^2$.',expr(A,C),f'Use $A-{f(x)}C={f(y)}/{f(x)}$ and $A-2({f(x)})C={f(uy-10*tt)}/{ux}$. Subtract to obtain $C=5/{ux*ux}$; then $A={uy}/{ux}$.','Combine position with tangent gradient, and solve the simultaneous equations.',marks=4),
        scalar('Find initial speed.',sqrt(ux*ux+uy*uy),'m/s',f'$u_x=\\sqrt{{5/C}}={ux}$, $u_y=Au_x={uy}$. Hence speed $={n(sqrt(ux*ux+uy*uy))}$ m/s.','Recover the components from the trajectory.',[ux,uy,sqrt(ux*ux+(uy-10*tt)**2)],3),
        scalar('Find initial angle of projection.',ab(ux,uy),'',f'$\\theta=\\tan^{{-1}}A={a(ab(ux,uy))}^\\circ$.','Use the linear coefficient.',[ab(ux,uy-10*tt),90-ab(ux,uy),ab(x,y)],2,True)],'exam',ux=ux,uy=uy,tt=tt)
def dir_event(r):
    ux=r.randint(8,18);uy=r.randint(19,30);theta=r.randint(20,45);target=-ux*tan(radians(theta));tt=(uy-target)/10;x,y=pos(ux,uy,tt);assert 0<tt<2*uy/10
    return scenario('time_at_direction',launch(ux,uy),[
        scalar(f'Find the time when motion is at {theta}° below horizontal.',tt,'s',f'$v_y=-{ux}\\tan {theta}^\\circ={f(target)}$. Solve ${uy}-10t={f(target)}$ to obtain $t={n(tt)}$ s.','Use negative tangent for a downward direction.',[(uy+target)/10,uy/10,2*uy/10],3),
        scalar(f'Find the height when the motion is at {theta}° below horizontal.',y,'m',f'Using $t=({uy}+{ux}\\tan {theta}^\\circ)/10$, $y={uy}t-5t^2={n(y)}$ m. The time precedes landing.','Substitute the direction-event time into vertical displacement.',[uy*tt,uy*uy/20,y/2]),
        scalar(f'Find the speed when the motion is at {theta}° below horizontal.',sqrt(ux*ux+target*target),'m/s',f'$v={ux}/\\cos {theta}^\\circ={n(sqrt(ux*ux+target*target))}$ m/s.','Use the constant horizontal component and the direction angle.',[ux,abs(target),ux+abs(target)])],ux=ux,uy=uy,theta=theta)
def dir_perp_plane(r):
    # construct a line through the event, with positive intercept x where line starts at y=0
    ux=r.randint(8,16);uy=r.randint(20,30);m=r.choice([1,1.25,1.5,2]);tt=(uy+ux/m)/10;x,y=pos(ux,uy,tt);x0=x-y/m;assert y>0 and x0>0
    return scenario('perpendicular_impact_on_incline',f'A projectile has initial components ({ux}, {uy}) m/s from horizontal ground. A smooth rising line has gradient {f(m)}. The projectile meets the line perpendicularly above ground.',[
        scalar('Find the time of perpendicular impact.',tt,'s',f'The velocity gradient must be $-1/{f(m)}$. So $({uy}-10t)/{ux}=-1/{f(m)}$, giving $t={n(tt)}$ s.','Use the negative reciprocal gradient.',[uy/10,2*uy/10,(uy-ux/m)/10],3),
        part('Find the coordinates of the impact point.',pair([x,y],['x','y'],['m','m']),f'Using $t=({uy}+{ux}/{f(m)})/10$, $x={ux}t={n(x)}$ and $y={uy}t-5t^2={n(y)}$ m.','Evaluate both displacement equations at the perpendicular event.',marks=3),
        scalar('Find the horizontal coordinate where the rising line intersects the horizontal ground.',x0,'m',f'At impact, $y={f(m)}(x-x_0)$, so $x_0=x-y/{f(m)}={n(x0)}$ m. The other intersection of the full line and parabola is before launch because the line has negative y-intercept.','Use point-gradient form for the surface.',[x,y,x+y/m],3)],'exam',ux=ux,uy=uy,m=m)
def dir_perp_vel(r):
    ux=r.randint(6,15);p=r.randint(5,12);q=ux*ux/p;uy=max(p+2,q+2)+r.choice([2,4,6]);t1=(uy-p)/10;t2=(uy+q)/10;assert t1>0 and t2<2*uy/10
    # give exact rational times via fractions to avoid roundoff in input. uy sometimes fractional; choose integral instead.
    uy=int(uy)+1;t1=(uy-p)/10;dt=(p+q)/10;t2=t1+dt;check_close(ux*ux+(uy-10*t1)*(uy-10*t2),0)
    return scenario('two_perpendicular_velocity_directions',f'A projectile from ground has initial components ({ux}, {uy}) m/s. At time {f(t1)} s its vertical velocity is positive. Its direction of motion is perpendicular to that direction at a later time $t$.',[
        scalar('Find its vertical velocity at the first instant.',p,'m/s',f'$v_{{y1}}={uy}-10({f(t1)})={p}$ m/s.','Apply the vertical velocity equation.',[-p,uy,10*t1]),
        scalar('Find the later time $t$.',t2,'s',f'Perpendicular gradients give $({p}/{ux})(({uy}-10t)/{ux})=-1$. Thus $v_{{y2}}=-{ux}^2/{p}$ and $t=({uy}+{ux}^2/{p})/10={n(t2)}$ s.','Use the negative reciprocal of the first direction gradient.',[t1,uy/10,2*uy/10],3),
        scalar('Find the height at the later instant when the directions are perpendicular.',pos(ux,uy,t2)[1],'m',f'$y={uy}t-5t^2={n(pos(ux,uy,t2)[1])}$ m. This time lies in the actual flight.','Substitute the later time in the displacement equation.',[uy*uy/20,uy*t2,pos(ux,uy,t1)[1]],2)],'exam',ux=ux,uy=uy,t1=t1,t2=t2)
# Lesson 6
def obs_wall(r):
    theta=r.choice([30,35,40,45,50,55,60]);d=r.randint(12,30);w=max(2,int(d*tan(radians(theta))*.45));u=sqrt(5*d*d/(cos(radians(theta))**2*(d*tan(radians(theta))-w)));tt=d/(u*cos(radians(theta)))
    return scenario('minimum_speed_fixed_angle_wall',f'A thin wall of height {w} m stands {d} m from a launch point on level ground. A particle is projected towards it at {theta}° above horizontal.',[
        scalar('Find the least launch speed for the particle to reach the wall top or higher.',u,'m/s',f'Set $y({d})={w}$: $u^2=5({d})^2/[\\cos^2{theta}^\\circ({d}\\tan{theta}^\\circ-{w})]$. Thus $u={n(u)}$ m/s. Greater speed increases the height at the wall.','Use equality at the threshold, with positive denominator.',[sqrt(5*d*d/(d*tan(radians(theta))-w)),u*sqrt(2),u/2],3),
        scalar('At this threshold speed, find the time at which the ball reaches the wall.',tt,'s',f'$t={d}/(u\\cos{theta}^\\circ)={n(tt)}$ s.','Use the constant horizontal speed.',[d/u,tt/2,2*tt]),
        part('Explain what changes if the ball must strictly clear the wall.',manual('The speed must be strictly greater than the threshold.'),'Equality gives the wall-top point exactly. Strict clearance requires $y(d)>w$ and therefore speed strictly greater than the calculated threshold.','Distinguish equality from strict inequality.',marks=1)],'exam',theta=theta,d=d,w=w,u=u)
def obs_angles(r):
    u=r.choice([18,20,22,24,25,28,30]);d=r.randint(10,20);aa=5*d*d/u**2;maxh=d*d/(4*aa)-aa;w=round(maxh*r.uniform(.3,.65),1);D=d*d-4*aa*(w+aa);assert D>0
    k1=(d-sqrt(D))/(2*aa);k2=(d+sqrt(D))/(2*aa);th1=degrees(atan(k1));th2=degrees(atan(k2))
    return scenario('fixed_speed_clearance_interval',f'A ball is projected from level ground at speed {u} m/s. A thin wall of height {f(w)} m is {d} m away. The upward angle may vary.',[
        part('Write a quadratic inequality in $k=\\tan\\theta$ expressing that the ball reaches the top or higher.',manual(f'({f(aa)})k² - {d}k + ({f(w+aa)}) ≤ 0 (or equivalent)'),f'$y={d}k-(5\\cdot{d}^2/{u}^2)(1+k^2)\\ge {f(w)}$. Thus $(5\\cdot{d}^2/{u}^2)k^2-{d}k+({f(w)}+5\\cdot{d}^2/{u}^2)\\le0$.','Translate clearance into a quadratic inequality.',marks=3),
        part('Find the interval of allowable projection angles, including the endpoints.',interval(th1,th2,angle=True),f'The two roots are $k={f(k1)}$ and ${f(k2)}$. The quadratic opens upwards, so $k$ lies between the roots. Taking inverse tangent gives ${a(th1)}^\\circ\\le\\theta\\le{a(th2)}^\\circ$ (endpoints rounded).','Solve between the two roots and convert to degrees.',marks=4),
        scalar('Find the range corresponding to the smaller limiting angle (the angle at which the ball just reaches the wall top).',u*u*sin(radians(2*th1))/10,'m',f'$R={u}^2\\sin(2\\theta_1)/10={n(u*u*sin(radians(2*th1))/10)}$ m with unrounded angle.','Use the range formula for the smaller root.',marks=2)],'exam',u=u,d=d,w=w)
def obs_slope(r):
    ux=r.randint(8,18);uy=r.randint(15,25);m=r.choice([.25,.4,.5,.75]);tt=2*(uy-m*ux)/10;assert tt>0;x=ux*tt;y=m*x;vy=uy-10*tt
    return scenario('landing_on_rising_slope',f'A particle starts at the foot of a rising slope whose equation is $y={f(m)}x$. Its initial components are ({ux}, {uy}) m/s. The slope extends indefinitely to the right.',[
        scalar('Find the nonzero time when it meets the slope.',tt,'s',f'At intersection, ${uy}t-5t^2={f(m)}({ux}t)$. Discard $t=0$; $t=({uy}-{f(m)}\\cdot{ux})/5={n(tt)}$ s.','Equate the vertical displacement to slope height at the same x.',[2*uy/10,tt/2,uy/10],3),
        scalar('Find the distance measured along the slope to the landing point.',sqrt(x*x+y*y),'m',f'$x={ux}T={n(x)}$, $y={f(m)}x={n(y)}$. Distance along slope $=\\sqrt{{x^2+y^2}}={n(sqrt(x*x+y*y))}$ m.','Distinguish horizontal and along-slope distances.',[x,y,x+y],3),
        scalar('Find the signed direction angle of velocity relative to horizontal at impact (positive above horizontal).',ab(ux,vy),'',f'$v_y={uy}-10T={f(vy)}$; $\\beta=\\tan^{{-1}}(v_y/{ux})={a(ab(ux,vy))}^\\circ$.','Use velocity components at the physical landing time.',[degrees(atan(m)),ab(ux,uy),-ab(ux,vy)],2,True)],'exam',ux=ux,uy=uy,m=m)
def obs_landing_zone(r):
    theta=r.randint(20,60);lo=r.randint(12,35);hi=lo+r.randint(8,18);fac=sin(radians(2*theta));u1=sqrt(10*lo/fac);u2=sqrt(10*hi/fac)
    return scenario('landing_zone_speed_interval',f'A ball is projected from ground at a fixed angle of {theta}° above horizontal. It must land between {lo} m and {hi} m from the launch point, inclusive.',[
        part('Find the allowable interval of initial speeds.',interval(u1,u2,'m/s'),f'$R=u^2\\sin({2*theta}^\\circ)/10$. Require ${lo}\\le R\\le{hi}$; solve for positive $u$ to give ${n(u1)}\\le u\\le{n(u2)}$ m/s (rounded endpoints).','Use monotonicity of range in the positive speed at fixed angle.',marks=4),
        scalar('For the least allowed speed, find the greatest height.',u1*u1*sin(radians(theta))**2/20,'m',f'$H=u_1^2\\sin^2{theta}^\\circ/20={n(u1*u1*sin(radians(theta))**2/20)}$ m.','Use the lower speed bound in the height formula.',[lo,hi,2*u1*u1*sin(radians(theta))**2/20]),
        scalar('For the largest allowed speed, find the time of flight.',2*u2*sin(radians(theta))/10,'s',f'$T=2u_2\\sin{theta}^\\circ/10={n(2*u2*sin(radians(theta))/10)}$ s.','Use the upper speed bound in the equal-level flight time.',[u2/10,2*u1*sin(radians(theta))/10,u2/5])], 'exam',theta=theta,lo=lo,hi=hi)
def obs_finite(r):
    ux=r.randint(9,18);uy=r.randint(18,28);t1=r.choice([.5,.6,.7,.8]);t2=t1+r.choice([.6,.8,1]);d1=ux*t1;d2=ux*t2;y1=pos(ux,uy,t1)[1];y2=pos(ux,uy,t2)[1];w=min(y1,y2)-r.choice([.5,1,1.5]);assert w>0
    return scenario('finite_width_obstacle',launch(ux,uy)+f' A flat-topped obstacle occupies the interval ${f(d1)}\\le x\\le {f(d2)}$ m and has height {f(w)} m.',[
        part('Find the heights of the unobstructed trajectory at the two ends of the obstacle.',pair([y1,y2],['near end','far end'],['m','m']),f'$t_1={f(d1)}/{ux}={f(t1)}$, $t_2={f(d2)}/{ux}={f(t2)}$. Substitute into $y={uy}t-5t^2$ to obtain ${n(y1)}$ and ${n(y2)}$ m.','Evaluate at both endpoints using the same trajectory.',marks=3),
        scalar('Find the minimum vertical clearance over the entire obstacle.',min(y1,y2)-w,'m',f'The trajectory is concave down, so its minimum on this closed interval occurs at an endpoint. Clearance $=\\min({f(y1)},{f(y2)})-{f(w)}={n(min(y1,y2)-w)}$ m.','Use concavity, not the maximum height.',[max(y1,y2)-w,w,uy*uy/20-w],3),
        part('Explain whether the projectile clears the whole obstacle.',manual('Yes; the minimum clearance is strictly positive.'),'Both endpoint heights exceed the obstacle top. A concave quadratic lies above the chord joining its endpoints, so the entire trajectory segment lies above the obstacle.','Use the minimum clearance and justify the interval argument.',marks=2)],'exam',ux=ux,uy=uy,d1=d1,d2=d2,w=w)
# Lesson 7
def meet_sim(r):
    ua=r.randint(7,18);ub=r.randint(5,14);t=r.choice([1,1.2,1.4,1.6,1.8]);uy=r.randint(14,25);D=(ua+ub)*t;h=uy*t-5*t*t
    return scenario('simultaneous_meeting',f'A and B are launched simultaneously from ground, A from $x=0$ with components ({ua}, {uy}) m/s and B from $x={f(D)}$ with components ({-ub}, {uy}) m/s. The positive x-direction is rightwards.',[
        scalar('Find the time when their horizontal coordinates agree.',t,'s',f'${ua}t={f(D)}-{ub}t$, giving $t={f(t)}$ s.','Use a common global clock and signed horizontal velocities.',[D/ua,D/ub,t/2],3),
        part('Show that they meet in flight, and find the point of meeting.',pair([ua*t,h],['x','y'],['m','m']),f'The vertical equations are identical. At $t={f(t)}$, $x={f(ua*t)}$, $y={uy}t-5t^2={f(h)}>0$, so both are airborne at the common point.','Check both coordinates and the physical flight interval.',marks=3),
        scalar('Find the relative horizontal speed.',ua+ub,'m/s',f'They move in opposite horizontal directions, so relative horizontal speed is ${ua}+{ub}={ua+ub}$ m/s.','Subtract the signed horizontal components.',[abs(ua-ub),ua,ub])], 'cross-topic',ua=ua,ub=ub,t=t,uy=uy)
def meet_delay(r):
    ua=r.randint(8,15);ub=r.randint(5,13);delay=r.choice([.5,.6,.8,1]);tau=r.choice([.8,1,1.2,1.4]);t=delay+tau;uy=r.randint(17,24);D=ua*t+ub*tau;ya=uy*t-5*t*t;uyb=(ya+5*tau*tau)/tau;assert ya>0
    return scenario('delayed_launch_meeting',f'A is launched from ground at $x=0$ with components ({ua}, {uy}) m/s. After {delay} s, B is launched from ground at $x={f(D)}$ with horizontal component {-ub} m/s and unknown upward component $w$. They meet while airborne.',[
        scalar('Find the time after A is launched when their horizontal positions agree.',t,'s',f'${ua}t={f(D)}-{ub}(t-{delay})$. Solve to get $t={f(t)}$ s; this is after B launches.','Use elapsed time $t-\\delta$ for B.',[D/(ua+ub),tau,t+delay],3),
        scalar('Find the required vertical component $w$ for B.',uyb,'m/s',f'At meeting, $y_A={uy}({f(t)})-5({f(t)})^2={f(ya)}$. B has elapsed time {f(tau)} s. Thus $w({f(tau)})-5({f(tau)})^2={f(ya)}$, so $w={n(uyb)}$ m/s.','Equate vertical positions using separate elapsed times.',[uy,ya/t,ya/tau],3),
        part('Find the meeting coordinates.',pair([ua*t,ya],['x','y'],['m','m']),f'$x={ua}({f(t)})={f(ua*t)}$, $y={f(ya)}$ m, both above ground.','Use A’s position at the meeting time.',marks=2)],'cross-topic',ua=ua,ub=ub,delay=delay,t=t,uy=uy)
def reb_floor(r):
    ux=r.randint(7,20);uy=r.randint(10,25);e=r.choice([.3,.4,.5,.6,.7,.8]);t1=uy/5;t2=e*uy/5;x1=ux*t1;x2=ux*t2;h2=(e*uy)**2/20
    return scenario('horizontal_rebound',launch(ux,uy)+f' The floor is smooth and the coefficient of restitution with the floor is {e}.',[
        scalar('Find horizontal distance from launch to the first impact.',x1,'m',f'$T_1={uy}/5={f(t1)}$ s, so $R_1={ux}T_1={n(x1)}$ m.','Use the positive ground-intercept time.',[x1/2,x1*e,x1*2]),
        part('Find the velocity components immediately after the first impact.',pair([ux,e*uy],['horizontal','vertical'],['m/s','m/s']),f'Incoming components are $({ux},-{uy})$. Smooth floor leaves horizontal velocity unchanged; restitution gives $v_y^+={e}({uy})={f(e*uy)}$.','Apply restitution to the normal component only.',marks=3),
        part('Find the horizontal distance from launch to the second landing and the greatest height during the second flight.',pair([x1+x2,h2],['total horizontal distance','second-flight maximum height'],['m','m']),f'Second flight time $T_2=2({e})({uy})/10={f(t2)}$ s. Total distance $={n(x1+x2)}$ m; second height $=({e}\\cdot{uy})^2/20={n(h2)}$ m.','Restart the clock at impact and add distances.',marks=4)],'cross-topic',ux=ux,uy=uy,e=e)
def reb_incline(r):
    ux=r.randint(5,15);vy=-r.randint(6,15);theta=r.choice([25,30,35,40,45]);e=r.choice([.4,.5,.6,.7]);c=cos(radians(theta));s=sin(radians(theta));vs=ux*c+vy*s;vn=-ux*s+vy*c;vx2=vs*c+e*vn*s;vy2=vs*s-e*vn*c;v=sqrt(vx2*vx2+vy2*vy2)
    check_close(vx2*c+vy2*s,vs);check_close(-vx2*s+vy2*c,-e*vn)
    return scenario('smooth_oblique_rebound',f'Immediately before impact with a fixed smooth plane inclined at {theta}° above the rightward horizontal, a particle has components ({ux}, {vy}) m/s. It strikes the upper side. The coefficient of restitution is {e}.',[
        part('Find the incident components along the upward plane and along the outward normal.',pair([vs,vn],['along plane','outward normal'],['m/s','m/s']),f'$v_s={ux}\\cos{theta}^\\circ+({vy})\\sin{theta}^\\circ={n(vs)}$, $v_n=-{ux}\\sin{theta}^\\circ+({vy})\\cos{theta}^\\circ={n(vn)}$.','Resolve into tangential and normal directions.',marks=3),
        part('Find the horizontal and upward vertical velocity components immediately after impact.',pair([vx2,vy2],['horizontal','vertical'],['m/s','m/s']),f'$v_s^+=v_s$, $v_n^+=-{e}v_n$. Resolve back: $v_x^+=v_s\\cos{theta}^\\circ-v_n^+\\sin{theta}^\\circ={n(vx2)}$, $v_y^+=v_s\\sin{theta}^\\circ+v_n^+\\cos{theta}^\\circ={n(vy2)}$ m/s.','Reverse and scale only the normal component, then resolve back.',marks=4),
        scalar('Find the speed immediately after impact.',v,'m/s',f'$v^+=\\sqrt{{(v_s)^2+({e}v_n)^2}}={n(v)}$ m/s.','Find the magnitude after applying restitution.',[sqrt(ux*ux+vy*vy),e*sqrt(ux*ux+vy*vy),abs(vs)],2)],'cross-topic',ux=ux,vy=vy,theta=theta,e=e)
def reb_drop(r):
    ux=r.randint(8,20);h=r.randint(5,25);e=r.choice([.4,.5,.6,.7,.8]);t1=sqrt(h/5);vy=10*t1;t2=2*e*vy/10
    return scenario('horizontal_release_then_rebound',f'A particle is released horizontally at {ux} m/s from height {h} m above a smooth floor. The coefficient of restitution is {e}.',[
        scalar('Find the magnitude of the vertical component immediately before first impact.',vy,'m/s',f'$v_y^2=20({h})$, so its magnitude is ${n(vy)}$ m/s.','Use vertical motion from rest.',[10*h,sqrt(10*h),ux]),
        scalar('Find the time between first and second impacts.',t2,'s',f'Upward rebound speed component $={e}\\sqrt{{20({h})}}$. Second flight time $=2e\\sqrt{{20h}}/10={n(t2)}$ s.','Apply restitution then equal-level flight time.',[t1,t2/2,2*t1],3),
        scalar('Find the horizontal distance between the first and second impacts.',ux*t2,'m',f'$\\Delta x={ux}T_2={n(ux*t2)}$ m.','Horizontal component is unchanged by the smooth floor.',[ux*t1,ux*t2/2,ux*(t1+t2)])],'cross-topic',ux=ux,h=h,e=e)
# Lesson 8
def combo_ramp(r):
    h=r.choice([1.5,2,2.5,3,3.5]);u0=r.randint(10,18);theta=r.choice([25,30,35,40,45]);v=sqrt(u0*u0-20*h);ux=v*cos(radians(theta));uy=v*sin(radians(theta));tt=T(uy,h);hh=h+uy*uy/20;rr=ux*tt
    return scenario('energy_ramp_to_flight',f'A particle travels up a smooth straight ramp rising {h} m at {theta}° above horizontal. Its speed at the foot, on horizontal ground, is {u0} m/s. It leaves the end of the ramp tangentially and then flies without further interference.',[
        scalar('Find its speed as it leaves the ramp.',v,'m/s',f'Conservation of energy: $v^2={u0}^2-20({h})$, so $v={n(v)}$ m/s.','Use the vertical rise in the energy equation.',[u0,sqrt(u0*u0+20*h),u0*cos(radians(theta))],3),
        scalar('Find the greatest height above ground.',hh,'m',f'At release, $u_y=v\\sin{theta}^\\circ$. Additional rise $=u_y^2/20$. Total height $={h}+u_y^2/20={n(hh)}$ m.','Use the launch height plus the additional vertical rise.',[hh-h,h,u0*u0/20],3),
        scalar('Find the horizontal distance travelled after release before hitting ground.',rr,'m',f'$T=(u_y+\\sqrt{{u_y^2+20({h})}})/10={n(tt)}$ s. Then $R=v\\cos{theta}^\\circ T={n(rr)}$ m.','Use unequal-level flight and the release components.',[ux*2*uy/10,ux*sqrt(h/5),rr/2],3)],'cross-topic',h=h,u0=u0,theta=theta)
def combo_circle(r):
    radius=r.choice([1.2,1.5,2,2.5,3]);b=r.randint(1,4);k=r.choice([.3,.4,.5,.6,.7,.8]);u2=G*radius*(2+3*k);releaseh=b+radius*(1+k);v2=G*radius*k;rise=v2*(1-k*k)/20;ang=degrees(acos(-k))
    return scenario('zero_tension_release',f'A particle on a light string of length {radius} m moves in a vertical circle from its lowest point, {b} m above horizontal ground, with initial speed $\\sqrt{{{f(u2)}}}$ m/s. It detaches when tension first becomes zero on the rising part, then moves freely without further interference. Let $\\phi$ be the angle from the downward vertical.',[
        part('Obtain the energy and radial equations before release.',manual('v² = u² − 20r(1 − cos φ); T − mg cos φ = mv²/r.'),f'Energy: $v^2={f(u2)}-20({radius})(1-\\cos\\phi)$. Inward radial equation: $T-mg\\cos\\phi=mv^2/{radius}$.','Use energy and resolve the radial force towards the centre.',marks=3),
        scalar('Find $\\phi$ when release occurs.',ang,'',f'At zero tension, $v^2=-10({radius})\\cos\\phi$. Combining equations gives $\\cos\\phi=-{k}$, hence $\\phi={a(ang)}^\\circ$ on the rising half.','Set tension equal to zero and eliminate speed squared.',[90,180-ang,180],3,True),
        scalar('Find the height above ground at release.',releaseh,'m',f'$H={b}+{radius}(1-\\cos\\phi)={n(releaseh)}$ m.','Convert the angle from downward vertical into a height.',[b+radius,b+radius*k,releaseh-b]),
        scalar('Find the greatest height above ground during subsequent free flight.',releaseh+rise,'m',f'Release speed squared $=10({radius})({k})={f(v2)}$. Upward component squared $=v^2\\sin^2\\phi={f(v2*(1-k*k))}$. Hence greatest height $={f(releaseh)}+v_y^2/20={n(releaseh+rise)}$ m.','Use tangent velocity at release, then zero vertical velocity at apex.',[releaseh,releaseh+v2/20,releaseh+v2*k*k/20],3)],'cross-topic',radius=radius,b=b,k=k)
def combo_spring(r):
    mass=r.choice([.4,.5,.6,.8,1]);mod=r.choice([12,15,18,20,24]);L=r.choice([.4,.5,.6]);extension=r.choice([x for x in [.2,.3,.4,.5] if x<L]);h=r.randint(3,15);E=mod*extension*extension/(2*L);u=sqrt(2*E/mass);tt=sqrt(h/5)
    return scenario('elastic_energy_horizontal_release',f'A particle of mass {mass} kg is launched along a smooth horizontal platform {h} m above ground by a light spring of natural length {L} m and modulus {mod} N, initially compressed {extension} m. It starts from rest and loses contact at the spring’s natural length, then reaches the platform edge with unchanged speed and flies horizontally.',[
        scalar('Find the initial elastic energy stored in the spring.',E,'J',f'$E=\\lambda x^2/(2l)={mod}({extension})^2/(2({L}))={n(E)}$ J.','Apply the elastic potential-energy formula.',[2*E,E/2,mod*extension],2),
        scalar('Find the speed as it leaves the edge.',u,'m/s',f'$\\tfrac12({mass})u^2=E$, so $u=\\sqrt{{2E/{mass}}}={n(u)}$ m/s.','Convert elastic energy into kinetic energy on the smooth platform.',[sqrt(E/mass),2*u,u/2],3),
        scalar('Find the horizontal distance from the edge to the ground-impact point.',u*tt,'m',f'$T=\\sqrt{{{h}/5}}={n(tt)}$ s. Range from edge $=uT={n(u*tt)}$ m.','Start free flight with horizontal velocity only.',[u,u*tt/2,u*h/5],3)],'cross-topic',mass=mass,mod=mod,L=L,extension=extension,h=h)
def combo_ramp_bounce(r):
    h=r.choice([1.5,2,2.5,3]);u0=r.randint(10,18);theta=r.choice([30,40,45,50]);e=r.choice([.4,.5,.6,.7]);v=sqrt(u0*u0-20*h);ux=v*cos(radians(theta));uy=v*sin(radians(theta));tt=T(uy,h);incoming=uy-10*tt;vup=-e*incoming;rr=ux*tt;rr2=2*ux*vup/10
    return scenario('ramp_flight_rebound_three_stages',f'A particle travels up a smooth ramp rising {h} m at {theta}° to horizontal, starting on ground at {u0} m/s. It leaves the end tangentially, reaches the smooth horizontal ground without obstruction and rebounds. Coefficient of restitution with the ground is {e}.',[
        scalar('Find the speed at the end of the ramp.',v,'m/s',f'$v^2={u0}^2-20({h})$, hence $v={n(v)}$ m/s.','Use conservation of energy on the ramp.',[u0,sqrt(u0*u0+20*h),v/2],3),
        part('Find the velocity components just before the first ground impact.',pair([ux,incoming],['horizontal','vertical'],['m/s','m/s']),f'$u_x=v\\cos{theta}^\\circ={n(ux)}$, $u_y=v\\sin{theta}^\\circ={n(uy)}$. $T=(u_y+\\sqrt{{u_y^2+20h}})/10={n(tt)}$ s. Thus $v_y^-=u_y-10T={n(incoming)}$ m/s.','Compute the release components and the positive ground-impact time.',marks=4),
        scalar('Find the total horizontal distance from the end of the ramp to the second ground impact.',rr+rr2,'m',f'First range $=u_xT={n(rr)}$ m. Rebound vertical component $=-{e}v_y^-={n(vup)}$ m/s, so second range $=2u_xv_y^+/10={n(rr2)}$ m. Sum $={n(rr+rr2)}$ m.','Apply restitution and add the two free-flight ranges.',[rr,rr2,rr*(1+e)],4)],'cross-topic',h=h,u0=u0,theta=theta,e=e)
def combo_edge(r):
    # particle leaves top of a smooth hill horizontally after descending height d
    d=r.randint(2,10);h=r.randint(3,12);u0=r.randint(4,12);u=sqrt(u0*u0+20*d);tt=sqrt(h/5);v=sqrt(u*u+20*h)
    return scenario('energy_descent_then_horizontal_flight',f'A particle moves along a smooth track, descending vertically by {d} m before reaching a horizontal end {h} m above the floor. Its speed at the start is {u0} m/s. It leaves the end horizontally.',[
        scalar('Find the horizontal launch speed at the end.',u,'m/s',f'$u^2={u0}^2+20({d})$, so $u={n(u)}$ m/s.','Use conservation of energy over the descent.',[u0,sqrt(20*d),sqrt(u0*u0+20*h)],3),
        scalar('Find the distance from the edge to the impact point measured horizontally.',u*tt,'m',f'$T=\\sqrt{{{h}/5}}$, hence $R=uT={n(u*tt)}$ m.','Use the height of the edge, not the total height loss.',[u*sqrt(d/5),u*sqrt((d+h)/5),u*tt/2],3),
        scalar('Find the speed just before impact.',v,'m/s',f'$v^2=u^2+20({h})={u0}^2+20({d+h})$, so $v={n(v)}$ m/s.','Use the total vertical descent for the final speed.',[u,u0,sqrt(u0*u0+20*h)],2)],'cross-topic',d=d,h=h,u0=u0)
FAMILIES=[
[c_resolve,c_vertical,c_down,c_at_time,c_recover],
[e_level,e_raised,e_horizontal,e_down,e_crossings,e_equal_range],
[tr_coeff,tr_two_points,tr_height,tr_derive,tr_identity],
[inv_two_angles,inv_fixed_angle,inv_range_height,inv_range_time,inv_one_none],
[dir_slope,dir_pos_tangent,dir_event,dir_perp_plane,dir_perp_vel],
[obs_wall,obs_angles,obs_slope,obs_landing_zone,obs_finite],
[meet_sim,meet_delay,reb_floor,reb_incline,reb_drop],
[combo_ramp,combo_circle,combo_spring,combo_ramp_bounce,combo_edge]]
# Two conceptual MCQs per lesson, explicitly target misconceptions.
CONCEPTS=[
[("What is the acceleration at the highest point of an oblique projectile's flight?",['10 m/s² vertically downwards','Zero','10 m/s² horizontally','It reverses direction'],'Gravity continues acting at the apex.'),('The angle of projection is measured from the upward vertical. Which component uses sine?',['Horizontal component','Vertical component','Both components','Neither component'],'The horizontal component is opposite the angle measured from vertical.')],
[('When is the formula $R=u^2\\sin2\\theta/g$ valid as the landing range?',['An upward projectile lands on the launch level','Every downward projection','Whenever the ground is horizontal, regardless of launch height','Only when the angle is 45°'],'The nonzero time root $2u_y/g$ assumes zero net vertical displacement.'),('An upward projectile reaches a positive height twice before landing. Which statement is correct?',['Speeds are equal, vertical components have opposite signs','Velocity vectors are identical','Horizontal velocity reverses','The second speed is always greater'],'At equal heights, vertical speed magnitudes match and horizontal velocity is constant.')],
[('Which step is necessary to derive the Cartesian trajectory from component equations?',['Eliminate elapsed time using $t=x/u_x$','Set vertical velocity to zero','Set horizontal acceleration equal to $g$','Substitute the range formula for every x'],'Eliminate time between the two displacements.'),('For $y=Ax-Cx^2$ with $C>0$, which determines the horizontal initial velocity?',['$C$','Only $A$','The launch height only','The total mass'],'Compare $C=g/(2u_x^2)$.')],
[('Why use $k=\\tan\\theta$ when the initial speed and a target point are known?',['It changes the trajectory equation into a quadratic in k','It guarantees exactly one angle','It removes gravity from the model','It makes the speed equal to k'],'Use $\\sec^2\\theta=1+\\tan^2\\theta$.'),('A quadratic gives two positive roots for $k=\\tan\\theta$. What should you do?',['Find both angles and check their physical validity','Always discard the larger root','Take only the larger angle','Average the roots'],'Both upward roots can describe physical trajectories.')],
[('For a projectile at $(x,y)$, which expression gives the tangent of its signed direction angle?',['$dy/dx$','$y/x$','$dx/dy$','$u/g$'],'The direction is tangent to the trajectory, not the chord from launch.'),('A rising straight surface has gradient 2. What is the gradient of a perpendicular velocity?',['$-1/2$','$2$','$-2$','$1/2$'],'Perpendicular finite gradients multiply to -1.')],
[('At fixed upward projection angle, the threshold wall-clearing speed is obtained by setting which condition?',['Trajectory height at the wall equals the wall height','Maximum height equals wall height regardless of wall location','Horizontal velocity is zero','Flight time is zero'],'Just reaching the wall top imposes a position equality at its horizontal coordinate.'),('A concave-down projectile trajectory passes above both ends of a flat-topped obstacle. What follows?',['It stays above the obstacle over the full interval','It must dip below the top between the ends','Only its maximum determines clearance','No inference is possible'],'A concave-down graph lies above its chord over the interval.')],
[('Two projectiles trace curves that cross. What must also hold for a collision?',['They reach the intersection at the same global time','They must have equal speed','They must have equal launch angles','They must have equal horizontal velocity'],'A collision requires simultaneous equality of both coordinates.'),('On impact with a fixed smooth plane, which velocity component is unchanged?',['Tangential component','Normal component','Both components','Neither component in every case'],'Restitution acts on the normal component; the smooth-plane tangential component is unchanged.')],
[('When a string becomes slack and a particle detaches, what determines its initial free-flight direction?',['The instantaneous tangent velocity','The radius pointing towards the centre','The vertical direction regardless of motion','The horizontal direction regardless of motion'],'Position and tangent velocity carry across the transition.'),('A ball leaves a ramp travelling downwards. When is its greatest height in the subsequent free flight?',['At release','When vertical velocity becomes zero later','At the first ground impact','Exactly halfway through the flight'],'Its initial vertical velocity is negative and gravity continues to accelerate it downwards.')]
]
counts=Counter();questions=[];seen=set();families_seen=Counter();used_stems=set()
def sid(stem):return hashlib.sha256(stem.encode()).hexdigest()[:16]
def common(lesson,mode,skill,level,prompt):
    counts[mode]+=1;return {'id':f'prj9231-{mode.lower()}-{counts[mode]:03}', 'topic_id':TOPICS[lesson-1],'lesson':lesson,'mode':mode,'skill':skill,'difficulty':level,'source':SOURCE,'prompt_md':prompt,'g_m_s2':10,'syllabus':'9231 §3.1' if lesson<=6 else '9231 §3.1 application / cross-topic'}
def new_scenario(family):
    # Ensure distinct instantiated scenarios; derive family key from all parameters, not merely stem.
    for _ in range(3000):
        sc=family(R);key=(sc['skill'],json.dumps(sc['parameters'],sort_keys=True))
        if key not in used_stems:used_stems.add(key);families_seen[sc['skill']]+=1;return sc
    raise RuntimeError('Unable to find unused parameter set for '+family.__name__)
def register(q):
    key=(q['mode'],q['prompt_md'],json.dumps(q.get('parts',[]),sort_keys=True))
    assert key not in seen, q['id'];seen.add(key);questions.append(q)
def make_concept(lesson,record):
    prompt,opts,why=record;q=common(lesson,'MC','conceptual_reasoning','core' if lesson<=6 else 'cross-topic',prompt);opts=list(opts);correct=opts[0];R.shuffle(opts);q.update(options_md=opts,correct_index=opts.index(correct),answer={'type':'choice','display':correct},hint_md='Identify the physical or mathematical condition.',solution_md=why);register(q)

# Preceding subparts needed in a standalone solution (zero-based indices).
DEPENDENCIES={
 'trajectory_from_two_points':{1:[0],2:[0,1]},'quadratic_in_tan_two_angles':{1:[0],2:[0,1]},
 'unknown_speed_fixed_angle':{1:[0],2:[0]},'recover_speed_angle_range_height':{1:[0],2:[0,1]},
 'recover_speed_angle_range_time':{1:[0],2:[0]},'fixed_point_discriminant':{1:[0]},
 'tangent_from_trajectory':{2:[0]},'inverse_position_and_tangent':{1:[0],2:[0]},
 'perpendicular_impact_on_incline':{2:[0,1]},'two_perpendicular_velocity_directions':{1:[0],2:[0,1]},
 'minimum_speed_fixed_angle_wall':{1:[0]},'fixed_speed_clearance_interval':{1:[0],2:[0,1]},
 'landing_on_rising_slope':{1:[0],2:[0]},'landing_zone_speed_interval':{1:[0],2:[0]},
 'finite_width_obstacle':{1:[0]},'delayed_launch_meeting':{2:[0]},'horizontal_rebound':{2:[0,1]},
 'smooth_oblique_rebound':{1:[0],2:[0]},'horizontal_release_then_rebound':{2:[1]},
 'energy_ramp_to_flight':{1:[0],2:[0]},'zero_tension_release':{1:[0],2:[0,1]},
 'elastic_energy_horizontal_release':{1:[0],2:[0,1]},'ramp_flight_rebound_three_stages':{1:[0],2:[0,1]},
 'energy_descent_then_horizontal_flight':{1:[0]}}
def standalone_solution(sc,p):
    i=sc['parts'].index(p)
    inds=DEPENDENCIES.get(sc['skill'],{}).get(i,[])+[i]
    return '\n\n'.join(sc['parts'][j]['solution_md'] for j in inds)

def make_mc(lesson,family):
    for _ in range(100):
        sc=new_scenario(family);eligible=[p for p in sc['parts'] if p['answer']['type']=='number' and p['distractors']]
        if not eligible:
            paired=[p for p in sc['parts'] if p['answer']['type'] in ('unordered_set','interval') and ((p['answer'].get('items') or [p['answer'].get('lower')])[0] or {}).get('rounding')=='1dp']
            if not paired:raise RuntimeError('No suitable MC case for '+family.__name__)
            p=paired[0];ans=p['answer'];vals=[x['value'] for x in ans['items']] if ans['type']=='unordered_set' else [ans['lower']['value'],ans['upper']['value']];lo,hi=vals
            fmt=lambda l,h: (f'{a(l)}° and {a(h)}°' if ans['type']=='unordered_set' else f'[{a(l)}°, {a(h)}°]')
            right=fmt(lo,hi);opts=[right,fmt(lo,(lo+hi)/2),fmt((lo+hi)/2,hi),fmt(90-hi,90-lo)]
            if len(set(opts))!=4:opts[-1]=fmt(lo/2,hi/2)
            if len(set(opts))!=4:continue
            R.shuffle(opts);q=common(lesson,'MC',sc['skill'],sc['difficulty'],sc['stem_md']+' '+p['prompt_md']);q.update(options_md=opts,correct_index=opts.index(right),answer=ans,hint_md=p['hint_md'],solution_md=standalone_solution(sc,p),part_index=sc['parts'].index(p),parameters=sc['parameters']);register(q);return
        p=R.choice(eligible);ans=p['answer'];actual=ans['value'];angle=ans['rounding']=='1dp';formatv=lambda v:(a(v)+'°' if angle else n(v)+(' '+ans['unit'] if ans['unit'] else ''));right=formatv(actual);wrong=[]
        for v in p['distractors']:
            if not isfinite(v):continue
            opt=formatv(v)
            if opt!=right and opt not in wrong:wrong.append(opt)
        if len(wrong)<3:
            # Generic fallback only when the model's intended errors collapse numerically.
            for v in [actual/2,actual*2,actual+1,actual-1,0,actual+2,actual-2,actual*1.1]:
                opt=formatv(v)
                if opt!=right and opt not in wrong:wrong.append(opt)
                if len(wrong)>=3:break
        if len(wrong)<3:continue
        opts=[right]+wrong[:3];R.shuffle(opts);q=common(lesson,'MC',sc['skill'],sc['difficulty'],sc['stem_md']+' '+p['prompt_md']);q.update(options_md=opts,correct_index=opts.index(right),answer=ans,hint_md=p['hint_md'],solution_md=standalone_solution(sc,p),part_index=sc['parts'].index(p),parameters=sc['parameters']);register(q);return
    raise RuntimeError('No MC case')
def make_short(lesson,family,variant):
    sc=new_scenario(family);eligible=[p for p in sc['parts'] if p['answer']['type']!='manual'];p=eligible[variant%len(eligible)]
    q=common(lesson,'SHORT',sc['skill'],sc['difficulty'],sc['stem_md']+' '+p['prompt_md']);# All prior dependencies included in a collapsible solution, not the prompt.
    prior=sc['parts'][:sc['parts'].index(p)];sol='\n\n'.join(x['solution_md'] for x in prior if x['answer']['type']!='manual')
    q.update(answer=p['answer'],hint_md=p['hint_md'],solution_md=standalone_solution(sc,p),part_index=sc['parts'].index(p),parameters=sc['parameters']);register(q)
def make_exam(lesson,family):
    sc=new_scenario(family);q=common(lesson,'WRITTEN',sc['skill'],'exam' if lesson<=6 else 'cross-topic',sc['stem_md']);parts=[]
    for i,p in enumerate(sc['parts']):
        x={k:v for k,v in p.items() if k!='distractors'};x['label']=chr(97+i);parts.append(x)
    # Some derivation stems are generic; full question includes its numeric subparts. 
    q.update(parts=parts,marks=sum(p['marks'] for p in parts),parameters=sc['parameters'],hint_md='Choose the event and set up equations before calculating.',marking_note='Teacher-authored M/A/B guidance; not an official Cambridge scheme. Award method marks independently when appropriate and follow through consistent values.');register(q)
# Additional targets: 74 MC, 122 SHORT, 68 multipart WRITTEN. Existing content must be deduplicated.
mc_targets=[9,9,9,10,10,10,8,9];short_targets=[15,15,15,17,17,17,13,13];exam_targets=[6,8,8,10,10,10,7,9]
assert sum(mc_targets)==74 and sum(short_targets)==122 and sum(exam_targets)==68
for i,fs in enumerate(FAMILIES,1):
    for c in CONCEPTS[i-1]:make_concept(i,c)
    # skip purely paired/manual numerical cases only if no scalar eligible
    for j in range(mc_targets[i-1]-2):make_mc(i,fs[j%len(fs)])
    for j in range(short_targets[i-1]):make_short(i,fs[j%len(fs)],j//len(fs))
    for j in range(exam_targets[i-1]):make_exam(i,fs[j%len(fs)])
# Check all answers, option uniqueness and marks before writing.
for q in questions:
    assert q['prompt_md'] and q['id'] and q['topic_id']
    if q['mode']=='MC':assert len(q['options_md'])==4 and len(set(q['options_md']))==4 and 0<=q['correct_index']<4
    if q['mode']=='WRITTEN':
        assert 5<=q['marks']<=12 and len(q['parts'])>=2,(q['id'],q['marks'])
        for p in q['parts']:assert len(p['mark_scheme'])==p['marks']
    else:assert q['solution_md'] and q['answer']
assert dict(counts)=={'MC':74,'SHORT':122,'WRITTEN':68},counts
bundle={'schema_version':'projectiles-9231-intermediate-v1','course_id':'maths4u-9231-mechanics','chapter_name':'Projectiles','g_m_s2':10,'questions':questions}
(ROOT/'questions.json').write_text(json.dumps(bundle,indent=2,ensure_ascii=False))
manifest={'counts':dict(counts),'total':len(questions),'model_families':len(set(q['skill'] for q in questions if q['skill']!='conceptual_reasoning')),'per_lesson':{str(i):dict(Counter(q['mode'] for q in questions if q['lesson']==i)) for i in range(1,9)},'source':SOURCE,'notes':'All numbers are newly generated practice variants. Deduplicate against repository; not a direct import schema.'}
(ROOT/'manifest.json').write_text(json.dumps(manifest,indent=2))
# human-readable review with answers and mark guidance; not intended for students before practice
with (ROOT/'bank_review.md').open('w') as out:
    out.write('# Projectiles — original question bank and teacher review\n\nUse $g=10$ m/s². Numerical answers 3 s.f., angles 1 d.p. unless specified. Cross-topic material is tagged.\n\n')
    for i in range(1,9):
        out.write(f'\n## Lesson {i}\n')
        for q in [q for q in questions if q['lesson']==i]:
            out.write(f"\n### {q['id']} · {q['mode']} · {q['skill']}\n\n{q['prompt_md']}\n\n")
            if q['mode']=='WRITTEN':
                for p in q['parts']:
                    out.write(f"**({p['label']}) [{p['marks']}]** {p['prompt_md']}\n\n**Answer:** {p['answer']['display']}\n\n{p['solution_md']}\n\n")
                    out.write('Marking: '+'; '.join(m['mark']+': '+m['criterion'] for m in p['mark_scheme'])+'\n\n')
            else:
                if q['mode']=='MC':out.write('\n'.join(f'- {chr(65+j)}. {o}' for j,o in enumerate(q['options_md']))+'\n\n')
                out.write(f"**Answer:** {q['answer']['display']}\n\n{q['solution_md']}\n\n")
print(json.dumps(manifest,indent=2))
