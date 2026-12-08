from pathlib import Path
import json, math, random, collections, shutil, hashlib
import sympy as S
R=S.Rational; t,x,v,u,e,k,m,g=S.symbols('t x v u e k m g',real=True)
OUT=Path('/mnt/data'); WORK=OUT/'_lm_work'
def sx(z): return S.sympify(z)
def raw(z): return S.latex(sx(z)).replace(r'\log',r'\ln').replace(r'\operatorname{atan}',r'\tan^{-1}').replace(r'\operatorname{atan2}',r'\operatorname{atan2}')
def tex(z): return '$'+raw(z)+'$'
def write(p,s): p.parent.mkdir(parents=True,exist_ok=True); p.write_text(s,encoding='utf8')
def dump(p,o): write(p,json.dumps(o,ensure_ascii=False,indent=2)+'\n')
def ans(z,unit='',exact=False,domain=None):
    if isinstance(z,dict): return z
    z=sx(z); numeric=not z.free_symbols
    a={'type':'numeric' if numeric else 'symbolic','display':tex(z)+((' '+unit) if unit else ''),'expression':str(z),'unit':unit,'exact_required':exact}
    if numeric:
        f=float(z.evalf()); assert math.isfinite(f),z
        a.update(numeric_value=f,rounding={'kind':'decimal_places' if unit=='degrees' else 'significant_figures','digits':1 if unit=='degrees' else 3},approx_display=(f'{f:.1f}' if unit=='degrees' else f'{f:.3g}')+(' '+unit if unit else ''))
    if numeric and unit=='degrees' and not exact:a['display']=f'{f:.1f}°'
    if domain:a['domain']=domain
    return a
def txt(z):return {'type':'manual','display':z,'exact_required':True,'grading':'self-mark against the worked solution'}
def P(q,z,unit,method,working,marks=2,exact=False,domain=None,distractors=None):
    a=ans(z,unit,exact,domain); result=a['display'];
    if a.get('type')=='numeric' and exact: q+=' Give an exact answer.'
    if a.get('type')=='numeric' and not exact and a.get('unit')!='degrees' and not sx(z).is_Integer:
        result+=' (approximately '+a['approx_display']+')'
    sol=working+'\n\n**Answer:** '+result
    if marks==1: ms=[{'code':'B1','marks':1,'criterion':result}]
    else:
        ms=[{'code':'M1','marks':1,'criterion':method}]
        if marks>2: ms.append({'code':'A'+str(marks-2),'marks':marks-2,'criterion':working})
        ms.append({'code':'A1','marks':1,'criterion':result})
    d={'prompt_md':q,'answer':a,'hint_md':method,'solution_md':sol,'marks':marks,'mark_scheme':ms}
    if distractors:d['distractors']=[ans(z,unit,exact)['display'] for z in distractors]
    return d

def proof(q,answer,steps):
    # steps are actual independent marking points; no automatic credit for an answer-given proof
    return {'prompt_md':q,'answer':txt(answer),'hint_md':steps[0][1],'solution_md':'\n\n'.join(c for _,c in steps)+'\n\n'+answer,'marks':len(steps),'mark_scheme':[{'code':code,'marks':1,'criterion':s} for code,s in steps]}

def num(z,unit=''):return tex(z)+(' '+unit if unit else '')
def expr_eq(lhs,rhs):return '$'+lhs+'='+raw(rhs)+'$'
def exact_expr(q,z,method,working,domain='t >= 0',marks=3): return P(q,z,'',method,working,marks,True,domain)
# A family returns a fresh self-contained situation and ordered parts. j is a parameter variant.
LM=[]; MO=[]
def family(target,lesson,skill,title,concept,fn,cross=None):target.append(dict(lesson=lesson,skill=skill,title=title,concept=concept,fn=fn,cross_topic=cross))
# ---- LINEAR MOTION: 24 original model families ----
def L1(j):
    A=j+2; B=j%3+2; C=j%4+1; M=j%3+2; d=j%3+1
    X=A*t**3-B*t**2+C*t; V=S.diff(X,t); a=S.diff(V,t)
    return f'A particle of mass {M} kg moves on a straight line. Its displacement from O at time $t$ seconds is $x={raw(X)}$ m, for $t\\geq0$.',[
      exact_expr('Find $v(t)$.',V,'Differentiate displacement.','Differentiate each term: '+expr_eq('v',V)+'.'),
      P(f'Find the signed acceleration at $t={d}$.',a.subs(t,d),'m/s²','Differentiate velocity.','Use '+expr_eq('a',a)+' and substitute the given time.'),
      P(f'Find the signed resultant force at $t={d+1}$.',M*a.subs(t,d+1),'N','Apply Newton’s second law.','Use '+expr_eq('F',M*a)+' and evaluate at the requested time.'),
      P(f'Find the displacement from O at $t={d+2}$.',X.subs(t,d+2),'m','Use the given position function.','Substitute into '+expr_eq('x',X)+'.')]
family(LM,1,'kinematic_derivatives','Position, velocity and force',('Which quantity is the derivative of signed velocity?','Acceleration',['Speed','Displacement','Momentum']),L1)
def L2(j):
    U=j+3; h=j%4+2; a=-R(U,h); V=U+a*t; X=U*t+a*t*t/2; T=h+1
    return f'A particle moves on a straight line with signed velocity $v={raw(V)}$ m/s for $0\\leq t\\leq {T}$. It starts at O.',[
      P('Find the time at which it changes direction.',h,'s','Solve $v=0$ and check the sign change.','The velocity decreases through zero at '+num(h,'s')+'.'),
      P(f'Find its displacement at $t={T}$.',X.subs(t,T),'m','Integrate the signed velocity.','The displacement is '+expr_eq('x(t)',X)+'. Evaluate at the given time.'),
      P(f'Find the total distance travelled in the first {T} s.',2*X.subs(t,h)-X.subs(t,T),'m','Split the integral at the reversal.','The outward distance is '+tex(X.subs(t,h))+'; the return distance is '+tex(X.subs(t,h)-X.subs(t,T))+'. Add both.'),
      P(f'Find its speed at $t={T}$.',abs(V.subs(t,T)),'m/s','Use the magnitude of velocity.','The signed velocity is '+tex(V.subs(t,T))+', so take its absolute value.')]
family(LM,1,'distance_reversal','Signed distance and reversal',('A negative area on a velocity-time graph contributes what to total distance?','Its positive magnitude',['A negative distance','Zero distance','Its squared value']),L2)
def L3(j):
    A=j+2; B=j%4+2; C=j%3+1; V=C+A*t-B*t*t/2; X=C*t+A*t*t/2-B*t**3/6; tm=R(A,B)
    return f'A particle passes O at $t=0$ with velocity {C} m/s. Its signed acceleration is $a={raw(A-B*t)}$ m/s². The motion is observed for $0\\leq t\\leq {raw(2*tm)}$.',[
      exact_expr('Find $v(t)$.',V,'Integrate acceleration and apply $v(0)$.','Integrating gives '+expr_eq('v',V)+'.',domain=f'0 <= t <= {2*tm}'),
      exact_expr('Find $x(t)$.',X,'Integrate velocity with $x(0)=0$.','Integrating again gives '+expr_eq('x',X)+'.',domain=f'0 <= t <= {2*tm}'),
      P('Find the time at which speed is greatest.',tm,'s','Solve $a=0$ and compare endpoints.','Velocity is positive on the observation interval and acceleration changes from positive to negative at '+tex(tm)+'.'),
      P('Find the greatest speed in the interval.',V.subs(t,tm),'m/s','Evaluate velocity at its maximum.','Use '+expr_eq('v',V)+' at '+expr_eq('t',tm)+'.')]
family(LM,1,'maximum_speed','Maximum speed and force balance',('When does a differentiable positive velocity have a strict local maximum?','Acceleration changes from positive to negative',['Velocity becomes zero','Displacement becomes zero','Acceleration changes from negative to positive']),L3)
def L4(j):
    M=j%3+2; A=j+3; B=j%4+1; U=j%4+2; d=j%3+1; F=M*(A+B*t*t); V=U+A*t+B*t**3/3; X=U*t+A*t*t/2+B*t**4/12
    return f'A particle of mass {M} kg passes O with velocity {U} m/s at $t=0$. The signed resultant force is $F={raw(F)}$ N.',[
      exact_expr('Find the acceleration as a function of time.',A+B*t*t,'Divide resultant force by mass.','Newton’s second law gives '+expr_eq('a',A+B*t*t)+'.',marks=2),
      exact_expr('Find the velocity as a function of time.',V,'Integrate $F/m$.','Use $v(0)='+str(U)+'$ to obtain '+expr_eq('v',V)+'.'),
      exact_expr('Find its displacement from O.',X,'Integrate $v(t)$ and use $x(0)=0$.','Integrate term by term: '+expr_eq('x',X)+'.'),
      P(f'Find the distance travelled in the first {d} s.',X.subs(t,d),'m','Velocity is positive; evaluate displacement.','Since every term of the velocity is non-negative, distance equals displacement at the given time.')]
family(LM,2,'polynomial_force','Polynomial driving force',('If resultant force depends on time, which starting equation is usually most direct for finding velocity?','$m\\,dv/dt=F(t)$',['$mv=F(t)$','$m\\,dx/dt=F(t)$','$v=F(t)t$']),L4)
def L5(j):
    M=j%3+1; A=j+2; b=j%4+1; U=j%3+1; V=U+R(A,b)*(1-S.exp(-b*t)); X=(U+R(A,b))*t+R(A,b*b)*(S.exp(-b*t)-1); d=j%3+1
    return f'A particle of mass {M} kg moves from O with speed {U} m/s at $t=0$. Its forward resultant force is ${M*A}e^{{-{b}t}}$ N.',[
      exact_expr('Find $v(t)$.',V,'Integrate the exponential acceleration.','Use $a='+str(A)+'e^{-'+str(b)+'t}$ and the initial condition: '+expr_eq('v',V)+'.'),
      exact_expr('Find $x(t)$.',X,'Integrate the velocity and fix the constant.','Use $x(0)=0$: '+expr_eq('x',X)+'.'),
      P('Find the limiting speed.',U+R(A,b),'m/s','Take the limit as $t\\to\\infty$.','The exponential term tends to zero.'),
      P(f'Find the displacement after {d} s.',X.subs(t,d),'m','Substitute into the displacement function.','Evaluate '+expr_eq('x',X)+' at the requested time.')]
family(LM,2,'exponential_force','Exponentially decreasing drive',('An acceleration tends to zero. Does this alone prove that velocity approaches a finite limit?','No; the accumulated integral must converge.',['Yes, always.','Yes, the limit is zero.','No; velocity must diverge.']),L5)
def L6(j):
    A=j+2; b=j%3+1; U=2*A; M=j%3+1; V=U+R(A,b)*(1-S.cos(b*t)); X=(U+R(A,b))*t-R(A,b*b)*S.sin(b*t); T=S.pi/b
    return f'A particle of mass {M} kg has signed acceleration $a={A}\\sin({b}t)$ m/s² and passes O with velocity {U} m/s at $t=0$.',[
      exact_expr('Find $v(t)$.',V,'Integrate sine and use $v(0)$.','The antiderivative of sine is negative cosine divided by the angular coefficient. '+expr_eq('v',V)+'.'),
      exact_expr('Find the displacement $x(t)$.',X,'Integrate velocity.','Use $x(0)=0$ to obtain '+expr_eq('x',X)+'.'),
      P('Find the first positive time at which the velocity is greatest.',T,'s','Cosine is smallest at angle $\\pi$.','The first maximum is at '+expr_eq('bt',S.pi)+'.',exact=True),
      P('Find the greatest velocity.',U+2*R(A,b),'m/s','Use the minimum of cosine.','Put $\\cos(bt)=-1$ in '+expr_eq('v',V)+'.')]
family(LM,2,'trig_force','Trigonometric acceleration',('Which integral is correct?','$\\int\\sin(kt)\\,dt=-\\cos(kt)/k+C$',['$\\cos(kt)/k+C$','$-k\\cos(kt)+C$','$\\sin(kt)/k+C$']),L6)
def L7(j):
    U=j+3; K=j%4+1; M=j%3+1; d=j%3+2; V2=U*U+K*x*x
    return f'A particle of mass {M} kg passes O with velocity {U} m/s. Its resultant force at displacement $x\\geq0$ is ${M*K}x$ N in the positive direction.',[
      exact_expr('Find $v^2$ in terms of $x$.',V2,'Use $mv\\,dv/dx=F(x)$ and integrate.','$v\\,dv= '+str(K)+'x\\,dx$; integrating and using $v(0)$ gives '+expr_eq('v^2',V2)+'.',domain='x >= 0'),
      P(f'Find the speed at $x={d}$.',S.sqrt(V2.subs(x,d)),'m/s','Take the non-negative square root.','Evaluate '+expr_eq('v^2',V2)+' at the given position.'),
      P(f'Find the work done by the resultant force from O to $x={d}$.',R(M*K*d*d,2),'J','Integrate the force over displacement.','The work is $\\int_0^{'+str(d)+'}'+str(M*K)+'x\\,dx$.'),
      P(f'Find the acceleration at $x={d+1}$.',K*(d+1),'m/s²','Use $a=F/m$.','The signed acceleration is '+expr_eq('a',K*x)+'.')]
family(LM,3,'position_force','Position-dependent force and energy',('Which acceleration form is appropriate when force is given as a function of position and speed is required?','$v\\,dv/dx$',['$dv/dx$','$dx/dv$','$v\\,dv/dt$']),L7)
def L8(j):
    U=j+4; K=j%4+2; M=j%3+1; V2=U*U-K*x*x; turn=U/S.sqrt(K); d=R(1,2)*turn
    return f'A particle of mass {M} kg moves along the positive $x$-axis from O with speed {U} m/s. The signed force is $F=-{M*K}x$ N.',[
      exact_expr('Derive $v^2$ as a function of displacement.',V2,'Integrate $v\\,dv/dx=-'+str(K)+'x$.','Using the launch condition gives '+expr_eq('v^2',V2)+'.',domain='outward branch, 0 <= x <= '+str(turn)),
      P('Find the greatest displacement reached before its first return.',turn,'m','Set $v^2=0$ and choose the positive root.','Solve '+expr_eq('0',V2)+'. The positive root is the first turning point.'),
      P('Find the speed at half this greatest displacement.',S.sqrt(3)*U/2,'m/s','Substitute half the turning displacement.','At $x=x_{max}/2$, $v^2=u^2-u^2/4$.'),
      P('Find the signed acceleration at the turning point.',-K*turn,'m/s²','Acceleration need not vanish at rest.','Use $a=-'+str(K)+'x$ at the first turning position.')]
family(LM,3,'physical_branch','Restoring force and first turning point',('At a turning point where $v=0$ and the force points back towards the origin, which is true?','Acceleration may be non-zero.',['The force must be zero.','The positive velocity root describes the return.','Kinetic energy is negative.']),L8)
def L9(j):
    A=j+2; U=2*A+3; K=j%3+1; d=j%3+1; V2=U*U-2*A*(1-S.exp(-K*x))/K
    return f'A particle of unit mass travels to the right from O with speed {U} m/s. A resistive force of magnitude ${A}e^{{-{K}x}}$ N acts while it moves to the right, where $x$ is measured from O.',[
      exact_expr('Find $v^2(x)$.',V2,'Integrate $v\\,dv/dx=-Ae^{-Kx}$.','Use $x=0,v='+str(U)+'$ to obtain '+expr_eq('v^2',V2)+'.',domain='x >= 0, v > 0'),
      P(f'Find the speed at $x={d}$.',S.sqrt(V2.subs(x,d)),'m/s','Use the positive branch.','Substitute into the expression for squared speed.'),
      P('Find the limiting speed as displacement increases without bound.',S.sqrt(U*U-R(2*A,K)),'m/s','Let the exponential tend to zero.','The limiting squared speed is '+tex(U*U-R(2*A,K))+'.'),
      P('Find the total work done against resistance as $x$ tends to infinity.',R(A,K),'J','Integrate the magnitude of the resistance.','Evaluate $\\int_0^\\infty '+str(A)+'e^{-'+str(K)+'x}\\,dx$ using the exponential antiderivative.')]
