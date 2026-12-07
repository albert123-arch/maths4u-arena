"""Build original 9231 §3.2 questions. Seeded variants, exact SymPy arithmetic.
Run: python practice/build_bank.py.  No network or production database required.
"""
from pathlib import Path
import math, json, random, collections, re, inspect
import sympy as S
ROOT=Path(__file__).parent
q=S.Rational; pi=S.pi; a=S.Symbol('a',positive=True); r=S.Symbol('r',positive=True); W=S.Symbol('W',positive=True)
RNG=random.Random(923132); FAMILIES={i:[] for i in range(1,10)}; CHECKS=0
SLUGS=['moments','beams','wires','laminas','solids','suspension','friction','toppling','exam-modelling']
def e(v):return S.simplify(S.sympify(v))
def tex(v):return '$'+S.latex(e(v))+'$'
def signed(v):return tex(v)
def pair(x,y):return '$'+S.latex(S.Tuple(e(x),e(y)))+'$'
def angle(v):return e(S.atan(v)*180/pi)
def check(condition,msg='model invariant'):
    global CHECKS
    if not condition:raise AssertionError(msg)
    CHECKS+=1

def equal(u,v):return e(u-v)==0

def ans(v,unit='',exact=False,degree=False):
    v=e(v); symbolic=bool(v.free_symbols) or exact
    result={'type':'symbolic' if symbolic else 'numeric','display':tex(v)+((' '+unit) if unit else ''),'expression':S.sstr(v),'unit':unit,'exact_required':bool(exact),'rounding':{'kind':'decimal_places','digits':1} if degree else {'kind':'significant_figures','digits':3}}
    if not v.free_symbols:
        result['numeric_value']=float(v)
        if degree:
            result['approx_display']=f'{float(v):.1f}°'
            result['display']=result['approx_display']
        elif not exact:result['approx_display']=f'{float(v):.3g}'+((' '+unit) if unit else '')
    return result

def coord(x,y,unit='',exact=False):
    x,y=e(x),e(y)
    return {'type':'coordinate_pair','display':pair(x,y)+((' '+unit) if unit else ''),'expressions':[S.sstr(x),S.sstr(y)],'unit':unit,'exact_required':exact,'rounding':{'kind':'significant_figures','digits':3}}

def interval(lo,hi,unit=''):
    lo,hi=e(lo),e(hi);check(bool(lo<=hi),'interval')
    return {'type':'interval','display':f'${S.latex(lo)}\\leq x\\leq {S.latex(hi)}$'+((' '+unit) if unit else ''),'variable':'x','lower':S.sstr(lo),'upper':S.sstr(hi),'lower_inclusive':True,'upper_inclusive':True,'unit':unit}

def label(v,kind='classification'):
    return {'type':kind,'display':v,'accepted':[v]}

def p(prompt,answer,method,mark_method=None,extra=None,wrong=None,hint=None):
    # Every authored mark refers to a visible mathematical step. Marks, not automatic method scoring.
    marking=[]
    if extra:marking.extend(extra)
    marking.extend([{'code':'M1','marks':1,'criterion':mark_method or method},{'code':'A1','marks':1,'criterion':'Obtain '+answer['display']+' with the requested sign, units or interpretation.'}])
    return {'prompt_md':prompt,'answer':answer,'hint_md':hint or (mark_method or method).split('. ')[0]+'.','solution_md':method+' Therefore '+answer['display']+'.','marks':sum(z['marks'] for z in marking),'mark_scheme':marking,'wrong':wrong or []}

def b(prompt,answer,reason,wrong=None):
    return {'prompt_md':prompt,'answer':answer,'hint_md':'Check the physical or geometrical condition.','solution_md':reason+' Therefore '+answer['display']+'.','marks':1,'mark_scheme':[{'code':'B1','marks':1,'criterion':reason+' '+answer['display']}],'wrong':wrong or []}

def model(lesson,key):
    def deco(fn):FAMILIES[lesson].append((key,fn));return fn
    return deco

INPUT_KEYS={
'm_resolve':'x y fx fy','m_oblique':'L F theta','m_balance':'L A B','m_couple':'L F D',
'beam_end':'L x A P','beam_hinge':'L A P theta','beam_incline':'x y A','beam_overhang':'L s A P','beam_inset':'L s A P',
'wire_masses':'L M m n','wire_l':'x y k','wire_tri':'u v d','wire_d':'k rad','wire_arc':'deg radius',
'lam_hole':'L H s x y','lam_disk':'R s x y','lam_trap':'L H h','lam_semicircle':'k rad L','lam_sector':'deg radius','lam_density':'L M H',
'solid_join':'k d','solid_frustum':'H h R','solid_cavity':'H R h s','solid_hemi_cavity':'H R s','solid_cone_join':'h k','solid_shell':'rad d','solid_pyramid':'h s',
'susp_rect':'L H','susp_l':'L H b','susp_d':'k rad','susp_cone':'h rad','susp_solid':'h d',
'ladder_load':'L A P s','ladder_pos':'L A P mu','fr_rev':'A mu C','fr_two':'Wn mu','fr_rod':'Wn x y',
 'top_block':'b0 H mu','top_push':'Wn b0 h mu P','top_oblique':'Wn b0 h mu theta','top_cone':'h mu','top_design':'Wn b0 mu','top_uphill':'Wn b0 H',
'exam_cyl_hemi':'h d mu','exam_density':'h','exam_lam_suspend':'L H s','exam_frust':'H h R mu','exam_range':'L s A P','exam_height':'density'}
def ret(context,*parts,diagram=None):
    frame=inspect.currentframe().f_back
    try:
        model=frame.f_code.co_name
        inputs={k:S.sstr(e(frame.f_locals[k])) for k in INPUT_KEYS[model].split()}
    finally:del frame
    return {'context':context,'parts':list(parts),'diagram':diagram,'model':model,'inputs':inputs}
def pick(*values):return RNG.choice(values)
def fmt(v):return S.sstr(e(v))
def moment_checks(x,y,fx,fy,M):check(equal(M,x*fy-y*fx),'moment')
def centroid(m,c):
    total=e(sum(m));check(total!=0,'nonzero total mass');z=e(sum(e(mi)*e(ci) for mi,ci in zip(m,c))/total);check(equal(sum(e(mi)*(e(ci)-z) for mi,ci in zip(m,c)),0),'first moments');return z

def mdval(v):return tex(v)

@model(1,'resolved_moment')
def m_resolve():
    x=pick(2,3,4,5,6);y=pick(1,2,3,4);fx=pick(-9,-6,4,7,11);fy=pick(-8,-5,6,10,13);M=x*fy-y*fx;moment_checks(x,y,fx,fy,M)
    context=f'A force with components {pair(fx,fy)} N acts at {pair(x,y)} m relative to O. Take rightwards and upwards as positive and anticlockwise moments as positive.'
    return ret(context,p('Find the signed moment about O.',ans(M,'N m'),f'$M_O={x}({fy})-{y}({fx})={M}$.','Use $xF_y-yF_x$.',wrong=[ans(x*fy+y*fx,'N m'),ans(-M,'N m')]),p('Find the magnitude of the force.',ans(S.sqrt(fx**2+fy**2),'N'),f'Use $F^2=({fx})^2+({fy})^2$.','Apply Pythagoras.'),p('Find the perpendicular distance from O to its line of action.',ans(abs(M)/S.sqrt(fx**2+fy**2),'m'),f'$d=|M_O|/F={abs(M)}/\\sqrt{{{fx**2+fy**2}}}$.','Use $d=|M|/F$.'))
@model(1,'oblique_lever')
def m_oblique():
    L=pick(2,3,4,5,6,8);F=pick(12,18,24,30,42);theta=pick(30,45,60);s=S.sin(theta*pi/180);c=S.cos(theta*pi/180);M=e(L*F*s)
    return ret(f'A light horizontal rod extends {L} m to the right of pivot O. At its right end a force of {F} N is applied at ${theta}^\\circ$ above the rightward horizontal. A vertical downwards force P is applied halfway along the rod.',p('Find the moment of the oblique force about O (anticlockwise positive).',ans(M,'N m'),f'$M={L}\\times {F}\\sin {theta}^\\circ$.','Resolve the force perpendicular to the rod.',wrong=[ans(L*F*c,'N m'),ans(L*F,'N m')]),p('Find P for zero total moment about O.',ans(2*F*s,'N'),f'$P({tex(q(L,2))[1:-1]})={tex(M)[1:-1]}$.','Balance clockwise and anticlockwise moments.'),p('Find the horizontal component of the pivot reaction for equilibrium, taking right as positive.',ans(-F*c,'N'),f'$H_x+{F}\\cos{theta}^\\circ=0$.','Resolve horizontally.'))
@model(1,'balanced_forces')
def m_balance():
    L=pick(4,5,6,7,8,9);A=pick(12,15,20,24,30);B=pick(18,21,27,35,40);P=A+B;loc=q(B*L,P);check(equal(P*loc,B*L))
    return ret(f'Two upward vertical forces of {A} N and {B} N act at the left and right ends of a light horizontal rod of length {L} m. A downward vertical force P at distance x from the left end keeps the rod in equilibrium.',p('Find P.',ans(P,'N'),f'$P={A}+{B}$.','Resolve vertically.'),p('Find x.',ans(loc,'m'),f'$({P})x={B}({L})$ by taking moments about the left end.','Balance moments about the left end.',wrong=[ans(q(A*L,P),'m'),ans(q(L,2),'m')]),b('If the downward force is moved to the left end without changing its magnitude, is the rod still in equilibrium?',label('No'),f'The resultant force remains zero, but the moment about the left end becomes {B*L} N m anticlockwise.',[label('Yes')]))
@model(1,'opposite_parallel_forces')
def m_couple():
    L=pick(2,3,5,7);F=pick(8,12,16,22);D=pick(1,2,4);M=-F*L
    return ret(f'On a horizontal rigid body a force of {F} N acts vertically upwards at x=0 and an equal force acts downwards at x={L} m. Moments anticlockwise are positive.',b('Find the resultant vertical force.',ans(0,'N'),'The two equal forces have opposite signs.'),p('Find the signed total moment about x=0.',ans(M,'N m'),f'$M=-{F}({L})$.','Take moments of both forces.'),p(f'Find the signed total moment about x={D+L} m.',ans(M,'N m'),f'$M=-{F}({D+L})+{F}({D})$.','Use signed moment arms; the total is independent of reference because net force is zero.'),b('Is the body in equilibrium under these two forces?',label('No'),'A nonzero total moment remains.',[label('Yes')]))

