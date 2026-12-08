"""Deterministic, original §3.4 bank. Requires Python 3 and sympy."""
from pathlib import Path
from decimal import Decimal, ROUND_HALF_UP, localcontext
import sympy as S, math, json, collections, random
from sympy import Rational as Q, sqrt
D=Path(__file__).parent
rng=random.Random(923116)
G=S.Integer(10)
SLUGS=['elastic-models','equilibrium-loads','multiple-elements','elastic-energy','speed-turning','friction','slack-stages','elastic-circular','exam-modelling']

def tex(v):return S.latex(S.simplify(v))
def L(v):return '$'+tex(v)+'$'
def n(v):return float(S.N(v,17))
def rounded(v,angle=False):
    with localcontext() as context:
        context.prec=60
        value=Decimal(str(S.N(v,50)))
        power=-1 if angle else value.adjusted()-2 if value else -2
        return format(value.quantize(Decimal(1).scaleb(power),rounding=ROUND_HALF_UP),'f')

def num(v,unit='',angle=False):
    v=S.simplify(v); f=n(v); assert math.isfinite(f)
    return dict(type='numeric',display=L(v)+(' '+unit if unit else ''),expression=str(v),numeric_value=f,unit=unit,exact_required=False,rounding={'kind':'decimal_places' if angle else 'significant_figures','digits':1 if angle else 3},approx_display=rounded(v,angle)+(' '+unit if unit else ''))
def sym(v,variables,unit=''):
    v=S.simplify(v);return dict(type='symbolic',display=L(v)+(' '+unit if unit else ''),expression=str(v),variables=variables,domain='All physical parameters positive unless otherwise specified.',unit=unit)
def state(s,accepted=None):return dict(type='classification',display=s,accepted=accepted or [s])
def interval(a,b,unit='',var='\\omega',incl=(True,True)):
    a,b=map(S.simplify,(a,b)); assert n(a)<=n(b)
    return dict(type='interval',display='$'+tex(a)+('\\leq ' if incl[0] else '<')+var+('\\leq ' if incl[1] else '<')+tex(b)+'$ '+unit,lower_expression=str(a),upper_expression=str(b),lower=n(a),upper=n(b),include_lower=incl[0],include_upper=incl[1],unit=unit,variable=var,rounding={'kind':'significant_figures','digits':3})
def part(q,a,method,sol,marks=2):
    if marks==1: ms=[dict(code='B1',marks=1,criterion='State '+a['display']+'.')]
    elif marks==2: ms=[dict(code='M1',marks=1,criterion=method),dict(code='A1',marks=1,criterion='Obtain '+a['display']+'.')]
    else:ms=[dict(code='M1',marks=1,criterion=method),dict(code='DM1',marks=1,criterion='Correctly substitute the given data and combine the governing equations; check the assumed physical state.'),dict(code='A'+str(marks-2),marks=marks-2,criterion='Obtain '+a['display']+' with required interpretation.')]
    return dict(prompt_md=q,answer=a,hint_md=method,solution_md=sol,marks=marks,mark_scheme=ms)
def P(q,v,u,m,s,marks=2):return part(q,num(v,u),m,s,marks)
def proof(q,criterion,solution,marks=3):return dict(prompt_md=q,answer=dict(type='explanation',display='See model derivation.',manual_grading=True),hint_md=criterion,solution_md=solution,marks=marks,mark_scheme=[dict(code='M1',marks=1,criterion=criterion),dict(code='A'+str(marks-1),marks=marks-1,criterion='Complete the algebra and justify the stated result, including its domain.')])
models=[]
def model(lesson,skill,fn,diagram,cross=None):models.append((lesson,skill,fn,diagram,cross))
# 1: force and deformation

def direct(i):
    l=Q(8+i,10); k=20+5*i; x=Q(2+i%5,10);lam=k*l;L0=l+x
    return f'A light uniform elastic string has natural length {L(l)} m and modulus {L(lam)} N. It is stretched to {L(L0)} m.',[P('Find the extension.',x,'m','Subtract natural length from actual length.',f'$x={tex(L0)}-{tex(l)}={tex(x)}$ m.',1),P('Find its stiffness.',k,'N/m','Use $k=\\lambda/l$.',f'$k={tex(lam)}/{tex(l)}={k}$ N/m.'),P('Find its tension.',k*x,'N','Apply Hooke’s law to the extension.',f'$T=kx={tex(k*x)}$ N.')],dict(l=l,L=L0)
model(1,'force_extension',direct,'element')

def inverse_length(i):
    l=Q(6+i,10);k=30+5*i;x1=Q(2+i%4,10);x2=x1+Q(3,10);L1=l+x1;L2=l+x2;T1=k*x1;T2=k*x2
    return f'A uniform elastic string has tensions {L(T1)} N and {L(T2)} N at stretched lengths {L(L1)} m and {L(L2)} m respectively.',[P('Find its stiffness.',k,'N/m','Use the gradient of the tension–length line.',f'$k=(T_2-T_1)/(L_2-L_1)={k}$.'),P('Find its natural length.',l,'m','Use $l=L_1-T_1/k$.',f'$l={tex(L1)}-{tex(T1)}/{k}={tex(l)}$ m.'),P('Find its modulus.',k*l,'N','Use $\\lambda=kl$.',f'$\\lambda={k}({tex(l)})={tex(k*l)}$ N.')],dict(l=l,L=L2)
model(1,'inverse_natural_length',inverse_length,'element')

def cut(i):
    l=Q(12+i,10);lam=24+6*i;f=Q(1,3) if i%2 else Q(1,2);x=Q(1+i%3,10);k=lam/l;k2=k/f
    return f'A uniform elastic string of natural length {L(l)} m and modulus {lam} N is cut so that one piece has {L(f)} of the original natural length. The shorter or equal piece is extended by {L(x)} m.',[P('Find the modulus of that piece.',lam,'N','The material and cross-section are unchanged.',f'The modulus remains {lam} N.',1),P('Find the stiffness of the piece.',k2,'N/m','Use the natural length of the piece.',f'$k_2=\\lambda/({tex(f)}l)={tex(k2)}$.'),P('Find its tension.',k2*x,'N','Use the new stiffness.',f'$T=k_2x={tex(k2*x)}$ N.')],dict(l=l*f,L=l*f+x)
model(1,'cut_string',cut,'element')

def compression(i):
    l=Q(9+i,10);k=40+10*i;c=Q(2+i%3,10);L0=l-c
    return f'A light attached spring and a separate elastic string each have natural length {L(l)} m and modulus {L(k*l)} N. The endpoints of each are held {L(L0)} m apart.',[P('Find the spring thrust.',k*c,'N','Calculate compression $l-L$.',f'$F=k(l-L)={tex(k*c)}$ N.'),P('Find the spring EPE.',k*c*c/2,'J','Compression stores positive EPE.',f'$E=\\frac12k({tex(c)})^2={tex(k*c*c/2)}$ J.'),P('Find the string tension.',0,'N','A string cannot push.','The string is slack, so $T=0$.',1)],dict(l=l,L=L0)
model(1,'compression_vs_slack',compression,'element')
# 2 equilibrium

def load(i):
    l=Q(10+i,10);k=40+10*i;m=Q(2+i,2);dm=Q(1,2);a=m*G/k;b=(m+dm)*G/k
    return f'A vertical elastic string of natural length {L(l)} m and modulus {L(k*l)} N supports a {L(m)} kg particle in equilibrium. An extra {L(dm)} kg is attached and the system is allowed to settle.',[P('Find the original length.',l+a,'m','Balance weight and tension before loading.',f'$e_1=mg/k={tex(a)}$; $L_1=l+e_1={tex(l+a)}$.'),P('Find the final length.',l+b,'m','Use the new total mass.',f'$e_2=(m+\\Delta m)g/k={tex(b)}$; $L_2={tex(l+b)}$.'),P('Find the increase in EPE.',k*(b*b-a*a)/2,'J','Subtract initial EPE from final EPE.',f'$\\Delta E=\\frac12k(e_2^2-e_1^2)={tex(k*(b*b-a*a)/2)}$ J.')],dict(l=l,L=l+b)
model(2,'added_load',load,'vertical')