family(LM,3,'position_exponential','Finite work against variable resistance',('If $v^2(x)$ tends to a strictly positive constant, what does that imply on the outward branch?','Speed tends to its positive square root.',['The particle must stop at finite x.','Velocity becomes negative.','Distance is necessarily bounded.']),L9)
def L10(j):
    U=j+4; b=R(j%4+1,2); M=j%3+1; V=U*S.exp(-b*t); X=U/b*(1-S.exp(-b*t)); q=R(1,j%3+2)
    return f'A particle of mass {M} kg starts at O with speed {U} m/s on a smooth horizontal line. Resistance is ${raw(M*b)}v$ N, opposing motion.',[
      exact_expr('Solve for $v(t)$.',V,'Separate $dv/v=-k\\,dt$.','Integrate to get $\\ln(v/u)=-'+raw(b)+'t$, hence '+expr_eq('v',V)+'.'),
      exact_expr('Find $x(t)$.',X,'Integrate velocity using $x(0)=0$.','This yields '+expr_eq('x',X)+'.'),
      P('Find the limiting displacement.',U/b,'m','Take the limit of $x(t)$.','The exponential tends to zero, so the limiting distance is $u/k$.'),
      P(f'Find the time when the speed is ${raw(q)}$ of its initial value.',-S.log(q)/b,'s','Solve the exponential equation.','Use $e^{-kt}='+raw(q)+'$, then take logarithms.')]
family(LM,4,'linear_drag','Linear drag and finite limiting distance',('With pure linear resistance and positive initial speed, when is the particle first at rest?','Never at a finite time.',['At the limiting displacement in finite time.','When acceleration is most negative.','At time 1/k.']),L10)
def L11(j):
    U=j+5; c=j%3+2; b=R(j%4+1,2); M=j%3+1; V=(U+R(c,1)/b)*S.exp(-b*t)-R(c,1)/b; ts=S.log(1+b*U/c)/b; X=(U+c/b)*(1-S.exp(-b*t))/b-c*t/b; ds=U/b-c*ts/b
    return f'A particle of mass {M} kg moves from O with speed {U} m/s along a rough horizontal line. Until it first stops, the constant friction is {M*c} N and air resistance is ${raw(M*b)}v$ N. Both oppose motion.',[
      exact_expr('Find its velocity before the first stop.',V,'Separate $dv/(c+bv)=-dt$.','Integrate and apply the initial speed: '+expr_eq('v',V)+'.',domain='0 <= t <= first stop'),
      P('Find the time at which the particle first stops.',ts,'s','Set velocity equal to zero.','Solve $e^{-bt}=c/(c+bu)$ and take logarithms.'),
      P('Find the stopping distance.',ds,'m','Integrate velocity up to the first stop.','Use '+expr_eq('x',X)+' and substitute the stop time; simplification gives $u/b-ct_s/b$.'),
      P('Find the initial acceleration, signed positive along the initial motion.',-c-b*U,'m/s²','Sum the two opposing forces.','At release, $a=-c-bu$.')]
family(LM,4,'friction_linear_drag','Constant friction plus linear drag',('Why must the velocity formula for a moving rough particle be stopped at the first zero of velocity?','The direction or static regime of friction may change.',['Time is then negative.','Mass becomes zero.','The integration constant becomes zero.']),L11)
def L12(j):
    Vt=j+8; b=R(j%4+1,3); U=j%3+1; q=R(1,2); M=j%3+1; Vel=Vt+(U-Vt)*S.exp(-b*t); X=Vt*t+(U-Vt)*(1-S.exp(-b*t))/b
    return f'A particle of mass {M} kg has initial forward velocity {U} m/s at O. A constant force of ${raw(M*b*Vt)}$ N drives it forwards, and the resistance is ${raw(M*b)}v$ N.',[
      exact_expr('Find $v(t)$.',Vel,'Separate $dv/(V-v)=b\\,dt$.','The equation is $dv/dt=b(V-v)$; apply $v(0)=u$ to get '+expr_eq('v',Vel)+'.'),
      exact_expr('Find $x(t)$.',X,'Integrate the velocity.','Apply the initial displacement to get '+expr_eq('x',X)+'.'),
      P('Find the terminal speed.',Vt,'m/s','Set the resultant force to zero.','The limiting balance is $b(V-v)=0$.'),
      P('Find when the speed is halfway between its initial and terminal values.',S.log(2)/b,'s','The difference from terminal speed halves.','The exponential factor is $1/2$, giving $t=\\ln 2/b$.')]
family(LM,4,'driven_linear','Constant drive and linear drag',('When a positive velocity is below the terminal speed in the constant-drive linear-drag model, acceleration is…','positive',['negative','zero','undefined']),L12)
def L13(j):
    U=j+3; b=R(j%4+1,5); M=j%3+1; q=R(1,j%3+2); Vel=U/(1+b*U*t); X=S.log(1+b*U*t)/b
    return f'A particle of mass {M} kg moves from O with speed {U} m/s. It is subject only to quadratic resistance of magnitude ${raw(M*b)}v^2$ N while $v>0$.',[
      exact_expr('Find $v(t)$.',Vel,'Separate $dv/v^2=-b\\,dt$.','Integration gives $1/v=1/u+bt$; rearrange.'),
      exact_expr('Find $x(t)$.',X,'Integrate the reciprocal linear expression.','Using $x(0)=0$, obtain '+expr_eq('x',X)+'.'),
      P(f'Find the distance when speed equals ${raw(q)}$ of initial speed.',-S.log(q)/b,'m','Use $v\\,dv/dx=-bv^2$.','Separate $dv/v=-b\\,dx$, so $x=\\ln(u/v)/b$.'),
      P(f'Find the time when speed equals ${raw(q)}$ of initial speed.',(1/q-1)/(b*U),'s','Solve the reciprocal velocity formula.','Use $1/v-1/u=bt$.')]
family(LM,5,'quadratic_drag','Pure quadratic drag',('With pure quadratic resistance, the total distance as time tends to infinity is…','unbounded',['zero','u/k','always finite']),L13)
def L14(j):
    V=j+6; b=R(10,V*V); q=R(j%3+1,4); z=S.symbols('z',real=True); expr=V*V*(1-S.exp(-2*b*x)); dist=-S.log(1-q*q)/(2*b); sp=S.sqrt(expr.subs(x,j%4+1))
    return f'A particle falls from rest at O. Take downward displacement $x$ positive and $g=10$ m/s². Resistance per unit mass is ${raw(b)}v^2$ m/s², opposing the fall.',[
      proof('Use a separable equation in $v$ and $x$ to derive $v^2(x)$.',expr_eq('v^2',expr),[('B1','$v\\,dv/dx=10-bv^2$ with $b='+raw(b)+'$.'),('M1','Separate $v\\,dv/(10-bv^2)=dx$.'),('A1','Integrate to obtain $-\\ln(10-bv^2)/(2b)=x+C$.'),('M1','Apply $v=0,x=0$ and exponentiate.'),('A1',expr_eq('v^2',expr)+'.')]),
      P('Find the terminal speed.',V,'m/s','Set $10-bv^2=0$.','The positive root is $\\sqrt{10/b}$.'),
      P(f'Find the distance fallen at speed ${raw(q)}$ times terminal speed.',dist,'m','Invert the squared-speed function.','Use $e^{-2bx}=1-q^2$ and take logarithms.'),
      P(f'Find the speed after falling {j%4+1} m.',sp,'m/s','Substitute the displacement.','Take the positive square root of '+expr_eq('v^2',expr)+'.')]
family(LM,5,'quadratic_fall_position','Gravity and quadratic drag: spatial solution',('Which substitution simplifies $\\int v/(g-kv^2)\\,dv$?','$z=g-kv^2$',['$z=g+kv$','$z=v^3$','$z=1/v$']),L14)
def L15(j):
    V=j+6; b=R(10,V*V); U=j%3+2; ts=R(V,10)*S.atan(R(U,V)); H=S.log(1+R(U*U,V*V))/(2*b); d=j%3+1
    return f'A particle is projected vertically upwards from O with speed {U} m/s. Air resistance has magnitude $m({raw(b)})v^2$ N, where $v$ is speed. Take upwards positive and $g=10$ m/s². Consider only the ascent.',[
      proof('Derive an expression for time in terms of upward velocity $v$.','$t=\\frac{'+str(V)+'}{10}(\\tan^{-1}('+raw(R(U,V))+')-\\tan^{-1}(v/'+str(V)+'))$.',[('B1','$dv/dt=-10-bv^2$ on the ascent.'),('M1','Separate $dt=-dv/(10+bv^2)$.'),('A1','Use the inverse-tangent integral with $V^2=10/b$.'),('M1','Apply $t=0,v='+str(U)+'$.'),('A1','Subtract the two inverse tangents, using radians.')]),
      P('Find the time to the highest point.',ts,'s','Set the upward velocity to zero.','The second inverse tangent vanishes.'),
      P('Find the height above O at the highest point.',H,'m','Use $v\\,dv/dx=-10-bv^2$.','Integrate $dx=-v\\,dv/(10+bv^2)$ from $u$ to zero, giving $\\ln(1+u^2/V^2)/(2b)$.'),
      P('Find the initial signed acceleration.',-10-b*U*U,'m/s²','Both weight and drag act down.','Substitute $v=u$ in the ascent equation.')]
family(LM,5,'quadratic_ascent','Quadratic resistance on ascent: inverse tangent',('On an upward positive axis, during ascent with quadratic drag, the acceleration is…','$-g-kv^2$',['$-g+kv^2$','$g-kv^2$','$kv^2$']),L15)
def L16(j):
    V=j+5; b=R(j%4+1,2); U=V+j%4+2; Vel=V+(U-V)*S.exp(-b*t); d=j%3+1
    return f'A particle has initial forward speed {U} m/s. Its resultant acceleration is $a={raw(b)}({V}-v)$ m/s² as long as $v>0$.',[
      exact_expr('Find the speed as a function of time.',Vel,'Separate variables, retaining the correct logarithmic sign.','$v-V>0$ initially, so $\\ln(v-V)=-bt+C$; apply the initial condition.'),
      P('Find the limiting speed.',V,'m/s','Take the limit in the solution.','The exponential term vanishes.'),
      P(f'Find its signed acceleration after {d} s.',b*(V-Vel.subs(t,d)),'m/s²','Substitute the speed in the equation of motion.','Use $a=b(V-v)$; it is negative since $v>V$.'),
      P('Find the time until the excess over the limiting speed is one-quarter of its initial value.',S.log(4)/b,'s','Use the exponential decay of excess speed.','Set $e^{-bt}=1/4$.')]
family(LM,6,'above_terminal','Approach terminal speed from above',('Dividing a separable equation by $V-v$ can lose which solution?','$v=V$ identically',['$v=0$ identically in every model','$t=0$','$x=0$']),L16)
def L17(j):
    U=j+3; Pwr=j+10; M=j%3+1; d=j%4+1; A=R(2*Pwr,M); V2=U*U+A*t; X=2*(V2**R(3,2)-U**3)/(3*A)
    return f'A particle of mass {M} kg moves along a smooth horizontal line with initial speed {U} m/s. The driving force delivers constant power {Pwr} W; there is no resistance.',[
      exact_expr('Find the squared speed as a function of time.',V2,'Use $P=Fv$ and $mv\\,dv/dt=P$.','Integrate $d(v^2)/dt=2P/m$ and apply the initial speed.'),
      P(f'Find its speed at $t={d}$.',S.sqrt(V2.subs(t,d)),'m/s','Use the positive square root.','Substitute into '+expr_eq('v^2',V2)+'.'),
      P(f'Find the distance travelled in the first {d} s.',X.subs(t,d),'m','Integrate $\\sqrt{u^2+At}$.','The displacement from O is '+expr_eq('x',X)+'.'),
      P(f'Find the driving force at $t={d+1}$.',Pwr/S.sqrt(V2.subs(t,d+1)),'N','Use power divided by instantaneous speed.','$F=P/v$, evaluated at the given time.')]
family(LM,6,'constant_power','Constant power without resistance',('Why is $F=P/v$ not a valid finite-force model at rest when $P>0$?','Division by zero.',['Power is negative.','Mass is zero.','Acceleration is necessarily zero.']),L17)
def L18(j):
    M=j%3+1; b=R(j%4+1,3); V=j+5; U=j%3+1; Pwr=M*b*V*V; Y=V*V+(U*U-V*V)*S.exp(-2*b*t)
    return f'A particle of mass {M} kg moves forward with initial speed {U} m/s. A motor delivers constant power ${raw(Pwr)}$ W and resistance is ${raw(M*b)}v$ N.',[
      proof('Derive an expression for $v^2$ as a function of time.',expr_eq('v^2',Y),[('B1','$m\\,dv/dt=P/v-mbv$.'),('M1','Multiply by $v$ and let $y=v^2$, so $dy/dt=2b(V^2-y)$.'),('M1','Separate and integrate $dy/(V^2-y)=2b\\,dt$.'),('A1','Apply $y(0)=u^2$ to obtain '+expr_eq('y',Y)+'.')]),
      P('Find the terminal speed.',V,'m/s','Balance driving force and resistance.','Solve $P/v=mbv$, taking the positive root.'),
      P('Find the time when the difference between terminal squared speed and current squared speed is halved.',S.log(2)/(2*b),'s','Use the exponential in squared speed.','$e^{-2bt}=1/2$.'),
      P('Find the initial acceleration.',Pwr/(M*U)-b*U,'m/s²','Use $a=P/(mv)-bv$.','Evaluate at the initial positive speed.')]
family(LM,6,'power_drag','Constant power with linear resistance',('For constant power opposed by linear resistance $kv$, terminal speed is…','$\\sqrt{P/k}$',['$P/k$','$k/P$','$P/k^2$']),L18)
def L19(j):
    U=j+4; b=R(j%4+1,3); d=j%3+1; q=R(1,2); speed=U*S.exp(-b*d); X=U/b*(1-S.exp(-b*t))
    return f'A particle of mass 1 kg moves along a smooth line from O with speed {U} m/s. Resistance per unit mass is $kv$ m/s². After exactly {d} s its speed is ${raw(speed)}$ m/s.',[
      P('Find $k$.',b,'s⁻¹','Use $v=u e^{-kt}$ and take logarithms.','Rearrange $k=\\ln(u/v)/t$ using the given measurement.',exact=True),
      P('Find the time at which its speed is half the initial speed.',S.log(2)/b,'s','Use the recovered exponential decay rate.','Set $e^{-kt}=1/2$.'),
      P('Find the limiting distance from O.',U/b,'m','Integrate the exponential to infinity.','The limiting displacement is $u/k$.'),
      P(f'Find its distance from O after {d+1} s.',X.subs(t,d+1),'m','Integrate the velocity.','Use '+expr_eq('x',X)+' at the specified time.')]
family(LM,7,'inverse_drag','Recover a resistance coefficient',('For exponential velocity decay, a graph of $\\ln v$ against time has gradient…','minus the decay constant',['the initial velocity','the terminal distance','the mass']),L19)
def L20(j):
    U=j+4; A=j%3+2; B=j%4+1; M=j%3+1; tm=R(A,B); V2=U*U+2*A*x-B*x*x; xm=(A+S.sqrt(A*A+B*U*U))/B
    return f'A particle of mass {M} kg is launched from O with speed {U} m/s along the positive $x$-axis. The resultant force is $F={raw(M*(A-B*x))}$ N.',[
      exact_expr('Find $v^2(x)$ on the outward branch.',V2,'Integrate $v\\,dv/dx=A-Bx$.','Use $v(0)=u$ to obtain '+expr_eq('v^2',V2)+'.',domain='0 <= x <= first turning position'),
      P('Find the displacement at maximum outward speed.',tm,'m','Set acceleration to zero and verify the sign change.','$a=A-Bx$ changes from positive to negative.'),
      P('Find this maximum speed.',S.sqrt(V2.subs(x,tm)),'m/s','Evaluate the squared-speed maximum.','Substitute $x=A/B$ and take the positive square root.'),
      P('Find the greatest outward displacement.',xm,'m','Solve $v^2=0$ and choose the positive root.','Solve '+expr_eq('0',V2)+'. The other root is negative and not on the outward branch.')]
family(LM,7,'inverse_position_max','Maximum speed versus maximum displacement',('At an interior maximum of positive speed, which equation should be used to locate it?','Resultant force equals zero, with a sign-change check.',['Velocity equals zero.','Position equals zero.','Kinetic energy equals zero.']),L20)
def L21(j):
    U=j+4; b=j%4+1; A=j%3+2; M=j%3+1; V=U-b*x; X=U/b*(1-S.exp(-b*t)); d=j%3+1
    return f'A particle of mass {M} kg is moving on the positive $x$-axis. It passes O at $t=0$ with speed {U} m/s. The signed resultant force is $F=-{M*b}({U}-{b}x)$ N on $0\\leq x<{raw(R(U,b))}$.',[
      proof('Show that $v='+raw(V)+'$ on the forward branch.','The positive velocity branch is '+expr_eq('v',V)+'.',[('B1','$v\\,dv/dx=-b(u-bx)$.'),('M1','Integrate both sides with initial speed $u$.'),('A1','$v^2=(u-bx)^2$.'),('A1','Choose $v=u-bx>0$ for the specified interval.')]),
      exact_expr('Find $x(t)$.',X,'Solve $dx/dt=u-bx$ by separation.','Using $x(0)=0$ gives '+expr_eq('x',X)+'.'),
      P('Find the limiting displacement.',R(U,b),'m','Take the limit as time tends to infinity.','The exponential is positive for finite time and tends to zero.'),
      P(f'Find the speed after {d} s.',U*S.exp(-b*d),'m/s','Use $v=u-bx(t)$.','Substitution simplifies to $u e^{-bt}$.')]