@model(2,'end_supported_beam')
def beam_end():
    L=pick(5,6,7,8,9,10);x=RNG.randint(1,L-1);A=pick(60,80,100,120,140);P=pick(20,30,50,70,90);B=e((A*q(L,2)+P*x)/L);left=e(A+P-B);check(equal(left+B,A+P));check(left>0 and B>0)
    return ret(f'A uniform horizontal beam of length {L} m and weight {A} N has simple supports at both ends. A {P} N load is at distance {x} m from the left end.',p('Find the right-hand reaction.',ans(B,'N'),f'$R_B({L})={A}({tex(q(L,2))[1:-1]})+{P}({x})$.','Take moments about the left support.'),p('Find the left-hand reaction.',ans(left,'N'),f'$R_A+R_B={A+P}$.','Resolve vertically.'),p('Find the distance of the combined centre of mass from the left end.',ans(centroid([A,P],[q(L,2),x]),'m'),f'$\\bar x=({A}({tex(q(L,2))[1:-1]})+{P}({x}))/({A+P})$.','Use weight-proportional masses and weighted mean.'))
@model(2,'horizontal_hinge_string')
def beam_hinge():
    L=pick(3,4,5,6,8);A=pick(40,60,80,100,120);P=pick(20,35,50,70);theta=pick(30,45,60);s=S.sin(theta*pi/180);c=S.cos(theta*pi/180);T=e((q(A,2)+P)/s);hx=e(T*c);hy=q(A,2);H=e(S.sqrt(hx**2+hy**2));check(equal(T*s+hy,A+P));check(equal(T*s*L,A*q(L,2)+P*L));
    return ret(f'A horizontal uniform rod AB of length {L} m and weight {A} N is hinged at A on a vertical wall. A load of {P} N is at B. A string pulls B up and towards the wall, making ${theta}^\\circ$ with the horizontal. A is left of B.',p('Find the string tension T.',ans(T,'N'),f'$T({L})\\sin{theta}^\\circ={A}({tex(q(L,2))[1:-1]})+{P}({L})$.','Take moments about A.'),p('Find the horizontal and vertical components of the hinge reaction, taking rightwards and upwards as positive.',coord(hx,hy,'N'),f'$H_x=T\\cos{theta}^\\circ$; $H_y={A+P}-T\\sin{theta}^\\circ$.','Resolve in two directions.'),p('Find the magnitude of the hinge reaction.',ans(H,'N'),f'$H=\\sqrt{{H_x^2+H_y^2}}$.','Combine the reaction components.'),p('Find its angle above the rightward horizontal, in degrees.',ans(angle(hy/hx),'°',degree=True),f'$\\tan\\beta=H_y/H_x={tex(hy/hx)[1:-1]}$.','Use the direction of the two positive components.'))
@model(2,'inclined_hinge_horizontal_string')
def beam_incline():
    k=pick(1,2,3,4);x,y=pick((3,4),(4,3),(5,12),(12,5));x*=k;y*=k;A=pick(48,60,72,84,100);T=q(A*x,2*y);check(equal(T*y,A*q(x,2)))
    return ret(f'A uniform rod of weight {A} N is smoothly hinged at A=(0,0). Its end B is at {pair(x,y)} m, above and to the right of A. A horizontal string pulls B directly to the left.',p('Find the tension in the string.',ans(T,'N'),f'$T({y})={A}({tex(q(x,2))[1:-1]})$.','Use the vertical moment arm of the horizontal tension.'),p('Find the magnitude of the hinge reaction.',ans(S.sqrt(T**2+A**2),'N'),f'$H_x=T$ and $H_y={A}$; hence $H^2=T^2+{A}^2$.','Resolve and combine.'),p('Find the acute angle the hinge reaction makes with the upward vertical.',ans(angle(T/A),'°',degree=True),f'$\\tan\\beta=T/{A}$.','Use horizontal component divided by vertical for angle to vertical.'))
@model(2,'overhang_load_limit')
def beam_overhang():
    L=pick(6,8,10,12);s=q(3*L,4);A=pick(60,80,100,120);P=2*A;maxx=e((A+P)*s/P-A*q(L,2)/P);check(0<maxx<L)
    return ret(f'A uniform beam of length {L} m and weight {A} N has unilateral supports at its left end and at x={tex(s)[1:-1]} m from the left end. A load of {P} N is movable to position x along the beam.',p('Find the right reaction when the load is at the right-hand end (algebraic value).',ans((A*q(L,2)+P*L)/s,'N'),f'$R_B({tex(s)[1:-1]})={A}({tex(q(L,2))[1:-1]})+{P}({L})$.','Take moments about the left support.'),p('Find the greatest position x for which equilibrium is possible.',ans(maxx,'m'),f'Use $R_A={A+P}-R_B\\geq0$. Thus ${A}({tex(q(L,2))[1:-1]})+{P}x\\leq{tex((A+P)*s)[1:-1]}$, with $0\\leq x\\leq{L}$.','Require the left normal reaction to be nonnegative.'),b('At this greatest position, which support has zero reaction?',label('Left support'),'The load tends to rotate the beam about the right support.',[label('Right support'),label('Both supports'),label('Neither support')]))
@model(2,'two_inset_supports')
def beam_inset():
    L=pick(8,12,16,20);s=q(L,4);A=pick(60,80,100,120);P=pick(2,3,4)*A;lo=e(s-A*q(L,4)/P);hi=e(L-lo);check(0<lo<hi<L)
    return ret(f'A uniform beam of length {L} m and weight {A} N has unilateral supports at x={tex(s)[1:-1]} m and x={tex(L-s)[1:-1]} m. A {P} N load is moved along the beam to coordinate x measured from its left end.',p('Find the reaction at the right support when x=0 (algebraic value).',ans((A*(q(L,2)-s)-P*s)/(L-2*s),'N'),f'$R_B({tex(L-2*s)[1:-1]})={A}({tex(q(L,2)-s)[1:-1]})-{P}({tex(s)[1:-1]})$.','Take moments about the left support.'),p('Find the complete range of x for static equilibrium.',interval(lo,hi,'m'),f'$R_B=({A}({tex(q(L,2)-s)[1:-1]})+{P}(x-{tex(s)[1:-1]}))/({tex(L-2*s)[1:-1]})$, $R_A={A+P}-R_B$. Require both to be nonnegative and intersect with $[0,{L}]$.','Impose both reaction inequalities.',extra=[{'code':'M1','marks':1,'criterion':'Obtain both reaction expressions or an equivalent centroid support condition.'}]))

@model(3,'point_masses_on_rod')
def wire_masses():
    L=pick(5,6,7,8,10);M=pick(3,4,5,6);m=pick(2,3,7);n=pick(1,2,4);x=centroid([M,m,n],[q(L,2),0,L]);return ret(f'A uniform rod of length {L} m and mass {M} kg has particles of masses {m} kg and {n} kg attached at its left and right ends respectively.',p('Find the total mass.',ans(M+m+n,'kg'),f'$M_{{total}}={M}+{m}+{n}$.','Include the rod mass.'),p('Find the centre of mass from the left end.',ans(x,'m'),f'$\\bar x=({M}({tex(q(L,2))[1:-1]})+{m}(0)+{n}({L}))/({M+m+n})$.','Use the weighted mean.'),p('Find the distance of the centre of mass from the right end.',ans(L-x,'m'),f'$d={L}-\\bar x$.','Change the reference point.'))
@model(3,'right_angle_wire')
def wire_l():
    x=pick(3,4,5,6,8);y=pick(2,3,5,7);k=pick(1,2,3);mx=x;my=k*y;cx=centroid([mx,my],[q(x,2),x]);cy=centroid([mx,my],[0,q(y,2)]);return ret(f'A thin wire is formed from two straight uniform pieces joining (0,0) to ({x},0) to ({x},{y}) in metres. The vertical piece has {k} times the linear density of the horizontal piece.',p('Find the ratio of the mass of the vertical piece to that of the horizontal piece.',ans(q(my,mx),exact=True),f'Mass equals linear density × length, so the ratio is $({k}\\times{y})/{x}$.','Weight by length and density.'),p('Find the coordinates of its centre of mass.',coord(cx,cy,'m'),f'Relative masses {mx} and {my}; component midpoints {pair(q(x,2),0)} and {pair(x,q(y,2))}. Apply weighted averages to both coordinates.','Use a common origin and both component masses.',extra=[{'code':'B1','marks':1,'criterion':'Correct midpoints of both wire pieces.'}]))
@model(3,'triangular_wire')
def wire_tri():
    u,v,d=pick((3,4,5),(5,12,13),(8,15,17));k=pick(1,2,3);u*=k;v*=k;d*=k;cx=centroid([u,v,d],[q(u,2),u,q(u,2)]);cy=centroid([u,v,d],[0,q(v,2),q(v,2)]);return ret(f'A closed triangular frame of wire of constant linear density has vertices (0,0), ({u},0), ({u},{v}) in centimetres.',p('Find the total length of wire.',ans(u+v+d,'cm'),f'The hypotenuse is $\\sqrt{{{u}^2+{v}^2}}={d}$. Add all three lengths.','Use Pythagoras.'),p('Find the centre of mass of the frame.',coord(cx,cy,'cm'),f'The three masses are proportional to {u}, {v}, {d}. Their midpoints are {pair(q(u,2),0)}, {pair(u,q(v,2))}, {pair(q(u,2),q(v,2))}. Use signed first moments divided by total length.','Treat each side as a separate mass at its midpoint.',extra=[{'code':'B1','marks':1,'criterion':'Correct three midpoints.'}]))