def inclined_support(i):
    m=Q(4+i,2);H=3*m*G/4;T=5*m*G/4;l=Q(6+i,10);x=Q(3+i%3,10);lam=T*l/x
    return f'A particle of mass {L(m)} kg is suspended from a light elastic string and held in equilibrium by a horizontal force of {L(H)} N. Its natural and actual lengths are {L(l)} m and {L(l+x)} m.',[P('Find the tension.',T,'N','Resolve horizontally and vertically.',f'$T=\\sqrt{{(mg)^2+H^2}}={tex(T)}$ N.'),part('Find the angle of the string to the downward vertical.',num(S.atan(Q(3,4))*180/S.pi,'degrees',True),'Use $\\tan\\theta=H/(mg)$.','$\\tan\\theta=3/4$, giving $36.9^\\circ$.'),P('Find the modulus of elasticity.',lam,'N','Use the extension, not the full length.',f'$\\lambda=Tl/x={tex(lam)}$ N.')],dict(l=l,L=l+x)
model(2,'inclined_equilibrium',inclined_support,'inclined')

def spring_support(i):
    l=Q(12+i,10);m=1+i;lam=40+20*i;T=m*G/2;length=l;up=lam*length/(lam+T);down=lam*length/(lam-T)
    return f'A mass {m} kg rests on a smooth plane inclined at $30^\\circ$. An attached spring lies along the plane, has modulus {lam} N and actual length {L(length)} m. It maintains equilibrium.',[P('Find the magnitude of its elastic force.',T,'N','Balance along the plane.',f'$F=mg\\sin30^\\circ={tex(T)}$ N.'),P('Find the natural length if the fixed end is upslope.',up,'m','The spring pulls upslope.',f'$F=\\lambda(L-l)/l$; $l=\\lambda L/(\\lambda+F)={tex(up)}$.'),P('Find the natural length if instead the fixed end is downslope.',down,'m','The spring pushes upslope in compression.',f'$F=\\lambda(l-L)/l$; $l=\\lambda L/(\\lambda-F)={tex(down)}$.')],dict(l=up,L=length)
model(2,'two_spring_configurations',spring_support,'slope')

def sudden(i):
    m=2+i;dm=Q(1,2);k=40+10*i;l=Q(11+i,10);e=m*G/k;en=(m-dm)*G/k
    return f'A particle of mass {L(m-dm)} kg carrying a removable load of mass {L(dm)} kg hangs at rest from a vertical spring of stiffness {k} N/m and natural length {L(l)} m. The load is removed instantaneously without imparting an impulse.',[P('Find the extension immediately after removal.',e,'m','Position does not jump when the load is removed.',f'$e={m}g/{k}={tex(e)}$ m.'),P('Find the magnitude of the initial upward acceleration of the remaining particle.',dm*G/(m-dm),'m/s^2','Use the original tension and new weight.',f'$a=(ke-(m-\\Delta m)g)/(m-\\Delta m)={tex(dm*G/(m-dm))}$ upward.'),P('Find the new equilibrium extension.',en,'m','Balance the new weight, not the original one.',f'$e_2=(m-\\Delta m)g/k={tex(en)}$ m.')],dict(l=l,L=l+e)
model(2,'sudden_load_removal',sudden,'vertical')
# 3 systems

def opposed_vertical(i):
    l1=Q(9+i,10);l2=Q(8+i,10);k1=40+10*i;k2=20+5*i;m=1+i;d=l1+l2+Q(2);ex=(m*G+k2*2)/(k1+k2);ey=2-ex;assert ey>0
    return f'Fixed points A and B are {L(d)} m apart, A above B. A {m} kg particle P between them is held by elastic strings AP and PB of natural lengths {L(l1)}, {L(l2)} m and stiffnesses {k1}, {k2} N/m respectively. It is in equilibrium.',[P('Find AP.',l1+ex,'m','Use $x_1+x_2=d-l_1-l_2$ and $k_1x_1=mg+k_2x_2$.',f'$x_1+x_2=2$; ${k1}x_1={m*G}+{k2}(2-x_1)$. Thus $x_1={tex(ex)}$ and $AP={tex(l1+ex)}$ m. Both extensions are positive.',3),P('Find the lower tension.',k2*ey,'N','Use its own extension.',f'$T_2={k2}({tex(ey)})={tex(k2*ey)}$ N.'),P('Find total EPE.',(k1*ex**2+k2*ey**2)/2,'J','Add the energy of each active string.',f'$E=\\tfrac12[{k1}({tex(ex)})^2+{k2}({tex(ey)})^2]={tex((k1*ex**2+k2*ey**2)/2)}$ J.')],dict(d=d,l1=l1,l2=l2,y=l1+ex)
model(3,'opposed_vertical_strings',opposed_vertical,'opposed')

def midpoint(i):
    a=Q(2+i,2);b=3*a;y=4*a;l=2*a;m=1+i;L0=5*a;T=5*m*G/8;lam=T*l/(L0-l);E0=lam*(b-l)**2/l;E1=lam*(L0-l)**2/l;v2=2*(m*G*y+E0-E1)/m
    return f'A uniform elastic string of total natural length {L(2*l)} m is attached to two supports A,B at the same level, {L(2*b)} m apart. A {m} kg particle is tied to its midpoint and rests in equilibrium {L(y)} m below the midpoint M of AB.',[P('Find the tension in either half.',T,'N','Use the vertical components of both equal tensions.',f'Each actual length is {tex(L0)} m; $2T({tex(y/L0)})=mg$. Thus $T={tex(T)}$ N.'),P('Find the modulus of the string.',lam,'N','Use half the natural length and its extension.',f'$x={tex(L0-l)}$ m; $\\lambda=Tl_{{half}}/x={tex(lam)}$ N.'),P('The particle is moved to M and released from rest. Find its speed at the original equilibrium depth.',sqrt(v2),'m/s','Include EPE at M and at the equilibrium position.',f'$E_i={tex(E0)}$ J, $E_f={tex(E1)}$ J. $mv^2/2=mgy+E_i-E_f={tex(m*v2/2)}$ J; $v={tex(sqrt(v2))}$ m/s. The restoring vertical component increases monotonically for these stretched halves, so the equilibrium point is reachable.',3)],dict(b=b,y=y,l=l)
model(3,'midpoint_geometry_energy',midpoint,'midpoint')

def asymmetric(i):
    a=Q(2+i,2);m=2+i;L1=5*a;L2=sqrt(13)*a;T1=Q(10,17)*m*G;T2=3*sqrt(13)*m*G/17;k1=20+5*i;k2=25+5*i;l1=L1-T1/k1;l2=L2-T2/k2;assert l1>0 and l2>0
    return f'A particle of mass {m} kg is in equilibrium below two fixed supports. The left support is {L(3*a)} m left and {L(4*a)} m above it; the right support is {L(2*a)} m right and {L(3*a)} m above it. The elastic strings have stiffnesses {k1} and {k2} N/m respectively.',[P('Find the tension in the left string.',T1,'N','Resolve horizontally and vertically.',f'$3T_1/5=2T_2/\\sqrt{{13}}$, $4T_1/5+3T_2/\\sqrt{{13}}={m*G}$. Solve to get $T_1={tex(T1)}$ N.',3),P('Find the tension in the right string.',T2,'N','Use the same pair of equations.',f'$T_2=3\\sqrt{{13}}T_1/10={tex(T2)}$ N.'),P('Find the natural length of the right string.',l2,'m','Subtract its extension from actual length.',f'$l_2={tex(L2)}-T_2/{k2}={tex(l2)}$ m; positive and less than the actual length.')],dict(a=a)
model(3,'asymmetric_geometry',asymmetric,'asymmetric')

def series(i):
    k1=30+5*i;k2=2*k1;d=Q(3+i%4,10);eff=Q(k1*k2,k1+k2);F=eff*d;x1=F/k1;x2=F/k2
    return f'Two light springs of stiffnesses {k1} and {k2} N/m are joined in series by a massless connector and stretched by a total of {L(d)} m.',[P('Find the common tension.',F,'N','Combine $F/k_1+F/k_2=d$.',f'$F=d/(1/k_1+1/k_2)={tex(F)}$ N.'),P('Find the extension of the stiffer spring.',x2,'m','Common force, not common extension.',f'$x_2=F/{k2}={tex(x2)}$ m.'),P('Find the total stored EPE.',eff*d*d/2,'J','Sum individual EPE.',f'$E=\\tfrac12F(x_1+x_2)={tex(eff*d*d/2)}$ J.')],dict(d=d)
model(3,'series_springs',series,'series')

