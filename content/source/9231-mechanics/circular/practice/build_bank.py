"""Deterministic original question bank. Run with Python 3 + sympy."""
from pathlib import Path
import math,json,random,collections
import sympy as S
from sympy import Rational as Q,sqrt,pi
D=Path(__file__).parent
g=10
RNG=random.Random(923115)
SLUGS=['angular-motion','horizontal-friction','conical-surfaces','banked-roads','multiple-constraints','vertical-forces','first-events','loss-of-contact','subsequent-flight','exam-modelling']

def L(x):return '$'+S.latex(S.simplify(x))+'$'
def d(x):return '$'+S.latex(S.simplify(x))+'$'
def val(x):return float(S.N(x,16))
def fmt(x):return f'{val(x):.3g}'
def num(x,unit='',exact=False,angle=False):
    x=S.simplify(x); v=val(x); assert math.isfinite(v)
    return {'type':'numeric','display':L(x)+(' '+unit if unit else ''),'expression':str(x),'numeric_value':v,'unit':unit,'exact_required':exact,'rounding':{'kind':'decimal_places' if angle else 'significant_figures','digits':1 if angle else 3},'approx_display':(f'{v:.1f}' if angle else fmt(x))+(' '+unit if unit else '')}
def ang(c):
    a=num(S.acos(c)*180/pi,'degrees',False,True);a['display']=a['approx_display'];return a
def interval(lo,hi,unit='',incl=(True,True)):
    lo=S.simplify(lo);hi=S.simplify(hi); assert val(lo)<=val(hi)
    return {'type':'interval','display':('$'+S.latex(lo)+('\\leq' if incl[0] else '<')+' z '+('\\leq' if incl[1] else '<')+S.latex(hi)+'$ '+unit).strip(),'lower_expression':str(lo),'upper_expression':str(hi),'lower':val(lo),'upper':val(hi),'include_lower':incl[0],'include_upper':incl[1],'unit':unit,'variable':'z','rounding':{'kind':'significant_figures','digits':3}}
def state(x):return {'type':'classification','display':x,'accepted':[x]}
def part(q,a,method,sol,marks=2):
    if not isinstance(a,dict):a=num(a)
    if marks==1:ms=[{'code':'B1','marks':1,'criterion':'State '+a['display']+'.'}]
    elif marks==2:ms=[{'code':'M1','marks':1,'criterion':method},{'code':'A1','marks':1,'criterion':'Obtain '+a['display']+'.'}]
    else:ms=[{'code':'M1','marks':1,'criterion':method},{'code':'DM1','marks':1,'criterion':'Substitute the stated geometry/parameters and combine equations correctly.'},{'code':'A'+str(marks-2),'marks':marks-2,'criterion':'Obtain '+a['display']+' with the required interpretation.'}]
    return {'prompt_md':q,'answer':a,'hint_md':method,'solution_md':sol,'marks':marks,'mark_scheme':ms}
models=[]
def model(lesson,skill,fn,cross=None):models.append((lesson,skill,fn,cross))
# Each variant v changes data, not only the wording; each family has its own mechanics model.
def angular(i):
    r=Q(4+i,2);n=12+3*i;m=Q(2+i,5);w=2*pi*n/60;v=r*w;a=r*w*w
    p=f'A particle of mass {L(m)} kg moves at constant speed on a smooth horizontal table in a circle of radius {L(r)} m. A taut central string holds it in the path. It makes {n} revolutions per minute.'
    return p,[part('Find its angular speed.',num(w,'rad/s'),'Convert rpm to rad/s.',f'$\\omega=2\\pi({n})/60={S.latex(w)}$.'),part('Find its linear speed.',num(v,'m/s'),'Use $v=r\\omega$.',f'$v={S.latex(r)}({S.latex(w)})={S.latex(v)}$.'),part('Find the tension.',num(m*a,'N'),'Resolve inward, using $T=mr\\omega^2$.',f'$T={S.latex(m)}({S.latex(r)})({S.latex(w)})^2={S.latex(S.simplify(m*a))}$ N.')]
model(1,'rpm_conversion',angular)
def period(i):
    r=Q(3+i,2);p=Q(5+i,2);w=2*pi/p;v=r*w
    return f'A particle travels uniformly around a horizontal circle of radius {L(r)} m, completing each revolution in {L(p)} s.',[part('Find the frequency.',num(1/p,'Hz'),'Take the reciprocal of the period.',f'$f=1/P={S.latex(1/p)}$ Hz.'),part('Find the speed.',num(v,'m/s'),'Use circumference divided by period.',f'$v=2\\pi r/P={S.latex(S.simplify(v))}$.'),part('Find the radial acceleration.',num(v*v/r,'m/s^2'),'Use $v^2/r$.',f'$a_r=v^2/r={S.latex(S.simplify(v*v/r))}$.' )]
model(1,'period_and_frequency',period)
def accel_inverse(i):
    a=3+i;v=5+i;r=Q(v*v,a);w=Q(a,v)
    return f'A particle moves with constant speed {v} m/s and inward acceleration {a} m/s² in a horizontal circle.',[part('Find the radius.',num(r,'m'),'Rearrange $a_r=v^2/r$.',f'$r={v}^2/{a}={S.latex(r)}$ m.'),part('Find the angular speed.',num(w,'rad/s'),'Use $a_r=v\\omega$.',f'$\\omega={a}/{v}={S.latex(w)}$.'),part('Find the time for one revolution.',num(2*pi/w,'s'),'Use $2\\pi/\\omega$.',f'$P=2\\pi/({S.latex(w)})={S.latex(2*pi/w)}$.')]
model(1,'inverse_radius',accel_inverse)
def ratio(i):
    r=Q(2+i,2);q=2+i;w=Q(3+i,2);m=Q(2+i,3)
    return f'Particles A and B, each of mass {L(m)} kg, rotate with the same angular speed {L(w)} rad/s in separate horizontal circles. A has radius {L(r)} m and B has radius {q} times that of A.',[part('Find the ratio of the speed of B to the speed of A.',num(q),'Use $v=r\\omega$.',f'$v_B/v_A=r_B/r_A={q}$.',1),part('Find the inward resultant force on B.',num(m*q*r*w*w,'N'),'Use the radius of B in $mr\\omega^2$.',f'$F_B=({S.latex(m)})({q})({S.latex(r)})({S.latex(w)})^2={S.latex(S.simplify(m*q*r*w*w))}$.'),part('If A and B instead have equal linear speeds, find the ratio of their radial accelerations B:A.',num(Q(1,q)),'Use $a_r=v^2/r$ for equal speeds.',f'$a_B/a_A=r_A/r_B=1/{q}$.',1)]
model(1,'compare_orbits',ratio)
# Lesson 2
def rough_disc(i):
    m=Q(3+i,2);r=Q(4+i,2);mu=Q(3+i,10);w=sqrt(mu*g/(4*r));f=m*r*w*w
    return f'A particle of mass {L(m)} kg is at radius {L(r)} m on a rough horizontal rotating disc. The coefficient of friction is {L(mu)}. The disc initially has angular speed {L(w)} rad/s and the particle co-rotates.',[part('Find the actual friction.',num(f,'N'),'Resolve inward at the given angular speed.',f'$F=mr\\omega^2={S.latex(f)}$ N.'),part('Find the maximum angular speed for co-rotation.',num(sqrt(mu*g/r),'rad/s'),'Set $mr\\omega^2=\\mu mg$ at the limit.',f'$\\omega_{{max}}=\\sqrt{{\\mu g/r}}={S.latex(S.simplify(sqrt(mu*g/r)))}$.'),part('Find the maximum static friction.',num(mu*m*g,'N'),'Vertically $R=mg$.',f'$F_{{max}}=\\mu mg={S.latex(mu*m*g)}$.')]
model(2,'disc_static_friction',rough_disc)
def counter(i):
    m=2+i;M=3+i;r=Q(3+i,2);mu=Q(1+i,5);lo=max(S.Integer(0),(M-mu*m)*g/(m*r));hi=(M+mu*m)*g/(m*r);w0=sqrt(M*g/(m*r))
    return f'A particle P of mass {m} kg co-rotates at radius {L(r)} m on a rough horizontal disc. A light string through a smooth central hole supports a stationary hanging particle Q of mass {M} kg. The coefficient of friction is {L(mu)}.',[part('Find the tension.',num(M*g,'N'),'Balance forces on Q.',f'$T=Mg={M*g}$ N.',1),part('Find the full interval of possible angular speeds z.',interval(sqrt(lo),sqrt(hi),'rad/s'),'Use signed inward friction and $|F|\\leq\\mu mg$.',f'$T+F=mr z^2$, so $|mr z^2-Mg|\\leq\\mu mg$. This gives ${S.latex(lo)}\\leq z^2\\leq {S.latex(hi)}$ and the stated nonnegative interval.',3),part('Find the angular speed at which the friction is zero.',num(w0,'rad/s'),'Put $F=0$ in the radial equation.',f'$z^2=Mg/(mr)={S.latex(S.simplify(w0*w0))}$.' )]