@model(3,'D_arc_wire_density')
def wire_d():
    k=pick(1,2,3,4,5);rad=pick(1,2,3,4,5)*a;z=centroid([2*rad,k*pi*rad],[0,2*rad/pi]);return ret(f'A D-shaped wire consists of a vertical diameter of length {tex(2*rad)} and a right-facing semicircular arc of radius {tex(rad)} centred at the origin. The arc has {k} times the linear density of the straight wire. Assume a>0.',p('Find the x-coordinate of the centre of the arc alone.',ans(2*rad/pi,exact=True),f'MF19: $\\alpha=\\pi/2$ so the arc centroid is $2r/\\pi$, with radius {tex(rad)}.','Use the arc, not sector, result.'),p('Find the x-coordinate of the centre of mass of the complete wire.',ans(z,exact=True),f'Relative masses {tex(2*rad)} and {tex(k*pi*rad)}; $\\bar x=({tex(k*pi*rad)[1:-1]})({tex(2*rad/pi)[1:-1]})/({tex((2+k*pi)*rad)[1:-1]})$.','Weight by linear density and arc/diameter lengths.'),b('Find the y-coordinate of the centre.',ans(0,exact=True),'The wire and each density region are symmetric about the x-axis.'))
@model(3,'arc_bisector')
def wire_arc():
    deg=pick(60,90,120,150,180);radius=pick(2,3,4,5,6,8);alpha=q(deg,360)*pi;L=2*alpha*radius;z=e(radius*S.sin(alpha)/alpha)
    return ret(f'A uniform circular wire arc of radius {radius} cm subtends ${deg}^\\circ$ at its centre O. Its symmetry bisector lies along the positive x-axis.',p('Find the arc length exactly.',ans(L,'cm',True),f'Full central angle in radians is {tex(2*alpha)}, hence $L=r(2\\alpha)$.','Convert the angle to radians.'),p('Find the distance OG exactly.',ans(z,'cm',True),f'Use $OG=r\\sin\\alpha/\\alpha$ with $\\alpha={tex(alpha)[1:-1]}$.','Use the half-angle in radians.',wrong=[ans(q(2,3)*z,'cm',True),ans(z/2,'cm',True)]),b('Find the y-coordinate of G.',ans(0,'cm',True),'Reflection symmetry places G on the x-axis.'))

@model(4,'rectangular_hole')
def lam_hole():
    L=pick(10,12,14,16);H=pick(8,10,12);s=pick(2,4);x=L-s/2-1;y=H-s/2-1;x=q(str(x));y=q(str(y));check(s/2<=x<=L-s/2 and s/2<=y<=H-s/2);M=L*H-s*s;cx=centroid([L*H,-s*s],[q(L,2),x]);cy=centroid([L*H,-s*s],[q(H,2),y]);return ret(f'A uniform rectangular lamina occupies $0\\leq x\\leq {L},0\\leq y\\leq {H}$ (cm). A square of side {s} cm, centred at {pair(x,y)}, with sides parallel to the axes, is removed.',p('Find the remaining area.',ans(M,'cm²'),f'$A={L}({H})-{s}^2$.','Subtract the hole area.'),p('Find the coordinates of the centre of mass.',coord(cx,cy,'cm'),f'The signed areas are {L*H} and {-s*s}; their centres are {pair(q(L,2),q(H,2))} and {pair(x,y)}. Divide the two signed first moments by {M}.','Use negative area for the hole.',extra=[{'code':'B1','marks':1,'criterion':'Correct centres of original and removed laminas.'}]))
@model(4,'disk_offset_hole')
def lam_disk():
    R=pick(5,6,7,8);s=pick(1,2);x=pick(-2,2,3);y=pick(-2,0,1);check(math.hypot(x,y)+s<=R);cx=centroid([R*R,-s*s],[0,x]);cy=centroid([R*R,-s*s],[0,y]);return ret(f'A uniform circular lamina of radius {R} cm has its centre at the origin. A circular hole of radius {s} cm centred at ({x},{y}) cm is removed.',p('Find the area of material remaining exactly.',ans(pi*(R*R-s*s),'cm²',True),f'$A=\\pi({R}^2-{s}^2)$.','Subtract the two disk areas.'),p('Find the coordinates of the centre of mass.',coord(cx,cy,'cm'),f'Cancel common $\\pi\\sigma$. The mass proxies are {R*R} and {-s*s} at (0,0) and ({x},{y}). Thus $\\bar x=-{s*s}({x})/({R*R-s*s})$ and $\\bar y=-{s*s}({y})/({R*R-s*s})$.','Use signed moments of the two disks.',extra=[{'code':'B1','marks':1,'criterion':'Correct signed mass proxies and centre positions.'}]))
@model(4,'trapezium')
def lam_trap():
    L=pick(4,6,8,10);H=pick(4,5,6,7);h=RNG.randint(1,H-1);A=L*h;B=q(L*(H-h),2);cx=centroid([A,B],[q(L,2),q(L,3)]);cy=centroid([A,B],[q(h,2),h+q(H-h,3)]);return ret(f'A uniform trapezium-shaped lamina has vertices (0,0), ({L},0), ({L},{h}), (0,{H}) in centimetres.',p('Find its area.',ans(A+B,'cm²'),f'Split at $y={h}$: rectangle area {A}, triangle area {tex(B)}.','Divide into a rectangle and right triangle.'),p('Find its centre of mass.',coord(cx,cy,'cm'),f'Rectangle centre {pair(q(L,2),q(h,2))}; triangle centre {pair(q(L,3),h+q(H-h,3))}; use areas {A}, {tex(B)} in the weighted means.','Use the triangle vertex mean and common axes.',extra=[{'code':'B1','marks':1,'criterion':'Correct triangle centroid.'}]))
@model(4,'rectangle_semicircle')
def lam_semicircle():
    k=pick(2,3,4,5);rad=pick(1,2,3)*a;L=k*rad;A=2*rad*L;B=pi*rad**2/2;cx=centroid([A,B],[L/2,L+4*rad/(3*pi)]);return ret(f'A uniform rectangle occupies $0\\leq x\\leq {tex(L)[1:-1]},0\\leq y\\leq {tex(2*rad)[1:-1]}$. A semicircular lamina of radius {tex(rad)} is attached to its right edge, bulging to the right. Both have the same area density; a>0.',p('Find the total area in terms of a.',ans(A+B,exact=True),f'Rectangle area {tex(A)}, semicircle area {tex(B)}.','Use the area of a half disk.'),p('Find the x-coordinate of the centre of mass, exactly.',ans(cx,exact=True),f'The two centroid x-coordinates are {tex(L/2)} and {tex(L+4*rad/(3*pi))}. Weight by areas {tex(A)} and {tex(B)}.','Use the semicircular lamina centroid, offset by the rectangle width.'),b('Find the y-coordinate of the centre of mass.',ans(rad,exact=True),'Symmetry about the common horizontal centreline.'))
@model(4,'sector_lamina')
def lam_sector():
    deg=pick(60,90,120,150,180);radius=pick(3,4,5,6,8);alpha=q(deg,360)*pi;A=radius**2*alpha;z=e(2*radius*S.sin(alpha)/(3*alpha));return ret(f'A uniform sector lamina of radius {radius} cm has full central angle ${deg}^\\circ$. Its centre O is the origin and its symmetry bisector is the positive x-axis.',p('Find the area exactly.',ans(A,'cm²',True),f'$A=r^2\\alpha$ where $\\alpha={tex(alpha)[1:-1]}$.','Use half the full central angle in radians.'),p('Find OG exactly.',ans(z,'cm',True),f'$OG=2r\\sin\\alpha/(3\\alpha)$ with $r={radius}$ and $\\alpha={tex(alpha)[1:-1]}$.','Use the sector formula.',wrong=[ans(q(3,2)*z,'cm',True),ans(z/2,'cm',True)]),b('Find the y-coordinate.',ans(0,'cm',True),'Use symmetry.'))
@model(4,'lamina_inverse_density')
def lam_density():
    L=pick(3,4,6,8);M=pick(2,3,4,5);H=pick(2,3,4,5);k=q(L**2,M**2);check(equal(L*H*(L-q(L,2)),k*M*H*q(M,2)));return ret(f'A uniform rectangle of width {L} cm and height {H} cm is joined at its right vertical edge to a rectangle of width {M} cm and the same height. Their densities per unit area are σ and kσ, respectively. The combined centre of mass is on the common edge.',p('Find k exactly.',ans(k,exact=True),f'About the join, left mass proxy {L*H} at distance {tex(q(L,2))}; right proxy ${M*H}k$ at distance {tex(q(M,2))}. Equate the opposite moments.','Balance first moments about the shared edge.',extra=[{'code':'B1','marks':1,'criterion':'Correct component centroid offsets and masses.'}]),p('Find the ratio of the right rectangle mass to the left rectangle mass.',ans(q(M,L)*k,exact=True),f'$m_R/m_L=k({M})/{L}$.','Use density multiplied by area.'))

@model(5,'cylinder_hemisphere_density')
def solid_join():
    k=pick(2,3,4,5,6);d=pick(1,2,3,4);z=centroid([k,q(2*d,3)],[q(k,2),k+q(3,8)])*r;return ret(f'A solid cylinder of radius r and length ${k}r$ is joined coaxially to a solid hemisphere of radius r at one plane face. The hemisphere has {d} times the cylinder density. Measure z from the free cylinder face towards the hemisphere; r>0.',p('Find the mass ratio hemisphere : cylinder, expressed as a single fraction.',ans(q(2*d,3*k),exact=True),f'Volume proxies are {k} and $2/3$; the latter is multiplied by {d}.','Use volume density.'),p('Find the centre of mass measured from the free cylinder face.',ans(z,exact=True),f'Centroid coordinates {tex(q(k,2)*r)} and {tex((k+q(3,8))*r)}. Mass proxies {k} and {tex(q(2*d,3))}. Take their weighted mean.','Use one axial origin and the hemisphere formula.',extra=[{'code':'B1','marks':1,'criterion':'Both centroid coordinates correct.'}]))
@model(5,'cone_frustum')
def solid_frustum():
    H=pick(5,6,7,8,9);h=RNG.randint(1,H-2);R=pick(2,3,4);rr=q(R*h,H);A=q(R*R*H,3);B=e(rr**2*h/3);z=centroid([A,-B],[q(3*H,4),q(3*h,4)]);check(h<z<H)
    return ret(f'A solid uniform cone of height ${H}a$ and base radius ${R}a$ has a similar cone of height ${h}a$ removed at its apex by a plane parallel to the base. The remaining frustum is uniform; a>0.',p('Find the radius of its smaller plane face.',ans(rr*a,exact=True),f'By similarity, $r_s/({R}a)={h}/{H}$.','Use similar triangles.'),p('Find its volume.',ans(pi*(A-B)*a**3,exact=True),f'Full and removed volumes are {tex(pi*A*a**3)} and {tex(pi*B*a**3)}. Subtract.','Apply the cone volume formula twice.'),p('Find the distance of G from its larger plane face.',ans((H-z)*a,exact=True),f'Use the original apex as zero; signed volume proxies {tex(A)} and {tex(-B)} and centroid coordinates {tex(q(3*H,4)*a)}, {tex(q(3*h,4)*a)}. Then subtract the weighted coordinate from ${H}a$.','Use signed moments, then change reference.',extra=[{'code':'B1','marks':1,'criterion':'Correct centroid coordinates relative to a shared origin.'}]))