def opposed_springs(i):
    # upper tension and lower compression both support the particle
    d=Q(3+i,1);l1=d/3;l2=d*Q(2,3)+Q(1,2);k1=30+10*i;k2=20+5*i;y=l1+Q(1,4);x1=y-l1;c2=l2-(d-y);W=k1*x1+k2*c2;m=W/G
    return f'A particle of mass {L(m)} kg lies between two vertical fixed points A and B, {L(d)} m apart, with A above B. It is attached by springs of natural lengths {L(l1)} and {L(l2)} m and stiffnesses {k1} and {k2} N/m to A and B respectively. It is in equilibrium, with upper spring stretched and lower spring compressed.',[P('Find its distance below A.',y,'m','Both elastic forces act upwards: $k_1(y-l_1)+k_2(l_2-d+y)=mg$.',f'Solve ${k1}(y-{tex(l1)})+{k2}({tex(l2-d)}+y)={tex(W)}$; $y={tex(y)}$ m. The upper extension {L(x1)} m and lower compression {L(c2)} m are positive.',3),P('Find the thrust of the lower spring.',k2*c2,'N','Use its compression.',f'$F_2={k2}({tex(c2)})={tex(k2*c2)}$ N.'),P('Find the total EPE.',(k1*x1*x1+k2*c2*c2)/2,'J','Both deformations store positive energy.',f'$E=\\tfrac12[{k1}({tex(x1)})^2+{k2}({tex(c2)})^2]={tex((k1*x1*x1+k2*c2*c2)/2)}$ J.')],dict(d=d,l1=l1,l2=l2,y=y)
model(3,'tension_and_thrust',opposed_springs,'opposed')
# 4 energy

def work(i):
    l=Q(9+i,10);k=40+5*i;x1=Q(2+i%3,10);x2=x1+Q(4+i%3,10);E1=k*x1*x1/2;E2=k*x2*x2/2
    return f'A string of natural length {L(l)} m and modulus {L(k*l)} N is slowly stretched from length {L(l+x1)} m to length {L(l+x2)} m.',[P('Find its initial stored energy.',E1,'J','Use initial extension from natural length.',f'$E_1=kx_1^2/2={tex(E1)}$ J.'),P('Find its final stored energy.',E2,'J','Use final extension from natural length.',f'$E_2=kx_2^2/2={tex(E2)}$ J.'),P('Find the work done against the elastic force.',E2-E1,'J','Use the difference of stored energies.',f'$W=E_2-E_1={tex(E2-E1)}$ J.')],dict(l=l,L=l+x2,x1=x1,x2=x2)
model(4,'work_between_states',work,'energy')

def hanging_chain(i):
    m=1+i;M=2+i;l1=Q(10+i,10);l2=Q(8+i,10);k1=60+10*i;k2=40+10*i;T1=(m+M)*G;T2=M*G;x1=T1/k1;x2=T2/k2
    return f'A vertical elastic string of natural length {L(l1)} m and modulus {L(k1*l1)} N connects a fixed support A to a {m} kg particle P. A second string of natural length {L(l2)} m and modulus {L(k2*l2)} N connects P to a {M} kg particle Q below P. Both are in equilibrium.',[P('Find the upper extension.',x1,'m','The upper string supports both particles.',f'$T_1=(m+M)g={tex(T1)}$ N, $x_1=T_1/k_1={tex(x1)}$ m.'),P('Find AQ.',l1+l2+x1+x2,'m','Use the lower tension $Mg$.',f'$x_2=Mg/k_2={tex(x2)}$; $AQ=l_1+l_2+x_1+x_2={tex(l1+l2+x1+x2)}$ m.'),P('Find total EPE.',(k1*x1*x1+k2*x2*x2)/2,'J','Sum both stored energies.',f'$E=\\tfrac12k_1x_1^2+\\tfrac12k_2x_2^2={tex((k1*x1*x1+k2*x2*x2)/2)}$ J.')],dict(l1=l1,l2=l2,x1=x1,x2=x2)
model(4,'hanging_chain_energy',hanging_chain,'chain')

def spring_sign(i):
    k=25+5*i;c=Q(3+i%3,10);x=c/2
    return f'An attached spring of stiffness {k} N/m is initially compressed by {L(c)} m. It is slowly extended until its extension is {L(x)} m.',[P('Find the initial EPE.',k*c*c/2,'J','Use the magnitude of compression squared.',f'$E_i=kc^2/2={tex(k*c*c/2)}$ J.'),P('Find the work done by the elastic force up to natural length.',k*c*c/2,'J','Stored energy decreases to zero.',f'$W_{{elastic}}=E_i-0={tex(k*c*c/2)}$ J.'),P('Find the net work done against the elastic force over the entire change.',k*(x*x-c*c)/2,'J','Use signed change in EPE.',f'$W=E_f-E_i={tex(k*(x*x-c*c)/2)}$ J (negative: net energy released).')],dict(x1=-c,x2=x,l=1,L=1+x)
model(4,'signed_work_spring',spring_sign,'energy')
# 5 motion

def drop(i):
    m=1+i;l=Q(10+i,10);k=20+10*i;e=m*G/k;v0=sqrt(2*G*l);vmax=sqrt(2*G*l+G*e);xm=e+sqrt(e*e+2*e*l)
    return f'A particle of mass {m} kg is attached to a light elastic string of natural length {L(l)} m and modulus {L(k*l)} N. It is released from rest at the fixed end A and falls vertically without obstruction.',[P('Find the speed when the string first becomes taut.',v0,'m/s','Use free fall through natural length.',f'$v_0^2=2gl={tex(v0*v0)}$.'),proof(f'Show that, when the extension is $x$ m on the first descent, $v^2={tex(2*G*l+2*G*S.Symbol("x")-Q(k,m)*S.Symbol("x")**2)}$.','Use conservation of energy from release.',f'$mg(l+x)=mv^2/2+kx^2/2$. Divide by $m/2$: $v^2=2g(l+x)-(k/m)x^2$, giving the stated expression for the taut phase.'),P('Find the maximum speed.',vmax,'m/s','Use $a=0$ and verify maximum.',f'$x=mg/k={tex(e)}$ m. The quadratic in $x$ is concave and this point is reachable; substitution gives $v={tex(vmax)}$ m/s.',3),P('Find the maximum extension.',xm,'m','Put $v^2=0$ and take the first positive root.',f'$x^2-2ex-2el=0$; $x=e+\\sqrt{{e^2+2el}}={tex(xm)}$ m. The other root is negative.',3)],dict(l=l,L=l+xm)
model(5,'free_fall_speed_expression',drop,'vertical')

def turning_inverse(i):
    m=1+i;l=Q(8+i,10);d=Q(6+i%5,10);k=2*m*G/d;lam=k*l;e=d/2
    return f'A {m} kg particle is released from rest from the lower end of a vertical elastic string of natural length {L(l)} m when its extension is zero. The first maximum extension is {L(d)} m.',[P('Find the modulus of elasticity.',lam,'N','At the first turning point $v=0$; use energy.',f'$mgd=\\lambda d^2/(2l)$; $\\lambda={tex(lam)}$ N.',3),P('Find the extension when the speed is greatest.',e,'m','Use the vertical force equation.',f'$kx=mg$; $x=d/2={tex(e)}$ m, between the turning points.'),P('Find the maximum speed.',sqrt(G*d/2),'m/s','Evaluate the energy equation at equilibrium.',f'$v^2=2gx-(k/m)x^2=g d/2={tex(G*d/2)}$.'),part('State the acceleration at maximum extension, taking downward as positive.',num(-G,'m/s^2'),'Use $ma=mg-kd$.','$kd=2mg$ so $a=-g=-10$ m/s² (upwards).')],dict(l=l,L=l+d)
model(5,'turning_inverse',turning_inverse,'vertical')

def oscillation_energy(i):
    m=2+i;k=40+10*i;e=m*G/k;l=Q(15+i,10);b=e/2
    return f'A mass {m} kg hangs in equilibrium on an attached vertical spring of stiffness {k} N/m and natural length {L(l)} m. It is pulled a further {L(b)} m down and released from rest.',[P('Find the initial distance below the support.',l+e+b,'m','Add natural length, equilibrium extension and additional displacement.',f'$e=mg/k={tex(e)}$; $L_i=l+e+b={tex(l+e+b)}$.'),P('Find the first upper turning distance below the support.',l+e-b,'m','Complete the square in total potential energy.',f'$U=\\tfrac12k(x-e)^2+\\mathrm{{constant}}$. Equal potential at the two zero-speed points gives $x=e-b={tex(e-b)}$; distance {L(l+e-b)} m.',3),P('Find its maximum speed.',sqrt(k*b*b/m),'m/s','The equilibrium point minimises total potential.',f'$mv^2/2=kb^2/2$, $v={tex(sqrt(k*b*b/m))}$ m/s.')],dict(l=l,L=l+e+b)