family(LM,7,'asymptotic_position','Finite limiting position: prove non-attainment',('If $x=L(1-e^{-kt})$ with $k,L>0$, which statement is true for finite $t\\geq0$?','$x<L$',['$x=L$ once $t=1/k$','$x>L$ eventually','$v=0$ at $t=0$']),L21)
def L22(j):
    U=j%3+2; A=j+3; B=j%3+1; M=j%3+1; T=R(1,1); V=U+A*T-B*T*T/2; H=U*T+A*T*T/2-B*T**3/6
    return f'A particle of mass {M} kg is launched vertically upwards at {U} m/s from O. For the first 1 s its upward resultant acceleration is $a={A}-{B}t$ m/s². At $t=1$ the drive ceases and only gravity acts. Take $g=10$ m/s².',[
      P('Find its speed at the end of the driven stage.',V,'m/s','Integrate acceleration over the first second.','$v=u+At-Bt^2/2$ at $t=1$.'),
      P('Find its height at the end of the driven stage.',H,'m','Integrate the velocity over the first second.','$h=ut+At^2/2-Bt^3/6$ at $t=1$.'),
      P('Find the greatest height above O.',H+V*V/20,'m','Add the height gained in the gravity-only stage.','At drive cessation $v>0$; the additional height is $v^2/(2g)$.'),
      P('Find the total time from launch to the highest point.',1+V/10,'s','Add the time in both stages.','After cutoff, time to rest is $v/g$.')]
family(LM,8,'drive_cutoff','Variable drive followed by free flight',('At a finite change of resultant force without an impulse, which quantity is continuous?','Velocity',['Acceleration must be continuous','Force must be continuous','Power must be continuous']),L22,'3.1')
def L23(j):
    U=j+4; b=R(j%4+1,3); M=j%3+1; T=j%3+1; Vel=U*S.exp(-b*T); X=U/b*(1-S.exp(-b*T)); c=j%4+2
    return f'A particle of mass {M} kg moves from O with initial speed {U} m/s. For {T} s it is subject only to linear resistance ${raw(M*b)}v$ N. At that instant the resistance is replaced by a constant opposing force {M*c} N until it first stops.',[
      P('Find its speed when the resistance changes.',Vel,'m/s','Solve the linear drag equation.','Use $v=u e^{-bt}$ at the switch.'),
      P('Find its distance from O when the resistance changes.',X,'m','Integrate the exponential speed.','Use $x=u(1-e^{-bt})/b$.'),
      P('Find the total time from O to the first stop.',T+Vel/c,'s','Use constant deceleration after the switch.','The additional time is $v/c$.'),
      P('Find the total stopping distance.',X+Vel*Vel/(2*c),'m','Add the displacement of both stages.','The second-stage distance is $v^2/(2c)$.')]
family(LM,8,'drag_switch','Change from drag to constant braking',('When a model changes at time $T$, how should the second-stage initial velocity be chosen?','Use the first-stage velocity at $T$.',['Always zero','Use the original velocity','Use the terminal velocity']),L23)
def L24(j):
    U=j+5; b=R(j%4+1,3); M=j%3+1; Vt=j+8; A=b*Vt; Vel=Vt+(U-Vt)*S.exp(-b*t); d=j%3+1; Vd=Vel.subs(t,d); X=Vt*d+(U-Vt)*(1-S.exp(-b*d))/b
    return f'A particle of mass {M} kg passes O with speed {U} m/s. It is driven by constant force ${raw(M*A)}$ N against linear drag ${raw(M*b)}v$ N for {d} s. The drive is then switched off, leaving only linear drag.',[
      P('Find its speed at the switch.',Vd,'m/s','Solve the driven linear-drag equation.','During the first stage '+expr_eq('v',Vel)+'. Evaluate at the switch.'),
      P('Find the displacement at the switch.',X,'m','Integrate the driven velocity.','Use $x=Vt+(u-V)(1-e^{-bt})/b$ for the first stage.'),
      P('Find the additional limiting distance after the switch.',Vd/b,'m','Use the speed at cutoff as new initial speed.','For pure linear drag the additional limiting displacement is $v_{switch}/b$.'),
      P('Find the limiting distance from O.',X+Vd/b,'m','Combine the two distances.','Add the driven displacement and the limiting displacement after cutoff.')]
family(LM,8,'drive_to_drag','Drive followed by asymptotic braking',('Does the particle with positive speed and pure linear drag after cutoff ever reach its limiting position?','No, not at a finite time.',['Yes, at cutoff.','Yes, when acceleration is most negative.','Yes, after exactly one decay time.']),L24)
# Additional high-priority modelling families, deliberately not only polynomial variants.
def L25(j):
    V=j+6; b=R(j%4+1,5); U=R(V,3); q=R(3,4); A=b*V*V; c=(V+U)/(V-U); Y=V*(c*S.exp(2*b*V*t)-1)/(c*S.exp(2*b*V*t)+1); time=S.log((1+q)/(1-q)/c)/(2*b*V)
    return f'A particle moves forward with initial speed ${raw(U)}$ m/s. Its acceleration is $a={raw(A)}-{raw(b)}v^2$ m/s². Assume the forward model is valid throughout.',[
      proof('Separate the variables and derive $v(t)$ using partial fractions.',expr_eq('v',Y),[('B1','$dv/dt=b(V^2-v^2)$, where $V='+str(V)+'$.'),('M1','$1/(V^2-v^2)=(1/(V-v)+1/(V+v))/(2V)$.'),('A1','Integrate to get $\\ln((V+v)/(V-v))/(2bV)=t+C$.'),('M1','Use $v(0)=V/3$, hence $(V+u)/(V-u)=2$; exponentiate.'),('A1',expr_eq('v',Y)+'.')]),
      P('Find the terminal speed.',V,'m/s','Balance the acceleration equation.','The positive equilibrium is $V=\\sqrt{A/b}$.'),
      P('Find the time to reach three-quarters of terminal speed.',time,'s','Use the logarithmic relation.','At $v=3V/4$, $(V+v)/(V-v)=7$. Hence $t=\\ln(7/2)/(2bV)$.'),
      P('Find the initial acceleration.',A-b*U*U,'m/s²','Substitute initial speed into the model.','Use $a=A-bu^2$.')]
family(LM,5,'quadratic_partial_fractions','Driven quadratic drag: partial fractions',('Which identity decomposes $1/(V^2-v^2)$?','$\\frac1{2V}(\\frac1{V-v}+\\frac1{V+v})$',['$\\frac1{V-v}-\\frac1{V+v}$','$\\frac1{V^2}+\\frac1{v^2}$','$\\frac1{2V}(\\frac1{V-v}-\\frac1{V+v})$']),L25)
def L26(j):
    U=j+3; B=j%4+1; M=j%3+1; d=j%4+2; Y=U*U+2*B*(1-1/(x+1)); # sympy numerator exact
    return f'A particle of mass {M} kg passes O with speed {U} m/s. It experiences a forward resultant force $F={M*B}/(1+x)^2$ N for $x\\geq0$.',[
      exact_expr('Find $v^2$ in terms of $x$.',Y,'Integrate $v\\,dv/dx=B/(1+x)^2$.','Use the antiderivative $-B/(1+x)$ and the initial condition: '+expr_eq('v^2',Y)+'.',domain='x >= 0'),
      P(f'Find the speed at displacement {d} m.',S.sqrt(Y.subs(x,d)),'m/s','Evaluate the squared-speed expression.','Use the positive root.'),
      P('Find the limiting speed as $x$ increases without bound.',S.sqrt(U*U+2*B),'m/s','Take the limit of the reciprocal term.','The term $1/(1+x)$ tends to zero.'),
      P(f'Find the work done by the resultant force up to $x={d}$.',R(M*B*d,d+1),'J','Integrate the force.','The work is $mB[1-1/(1+x)]$ evaluated at the given position.')]
family(LM,3,'inverse_square_force','Inverse-square position force',('Which antiderivative is correct?','$\\int(1+x)^{-2}dx=-(1+x)^{-1}+C$',['$\\ln(1+x)+C$','$(1+x)^{-1}+C$','$-2(1+x)^{-3}+C$']),L26)
def L27(j):
    U=j+3; A=j%4+2; B=j%3+1; M=j%3+1; d=j%3+1; V=U+R(A,B*B)*(1-(1+B*t)*S.exp(-B*t)); X=U*t+R(A,B*B)*(t-2/R(B,1)+(t+R(2,B))*S.exp(-B*t))
    return f'A particle of mass {M} kg passes O at $t=0$ with velocity {U} m/s. Its forward resultant force is ${M*A}t e^{{-{B}t}}$ N.',[
      exact_expr('Find $v(t)$.',V,'Integrate $t e^{-bt}$ by parts.','Use $\\int t e^{-bt}dt=-(bt+1)e^{-bt}/b^2+C$ and apply $v(0)=u$.'),
      exact_expr('Find $x(t)$.',X,'Integrate the velocity, using parts again.','Integrate $(1+bt)e^{-bt}$ to $-(t+2/b)e^{-bt}$ and set $x(0)=0$.'),
      P('Find the limiting speed.',U+R(A,B*B),'m/s','Use $t e^{-bt}\\to0$.','The exponential contribution vanishes at infinity.'),
      P(f'Find the signed acceleration at $t={d}$.',A*d*S.exp(-B*d),'m/s²','Divide force by mass.','Substitute into $a=At e^{-bt}$.')]
family(LM,2,'parts_force','Force requiring integration by parts',('For positive $b$, what is the limit of $te^{-bt}$ as $t$ tends to infinity?','0',['1','b','infinity']),L27)
def L28(j):
    U=j+6; c=j%4+1; M=j%3+1; b=R(j%3+1,4); V=U-b*x; # model inverse log with friction quadratic
    d=S.log(1+b*U*U/c)/(2*b); ts=S.atan(U*S.sqrt(b/c))/S.sqrt(b*c)
    return f'A particle of mass {M} kg is launched along a rough horizontal line with speed {U} m/s. Until its first stop, the opposing resultant force has magnitude ${raw(M*c)}+{raw(M*b)}v^2$ N.',[
      proof('Derive a formula for the stopping distance in terms of the given constants.',tex(d)+' m',[('B1','$v\\,dv/dx=-(c+bv^2)$.'),('M1','Separate and integrate from $v=u$ to zero, using substitution $z=c+bv^2$.'),('A1','$s=\\ln(1+bu^2/c)/(2b)$.'),('A1','Substitute the given values to obtain '+tex(d)+'.')]),
      P('Find the stopping time.',ts,'s','Use $dv/dt=-(c+bv^2)$ and the inverse tangent integral.','Integrate $dt=-dv/(c+bv^2)$ from $u$ to zero.'),
      P('Find the initial deceleration.',c+b*U*U,'m/s²','Use the magnitude of initial acceleration.','Substitute the initial speed.'),
      P('Find the stopping distance.',d,'m','Use the energy-like spatial integral.','Integrate $dx=-v\\,dv/(c+bv^2)$ between the speed limits.')]
# avoid repeating proof + identical calculation in same exam: proof asks general derivation; part d instead half-speed distance
old=L28
def L28(j):
    stem,parts=old(j); U=j+6;c=j%4+1;b=R(j%3+1,4);z=S.log((c+b*U*U)/(c+b*R(U,2)**2))/(2*b)
    parts[3]=P('Find the distance travelled before the speed first halves.',z,'m','Integrate the spatial equation to $v=u/2$.','The integral gives $\\ln((c+bu^2)/(c+bu^2/4))/(2b)$.');return stem,parts
family(LM,5,'quadratic_constant_resistance','Combined constant and quadratic resistance',('Which integral arises for stopping time with $a=-c-bv^2$, $c,b>0$?','$\\int dv/(c+bv^2)$',['$\\int dv/(c-bv^2)$','$\\int v(c+bv^2)dv$','$\\int (c+bv^2)dv$']),L28)
def L29(j):
    U=j+3; M=j%3+1; A=j%4+1; B=j%3+1; d=j%4+1; V=U+R(A,B)*S.log(1+B*t); X=U*t+R(A,B*B)*((1+B*t)*S.log(1+B*t)-B*t)
    return f'A particle of mass {M} kg moves forward from O with speed {U} m/s. Its resultant force at time $t$ is ${M*A}/(1+{B}t)$ N.',[
      exact_expr('Find $v(t)$.',V,'Integrate the reciprocal linear term.','Using $v(0)=u$ gives '+expr_eq('v',V)+'.'),
      exact_expr('Find $x(t)$.',X,'Integrate the logarithmic velocity by parts or substitution.','Use $\\int \\ln z\\,dz=z\\ln z-z$ and $x(0)=0$.'),
      P(f'Find the speed after {d} s.',V.subs(t,d),'m/s','Evaluate the logarithmic formula.','Substitute the stated time.'),
      P(f'Find the distance travelled in {d} s.',X.subs(t,d),'m','Velocity remains positive.','Evaluate the displacement function.')]
family(LM,2,'rational_time_force','Rational time force and logarithmic velocity',('Can a velocity increase without bound even when positive acceleration tends to zero?','Yes, for example acceleration proportional to $1/(1+t)$.',['No, never.','Only if mass increases.','Only if force is constant.']),L29)
def L30(j):
    V=j+5; b=R(10,V*V); U=2*V; q=R(3,2); c=R(U-V,U+V); T=S.log(c/((q-1)/(q+1)))/(2*b*V); Y=V*(1+c*S.exp(-2*b*V*t))/(1-c*S.exp(-2*b*V*t))
    return f'A particle falls vertically with initial downward speed {U} m/s. Resistance is ${raw(b)}mv^2$ N and $g=10$ m/s². Downward velocity is positive.',[
      proof('Derive $v(t)$ on the branch above terminal speed.',expr_eq('v',Y),[('B1','$dv/dt=b(V^2-v^2)$ with $V='+str(V)+'$.'),('M1','Separate variables; for $v>V$ use $\\ln((v-V)/(v+V))$.'),('A1','$\\ln((v-V)/(v+V))=-2bVt+C$.'),('M1','Apply $u=2V$ to get ratio $1/3$ at $t=0$.'),('A1',expr_eq('v',Y)+'.')]),
      P('Find the terminal speed.',V,'m/s','Use the positive zero of acceleration.','$V=\\sqrt{g/b}$.'),
      P('Find the time to reach one and a half times the terminal speed.',T,'s','Use $(v-V)/(v+V)=1/5$ at the target.','The initial ratio is $1/3$; solve $(1/3)e^{-2bVt}=1/5$.'),
      P('Find the initial signed acceleration.',10-b*U*U,'m/s²','Use the downward equation of motion.','At $u=2V$, drag is four times weight, so $a=-3g$.')]
family(LM,6,'quadratic_above_terminal','Quadratic drag above terminal speed',('A downward speed initially greater than terminal speed under quadratic resistance…','decreases towards terminal speed',['increases without bound','becomes zero in finite time','immediately becomes terminal speed']),L30)
# ---- MOMENTUM ----
def collision(M,N,U,W,E):
    A=(M*U+N*W-N*E*(U-W))/(M+N); B=A+E*(U-W); return S.cancel(A),S.cancel(B)
def ke(M,N,U,W):return (M*U*U+N*W*W)/2
def cwork(M,N,U,W,E,A,B):return f'Take rightwards as positive. Momentum: ${raw(M)}v_A+{raw(N)}v_B={raw(M*U+N*W)}$. Restitution: $v_B-v_A={raw(E*(U-W))}$. Solving gives $v_A={raw(A)},\\ v_B={raw(B)}$.'
def M1(j):
    M=R(j%4+1); N=R(j%3+2); U=R(j+6); W=R(j%3); E=R(j%4+1,5); A,B=collision(M,N,U,W,E); sol=cwork(M,N,U,W,E,A,B)
    return f'Small smooth spheres A and B lie on a smooth horizontal line with A to the left. Their masses are {raw(M)} kg and {raw(N)} kg. Before impact their signed velocities (right positive) are {raw(U)} and {raw(W)} m/s. Restitution is ${raw(E)}$.',[
      P('Find the signed velocity of A after impact.',A,'m/s','Use momentum and restitution.',sol),P('Find the signed velocity of B after impact.',B,'m/s','Solve the two simultaneous equations.',sol),
      P('Find the loss of kinetic energy.',ke(M,N,U,W)-ke(M,N,A,B),'J','Subtract final total KE from initial total KE.',sol+' Then use $\\Delta E=\\tfrac12m_A(u_A^2-v_A^2)+\\tfrac12m_B(u_B^2-v_B^2)$.'),
      P('Find the speed of separation after impact.',B-A,'m/s','Apply Newton’s experimental law.','The speed of approach is $u_A-u_B$; multiply by $e$.')]