@model(5,'conical_cavity')
def solid_cavity():
    H=pick(5,6,7,8);R=pick(2,3,4);h=RNG.randint(2,H-1);s=pick(1,2);check(s<=R);A=R*R*H;B=q(s*s*h,3);z=centroid([A,-B],[q(H,2),H-q(h,4)]);check(0<z<H);return ret(f'A uniform solid cylinder of radius ${R}a$ and length ${H}a$ has a coaxial conical cavity of depth ${h}a$ and opening radius ${s}a$ removed from one end. Take positive z from the opposite end towards the cavity opening. a>0.',p('Find the remaining volume.',ans(pi*(A-B)*a**3,exact=True),f'Subtract cone volume {tex(pi*B*a**3)} from cylinder volume {tex(pi*A*a**3)}.','Use signed volumes.'),p('Find G measured from the opposite (unopened) face.',ans(z*a,exact=True),f'Cylinder centre {tex(q(H,2)*a)}; cavity centre {tex((H-q(h,4))*a)} (one-quarter depth from the opening). Signed volume proxies {A}, {tex(-B)}. Take their weighted mean.','Use a negative mass for the cavity.',extra=[{'code':'B1','marks':1,'criterion':'Correct cone centroid from the opening.'}]))
@model(5,'hemispherical_cavity')
def solid_hemi_cavity():
    H=pick(4,5,6,7);R=pick(2,3,4);s=pick(1,2);check(s<=R and s<=H);A=R*R*H;B=q(2*s**3,3);z=centroid([A,-B],[q(H,2),H-q(3*s,8)]);return ret(f'A uniform solid cylinder has radius ${R}a$ and height ${H}a$. A hemispherical cavity of radius ${s}a$ is removed coaxially from its top plane face, with the cavity extending down into the cylinder. Measure heights from the bottom face; a>0.',p('Find the volume removed.',ans(pi*B*a**3,exact=True),f'$V_h=2\\pi({s}a)^3/3$.','Use a solid hemisphere volume.'),p('Find the height of the remaining centre of mass.',ans(z*a,exact=True),f'Signed volumes in units $\\pi a^3$: {A}, {tex(-B)}. The centroids are at {tex(q(H,2)*a)} and {tex((H-q(3*s,8))*a)}. Divide the signed first moment by remaining mass.','Measure the hemisphere centroid downwards from the top face.',extra=[{'code':'B1','marks':1,'criterion':'Correct centroid coordinate of the cavity.'}]))
@model(5,'cone_hemisphere_join')
def solid_cone_join():
    h=pick(2,3,4,5,6,8);k=pick(1,2,3,4);A=q(h*k,3);B=q(2,3);z=centroid([A,B],[q(h,4),-q(3,8)]);return ret(f'A solid cone of base radius r and height ${h}r$ is joined to a solid hemisphere of radius r at their common plane face. Cone density is {k} times hemisphere density. Take z=0 at the join, positive into the cone; r>0.',p('Find the mass of the cone divided by the mass of the hemisphere.',ans(A/B,exact=True),f'Cancel $\\rho\\pi r^3$: mass proxies {tex(A)}, {tex(B)}.','Use volume and density ratio.'),p('Find the signed axial coordinate of G.',ans(z*r,exact=True),f'Centroid coordinates {tex(q(h,4)*r)} into the cone and {tex(-q(3,8)*r)} into the hemisphere. Take the weighted mean with mass proxies {tex(A)}, {tex(B)}.','Use signed coordinates relative to the join.',extra=[{'code':'B1','marks':1,'criterion':'Both correct component coordinates with signs.'}]))
@model(5,'shell_disk')
def solid_shell():
    rad=pick(2,3,4,5)*a;d=pick(1,2,3,4);z=centroid([2,d],[rad/2,0]);return ret(f'A thin uniform curved hemispherical shell of radius {tex(rad)} (no plane face initially) is closed by a thin circular disk of the same radius. The disk has {d} times the mass per unit area of the curved shell. Take positive z into the hemisphere; a>0.',p('Find the mass ratio disk : curved shell as a single fraction.',ans(q(d,2),exact=True),f'The curved area is $2\\pi r^2$ and the disk area is $\\pi r^2$, multiplied by density ratio {d}.','Use surface areas, not enclosed volumes.'),p('Find the distance of G from the plane face.',ans(z,exact=True),f'The shell centre is at {tex(rad/2)} by MF19, disk at zero; relative masses 2 and {d}.','Use the shell centroid and mass-weighted average.',extra=[{'code':'B1','marks':1,'criterion':'Use shell distance r/2, not solid hemisphere 3r/8.'}]))
@model(5,'pyramid')
def solid_pyramid():
    h=pick(4,6,8,9,12);s=pick(2,3,4,5);z=q(h,4)*a;return ret(f'A solid uniform right pyramid has square base of side ${s}a$ and perpendicular height ${h}a$. a>0.',p('Find its volume.',ans(q(s*s*h,3)*a**3,exact=True),f'$V=({s}a)^2({h}a)/3$.','Use one-third base area times height.'),p('Find the centre height above the base.',ans(z,exact=True),f'From the apex the centre is three-quarters of the perpendicular height towards the base; from the base it is one-quarter, {tex(z)}.','Use MF19 with the correct reference.'),b('Find its perpendicular distance from the vertical symmetry axis.',ans(0,exact=True),'Symmetry places G on that axis.'))

@model(6,'rectangle_suspension')
def susp_rect():
    L=pick(3,4,5,6,8,10);H=pick(2,3,5,7,9);th=angle(q(L,H));return ret(f'A uniform rectangular lamina is {L} cm wide and {H} cm high before being freely suspended from its upper-left vertex A.',p('Find the distance AG.',ans(S.sqrt(L*L+H*H)/2,'cm'),f'In body coordinates G is at offsets {tex(q(L,2))} right and {tex(q(H,2))} down. Use Pythagoras.','Use the rectangle centroid.'),p('Find the acute angle the original left edge makes with the vertical after suspension.',ans(th,'°',degree=True),f'AG becomes vertical, so $\\tan\\theta=({L}/2)/({H}/2)={tex(q(L,H))[1:-1]}$.','Use the angle relative to the named left edge.',wrong=[ans(90-th,'°',degree=True)]),p('Find the acute angle the original upper edge makes with the vertical.',ans(90-th,'°',degree=True),'The two edges are perpendicular. Subtract the first angle from 90°.', 'Find the complementary angle.'))
@model(6,'L_lamina_suspension')
def susp_l():
    L=pick(5,6,7,8);H=pick(5,6,7,9);b=pick(1,2,3);M=[L*b,b*(H-b)];cx=centroid(M,[q(L,2),q(b,2)]);cy=centroid(M,[q(b,2),q(H+b,2)]);th=angle(cx/(H-cy));return ret(f'A uniform L-shaped lamina comprises the rectangles $0\\leq x\\leq {L},0\\leq y\\leq {b}$ and $0\\leq x\\leq {b},{b}\\leq y\\leq {H}$ in cm. It is freely suspended from A=(0,{H}).',p('Find G in the stated coordinate system.',coord(cx,cy,'cm'),f'Areas {M[0]} and {M[1]}, centres {pair(q(L,2),q(b,2))} and {pair(q(b,2),q(H+b,2))}. Take the two weighted means.','Split into nonoverlapping rectangles.',extra=[{'code':'B1','marks':1,'criterion':'Correct two component centroid coordinates.'}]),p('Find the acute angle between its left edge and the downward vertical when suspended.',ans(th,'°',degree=True),f'AG is vertical, with body-fixed horizontal offset {tex(cx)} and downward offset {tex(H-cy)}. Thus $\\tan\\theta={tex(cx/(H-cy))[1:-1]}$.','Use differences from A, not G coordinates alone.',wrong=[ans(angle(cx/cy),'°',degree=True),ans(90-th,'°',degree=True)]))
@model(6,'D_wire_suspension')
def susp_d():
    k=pick(1,2,3,4);rad=pick(2,3,4,5);z=centroid([2*rad,k*pi*rad],[0,2*rad/pi]);th=angle(z/rad);return ret(f'A D-shaped wire consists of a vertical diameter and a right-facing semicircular arc of radius {rad} cm. The arc has {k} times the linear density of the straight piece. O is the circle centre and A is the upper end of the diameter. The wire is freely suspended from A.',p('Find the distance OG exactly.',ans(z,'cm',True),f'Symmetry gives $G_y=0$. Relative masses {2*rad} and {tex(k*pi*rad)}, arc centroid {tex(2*rad/pi)} from O. Take weighted mean.','Use wire length and the MF19 arc formula.',extra=[{'code':'B1','marks':1,'criterion':'Correct arc and diameter mass proxies.'}]),p('Find the acute angle AO makes with the downward vertical.',ans(th,'°',degree=True),f'AG is vertical; $\\tan\\theta=OG/AO=({tex(z)[1:-1]})/{rad}$.','Use the right triangle AOG.'))
@model(6,'cone_rim_suspension')
def susp_cone():
    h=pick(3,4,5,6,8,10);rad=pick(1,2,3);z=q(h,4);th=angle(q(rad)/z);return ret(f'A uniform solid cone has height ${h}a$ and base radius ${rad}a$. It hangs freely from a point A on its circular base rim. B is the base centre; a>0.',p('Find the distance BG.',ans(z*a,exact=True),f'Use the MF19 cone result: one-quarter of ${h}a$ above the base.','Use the base rather than the vertex.'),p('Find the distance AG.',ans(S.sqrt(rad**2+z**2)*a,exact=True),f'AB and BG are perpendicular; use $AG^2=({rad}a)^2+({tex(z*a)[1:-1]})^2$.','Use Pythagoras.'),p('Find the acute angle between the cone axis and the vertical.',ans(th,'°',degree=True),f'AG becomes vertical, so $\\tan\\theta=AB/BG={tex(q(rad)/z)[1:-1]}$.','Use the angle to the axis, not to the plane face.',wrong=[ans(90-th,'°',degree=True)]))