model(5,'release_from_equilibrium_offset',oscillation_energy,'vertical')

def smooth_horizontal(i):
    m=2+i;k=25+5*i;l=Q(10+i,10);d=Q(5+i%3,10);u=Q(2+i%3,2);x=d/2;v2=u*u+k*(d*d-x*x)/m
    return f'A {m} kg particle on a smooth horizontal line is joined to a fixed point by an elastic string of natural length {L(l)} m and stiffness {k} N/m. At extension {L(d)} m it is projected towards the fixed point at speed {L(u)} m/s.',[P(f'Find the speed when the extension is {L(x)} m.',sqrt(v2),'m/s','Use the difference of EPE and the initial KE.',f'$v^2=u^2+(k/m)(d^2-x^2)={tex(v2)}$.'),P(f'Find the magnitude of acceleration at extension {L(x)} m.',k*x/m,'m/s^2','The instantaneous tension is $kx$.',f'$a=kx/m={tex(k*x/m)}$ towards the anchor.'),P('Find the speed at natural length.',sqrt(u*u+k*d*d/m),'m/s','EPE is zero at natural length.',f'$v^2=u^2+kd^2/m={tex(u*u+k*d*d/m)}$.')],dict(l=l,L=l+d)
model(5,'horizontal_general_position',smooth_horizontal,'horizontal')
# 6 friction

def rough_stop(i):
    m=2+i;k=40+10*i;d=Q(6+i%3,10);f=Q(3,4)*k*d;mu=f/(m*G);s=2*(d-f/k);xf=d-s;assert 0<s<d
    return f'A {m} kg particle on a rough horizontal line is attached to an elastic string of stiffness {k} N/m and natural length 1 m. It is held at extension {L(d)} m and released. The coefficient of friction is {L(mu)}.',[P('Find the initial acceleration towards the anchor.',(k*d-f)/m,'m/s^2','Check $kd>\\mu mg$ before applying Newton’s law.',f'$F={tex(f)}$ N, $kd={tex(k*d)}>F$. Hence $a=(kd-F)/m={tex((k*d-f)/m)}$.'),P('Find the first nonzero distance travelled before coming to rest.',s,'m','Use energy with final extension $d-s$.',f'$kd^2/2=k(d-s)^2/2+Fs$. Cancelling the initial root $s=0$ gives $s=2(d-F/k)={tex(s)}$ m. This is below $d$, so taut.',3),part('Can it remain at rest at that point?',state('Yes',['yes','remains at rest','equilibrium possible']),'Compare tension at the stop with limiting static friction.',f'$T={tex(k*xf)}$ N, $F_{{max}}={tex(f)}$ N; static friction can balance it.')],dict(l=1,L=1+d)
model(6,'rough_stop_before_slack',rough_stop,'horizontal')

def no_slack(i):
    m=2+i;k=30+10*i;d=Q(6+i%4,10);l=Q(12+i,10);mu=k*d/(2*m*G)
    return f'A {m} kg particle is released from rest on a rough horizontal plane with an elastic string anchored along the plane, of natural length {L(l)} m, stiffness {k} N/m and initial extension {L(d)} m. The coefficient of friction is variable.',[P('Find the least coefficient such that the string cannot enter the slack region on the first inward motion.',mu,'','At the critical value, the particle stops exactly at natural length.',f'$kd^2/2=\\mu mgd$, so $\\mu={tex(mu)}$. At this value $kd=2\\mu mg$, so it starts. Larger values stop earlier or prevent motion.',3),P('Find the least coefficient that prevents any initial motion.',2*mu,'','Balance initial tension with limiting static friction.',f'$\\mu mg=kd$, hence $\\mu={tex(2*mu)}$.'),P('For half the first coefficient found, find the speed at natural length.',sqrt(k*d*d/(2*m)),'m/s','Use energy including friction.',f'$KE=kd^2/2-(\\mu/2)mgd=kd^2/4$, so $v={tex(sqrt(k*d*d/(2*m)))}$.')],dict(l=l,L=l+d)
model(6,'friction_threshold_no_slack',no_slack,'horizontal')

def rough_incline(i):
    m=1+i;k=40+10*i;f=m*G/10;res=m*G/2+f;d=4*res/k;l=3*d;xe=res/k;ke0=k*d*d/2-res*d;extra=ke0/res;assert 0<extra<l
    return f'A {m} kg particle lies on a rough plane inclined at $30^\\circ$, connected by a string to an upslope fixed point. The string has natural length {L(l)} m and stiffness {k} N/m. It is released at extension {L(d)} m. The coefficient of friction is $1/(5\\sqrt3)$.', [P('Find its initial acceleration upslope.',(k*d-res)/m,'m/s^2','Resolve along the plane after checking the starting inequality.',f'$R=mg\\cos30^\\circ$, $F={tex(f)}$ N; total downslope resistance during uphill motion $D={tex(res)}$ N. $a=(kd-D)/m={tex((k*d-res)/m)}$.'),P('Find its maximum speed in the first uphill motion.',sqrt(k*(d-xe)**2/m),'m/s','Use $kx=D$ and the energy change.',f'$x_e=D/k={tex(xe)}$; $mv^2/2=k(d^2-x_e^2)/2-D(d-x_e)=k(d-x_e)^2/2$, giving $v={tex(sqrt(k*(d-xe)**2/m))}$.',3),P('Find the distance from the fixed point at the first stop.',l-extra,'m','Check speed at natural length; continue with slack string.',f'$KE_0=kd^2/2-Dd={tex(ke0)}>0$. Extra travel $KE_0/D={tex(extra)}$ m, less than $l$. Final distance $l-{tex(extra)}={tex(l-extra)}$ m.',3)],dict(l=l,L=l+d)
model(6,'rough_incline_two_phases',rough_incline,'slope')

def static_range(i):
    m=2+i;k=30+5*i;l=Q(10+i,10);mu=Q(1,5);W=m*G/2;F=mu*m*G*sqrt(3)/2;lo=(W-F)/k;hi=(W+F)/k
    return f'A {m} kg particle is attached to a string of natural length {L(l)} m and stiffness {k} N/m on a rough plane inclined at $30^\\circ$. The string is anchored upslope and parallel to the plane. The coefficient is 0.2. Consider equilibrium with the string stretched.',[P('Find the limiting static friction.',F,'N','Resolve normal to the plane.',f'$R=mg\\cos30^\\circ$; $F_{{max}}={tex(F)}$ N.'),part('Find the full interval of extensions x for equilibrium.',interval(lo,hi,'m','x'),'Use $|kx-mg\\sin30^\\circ|\\leq\\mu R$.',f'The required signed friction has magnitude $|kx-{tex(W)}|$. This gives the inclusive interval ${tex(lo)}\\leq x\\leq {tex(hi)}$; both are positive.',3),P('Find the extension when friction is zero.',W/k,'m','Set tension equal to the downslope weight component.',f'$x=mg\\sin30^\\circ/k={tex(W/k)}$ m.')],dict(l=l,L=l+W/k)
model(6,'static_friction_extension_range',static_range,'slope')
# 7 slack stages

def upward(i):
    m=1+i;k=40+10*i;e=m*G/k;d=3*e;l=3*d;v2=(k*d*d-2*m*G*d)/m;rise=v2/(2*G);assert 0<rise<l
    return f'A mass {m} kg is held at rest below a fixed point on an elastic string of natural length {L(l)} m and stiffness {k} N/m. The initial extension is {L(d)} m. It is released.',[P('Find its initial upward acceleration.',(k*d-m*G)/m,'m/s^2','Use the initial tension minus weight.',f'$a=(kd-mg)/m={tex((k*d-m*G)/m)}$ upward.'),P('Find its speed when the string becomes slack.',sqrt(v2),'m/s','Conserve energy as it rises by the extension.',f'$mv^2/2=kd^2/2-mgd$; $v^2={tex(v2)}>0$.'),P('Find its smallest distance below the fixed point during the first rise.',l-rise,'m','Continue under gravity alone after reaching natural length.',f'$v^2/(2g)={tex(rise)}$ m extra rise, less than $l$. Thus $L_{{min}}={tex(l-rise)}$ m.',3)],dict(l=l,L=l+d)
model(7,'upward_slack_then_free_motion',upward,'vertical')