family(MO,1,'direct_catchup','Direct impact: same direction',('If A is left of B, what condition means the spheres are approaching?','$u_A>u_B$',['$u_A<u_B$','$u_A=u_B$','$|u_A|=|u_B|$']),M1)
def M2(j):
    M=R(j%4+2); N=R(j%3+1); U=R(j+3); W=-R(j%4+1); E=R(j%3+1,4); A,B=collision(M,N,U,W,E); sol=cwork(M,N,U,W,E,A,B)
    return f'Two small smooth spheres A (left) and B (right), of masses {M} kg and {N} kg, approach each other along a smooth horizontal line with speeds {U} and {-W} m/s respectively. Restitution is ${raw(E)}$. Take rightwards positive.',[
      P('Find their initial total signed momentum.',M*U+N*W,'kg m/s','Use the negative velocity for B.','Momentum is $m_Au_A+m_Bu_B$ with $u_B<0$.'),P('Find the signed velocity of A after collision.',A,'m/s','Use the signed approach speed.',sol),P('Find the signed velocity of B after collision.',B,'m/s','Solve momentum and restitution.',sol),P('Find the loss of kinetic energy.',ke(M,N,U,W)-ke(M,N,A,B),'J','Compare total initial and final kinetic energies.',sol+' Square each velocity and use the corresponding mass.')]
family(MO,1,'direct_headon','Head-on collision with signed velocities',('For a head-on collision, the speed of approach is…','the sum of the two initial speeds',['the difference of the two speed magnitudes','the product of the two speeds','the sum of their signed velocities']),M2)
def M3(j):
    M=R(j%4+2); N=R(j%3+2); U=R(j+4); W=R(0); E=R(j%2); A,B=collision(M,N,U,W,E); sol=cwork(M,N,U,W,E,A,B)
    return f'A sphere of mass {M} kg moves right at {U} m/s towards a stationary sphere of mass {N} kg on a smooth horizontal line. The coefficient of restitution is {E}.',[
      P('Find the signed velocity of the first sphere after impact.',A,'m/s','Apply momentum and the given limiting restitution.',sol),P('Find the signed velocity of the second sphere after impact.',B,'m/s','Solve the same two equations.',sol),P('Find the total kinetic energy after impact.',ke(M,N,A,B),'J','Use the final speeds of both spheres.',sol+' Then use $E=\\tfrac12m_Av_A^2+\\tfrac12m_Bv_B^2$.'),P('Find the proportion of initial kinetic energy lost.',S.cancel((ke(M,N,U,W)-ke(M,N,A,B))/ke(M,N,U,W)),'','Divide energy loss by initial KE.','Use $1-E_{after}/E_{before}$ with the final velocities above.')]
family(MO,1,'elastic_inelastic','Perfectly elastic and zero restitution',('When $e=0$ in a smooth oblique impact, which statement is necessarily true?','Normal velocities agree immediately after impact.',['The spheres permanently stick together.','Both complete velocity vectors vanish.','Kinetic energy is always conserved.']),M3)
def M4(j):
    K=R(j%4+2); U=R(j+4); M=R(j%3+1); N=K*M; A,B=collision(M,N,U,R(0),e); q=R(1,K)
    return f'A small sphere of mass {M} kg strikes a stationary smooth sphere of mass {N} kg directly on a smooth horizontal line. Its initial velocity is {U} m/s to the right. Let $e$ be the coefficient of restitution.',[
      P('Find the signed final velocity of the incident sphere in terms of $e$.',A,'m/s','Use momentum and restitution.',cwork(M,N,U,0,e,A,B),3,True,'0 <= e <= 1'),P('Find the signed final velocity of the target sphere in terms of $e$.',B,'m/s','Eliminate the other velocity.',cwork(M,N,U,0,e,A,B),3,True,'0 <= e <= 1'),P('Find the value of $e$ for which the incident sphere comes to rest.',q,'','Set its final velocity to zero.','The numerator of $v_A$ vanishes, hence $e=m_A/m_B$.',exact=True),proof('State and justify the range of $e$ for which the incident sphere reverses.','$'+raw(q)+'<e\\leq1$.',[('M1','Require $v_A<0$ with positive denominator.'),('A1','Solve the numerator inequality and intersect with $0\\leq e\\leq1$.')])]
family(MO,2,'reversal_range','Parameter range for reversal',('A mass $m$ collides with stationary mass $km$. It reverses if…','$ke>1$',['$ke<1$','$k=e$','$e=0$']),M4)
def M5(j):
    M=R(j%4+1);N=R(j%3+2); U=R(j+5); W=R(0); E=R(j%4+1,5); A,B=collision(M,N,U,W,E); loss=ke(M,N,U,W)-ke(M,N,A,B)
    return f'Sphere A of mass {M} kg strikes a stationary sphere B of mass {N} kg directly with speed {U} m/s. The measured signed velocity of B immediately afterwards is ${raw(B)}$ m/s, right positive.',[
      P('Find the signed velocity of A immediately after impact.',A,'m/s','Use momentum with the measured final velocity.','$v_A=(m_Au-m_Bv_B)/m_A$.'),P('Find the coefficient of restitution.',E,'','Use the ratio of separation to approach.','$e=(v_B-v_A)/u$.',exact=True),P('Find the loss of kinetic energy.',loss,'J','Use both final velocities.','Subtract total final KE from $m_Au^2/2$.'),P('Find the initial kinetic energy of A.',M*U*U/2,'J','Use its initial speed and mass.','$E=m_Au^2/2$.')]
family(MO,2,'inverse_restitution','Recover restitution from measured velocity',('Which quantity is necessarily conserved for an isolated smooth-sphere impact?','Total linear momentum',['Each individual momentum','Total kinetic energy for all e','Each individual speed']),M5)
def M6(j):
    M=R(j%3+1);N=R(j%4+2); U=R(j+4); E=R(j%4+1,5); A,B=collision(M,N,U,0,E); loss=ke(M,N,U,0)-ke(M,N,A,B); q=loss/ke(M,N,U,0)
    return f'A sphere of mass {M} kg collides directly with a stationary sphere of mass {N} kg at speed {U} m/s. The fraction of initial kinetic energy lost is exactly ${raw(q)}$.',[
      proof('Derive the energy-loss fraction in terms of $e$.','$\\frac{m_B}{m_A+m_B}(1-e^2)$.',[('M1','Solve the momentum and restitution equations for $v_A,v_B$.'),('A1','$v_A=u(m_A-em_B)/(m_A+m_B)$ and $v_B=u m_A(1+e)/(m_A+m_B)$.'),('M1','Substitute both into $1-E_{after}/E_{before}$.'),('A1','Expand and simplify to the stated fraction.')]),P('Find the coefficient of restitution.',E,'','Solve the energy fraction equation, retaining $0\\leq e\\leq1$.','The fraction is $m_B(1-e^2)/(m_A+m_B)$; substitute and take the non-negative root.',exact=True),P('Find the signed velocity of A after impact.',A,'m/s','Use the recovered value of restitution.',cwork(M,N,U,0,E,A,B)),P('Find the signed velocity of B after impact.',B,'m/s','Use the recovered value of restitution.',cwork(M,N,U,0,E,A,B))]
family(MO,2,'inverse_energy','Energy loss and inverse restitution',('For an isolated direct impact with fixed masses and approach speed, increasing restitution does what to energy loss?','Decreases it.',['Increases it.','Leaves it unchanged.','Makes it negative.']),M6)
def M7(j):
    M=R(j%4+1); U=R(j+5); E=R(j%4+1,5)
    return f'A smooth sphere of mass {M} kg travels directly towards a fixed smooth wall at {U} m/s. Restitution with the wall is ${raw(E)}$. Take velocity towards the wall as positive.',[
      P('Find its signed velocity immediately after impact.',-E*U,'m/s','Reverse and scale the normal velocity.','$v=-eu$.'),P('Find its speed after impact.',E*U,'m/s','Use the magnitude of the signed velocity.','$|v|=eu$.'),P('Find the loss of kinetic energy.',M*U*U*(1-E*E)/2,'J','Compare the squared speeds.','$\\Delta E=mu^2(1-e^2)/2$.'),P('Find the fraction of its kinetic energy retained.',E*E,'','Use the square of the speed ratio.','$E_f/E_i=e^2$.',exact=True)]
family(MO,3,'direct_wall','Direct impact with a fixed wall',('In a collision with a fixed wall, is the sphere’s momentum normal to the wall conserved?','No; the wall exerts an external force.',['Yes, for every e.','Yes, if the sphere is smooth.','Yes, if e=0.']),M7)
def M8(j):
    M=R(j%3+1); U=R(j+5); A=R(j%4+2); E=R(j%4+1,5); n=U; q=A; sp=S.sqrt((E*n)**2+q*q); beta=S.atan(E*n/q)*180/S.pi
    return f'A smooth sphere of mass {M} kg strikes a fixed smooth vertical wall. Its velocity components towards and parallel to the wall are {U} m/s and {A} m/s respectively. Restitution is ${raw(E)}$.',[
      P('Find the signed normal velocity afterwards, positive towards the wall.',-E*n,'m/s','Reverse and multiply only the normal component.','$v_n=-eu_n$.'),P('Find its rebound speed.',sp,'m/s','Combine the unchanged tangent and new normal component.','$v=\\sqrt{(eu_n)^2+u_t^2}$.'),P('Find the acute angle its rebound path makes with the wall.',beta,'degrees','Use normal magnitude over tangential magnitude.','$\\beta=\\tan^{-1}(eu_n/u_t)$, in degrees.'),P('Find the loss of kinetic energy.',M*n*n*(1-E*E)/2,'J','Tangential KE is unchanged.','$\\Delta E=m u_n^2(1-e^2)/2$.')]
family(MO,3,'oblique_wall','Oblique rebound: normal and tangent',('For a smooth fixed wall, which velocity component is unchanged?','Tangential component',['Normal component','Both components','Neither component']),M8)
def M9(j):
    M=R(j%3+1); N=R(j%4+3); E=R(j%4+1,5); Q=R(j%3+2); rebound=E*N; ratio=S.sqrt(Q*Q+rebound*rebound)/S.sqrt(Q*Q+N*N)
    return f'A smooth sphere approaches a fixed smooth wall with normal component {N} m/s and tangential component {Q} m/s. Immediately after impact its component away from the wall is ${raw(rebound)}$ m/s.',[
      P('Find the coefficient of restitution.',E,'','Use normal separation divided by normal approach.','$e=|v_n|/u_n$.',exact=True),P('Find the ratio of final speed to initial speed.',ratio,'','Use both velocity magnitudes.','$v/u=\\sqrt{u_t^2+e^2u_n^2}/\\sqrt{u_t^2+u_n^2}$.',exact=True),P('Find the angle of incidence measured from the normal.',S.atan(Q/N)*180/S.pi,'degrees','Use tangential over normal.','$\\alpha=\\tan^{-1}(u_t/u_n)$.'),P('Find the angle of rebound measured from the normal.',S.atan(Q/rebound)*180/S.pi,'degrees','Use unchanged tangent and outgoing normal magnitude.','$\\beta=\\tan^{-1}(u_t/(eu_n))$.')]
family(MO,3,'angles_from_normal','Rebound angles measured from the normal',('For incidence and rebound angles measured from the wall surface, the correct relation is…','$\\tan\\beta=e\\tan\\alpha$',['$\\tan\\beta=\\tan\\alpha/e$','$\\beta=e\\alpha$','$\\cos\\beta=e\\cos\\alpha$']),M9)
def M10(j):
    M=R(j%4+1);N=R(j%3+2); U=R(j+5);Q=R(j%4+2); E=R(j%4+1,5); A,B=collision(M,N,U,0,E); sol=cwork(M,N,U,0,E,A,B)
    return f'Two smooth spheres A and B of masses {M} and {N} kg collide on a smooth horizontal plane. At contact the positive normal axis points from A to B. A has velocity components $({U},{Q})$ m/s in the normal and tangent axes; B is stationary. Restitution is ${raw(E)}$.',[
      P('Find the signed normal component of A after impact.',A,'m/s','Apply direct-impact equations only along the normal.',sol),P('Find the speed of B after impact.',B,'m/s','Its tangent remains zero.',sol+' B has no tangential component.'),P('Find the speed of A after impact.',S.sqrt(A*A+Q*Q),'m/s','Its tangential component is unchanged.',sol+' Combine $v_{An}$ with $u_{At}$ using Pythagoras.'),P('Find the energy lost in the impact.',ke(M,N,U,0)-ke(M,N,A,B),'J','Tangential kinetic energy is unchanged.',sol+' Subtract normal kinetic energies.')]
family(MO,4,'oblique_stationary','Oblique sphere impact with stationary target',('Along which direction is restitution applied for two smooth spheres?','Line of centres at impact',['Original path of A regardless of geometry','Perpendicular to the line of centres','The vertical direction always']),M10)
def M11(j):
    M=R(j%4+1); N=R(j%3+2); U=R(j+5); W=-R(j%4+1); Q=R(j%3+1); Z=-R(j%4+2); E=R(j%4+1,5); A,B=collision(M,N,U,W,E); sol=cwork(M,N,U,W,E,A,B)
    return f'Two smooth spheres A and B of masses {M} and {N} kg collide on a smooth plane. Relative to normal A-to-B and perpendicular tangent axes, their initial velocity components are $({U},{Q})$ and $({W},{Z})$ m/s. Restitution is ${raw(E)}$.',[
      P('Find the signed normal velocity of A after impact.',A,'m/s','Use normal momentum and normal restitution.',sol),P('Find the signed normal velocity of B after impact.',B,'m/s','Solve the normal equations.',sol),P('Find the speed of A after impact.',S.sqrt(A*A+Q*Q),'m/s','Retain its tangential component.',sol+' Use $v_A=\\sqrt{v_{An}^2+u_{At}^2}$.'),P('Find the speed of B after impact.',S.sqrt(B*B+Z*Z),'m/s','Retain the tangential component of B.',sol+' Use $v_B=\\sqrt{v_{Bn}^2+u_{Bt}^2}$.')]
family(MO,4,'oblique_both_moving','Both spheres initially moving',('In a smooth oblique collision, what happens to the two tangential velocities?','Each is individually unchanged.',['They become equal.','They are both reversed.','They are both multiplied by e.']),M11)
def M12(j):
    M=R(j%3+1); N=R(j%4+2); U=R(j+6); Q=R(j%4+2); E=R(j%4+1,5); A,B=collision(M,N,U,0,E); angle=S.atan2(Q,A)*180/S.pi; init=S.atan(Q/U)*180/S.pi; sol=cwork(M,N,U,0,E,A,B)
    return f'A smooth sphere A of mass {M} kg with normal and tangent components $({U},{Q})$ m/s strikes stationary smooth sphere B of mass {N} kg. The positive normal is A-to-B, and restitution is ${raw(E)}$. Both move on a smooth horizontal plane.',[
      P('Find the signed final normal velocity of A.',A,'m/s','Use the normal collision equations.',sol),P('Find the direction of A after impact, anticlockwise from the positive normal axis.',angle,'degrees','Use the quadrant of the final velocity.','Its final vector is $('+raw(A)+','+raw(Q)+')$; use the angle in the correct quadrant.'),P('Find its angle of deflection.',angle-init,'degrees','Compare initial and final direction angles.','Subtract $\\tan^{-1}(u_t/u_n)$ from the final direction angle.'),P('Find the speed of A afterwards.',S.sqrt(A*A+Q*Q),'m/s','Combine components.','$v_A^2=v_{An}^2+u_{At}^2$.')]