@model(6,'composite_solid_suspension')
def susp_solid():
    h=pick(2,3,4,5,6);d=pick(1,2,3);z=centroid([h,q(2*d,3)],[q(h,2),h+q(3,8)]);th=angle(z);return ret(f'A solid cylinder of radius r and height ${h}r$ is joined coaxially to a solid hemisphere of radius r. The hemisphere has {d} times the volume density of the cylinder. A is on the rim of the cylinder\'s free plane face and B is the centre of that face. The body hangs freely from A; r>0.',p('Find the distance BG.',ans(z*r,exact=True),f'Volume-density proxies {h} and {tex(q(2*d,3))}; centroid distances from B are {tex(q(h,2)*r)} and {tex((h+q(3,8))*r)}. Take weighted mean.','Locate both centroids relative to B.',extra=[{'code':'B1','marks':1,'criterion':'Correct volume-density mass ratio.'},{'code':'B1','marks':1,'criterion':'Correct centroid positions.'}]),p('Find the acute angle AB makes with the downward vertical.',ans(th,'°',degree=True),f'AG is vertical; $\\tan\\theta=BG/AB={tex(z)[1:-1]}$.','Use the radial line AB as reference.',wrong=[ans(90-th,'°',degree=True)]))

@model(7,'ladder_with_load')
def ladder_load():
    L=pick(5,10,15);cs=q(3,5);sn=q(4,5);A=pick(60,80,100,120);P=pick(40,100,150,200);s=q(pick(1,2,3,4)*L,5);N=e((A*q(L,2)+P*s)*cs/(L*sn));R=A+P;check(equal(N*L*sn,(A*q(L,2)+P*s)*cs));return ret(f'A uniform ladder of length {L} m and weight {A} N rests on rough horizontal ground against a smooth vertical wall. Its inclination to horizontal has sine 4/5 and cosine 3/5. A {P} N load is at distance {tex(s)[1:-1]} m along the ladder from its foot.',p('Find the wall reaction.',ans(N,'N'),f'Take moments about the foot: $N({L})(4/5)={A}({tex(q(L,2))[1:-1]})(3/5)+{P}({tex(s)[1:-1]})(3/5)$.','Use vertical wall-reaction arm and horizontal weight arms.'),p('Find the floor normal reaction.',ans(R,'N'),f'$R={A}+{P}$.','Resolve vertically.'),p('Find the minimum coefficient of friction at the floor.',ans(N/R),f'Horizontal balance gives $F=N$. Require $F\\leq\\mu R$, so $\\mu_{{min}}=N/{R}$.','Apply limiting inequality at the minimum.'))
@model(7,'ladder_movable_load')
def ladder_pos():
    L=pick(4,6,8,10);A=pick(60,80,100,120);P=A*pick(2,3,4);f=q(pick(1,2,3),4);s=L*f;mu=e(q(3,4)*(A*q(1,2)+P*f)/(A+P));check(0<s<L);return ret(f'A uniform {L} m ladder of weight {A} N rests on rough level ground against a smooth wall. Its angle to the horizontal has tangent 4/3. A load of {P} N can move along the ladder. The coefficient at the floor is {tex(mu)}.',p('Find the normal reaction at the floor.',ans(A+P,'N'),f'$R={A}+{P}$.','Resolve vertically.'),p('Find the largest distance from the foot that the load can reach in equilibrium.',ans(s,'m'),f'If distance is x, moments about the foot give $N=\\frac34({A}/2+{P}x/{L})$. Horizontal balance gives $F=N$. Require $N\\leq({tex(mu)[1:-1]})({A+P})$ with $0\\leq x\\leq{L}$.','Combine moment equation and friction inequality.',extra=[{'code':'M1','marks':1,'criterion':'Obtain wall reaction as a function of the load position.'}]),b('At the greatest allowed distance, what condition holds?',label('Impending sliding at the floor'),'The floor friction has reached its maximum, while the wall remains smooth.'))
@model(7,'friction_reversal')
def fr_rev():
    A=pick(80,100,120,160);mu=pick(q(1,4),q(3,10),q(2,5));C=pick(70,80,90,100);D=e(A*mu);check(C>D);return ret(f'A block of weight {A} N rests on a rough horizontal floor with coefficient {tex(mu)}. A horizontal {C} N force acts left and a variable force x N acts right. Both act at base level, x≥0; rightwards is positive.',p(f'Find the signed friction when x={C+10} N, assuming equilibrium.',ans(-10,'N'),f'$F={C}-x$. Substituting {C+10} gives a leftward force.','Resolve horizontally.'),p('Find the complete range of x for equilibrium.',interval(C-D,C+D,'N'),f'$R={A}$, $|{C}-x|\\leq({tex(mu)[1:-1]})({A})={tex(D)[1:-1]}$. Solve and intersect with x≥0.','Use both bounds of the signed friction inequality.',extra=[{'code':'M1','marks':1,'criterion':'State or use the actual normal reaction and maximum friction.'}]),b('At what value of x is friction zero?',ans(C,'N'),'The two horizontal applied forces cancel.'))
@model(7,'two_rough_contacts')
def fr_two():
    Wn=pick(80,100,120,160,200);mu=pick(q(1,5),q(1,4),q(1,3),q(2,5));high=e(mu*q(Wn,2)/(1+mu));return ret(f'A uniform ladder of weight {Wn} N rests at 45° to a rough horizontal floor against a rough vertical wall on its right. Floor coefficient is 1/2; wall coefficient is {tex(mu)}. Let x N be signed upward friction at the wall. Let N be the wall normal.',p('Find N when x=0.',ans(q(Wn,2),'N'),f'Moments about the foot give $N+x={Wn}/2$ since the horizontal and vertical moment arms at the wall are equal.','Take moments about the foot.'),p('Find the complete range of x for which all contact inequalities are satisfied.',interval(0,high,'N'),f'Use $F=N={Wn}/2-x$ and $R={Wn}-x$. Floor condition gives ${Wn}/2-x\\leq({Wn}-x)/2$, hence $x\\geq0$. Wall condition $|x|\\leq({tex(mu)[1:-1]})({Wn}/2-x)$ gives the upper bound. Both normal reactions are nonnegative throughout.','Apply the friction inequality at each contact separately.',extra=[{'code':'M1','marks':1,'criterion':'Correct force and moment equations.'},{'code':'M1','marks':1,'criterion':'Apply both distinct contact inequalities.'}]))
@model(7,'inclined_rod_force')
def fr_rod():
    # rod foot at origin, top at (3k,4k), horizontal force to left at top, floor friction right
    k=pick(1,2,3,4);Wn=pick(40,60,80,100,120);x=3*k;y=4*k;P=q(Wn*x,2*y);# weight causes clockwise; leftward top force anticlockwise
    return ret(f'A uniform rod of weight {Wn} N rests with its lower end A on rough horizontal ground. The upper end B is {x} m horizontally to the right and {y} m vertically above A. A horizontal force P to the left acts at B, maintaining equilibrium.',p('Find P.',ans(P,'N'),f'Moments about A give $P({y})={Wn}({tex(q(x,2))[1:-1]})$.','Balance the weight moment using the force at B.'),p('Find the normal reaction at A.',ans(Wn,'N'),'The applied force is horizontal; the normal balances the weight.','Resolve vertically.'),p('Find the least coefficient of friction at A.',ans(P/Wn),f'Friction acts rightwards with magnitude P. Require $P\\leq\\mu({Wn})$.','Use limiting friction at the minimum.'))

@model(8,'inclined_block_limits')
def top_block():
    b0=pick(1,2,3,4);H=pick(3,4,5,6,8);ratio=q(b0,H);mu=ratio*pick(q(1,2),1,q(3,2));ts=angle(mu);tt=angle(ratio);kind='Simultaneous limiting conditions' if mu==ratio else ('Sliding first' if mu<ratio else 'Toppling first');return ret(f'A uniform rectangular block has base width {2*b0} cm and height {2*H} cm in its plane of greatest slope. It rests on a rough plane whose inclination is slowly increased from horizontal. The coefficient of friction is {tex(mu)}.',p('Find the candidate limiting angle for sliding, in degrees.',ans(ts,'°',degree=True),f'$F/R=\\tan\\alpha$ and $\\tan\\alpha_s={tex(mu)[1:-1]}$.','Use the limiting friction equation.'),p('Find the candidate limiting angle for toppling, in degrees.',ans(tt,'°',degree=True),f'The centroid is {H} cm above the base and half-width is {b0} cm. $\\tan\\alpha_t={b0}/{H}$.','At toppling the weight line passes through the downhill edge.'),b('Which limiting condition occurs first?',label(kind),f'Compare $\\tan\\alpha_s={tex(mu)[1:-1]}$ with $\\tan\\alpha_t={tex(ratio)[1:-1]}$; tangent is increasing on the acute-angle interval.',[label(x) for x in ['Sliding first','Toppling first','Simultaneous limiting conditions'] if x!=kind]))
@model(8,'block_reaction_position')
def top_push():
    Wn=pick(80,100,120,160,200);b0=pick(q(1,4),q(3,10),q(2,5),q(1,2));h=pick(q(3,4),1,q(5,4),q(3,2));pt=e(Wn*b0/h);mu=b0/h*pick(q(1,2),1,q(3,2));ps=e(mu*Wn);P=min(pt,ps)/2;d=e(b0-P*h/Wn);kind='Simultaneous limiting conditions' if ps==pt else ('Sliding first' if ps<pt else 'Toppling first');check(0<=d<=2*b0);return ret(f'A block of weight {Wn} N has symmetric base width {tex(2*b0)} m on a rough horizontal floor. A horizontal rightward force P is applied at height {tex(h)} m above the floor. The coefficient of friction is {tex(mu)}. Let d be the distance of the normal resultant from the right edge, measured leftwards.',p(f'Find d when $P={tex(P)[1:-1]}$ N.',ans(d,'m'),f'$R={Wn}$ and moment balance about the right edge gives ${Wn}d+P({tex(h)[1:-1]})={Wn}({tex(b0)[1:-1]})$. Substitute the given P.','Take moments about the potential tipping edge.'),p('Find the greatest P consistent with static equilibrium.',ans(min(pt,ps),'N'),f'Tipping requires $d=0$, giving $P_t={tex(pt)[1:-1]}$. Sliding requires $P=\\mu W$, giving $P_s={tex(ps)[1:-1]}$. Require $P$ no greater than both.','Compute both limits.',extra=[{'code':'M1','marks':1,'criterion':'Correct tipping and sliding threshold equations.'}]),b('State the first limiting condition as P increases from zero.',label(kind),f'Compare the thresholds {tex(pt)} (toppling) and {tex(ps)} (sliding).',[label(x) for x in ['Sliding first','Toppling first','Simultaneous limiting conditions'] if x!=kind]))