model(2,'counterweight_speed_range',counter)
def cylinder(i):
    m=Q(2+i,2);r=Q(3+i,2);mu=Q(2+i,5);w=2*sqrt(g/(mu*r));N=m*r*w*w
    return f'A particle of mass {L(m)} kg moves with a rough upright rotating cylindrical wall of radius {L(r)} m, with no floor support. The coefficient of friction is {L(mu)}. Its angular speed is {L(w)} rad/s.',[part('Find the inward normal reaction.',num(N,'N'),'Use $R=mr\\omega^2$.',f'$R=mr\\omega^2={S.latex(S.simplify(N))}$.'),part('Find the actual upward friction.',num(m*g,'N'),'There is no vertical acceleration.',f'$F=mg={S.latex(m*g)}$ N.',1),part('Find the least angular speed that prevents slipping vertically.',num(sqrt(g/(mu*r)),'rad/s'),'Use $mg\\leq\\mu mr\\omega^2$.',f'$\\omega_{{min}}=\\sqrt{{g/(\\mu r)}}={S.latex(S.simplify(sqrt(g/(mu*r))))}$.')]
model(2,'rotating_cylinder',cylinder)
def linked(i):
    m=1+i;M=2+i;r=Q(2+i,2);s=r+1;w=2+i;T2=M*s*w*w;T1=T2+m*r*w*w
    return f'Particles P ({m} kg) and Q ({M} kg) lie on the same radial line of a smooth rotating horizontal table at radii {L(r)} m and {L(s)} m. A taut string joins O to P and a second taut string joins P to Q. They rotate together at {w} rad/s.',[part('Find the tension in PQ.',num(T2,'N'),'Resolve Q inward.',f'$T_2=M s\\omega^2={S.latex(T2)}$ N.'),part('Find the tension in OP.',num(T1,'N'),'Resolve P inward; PQ pulls P outward.',f'$T_1-T_2=mr\\omega^2$, so $T_1={S.latex(T2)}+{S.latex(m*r*w*w)}={S.latex(T1)}$.'),part('Find the ratio of their speeds Q:P.',num(s/r),'They have the same angular speed.',f'$v_Q/v_P=s/r={S.latex(s/r)}$.')]
model(2,'linked_horizontal_particles',linked)
# Lesson 3
def cone_pend(i):
    L0=Q(5+i,2);c=Q(3,5) if i%2==0 else Q(4,5);s=sqrt(1-c*c);m=Q(3+i,2);r=L0*s;w=sqrt(g/(L0*c))
    return f'A particle of mass {L(m)} kg is attached to a light inextensible string of length {L(L0)} m. It moves in a horizontal circle with the string making angle theta to the downward vertical, where $\\cos\\theta={S.latex(c)}$.',[part('Find the orbit radius.',num(r,'m'),'Use $r=L\\sin\\theta$.',f'$r=L\\sqrt{{1-\\cos^2\\theta}}={S.latex(r)}$.'),part('Find the tension.',num(m*g/c,'N'),'Resolve vertically.',f'$T\\cos\\theta=mg$, giving $T={S.latex(m*g/c)}$.'),part('Find the speed.',num(r*w,'m/s'),'Combine vertical and radial equations.',f'$T\\sin\\theta=mv^2/r$; $\\omega^2=g/(L\\cos\\theta)$, so $v=r\\omega={S.latex(S.simplify(r*w))}$.' ,3)]
model(3,'conical_pendulum_geometry',cone_pend)
def pend_inverse(i):
    L0=Q(4+i,2);dep=L0*Q(3,5);w=sqrt(g/dep);r=L0*Q(4,5);m=1+i
    return f'A conical pendulum consists of a {m} kg particle attached to a string of length {L(L0)} m. It rotates with angular speed {L(w)} rad/s, with nonzero orbit radius.',[part('Find its depth below the pivot.',num(dep,'m'),'Eliminate tension to obtain $d=g/\\omega^2$.',f'$T\\cos\\theta=mg$, $T=mL\\omega^2$, hence $d=g/\\omega^2={S.latex(dep)}$.'),part('Find the orbit radius.',num(r,'m'),'Use Pythagoras with the depth.',f'$r=\\sqrt{{L^2-d^2}}={S.latex(r)}$.'),part('Find the period.',num(2*pi/w,'s'),'Use $P=2\\pi/\\omega$.',f'$P=2\\pi/\\omega={S.latex(S.simplify(2*pi/w))}$.')]
model(3,'conical_inverse',pend_inverse)
def bowl(i):
    a=2+i;c=Q(3,5);dep=a*c;r=a*Q(4,5);m=Q(2+i,2);w=sqrt(g/dep);dep2=a*Q(4,5)
    return f'A particle of mass {L(m)} kg moves inside a fixed smooth hemispherical bowl of radius {a} m. The horizontal orbit is {L(dep)} m below the sphere centre.',[part('Find the orbit radius.',num(r,'m'),'Use a right triangle in the axial cross-section.',f'$r=\\sqrt{{a^2-d^2}}={S.latex(r)}$.'),part('Find the normal reaction.',num(m*g/c,'N'),'Resolve its vertical component.',f'$R(d/a)=mg$, hence $R={S.latex(m*g/c)}$ N.'),part(f'A second orbit is {L(dep2)} m below the centre. Find the ratio of angular speeds of the first to the second.',num(sqrt(dep2/dep)),'Use $\\omega^2=g/d$ for each orbit.',f'$\\omega_1/\\omega_2=\\sqrt{{d_2/d_1}}={S.latex(sqrt(dep2/dep))}$.' )]
model(3,'bowl_orbit_ratio',bowl)
def cone(i):
    h=2+i;m=Q(2+i,3);s=Q(3,5) if i%2==0 else Q(5,13);c=sqrt(1-s*s);r=h*s/c
    return f'A particle of mass {L(m)} kg describes horizontal circles on the inside of a smooth fixed cone with vertical axis, vertex at the bottom. The semi-vertical angle alpha satisfies $\\sin\\alpha={S.latex(s)}$. The orbit is {h} m above the vertex.',[part('Find the orbit radius.',num(r,'m'),'Use $r=h\\tan\\alpha$.',f'$r=h\\sin\\alpha/\\cos\\alpha={S.latex(r)}$.'),part('Find the reaction.',num(m*g/s,'N'),'The normal has vertical component $R\\sin\\alpha$.',f'$R=mg/\\sin\\alpha={S.latex(m*g/s)}$.'),part('Find the speed.',num(sqrt(g*h),'m/s'),'Resolve inward: $R\\cos\\alpha=mv^2/r$.',f'$v^2=rg\\cot\\alpha=gh={g*h}$.',3)]
model(3,'smooth_conical_surface',cone)
# Lesson 4
def bank_smooth(i):
    r=30+5*i;tan=Q(1+i,5+i);c=1/sqrt(1+tan*tan);m=500+100*i;v=sqrt(r*g*tan)
    return f'A vehicle is modelled as a particle of mass {m} kg on a smooth banked circular road of horizontal radius {r} m. The bank angle alpha to the horizontal satisfies $\\tan\\alpha={S.latex(tan)}$.',[part('Find the reaction.',num(m*g/c,'N'),'Resolve vertically: $R\\cos\\alpha=mg$.',f'$R=mg\\sqrt{{1+\\tan^2\\alpha}}={S.latex(S.simplify(m*g/c))}$.'),part('Find the speed for this smooth bank.',num(v,'m/s'),'Divide the inward equation by the vertical equation.',f'$v^2=rg\\tan\\alpha={S.latex(v*v)}$.'),part('Find the radial acceleration.',num(g*tan,'m/s^2'),'Use $v^2/r$.',f'$a_r=g\\tan\\alpha={S.latex(g*tan)}$.')]
model(4,'smooth_bank',bank_smooth)
def bank_signed(i):
    r=40+5*i;m=800+50*i;tan=Q(1,2);q=Q(1+i,8);c=1/sqrt(1+tan*tan);s=tan*c;v=sqrt(q*r*g);F=m*g*(q*c-s);N=m*g*(c+q*s)
    return f'A vehicle of mass {m} kg travels at {L(v)} m/s on a rough banked circular road of radius {r} m, with $\\tan\\alpha=1/2$. Take friction F as positive down the bank.',[part('Find the signed friction F.',num(F,'N'),'Resolve vertically and inward; eliminate R.',f'$q=v^2/(rg)={S.latex(q)}$. $F=mg(q\\cos\\alpha-\\sin\\alpha)={S.latex(S.simplify(F))}$ N.'),part('Find the normal reaction.',num(N,'N'),'Combine the vertical and inward equations.',f'$R=mg(\\cos\\alpha+q\\sin\\alpha)={S.latex(S.simplify(N))}$ N.'),part('Find the least coefficient of friction needed.',num(abs(F)/N),'Use $|F|/R$, not $F/R$ when negative.',f'$\\mu_{{min}}=|F|/R={S.latex(S.simplify(abs(F)/N))}$. Friction is '+('up the slope.' if F<0 else 'down the slope.' if F>0 else 'zero.'))]