family(MO,4,'oblique_quadrant','Deflection and angle quadrants',('If normal velocity is negative and tangential velocity positive, the direction measured anticlockwise from the positive normal is…','in quadrant II',['in quadrant I','in quadrant III','always zero']),M12)
def M13(j):
    N=R(j%4+3); U=R(j+5); Q=R(j%3+1); E=R(1,N); A,B=collision(R(1),N,U,0,E)
    return f'A smooth sphere A of mass $m$ has normal/tangent velocity components $({U},{Q})$ m/s when it strikes a stationary sphere B of mass ${N}m$. After impact A moves perpendicular to the line of centres.',[
      P('Find the coefficient of restitution.',E,'','A’s final normal component is zero.','Use $v_{An}=u_n(1-ke)/(1+k)=0$, giving $e=1/k$.',exact=True),P('Find the speed of A after impact.',Q,'m/s','Its tangential component remains unchanged.','The normal component is zero.'),P('Find the speed of B after impact.',B,'m/s','Use normal momentum.','$m u_n=km v_{Bn}$.'),P('Find the angle through which A is deflected.',90-S.atan(Q/U)*180/S.pi,'degrees','Final direction is perpendicular to the normal.','Subtract the initial angle $\\tan^{-1}(u_t/u_n)$ from $90^\\circ$.')]
family(MO,5,'perpendicular_line_centres','Perpendicular outgoing direction',('For A to move perpendicular to the line of centres after impact, which component vanishes?','Normal component',['Tangential component','Both components','The other sphere’s normal component']),M13)
def M14(j):
    U=R(j+5); Q=R(j%3+1); E=(Q/U)**2; M=R(j%4+1)
    return f'A smooth sphere of mass {M} kg approaches a fixed smooth wall with positive normal component {U} m/s towards the wall and tangential component {Q} m/s. It rebounds at right angles to its incident direction.',[
      proof('Derive the restitution in terms of the two incident components.','$e=(u_t/u_n)^2$.',[('B1','Final components are $(-eu_n,u_t)$.'),('M1','Perpendicular directions imply $-eu_n^2+u_t^2=0$.'),('A1','Rearrange and use $0\\leq e\\leq1$.')]),P('Find $e$.',E,'','Apply the perpendicularity condition.','Substitute the given components in $e=u_t^2/u_n^2$.',exact=True),P('Find the speed after impact.',S.sqrt((E*U)**2+Q*Q),'m/s','Reconstruct the rebound velocity.','$v=\\sqrt{e^2u_n^2+u_t^2}$.'),P('Find the loss of kinetic energy.',M*U*U*(1-E*E)/2,'J','Only the normal kinetic energy changes.','Use $m u_n^2(1-e^2)/2$.')]
family(MO,5,'perpendicular_deflection','Perpendicular deflection at a wall',('A 90° deflection condition on two nonzero velocity vectors can be written as…','their scalar product equals zero',['their magnitudes sum to zero','their components are identical','their momenta are equal']),M14)
def M15(j):
    U=R(j+5); N=R(j%4+2); E=R(j%3+1,4); A,B=collision(R(1),N,U,0,E); Q=S.sqrt(B*B-A*A) if B*B>A*A else None
    # choose k=2, e>=1/2 so B>|A| always
    N=R(2); E=R(j%4+4,8); A,B=collision(R(1),N,U,0,E); Q=S.sqrt(S.factor(B*B-A*A))
    return f'A sphere of mass $m$ strikes a stationary sphere of mass $2m$ obliquely. Its incoming normal component is {U} m/s and its positive tangential component is unknown. Restitution is ${raw(E)}$. After the smooth impact the two spheres have equal speeds.',[
      P('Find the signed final normal velocity of A.',A,'m/s','Solve the normal momentum/restitution equations.','$v_{An}=u_n(1-2e)/3$.'),P('Find the speed of B.',B,'m/s','Its tangent remains zero.','$v_B=u_n(1+e)/3$.'),P('Find the initial tangential component of A.',Q,'m/s','Use equality of squared speeds.','$u_t^2=v_B^2-v_{An}^2$; choose the positive root.'),P('Find the initial speed of A.',S.sqrt(U*U+Q*Q),'m/s','Combine the incoming components.','$u_A=\\sqrt{u_n^2+u_t^2}$.')]
family(MO,5,'equal_speeds','Equal outgoing speeds: inverse oblique model',('Equal outgoing speeds imply…','equality of squared velocity magnitudes',['equal normal components necessarily','equal kinetic energies for unequal masses','equal momentum vectors']),M15)
def M16(j):
    U=R(j+5); M=R(2); N=R(1); E=R(j%4+1,5); F=R(j%3+1,4); C=R(3); A,B=collision(M,N,U,0,E); B2,C2=collision(N,C,B,0,F)
    return f'Three small smooth spheres A, B, C of masses 2, 1 and 3 kg lie in this order on a smooth line with gaps between them. A moves right at {U} m/s; B and C start at rest. Restitution is ${raw(E)}$ for A–B and ${raw(F)}$ for B–C. Consider the first A–B and B–C impacts.',[
      P('Find the velocity of A immediately after the first impact.',A,'m/s','Solve the A–B equations.',cwork(M,N,U,0,E,A,B)),P('Find the velocity of B immediately after the first impact.',B,'m/s','Use the first impact only.',cwork(M,N,U,0,E,A,B)),P('Find the signed velocity of B immediately after its first impact with C.',B2,'m/s','Use B’s first final velocity as its second initial velocity.',cwork(N,C,B,0,F,B2,C2)),P('Find the speed of C immediately after that impact.',C2,'m/s','Solve the second impact.',cwork(N,C,B,0,F,B2,C2))]
family(MO,6,'three_spheres','Successive impacts of three spheres',('After B strikes C, what must be checked before claiming no further impacts?','All adjacent gaps and relative velocities.',['Only whether C is moving.','Only whether restitution is below one.','Only whether energy has been lost.']),M16)
def M17(j):
    U=R(j+5); M=R(1);N=R(1); E=R(j%4+1,5); f=R(j%3+1,4); A,B=collision(M,N,U,0,E); D=R(j%4+3); # point particles, A and B at origin at first contact, wall at D
    time1=D/B; gap=D-A*time1; vel=-f*B; dt=gap/(A-vel); pos=D+vel*dt
    return f'Two small smooth spheres of equal mass collide directly on a smooth line at O. A approaches stationary B with speed {U} m/s to the right. Restitution between them is ${raw(E)}$. A wall is {D} m to the right of O; B rebounds with restitution ${raw(f)}$. Neglect sphere radii for the distance calculation.',[
      P('Find the speed of B immediately after the first collision.',B,'m/s','Use equal-mass momentum and restitution.',cwork(M,N,U,0,E,A,B)),P('Find the time from first impact until B strikes the wall.',time1,'s','Use the constant speed of B.','$t_1=D/v_B$.'),P('Find the time from B’s wall impact until it next strikes A.',dt,'s','Use the gap at the wall impact divided by the closing speed.','The gap is '+tex(gap)+' m. B now has velocity '+tex(vel)+' and A velocity '+tex(A)+'. Divide by $v_A-v_B$.'),P('Find the distance from the wall of the second A–B collision.',D-pos,'m','Use the distance B travels after rebound.','$s=|v_B^{\\prime}|\\Delta t$ with the second-stage time.')]
family(MO,6,'sphere_wall_recollision','Sphere–wall–sphere timing',('For a second collision between two uniformly moving spheres, use…','current surface gap divided by positive closing speed',['sum of the absolute coordinates','initial launch speed divided by gap','restitution divided by mass']),M17)
def M18(j):
    U=R(j+5); K=R(j%4+2); f=R(j%3+1,10); lo=1/K; hi=(1+f)/(K-f); A,B=collision(R(1),K,U,0,e)
    return f'A sphere of mass $m$ strikes stationary sphere B of mass ${K}m$ directly on a smooth horizontal line, with speed {U} m/s. Restitution is $e$. B subsequently rebounds from a fixed wall to its right with restitution ${raw(f)}$. Assume no other barriers are present. In the catch-up analysis, consider only values of $e$ for which A reverses at the first impact.',[
      P('Find the signed velocity of A after the first collision in terms of $e$.',A,'m/s','Apply normal momentum and restitution.',cwork(1,K,U,0,e,A,B),3,True,'0 <= e <= 1'),P('Find the signed velocity of B after the wall rebound in terms of $e$.',-f*B,'m/s','Apply restitution at the wall after the first sphere collision.','First $v_B='+raw(B)+'$, then multiply by $-'+raw(f)+'$.',3,True,'0 <= e <= 1'),proof('Find the range of $e$ for which A reverses at the first collision.','$'+raw(lo)+'<e\\leq1$.',[('M1','Require $1-ke<0$.'),('A1','Solve and intersect with the restitution domain.')]),proof('Find the range of $e$ for which B catches A after the wall rebound, given that A reverses.','$'+raw(lo)+'<e<'+raw(hi)+'$.',[('M1','A and B now move left; B must have strictly greater speed.'),('A1','$f(1+e)>ke-1$.'),('M1','Rearrange to $(k-f)e<1+f$.'),('A1','Intersect this strict upper bound with the reversal condition and physical range.')])]
_m18=M18
def M18(j):
    stem,parts=_m18(j); K=R(j%4+2); parts.append(P('Find the critical value of restitution at which A would be brought to rest instead of reversing.',1/K,'','Set the signed outgoing velocity of A equal to zero.','Solve $1-ke=0$.',exact=True)); return stem,parts
family(MO,6,'recollision_interval','Parameter range for another collision',('If a trailing sphere and leading sphere have equal signed velocities with a positive gap, will they collide under uniform motion?','No',['Yes, immediately','Yes, after one second','Only if e=1']),M18)
def M19(j):
    U=R(j+4); Q=R(j%4+2); E=R(j%3+1,4); F=R(j%4+1,5); M=R(j%3+1)
    return f'A smooth sphere of mass {M} kg moves in the positive $x$ and $y$ directions with components $({U},{Q})$ m/s. It strikes first a fixed smooth wall perpendicular to the x-axis, then a fixed smooth wall perpendicular to the y-axis. The coefficients of restitution are ${raw(E)}$ and ${raw(F)}$ respectively. The walls are positioned so these successive contacts occur.',[
      P('Find its signed x-component after both impacts.',-E*U,'m/s','Only the first wall changes the x-component.','$v_x=-e_1u_x$.'),P('Find its signed y-component after both impacts.',-F*Q,'m/s','Only the second wall changes the y-component.','$v_y=-e_2u_y$.'),P('Find its speed after both impacts.',S.sqrt((E*U)**2+(F*Q)**2),'m/s','Combine the two final components.','$v=\\sqrt{e_1^2u_x^2+e_2^2u_y^2}$.'),P('Find the total loss of kinetic energy.',M*(U*U+Q*Q-E*E*U*U-F*F*Q*Q)/2,'J','Compare initial and final speeds squared.','$\\Delta E=m[(1-e_1^2)u_x^2+(1-e_2^2)u_y^2]/2$.')]
family(MO,7,'perpendicular_walls','Two perpendicular walls',('For successive wall impacts, what should be done at each contact?','Resolve relative to that wall’s own normal and tangent.',['Use the original normal for all walls.','Multiply the full speed by e each time.','Conserve the sphere’s normal momentum.']),M19)
def M20(j):
    # nonparallel: first wall horizontal at y=0, accessible above; first hit downward, then wall rising to right with normal toward accessible left/up. assume contacts as stated, verify incoming normal at second >0 (right/down normal n=(3,-4)/5 or n=(4,-3)/5). use first outgoing y>0 but x large enough.
    U=R(j+8); Q=R(j%3+2); E=R(j%4+1,5); F=R(j%3+1,4); M=R(j%3+1); a=R(3,5); b=-R(4,5); V=E*Q; n=U*a+V*b; tang=U*R(4,5)+V*R(3,5); assert n>0
    X=U-(1+F)*n*a; Y=V-(1+F)*n*b
    return f'A smooth sphere of mass {M} kg has initial Cartesian velocity $({U},-{Q})$ m/s. It first strikes a fixed horizontal smooth wall (restitution ${raw(E)}$), then a second smooth wall with unit normal towards that wall $(3/5,-4/5)$ (restitution ${raw(F)}$). Assume these two contacts occur in that order.',[
      P('Find the y-component after the first impact.',V,'m/s','Reflect only the vertical component.','$v_y=e_1 Q$.'),P('Find the incoming normal component at the second wall.',n,'m/s','Resolve the new velocity along the given unit normal.','$u_{n2}=(3u_x-4v_y)/5$.'),P('Find the x-component after the second impact.',X,'m/s','Use $\\mathbf v=\\mathbf u-(1+e)u_n\\mathbf n$.','The change of x-component is $-(1+e_2)u_{n2}(3/5)$.'),P('Find the speed after the second impact.',S.sqrt(X*X+Y*Y),'m/s','Retain the second-wall tangent and scale its normal.','Final normal is $-e_2u_{n2}$, tangent is '+tex(tang)+'. Combine them.')]
family(MO,7,'nonperpendicular_walls','Two non-perpendicular fixed surfaces',('Does applying $v_x=-eu_x$ in the original axes work for an inclined wall?','Only if x is its normal axis.',['Always','Never, even for a normal x-axis','Only for perfectly elastic collisions']),M20)
def M21(j):
    H=R(j+3); E=R(j%4+1,5); U=S.sqrt(20*H); v1=E*U; # drops and bounce; no impact after final ideal infinite time; model e<1
    return f'A small smooth sphere is dropped from rest at height {H} m above a fixed smooth horizontal floor. Air resistance is negligible, $g=10$ m/s² and restitution at each impact is ${raw(E)}$.',[
      P('Find the speed immediately before the first impact.',U,'m/s','Use free fall from rest.','$u^2=2gH$.'),P('Find the maximum height reached after the first bounce.',E*E*H,'m','The rebound speed is $eu$.','$h=(eu)^2/(2g)=e^2H$.'),P('Find the maximum height after the third bounce.',E**6*H,'m','Each bounce multiplies the height by $e^2$.','$h_3=e^6H$.'),P('Find the time from first impact to second impact.',2*v1/10,'s','Use equal-level flight time.','$t=2eu/g$.')]
family(MO,7,'repeated_floor_bounces','Repeated bounces and geometric height progression',('If the coefficient of restitution is e at each vertical bounce, the ratio of successive maximum heights is…','$e^2$',['$e$','$1-e$','$2e$']),M21,'3.1')
def M22(j):
    U=R(j+6); W=R(j%4+2); E=R(j%4+1,5); H=R(j%3+2); # impact on floor immediately at t=0 at height zero, outgoing V=E W
    V=E*W; T=2*V/10; M=R(j%3+1)
    return f'A small smooth sphere of mass {M} kg strikes a horizontal smooth floor with velocity components $({U},-{W})$ m/s (right and up positive). Restitution is ${raw(E)}$. It then moves freely under gravity, $g=10$ m/s², until its next floor contact.',[
      P('Find the upward component immediately after impact.',V,'m/s','Apply restitution in the vertical direction.','$v_y=eW$.'),P('Find the time until its next floor contact.',T,'s','Use the equal-level time of flight.','$0=v_y t-gt^2/2$; choose the positive root.'),P('Find the horizontal distance to the next contact.',U*T,'m','Use the unchanged horizontal speed.','$s=u_x t$.'),P('Find the energy lost in the initial impact.',M*W*W*(1-E*E)/2,'J','Compare vertical kinetic energies.','$\\Delta E=m W^2(1-e^2)/2$.')]
family(MO,8,'impact_projectile','Oblique floor impact then projectile',('Immediately after an oblique impact with a smooth horizontal floor, the horizontal velocity…','is unchanged',['is reversed','is multiplied by e','is always zero']),M22,'3.1')
def M23(j):
    M=R(j%3+1); N=R(j%4+2); U=R(j+6); E=R(j%4+1,5); K=R(j%4+3); A,B=collision(M,N,U,0,E); comp=B*S.sqrt(N/K)
    return f'A smooth sphere of mass {M} kg moving at {U} m/s strikes a stationary particle B of mass {N} kg directly on a smooth horizontal line. Restitution is ${raw(E)}$. After the impact B travels towards and contacts a light spring of stiffness {K} N/m, initially at natural length. There are no further collisions before B first stops.',[
      P('Find the speed of B immediately after impact.',B,'m/s','Use momentum and restitution for the impact.',cwork(M,N,U,0,E,A,B)),P('Find the kinetic energy of B immediately before it contacts the spring.',N*B*B/2,'J','There is no resistance between impact and spring.','$E_B=m_B v_B^2/2$.'),P('Find the maximum compression of the spring.',comp,'m','Use energy only for the post-impact compression stage.','$m_B v_B^2/2=kx^2/2$; take $x>0$.'),P('Find the greatest spring thrust before the first stop.',K*comp,'N','Apply Hooke’s law at maximum compression.','$F=kx_{max}$.')]