@model(8,'inclined_force_thresholds')
def top_oblique():
    Wn=pick(80,100,120,160);b0=pick(q(1,5),q(1,4),q(3,10));h=pick(q(1,2),q(3,4),1);mu=pick(q(1,5),q(2,5),q(3,5));theta=pick(30,45);s=S.sin(theta*pi/180);c=S.cos(theta*pi/180);ps=e(mu*Wn/(c+mu*s));pt=e(Wn*b0/(h*c));check(float(Wn-min(ps,pt)*s)>0);kind='Sliding first' if float(ps)<float(pt) else 'Toppling first';return ret(f'A symmetric rectangular block of weight {Wn} N stands on a rough horizontal floor. Base half-width is {tex(b0)} m. A force P acts ${theta}^\\circ$ above the rightward horizontal at a point {tex(h)} m directly above its right base edge. Floor coefficient is {tex(mu)}. P is increased slowly from zero.',p('Find the candidate sliding threshold P.',ans(ps,'N'),f'$R={Wn}-P\\sin{theta}^\\circ$, $|F|=P\\cos{theta}^\\circ$. Set $P\\cos{theta}^\\circ=({tex(mu)[1:-1]})({Wn}-P\\sin{theta}^\\circ)$.','Resolve the applied force before using limiting friction.'),p('Find the candidate toppling threshold P.',ans(pt,'N'),f'At the right edge the vertical component of P has zero moment. $P({tex(h)[1:-1]})\\cos{theta}^\\circ={Wn}({tex(b0)[1:-1]})$.','Take moments about the right edge.'),b('Which limiting condition occurs first?',label(kind),f'Compare the candidate thresholds ({float(ps):.3g} N sliding and {float(pt):.3g} N toppling). The normal reaction at the smaller threshold is positive.',[label('Toppling first' if kind=='Sliding first' else 'Sliding first'),label('Loss of contact first'),label('Simultaneous limiting conditions')]))
@model(8,'solid_cone_tipping')
def top_cone():
    h=pick(3,4,5,6,8);ratio=q(4,h);mu=ratio*pick(q(1,2),1,q(3,2));kind='Simultaneous limiting conditions' if mu==ratio else ('Sliding first' if mu<ratio else 'Toppling first');return ret(f'A solid uniform cone of base radius r and height ${h}r$ rests with its plane face on a rough plane. Its coefficient of friction is {tex(mu)}. The plane is slowly inclined from horizontal; r>0.',p('Find the perpendicular height of G from the plane.',ans(q(h,4)*r,exact=True),f'From MF19 the centre is three-quarters of the height from the apex, hence one-quarter from base.','Use the base-face reference.'),p('Find the candidate toppling angle.',ans(angle(ratio),'°',degree=True),f'$\\tan\\alpha_t=r/({tex(q(h,4)*r)[1:-1]})={tex(ratio)[1:-1]}$.','Use the downhill base rim and G.'),p('Find the candidate sliding angle.',ans(angle(mu),'°',degree=True),f'$\\tan\\alpha_s=\\mu={tex(mu)[1:-1]}$.','Apply limiting friction.'),b('Which limiting condition occurs first?',label(kind),'Compare the two tangent values (both angles are acute).',[label(x) for x in ['Sliding first','Toppling first','Simultaneous limiting conditions'] if x!=kind]))
@model(8,'simultaneous_force_design')
def top_design():
    Wn=pick(100,120,160,200);b0=pick(q(1,4),q(1,3),q(1,2));mu=pick(q(1,4),q(1,3),q(2,5),q(1,2));h=e(b0/mu);return ret(f'A symmetric rectangular block of weight {Wn} N and base half-width {tex(b0)} m rests on a rough horizontal floor with coefficient {tex(mu)}. A rightward horizontal force P is increased from zero. Its application height h is to be chosen so the sliding and toppling thresholds coincide. The body is tall enough for this height.',p('Find the sliding threshold P.',ans(mu*Wn,'N'),f'$R={Wn}$ and $P_s=\\mu R=({tex(mu)[1:-1]})({Wn})$.','Resolve horizontally and vertically.'),p('Find h for simultaneous limiting conditions.',ans(h,'m'),f'Tipping requires $P_t h={Wn}({tex(b0)[1:-1]})$. Set $P_t=P_s$ and solve.','Equate the sliding and tipping thresholds.',extra=[{'code':'M1','marks':1,'criterion':'Use the correct moment equation about the right edge.'}]),b('At that value of h, does the normal force vanish at the threshold?',label('No'),f'The total normal force remains {Wn} N and acts at the right edge.'))

@model(9,'composite_body_two_limits')
def exam_cyl_hemi():
    h=pick(2,3,4,5,6,7);d=pick(1,2,3);z=centroid([h,q(2*d,3)],[q(h,2),h+q(3,8)]);k=e(1/z);mu=k*pick(q(1,2),1,q(3,2));kind='Simultaneous limiting conditions' if mu==k else ('Sliding first' if mu<k else 'Toppling first');return ret(f'A solid cylinder of radius r and height ${h}r$ has a coaxial solid hemisphere of radius r attached to its top face. The hemisphere density is {d} times that of the cylinder. The body rests on its free cylindrical base on a plane with coefficient of friction {tex(mu)}. The plane is slowly tilted from horizontal; r>0.',p('Find the height of G above the base exactly.',ans(z*r,exact=True),f'Volume-density proxies {h} and {tex(q(2*d,3))}; centroid coordinates {tex(q(h,2)*r)} and {tex((h+q(3,8))*r)}. Take weighted mean.','Use volumes, densities and a common reference.',extra=[{'code':'B1','marks':1,'criterion':'Correct mass ratio.'},{'code':'B1','marks':1,'criterion':'Correct two component centroid coordinates.'}]),p('Find the candidate toppling angle.',ans(angle(k),'°',degree=True),f'Tipping occurs when the weight line reaches the downhill rim. $\\tan\\alpha_t=r/({tex(z*r)[1:-1]})={tex(k)[1:-1]}$.','Use the centroid result and base radius.'),p('Find the candidate sliding angle.',ans(angle(mu),'°',degree=True),f'$\\tan\\alpha_s={tex(mu)[1:-1]}$.','Use the friction limit.'),b('State which limiting condition occurs first, with justification.',label(kind),f'Compare the unrounded tangent values {tex(mu)} (sliding) and {tex(k)} (toppling).',[label(x) for x in ['Sliding first','Toppling first','Simultaneous limiting conditions'] if x!=kind]))
@model(9,'balance_unknown_cone_density')
def exam_density():
    h=pick(2,3,4,5,6,8);k=q(3,h*h);# (k h/3)(h/4)=(2/3)(3/8)=1/4 => k=3/h²
    check(equal(k*q(h,3)*q(h,4),q(2,3)*q(3,8)));return ret(f'A solid cone of height ${h}r$ and base radius r is joined at its base to a solid hemisphere of radius r. Their densities are kρ and ρ respectively. Take positive axial coordinate from the common plane into the cone; r>0.',p('Find the mass of the cone divided by the mass of the hemisphere when k=1.',ans(q(h,2),exact=True),f'Cancel $\\pi\\rho r^3$: volumes {tex(q(h,3))} and $2/3$.','Use volume ratios.'),p('Find k for the composite centre of mass to lie in the common plane.',ans(k,exact=True),f'Centroid positions are {tex(q(h,4)*r)} and {tex(-q(3,8)*r)}. Balance moments: $(k{tex(q(h,3))[1:-1]})({tex(q(h,4))[1:-1]})=(2/3)(3/8)$.','Balance signed first moments about the join.',extra=[{'code':'B1','marks':1,'criterion':'Both signed centroid positions correct.'}]),b('For this k, could the body hang with its axis horizontal from the upper rim of the common face?',label('Yes'),'The centre of mass is at the face centre, vertically below the upper rim in that orientation.'))
@model(9,'lamina_hole_then_suspension')
def exam_lam_suspend():
    L=pick(6,8,10,12);H=pick(6,8,10);s=pick(2,3,4);x=L-q(s,2);y=H-q(s,2);cx=centroid([L*H,-s*s],[q(L,2),x]);cy=centroid([L*H,-s*s],[q(H,2),y]);th=angle(cx/(H-cy));return ret(f'A uniform rectangle occupies $0\\leq x\\leq {L},0\\leq y\\leq {H}$ cm. Its upper-right corner square of side {s} cm is removed (sides parallel to axes). The remaining lamina is suspended from A=(0,{H}).',p('Find the area remaining.',ans(L*H-s*s,'cm²'),f'$A={L}({H})-{s}^2$.','Subtract the corner square.'),p('Find the coordinates of G.',coord(cx,cy,'cm'),f'Signed areas {L*H} and {-s*s} at {pair(q(L,2),q(H,2))} and {pair(x,y)}. Take the two signed weighted means.','Use the original rectangle minus corner.',extra=[{'code':'B1','marks':1,'criterion':'Correct removed square centroid.'}]),p('Find the acute angle the left edge makes with the vertical on suspension.',ans(th,'°',degree=True),f'Use $AG$ vertical, $\\tan\\theta=\\bar x/({H}-\\bar y)={tex(cx/(H-cy))[1:-1]}$.','Use displacement from A.'))