def above(i):
    m=1+i;l=Q(10+i,10);k=20+10*i;d=Q(3+i%3,10);H=l+d;E0=k*d*d/2;v2=2*(E0+m*G*H)/m;e=m*G/k;xm=e+sqrt(e*e+2*(E0+m*G*(H+l))/k)
    return f'A {m} kg particle is joined to a fixed point O by an elastic string of natural length {L(l)} m and stiffness {k} N/m. It is released from rest {L(H)} m vertically above O and can pass through O unobstructed.',[P('Find its speed at O.',sqrt(v2),'m/s','At O the string is slack; include initial EPE.',f'$mv^2/2=mgH+kd^2/2={tex(m*v2/2)}$ J.'),P('Find its speed when it first becomes taut below O.',sqrt(v2+2*G*l),'m/s','Free fall continues through distance l below O.',f'$v^2=v_O^2+2gl={tex(v2+2*G*l)}$.'),P('Find its distance below O at its first turning point.',l+xm,'m','At the lower turning point, $KE=0$ and the length is $l+x$.',f'$kx^2/2=E_i+mg(H+l+x)$; the positive root is $x={tex(xm)}$ m. The required distance is $l+x={tex(l+xm)}$ m.',3)],dict(l=l,L=H)
model(7,'pass_anchor_then_retaut',above,'above')

def two_states(i):
    m=1+i;l=Q(10+i,10);D0=3*l;k1=30+5*i;k2=20+5*i;y=Q(12,5)*l;bound=2*l;v2=k1*((y-l)**2-l*l)/m
    return f'A and B are fixed points {L(D0)} m apart on a smooth horizontal line. A {m} kg particle P is attached to A and B by elastic strings, each of natural length {L(l)} m, with stiffnesses {k1} and {k2} N/m respectively. It is released from rest at $AP={tex(y)}$ m.',[part('State which string is initially slack.',state('BP',['BP','right string','string attached to B']),'Compare both lengths with the common natural length.',f'$BP=AB-AP={tex(D0-y)}<l$; only AP is active.',1),P('Find AP when BP first reaches natural length.',bound,'m','Use $AP+BP=AB$.',f'$AP=AB-l={tex(bound)}$ m.'),P('Find the speed at that instant.',sqrt(v2),'m/s','Initial and final EPE are from AP only at these endpoints.',f'$mv^2/2=k_1[(AP_i-l)^2-l^2]/2$; $v={tex(sqrt(v2))}$ m/s.',3)],dict(d=D0,l1=l,l2=l,y=y)
model(7,'changing_active_string',two_states,'horizontal_pair')

def attached_spring_vs_string(i):
    m=1+i;k=30+10*i;e=m*G/k;d=Q(3,2)*e;l=2*e;xt=2*e-d
    return f'A particle of mass {m} kg hangs on an elastic string of natural length {L(l)} m and stiffness {k} N/m. It is released from rest at extension {L(d)} m.',[P('Find the equilibrium extension.',e,'m','Balance tension and weight.',f'$e=mg/k={tex(e)}$ m.'),P('Find the extension at the first upper turning point.',xt,'m','Use equality of total potential energy.',f'$x^2-2ex=d^2-2ed$, roots $d$ and $2e-d={tex(xt)}>0$ m.'),part('Does the string become slack in the first rise?',state('No',['no','remains taut']),'Check that the first turning extension is positive.',f'At the first turn, $x={tex(xt)}>0$. It never reaches the natural length in that rise.',1)],dict(l=l,L=l+d)
model(7,'turning_before_slack',attached_spring_vs_string,'vertical')
# 8 circular

def pend(i):
    m=Q(2+i,2);l=Q(10+i,10);k=40+10*i;c=Q(3,5) if i%2==0 else Q(4,5);T=m*G/c;x=T/k;L0=l+x;r=L0*sqrt(1-c*c);w=sqrt(T/(m*L0))
    return f'A {L(m)} kg particle describes horizontal circles as an elastic conical pendulum. Natural length is {L(l)} m and modulus {L(k*l)} N. The string makes an angle theta with the downward vertical, where $\\cos\\theta={tex(c)}$.',[P('Find the extension.',x,'m','Use $T\\cos\\theta=mg$ then Hooke’s law.',f'$T=mg/\\cos\\theta={tex(T)}$ N; $x=T/k={tex(x)}$ m.'),P('Find the orbit radius.',r,'m','Use the actual length, not the natural length.',f'$r=(l+x)\\sin\\theta={tex(r)}$ m.'),P('Find the angular speed.',w,'rad/s','Apply the inward radial equation.',f'$T\\sin\\theta=mr\\omega^2$; since $r=(l+x)\\sin\\theta$, $\\omega^2=T/[m(l+x)]={tex(w*w)}$.'),P('Find the EPE.',k*x*x/2,'J','Use the extension.',f'$E=kx^2/2={tex(k*x*x/2)}$ J.')],dict(l=l,L=L0,r=r)
model(8,'elastic_conical_pendulum',pend,'pendulum','3.3 (prerequisite)')

def smooth_disc(i):
    m=1+i;l=Q(8+i,10);k=40+10*i;ratio=Q(1,2);w=sqrt(k*ratio/m);r=l/(1-ratio);R=3*l
    return f'A particle of mass {m} kg describes a horizontal circle on a smooth disc of radius {L(R)} m. Its elastic string, fixed at the centre, has natural length {L(l)} m and modulus {L(k*l)} N. The angular speed is {L(w)} rad/s.',[P('Find the radius of the circle.',r,'m','Combine $k(r-l)=mr\\omega^2$.',f'$r=kl/(k-m\\omega^2)={tex(r)}$ m. Since $l<r<R_{{disc}}$, the orbit is feasible.',3),P('Find the EPE in the string.',k*(r-l)**2/2,'J','Compute extension $r-l$.',f'$E=k(r-l)^2/2={tex(k*(r-l)**2/2)}$ J.'),P('Find the greatest angular speed consistent with an orbit on the disc.',sqrt(k*(R-l)/(m*R)),'rad/s','Set $r$ equal to the disc radius.',f'$\\omega_{{max}}^2=k(R-l)/(mR)={tex(k*(R-l)/(m*R))}$. For larger angular speed the required radius exceeds the edge.',3)],dict(l=l,L=r,R=R)
model(8,'inverse_disc_radius',smooth_disc,'disc','3.3 (prerequisite)')

def rough_disc(i):
    m=2+i;l=Q(10+i,10);k=30+10*i;r=l+Q(1,2);T=k*(r-l);mu=Q(1,5);f=mu*m*G;lo=max(S.Integer(0),(T-f)/(m*r));hi=(T+f)/(m*r);w=sqrt(T/(m*r))
    return f'A {m} kg particle co-rotates with a rough horizontal disc at radius {L(r)} m. An elastic string to the centre has natural length {L(l)} m and stiffness {k} N/m. The coefficient of friction is 0.2.',[P('Find the tension.',T,'N','Use $x=r-l$.',f'$T=k(r-l)={tex(T)}$ N.'),part('Find the full range of nonnegative angular speeds for no slipping.',interval(sqrt(lo),sqrt(hi),'rad/s'),'Take signed inward friction and impose $|F|\\leq\\mu mg$.',f'$F=mr\\omega^2-T$; hence ${tex(lo)}\\leq\\omega^2\\leq{tex(hi)}$. Take nonnegative square roots. Both bounds are included.',3),P('Find the angular speed at which friction vanishes.',w,'rad/s','Set $F=0$.',f'$\\omega^2=T/(mr)={tex(w*w)}$.')],dict(l=l,L=r,R=r+1)
model(8,'elastic_rough_disc',rough_disc,'disc','3.3 (prerequisite)')

def ring(i):
    m=2+i;M=2*m;l=Q(18+i,10);lam=60+10*i;T=M*G;x=T*l/lam;L0=l+x;h=L0/3;rot=L0-h;w=sqrt(T/(m*rot));r=rot*sqrt(3)/2
    return f'A light uniform elastic string of total natural length {L(l)} m and modulus {lam} N passes freely through a fixed smooth ring. A {M} kg particle hangs stationary {L(h)} m below the ring. The other end carries a {m} kg particle describing horizontal circles below the ring.',[P('Find the total extension.',x,'m','Tension is common and equals the counterweight.',f'$T={M}g={tex(T)}$ N; $x=Tl/\\lambda={tex(x)}$ m.'),P('Find the orbit radius.',r,'m','Find rotating segment length and angle.',f'$L_{{rot}}=l+x-h={tex(rot)}$ m; $\\cos\\theta=m/M=1/2$, hence $r=L_{{rot}}\\sqrt3/2={tex(r)}$ m.',3),P('Find the angular speed.',w,'rad/s','Combine the radial and geometry equations.',f'$\\omega^2=T/(mL_{{rot}})={tex(w*w)}$.')],dict(l=l,L=rot,r=r,h=h)