model(4,'bank_friction_direction',bank_signed)
def bank_range(i):
    r=40+10*i;tan=Q(2+i,5+i);mu=Q(1+i,10+i);lo=(tan-mu)/(1+mu*tan);hi=(tan+mu)/(1-mu*tan);v0=sqrt(r*g*tan)
    return f'A particle models a vehicle moving on a rough banked road of horizontal radius {r} m, with $\\tan\\alpha={S.latex(tan)}$ and coefficient of friction {L(mu)}.',[part('Find the friction-free speed.',num(v0,'m/s'),'Use $v_0^2=rg\\tan\\alpha$.',f'$v_0={S.latex(v0)}$.'),part('Find the interval of possible speeds z.',interval(sqrt(r*g*lo),sqrt(r*g*hi),'m/s'),'Use $|q-\\tan\\alpha|\\leq\\mu(1+q\\tan\\alpha)$, where $q=z^2/(rg)$.',f'The low-speed inequality gives $q\\geq {S.latex(lo)}$ and the high-speed inequality gives $q\\leq {S.latex(hi)}$. Both denominators are positive; both limits are included. Take nonnegative square roots after multiplying by $rg={r*g}$.',3),part('State the friction direction at the lower limit.',state('Up the bank'),'At low speed the particle would tend to slip down the bank.','The required signed down-bank friction is negative, so friction acts up the bank.',1)]
model(4,'bank_speed_interval',bank_range)
def bank_edge(i):
    r=25+5*i;tan=Q(1+i,5+i);mu=tan+Q(1,10);hi=(tan+mu)/(1-mu*tan)
    return f'A particle is on a banked circular road of radius {r} m. The bank angle satisfies $\\tan\\alpha={S.latex(tan)}$ and the coefficient of friction is {L(mu)}$. Model static friction and allow zero speed.'.replace('$. Model','. Model'),[part('Find the least allowed speed.',num(0,'m/s'),'Check whether the coefficient exceeds $\\tan\\alpha$.',f'$\\mu>{S.latex(tan)}$, so friction can balance the down-slope tendency at rest. The lower speed is zero.',2),part('Find the greatest allowed speed.',num(sqrt(r*g*hi),'m/s'),'Use limiting friction down the bank.',f'$q_{{max}}=(\\tan\\alpha+\\mu)/(1-\\mu\\tan\\alpha)={S.latex(hi)}$. Hence $v_{{max}}={S.latex(S.simplify(sqrt(r*g*hi)))}$.',3),part('Find the coefficient of friction that would just support the particle at rest.',num(tan),'Resolve along and normal to the slope.',f'$\\mu=mg\\sin\\alpha/(mg\\cos\\alpha)={S.latex(tan)}$.')]
model(4,'bank_zero_lower_limit',bank_edge)
# Lesson 5
def two_strings(i):
    r=3+i;h1=Q(4*r,3);h2=Q(3*r,4);L1=Q(5*r,3);L2=Q(5*r,4);m=1+i;w=3+i;B=m*(h1*w*w-g)/(h1+h2);A=m*w*w-B;T1=L1*A;T2=L2*B
    return f'A particle of mass {m} kg describes a horizontal circle of radius {r} m. Its two strings connect to fixed points on the axis at distances {L(h1)} m above and {L(h2)} m below the orbit plane. Both are taut. The angular speed is {w} rad/s.',[part('Find the upper tension.',num(T1,'N'),'Set $A=T_1/L_1,B=T_2/L_2$ and resolve.',f'$A+B=m\\omega^2={m*w*w}$, $h_1A-h_2B=mg={m*g}$. Solving gives $A={S.latex(S.simplify(A))}$, so $T_1=L_1A={S.latex(S.simplify(T1))}$ N.',3),part('Find the lower tension.',num(T2,'N'),'Use the same two force equations.',f'$B=m(h_1\\omega^2-g)/(h_1+h_2)={S.latex(S.simplify(B))}$. Hence $T_2=L_2B={S.latex(S.simplify(T2))}$ N.',3),part('Find the least angular speed for both strings to be at full extension in this geometry.',num(sqrt(g/h1),'rad/s'),'Put $T_2=0$ and check $T_1>0$.',f'$B\\geq0$ requires $\\omega^2\\geq g/h_1$, giving the limiting value ${S.latex(S.simplify(sqrt(g/h1)))}$.')]
model(5,'asymmetric_strings',two_strings)
def ring_counter(i):
    m=2+i;M=2*m;r=Q(4+i,2);c=Q(m,M);s=sqrt(1-c*c);L0=r/s;w=sqrt(M*g/(m*L0))
    return f'A light inextensible string passes freely through a fixed smooth ring O. A mass {M} kg hangs stationary on one end. The other end supports a mass {m} kg rotating in a horizontal circle of radius {L(r)} m below O.',[part('Find the tension.',num(M*g,'N'),'Balance the stationary hanging mass.',f'$T=Mg={M*g}$ N.',1),part('Find the length of the rotating segment.',num(L0,'m'),'Use $T\\cos\\theta=mg$ and $r=L\\sin\\theta$.',f'$\\cos\\theta=m/M={S.latex(c)}$, $L=r/\\sqrt{{1-\\cos^2\\theta}}={S.latex(S.simplify(L0))}$.'),part('Find its angular speed.',num(w,'rad/s'),'Use $T=mL\\omega^2$ for the conical motion.',f'$\\omega^2=T/(mL)={S.latex(S.simplify(w*w))}$.')]
model(5,'smooth_ring_counterweight',ring_counter)
def elastic_pend(i):
    l=Q(3+i,2);m=1+i;c=Q(3,5);lam=20+10*i;T=m*g/c;x=T*l/lam;L0=l+x;w=sqrt(T/(m*L0))
    return f'A particle of mass {m} kg moves as a conical pendulum on an elastic string of natural length {L(l)} m and modulus {lam} N. Its stretched string makes angle theta to the downward vertical, with $\\cos\\theta=3/5$.',[part('Find the tension.',num(T,'N'),'Resolve vertically.',f'$T=mg/(3/5)={S.latex(T)}$ N.'),part('Find the extension.',num(x,'m'),'Use Hooke’s law, $T=\\lambda x/l$.',f'$x=Tl/\\lambda={S.latex(S.simplify(x))}$ m.'),part('Find the angular speed.',num(w,'rad/s'),'Use the stretched length $L=l+x$ in $T=mL\\omega^2$.',f'$L={S.latex(S.simplify(L0))}$ m; $\\omega^2=T/(mL)={S.latex(S.simplify(w*w))}$.',3)]
model(5,'elastic_conical_pendulum',elastic_pend,'3.4')
def elastic_disc(i):
    l=Q(2+i,2);r=l+Q(1,2);lam=30+5*i;m=2+i;mu=Q(1,5);T=lam*(r-l)/l;lo=max(0,(T-mu*m*g)/(m*r));hi=(T+mu*m*g)/(m*r)
    return f'A mass {m} kg is on a rough horizontal disc at radius {L(r)} m, joined to its centre by a horizontal elastic string of natural length {L(l)} m and modulus {lam} N. The coefficient of friction is 0.2. It rotates uniformly without slipping.',[part('Find the elastic tension.',num(T,'N'),'Use the extension $r-l$.',f'$T=\\lambda(r-l)/l={S.latex(S.simplify(T))}$ N.'),part('Find the interval of possible angular speeds z.',interval(sqrt(lo),sqrt(hi),'rad/s'),'Resolve inward with signed friction and impose its magnitude limit.',f'$|mr z^2-T|\\leq mg/5$. Thus ${S.latex(S.sympify(lo))}\\leq z^2\\leq {S.latex(S.simplify(hi))}$ after restricting to nonnegative $z^2$. Take square roots.',3),part('Find the no-friction angular speed.',num(sqrt(T/(m*r)),'rad/s'),'Set $mr\\omega^2=T$.',f'$\\omega=\\sqrt{{T/(mr)}}={S.latex(S.simplify(sqrt(T/(m*r))))}$.')]
model(5,'elastic_rough_disc',elastic_disc,'3.4')
# Lesson 6
def vert_general(i):
    r=Q(3+i,2);m=Q(2+i,2);k=6+i;c=Q(1,2) if i%2==0 else Q(-1,2);u=sqrt(k*g*r);v2=g*r*(k-2+2*c);T=m*g*(k-2+3*c)
    return f'A particle of mass {L(m)} kg is attached to a light string of length {L(r)} m and projected horizontally from the bottom with speed {L(u)} m/s. At P the angle theta from the downward vertical satisfies $\\cos\\theta={S.latex(c)}$.',[part('Find the height of P above the bottom.',num(r*(1-c),'m'),'Use the vertical projection of the radius.',f'$h=r(1-\\cos\\theta)={S.latex(r*(1-c))}$ m.'),part('Find the speed at P.',num(sqrt(v2),'m/s'),'Apply conservation of energy.',f'$v^2=u^2-2gr(1-\\cos\\theta)={S.latex(v2)}$.'),part('Find the tension at P.',num(T,'N'),'Resolve towards the centre after finding speed.',f'$T-mg\\cos\\theta=mv^2/r$; $T={S.latex(T)}$ N. Since $u^2/(gr)={k}>5$, the path is feasible.',3)]