@model(9,'frustum_then_tipping')
def exam_frust():
    H=pick(5,6,7,8,9);h=pick(1,2,3);R=pick(2,3,4);s=q(R*h,H);A=q(R*R*H,3);B=s*s*h/3;z=centroid([A,-B],[q(3*H,4),q(3*h,4)]);zbase=H-z;k=e(R/zbase);mu=k*pick(q(1,2),q(3,2),1);kind='Simultaneous limiting conditions' if mu==k else ('Sliding first' if mu<k else 'Toppling first');return ret(f'A solid uniform cone of height ${H}a$ and base radius ${R}a$ has a similar cone of height ${h}a$ cut away at the apex. The frustum stands on its larger plane face on a rough plane. The coefficient of friction is {tex(mu)}; a>0. The plane is slowly tilted.',p('Find the radius of the smaller face.',ans(s*a,exact=True),f'By similarity $r_s={R}a({h}/{H})$.','Use the height ratio.'),p('Find G measured from the larger face.',ans(zbase*a,exact=True),f'Use volume proxies {tex(A)} and {tex(-B)} at axial coordinates {tex(q(3*H,4)*a)}, {tex(q(3*h,4)*a)} from original apex. Subtract the resulting coordinate from ${H}a$.','Subtract the similar cone and change origin.',extra=[{'code':'B1','marks':1,'criterion':'Correct component volume proxies.'},{'code':'B1','marks':1,'criterion':'Correct centroid positions.'}]),p('Find the candidate toppling angle.',ans(angle(k),'°',degree=True),f'$\\tan\\alpha_t=({R}a)/({tex(zbase*a)[1:-1]})$.','Use base radius divided by perpendicular centroid height.'),b('Which limiting condition occurs first?',label(kind),f'Compare $\\tan\\alpha_t={tex(k)[1:-1]}$ and $\\tan\\alpha_s={tex(mu)[1:-1]}$.',[label(x) for x in ['Sliding first','Toppling first','Simultaneous limiting conditions'] if x!=kind]))
@model(9,'inverse_centroid_range')
def exam_range():
    L=pick(8,12,16,20);s=q(L,4);A=pick(60,90,120,150);P=A*pick(2,3,4);lo=e(s-A*(q(L,2)-s)/P);hi=e(L-lo);check(lo>0);return ret(f'A uniform beam of length {L} m and weight {A} N is supported at positions {tex(s)} m and {tex(L-s)} m from its left end. A {P} N load can move along the beam to position x. The supports are unilateral.',p('Find the distance of the combined G from the left end when the load is at x=0.',ans(q(A*L,2*(A+P)),'m'),f'$\\bar x=({A}({L}/2)+{P}(0))/({A+P})$.','Find the combined centre of mass.'),p('Find the complete range of x for equilibrium.',interval(lo,hi,'m'),f'The centre must lie between the supports: ${tex(s)[1:-1]}\\leq({A}({L}/2)+{P}x)/({A+P})\\leq{tex(L-s)[1:-1]}$. Solve and intersect with $[0,{L}]$.','Use the support interval and weighted centroid.',extra=[{'code':'M1','marks':1,'criterion':'Apply both support-bound inequalities.'}]),b('At the lower endpoint, which support has zero reaction?',label('Right support'),'The weight line passes through the left support; moment balance about that support requires the right reaction to vanish.'))

@model(9,'cone_height_for_balance')
def exam_height():
    density=pick(q(1,3),q(3,4),q(4,3),3,12);h=e(S.sqrt(q(3)/density));check(equal(density*h*h/12,q(1,4)))
    return ret(f'A solid cone of unknown height h and base radius r is joined at its base to a solid hemisphere of radius r. The cone has volume density {tex(density)}ρ and the hemisphere density ρ. The complete body balances with its centre of mass at the centre of the common plane face. r>0.',p('Find the ratio h/r exactly.',ans(h,exact=True),f'Let $k=h/r>0$. The cone mass divided by $\\rho\\pi r^3$ is $({tex(density)[1:-1]})k/3$ and its centroid distance from the base is $kr/4$. The hemisphere has mass proxy $2/3$ and distance $3r/8$. Opposite moments give $({tex(density)[1:-1]})k^2/12=1/4$. Take the positive root.','Use the unknown height in both mass and centroid.',extra=[{'code':'B1','marks':1,'criterion':'Correct expression for cone mass in terms of h/r.'},{'code':'B1','marks':1,'criterion':'Correct distances of the component centres from the joint.'}]),p('Find the ratio of the cone mass to the hemisphere mass.',ans(density*h/2,exact=True),f'The ratio is $({tex(density)[1:-1]})(h/r)/2$. Substitute the positive ratio found.','Use volume and density.'))

@model(8,'uphill_pull_reaction')
def top_uphill():
    Wn=pick(100,120,160,200);b0=pick(q(1,2),q(3,4),1);H=pick(q(1,2),q(3,4),1);# tan slope = 3/4; s=3/5, c=4/5; choose H so initially feasible
    if b0<=q(3,4)*H:H=b0
    mu=q(3,2);pt=e((Wn*(q(4,5)*b0+q(3,5)*H))/H);ps=e(Wn*(q(3,5)+mu*q(4,5)));kind='Simultaneous limiting conditions' if ps==pt else ('Sliding first' if ps<pt else 'Toppling first');check(b0>q(3,4)*H)
    return ret(f'A symmetric block of weight {Wn} N has half-base {tex(b0)} m along a rough plane and centroid height {tex(H)} m measured perpendicular to it. The plane angle has sine 3/5 and cosine 4/5. The coefficient of friction is 3/2. A force P is applied parallel to and up the plane along a line through G. P increases from zero. Let d be the normal-resultant distance from the downhill edge measured uphill.',p('Find the signed friction component when P=0, taking uphill as positive.',ans(q(3*Wn,5),'N'),f'Parallel force balance gives $F={Wn}(3/5)-P$.','Resolve along the plane.'),p('Find the force P at the candidate uphill toppling threshold.',ans(pt,'N'),f'$R=4({Wn})/5$. Taking moments about the uphill edge, the weight components contribute $W(b\\cos\\alpha+H\\sin\\alpha)$ and the applied force contributes $PH$ in the opposite sense. Equate them.','At uphill tipping the resultant acts at the uphill edge.',extra=[{'code':'B1','marks':1,'criterion':'Correct normal component and uphill edge reference.'}]),p('Find the force P at the candidate uphill sliding threshold.',ans(ps,'N'),f'At impending uphill slip, friction acts downhill, $F=-\\mu R$. Hence $P={Wn}(3/5)+(3/2){Wn}(4/5)$.','Use the correct reversal of friction.'),b('Which limiting condition is reached first as P increases?',label(kind),f'Initially $d=b-H\\tan\\alpha>0$ and friction is sufficient; d increases as P increases, so no downhill limit is encountered. Compare {tex(ps)} N and {tex(pt)} N.',[label(x) for x in ['Sliding first','Toppling first','Simultaneous limiting conditions'] if x!=kind]))