model(8,'elastic_smooth_ring',ring,'ring','3.3 (prerequisite)')
# 9 exam modelling

def pulley(i):
    m=3+i;M=2+i;k=40+10*i;l=Q(20+i,10);h=Q(1,2);horiz=l-h;mu=Q(1,3);x=mu*m*G/k;drop=h+x;v2=2*(M*G*drop-k*x*x/2)/M
    return f'A {m} kg particle P rests on a rough horizontal table and is connected by an elastic string of natural length {L(l)} m and stiffness {k} N/m to a {M} kg particle Q over a smooth pulley. Initially P is {L(horiz)} m from the pulley, Q is held at pulley level, and the string is slack. The coefficient of friction at P is $1/3$. Q is released. Assume unobstructed motion.',[P('Find how far Q falls before the string first becomes taut.',h,'m','P remains at rest during the slack stage.',f'$l-AP_{{horizontal}}={tex(h)}$ m.'),P('Find the extension when P is about to move.',x,'m','Set tension equal to the limiting static friction on P.',f'$kx=\\mu mg$; $x={tex(x)}$ m.'),P('Find the speed of Q at this instant.',sqrt(v2),'m/s','Until P moves, Q alone gains KE and gravity supplies energy.',f'Q descends $h+x={tex(drop)}$ m. $Mv^2/2=Mg(h+x)-kx^2/2={tex(M*v2/2)}$ J, so $v={tex(sqrt(v2))}$. Since $kx< Mg$ at the boundary, Q reaches it.',3)],dict(l=l,L=l+x,h=horiz)
model(9,'pulley_motion_onset',pulley,'pulley')

def impact(i):
    m=1+i;M=2+i;u=6+i;k=100+20*i;V=Q(m*u,m+M);c=sqrt((m+M)*V*V/k)
    return f'A particle of mass {m} kg travelling at {u} m/s collides with a stationary particle of mass {M} kg on a smooth horizontal line. They stick together. The combined body subsequently meets a fixed, initially uncompressed spring of stiffness {k} N/m.',[P('Find their speed immediately after the collision.',V,'m/s','Conserve momentum across the impact.',f'$mu=(m+M)V$; $V={tex(V)}$ m/s.'),P('Find the maximum compression.',c,'m','Conserve mechanical energy only after the collision.',f'$(m+M)V^2/2=kc^2/2$, so $c={tex(c)}$ m.',3),P('Find the magnitude of their acceleration just before the first reversal.',k*c/(m+M),'m/s^2','Use the maximum thrust and combined mass.',f'$a=kc/(m+M)={tex(k*c/(m+M))}$ away from the spring.')],dict(l=1,L=1-c)
model(9,'impact_then_compression',impact,'impact','3.6 (extension)')

def symbolic_drop(i):
    a,m,g,x=S.symbols('a m g x', positive=True);l=(2+i)*a;ratio=2+i;lam=ratio*m*g;keq=l/ratio;vm=sqrt(g*l/ratio);xm=2*l/ratio
    return f'A particle of mass $m$ is attached to a light elastic string of natural length ${tex(l)}$ and modulus ${tex(lam)}$. It is released from rest at the lower end with the string at natural length. Use symbolic $g$.',[proof(f'Show that $v^2=2gx-{tex(ratio*g/l)}x^2$ when the extension is $x$ on the first descent.','Apply energy from zero extension and zero speed.',f'$mgx=mv^2/2+\\lambda x^2/(2l)$. Rearrangement yields $v^2=2gx-(\\lambda/(ml))x^2=2gx-{tex(ratio*g/l)}x^2$.'),part('Find the maximum extension.',sym(xm,['a'],'m'),'Put $v^2=0$ and discard the initial root.',f'$x(2g-({tex(ratio*g/l)})x)=0$; the nonzero root is {L(xm)}.'),part('Find the maximum speed.',sym(vm,['a','g'],'m/s'),'Use the vertex of the concave quadratic or zero acceleration.',f'$x=mg l/\\lambda={tex(keq)}$ is inside the physical interval. Substituting gives $v={tex(vm)}$ m/s.',3)],dict(l=2,L=3)
model(9,'symbolic_speed_proof',symbolic_drop,'vertical')

def midpoint_inverse(i):
    # release from M on a prestretched string; prescribed turning point 3-4-5 geometry
    m=1+i;b=Q(3+i,1);y=Q(4,3)*b;L0=Q(5,3)*b;l=b/2;lam=m*G*y*l/((L0-l)**2-(b-l)**2);k=lam/l;Y=y/2;Lmid=sqrt(b*b+Y*Y);v2=2*(m*G*Y+k*((b-l)**2-(Lmid-l)**2))/m
    assert n(v2)>0
    return f'A uniform elastic string of total natural length {L(2*l)} m is fixed at two points A,B at the same level, {L(2*b)} m apart. A mass {m} kg is attached at its midpoint and released from rest at the midpoint of AB. The first turning depth is {L(y)} m.',[P('Find the modulus of the string.',lam,'N','Use the geometry and energy at the first turning point.',f'Each half has initial extension {L(b-l)} m and final extension {L(L0-l)} m. $mgy=(\\lambda/l)[(L_f-l)^2-(b-l)^2]$; $\\lambda={tex(lam)}$ N. The upward resultant increases with depth, so the nonzero turning root is the first.',3),P(f'Find the speed at depth {L(Y)} m.',sqrt(v2),'m/s','Use the actual diagonal length at this depth.',f'$L={tex(Lmid)}$ m. $v^2=2gy+2(\\lambda/l)[(b-l)^2-(L-l)^2]/m$ at the requested depth gives $v={tex(sqrt(v2))}$ m/s.',3),P('Find the magnitude of the upward acceleration at the turning point.',(2*k*(L0-l)*y/L0-m*G)/m,'m/s^2','Resolve the two elastic tensions vertically.',f'$a_{{up}}=[2k(L_f-l)y/L_f-mg]/m={tex((2*k*(L0-l)*y/L0-m*G)/m)}$ m/s².')],dict(b=b,y=y,l=l)
model(9,'midpoint_inverse_turning',midpoint_inverse,'midpoint')

# Generate 44 multipart written items, 96 short items, and 72 MC items.
# Variants use disjoint data across modes; parameterized items are not claimed as 212 unique models.
questions=[]
modecounts=collections.Counter()
def add(mode,lesson,skill,base,part0=None,parts=None,opts=None,cross=None,diagram=None,params=None,concept=None):
    modecounts[mode]+=1;id=f'hl9231-{mode.lower()}-{modecounts[mode]:03d}'
    q=dict(id=id,topic_id=f'hl9231-{lesson:02d}-{SLUGS[lesson-1]}',lesson=lesson,mode=mode,skill=skill,difficulty='exam' if mode=='WRITTEN' else 'core',source='Original Maths4U practice; not an official Cambridge question.',syllabus='9231 §3.4',cross_topic=cross,g_m_s2=10,prompt_md=base)
    if mode=='WRITTEN':q.update(parts=parts,marks=sum(p['marks'] for p in parts),diagram=f'assets/questions/{id}.svg',diagram_model=diagram,diagram_params={k:float(n(v)) for k,v in params.items()})
    elif mode=='SHORT':q.update(prompt_md=base+' '+part0['prompt_md'],answer=part0['answer'],hint_md=part0['hint_md'],solution_md=part0['solution_md'])
    else:
        if concept:
            choices,answer,explain=concept; right=choices[answer]; shuffled=choices[:];rng.shuffle(shuffled);q.update(options_md=shuffled,correct_index=shuffled.index(right),answer={'type':'choice','display':right},hint_md='Identify the active elastic state, geometry or governing equation.',solution_md=explain)
        else:
            a=part0['answer'];v=a['numeric_value'];unit=a['unit'];values=[v,v*2 if v else 1,v/2 if v else -1,v*1.5 if v else 2];labels=[rounded(S.Rational(str(z)),a['rounding']['kind']=='decimal_places') for z in values]
            # Ensure meaningful, distinct numeric options; each incorrect one reflects a possible scale/sign error.
            if len(set(labels))<4:labels=[f'{v:.6g}',f'{v+1:.6g}',f'{v+2:.6g}',f'{v+3:.6g}']
            options=[z+(' '+unit if unit else '') for z in labels];right=options[0];rng.shuffle(options);q.update(prompt_md=base+' '+part0['prompt_md']+' Choose the best rounded value.',options_md=options,correct_index=options.index(right),answer={'type':'choice','display':right,'underlying_answer':a},hint_md=part0['hint_md'],solution_md=part0['solution_md'])
    questions.append(q)