model(6,'vertical_energy_radial',vert_general)
def vert_ratio(i):
    r=Q(2+i,2);m=1+i;q=2+i;k=Q(5*q+1,q-1);u=sqrt(k*g*r);tmin=m*g*(k-5);tmax=m*g*(k+1)
    return f'A {m} kg particle on a light taut string of length {L(r)} m completes vertical circles after projection from the lowest point. The tension at the bottom is {q} times the tension at the top.',[part('Find the initial speed.',num(u,'m/s'),'Use energy and radial equations at bottom and top.',f'Let $k=u^2/(gr)$. Then $T_b=mg(k+1)$ and $T_t=mg(k-5)$. So $k+1={q}(k-5)$, giving $k={S.latex(k)}$ and $u={S.latex(S.simplify(u))}$.',3),part('Find the least tension.',num(tmin,'N'),'Use the radial equation at the top.',f'$T_{{min}}=mg(k-5)={S.latex(tmin)}$ N.'),part('Find the greatest tension.',num(tmax,'N'),'Use the radial equation at the bottom.',f'$T_{{max}}=mg(k+1)={S.latex(tmax)}$ N.')]
model(6,'inverse_tension_ratio',vert_ratio)
def vert_arbitrary(i):
    r=Q(4+i,2);m=1+i;c0=Q(3,5);c=Q(-1,5);v0=sqrt(4*g*r);v2=4*g*r+2*g*r*(c-c0);N=m*(v2/r+g*c)
    return f'A particle of mass {m} kg travels up the inside of a smooth vertical circular track of radius {L(r)} m. At angle theta0 from the downward vertical with $\\cos\\theta_0=3/5$, its speed is {L(v0)} m/s. It then reaches P where $\\cos\\theta=-1/5$.',[part('Find the vertical rise between the two points.',num(r*(c0-c),'m'),'Subtract vertical coordinates relative to the centre.',f'$\\Delta h=r(\\cos\\theta_0-\\cos\\theta)={S.latex(r*(c0-c))}$.'),part('Find the speed at P.',num(sqrt(v2),'m/s'),'Use conservation of energy from the specified starting point.',f'$v^2=u^2-2g\\Delta h={S.latex(v2)}$.'),part('Find the reaction at P.',num(N,'N'),'Resolve inward with the signed weight component.',f'$R=m(v^2/r+g\\cos\\theta)={S.latex(N)}$ N. Reaction decreases over this arc and stays positive.',3)]
model(6,'arbitrary_starting_point',vert_arbitrary)
def force_measure(i):
    r=Q(3+i,2);m=Q(2+i,2);k=Q(13+i,2);c=Q(-3,5);T=m*g*(k-2+3*c);u=sqrt(k*g*r)
    return f'A particle of mass {L(m)} kg on the inside of a smooth vertical circular track of radius {L(r)} m starts at the bottom. Its measured normal reaction at angle theta, where $\\cos\\theta=-3/5$, is {L(T)} N.',[part('Find the speed at that position.',num(sqrt(g*r*(k-2+2*c)),'m/s'),'Rearrange the radial equation.',f'$mv^2/r=R-mg\\cos\\theta$. Thus $v^2={S.latex(g*r*(k-2+2*c))}$.'),part('Find the speed at the bottom.',num(u,'m/s'),'Use energy between that position and the bottom.',f'$u^2=v^2+2gr(1-\\cos\\theta)={S.latex(k*g*r)}$.',3),part('Find the greatest reaction over a full revolution.',num(m*g*(k+1),'N'),'Show that $R$ increases with $\\cos\\theta$.',f'$R/(mg)=k-2+3\\cos\\theta$. Since $k={S.latex(k)}>5$, the whole circle is accessible; the maximum is at the bottom, $mg(k+1)={S.latex(m*g*(k+1))}$ N.',3)]
model(6,'inverse_measured_reaction',force_measure)
# Lesson 7
def turning(i):
    k=Q(5+i,10);r=Q(3+i,2);m=1+i;c=1-k/2;u=sqrt(k*g*r)
    return f'A particle of mass {m} kg attached to a taut string of length {L(r)} m is projected horizontally from its lowest point with speed {L(u)} m/s.',[part('Find the angle from the downward vertical at the first turning point.',ang(c),'Set $v^2=0$ in the energy equation.',f'$0=u^2-2gr(1-\\cos\\theta)$, so $\\cos\\theta={S.latex(c)}$.',3),part('Find the tension at the turning point.',num(m*g*c,'N'),'Use $T-mg\\cos\\theta=0$.',f'$T=mg\\cos\\theta={S.latex(m*g*c)}$ N, positive.'),part('Find the greatest height above the launch point.',num(k*r/2,'m'),'At the turning point all initial kinetic energy becomes gravitational potential energy.',f'$h=u^2/(2g)={S.latex(k*r/2)}$ m. The positive tension confirms turning occurs before slackness.')]
model(7,'turning_before_slackening',turning)
def slack(i):
    k=Q(11+i,5);r=Q(3+i,2);m=1+i;c=(2-k)/3;v2=-g*r*c
    return f'A particle of mass {m} kg on a light string of length {L(r)} m is projected from the bottom of a vertical circle with speed {L(sqrt(k*g*r))} m/s.',[part('Find the angle from the downward vertical when the string first becomes slack.',ang(c),'Combine energy and radial equations; set tension to zero.',f'$T/(mg)=k-2+3\\cos\\theta$ with $k={S.latex(k)}$. Thus $\\cos\\theta={S.latex(c)}$.',3),part('Find the speed at slackening.',num(sqrt(v2),'m/s'),'At $T=0$, $v^2=-gr\\cos\\theta$.',f'$v^2=-gr\\cos\\theta={S.latex(v2)}>0$, so slackening precedes turning.'),part('Find the height above the bottom at slackening.',num(r*(1-c),'m'),'Use $r(1-\\cos\\theta)$.',f'$h=r(1-\\cos\\theta)={S.latex(r*(1-c))}$ m.')]
model(7,'slack_before_turning',slack)
def limiting(i):
    r=Q(2+i,2);m=Q(3+i,2);u=sqrt(5*g*r)
    return f'A particle of mass {L(m)} kg on an inextensible light string of length {L(r)} m is projected from its lowest point. Assume energy is conserved and marginal zero tension at a single point is allowed.',[part('Find the minimum speed for a complete circle.',num(u,'m/s'),'At the top require $T_t\\geq0$; use energy.',f'$v_t^2=u^2-4gr$ and $T_t=mv_t^2/r-mg$. Therefore $u^2\\geq5gr$ and $u_{{min}}={S.latex(u)}$.',3),part('At this minimum initial speed, find the speed at the top.',num(sqrt(g*r),'m/s'),'Use $v_t^2=u^2-4gr$.',f'$v_t=\\sqrt{{gr}}={S.latex(sqrt(g*r))}$.'),part('At this minimum initial speed, find the greatest tension.',num(6*m*g,'N'),'The tension is greatest at the bottom.',f'$T_b=mu^2/r+mg=6mg={S.latex(6*m*g)}$ N.')]
model(7,'limiting_complete_circle',limiting)
def rod(i):
    r=Q(3+i,2);m=1+i;k=Q(41+i,10);c=(2-k)/3;Qtop=m*g*(k-5)
    return f'A particle of mass {m} kg is fixed to the end of a light rigid rod of length {L(r)} m, smoothly pivoted at its other end. It is projected horizontally from the bottom at speed {L(sqrt(k*g*r))} m/s.',[part('Find the speed at the top.',num(sqrt(g*r*(k-4)),'m/s'),'Use energy; a rod can push.',f'$v_t^2=gr(k-4)={S.latex(g*r*(k-4))}>0$.'),part('Find the magnitude of the compressive force in the rod at the top.',num(-Qtop,'N'),'Use a signed inward rod force.',f'$Q_t=mg(k-5)={S.latex(Qtop)}<0$, hence compression of magnitude ${S.latex(-Qtop)}$ N.',3),part('Find the angle from downward vertical where the rod force first vanishes.',ang(c),'Set the general signed inward force to zero.',f'$Q/(mg)=k-2+3\\cos\\theta=0$, so $\\cos\\theta={S.latex(c)}$. The rod continues to constrain the motion.')]