family(MO,8,'impact_spring','Impact followed by spring compression',('Can initial total kinetic energy before an inelastic impact be equated directly to spring energy after it?','No; first account for impact energy loss and the moving body.',['Yes, for every e.','Yes, if the spring is light.','Only if the sphere masses are equal.']),M23,'3.4')
def M24(j):
    M=R(j%3+1); N=R(j%4+2); U=R(j+5); E=R(j%4+1,5); b=R(j%4+1,3); A,B=collision(M,N,U,0,E)
    return f'A smooth sphere A of mass {M} kg moving right at {U} m/s directly strikes stationary sphere B of mass {N} kg. Restitution is ${raw(E)}$. B subsequently travels along a horizontal line subject only to linear drag ${raw(N*b)}v$ N. Assume A is removed immediately after impact.',[
      P('Find the initial speed of B for the resistance stage.',B,'m/s','Solve the direct impact first.',cwork(M,N,U,0,E,A,B)),exact_expr('Find the speed of B at time $t$ after the collision.',B*S.exp(-b*t),'Use the collision result as the initial condition.','Separate $dv/v=-b\\,dt$ and use $v(0)='+raw(B)+'$.'),P('Find the limiting distance travelled by B after impact.',B/b,'m','Integrate the post-collision exponential to infinity.','$s_{lim}=v_B/b$.'),P('Find the time for B’s speed to halve after impact.',S.log(2)/b,'s','Solve the exponential half-speed condition.','$e^{-bt}=1/2$.')]
family(MO,8,'impact_drag','Impact followed by variable resistance',('For motion after a collision, what is the correct initial condition for the new differential equation?','The velocity immediately after impact.',['The velocity before impact','The average of both velocities','Zero velocity in every case']),M24,'3.5')
def M25(j):
    M=R(j%3+1); N=R(j%4+2); U=R(j+6); E=R(j%4+1,5); A,B=collision(M,N,U,0,E)
    return f'A sphere A of mass {M} kg moves at {U} m/s towards stationary sphere B of unknown mass. Immediately after a direct collision on a smooth line the signed velocities of A and B are ${raw(A)}$ and ${raw(B)}$ m/s, right positive.',[
      P('Find the mass of B.',N,'kg','Rearrange momentum for the unknown mass.','$m_B=m_A(u_A-v_A)/v_B$, and $v_B>0$.'),P('Find restitution.',E,'','Use the measured approach and separation.','$e=(v_B-v_A)/u_A$.',exact=True),P('Find total kinetic energy after the impact.',ke(M,N,A,B),'J','Use the recovered mass.','$E_f=(m_Av_A^2+m_Bv_B^2)/2$.'),P('Find the loss of kinetic energy.',ke(M,N,U,0)-ke(M,N,A,B),'J','Subtract the final energy from initial energy.','$\\Delta E=m_Au_A^2/2-E_f$.')]
family(MO,2,'unknown_mass','Recover a mass from measured signed velocities',('Which is a necessary physical check when solving for an unknown mass?','Mass is strictly positive.',['Mass is at most one.','Mass must equal the restitution.','Mass is always the same for both spheres.']),M25)
def M26(j):
    # B stationary, mass ratio 3, e=1/2.. gives real equal KE (B kinetic energy > A normal KE)
    N=R(3); U=R(j+6); E=R(j%4+3,7); A,B=collision(R(1),N,U,0,E); Q=S.sqrt(N*B*B-A*A); assert Q.is_real
    return f'Smooth sphere A of mass $m$ strikes stationary smooth sphere B of mass $3m$ obliquely. The incoming normal component of A is {U} m/s and its tangential component is positive. Restitution is ${raw(E)}$. Their final kinetic energies are equal.',[
      P('Find the signed final normal component of A.',A,'m/s','Solve the normal impact equations.','$v_{An}=u_n(1-3e)/4$.'),P('Find the final speed of B.',B,'m/s','Use its zero tangential velocity.','$v_B=u_n(1+e)/4$.'),P('Find the tangential component of A.',Q,'m/s','Equate mass-weighted squared speeds.','$m(v_{An}^2+u_t^2)=3m v_B^2$; choose the positive root.'),P('Find the speed of A after the collision.',S.sqrt(3)*B,'m/s','Use the equal-KE relation.','$v_A^2=3v_B^2$.')]
family(MO,5,'equal_energy','Equal outgoing kinetic energies',('If final kinetic energies are equal and $m_B=3m_A$, then…','$v_A=\\sqrt3 v_B$ for speeds',['$v_A=3v_B$','$v_A=v_B$','$v_B=\\sqrt3 v_A$']),M26)
def M27(j):
    # choose A and B moving tangentially such that dot product final zero. A normal negative for e>1/2, B normal positive, tangents both positive; solve B tangent.
    U=R(j+7); E=R(j%3+5,8); M=R(1); N=R(2); Q=R(j%4+2); A,B=collision(M,N,U,0,E); Z=-A*B/Q
    return f'Two smooth spheres A and B of masses $m$ and $2m$ collide obliquely. A’s normal and tangent velocity components are $({U},{Q})$ m/s. B has zero normal velocity and an unknown positive tangential velocity. The normal points from A to B. Restitution is ${raw(E)}$. The outgoing directions are perpendicular.',[
      P('Find the signed normal velocity of A after impact.',A,'m/s','Use the normal equations.','$v_{An}=u_n(1-2e)/3$.'),P('Find the normal velocity of B after impact.',B,'m/s','Solve momentum and restitution.','$v_{Bn}=u_n(1+e)/3$.'),P('Find B’s initial tangential velocity.',Z,'m/s','Use the scalar product of outgoing vectors.','$v_{An}v_{Bn}+u_{At}u_{Bt}=0$; solve for $u_{Bt}$.'),P('Find the final speed of B.',S.sqrt(B*B+Z*Z),'m/s','Combine B’s components.','$v_B=\\sqrt{v_{Bn}^2+u_{Bt}^2}$.')]
family(MO,5,'perpendicular_outgoing','Perpendicular outgoing directions of two spheres',('Which relationship characterises perpendicular nonzero outgoing vectors $(a,b)$ and $(c,d)$?','$ac+bd=0$',['$ad-bc=0$','$a+c=0$','$a^2+b^2=c^2+d^2$']),M27)
def M28(j):
    # finite radius contact, wall centre x=W-r, first contact B centre 0, A centre -2r
    r=R(j%3+1,10); D=R(j+3); U=R(j+5); E=R(j%4+1,5); f=R(j%3+1,4); A,B=collision(R(1),R(1),U,0,E); travel=D-r; t1=travel/B; gap=travel-A*t1; dt=gap/(A+f*B); dist=r+f*B*dt
    return f'Identical small smooth spheres A and B each have radius ${raw(r)}$ m and equal mass. At their first direct impact B’s centre is at O and A’s centre is to its left. A approaches stationary B with speed {U} m/s. A wall lies {D} m to the right of O. Restitution is ${raw(E)}$ between the spheres and ${raw(f)}$ at the wall. The line of centres is perpendicular to the wall.',[
      P('Find the speed of B immediately after the first impact.',B,'m/s','Use equal-mass momentum and restitution.','$v_B=(1+e)u/2$.'),P('Find the time from first impact until B reaches the wall.',t1,'s','Its centre travels $D-r$, not D.','$t_1=(D-r)/v_B$.'),P('Find the surface-to-surface gap between A and B when B reaches the wall.',gap,'m','Start with zero surface gap at first contact.','The gap grows at rate $v_B-v_A$ for time $t_1$.'),P('Find the distance of B’s centre from the wall at their second collision.',dist,'m','Use the closing speed after rebound and include the radius.','$\\Delta t=\\text{gap}/(v_A+fv_B)$ and distance $=r+fv_B\\Delta t$.')]
family(MO,6,'finite_radius_rec','Repeated collision with finite sphere radii',('For spheres of radii r and s, contact occurs when centre separation equals…','$r+s$',['0','$r-s$','$2(r+s)$']),M28)
def M29(j):
    # collision at lowest point of string, B receives speed from A, B mass n, choose U via B target speed sqrt(6gr) to complete; exact symbolic cross topic
    r=R(j%4+1); N=R(j%3+1); M=R(j%4+2); E=R(j%4+1,5); V=S.sqrt(60*r); U=V*(M+N)/(M*(1+E)); A,B=collision(M,N,U,0,E)
    return f'A smooth sphere of mass {M} kg moves horizontally with speed ${raw(U)}$ m/s and strikes a stationary particle of mass {N} kg attached to a light inextensible string of length {r} m. The string is vertical and the particle is at its lowest point. The impact is horizontal and direct; restitution is ${raw(E)}$. There are no subsequent impacts; $g=10$ m/s².',[
      P('Find the speed of the attached particle immediately after impact.',V,'m/s','Use horizontal momentum and restitution over the short impact.','String and weight have no horizontal impulsive component. $v_B=m_A(1+e)u/(m_A+m_B)$.'),P('Find the tension immediately after impact.',N*(V*V/r+10),'N','Use the inward equation at the bottom.','$T-mg=mv_B^2/r$.'),P('Find its speed at the top of the circle.',S.sqrt(V*V-40*r),'m/s','Use energy after the collision.','The height gain is $2r$, so $v_{top}^2=v_B^2-4gr$.'),P('Find its tension at the top.',N*(V*V/r-50),'N','Use the inward equation at the top and check positivity.','$T+mg=mv_{top}^2/r$; this gives positive tension and confirms full-circle feasibility.')]
family(MO,8,'impact_circle','Direct impact followed by vertical circular motion',('For a particle on a string launched from the bottom, which speed-squared is the threshold for complete circular motion?','$5gr$',['$2gr$','$4gr$','$gr$']),M29,'3.3')
def M30(j):
    # A stopped after first contact, B moves; after B-C no later collision iff B>=0. unknown ratio chosen from e1 reciprocal.
    K=R(j%3+2); f=1/K; U=R(j+5); N=R(j%4+5); B=U/K; A=R(0); upper=min(R(1),K/N)
    return f'Three small smooth spheres A, B, C have masses $m$, $km$ and ${N}m$, respectively, and lie in that order on a smooth line. B and C are initially stationary. A moves towards B with speed {U} m/s. Restitution between A and B is ${raw(f)}$, and A is brought to rest by that impact. Restitution between B and C is $e$.',[
      P('Find $k$.',K,'','Use the condition $v_A=0$.','For a stationary target, $1-k e_{AB}=0$, so $k=1/e_{AB}$.',exact=True),P('Find the velocity of B after the first impact.',B,'m/s','Use momentum with A at rest.','$mu=kmv_B$.'),P('Find B’s signed velocity after it hits C, in terms of $e$.',B*(K-N*e)/(K+N),'m/s','Apply the second collision equations.','$v_B^{\\prime}=v_B(k-Ne)/(k+N)$.',3,True,'0 <= e <= 1'),proof('Find the range of $e$ for which there are no further collisions.','$0\\leq e\\leq '+raw(upper)+'$.',[('M1','A is stationary behind B. A further impact is possible exactly if B reverses (the gaps are positive).'),('A1','Require $v_B^{\\prime}\\geq0$, giving $e\\leq k/N$.'),('A1','Intersect with the restitution range; B and C do not approach after their impact.')])]
family(MO,6,'three_sphere_no_further','Three spheres and no-further-impact range',('If a sphere is stationary behind another and the leading sphere is moving forwards, do they collide again with constant velocities?','No, their gap is nondecreasing.',['Yes, because both are smooth.','Yes, if e<1.','Only if their masses differ.']),M30)
# fix model-specific wording and range before generation