# Ensure every family has written practice. Extra variants target conceptual priorities.
priority={'midpoint_geometry_energy','free_fall_speed_expression','rough_incline_two_phases','friction_threshold_no_slack','pass_anchor_then_retaut','elastic_conical_pendulum','elastic_rough_disc','midpoint_inverse_turning'}
for lesson,skill,fn,diagram,cross in models:
    base,parts,params=fn(0);add('WRITTEN',lesson,skill,base,parts=parts,cross=cross,diagram=diagram,params=params)
    if skill in priority:
        base,parts,params=fn(1);add('WRITTEN',lesson,skill,base,parts=parts,cross=cross,diagram=diagram,params=params)
# If more or fewer than 44, choose added priority variants deterministically without removing baseline coverage.
if modecounts['WRITTEN']>44:
    # remove last repeated variants, maintain every family baseline
    seen=set();keep=[];extra=44-len(models)
    for q in questions:
        if q['skill'] in seen:
            if extra<=0:continue
            extra-=1
        else:seen.add(q['skill'])
        keep.append(q)
    questions[:]=keep;modecounts['WRITTEN']=len(keep)
while modecounts['WRITTEN']<44:
    lesson,skill,fn,diagram,cross=models[(modecounts['WRITTEN']-len(models))%len(models)];base,parts,params=fn(2);add('WRITTEN',lesson,skill,base,parts=parts,cross=cross,diagram=diagram,params=params)
# Add conceptually distinct symbolic reasoning to a selection of written problems.
extra_proofs={
 'inverse_natural_length': proof('Explain why the stiffness is the gradient of a tension–length graph.','Use $T=k(L-l)$ in the stretched region.','Rearrange to $T=kL-kl$. The gradient of the straight-line portion is $k$; the intercept with the length axis is $l$. This argument applies only for the stretched portion.',2),
 'rough_stop_before_slack': proof('Derive an expression for the first nonzero stopping distance in terms of initial extension d, stiffness k and constant friction magnitude F, assuming the particle starts and remains on the taut branch.','Equate lost EPE to work against friction.','With travelled distance $s$, $kd^2/2-k(d-s)^2/2=Fs$. Thus $s(kd-ks/2-F)=0$. For the first nonzero root $s=2(d-F/k)$, subject to $kd>F$ and $0<s\\leq d$.',3),
 'inverse_disc_radius': proof('Explain why no taut steady orbit is possible if $m\\omega^2\\geq k$.','Use the radial equation with positive actual length.','$k(r-l)=mr\\omega^2$ implies $(k-m\\omega^2)r=kl>0$. Since $r>0$, the left coefficient must be positive. The stated inequality makes that impossible.',2),
 'elastic_conical_pendulum': proof('Show that $T=mL\\omega^2$ for a nonzero orbit, where L is the stretched string length.','Resolve towards the centre and express the orbit radius.','The horizontal component is $T\\sin\\theta=mr\\omega^2$. With $r=L\\sin\\theta$ and $\\sin\\theta>0$, cancel to obtain $T=mL\\omega^2$.',2),
 'signed_work_spring': proof('Explain why the spring does not have negative stored energy when compressed.','Use the signed deformation in the EPE formula.','$E=kx^2/2$ for either deformation. Since $k>0$ and $x^2\\geq0$, EPE is nonnegative, even for $x<0$. A negative change in energy is not negative stored energy.',2),
}
for skill,p in extra_proofs.items():
    q=next(q for q in questions if q['skill']==skill)
    q['parts'].append(p);q['marks']+=p['marks']
# Reindex written IDs and paths after selecting repeats.
for j,q in enumerate(questions,1):q['id']=f'hl9231-written-{j:03d}';q['diagram']=f"assets/questions/{q['id']}.svg"
# Short answers use independent variant data, with a single self-contained part. A subpart can rely on earlier computed values in its solution,
# but never on absent information in the prompt: the full shared stem contains all data.
for round_no in range(5):
    for j,(lesson,skill,fn,diagram,cross) in enumerate(models):
        if modecounts['SHORT']>=96:break
        base,parts,params=fn(3+round_no);eligible=[p for p in parts if p['answer']['type'] not in ('explanation',) and not p['prompt_md'].startswith('For half')]
        # Exclude prompts referring to a prior answer, unless made self-contained below.
        eligible=[p for p in eligible if not any(z in p['prompt_md'] for z in ['first coefficient found','at this instant','at that instant','at that point','at the original equilibrium depth','their speed immediately','their acceleration just','second coefficient'])]
        if not eligible:continue
        p=eligible[(j+round_no)%len(eligible)]
        add('SHORT',lesson,skill,base,part0=p,cross=cross)
    if modecounts['SHORT']>=96:break