model(7,'rigid_rod_compression',rod)
# Lesson 8
def outside(i):
    r=Q(3+i,2);m=1+i;k=Q(1+i,10);c=(2+k)/3;v2=g*r*c
    return f'A particle of mass {m} kg is projected tangentially from the highest point of a fixed smooth hemisphere of radius {L(r)} m with speed {L(sqrt(k*g*r))} m/s. Let phi be the angle from the upward vertical.',[part('Find the normal reaction immediately after projection.',num(m*g*(1-k),'N'),'Resolve inward; reaction points outward.',f'$R_0=mg-mu^2/r={S.latex(m*g*(1-k))}$ N.'),part('Find the angle phi when contact is lost.',ang(c),'Use energy and $R=0$ in the radial equation.',f'$v^2=u^2+2gr(1-\\cos\\phi)$ and $mg\\cos\\phi=mv^2/r$. Hence $\\cos\\phi=(2+k)/3={S.latex(c)}$.',3),part('Find the speed at separation.',num(sqrt(v2),'m/s'),'Use $v^2=gr\\cos\\phi$ at separation.',f'$v^2={S.latex(v2)}$.')]
model(8,'outside_hemisphere_release',outside)
def outside_inverse(i):
    r=Q(4+i,2);m=1+i;c=Q(71+i*4,100);k=3*c-2
    return f'A particle of mass {m} kg starts tangentially from the top of a fixed smooth sphere of radius {L(r)} m. It loses contact when the angle phi from the upward vertical satisfies $\\cos\\phi={S.latex(c)}$.',[part('Find the speed of projection.',num(sqrt(g*r*k),'m/s'),'Combine energy and zero normal force.',f'$u^2=gr(3\\cos\\phi-2)={S.latex(g*r*k)}$; the initial reaction is positive.',3),part('Find the vertical drop before release.',num(r*(1-c),'m'),'Use the radius projected vertically.',f'$\\Delta h=r(1-\\cos\\phi)={S.latex(r*(1-c))}$.'),part('Find the speed at release.',num(sqrt(g*r*c),'m/s'),'Set $R=0$ in $mg\\cos\\phi-R=mv^2/r$.',f'$v^2=gr\\cos\\phi={S.latex(g*r*c)}$.')]
model(8,'inverse_exterior_release',outside_inverse)
def finite_arc(i):
    r=Q(3+i,2);m=Q(2+i,2);c=Q(-1,2);k=5+i;v2=g*r*(k-2+2*c);N=m*g*(k-2+3*c)
    return f'A particle of mass {L(m)} kg is projected from the bottom of a smooth concave circular arc of radius {L(r)} m at speed {L(sqrt(k*g*r))} m/s. The track ends at angle 120 degrees from downward vertical. There is no other constraint.',[part('Find the speed at the endpoint.',num(sqrt(v2),'m/s'),'Use energy up to the end of the arc.',f'$v^2=gr(k-2+2\\cos120^\\circ)={S.latex(v2)}$.'),part('Find the reaction just before the endpoint.',num(N,'N'),'Resolve inward at the endpoint.',f'$R=mg(k-2+3\\cos120^\\circ)={S.latex(N)}$ N.'),part('Does the particle leave before reaching the endpoint or at the endpoint?',state('At the endpoint'),'Check speed squared and reaction on the whole accessible arc.','Both decrease along the ascending arc and are positive at the endpoint. The constraint ends geometrically, not because $R=0$.',2)]
model(8,'finite_arc_endpoint',finite_arc)
def joined(i):
    r=2+i;c=Q(75+3*i,100);lo=2*g*r*(1-c);hi=g*r*c
    return f'A smooth concave circular track joins a convex circular arc of radius {r} m tangentially at J. At J the convex radius makes an angle beta with upward vertical, with $\\cos\\beta={S.latex(c)}$. A particle enters the convex arc at speed U moving upwards towards its crest.',[part('Find the height gained from J to the crest.',num(r*(1-c),'m'),'Project the radius onto the vertical.',f'$h=r(1-\\cos\\beta)={S.latex(r*(1-c))}$.'),part('Find the full interval of entry speeds z for passing the crest without loss of contact. Allow marginal zero reaction at J.',interval(sqrt(lo),sqrt(hi),'m/s',(False,True)),'Require positive speed at the crest and nonnegative reaction at J.',f'$v_{{top}}^2=z^2-2gr(1-\\cos\\beta)>0$ gives $z^2>{S.latex(lo)}$. At J, $R=mg\\cos\\beta-mz^2/r\\geq0$ gives $z^2\\leq{S.latex(hi)}$. The reaction increases as the particle climbs, so checking J is sufficient. Take nonnegative roots.',4),part('Find the reaction per unit mass at J when U is at the upper limit.',num(0,'N/kg'),'Interpret the limiting upper bound.','At the upper limit $U^2=gr\\cos\\beta$, so $R/m=g\\cos\\beta-U^2/r=0$.',1)]
model(8,'joined_arcs_speed_range',joined)
# Lesson 9
def inner_flight(i):
    r=Q(3+i,2);k=Q(13+i,5);c=(2-k)/3;s=sqrt(1-c*c);v=sqrt(-g*r*c);vy=v*s;h=r*(1-c)+vy*vy/(2*g)
    return f'A particle on a light string of length {L(r)} m is projected horizontally from the bottom at speed {L(sqrt(k*g*r))} m/s. It rises on the right-hand side and travels freely after slackening. There are no obstacles.',[part('Find the angle from the downward vertical at slackening.',ang(c),'Use energy and $T=0$.',f'$T/(mg)=k-2+3\\cos\\theta$, so $\\cos\\theta={S.latex(c)}$.',3),part('Find its upward velocity component at release.',num(vy,'m/s'),'Use $v^2=-gr\\cos\\theta$ and the tangent direction.',f'$v_y=v\\sin\\theta=\\sqrt{{-gr\\cos\\theta}}\\sqrt{{1-\\cos^2\\theta}}={S.latex(S.simplify(vy))}$.',3),part('Find the greatest height above the bottom before the string can become taut again.',num(h,'m'),'Add release height to the additional rise $v_y^2/(2g)$.',f'$H=r(1-\\cos\\theta)+v_y^2/(2g)={S.latex(S.simplify(h))}$ m. During free flight the squared distance from the pivot is $r^2-gv_y t^3+g^2t^4/4$, below $r^2$ until $t=4v_y/g$. The apex occurs earlier at $v_y/g$.',3)]
model(9,'slackening_then_maximum_height',inner_flight,'3.1')
def exterior_landing(i):
    r=Q(3+i,2);c=Q(3,4);s=sqrt(1-c*c);k=3*c-2;v=sqrt(g*r*c);vx=v*c;vy=-v*s;x=r*s;y=r*c;t=(vy+sqrt(vy*vy+2*g*y))/g;land=x+vx*t
    return f'A smooth hemisphere of radius {L(r)} m is fixed with its plane face on horizontal ground. A particle is projected horizontally from its top at speed {L(sqrt(g*r*k))} m/s towards the right. It subsequently lands on the ground.',[part('Find the cosine of the angle from upward vertical at release.',num(c),'Use energy and $R=0$.',f'$\\cos\\phi=(2+u^2/(gr))/3={S.latex(c)}$.',3),part('Find the time of free flight until ground contact.',num(t,'s'),'Find release speed and vertical component; solve the vertical displacement equation.',f'$v=\\sqrt{{gr\\cos\\phi}}={S.latex(v)}$, $v_y=-v\\sin\\phi={S.latex(S.simplify(vy))}$, $y_0={S.latex(y)}$. Solve $0=y_0+v_y t-5t^2$, taking the positive root $t={S.latex(S.simplify(t))}$.',3),part('Find the horizontal landing distance from the centre of the plane face.',num(land,'m'),'Include the horizontal displacement before release.',f'$x=r\\sin\\phi+v\\cos\\phi\,t={S.latex(S.simplify(land))}$ m. Exterior distance increases after release, so there is no second sphere contact.',3)]
model(9,'hemisphere_landing',exterior_landing,'3.1')
def end_flight(i):
    r=Q(2+i,2);k=6+i;v=sqrt(g*r*(k-4));u=sqrt(g*r*k);t=sqrt(4*r/g);dist=v*t
    return f'A particle starts from the lowest point of a smooth semicircular track of radius {L(r)} m with speed {L(u)} m/s, follows its right half to the top, and leaves at the endpoint. The lowest point is at ground level; assume the subsequent flight is unobstructed.',[part('Find its speed at the endpoint.',num(v,'m/s'),'Use energy over a vertical rise $2r$.',f'$v^2=u^2-4gr={S.latex(S.simplify(v*v))}$. The reaction is positive at the top, so the endpoint is reached.'),part('Find the time from the endpoint to the ground.',num(t,'s'),'At the top the tangent is horizontal.',f'$2r=gt^2/2$ so $t={S.latex(S.simplify(t))}$ s.'),part('Find the horizontal distance from the centre line at landing.',num(dist,'m'),'Use constant horizontal speed after release.',f'$d=vt={S.latex(S.simplify(dist))}$ m.',2)]