# Concept checks: deliberately qualitative, with misconceptions as alternatives.
CONCEPTS={
1:[('A force line of action passes through O. What is its moment about O?','Zero',['Force times distance to application point','Always clockwise','Equal to the force'],'The perpendicular moment arm is zero.'),('Net force on a rigid body is zero. What more is required for equilibrium?','Net moment is zero',['All forces are vertical','All forces act at one point','Every individual force is zero'],'A nonzero couple can rotate a rigid body even with zero net force.'),('Which unit is used for a moment of a force?','N m',['N/m','kg m','N'],'Moment is force times perpendicular distance.')],
2:[('Which is true for an ideal smooth hinge?','Its reaction can have two components',['Its reaction must be along the rod','It always exerts zero force','Its reaction is always vertical'],'A hinge prevents translation in both plane directions but allows rotation.'),('Why take moments about a hinge?','Both hinge force components have zero moment there',['The hinge reaction is zero','The weight has no moment anywhere','It removes the vertical force equation'],'Both lines of action pass through the pivot.'),('A simple support is calculated to exert a negative normal reaction. What follows?','That contact configuration is not feasible',['Use the magnitude instead','The coefficient of friction is negative','It is always in equilibrium'],'A unilateral contact cannot pull the body.')],
3:[('What determines the relative masses of uniform wire pieces of equal linear density?','Lengths',['Enclosed areas','Volumes','Squared lengths'],'Mass is linear density times length.'),('A semicircular arc and its filled semicircular lamina have the same radius. Which has G farther from the circle centre?','The arc',['The lamina','Both identical','Neither has a centre of mass'],'The arc formula is 2r/π; the lamina formula is 4r/(3π).'),('A triangular wire frame is uniform. Can its centroid be obtained by simply averaging its three vertices?','Not generally',['Yes, for every triangle','Only if all sides have unequal lengths','It is always the circumcentre'],'Weight the midpoints by the lengths of the sides.')],
4:[('When subtracting a hole with negative x-coordinate, what is the sign of its contribution to the x first moment?','Positive',['Negative','Zero in all cases','Undefined'],'Negative signed mass multiplied by negative coordinate is positive.'),('A sector subtends 120° at its centre. What angle is used as α in the MF19 formula?','π/3 radians',['2π/3 radians','60 radians','120 radians'],'α is half the central angle, measured in radians.'),('Two laminas have different area densities. What should be used as weights in their centroid calculation?','Density × area',['Area only','Density only','Perimeter'],'The weights are masses, so both density and area matter.')],
5:[('Where is the centre of a uniform solid cone measured from its base?','One quarter of its height',['Three quarters of its height','Half its height','Three eighths of its height'],'MF19 gives 3h/4 from the apex, hence h/4 from the base.'),('Which is the correct mass proxy for a thin curved hemispherical shell?','Curved surface area × surface density',['Enclosed hemisphere volume × surface density','Diameter × volume density','Solid hemisphere volume only'],'A shell has area mass density, not a filled volume.'),('A small similar cone is removed at the apex to form a frustum. What reference simplifies the calculation?','The original apex for both cone centroids',['A different origin for each cone','The centre of the smaller cone only','No reference is necessary'],'Use one reference, then subtract distances to report from the requested face.')],
6:[('A body is freely suspended from A, with G distinct from A. Where is G in stable equilibrium?','Vertically below A',['Horizontally right of A','Vertically above A','At the original geometric centre only'],'The line of action of weight passes through A and stable orientation places G below A.'),('Which coordinates must be used to compute the direction of AG?','Differences of G and A coordinates',['Coordinates of G alone in any system','Coordinates of A only','Absolute areas'],'The direction depends on relative displacement.'),('A rigid lamina rotates when suspended. What changes?','Its orientation, not its body-fixed centroid',['Its mass','Its body-fixed centroid','Its dimensions'],'A rigid rotation preserves internal geometry and mass.')],
7:[('For an ordinary static rough contact, which relation is valid?','|F| ≤ μR',['F=μR in all cases','F=R','F≥μR'],'Friction adjusts up to its limiting magnitude.'),('Which way does friction act?','Against impending relative slip',['Always uphill','Always towards the wall','Always opposite the total weight'],'Determine the tendency to slip at that contact.'),('Two rough contacts are present. Which is necessarily true?','Each satisfies its own friction inequality',['Both are always limiting','Their normal reactions are equal','The friction forces are equal'],'Only the contact or contacts stated to be limiting use equality.')],
8:[('At impending toppling on a horizontal floor, where does the resultant normal reaction act?','At the tipping edge',['At the centre of mass','Always at the middle of the base','It vanishes'],'The resultant shifts to the edge without necessarily losing its magnitude.'),('A symmetric block on an inclined plane has half-base b and centroid height H. Which equality represents the tipping threshold?','tan α=b/H',['tan α=H/b','tan α=μ always','sin α=b/H always'],'The vertical weight line meets the downhill edge.'),('Sliding and toppling thresholds are equal. What is justified?','Both limiting conditions are reached together',['Sliding always occurs first','Toppling always occurs first','The post-limit motion is uniquely determined'],'Static equations alone identify simultaneous onset, not subsequent dynamics.')],
9:[('Which should be checked after obtaining a formal equilibrium solution?','Normal forces, friction limits and contact location',['Only the sign of the total weight','Only the number of equations','Only whether a numerical answer exists'],'The algebraic solution must also satisfy physical feasibility.'),('Why keep a symbolic centroid until a later tipping calculation?','Avoid premature rounding and preserve ratios',['Cambridge never allows decimals','The mass must be unknown','It removes the need for moments'],'Later geometry may depend sensitively on the exact centroid.'),('What is assessed by a justify question on which mode occurs first?','Compare candidate limits and explain the conclusion',['Write only a mode name','State the larger threshold only','Ignore the friction coefficient'],'The conclusion must follow from both physical limiting conditions.')]
}
TARGETS={1:(9,12,4),2:(9,15,6),3:(9,13,5),4:(9,15,7),5:(9,15,7),6:(9,14,6),7:(9,15,5),8:(9,17,7),9:(10,10,5)}
questions=[];seen=set();seen_context=set();seq=collections.Counter();qa_cases=[]
def new_id(mode):seq[mode]+=1;return f'eqb9231-{mode.lower()}-{seq[mode]:03d}'
def base(lesson,mode,skill,prompt,difficulty):return {'id':new_id(mode),'topic_id':f'eqb9231-{lesson:02d}-{SLUGS[lesson-1]}','lesson':lesson,'mode':mode,'skill':skill,'difficulty':difficulty,'source':'Original Maths4U practice; not an official Cambridge question.','syllabus':'9231 §3.2','g_m_s2':10,'prompt_md':prompt}
def option_strings(part):
    correct=part['answer'];vals=[correct['display']];
    for wrong in part['wrong']:
        if wrong['display'] not in vals and not equiv_answers(wrong,correct):vals.append(wrong['display'])
    if correct['type'] in ['numeric','symbolic']:
        v=S.sympify(correct['expression'],locals={'a':a,'r':r,'W':W});unit=correct['unit'];degree=unit=='°'
        for alt in ([90-v,v/2,v*2,v+10] if degree else [v*2,v/2,-v,v+1,v-1,v+2]):
            if degree and not(0<=float(alt)<=180):continue
            if not equal(alt,v):
                txt=ans(alt,unit,correct['exact_required'],degree)['display']
                if txt not in vals:vals.append(txt)
            if len(vals)>=4:break
    elif correct['type']=='coordinate_pair':
        x,y=[S.sympify(z,locals={'a':a,'r':r,'W':W}) for z in correct['expressions']]
        for xx,yy in [(y,x),(2*x,2*y),(x/2,y/2),(-x,y),(x+1,y),(x,y+1)]:
            if equal(xx,x) and equal(yy,y):continue
            txt=coord(xx,yy,correct['unit'],correct['exact_required'])['display']
            if txt not in vals:vals.append(txt)
            if len(vals)>=4:break
    if len(vals)<4:return None
    vals=vals[:4];RNG.shuffle(vals);return vals,vals.index(correct['display'])
def equiv_answers(x,y):
    if 'expression' in x and 'expression' in y:return equal(S.sympify(x['expression'],locals={'a':a,'r':r,'W':W}),S.sympify(y['expression'],locals={'a':a,'r':r,'W':W}))
    return x['display']==y['display']
def fresh(lesson,idx,mode):
    name,fn=FAMILIES[lesson][idx%len(FAMILIES[lesson])]
    for _ in range(120):
        m=fn();ctx=m['context']
        # Context uniqueness across modes avoids repeating the same numerical question with different wording.
        if ctx in seen_context:continue
        parts=m['parts'];candidates=[p0 for p0 in parts if p0['answer']['type'] in ['numeric','symbolic','coordinate_pair','interval'] and (mode!='MC' or p0['answer']['type']!='interval')]
        if mode!='WRITTEN' and not candidates:continue
        if mode=='MC':
            pt=RNG.choice(candidates);opts=option_strings(pt)
            if not opts:continue
        elif mode=='SHORT':pt=RNG.choice(candidates)
        seen_context.add(ctx)
        if mode=='WRITTEN':
            item=base(lesson,mode,name,ctx,'exam' if lesson>=4 else 'core');item['parts']=[{k:v for k,v in part.items() if k!='wrong'} for part in parts];item['marks']=sum(part['marks'] for part in parts);item['solution_md']='\n\n'.join(f'({chr(97+j)}) '+part['solution_md'] for j,part in enumerate(parts));item['hint_md']='Draw the geometry, choose a common origin, then identify the needed balance or centroid equation.'
        else:
            prompt=ctx+'\n\n'+pt['prompt_md'];item=base(lesson,mode,name,prompt,'core' if lesson<9 else 'exam');item['hint_md']=pt['hint_md'];item['solution_md']=pt['solution_md'];item['answer']=pt['answer']
            if mode=='MC':item['options_md'],item['correct_index']=opts;item['answer']={'type':'choice','display':pt['answer']['display']}
        qa_cases.append({'id':item['id'],'model':m['model'],'inputs':m['inputs'],'part_indices':list(range(len(parts))) if mode=='WRITTEN' else [parts.index(pt)],'answers':[z['answer'] for z in parts] if mode=='WRITTEN' else [pt['answer']]})
        return item
    raise RuntimeError(f'Cannot create unique variant for {lesson}, {name}, {mode}')
for lesson,(nmc,nshort,nexam) in TARGETS.items():
    for prompt,correct,distractors,reason in CONCEPTS[lesson]:
        item=base(lesson,'MC','conceptual_reasoning',prompt,'foundation');opts=[correct]+distractors;RNG.shuffle(opts);item.update(options_md=opts,correct_index=opts.index(correct),answer={'type':'choice','display':correct},hint_md='Identify the relevant definition or physical constraint.',solution_md=reason);questions.append(item)
    # Written variants first to prioritise breadth across all families.
    for j in ( [0,1,2,3,5] if lesson==9 else range(nexam) ):questions.append(fresh(lesson,j,'WRITTEN'))
    for j in range(nshort):questions.append(fresh(lesson,j+1,'SHORT'))
    for j in range(nmc-len(CONCEPTS[lesson])):questions.append(fresh(lesson,j+2,'MC'))
counts=collections.Counter(x['mode'] for x in questions);assert counts=={'MC':82,'SHORT':126,'WRITTEN':52},counts
for x in questions:
    check(x['prompt_md'] not in seen,'unique prompt');seen.add(x['prompt_md']);
    if x['mode']=='MC':check(len(set(x['options_md']))==4 and x['options_md'][x['correct_index']]==x['answer']['display'],'MC correct option')
    if x['mode']=='WRITTEN':check(x['marks']==sum(p0['marks'] for p0 in x['parts']),'mark total')
manifest={'counts':dict(counts),'total':len(questions),'model_families':sum(len(v) for v in FAMILIES.values()),'per_lesson':{str(i):dict(collections.Counter(x['mode'] for x in questions if x['lesson']==i)) for i in TARGETS},'generation_checks':CHECKS,'source':'Original, not official Cambridge questions.','notes':'Counts are additions; production deduplication and import mapping required.'}
(ROOT/'questions.json').write_text(json.dumps({'schema_version':'arena-content-package-1','course_id':'maths4u-9231-mechanics','chapter_name':'Equilibrium of a rigid body','syllabus':'9231 §3.2','g_m_s2':10,'questions':questions},ensure_ascii=False,indent=2),encoding='utf-8')
(ROOT/'manifest.json').write_text(json.dumps(manifest,indent=2),encoding='utf-8')
(ROOT.parent/'qa'/'model_cases.json').write_text(json.dumps(qa_cases,ensure_ascii=False,indent=2),encoding='utf-8')
review=['# Question bank — original 9231 §3.2 practice','Not an official Cambridge question paper. Exact answers and authored marking guidance.']
for lesson in TARGETS:
    review.append(f'\n# Lesson {lesson} — {SLUGS[lesson-1]}')
    for x in [x for x in questions if x['lesson']==lesson]:
        review.append(f"\n## {x['id']} · {x['mode']} · {x['skill']}\n\n{x['prompt_md']}")
        if x['mode']=='MC':review.append('\n'.join(f'{chr(65+i)}. {o}' for i,o in enumerate(x['options_md']))+'\n\n**Answer:** '+x['answer']['display']+'\n\n'+x['solution_md'])
        elif x['mode']=='SHORT':review.append('**Answer:** '+x['answer']['display']+'\n\n'+x['solution_md'])
        else:
            review.append('\n'.join(f"({chr(97+i)}) {pp['prompt_md']} [{pp['marks']}]" for i,pp in enumerate(x['parts'])))
            review.append('**Solutions:**\n\n'+x['solution_md'])
            review.append('**Authored mark scheme:**\n\n'+'\n'.join(f"({chr(97+i)}) {'; '.join(mm['code']+' '+mm['criterion'] for mm in pp['mark_scheme'])}" for i,pp in enumerate(x['parts'])))
(ROOT/'bank_review.md').write_text('\n\n'.join(review),encoding='utf-8')
print(json.dumps(manifest,indent=2))