# Curated conceptual MCQs, each with a separate misconception.
C=[
(1,'force_deformation','What is the unit of the modulus of elasticity in MF19?',['N','N/m','J','Pa'],0,'In $T=\\lambda x/l$, the length ratio is dimensionless, so modulus has units of force.'),
(1,'stiffness','A uniform string of natural length l is cut into three equal pieces. What is the stiffness of each piece?',['Three times the original','One third of the original','Unchanged','Nine times the original'],0,'The modulus is unchanged; stiffness $\\lambda/(l/3)$ triples.'),
(1,'slack','An elastic string of natural length 2 m has its endpoints 1.6 m apart. What is its tension?',['Zero','Negative','Equal to its modulus','Equal to 0.4 times its stiffness'],0,'An elastic string cannot push.'),
(1,'compression','A spring is compressed by 0.3 m. What is the sign of its stored elastic energy?',['Positive','Negative','Zero','Depends on the sign of acceleration'],0,'A compressed spring has $E=kc^2/2>0$.'),
(1,'model_limits','What assumption permits use of a constant stiffness?',['The deformation remains within the linear elastic regime','The particle moves at constant speed','The acceleration is zero','The modulus equals the stiffness numerically'],0,'The ideal Hooke model assumes force proportional to deformation.'),
(2,'equilibrium','For a mass hanging in equilibrium from one vertical string, what determines tension?',['The weight of the mass','Its acceleration divided by stiffness','Its natural length only','The stored energy'],0,'The upward tension balances the downward weight.'),
(2,'sudden_loading','After a supporting load is removed without impulse, which quantity is unchanged immediately?',['The extension','The equilibrium extension','The acceleration','The resultant force'],0,'The particle position is continuous; the net force changes.'),
(2,'inclined_force','A mass is held by a sloping string and a horizontal applied force. Which equation is valid?',['The vertical component of tension balances weight','The whole tension equals weight','The horizontal component equals weight','The tension is zero'],0,'Vertical equilibrium requires the vertical component to balance $mg$.'),
(2,'static_friction','At rest on a rough plane, the friction magnitude is always equal to which quantity?',['The force required for equilibrium, if within the limit','$\\mu R$','$mg$','Zero'],0,'Static friction adjusts up to $\\mu R$.'),
(3,'half_natural_length','A particle is tied to the midpoint of a uniform string of natural length 4a. What natural length is used for one half?',['2a','4a','a','8a'],0,'A material midpoint divides natural length in half.'),
(3,'midpoint_geometry','Two supports are separated by 2b. A particle is y below their midpoint. What is the actual length of one straight segment?',['$\\sqrt{b^2+y^2}$','$b+y$','$\\sqrt{4b^2+y^2}$','$2b-y$'],0,'Use Pythagoras for one half of the configuration.'),
(3,'opposed_forces','A mass between two vertical fixed points has both strings taut. Which force balance holds?',['Upper tension = weight + lower tension','Upper tension + lower tension = weight','Both tensions must be equal','Lower tension = upper tension + weight'],0,'The lower string pulls downwards.'),
(3,'series','Two springs in series have stiffnesses k and k. What is their effective stiffness with a light connector?',['$k/2$','$2k$','$k$','$k^2$'],0,'Their extensions add at the common force.'),
(3,'parallel','Two taut parallel elastic elements share the same extension. What is the effective stiffness?',['$k_1+k_2$','$1/(k_1+k_2)$','$k_1k_2$','$k_1-k_2$'],0,'The two restoring forces add.'),
(3,'tension_equality','When is equal tension on two sides of a guide justified?',['One light string passing freely through a smooth guide','Any two strings attached to the same mass','Whenever the moduli match','Whenever the natural lengths match'],0,'A smooth guide does not create a tangential tension difference; separate strings can have different tensions.'),
(4,'energy_scale','If the extension of one taut string triples, its EPE becomes what multiple of its original value?',['9','3','6','27'],0,'Energy is proportional to the square of extension.'),
(4,'work_difference','For stiffness k, which expression gives the work against the elastic force from extension p to extension q, where q>p>0?',['$k(q^2-p^2)/2$','$k(q-p)^2/2$','$k(q-p)$','$k(p+q)^2/2$'],0,'Use the difference of the two stored energies.'),
(4,'elastic_work','A spring moves slowly from compression 0.4 m to natural length. What is the sign of work done by the spring?',['Positive','Negative','Zero','Undefined'],0,'The stored EPE decreases; the spring does positive work.'),
(4,'energy_accounting','Which energy balance avoids double counting gravity?',['Include GPE changes and do not add gravitational work separately','Include both GPE and all gravitational work','Ignore gravity if the spring is taut','Use only the final EPE'],0,'Gravity is already represented by gravitational potential energy.'),
(5,'maximum_speed','At a differentiable internal maximum of speed in nonzero one-dimensional motion, what is zero?',['Acceleration','Extension','Tension','Kinetic energy'],0,'A stationary value of speed requires zero tangential acceleration, but the converse needs checking.'),
(5,'turning','At a first turning point of a mass on a vertical elastic string, which condition is necessary?',['Speed is zero','Tension is zero','Acceleration is zero','The string is slack'],0,'A turning point has zero velocity; the force need not vanish.'),
(5,'variable_force','Why cannot constant-acceleration SUVAT be used throughout a taut elastic phase?',['Tension varies with position','Mass changes with extension','Gravity changes with time','Energy is not defined'],0,'The restoring force is position dependent.'),
(5,'negative_v2','A calculated squared speed at a target position is negative. What should be concluded?',['The assumed motion cannot reach that target','The particle has negative speed','Take the absolute value','The particle is at equilibrium'],0,'Kinetic energy cannot be negative.'),
(6,'friction_direction','A particle on an incline changes from sliding upwards to sliding downwards. What happens to sliding friction?',['Its direction reverses','Its direction is always downwards','It vanishes permanently','Its magnitude doubles automatically'],0,'Sliding friction opposes the current relative motion.'),
(6,'friction_path','When normal reaction is constant, which distance is used in work against friction?',['Total path length','Signed displacement','Vertical height only','Natural length of string'],0,'Dissipation is force magnitude multiplied by path length.'),
(6,'static_at_stop','A particle stops on a rough plane. What must be checked before predicting its next motion?',['Whether static friction can balance the other forces','Whether EPE is zero','Whether it has reached the anchor','Whether its initial speed was positive'],0,'A turning or stopping event may instead lead to static equilibrium.'),
(6,'no_slack_boundary','A released particle reaches natural length with zero speed on a rough horizontal surface. Has it necessarily entered a slack region?',['No','Yes, immediately','Yes, because EPE is negative','Only if tension is positive'],0,'At the boundary the elastic force is zero; it has not necessarily travelled beyond it.'),
(7,'continuity','An ideal elastic string becomes taut while the particle is moving. Which statement is correct?',['Velocity remains continuous at the natural length','Speed immediately becomes zero','Tension jumps to infinity','The particle always reverses'],0,'The Hooke force starts at zero; no impulsive event is specified.'),
(7,'signed_length','A particle is at signed coordinate y from a fixed anchor on an unobstructed line. What is the actual direct length of the string?',['$|y|$','$y$','$-y$','$y^2$'],0,'Length is a nonnegative distance.'),
(7,'slack_energy','A string is slack. Which energy is certainly zero for that string?',['Elastic potential energy','Kinetic energy of its particle','Gravitational potential energy','Total mechanical energy'],0,'There is no stored EPE in the ideal slack string.'),
(8,'conical_radius','The actual length of a conical pendulum string is L and the angle to downward vertical is theta. What is the orbit radius?',['$L\\sin\\theta$','$L\\cos\\theta$','$L$','$l\\sin\\theta$'],0,'Use the horizontal projection of the actual stretched length.'),
(8,'conical_forces','Which equation is valid for the vertical component in a steady conical pendulum?',['$T\\cos\\theta=mg$','$T\\sin\\theta=mg$','$T=mg$','$T\\cos\\theta=mr\\omega^2$'],0,'There is no vertical acceleration.'),
(8,'rough_disc_direction','Tension exceeds the inward resultant required for steady rotation. Which direction must friction have?',['Radially outwards','Radially inwards','Tangentially forwards','Vertically upwards'],0,'Outward friction reduces the net inward force.'),
(8,'orbit_feasibility','A smooth disc calculation gives an orbit radius beyond the edge. What is the correct interpretation?',['That assumed on-disc orbit is impossible','Extend the disc mathematically and accept the orbit','Set the extension negative','Replace the radius by natural length'],0,'Check the geometric domain of the physical model.'),
(9,'impact','Which principle applies during a perfectly inelastic collision with negligible external impulse?',['Conservation of momentum','Conservation of kinetic energy','Conservation of each particle speed','Conservation of spring extension as momentum'],0,'Momentum is conserved; kinetic energy is generally lost.'),
(9,'strategy','For a Show that speed expression in an elastic system, what is the best first step after identifying geometry?',['Write the governing energy balance with correct endpoints','Substitute the expression to be proved as an assumption','Use constant acceleration','Ignore the initial EPE'],0,'The equation should follow from the physical model, not from assuming the result.'),
]
for lesson,skill,prompt,options,idx,explain in C:add('MC',lesson,skill,prompt,concept=(options,idx,explain),cross='3.6 (extension)' if skill=='impact' else None)
for round_no in range(4):
    for j,(lesson,skill,fn,diagram,cross) in enumerate(models):
        if modecounts['MC']>=72:break
        base,parts,params=fn(8+round_no);eligible=[p for p in parts if p['answer']['type']=='numeric' and not any(z in p['prompt_md'] for z in ['For half','at this instant','at that instant','at that point'])]
        if not eligible:continue
        if not eligible:continue
        p=eligible[(j+round_no)%len(eligible)];add('MC',lesson,skill,base,part0=p,cross=cross)
    if modecounts['MC']>=72:break
assert modecounts=={'WRITTEN':44,'SHORT':96,'MC':72},modecounts
# Include the full bank, no live native ID assumptions.
package=dict(schema_version='arena-content-package-1',course_id='maths4u-9231-mechanics',chapter_name='Hooke’s law',syllabus='9231 §3.4',g_m_s2=10,questions=questions)
(D/'questions.json').write_text(json.dumps(package,indent=2,ensure_ascii=False),encoding='utf-8')
manifest=dict(total=len(questions),counts=dict(modecounts),model_families=len(models),conceptual_mc=len(C),per_lesson={str(i):dict(collections.Counter(q['mode'] for q in questions if q['lesson']==i)) for i in range(1,10)},written_proof_parts=sum(p['answer']['type']=='explanation' for q in questions if q['mode']=='WRITTEN' for p in q['parts']))
(D/'manifest.json').write_text(json.dumps(manifest,indent=2),encoding='utf-8')
review=['# Hooke’s Law — original question bank','For all questions use $g=10$ m/s² unless otherwise indicated. Exact or appropriately rounded answers accepted. Written rubrics are author-created, not official Cambridge mark schemes.']
for lesson in range(1,10):
    review.append(f'\n# Lesson {lesson} — {SLUGS[lesson-1]}')
    for q in [q for q in questions if q['lesson']==lesson]:
        review.append(f"\n## {q['id']} | {q['skill']}" + (f" | {q['marks']} marks" if q['mode']=='WRITTEN' else ''))
        review.append(q['prompt_md'])
        if q['mode']=='WRITTEN':
            for j,p in enumerate(q['parts']):review.append(f"**({chr(97+j)}) [{p['marks']}]** {p['prompt_md']}\n\nSolution: {p['solution_md']}\n\nAnswer: {p['answer']['display']}")
        else:
            if q['mode']=='MC': review.append('\n'.join(f'{chr(65+j)}. {x}' for j,x in enumerate(q['options_md'])))
            review.append('Solution: '+q['solution_md']+'\n\nAnswer: '+q['answer']['display'])
(D/'bank_review.md').write_text('\n\n'.join(review),encoding='utf-8')
print(json.dumps(manifest,indent=2))