model(9,'arc_end_then_projectile',end_flight,'3.1')
def inner_level(i):
    r=Q(4+i,2);c=-Q(1+i,10);k=2-3*c;s=sqrt(1-c*c);v2=-g*r*c;v=sqrt(v2);vy=v*s;t=2*vy/g
    return f'A particle starts at the bottom of a fixed smooth circular track of radius {L(r)} m at speed {L(sqrt(k*g*r))} m/s and moves up the right side. It loses contact and then moves freely. Consider the first return to the horizontal level of release, before any new contact.',[part('Find the speed at loss of contact.',num(v,'m/s'),'Solve $R=0$ with energy.',f'$\\cos\\theta=(2-k)/3={S.latex(c)}$ and $v^2=-gr\\cos\\theta={S.latex(v2)}$.',3),part('Find the time from release to the next crossing of its release level.',num(t,'s'),'Solve $0=v_y t-gt^2/2$ for nonzero time.',f'$v_y=v\\sin\\theta={S.latex(S.simplify(vy))}$; $t=2v_y/g={S.latex(S.simplify(t))}$. As $t<4v_y/g$, the trajectory stays strictly inside the circle before that crossing.'),part('Find the magnitude of the horizontal displacement during this free flight.',num(abs(v*c*t),'m'),'Use the signed horizontal velocity $v\\cos\\theta$.',f'$|\\Delta x|=|v\\cos\\theta|t={S.latex(S.simplify(abs(v*c*t)))}$ m, towards the left.')]
model(9,'flight_return_to_release_level',inner_level,'3.1')
# Lesson 10
def peg(i):
    L0=4+i;d0=Q(L0,2);r=L0-d0;m=1+i;k=6+i;u=sqrt(k*g*r)
    return f'A particle of mass {m} kg is attached to a light string of length {L0} m. A peg on the downward vertical {L(d0)} m below the pivot catches the string at the bottom as the particle is projected horizontally at speed {L(u)} m/s. Consider the smaller circle about the peg.',[part('Find the new radius.',num(r,'m'),'Subtract the pivot-to-peg distance from the string length.',f'$r=L-d={S.latex(r)}$ m.',1),part('Find the minimum speed for a limiting complete smaller circle.',num(sqrt(5*g*r),'m/s'),'At its top use $T=0$ and energy.',f'$u_{{min}}^2=5gr={S.latex(5*g*r)}$.'),part('Find the least tension during the smaller circle at the stated projection speed.',num(m*g*(k-5),'N'),'Use the new radius in the bottom-to-top energy and radial equations.',f'$v_t^2=u^2-4gr$, then $T_t=mv_t^2/r-mg=mg(k-5)={S.latex(m*g*(k-5))}$ N.',3)]
model(10,'peg_changes_centre',peg)
def impact(i):
    m=1+i;M=2+i;r=Q(3+i,2);v=sqrt((6+i)*g*r);U=v*(m+M)/m;ke=Q(1,2)*m*U*U-Q(1,2)*(m+M)*v*v
    return f'A particle of mass {m} kg travelling horizontally at speed {L(U)} m/s strikes and sticks to a stationary mass {M} kg at the bottom of a light vertical string of length {L(r)} m. The impact is tangential and horizontal impulse from the pivot is negligible. The subsequent motion is smooth.',[part('Find the common speed immediately after impact.',num(v,'m/s'),'Conserve horizontal momentum across the impact.',f'$mU=(m+M)v$, hence $v={S.latex(S.simplify(v))}$ m/s.'),part('Find the kinetic energy lost during impact.',num(ke,'J'),'Subtract final kinetic energy from initial.',f'$\\Delta E=\\tfrac12mU^2-\\tfrac12(m+M)v^2={S.latex(S.simplify(ke))}$ J.'),part('Find the tension at the top of the subsequent circle.',num((m+M)*g*(1+i),'N'),'Use conservation of mechanical energy only after the impact.',f'$v_t^2=v^2-4gr$. Since $v^2/(gr)={6+i}>5$, a complete circle is possible. $T_t=(m+M)(v_t^2/r-g)={(m+M)*g*(1+i)}$ N.',3)]
model(10,'inelastic_impact_then_circle',impact,'3.6')
def wire_force(i):
    r=Q(3+i,2);m=1+i;k=Q(41+i,10);c=Q(3,5);q1=m*g*(k-2+3*c);q2=m*g*(k-2-3*c)
    return f'A bead of mass {m} kg is threaded onto a smooth fixed vertical circular wire of radius {L(r)} m. It is projected from the bottom. Its signed inward force at angle theta with $\\cos\\theta=3/5$ is {L(q1)} N. Take inward positive.',[part('Find the initial speed.',num(sqrt(k*g*r),'m/s'),'Combine the measured radial force with conservation of energy.',f'$Q/(mg)=k-2+3\\cos\\theta$, so $k={S.latex(k)}$ and $u^2=kgr$.',3),part('Find the signed inward force at the point diametrically opposite that measurement.',num(q2,'N'),'The cosine changes sign at the opposite point.',f'$Q_2=mg(k-2-9/5)={S.latex(q2)}$ N.'),part('Find the signed radial force at the top.',num(m*g*(k-5),'N'),'A threaded bead can sustain an outward constraint force.',f'$Q_t=mg(k-5)={S.latex(m*g*(k-5))}$ N (outward). Since $k>4$, the top is reached.')]
model(10,'threaded_bead_force_measurements',wire_force)
def unknown_range(i):
    r=Q(2+i,2);m=Q(3+i,2);C=7+i;lo=sqrt(5*g*r);hi=sqrt((C-1)*g*r);assert hi>=lo
    return f'A particle of mass {L(m)} kg on a light string of length {L(r)} m is projected from its lowest point. The string can withstand a maximum tension of {C} times the particle weight. Ignore resistance. Marginal zero tension at the top is allowed.',[part('Find the minimum launch speed for full circles.',num(lo,'m/s'),'Require nonnegative tension at the top.',f'$T_t=mg(k-5)\\geq0$, so $u^2\\geq5gr$ and $u_{{min}}={S.latex(lo)}$.'),part('Find the greatest launch speed allowed by the strength of the string.',num(hi,'m/s'),'The maximum tension occurs at the bottom.',f'$T_b=mg(k+1)\\leq {C}mg$, hence $k\\leq {C-1}$ and $u_{{max}}={S.latex(hi)}$.'),part('Give the complete permitted interval for launch speed z.',interval(lo,hi,'m/s'),'Intersect the top and bottom constraints.',f'$5gr\\leq z^2\\leq {C-1}gr$. Both constraints include equality under the stated assumptions.',2)]