LM_LESSONS=[
('modelling','Modelling Variable Acceleration',r'''## Learning objectives
- Distinguish displacement, signed velocity, speed and acceleration.
- Choose a suitable independent variable, construct Newton's second law and apply initial conditions.
- Use signs and physical events to interpret a motion function.

## Key ideas
Choose a fixed positive direction and a reference point O before doing calculus. The displacement $x$ is a signed coordinate, not the total path length. A particle is a constant-mass object with negligible size. Write all forces with signs in the chosen direction.

$$v=\frac{dx}{dt},\qquad a=\frac{dv}{dt}=\frac{d^2x}{dt^2},\qquad \sum F=ma.$$

The chain rule gives $a=\dfrac{dv}{dx}\dfrac{dx}{dt}=v\dfrac{dv}{dx}$ on a branch where velocity can be expressed as a function of position. The equality can be used through a turning-point limit, but do not divide by $v=0$ at that point. The constant-acceleration equations are not valid over an interval of variable acceleration.

| Information given / wanted | Starting equation |
|---|---|
| Force depends on $t$; find $v(t)$ | $m\,dv/dt=F(t)$ |
| Force depends on $x$; find $v(x)$ | $mv\,dv/dx=F(x)$ |
| Force depends on $v$; find time | $m\,dv/dt=F(v)$ |
| Force depends on $v$; find displacement | $mv\,dv/dx=F(v)$ |

For a time interval $[t_1,t_2]$, displacement is $\int v\,dt$ whereas distance is $\int |v|\,dt$. Split at all relevant zeros of $v$ and check the sign in each interval. Speed is $|v|$. On an interval with $v\ne0$, the sign of $va$ determines whether speed increases or decreases. Find stationary candidates and compare endpoints.

**Common mistake:** $a=0$ is not the same as $v=0$. A change of sign of velocity identifies a reversal, not every zero of velocity.

**Exam tip:** write the direction, the differential equation, the initial condition and the interval of validity before manipulating the expression.'''),
('time-forces','Time-dependent Forces',r'''## Learning objectives
- Integrate a signed time-dependent force to obtain velocity, and integrate again to obtain displacement.
- Work with polynomial, exponential, trigonometric and rational functions.
- Determine unknown constants and identify the first physical event.

## Key ideas
For a constant mass $m$, if the net force $F(t)$ is given, then
$$v(t)=u+\frac1m\int_0^t F(s)\,ds,\qquad x(t)=x_0+\int_0^t v(s)\,ds.$$
Here $u=v(0)$ and $x_0=x(0)$ need not be zero. If the initial information refers to another time, use that time as the lower integration limit. The variable $s$ is a dummy variable, not displacement in these integrals.

| Form of acceleration | Useful antiderivative |
|---|---|
| $At^n$ ($n\ne-1$) | $At^{n+1}/(n+1)$ |
| $Ae^{-bt}$ | $-Ae^{-bt}/b$ |
| $A\sin bt$ | $-A\cos bt/b$ |
| $A/(1+bt)$ | $(A/b)\ln(1+bt)$ |
| $At e^{-bt}$ | $-A(bt+1)e^{-bt}/b^2$ |

The last result follows by integration by parts, a 9709 P3 prerequisite. A force described as opposing motion is negative only while the velocity remains positive. If the force direction is specified relative to the axis rather than the motion, keep the prescribed signed function.

**Common mistake:** integrating velocity without a second constant of integration, or confusing the distance in the third second with the distance during the first three seconds.

**Exam tip:** for a change of direction solve $v(t)=0$, not $F(t)=0$. Evaluate motion functions at the first admissible event; do not blindly extend a model beyond its stated domain.'''),
('position-forces','Position-dependent Forces',r'''## Learning objectives
- Use $v\,dv/dx$ and connect the integrated equation to work and energy.
- Solve inverse-square, exponential and restoring-force models.
- Select the physical velocity branch and test turning points and limits.

## Key ideas
If the signed net force is $F(x)$, use
$$mv\frac{dv}{dx}=F(x)\quad\Longrightarrow\quad v^2=u^2+\frac2m\int_{x_0}^{x}F(s)\,ds.$$
This is also the work-energy theorem for the resultant force. Always use a signed integral. With an outward initial velocity, take the positive square root while moving outwards. On a return branch use the negative root if the same force law remains valid. A negative value of $v^2$ indicates an inaccessible region under the assumed energy and model, not a negative speed.

For $F=-kx$ with $k>0$ and $x_0=0$, $v^2=u^2-(k/m)x^2$. The positive turning displacement is $u\sqrt{m/k}$. At this point the force is negative, so the particle turns back. This chapter uses the first-order energy relation; solving the full second-order oscillator equation is not required.

For inverse-square laws, e.g. $F=A/(1+x)^2$, the integral is $A(1-1/(1+x))$. A finite integral over an infinite distance can produce a nonzero limiting speed. Test the limiting value of $v^2$ and the entire path before claiming reachability.

**Common mistake:** setting $v=0$ and accepting both roots without checking direction, domain and the first accessible point.

**Exam tip:** a symbolic expression for $v^2$ often makes turning, maximum speed and energy calculations easier than first taking square roots.'''),
('linear-resistance','Linear Resistance and Stopping',r'''## Learning objectives
- Construct and solve separable equations with linear resistance.
- Find finite stopping times and distances when constant friction also acts.
- Interpret the exponential approach to terminal speed or a limiting position.

## Key ideas
For forward motion with resistance $kv$ and constant driving force $D$, Newton's second law is
$$m\frac{dv}{dt}=D-kv.$$
With $b=k/m$ and $V=D/k$ ($D>0$), the solution is $v=V+(u-V)e^{-bt}$. To derive it, separate $dv/(V-v)=b\,dt$, integrate $-\ln|V-v|=bt+C$ and apply $v(0)=u$. The constant solution $v=V$ must be retained separately if you divide by $V-v$. The signed drag law $-kv$ also opposes negative velocities when the velocity is signed.

For pure linear drag ($D=0$), $v=ue^{-bt}$ and $x-x_0=u(1-e^{-bt})/b$. Speed approaches zero but does not become zero at finite time. The finite limiting displacement is not reached.

With constant opposing friction $R$ as well, on the positive-velocity branch $dv/dt=-c-bv$, $c=R/m$. Then
$$v=(u+c/b)e^{-bt}-c/b,\qquad t_s=\frac1b\ln(1+bu/c).$$
Integrate velocity until $t_s$. Beyond that time, reassess forces and static friction. The algebraic continuation into negative velocities is not the physical solution with the same opposing friction direction.

**Common mistake:** setting $e^{-bt}=0$ to find a finite stopping time.

**Exam tip:** retain exact logarithms until the final evaluation. Use a limiting argument for non-attainment rather than saying the speed is “almost zero”.'''),
('nonlinear-resistance','Quadratic Resistance and Nonlinear Models',r'''## Learning objectives
- Solve quadratic drag models using substitution, partial fractions and inverse tangent.
- Distinguish ascent from descent under gravity.
- Use the correct branch of the logarithmic solution.

## Key ideas
When positive speed $v$ is opposed by quadratic drag $kv^2$, use $b=k/m$. Pure drag gives $dv/dt=-bv^2$, hence $v=u/(1+but)$ and $x-x_0=\ln(1+but)/b$. There is no finite stop or finite limiting displacement. With signed velocity the drag is $-kv|v|$; it reverses direction when motion reverses.

For falling motion with downward positive and $a=g-bv^2$, the terminal speed is $V=\sqrt{g/b}$. If released from rest, spatial separation gives
$$\int\frac{v}{g-bv^2}\,dv=\int dx,\qquad v^2=\frac gb(1-e^{-2bx}).$$
This is a different separation from finding time. For $0\le v<V$ use
$$\frac1{V^2-v^2}=\frac1{2V}\left(\frac1{V-v}+\frac1{V+v}\right).$$
Thus $\ln((V+v)/(V-v))=2bVt+C$. For $v>V$, use $\ln((v-V)/(v+V))=-2bVt+C'$; the initial condition chooses the branch. At $v=V$ the equilibrium solution is constant. No hyperbolic functions are required.

During upward motion take upwards positive: $a=-g-bv^2$ for $v\ge0$. Then $\int dv/(g+bv^2)=\tan^{-1}(v\sqrt{b/g})/\sqrt{bg}$. This gives the time to the highest point. For height use $v\,dv/dx$ and a logarithmic substitution. Once motion reverses, write a new signed equation. Inverse trigonometric arguments must be dimensionless; integration uses radians.

**Common mistake:** using the same $-kv^2$ term after reversal, or dropping the $v$ in the spatial integral.

**Exam tip:** write the partial fraction identity or substitution explicitly; a supplied final answer does not replace convincing working.'''),
('limits-power','Terminal Speed, Limiting Distance and Power',r'''## Learning objectives
- Distinguish terminal speed, finite stopping time and finite limiting displacement.
- Analyse approach to a terminal speed from either side.
- Model constant power and solve the resulting separable equation.

## Key ideas
A candidate terminal speed is a positive root of the resultant force. Verify that it is approached on the physical solution: acceleration should drive the velocity towards the root, and the initial velocity must lie in the permitted domain. For linear or quadratic drag with constant drive, below-terminal speeds increase and above-terminal speeds decrease. An initial speed exactly equal to the terminal speed remains constant.

| Deceleration for $v>0$ | First stop | Limiting distance |
|---|---|---|
| $-c$, $c>0$ | finite | finite |
| $-bv$ | not finite | finite |
| $-bv^2$ | not finite | infinite |

A limit is not necessarily attained at a finite time. Show this using the sign or nonvanishing of the exponential/reciprocal term. To find the time to a fraction of terminal speed, solve the corresponding exact expression; if the target is outside the speed range, it is not attained.

Constant power is $P=Fv$ for collinear forward motion. With $v>0$ and resistance $R(v)$,
$$m\frac{dv}{dt}=\frac Pv-R(v).$$
If there is no resistance, $v^2=u^2+2Pt/m$. If $R=kv$, multiplying by $v$ and putting $y=v^2$ gives $dy/dt=2P/m-2ky/m$, a separable equation. Terminal speed is $\sqrt{P/k}$. The model $P/v$ is singular at rest; do not specify a positive constant-power drive starting at exactly zero speed without an additional launch model.

**Common mistake:** taking terminal speed to be the same as maximum speed on a finite interval.

**Exam tip:** distinguish the units of power (W) from force (N). Mark the equilibrium solution before separating a differential equation.'''),
('inverse-problems','Inverse Problems and Motion Analysis',r'''## Learning objectives
- Recover unknown force or resistance parameters from measured velocities and positions.
- Find maximum speed, first turning point and admissible parameter values.
- Prove non-attainment of a finite limiting position.

## Key ideas
Work backwards from the differential equation or the integrated solution. For $v=ue^{-bt}$, two positive speed measurements at times $t_1<t_2$ give $b=\ln(v_1/v_2)/(t_2-t_1)$, provided the pure linear-drag model applies. For a position-dependent acceleration $A-Bx$, the squared speed is $u^2+2Ax-Bx^2$. The maximum on a forward branch occurs at $x=A/B$ if reachable and $A,B>0$; the turning point is a positive root of the squared-speed expression.

In a problem with unknown force constant, impose the supplied event as a mathematical equation: rest means $v=0$, equilibrium means $F=0$, a stated limiting velocity requires the limit of the solution. Solve for the parameter and reject nonphysical signs. When asked to show a result, include initial conditions and the correct velocity branch, not only a final expression.

A particle can approach a finite position with positive velocity for all finite times. If $v=u-bx$ on a branch starting at O, then $dx/dt=u-bx$ gives $x=(u/b)(1-e^{-bt})$; because the exponential is strictly positive, $x<u/b$ for every finite $t$.

**Common mistake:** confusing a negative root of $v^2=0$ in a different spatial region with the first turning point.

**Exam tip:** after finding stationary candidates, compare initial, final and interior values and explain physical attainability. Include domains for any implicit logarithmic or inverse-trigonometric expression.'''),
('multistage','Multistage Motion and Exam Modelling',r'''## Learning objectives
- Determine the first event and transfer the state into the next stage.
- Combine variable force with constant acceleration or a new resistance law.
- Explain physical domains and provide a complete written derivation.

## Key ideas
Use a state table: time, position, signed velocity and active forces at the start and end of each stage. For a finite force change without an impulse, position and velocity are continuous; acceleration may jump. Reset the local time in a new stage if convenient and add the elapsed time later.

| Event | Action |
|---|---|
| Engine shuts down | Replace the driving force and retain the cutoff state. |
| Velocity first becomes zero | Check whether the particle reverses, stays at rest or approaches only asymptotically. |
| Drag changes law | Select the new separable equation and initial condition. |
| Impact occurs (cross-topic) | Use momentum/restitution at the impact, then use the outgoing velocity in the next continuous-motion model. |

For an upward launch followed by gravity-only flight, find both $v$ and $x$ at cutoff by integration. Provided the cutoff velocity is positive, add $v^2/(2g)$ to the height and $v/g$ to the elapsed time. If a new force acts only until the first stop, do not extend it past that point.

**Common mistake:** using the original launch speed as the initial speed of every stage or forgetting to add the displacement already covered.

**Exam tip:** on a multi-part question show each model switch explicitly. A good solution can earn method marks even if an earlier numerical value was wrong, where the mark scheme permits follow-through.''')]

MO_LESSONS=[
('direct','Momentum, Restitution and Direct Impacts',r'''## Learning objectives
- Choose a signed axis and write the momentum and restitution equations.
- Interpret the final velocity signs and the limiting values of restitution.
- Distinguish conservation of momentum from conservation of kinetic energy.

## Key ideas
For isolated impacts of two smooth spheres the total linear momentum is conserved over the short collision; any external impulse in the direction considered must be negligible. If A lies to the left of B, take rightwards positive and require $u_A>u_B$ at contact. Newton's experimental law relates the speed of separation to the speed of approach, along the line of centres:
$$m_Au_A+m_Bu_B=m_Av_A+m_Bv_B,$$
$$v_B-v_A=e(u_A-u_B),\qquad 0\le e\le1.$$
Solve simultaneously; a negative result indicates motion leftwards. Check $v_B\ge v_A$ afterwards. Perfectly elastic means $e=1$ and KE is conserved for this isolated smooth impact. At $e=0$ the normal velocities agree immediately after impact; in a direct collision this gives the same signed velocity. Permanent sticking requires the appropriate physical assumption. Intermediate values of $e$ give kinetic energy loss for nonzero normal approach speed.

**Optional prerequisite: impulse.** The net impulse equals the change in momentum, $I=m(v-u)$ in one dimension. It helps explain why momentum is conserved for the isolated pair, but standalone impulse and contact-time calculations are not specified in §3.6. Do not make them a core assessment target.

**Common mistake:** using speed magnitudes in signed momentum equations or assuming that momentum of an individual sphere is conserved.

**Exam tip:** draw both spheres with the same positive direction before and after impact. Allow the algebra to determine direction.'''),
('inverse-energy','Unknown Parameters and Energy Loss',r'''## Learning objectives
- Recover mass ratios, restitution and unknown velocities.
- Derive ranges for reversal, rest and same-direction motion.
- Compare kinetic energies and verify physical parameter domains.

## Key ideas
Solving the two direct-impact equations gives
$$v_A=\frac{m_Au_A+m_Bu_B-m_Be(u_A-u_B)}{m_A+m_B},\qquad v_B=v_A+e(u_A-u_B).$$
For B initially stationary with mass $km_A$ and A moving right at $u>0$,
$$v_A=\frac{1-ke}{1+k}u,\qquad v_B=\frac{1+e}{1+k}u.$$
Since $1+k>0$, A reverses if $ke>1$, comes to rest if $ke=1$, and continues forwards if $ke<1$. Always intersect a parameter condition with $0\le e\le1$ and positive mass. A strict inequality for reversal excludes the zero-velocity endpoint.

Energy loss is $\Delta E=E_{before}-E_{after}$ with $E=\sum \frac12m_i|\mathbf v_i|^2$. An optional algebraic check for direct impacts is
$$\Delta E=\frac12\frac{m_A m_B}{m_A+m_B}(1-e^2)(u_A-u_B)^2.$$
It follows by solving the two equations and expanding the two total energies. Students need not memorise it. It is useful for inverse energy problems: first write the appropriate equation and retain the root in the physical range. Use exact values until rounding.

**Common mistake:** treating a fraction of KE lost as a fraction of speed lost.

**Exam tip:** for an unknown mass use the conservation equation before substituting a measured signed velocity; check positivity and whether separation occurs.'''),
('fixed-surfaces','Direct and Oblique Impacts with Fixed Surfaces',r'''## Learning objectives
- Resolve an incident velocity parallel and perpendicular to a smooth fixed surface.
- Apply restitution only to the normal component.
- Reconstruct speed, direction and kinetic energy loss; distinguish angles from wall and normal.

## Key ideas
Take the unit normal towards the wall and a tangent parallel to the surface. If the incident normal component is positive, the outgoing components are
$$v_n=-e u_n,\qquad v_t=u_t.$$
The sphere alone does not conserve normal momentum: the fixed wall supplies an external impulse. Smoothness implies the tangential component is unchanged. The rebound speed is $\sqrt{e^2u_n^2+u_t^2}$ and KE loss is $\tfrac12m(1-e^2)u_n^2$.

When acute angles $\alpha,\beta$ are measured **from the wall**, $u_n=u\sin\alpha$ and $|u_t|=u\cos\alpha$. Thus $\tan\beta=e\tan\alpha$. When measured **from the normal**, the ratio is reversed: $\tan\beta=\tan\alpha/e$ for $e>0$. At $e=0$ the outgoing normal is zero; if the tangent is nonzero, the sphere moves along the surface, with angle $90^\circ$ from the normal. For a direct impact with $e=0$ the final velocity is zero.

For a 90-degree deflection, incoming and outgoing vectors are perpendicular: $-eu_n^2+u_t^2=0$. Confirm the obtained restitution lies in $[0,1]$.

**Common mistake:** multiplying the entire velocity by $e$ in an oblique collision.

**Exam tip:** label angles in the sketch; use the requested reference line, not whichever angle the calculator initially gives.'''),
('oblique-spheres','Oblique Impacts of Two Smooth Spheres',r'''## Learning objectives
- Identify the line of centres at the instant of contact.
- Apply momentum and restitution along the line of centres.
- Preserve each sphere's tangential component and reconstruct full outgoing velocities.

## Key ideas
Let the normal axis point from A to B and take a perpendicular tangent axis. An impact is possible only if the normal closing speed $u_{An}-u_{Bn}$ is positive. For smooth spheres the impulse is along the normal, so
$$m_Au_{An}+m_Bu_{Bn}=m_Av_{An}+m_Bv_{Bn},$$
$$v_{Bn}-v_{An}=e(u_{An}-u_{Bn}),$$
$$v_{At}=u_{At},\qquad v_{Bt}=u_{Bt}.$$
Use a table of signed components. If B was stationary it has zero tangential component afterwards; if both were moving, both tangents must be carried through separately.

| Sphere | Before (normal, tangent) | After (normal, tangent) |
|---|---|---|
| A | $(u_{An},u_{At})$ | $(v_{An},u_{At})$ |
| B | $(u_{Bn},u_{Bt})$ | $(v_{Bn},u_{Bt})$ |

For each sphere, speed is the square root of the sum of squared components. To find direction, use the correct quadrant: a negative normal component and positive tangent means an angle between 90 and 180 degrees from the positive normal. A deflection is the smaller angle between the two nonzero velocity vectors, not automatically the final direction angle.

**Common mistake:** using the full incident speeds in the restitution law, or discarding the tangential KE when finding total energy after impact.

**Exam tip:** the 2027 specimen mark scheme rewards the normal momentum equation, restitution, solved components, unchanged tangent and reconstructed speed separately. Show these steps, even for a given final result.'''),
('advanced-oblique','Advanced Oblique Impact Problems',r'''## Learning objectives
- Translate geometrical conditions and energy ratios into equations.
- Find unknown parameters, deflections and outgoing directions.
- Reject roots incompatible with the impact model.

## Key ideas
First solve the normal collision system, often symbolically. Tangential components are unchanged. Then translate the extra condition using the complete outgoing vectors $\mathbf p=(p_n,p_t)$, $\mathbf q=(q_n,q_t)$.

| Condition | Equation / check |
|---|---|
| A moves perpendicular to line of centres | $p_n=0$, $p_t\ne0$ |
| A comes to rest | $p_n=p_t=0$ |
| Directions perpendicular | $p_nq_n+p_tq_t=0$; both vectors nonzero |
| Parallel directions | $p_nq_t-p_tq_n=0$; positive dot product if same direction |
| Equal speeds | $p_n^2+p_t^2=q_n^2+q_t^2$ |
| Equal kinetic energies | $m_A(p_n^2+p_t^2)=m_B(q_n^2+q_t^2)$ |

For a stationary target of mass $km_A$, the outgoing normal velocities are $u_n(1-ke)/(1+k)$ and $u_n(1+e)/(1+k)$. The tangential velocity of the incident sphere need not vanish. Consequently its normal reversal is not the same as reversing its complete direction. If an unknown tangent is found by taking a square root, choose the sign specified by the geometry; otherwise report all feasible possibilities.

**Common mistake:** equating kinetic energies without masses, or treating a negative normal component as a 180-degree deflection.

**Exam tip:** for symbolic problems, combine the extra condition with the admissible ranges before discarding any roots. Explain why rejected roots are inadmissible.'''),
('successive','Successive Impacts in One Dimension',r'''## Learning objectives
- Update velocities after each pairwise collision and after wall rebounds.
- Determine the next event from current gaps and closing speeds.
- Derive conditions for further collisions and no further collisions.

## Key ideas
Use a timeline. Immediately after one collision, record the positions and signed velocities of all bodies. Between events on a smooth horizontal line, velocities are constant. For A behind B, the surface gap is $d=x_B-x_A-r_A-r_B$ if finite radii are specified. If $v_A>v_B$, the next possible time is $d/(v_A-v_B)$; if the gap is positive and closing speed is zero or negative, there is no catch-up. For negligible-size particles the gap is the coordinate difference. At a wall, a finite sphere's centre is a radius from the surface at contact.

Compare all positive candidate event times and use the earliest one. Recompute them after the event. A second collision must actually be possible; a time with negative duration is not an event. Do not assume all three spheres collide simultaneously. If a question specifies a sequence, check the relevant separation conditions rather than applying conservation of momentum to the wrong pair.

When B rebounds from a wall and both A and B move left, B catches A only if its leftward speed is strictly greater (given a positive gap and no other intervening wall). Equality of speeds gives no new collision. Intersect all conditions with $0\le e\le1$.

**Common mistake:** using the original separation after one of the spheres has already moved.

**Exam tip:** keep a table of positions, signed velocities and elapsed times at each event; use a strict inequality for catch-up.'''),
('multiple-surfaces','Multiple Surfaces and Repeated Rebounds',r'''## Learning objectives
- Apply restitution in new local axes at each impact with a fixed smooth surface.
- Handle perpendicular and non-perpendicular walls.
- Analyse repeated vertical bounces and energy losses.

## Key ideas
At each impact identify a unit normal $\mathbf n$ directed towards that surface and an orthogonal tangent. Resolve the incident velocity in these axes. In global coordinates an equivalent compact expression is
$$\mathbf v=\mathbf u-(1+e)(\mathbf u\cdot\mathbf n)\mathbf n.$$
It follows because only the normal component changes from $u_n$ to $-eu_n$. You can obtain the same result with ordinary trigonometric resolution, so matrix methods are not required. Check $\mathbf u\cdot\mathbf n>0$ before applying the collision rule. For a second wall choose its own normal; do not apply the first wall's reflection rule twice in the original axes. If positions and wall lines are given, find the positive travel time to each possible wall and select the earliest accessible contact.

For mutually perpendicular walls with normals along the x and y axes, two specified consecutive impacts give $(-e_1u_x,-e_2u_y)$, provided the contacts actually occur in that order. For a smooth horizontal floor, vertical rebound speed is $e$ times the downward incident speed. With gravity only between bounces, successive heights have ratio $e^2$ and times between contacts ratio $e$. For $0<e<1$ the ideal geometric series may have a finite limit; real deformation and contact duration are outside this ideal model.

**Common mistake:** multiplying both components by restitution at every wall.

**Exam tip:** draw a fresh normal/tangent diagram for each surface and express the next incoming vector in its axes. Keep exact trig ratios and check physical approach.'''),
('combined','Combined Mechanics and Exam Modelling',r'''## Learning objectives
- Combine impacts with projectile motion, springs, circular motion and resistance.
- Select conservation laws at the correct stage and transfer the outgoing state.
- Write a complete Paper 3 solution with physical checks.

## Key ideas
A short collision and a subsequent continuous motion are different stages. During an isolated direct impact use momentum and restitution; kinetic energy generally changes. During subsequent free flight, use projectile equations; during subsequent elastic compression, use energy with the kinetic energy of the appropriate outgoing body. A new differential equation starts at the post-impact speed, not the original launch speed.

| Stage | Required method |
|---|---|
| Projectile strikes a fixed smooth floor | Resolve normal and tangent; use restitution in the vertical component. |
| Post-impact free flight | Use the new initial components and flight geometry. |
| Impact then spring compression | Compute the target's outgoing speed, then balance its KE with EPE. |
| Impact then circular motion | Compute the outgoing tangential speed, then check radial forces and energy. |
| Impact then drag | Use the outgoing speed as the initial condition of a separable equation. |

For a particle on a light inextensible string launched from the lowest point, $v_{top}^2=u^2-4gr$; full circle requires $u^2\ge5gr$ because tension at the top must be nonnegative. Apply this to the speed immediately after impact. Label cross-topic questions with the other section number and only release them after the prerequisite chapter.

**Common mistake:** conserving kinetic energy across an inelastic impact and the subsequent conservative motion as if it were a single process.

**Exam tip:** show separate working blocks for each phase. Check direction, energy loss, restitution range and physical feasibility before giving the final answer.''')]