model(10,'complete_circle_and_string_strength',unknown_range)
# One concept item per family, independent of the calculation variants.
concepts=[
('A particle completes n revolutions in t seconds. What is its angular speed?',r'$2\pi n/t$',[r'$n/t$',r'$2\pi t/n$',r'$360n/t$'],'One revolution is $2\\pi$ radians.'),
('Which quantity is the reciprocal of the period?','Frequency',['Angular speed','Radius','Linear speed'],'Frequency is measured in revolutions per second.'),
('A particle travels at constant speed on a circle. What changes?','The direction of its velocity',['Its mass','Its speed','The radius of the circle'],'Velocity is a vector; a change of direction is acceleration.'),
('Two particles have the same linear speed. B has twice the radius of A. What is the ratio of their radial accelerations B:A?',r'$1/2$',[r'$2$',r'$1$',r'$4$'],'At equal speed, $a_r$ is inversely proportional to radius.'),
('A mass co-rotates on a horizontal disc below its limiting speed. What is the friction magnitude?',r'$mr\omega^2$',[r'$\mu mg$ always',r'$mg$',r'$mr\omega$'],'Friction supplies the required radial force; its maximum is $\\mu mg$.'),
('A hanging mass pulls a rotating disc particle inward with a tension greater than the required radial resultant. Which way does static friction act?','Outward',['Inward','Vertically upwards','Tangentially forwards'],'Outward friction reduces the inward resultant.'),
('In an upright rough rotating cylinder with no floor, which force balances weight?','Vertical friction',['Inward normal reaction','Centripetal force','Tension'],'The wall normal is horizontal; friction supports the particle vertically.'),
('Two particles on a smooth disc are joined on one radius by taut strings, one of which joins the inner particle to the centre. What force acts outward on the inner particle?','The tension in the outer connecting string',['Its weight','The tension in the central string','An additional centrifugal force'],'The outer string pulls the inner particle towards the outer one.'),
('A conical pendulum has string length L and angle theta to downward vertical. What is its orbit radius?',r'$L\sin\theta$',[r'$L\cos\theta$',r'$L$',r'$L\tan\theta$'],'The orbit radius is horizontal.'),
('At fixed nonzero conical-pendulum depth d, what happens to angular speed when the mass doubles?','It stays the same',['It doubles','It halves','It increases by a factor of square root of 2'],'Mass cancels from $\\omega^2=g/d$.'),
('A particle moves in a horizontal circle inside a smooth spherical bowl. Where does the normal reaction point?','Towards the sphere centre',['Towards the centre of the horizontal orbit','Vertically upwards','Away from the sphere centre'],'The surface normal is a radius of the sphere, not generally horizontal.'),
('A cone has vertical axis, semi-vertical angle alpha, and vertex below the particle. Which is the upward component of the normal reaction on its inside?',r'$R\sin\alpha$',[r'$R\cos\alpha$',r'$R\tan\alpha$',r'$R$'],'The normal is perpendicular to the cone generator.'),
('A vehicle is modelled as a particle on a smooth bank. Which is the friction-free value of its speed squared?',r'$rg\tan\alpha$',[r'$rg\cot\alpha$',r'$rg\sin\alpha$',r'$rg\cos\alpha$'],'Divide inward $R\\sin\\alpha=mv^2/r$ by vertical $R\\cos\\alpha=mg$.'),
('A particle on a bank travels below the friction-free speed. Which way does required friction act?','Up the bank',['Down the bank','Vertically downwards','No friction is possible'],'It opposes the relative tendency to slide down the bank.'),
('At the upper speed limit on a conventional rough bank, which condition applies?','Limiting friction down the bank',['Limiting friction up the bank','Normal reaction is necessarily zero','Vertical acceleration equals g'],'High speed increases the required inward resultant, so friction assists it down the bank.'),
('A particle can remain at rest on a bank inclined at alpha if which condition holds?',r'$\mu\geq\tan\alpha$',[r'$\mu<\tan\alpha$',r'$\mu=0$',r'$\mu\geq\cot\alpha$'],'At rest the required friction is $mg\\sin\\alpha$ and normal reaction $mg\\cos\\alpha$.'),
('A two-taut-string calculation yields a negative tension for the lower string. What does this mean?','That assumed geometry cannot be maintained by the two taut strings',['The string pushes the particle','Both tensions must be negated','The radial acceleration is negative'],'An ordinary string cannot transmit compression.'),
('A single light string passes freely through a smooth guide. Which statement is valid?','The tension is equal on the two sides of the guide',['The masses must be equal','Both particles must accelerate equally','The two tensions are unrelated'],'The ideal light string and smooth guide imply equal tension.'),
('An elastic string has natural length l and extension x. Which length is used to find the radius of a conical orbit?',r'$l+x$',[r'$l$',r'$x$',r'$l-x$'],'Use the actual stretched geometry.'),
('A horizontal elastic string has modulus lambda, natural length l and actual length r greater than l. What is its tension?',r'$\lambda(r-l)/l$',[r'$\lambda r/l$',r'$\lambda l/(r-l)$',r'$\lambda(r-l)/r$'],'Hooke’s law uses extension divided by natural length.'),
('In a vertical circle, why does the speed usually vary?','Gravity changes kinetic energy',['The radius must change','The mass changes','A centripetal force supplies work'],'Gravity does work along the tangent; ideal radial constraints do no work.'),
('A particle on a taut string completes energy-conserving vertical circles. Where is its tension greatest?','At the bottom',['At the top','At the horizontal radius','At every point equally'],'$T/(mg)=k-2+3\\cos\\theta$ is greatest at the bottom.'),
('A vertical-circle energy equation starts at a general angle theta0. Which height change from theta0 to theta is correct when measured from downward vertical?',r'$r(\cos\theta_0-\cos\theta)$',[r'$r(\cos\theta-\cos\theta_0)$',r'$r\sin\theta$',r'$r(1+\cos\theta)$'],'Height relative to O is $-r\\cos\\theta$.'),
('At the top of a vertical circle on a string, which equation is correct?',r'$T+mg=mv^2/r$',[r'$T-mg=mv^2/r$',r'$T=mg$',r'$mg-T=mv^2/r$'],'Both tension and weight are inward at the top.'),
('A particle projected from the bottom on a taut string has u squared equal to gr. What happens first?','It reaches a turning point with positive tension',['It completes a circle','The string slackens at positive speed','The rod enters compression'],'The speed vanishes at $\\cos\\theta=1/2$, while tension remains positive.'),
('For a string launched from the bottom with 2gr < u squared < 5gr, what happens?','The string becomes slack at positive speed',['A complete circle with positive tension','Turning below the horizontal radius','No initial motion'],'The zero tension condition is reached above the horizontal radius with positive speed.'),
('A string has limiting initial speed square root of 5gr. What is true at the top?','Speed is square root of gr and tension is zero',['Both speed and tension are zero','Speed is zero and tension is mg','Tension is 5mg'],'Energy gives $v_t^2=gr$ and radial balance gives zero tension.'),
('For a light rigid rod, the signed inward force becomes negative. What does this represent?','Compression',['A negative mass','Automatic release','An invalid radius'],'A rigid rod can push as well as pull.'),
('At the top of a smooth hemisphere on its exterior, what is the inward radial equation?',r'$mg-R=mu^2/r$',[r'$mg+R=mu^2/r$',r'$R-mg=mu^2/r$',r'$R=mg$'],'Weight acts inward and the exterior normal acts outward.'),
('A particle is given a tiny tangential push from the top of a sphere. In the limiting zero-speed model, what is the cosine of the release angle from upward vertical?',r'$2/3$',[r'$1/3$',r'$1/2$',r'$0$'],'Set $R=0$ and use $v^2=2gr(1-\\cos\\phi)$.'),
('A smooth one-sided circular arc ends while the particle has positive speed and positive reaction. What happens at the endpoint?','It leaves tangentially if no other constraint acts',['It must stop','The reaction must first become zero','It continues on the same circle without a surface'],'The geometric constraint ends at the endpoint.'),
('A particle climbs a smooth convex circular arc towards its crest. What happens to its normal reaction during the climb if contact persists?','It increases',['It decreases necessarily','It is identically zero','It is always equal to weight'],'Its speed decreases while the inward weight component increases; $R=mg\\cos\\phi-mv^2/r$ grows.'),
('A particle moves upwards along the right side of a vertical circle at angle theta from downward vertical. Which is the signed horizontal component of tangent velocity?',r'$v\cos\theta$',[r'$v\sin\theta$',r'$-v\cos\theta$ always',r'$v$'],'The tangent to $(r\\sin\\theta,-r\\cos\\theta)$ has direction $(\\cos\\theta,\\sin\\theta)$.'),
('A particle descends on the right exterior of a sphere at angle phi from upward vertical. What is its signed upward velocity component?',r'$-v\sin\phi$',[r'$v\sin\phi$',r'$v\cos\phi$',r'$-v\cos\phi$'],'The tangent points down and right.'),
('A particle leaves the top of a circular arc horizontally at height H above level ground. What is its subsequent time to ground?',r'$\sqrt{2H/g}$',[r'$H/g$',r'$2H/g$',r'$\sqrt{H/g}$'],'Its initial vertical velocity is zero; $H=gt^2/2$.'),
('For free flight beginning with upward component w, what is the additional rise to the apex?',r'$w^2/(2g)$',[r'$w/g$',r'$w^2/g$',r'$2gw$'],'Use $0=w^2-2g\\Delta h$.'),
('A string of length L catches a peg d below the original pivot when vertical. What is the new circle radius?',r'$L-d$',[r'$L+d$',r'$d$',r'$L$'],'The part of the string above the peg is no longer the rotating radius.'),
('Two particles stick together in a tangential impact at the bottom of a swing. Which is conserved across the impact under negligible external tangential impulse?','Tangential momentum',['Kinetic energy','Speed of each particle','Tension'],'Perfectly inelastic impact loses kinetic energy; momentum in the stated direction is conserved.'),
('A bead is threaded onto a smooth circular wire. Its signed radial reaction crosses zero at positive speed. Must it leave the wire?','No, the wire is a bilateral constraint',['Yes, always','Only if its mass is positive','Yes, it instantly stops'],'The wire can exert radial forces in either direction; zero reaction alone does not end the constraint.'),
('For a string launched from the bottom, full-circle motion and a maximum allowed tension Cmg impose which interval on k = u squared/(gr)?',r'$5\leq k\leq C-1$',[r'$4\leq k\leq C$',r'$5\leq k\leq C+1$',r'$k\geq C-1$'],'At the top $T=mg(k-5)$; at the bottom $T=mg(k+1)$.')]
# Proof prompts are deliberately separate from numerical answer checks. All use original formulations.
proofs={
'bank_speed_interval':('For arbitrary bank angle alpha and $q=v^2/(rg)$, show that the friction condition can be written $|q-\\tan\\alpha|\\leq\\mu(1+q\\tan\\alpha)$.','Resolve vertically and radially, then eliminate the normal reaction.',r'$R\cos\alpha-F\sin\alpha=mg$, $R\sin\alpha+F\cos\alpha=mgq$. Hence $R=mg(\cos\alpha+q\sin\alpha)$ and $F=mg(q\cos\alpha-\sin\alpha)$. Substitute in $|F|\leq\mu R$ and divide by positive $mg\cos\alpha$.',3),
'conical_inverse':('Show that for any nonzero conical orbit, the angular speed depends on the vertical depth d according to $\\omega^2=g/d$.','Resolve horizontally and vertically.',r'$T\cos\theta=mg$ and $T\sin\theta=mL\sin\theta\,\omega^2$. Since $\sin\theta>0$, $T=mL\omega^2$. Substitution gives $L\cos\theta\,\omega^2=g$ and $d=L\cos\theta$.',3),
'vertical_energy_radial':('Derive the general tension formula for a bottom launch with speed u and radius r.', 'Use energy followed by inward Newton equation.',r'$v^2=u^2-2gr(1-\cos\theta)$; $T-mg\cos\theta=mv^2/r$. Substitution gives $T=m(u^2/r-2g+3g\cos\theta)$.',3),
'inverse_tension_ratio':('Show that the difference between greatest and least tensions for any full circle of this kind is $6mg$.','Use the general force expression at the extrema.',r'$T_b=mu^2/r+mg$. At the top $v_t^2=u^2-4gr$ and $T_t=mv_t^2/r-mg=mu^2/r-5mg$. Subtract to obtain $6mg$. The cosine expression is monotonic over the accessible ascending half.',2),
'limiting_complete_circle':('Explain why zero tension at the top does not necessarily produce a separate free-flight stage.', 'Inspect the sign of tension on either side of the top.',r'At $k=5$, $T=3mg(1+\cos\theta)\geq0$ and vanishes only at the top. The speed there is positive. Immediately before and after the top the required tension is positive, so the constrained motion is admissible.',2),
'outside_hemisphere_release':('Show that any initial tangential speed at least $\\sqrt{gr}$ prevents a positive-duration contact phase starting at the top.', 'Examine the initial reaction and its variation.',r'$R_0=mg-mu^2/r\leq0$. If equality holds, for any positive angle the continuation $R=mg(3\cos\phi-2)-mu^2/r$ becomes negative. A surface cannot pull, so no positive-duration constrained phase is feasible.',2),
'joined_arcs_speed_range':('For a general joining angle beta, show that a nonempty interval exists only if $\\cos\\beta>2/3$.','Compare the strict energy bound with the inclusive contact bound.',r'$2gr(1-\cos\beta)<U^2\leq gr\cos\beta$ requires $2(1-\cos\beta)<\cos\beta$. Rearrange to get $\cos\beta>2/3$. At equality the two bounds coincide but the lower one is strict.',2),
'complete_circle_and_string_strength':('Find the least value of C for which any launch speed gives a complete circle within the strength limit, and justify the equality case.','Intersect the two conditions on k.',r'$5\leq k\leq C-1$ is nonempty exactly when $C\geq6$. At $C=6$ only $k=5$ is allowed: tension is zero at the top and exactly $6mg$ at the bottom.',2)
}
def proof_part(t):
    q,m,s,n=t
    p=part(q,{'type':'explanation','display':'Manual proof / justification'},m,s,n)
    p['mark_scheme']=[{'code':'M1','marks':1,'criterion':m},{'code':'A'+str(n-1),'marks':n-1,'criterion':'Complete the correct derivation and justify the stated conclusion, as detailed in the model solution.'}]
    return p

def record(lesson,skill,mode,cross):
    return {'topic_id':f'cm9231-{lesson:02d}-{SLUGS[lesson-1]}','lesson':lesson,'mode':mode,'skill':skill,'difficulty':'exam-standard' if mode=='WRITTEN' else 'core','source':'Original Maths4U practice; not an official Cambridge question.','syllabus':'9231 §3.3'+(' + §'+cross if cross else ''),'cross_topic':cross,'g_m_s2':10}

def mc(q,options,correct,answer,solution,hint):
    opts=list(options); RNG.shuffle(opts); assert len(set(opts))==4 and correct in opts
    return {'prompt_md':q,'options_md':opts,'correct_index':opts.index(correct),'answer':{'type':'choice','display':correct,'underlying_answer':answer},'hint_md':hint,'solution_md':solution}

def numeric_mc(prompt,parts,idx):
    # Pick a nonzero numeric item (avoid interval and zero edge cases). Options use common factor/sign/squared-value slips.
    a=parts[idx]
    x=S.sympify(a['answer']['expression']);unit=a['answer']['unit'];v=val(x)
    if a['answer']['rounding']['kind']=='decimal_places':
        vals=[v, max(0,min(180,180-v)),v/2,min(180,v+15),max(0,v-15),v*0.75]
        options=[]
        for z in vals:
            st=f'{z:.1f} degrees'
            if st not in options:options.append(st)
        correct=options[0]
    else:
        vals=[v,v*2,v/2,v*v,math.sqrt(abs(v)), -v, v+1]
        options=[]
        for z in vals:
            st=f'{z:.3g}'+(' '+unit if unit else '')
            if st not in options:options.append(st)
        correct=options[0]
    assert len(options)>=4
    return mc(prompt+' '+a['prompt_md']+' Choose the best rounded value.',options[:4],correct,a['answer'],a['solution_md'],a['hint_md'])

def main():
    assert len(models)==40==len(concepts)
    questions=[];counts=collections.Counter();seen=set()
    def add(q):
        mode=q['mode'];counts[mode]+=1;q['id']=f'cm9231-{mode.lower()}-{counts[mode]:03d}'
        norm=' '.join(q['prompt_md'].split()); assert norm not in seen,norm;seen.add(norm);questions.append(q)
    for j,(lesson,skill,fn,cross) in enumerate(models):
        q,a,b,s=concepts[j]
        add(record(lesson,skill,'MC',cross)|mc(q,[a]+b,a,None,s,'Identify the relevant definition, force direction or limiting condition.'))
        # i=4 is independent of written i=0 and short i=1,2,3.
        p,ps=fn(4);valid=[i for i,a in enumerate(ps) if a['answer']['type']=='numeric' and abs(a['answer']['numeric_value'])>1e-10];idx=valid[-1]
        add(record(lesson,skill,'MC',cross)|numeric_mc(p,ps,idx))
        # Three short items in first 30 families, two in final 10. Each is a full standalone prompt.
        for k in range(1,4 if j<30 else 3):
            p,ps=fn(k);a=ps[(k+j)%len(ps)]
            add(record(lesson,skill,'SHORT',cross)|{'prompt_md':p+' '+a['prompt_md'],'answer':a['answer'],'hint_md':a['hint_md'],'solution_md':'\n\n'.join(x['solution_md'] for x in ps[:(k+j)%len(ps)+1]),'mark_scheme':a['mark_scheme'],'marks':a['marks']})
        if j>=3:
            p,ps=fn(0)
            if skill in proofs:ps.append(proof_part(proofs[skill]))
            add(record(lesson,skill,'WRITTEN',cross)|{'prompt_md':p,'parts':ps,'marks':sum(a['marks'] for a in ps),'diagram_hint':'Use the lesson diagram as a schematic reference only. Draw the specified geometry and actual parameters for this item; never reuse an unrelated numeric figure.'})
    assert dict(counts)=={'MC':80,'SHORT':110,'WRITTEN':37},counts
    out={'schema_version':'arena-content-package-1','course_id':'maths4u-9231-mechanics','chapter_name':'Circular motion','syllabus':'9231 §3.3','g_m_s2':10,'questions':questions}
    (D/'questions.json').write_text(json.dumps(out,ensure_ascii=False,indent=2))
    per={str(i):dict(collections.Counter(q['mode'] for q in questions if q['lesson']==i)) for i in range(1,11)}
    manifest={'counts':dict(counts),'total':len(questions),'model_families':len(models),'per_lesson':per,'authored_proof_parts':len(proofs),'notes':'Counts are additions; production deduplication and mapping required.'}
    (D/'manifest.json').write_text(json.dumps(manifest,indent=2))
    lines=['# Circular Motion — teacher review bank','Original material; answers follow questions.']
    for q in questions:
        lines.extend(['',f"## {q['id']} | L{q['lesson']} | {q['skill']}",q['prompt_md']])
        if q['mode']=='MC':lines.extend(f'{chr(65+i)}. {o}' for i,o in enumerate(q['options_md']))
        if q['mode']=='WRITTEN':
            for i,p in enumerate(q['parts']):lines.extend(['',f"**({chr(97+i)}) [{p['marks']}]** {p['prompt_md']}",f"Answer: {p['answer']['display']}",f"Solution: {p['solution_md']}"])
        else:lines.extend(['',f"Answer: {q['answer']['display']}",q['solution_md']])
    (D/'bank_review.md').write_text('\n\n'.join(lines)+'\n')
    print(json.dumps(manifest,indent=2))
if __name__=='__main__':main()