# --- Package generation and lesson/test export ---
INFO=[dict(key='linear',prefix='lm9231',name='Linear Motion under a Variable Force',section='3.5',stem='Linear_Motion_9231',families=LM,lessons=LM_LESSONS,exam=42,existing=[8,24,33],routes=['fm_variable_time','fm_variable_position','fm_variable_resistance','fm_variable_limits'],slug='linear-motion-variable-force',book='Chapter 17, pp. 398–409',examples=[[0,1],[4,26],[7,25],[9,10],[13,24,14],[29,17],[19,20],[21,23]],priority=[12,13,14,24,27,29,19,20,17,21,22,23]),dict(key='momentum',prefix='mo9231',name='Momentum',section='3.6',stem='Momentum_9231',families=MO,lessons=MO_LESSONS,exam=46,existing=[8,24,39],routes=['fm_momentum_direct','fm_momentum_surfaces','fm_momentum_spheres','fm_momentum_successive'],slug='momentum-and-impacts',book='Chapter 18, pp. 410–429',examples=[[0,1],[3,5,24],[7,8],[10,11],[13,25,26],[16,17,27],[19,20],[21,28]],priority=[3,4,5,7,8,10,11,12,13,14,16,17,19,24,26,27])]

def qmeta(info,f,i,mode,n,stem):
    lid=f['lesson']; return {'id':f"{info['prefix']}-{mode.lower()}-{n:03d}",'topic_id':f"{info['prefix']}-{lid:02d}-{info['lessons'][lid-1][0]}",'lesson':lid,'mode':mode,'skill':f['skill'],'model_family':f['title'],'difficulty':'exam' if mode=='WRITTEN' else 'core','source':'Original Maths4U practice; not an official Cambridge question.','syllabus':'9231 §'+info['section'],'cross_topic':f['cross_topic'],'g_m_s2':10,'prompt_md':stem}
def options(p,seed):
    a=p['answer']; z=S.sympify(a['expression']); vals=[z]; rng=random.Random(seed)
    # Numerical distractors are designed to catch factor, sign or omitted-term errors. Use positive distractors for magnitudes.
    signed=any(s in p['prompt_md'].lower() for s in ['signed','component','velocity of a','velocity of b','velocity of the'])
    cand=[z/2,2*z,-z if signed else z+1,z+1,z-1,z+2,3*z/2,abs(z)+3]
    if a.get('unit')=='degrees':cand=[90-z,180-z,z/2,z+10,z-10,45,60,30,120]
    if 'coefficient of restitution' in p['prompt_md'].lower() or 'restitution'==p['prompt_md'].lower().replace('find ','').strip('.'):cand=[R(1,5),R(1,4),R(1,3),R(1,2),R(2,3),R(3,4),R(4,5),R(1)]
    for w in cand:
        w=sx(w)
        if not signed and float(w)<0:continue
        if all(abs(float(w-y))>1e-7*max(1,abs(float(w)),abs(float(y))) and (a.get('unit')!='degrees' or round(float(w),1)!=round(float(y),1)) for y in vals):vals.append(w)
        if len(vals)==4:break
    while len(vals)<4:vals.append(z+len(vals)+10)
    displays=[ans(w,a.get('unit',''),a.get('exact_required',False))['display'] for w in vals]; ix=list(range(4));rng.shuffle(ix)
    return [displays[i] for i in ix],ix.index(0)
def renderparts(stem,parts,include_answers=True):
    result=[stem,'']
    for n,p in enumerate(parts):result.append(f'**({chr(97+n)})** {p["prompt_md"]} [{p["marks"]}]\n')
    if include_answers:
        result.append('**Worked solution**\n')
        for n,p in enumerate(parts):result.append(f'**({chr(97+n)})** '+p['solution_md']+'\n')
    return '\n'.join(result)

def build(info):
    root=OUT/(info['stem']+'_Codex');root.mkdir(exist_ok=True); fam=info['families']; questions=[]; ctr=collections.Counter(); fixtures=[]
    def add(f,mode,stem,part=None,parts=None,j=None):
        ctr[mode]+=1; q=qmeta(info,f,0,mode,ctr[mode],stem)
        if mode=='WRITTEN':q.update(parts=parts,marks=sum(p['marks'] for p in parts));
        else:
            q.update(part);q['prompt_md']=stem+'\n\n'+part['prompt_md'] if stem else part['prompt_md'];q.pop('distractors',None)
            if mode=='MC':
                opts,index=options(part,ctr[mode]*31+len(stem));q.update(options_md=opts,correct_option_index=index)
        q['variant_index']=j; questions.append(q);return q
    # 30 conceptual MCQs and 42 computational MCQs; 96 standalone short questions; 42/46 multipart questions.
    for i,f in enumerate(fam):
        q,c,wrong=f['concept']; ctr['MC']+=1; o=qmeta(info,f,i,'MC',ctr['MC'],q); opt=[c]+wrong; ix=list(range(4));random.Random(9231+i).shuffle(ix)
        o.update(answer={'type':'choice','display':c},options_md=[opt[z] for z in ix],correct_option_index=ix.index(0),hint_md='Review the definition and its physical conditions.',solution_md='**Correct answer:** '+c+'.',marks=1,mark_scheme=[{'code':'B1','marks':1,'criterion':c}],difficulty='foundation');questions.append(o)
        for h in range(1+(i in info['priority'][:12])):
            j=2+h; stem,parts=f['fn'](j); avail=[p for p in parts if p['answer']['type']=='numeric'];assert avail,(f['skill'],j)
            add(f,'MC',stem,part=avail[(i+h)%len(avail)],j=j)
        for h in range(3+(i in info['priority'][:6])):
            j=4+h;stem,parts=f['fn'](j);avail=[p for p in parts if p['answer']['type']!='manual'];add(f,'SHORT',stem,part=avail[(i+h)%len(avail)],j=j)
        for h in range(1+(i in info['priority'][:info['exam']-30])):
            j=8+h;stem,parts=f['fn'](j); add(f,'WRITTEN',stem,parts=parts,j=j)
    assert ctr=={'MC':72,'SHORT':96,'WRITTEN':info['exam']},(info['key'],ctr)
    # Create actual answer checker fixtures from bank, preserving canonical expressions and precision.
    for q in questions:
        a=q.get('answer')
        if a and a.get('type')=='symbolic' and len(fixtures)<12:
            z=S.sympify(a['expression']);fixtures.append({'question_id':q['id'],'domain':a.get('domain'),'canonical':str(z),'accept':[str(S.expand(z)),str(S.factor(z))],'reject':[str(z+1)],'note':'Production checker must use declared domains; exact form required.'})
    out={'schema_version':'arena-content-package-1','course_id':'maths4u-9231-mechanics','chapter_name':info['name'],'syllabus':'9231 §'+info['section'],'g_m_s2':10,'questions':questions}
    dump(root/'practice/questions.json',out);dump(root/'qa/answer_checker_cases.json',fixtures)
    counts=collections.defaultdict(collections.Counter)
    for q in questions:counts[q['lesson']][q['mode']]+=1
    dump(root/'practice/manifest.json',{'counts':dict(ctr),'total':len(questions),'model_families':len(fam),'per_lesson':counts,'manual_written_parts':sum(p['answer']['type']=='manual' for q in questions if q['mode']=='WRITTEN' for p in q['parts'])})
    review=['# '+info['name']+' — Practice bank','Original practice. Answers and marking guidance are for review; keep them hidden during assessment.']
    for q in questions:
        review.append('## '+q['id']+' | '+q['model_family']+'\n')
        if q['mode']=='WRITTEN':review.append(renderparts(q['prompt_md'],q['parts']));review.append('**Marking guidance**\n'+'\n'.join(f'- ({chr(97+i)}) {r["code"]}: {r["criterion"]}' for i,p in enumerate(q['parts']) for r in p['mark_scheme']))
        else:
            review.append(q['prompt_md']);
            if q['mode']=='MC':review.append('\n'.join(f'- {chr(65+i)}. {a}' for i,a in enumerate(q['options_md'])))
            review.append(q['solution_md'])
    write(root/'practice/bank_review.md','\n\n'.join(review))
    manifest=[]; allnotes=['# '+info['name']+'\n\nCambridge International Further Mathematics 9231 | Paper 3 | Section '+info['section']+'\n\nOriginal Maths4U Arena student notes. For 2026–2027 examinations. Use $g=10\\,\\mathrm{m\\,s^{-2}}$ unless stated otherwise.\n']
    for n,(slug,title,content) in enumerate(info['lessons'],1):
        lead=f'# Lesson {n} — {title}\n\n'
        # Use a fixed original model illustration, generated below, both SVG source and PDF-friendly PNG.
        fig=f'![Lesson {n}: {title} (schematic unless axes are numbered).](assets/lesson-{n:02d}.png)'
        pieces=[lead,content,fig,'## Worked examples']
        for i,idx in enumerate(info['examples'][n-1],1):
            f=fam[idx];stem,parts=f['fn'](0);pieces.append(f'### Example {i}. {f["title"]}\n\n'+renderparts(stem,parts))
        available=[f for f in fam if f['lesson']==n]; f=available[-1]; cq,ca,wrong=f['concept']; pieces.append('## Stop & Think\n\n'+cq+'\n\n**Reveal:** '+ca+'.')
        st,pa=f['fn'](1); pa=pa[:2];pieces.append('## Your Turn\n\n'+renderparts(st,pa,False)+'\n\n**Check your working**\n\n'+'\n\n'.join('('+chr(97+i)+') '+p['solution_md'] for i,p in enumerate(pa)))
        pieces.append('## Practice pathway\n\nStart with the MCQ and short-answer items tagged to this lesson; then solve the multipart exam-style questions without opening hints. Use the marking guidance to award method marks.\n')
        full='\n\n'.join(pieces);file=f'{n:02d}-{slug}.md';write(root/'lessons'/file,full.replace('](assets/','](../assets/'));allnotes.append(full);manifest.append({'id':f"{info['prefix']}-{n:02d}-{slug}",'title':title,'file':file,'order':n,'syllabus':'9231 §'+info['section']})
    dump(root/'lessons/manifest.json',manifest);write(root/'THEORY.md','\n\n'.join(allnotes))
    # Independent chapter tests: new parameter variants, not counted in main bank. Each uses four substantial questions.
    sets=[[0,7,13,21],[4,10,24,19]] if info['key']=='linear' else [[0,7,10,16],[4,13,19,28]]
    tests=[]
    for idx,ids in enumerate(sets,1):
        qs=[]; stu=['# Chapter Test '+('A' if idx==1 else 'B')+' — '+info['name'],'Answer all questions. Show all working. Use $g=10\\,\\mathrm{m\\,s^{-2}}$ unless stated otherwise. Give non-exact numerical answers to 3 significant figures (angles in degrees to 1 decimal place). This is original chapter practice, not an official paper.']
        sol=['# Teacher solutions — Test '+('A' if idx==1 else 'B')]
        for n,fi in enumerate(ids,1):
            f=fam[fi];st,pa=f['fn'](10+idx);q=qmeta(info,f,fi,'WRITTEN',n,st);q['id']=f'{info["prefix"]}-test-{idx}-{n}';q.update(parts=pa,marks=sum(p['marks'] for p in pa));qs.append(q);stu.append(f'## Question {n} [{q["marks"]}]\n\n'+renderparts(st,pa,False));sol.append(f'## Question {n}\n\n'+renderparts(st,pa)+'\n\n**Marking guidance**\n'+'\n'.join(f'- ({chr(97+i)}) {r["code"]}: {r["criterion"]}' for i,p in enumerate(pa) for r in p['mark_scheme']))
        total=sum(q['marks'] for q in qs);stu.insert(2,f'**Total: {total} marks. Suggested time: {math.ceil(total*1.8)} minutes.**'); tests.append({'test':idx,'marks':total,'questions':qs});write(root/f'practice/test-{idx}-student.md','\n\n'.join(stu));write(root/f'practice/test-{idx}-teacher.md','\n\n'.join(sol))
    dump(root/'practice/chapter_tests.json',tests)
    print(info['key'],dict(ctr),'tests',[z['marks'] for z in tests],flush=True)

if __name__=='__main__':
    import argparse
    parser=argparse.ArgumentParser(description='Regenerate implementation-neutral chapter content in a scratch directory')
    parser.add_argument('--chapter', choices=['linear','momentum','both'],default='both')
    parser.add_argument('--output-dir',type=Path,default=OUT)
    a=parser.parse_args();OUT=a.output_dir.resolve()
    for info in INFO:
        if a.chapter in (info['key'],'both'):build(info)
