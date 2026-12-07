# Reviewed teaching checkpoints, separate from the saved owner source bytes.
import sympy as S

def scalar(expected,unit='',precision='3sf'):
 return dict(kind='scalar',expected=str(expected),precision=precision,unit=unit)
def symbolic(expected,variables,unit=''):return dict(kind='symbolic',expected=str(expected),variables=variables,unit=unit)
def pair(*items):return dict(kind='pair',items=list(items))
def numeric(key,label,value,unit='',precision='3sf'):
 return dict(key=key,label=label,type='number',expected=str(value),mechanics=scalar(value,unit,precision))
def symbolic_field(key,label,value,variables):return dict(key=key,label=label,type='polynomial',expected=str(value),variables=variables,mechanics=symbolic(value,variables))
def choice(key,label,correct,*wrong):
 import hashlib
 values=[correct,*wrong];offset=hashlib.sha256((key+label).encode()).digest()[0]%len(values);values=values[offset:]+values[:offset]
 return dict(key=key,label=label,type='choice',expected=str(values.index(correct)),options={str(i):v for i,v in enumerate(values)})
TEACHING={
 ('projectiles',1):dict(
 stop=[choice('decision','Which components vanish at the highest point?',r'$v_y$ and $a_x$',r'$v_x$ and $v_y$',r'$v_y$ and $a_y$',r'All four components')],
 yt=[[numeric('height','Height above the floor','12.4','m'),numeric('speed','Speed','10','m/s')],[numeric('ux','Initial horizontal component','10','m/s'),numeric('uy','Initial vertical component','10*sqrt(3)','m/s')]],
 glossary=[('Projectile','A particle moving freely under uniform gravity only.'),('Signed component','A velocity value whose sign records direction along a chosen axis.'),('Launch height','The height of the launch point above the floor.'),('Displacement','A change in position measured from the chosen origin.'),('Speed','The magnitude of velocity, not either individual component.')],
 revision=r'''## One clock, two directions
$$x=u_xt,\qquad H=h+u_yt-\frac12gt^2.$$
$$v_x=u_x,\qquad v_y=u_y-gt,\qquad v=\sqrt{v_x^2+v_y^2}.$$
Use $u_x=u\cos\theta$, $u_y=u\sin\theta$ for an angle from the horizontal. Interchange sine and cosine when the given angle is from the vertical. Gravity is downwards during the whole flight.
**Example.** For $(u_x,u_y)=(15,20)$, $h=0$, at $t=1.2$: $(x,H)=(18,16.8)$ and $(v_x,v_y)=(15,8)$. Speed is $17$ m/s, direction $28.1^\circ$ above horizontal.
**Physical check.** Stop at the first ground contact. A downward release reaches its greatest height at release.''',
 revision_check=r'For $h=7$, $(u_x,u_y)=(8,12)$ and $t=0.6$, obtain $H=12.4$ m and speed $10$ m/s.',
 explorer='flight',prerequisite='Recall signed constant-acceleration equations, resolving a vector from either axis, Pythagoras and inverse tangent. The optional entry diagnostic identifies prerequisite gaps.',
 extra_example=(r'A projectile starts at the origin with components $(8,12)$ m/s. Find its position and direction at $t=2$ s.',[r'$x=8(2)=16$ m and $y=12(2)-5(2)^2=4$ m. The velocity is $(8,-8)$ m/s.',r'The speed is $8\sqrt2$ m/s and direction is $45^\circ$ below the horizontal. Its landing time is $2.4$ s, so the requested event occurs before impact.'])
 )
}

def verify_teaching(chapter,n):
 # Independent calculations of every manuscript example/check in this stage.
 if (chapter,n)==('projectiles',1):
  ux,uy,t=S.Integer(15),S.Integer(20),S.Rational(6,5)
  assert (ux*t,uy*t-5*t*t,ux,uy-10*t)==(18,S.Rational(84,5),15,8)
  assert S.sqrt(ux**2+(uy-10*t)**2)==17
  assert 18-4-5==9 and (12,-4-10)==(12,-14)
  assert 7+12*S.Rational(3,5)-5*S.Rational(3,5)**2==S.Rational(62,5)
  assert S.sqrt(8**2+(12-6)**2)==10
  assert 20*S.sin(S.pi/6)==10 and S.simplify(20*S.cos(S.pi/6)-10*S.sqrt(3))==0
  assert 12*2-5*4==4 and 12-20==-8 and S.Rational(24,10)>2
  return dict(sourceExamples=2,additionalExamples=1,stop=1,yourTurns=2,independentAssertions=9)
 if (chapter,n)==('projectiles',2):
  t=S.symbols('t');assert S.solve(15*t-5*t*t-10,t)==[1,2];assert S.Rational(15**2,20)==S.Rational(45,4)
  T=(S.sqrt(61)-1)/5;assert S.simplify(12-2*T-5*T*T)==0;assert S.simplify(-2-10*T+2*S.sqrt(61))==0
  assert 100+244==344 and S.sqrt(481)**2==9**2+20**2
  assert S.Rational(2*10,10)==2 and 18*2==36 and S.Rational(100,20)==5
  assert S.Rational(2*16,10)==S.Rational(16,5) and S.Rational(16**2,20)==S.Rational(64,5)
  return dict(sourceExamples=2,additionalExamples=1,stop=1,yourTurns=2,independentAssertions=10)
 if (chapter,n)==('projectiles',3):
  A,C=S.Rational(3,4),S.Rational(1,40);ux=S.sqrt(10/(2*C));uy=A*ux
  assert S.simplify(ux-10*S.sqrt(2))==0 and S.simplify(uy-15*S.sqrt(2)/2)==0
  assert S.simplify(S.sqrt(ux*ux+uy*uy)-25*S.sqrt(2)/2)==0 and A/C==30 and A*A/(4*C)==S.Rational(45,8)
  assert S.solve([8*S.Symbol('A')-64*S.Symbol('C')-6,24*S.Symbol('A')-576*S.Symbol('C')-6],[S.Symbol('A'),S.Symbol('C')])=={S.Symbol('A'):1,S.Symbol('C'):S.Rational(1,32)}
  assert S.simplify(S.sqrt(10/(2*S.Rational(1,50)))-5*S.sqrt(10))==0 and S.Rational(15,10)*12-S.Rational(1,20)*144==S.Rational(54,5)
  return dict(sourceExamples=2,additionalExamples=1,stop=1,yourTurns=2,independentAssertions=8,sourceOmission='Common mistake supplied in native adaptation')
 if (chapter,n)==('projectiles',4):
  k=S.symbols('k');roots=S.solve(2*k*k-10*k+7,k);assert roots==[(5-S.sqrt(11))/2,(5+S.sqrt(11))/2]
  for v in roots:assert S.simplify(16*v-S.Rational(16,5)*(1+v*v)-8)==0
  assert roots[0]<1 and roots[1]>1
  assert S.simplify(S.sqrt(S.Rational(1440,7))-12*S.sqrt(70)/7)==0
  assert S.sqrt(2*10*9)==6*S.sqrt(5) and S.simplify(48*10/(12*S.sqrt(5))-8*S.sqrt(5))==0
  assert S.sqrt((6*S.sqrt(5))**2+(8*S.sqrt(5))**2)==10*S.sqrt(5)
  assert S.solve(5*k*k-20*k+15,k)==[1,3] and S.sqrt(12**2+15**2)==3*S.sqrt(41)
  return dict(sourceExamples=3,additionalExamples=0,stop=1,yourTurns=2,independentAssertions=10)
 if (chapter,n)==('projectiles',5):
  assert 1-S.Rational(2*20,30)==-S.Rational(1,3)
  assert S.simplify(S.sqrt(150*(1+S.Rational(1,9)))-5*S.sqrt(60)/3)==0
  A,C=S.symbols('A C');assert S.solve([12*A-144*C-3,A-24*C+S.Rational(1,2)],[A,C])=={A:1,C:S.Rational(1,16)}
  assert S.sqrt(80+80)==4*S.sqrt(10)
  t=S.Rational(3);assert 20-10*t==-10 and 10*t==30 and 20*t-5*t*t==15
  x=S.symbols('x');assert S.solve(2*x-x*x/20-x+15,x)==[-10,30]
  assert S.Rational(16+12,10)==S.Rational(14,5) and S.Rational(4,5)-S.Rational(4,100)*30==-S.Rational(2,5)
  return dict(sourceExamples=3,additionalExamples=0,stop=1,yourTurns=2,independentAssertions=9)
 if (chapter,n)==('projectiles',6):
  assert S.Rational(10*12**2,2*S.Rational(1,2)*(12-4))==180
  t=S.Rational(12,5);assert 18*t-5*t*t==S.Rational(1,2)*12*t and 18-10*t==-6
  assert S.sqrt((12*t)**2+(6*t)**2)==72*S.sqrt(5)/5
  k=S.symbols('k');assert S.solve(k*k-4*k+3,k)==[1,3]
  assert S.sqrt(S.Rational(10*18**2,18-6))==3*S.sqrt(30)
  assert 15*2-5*4==S.Rational(1,2)*10*2
  return dict(sourceExamples=3,additionalExamples=0,stop=1,yourTurns=2,independentAssertions=7)
 if (chapter,n)==('projectiles',7):
  t=S.Rational(3,2);assert 10*t==20-10*(t-1) and 15*t-5*t*t==S.Rational(45,4) and 20*(t-1)-5*(t-1)**2==S.Rational(35,4)
  assert 8*(3+S.Rational(18,10))==S.Rational(192,5) and S.Rational(9**2,20)==S.Rational(81,20)
  vs=3*S.sqrt(3)-4;vn=(3+4*S.sqrt(3))/2
  assert S.simplify(vs*S.sqrt(3)/2-vn/2-(S.Rational(15,4)-3*S.sqrt(3)))==0
  assert S.simplify(vs/2+vn*S.sqrt(3)/2-(1+9*S.sqrt(3)/4))==0
  assert 8*2==24-4*2 and 20*2-5*4==20 and 10*S.Rational(18,10)==18
  return dict(sourceExamples=3,additionalExamples=0,stop=1,yourTurns=2,independentAssertions=9)
 if (chapter,n)==('projectiles',8):
  t=(S.sqrt(2)+S.sqrt(10))/4;uy=5*S.sqrt(2)/2
  assert S.simplify(S.Rational(5,2)+uy*t-5*t*t)==0 and S.Rational(5,2)+uy*uy/20==S.Rational(25,8)
  c=-S.Rational(3,4);v2=85-40*(1-c);assert v2==-20*c==15
  H=1+2*(1-c);assert H==S.Rational(9,2) and H+v2*(1-c*c)/20==S.Rational(309,64)
  assert S.sqrt(100+S.Rational(25,2)**2)==5*S.sqrt(41)/2 and S.Rational(2,5)*S.Rational(25,2)==5
  assert 64-30==34 and S.Rational(3,2)+S.Rational(34,80)==S.Rational(77,40)
  assert S.sqrt(2*10*5)==10 and 12*(2*S.Rational(1,2)*10/10)==12
  return dict(sourceExamples=3,additionalExamples=0,stop=1,yourTurns=2,independentAssertions=10)
 if (chapter,n)==('equilibrium',1):
  assert 3*8-2*6==12 and -15*S.Rational(8,10)==-12
  assert 2*(-7)-3*4==-26 and (12+18)==30 and S.Rational(18*5,30)==3
  assert 5*12*S.sin(S.pi/6)==30
  return dict(sourceExamples=2,additionalExamples=1,stop=1,yourTurns=2,independentAssertions=6)
 if (chapter,n)==('equilibrium',2):
  T=S.Rational(60*2+40*4,2);assert T==140 and T*S.cos(S.pi/6)==70*S.sqrt(3) and 100-T/2==30
  assert S.sqrt((70*S.sqrt(3))**2+30**2)==20*S.sqrt(39)
  assert S.Rational(80*2,3)==S.Rational(160,3) and S.Rational(840-270,120)==S.Rational(19,4)
  assert S.simplify(S.Rational(48,2)/S.sin(S.pi/3))==16*S.sqrt(3) and S.Rational(60*S.Rational(5,2)+40*4,3)==S.Rational(310,3)
  return dict(sourceExamples=3,stop=1,yourTurns=2,independentAssertions=7)
 if (chapter,n)==('equilibrium',3):
  assert S.Rational(18+48+30,24)==4 and S.Rational(32+40,24)==3
  r=S.symbols('r',positive=True);assert S.simplify(2*S.pi*r*(2*r/S.pi)/(2*r+2*S.pi*r)-2*r/(1+S.pi))==0
  assert S.simplify(r*S.sin(S.pi/4)/(S.pi/4)/S.sqrt(2)-2*r/S.pi)==0
  assert S.Rational(4*2+3*4,7)==S.Rational(20,7) and S.Rational(3*S.Rational(3,2),7)==S.Rational(9,14)
  assert S.Rational(3*3+2*6,5)==S.Rational(21,5)
  return dict(sourceExamples=3,stop=1,yourTurns=2,independentAssertions=6)
 if (chapter,n)==('equilibrium',4):
  assert S.Rational(400-32,76)==S.Rational(92,19) and S.Rational(320-24,76)==S.Rational(74,19)
  joined=(72+12*S.pi+S.Rational(16,3))/(24+2*S.pi);assert abs(float(joined)-3.80)<.005
  k=S.symbols('k');assert S.solve(4*(8+4*k)-16-20*k,k)==[4]
  assert S.Rational(12*3+6*2,18)==S.Rational(8,3) and S.Rational(12*1+6*S.Rational(8,3),18)==S.Rational(14,9)
  assert S.Rational(-3,25-1)==-S.Rational(1,8)
  return dict(sourceExamples=3,stop=1,yourTurns=2,independentAssertions=6)
 if (chapter,n)==('equilibrium',5):
  assert (4*2+S.Rational(2,3)*S.Rational(35,8))/(4+S.Rational(2,3))==S.Rational(131,56)
  assert S.Rational(18*S.Rational(9,2)-S.Rational(2,3)*S.Rational(3,2),18-S.Rational(2,3))==S.Rational(60,13)
  assert S.Rational(60,13)-2==S.Rational(34,13) and 6-S.Rational(60,13)==S.Rational(18,13)
  assert (20*S.Rational(5,2)-S.Rational(17,4))/19==S.Rational(183,76)
  assert (S.Rational(4,3)-S.Rational(2,3)*S.Rational(3,8))/2==S.Rational(13,24) and S.Rational(9*8,3)==24
  return dict(sourceExamples=3,stop=1,yourTurns=2,independentAssertions=7)
 if (chapter,n)==('equilibrium',6):
  assert S.Rational(12*3+8*1,20)==S.Rational(11,5) and S.Rational(12*1+8*4,20)==S.Rational(11,5)
  assert abs(float(S.atan(S.Rational(11,19))*180/S.pi)-30.1)<.05
  assert abs(float(S.atan(S.Rational(131,56))*180/S.pi)-66.9)<.05
  for x in [3-S.sqrt(3),3+S.sqrt(3)]:assert 0<x<6 and S.simplify(3/abs(3-x)-S.sqrt(3))==0
  assert S.Rational(1,1)/S.Rational(6,4)==S.Rational(2,3)
  return dict(sourceExamples=3,stop=1,yourTurns=2,independentAssertions=7)
 if (chapter,n)==('equilibrium',7):
  assert S.Rational(100*S.Rational(5,2)*S.Rational(3,5)+200*2*S.Rational(3,5),4)==S.Rational(195,2)
  assert S.Rational(195,2)/300==S.Rational(13,40) and S.Rational(480-150,120)==S.Rational(11,4)
  assert (40-30,40+30)==(10,70) and (20-15,20+15)==(5,35)
  assert S.simplify(S.cot(S.pi/3)/2-S.sqrt(3)/6)==0
  for v in [0,10]:assert 50-v<=S.Rational(1,2)*(100-v) and abs(v)<=S.Rational(1,4)*(50-v)
  return dict(sourceExamples=3,stop=1,yourTurns=2,independentAssertions=8)
 if (chapter,n)==('equilibrium',8):
  assert S.Rational(2,4)==S.Rational(1,2) and S.Rational(35,100)<S.Rational(1,2)
  assert S.Rational(160)*S.Rational(3,10)/S.Rational(8,10)==60 and S.Rational(2,5)*160==64
  sliding=40/(S.sqrt(3)/2+S.Rational(1,5));toppling=100/S.sqrt(3);assert sliding<toppling and 100-sliding/2>0
  assert abs(float(S.atan(S.Rational(8,3))*180/S.pi)-69.4)<.05 and S.Rational(1,3)==S.Rational(1,1)/3
  return dict(sourceExamples=3,stop=1,yourTurns=2,independentAssertions=7)
 if (chapter,n)==('equilibrium',9):
  assert (2*1+S.Rational(2,3)*S.Rational(19,8))/(2+S.Rational(2,3))==S.Rational(43,32)
  assert S.Rational(2,3)*S.Rational(3,8)/S.Rational(3,4)==S.Rational(1,3)
  assert S.Rational(16*2-4*3,12)==S.Rational(5,3) and S.Rational(5,3)/(4-S.Rational(5,3))==S.Rational(5,7)
  assert S.Rational(131,56)>2 and S.Rational(56,131)<S.Rational(1,2)
  assert (50*S.Rational(4,5)-40)==0 and (360-50*S.Rational(36,5))==0
  return dict(sourceExamples=3,stop=1,yourTurns=2,independentAssertions=7)
 raise ValueError(('Unreviewed lesson',chapter,n))

TEACHING['projectiles',2]=dict(
 stop=[choice('decision','When is the apex halfway through the flight?', 'For an upward launch returning to the launch level.', 'For every projectile.', 'Whenever horizontal velocity is constant.', 'For a downward launch from any height.')],
 yt=[[numeric('time','Time of flight','2','s'),numeric('range','Horizontal range','36','m'),numeric('height','Greatest height','5','m')],[numeric('speed','Impact speed','sqrt(481)','m/s'),numeric('range','Horizontal range','18','m')]],
 glossary=[('Flight time','Elapsed time to the specified first impact.'),('Range','Horizontal displacement to the specified landing point.'),('Greatest height','Highest permitted point during the physical flight.'),('Apex','An airborne point where vertical velocity is zero.'),('Height crossing','A time when the projectile reaches the stated height; it may occur twice.')],
 revision=r'''## Choose the event first
For $u_y>0$, the rise above launch is $u_y^2/(2g)$ at time $u_y/g$.
Only for return to launch level:
$$T=\frac{2u_y}{g},\qquad R=\frac{u^2\sin2\theta}{g}.$$
For launch height $h$ above the floor, use
$$T=\frac{u_y+\sqrt{u_y^2+2gh}}{g},\quad R=u_xT.$$
**Example.** From $h=12$, $(u_x,u_y)=(10,-2)$: $T=(\sqrt{61}-1)/5\approx1.36$ s, $R\approx13.6$ m and impact speed $\sqrt{344}\approx18.5$ m/s.
A downward release has maximum height $h$; discard times before launch or after first impact.''',
 revision_check=r'From ground with components $(18,10)$: $T=2$ s, $R=36$ m and greatest height $5$ m.',
 explorer='heights',prerequisite='First complete components and the distinction between launch displacement and height above ground. Recall quadratic roots and the sign of a downward-opening quadratic.',
 extra_example=(r'An upward launch from level ground has components $(12,16)$ m/s. Derive its flight time, range and greatest height.',[r'$0=t(16-5t)$ gives $T=16/5=3.2$ s after discarding launch time.',r'$R=12(16/5)=38.4$ m. Set $v_y=16-10t=0$ at $t=1.6$ s; the height is $16^2/20=12.8$ m. The apex is halfway through this equal-level flight.'])
)

TEACHING['projectiles',3]=dict(
 stop=[choice('decision','What is shared when horizontal components agree?', 'The quadratic coefficient is the same; the linear coefficient can differ.', 'The whole trajectory is identical.', 'The time of flight must be equal.', 'The vertical velocity is constant.')],
 yt=[[numeric('ux','Initial horizontal component','5*sqrt(10)','m/s'),numeric('uy','Initial vertical component','5*sqrt(10)/2','m/s')],[numeric('height','Height at the marker','10.8','m')]],
 glossary=[('Cartesian trajectory','A relation between the two position coordinates after eliminating time.'),('Linear coefficient','The initial vertical-to-horizontal velocity ratio.'),('Quadratic coefficient','A negative coefficient fixed by gravity and the horizontal speed.'),('Coefficient comparison','Equating corresponding coefficients of two identical polynomial expressions.'),('Physical trajectory','Only the part followed before the first impact.')],
 revision=r'''## Eliminate the same time
For $u_x\ne0$, substitute $t=x/u_x$ into $y=u_yt-gt^2/2$:
$$y=\frac{u_y}{u_x}x-\frac{g}{2u_x^2}x^2=x\tan\theta-\frac{gx^2}{2u^2\cos^2\theta}.$$
For $y=Ax-Cx^2$, $C>0$:
$$u_x=\sqrt{\frac{g}{2C}},\quad u_y=Au_x.$$
**Example.** $y=3x/4-x^2/40$ gives $(u_x,u_y)=(10\sqrt2,15\sqrt2/2)$, speed $25\sqrt2/2$, angle $36.9^\circ$, range $30$ and greatest height $45/8$.
A quoted formula alone is not its derivation. Use height $H=h+y$ when the origin is above the floor.''',
 revision_check=r'For $y=x/2-x^2/50$, recover $u_x=5\sqrt{10}$ and $u_y=5\sqrt{10}/2$.',
 explorer='trajectory',prerequisite='Recall the common-time component equations, eliminating a variable and comparing quadratic coefficients. For horizontal or vertical projection, check which components can be zero.',
 mistake='The denominator contains the square of the horizontal component, not the square of the full speed. Replacing $u_x$ by $u$ changes the curvature and gives an incorrect launch speed.',
 extra_example=(r'A projectile follows $y=x-x^2/20$ from the origin to level ground. Recover the launch velocity and identify the physical interval.',[r'$A=1$ and $C=1/20$. Then $u_x=\sqrt{10/(2/20)}=10$ and $u_y=10$ m/s, giving speed $10\sqrt2$ m/s and angle $45^\circ$.',r'$y=x(1-x/20)=0$ at $x=0,20$. The physical flight is $0\leq x\leq20$; its vertex is $(10,5)$.'])
)

TEACHING['projectiles',4]=dict(
 stop=[choice('decision','How many above-horizontal launch angles remain?', 'One, if it reaches the target before any impact.', 'Two, because the equation is quadratic.', 'None, because one root is negative.', 'The negative root only.')],
 yt=[[dict(key='angles',label='Both launch angles in degrees',type='set',expected='{45,71.56505117707799}',mechanics=dict(kind='set',items=[scalar('45','degree','1dp'),scalar('71.56505117707799','degree','1dp')]))],[numeric('speed','Initial speed','3*sqrt(41)','m/s'),numeric('theta','Launch angle in degrees','51.34019174590991','degree','1dp')]],
 glossary=[('Inverse problem','Recovering the launch parameters from observations of the flight.'),('Tangent substitution',r'Writing $k=\tan\theta$ to obtain a quadratic.'),('Admissible root','A root meeting the stated angle, time and contact restrictions.'),('Two-angle solution','Two distinct launch directions reaching the same point at one speed.'),('Independent condition','A second relation carrying new information about unknown launch parameters.')],
 revision=r'''## Find the tangent before the angle
For target $(d,h)$ relative to launch, set $k=\tan\theta$ and $a=gd^2/(2u^2)$:
$$ak^2-dk+(h+a)=0.$$
Solve for every admissible $k$, then find its angle. Check the specified angle range, positive time and earlier impacts.
**Example.** $u=20$, $(d,h)=(20,10)$ gives $5k^2-20k+15=0$, so $k=1,3$: $\theta=45.0^\circ,71.6^\circ$.
Unknown speed and angle require two independent conditions. For equal-level range $R$ and greatest height $H$, find $u_y=\sqrt{2gH}$, then $u_x=Rg/(2u_y)$.''',
 revision_check=r'Flight time $3$ s and range $36$ m give $(u_x,u_y)=(12,15)$, speed $3\sqrt{41}$ and angle $51.3^\circ$.',
 explorer='two-angles',prerequisite=r'Complete the Cartesian derivation. Recall the discriminant, solving a quadratic and $1+\tan^2\theta=\sec^2\theta$. Use only the given launch-angle interval.'
)

TEACHING['projectiles',5]=dict(
 stop=[choice('decision','At the same height on ascent and descent, compare speeds.', 'The speeds agree; vertical components have opposite signs.', 'The descending speed is greater because time is later.', 'The velocities are identical.', 'The horizontal component reverses sign.')],
 yt=[[numeric('time','Time when directed 45 degrees below horizontal','2.8','s')],[numeric('direction','Direction in degrees (negative below horizontal)','-21.80140948635181','degree','1dp')]],
 glossary=[('Instantaneous direction','The direction of the tangent, given by velocity at that event.'),('Chord gradient','The slope from launch to a point; generally different from its tangent.'),('Signed angle','An angle positive above and negative below the positive horizontal.'),('Normal impact','Impact with velocity perpendicular to the surface.'),('Direction condition','An equation for the ratio of the instantaneous velocity components.')],
 revision=r'''## Use velocity at the event
$$\frac{dy}{dx}=\frac{v_y}{v_x}=\frac{u_y-gt}{u_x}.$$
For $y=Ax-Cx^2$, the tangent gradient is $A-2Cx$. The chord gradient $y/x$ is a different quantity.
**Example.** For $y=x-x^2/30$ at $x=20$, $u_x=5\sqrt6$, gradient $-1/3$ and speed $5\sqrt{60}/3$. Direction is $18.4^\circ$ below horizontal.
A surface of nonzero gradient $m$ has perpendicular velocity gradient $-1/m$. Check both its position and direction and stop at the first intersection.''',
 revision_check=r'For $(u_x,u_y)=(10,20)$, normal impact on $y=x-15$ occurs at $t=3$, point $(30,15)$ and direction $45^\circ$ below horizontal.',
 explorer='direction',extra_explorers=['perpendicular'],prerequisite='Recall the Cartesian trajectory, differentiation of a quadratic, perpendicular gradients and signed velocity components.',
 mistake='The line from launch to the particle is not its direction of motion. Find the tangent or the instantaneous velocity before using a parallel or perpendicular condition.'
)

TEACHING['projectiles',6]=dict(
 stop=[choice('decision','Does an intersection at negative time represent a physical impact?', 'No: it is before launch.', 'Yes: negative time means descent.', 'Yes: every root is an impact.', 'Only if horizontal velocity is positive.')],
 yt=[[numeric('speed','Minimum initial speed','3*sqrt(30)','m/s')],[numeric('time','Time of slope impact','2','s'),numeric('distance','Horizontal distance at impact','20','m')]],
 glossary=[('Clearance','The height above an obstacle, using a common height reference.'),('Just clears','A threshold modelled by equality; strict clearance needs a strict inequality.'),('Admissible interval','All parameter values meeting both algebraic and physical restrictions.'),('Inclined plane','A straight support surface whose gradient is fixed.'),('First impact','The earliest positive intersection on the actual surface.')],
 revision=r'''## Convert the wording to a constraint
At a wall $x=d$, compare the actual height $H(d)$ with its top $w$. Use $>$ for strict clearance and $\geq$ when equality is allowed. Check that the projectile reaches the wall before ground impact.
For a fixed launch angle, if $h+d\tan\theta-w>0$,
$$u^2\geq\frac{gd^2}{2\cos^2\theta(h+d\tan\theta-w)}.$$
**Example.** From ground at $45^\circ$, a wall $(12,4)$ requires $u\geq6\sqrt5$.
For a rising plane $y=mx$ from launch, solve the intersection; do not count launch time. With components $(12,18)$ and $m=1/2$, $t=12/5$, $(x,y)=(144/5,72/5)$.''',
 revision_check=r'At speed $20$, being at least $10$ m high at $x=20$ gives $1\leq\tan\theta\leq3$, including both endpoints.',
 explorer='wall',extra_explorers=['incline'],prerequisite='Complete Cartesian trajectories, unknown-angle quadratics and direction conditions. Recall inequality endpoints, positive-time roots and the actual extent of a wall or slope.',
 mistake='A root of the line-intersection equation is not enough. Check positive time, the surface extent and whether another impact happens earlier.'
)

# Complete self-study reasoning, not merely the manuscript's compact answer key.
TEACHING['projectiles',1]['yt_solutions']=[r'$H=7+12(0.6)-5(0.6)^2=12.4$ m. The velocity is $(8,12-10(0.6))=(8,6)$ m/s, so $v=\sqrt{8^2+6^2}=10$ m/s.',r'The angle is to the vertical, so $u_x=20\sin30^\circ=10$ and $u_y=20\cos30^\circ=10\sqrt3$ m/s. Both components are positive.']
TEACHING['projectiles',2]['yt_solutions']=[r'This is an upward equal-level flight. Discard the launch root: $T=2u_y/g=2$ s. Then $R=u_xT=36$ m. At $v_y=0$ the height is $u_y^2/(2g)=5$ m.',r'Solve $20-5t^2=0$ to obtain $t=2$ s. Then $v_y=-20$ m/s, so impact speed is $\sqrt{9^2+20^2}=\sqrt{481}\approx21.9$ m/s. Range is $9(2)=18$ m.']
TEACHING['projectiles',3]['yt_solutions']=[r'Compare $C=0.02=1/50$ with $g/(2u_x^2)$. Thus $u_x=\sqrt{10/(2/50)}=5\sqrt{10}$ m/s and $u_y=0.5u_x=5\sqrt{10}/2$ m/s.',r'At $x=12$, $t=x/u_x=1.2$ s. Hence $y=15(1.2)-5(1.2)^2=10.8$ m. The ground impact is at $t=3$, so the marker is reached in flight.']
TEACHING['projectiles',4]['yt_solutions']=[r'Set $k=\tan\theta$. Here $a=10(20)^2/(2(20)^2)=5$, so $5k^2-20k+15=0$. Factor to get $(k-1)(k-3)=0$. Thus $\theta=45.0^\circ$ or $\tan^{-1}3\approx71.6^\circ$. Both angles are upward and reach the positive-height target before landing.',r'Horizontal motion gives $u_x=36/3=12$ m/s. Equal-level vertical motion gives $u_y=gT/2=15$ m/s. Thus $u=\sqrt{12^2+15^2}=3\sqrt{41}\approx19.2$ m/s and $\theta=\tan^{-1}(15/12)\approx51.3^\circ$.']
TEACHING['projectiles',5]['yt_solutions']=[r'Below horizontal means negative vertical velocity. At $45^\circ$ below, $v_y=-v_x=-12$ m/s. Solve $16-10t=-12$ to get $t=2.8$ s. The equal-level landing time is $3.2$ s, so the event is physical.',r'The tangent gradient at $x=30$ is $dy/dx=0.8-0.04(30)=-0.4$. Therefore the signed direction is $\tan^{-1}(-0.4)\approx-21.8^\circ$, or $21.8^\circ$ below horizontal.']
TEACHING['projectiles',6]['yt_solutions']=[r'At the threshold $6=18-10(18)^2/u^2$. Hence $u^2=3240/12=270$, so the minimum positive speed is $u=3\sqrt{30}\approx16.4$ m/s. Equality is allowed by "reach height".',r'At impact on $y=x/2$, use $15t-5t^2=(10t)/2$. This gives $5t(2-t)=0$. Discard launch time; $t=2$ s and $x=10(2)=20$ m.']

TEACHING['projectiles',7]=dict(
 stop=[choice('decision','Is the whole rebound speed always multiplied by e?', 'No: only the normal component is affected by restitution.', 'Yes: every velocity component is multiplied by e.', 'Only the horizontal component changes.', 'The tangential component always reverses.')],
 yt=[[choice('meeting','Do the particles meet in flight?','Yes.','No.'),numeric('time','Global meeting time','2','s'),dict(key='position',label='Meeting coordinates (x,y)',type='pairs',expected='(16,20)',mechanics=pair(scalar('16','m'),scalar('20','m')))],[numeric('range','Range of the rebound flight','18','m'),numeric('height','Greatest rebound height','4.05','m')]],
 yt_solutions=[r'Use a single global clock: $8t=24-4t$, hence $t=2$ s. Both heights equal $20(2)-5(2)^2=20$ m. Thus the meeting is at $(16,20)$ before either equal-level flight ends at $t=4$ s.',r'The tangential component remains $10$ m/s. The outward normal component becomes $-0.75(-12)=9$ m/s. The new flight lasts $2(9)/10=1.8$ s, giving range $18$ m and greatest height $9^2/20=4.05$ m.'],
 glossary=[('Global clock','Time measured from the first launch for comparing two particles.'),('Local flight time','Elapsed time since a particular launch or rebound.'),('Coefficient of restitution','The ratio of separation to approach speeds along the normal for a smooth fixed surface.'),('Tangential component','The component parallel to the smooth impact surface, unchanged at impact.'),('Normal component','The component perpendicular to the impact surface, reversed and scaled by e.')],
 revision=r'''## Restart the model after an event
A particle launched $\delta$ seconds later has local time $t-\delta$. A meeting needs both coordinates equal at the same global time and both particles airborne.
At a smooth fixed surface:
$$v_s^+=v_s^-,\qquad v_n^+=-ev_n^-.$$
**Example.** Initial components $(8,15)$ reach the floor after $3$ s at $x=24$. For $e=0.6$, new components are $(8,9)$, so the next flight lasts $1.8$ s, lands at $x=38.4$ and rises $4.05$ m.
Only the normal component is scaled by $e$. For $e=0$ there is no new airborne rebound arc from a horizontal floor.''',
 revision_check=r'Simultaneous launches $(8,20)$ from $(0,0)$ and $(-4,20)$ from $(24,0)$ meet at $t=2$, point $(16,20)$.',
 explorer='rebound',prerequisite='Optional cross-topic work. Learn coefficient of restitution and smooth oblique impact in the Momentum chapter before using the collision step. Keep component equations and separate local clocks for free flight.',
 mistake='Geometrically crossing paths do not prove a meeting. Compare both coordinates at the same global time. After a collision, reset elapsed time and alter only the physically affected velocity component.'
)

TEACHING['projectiles',8]=dict(
 stop=[choice('decision','A release has downward vertical velocity. What is its greatest subsequent height?', 'The release height.', 'A higher point found by continuing back to the vertex.', 'The circle radius.', 'It is always zero.')],
 yt=[[numeric('speed','Speed at ramp release','sqrt(34)','m/s'),numeric('height','Greatest height above the bottom','77/40','m')],[numeric('distance','Distance between the first and second impacts','12','m')]],
 yt_solutions=[r'Energy along the smooth ramp gives $v^2=8^2-2(10)(1.5)=34$. At release, $u_y=\sqrt{34}\sin30^\circ=\sqrt{34}/2$. Greatest height above the bottom is $1.5+u_y^2/(2g)=3/2+34/80=77/40=1.925$ m.',r'The first drop lasts $1$ s because $5-5t^2=0$, so incoming vertical velocity is $-10$ m/s. The smooth impact gives outgoing components $(12,5)$. The second flight lasts $2(5)/10=1$ s and travels $12$ m.'],
 glossary=[('Model transition','An event at which the active force or constraint model changes.'),('Release','The instant a constraint disappears and free flight starts.'),('Tangent velocity','The instantaneous velocity along a constrained path, carried into free flight at release.'),('Energy balance','A relation used to find the speed before the projectile stage starts.'),('Slack string','A string exerting zero tension, no longer supplying an inward constraint force.')],
 revision=r'''## Carry the state across the transition
Use energy or radial forces while constrained. At release carry position and tangent velocity into a new free-flight clock. At an impact, position stays continuous but velocity may change.
**Ramp example.** A $2.5$ m smooth rise from speed $10$ leaves speed $5\sqrt2$. At $30^\circ$, $u_y=5\sqrt2/2$, so the greatest ground height is $25/8$ m.
**Circle example.** With $r=2$, lowest height $1$, initial speed $\sqrt{85}$: zero tension gives $\cos\phi=-3/4$, release height $4.5$, $v^2=15$ and subsequent greatest height $309/64$ m. The release is leftwards and upwards.
These are optional cross-topic applications, not new independent requirements of section 3.1.''',
 revision_check=r'For a downward release the maximum height after release is the release height; the earlier mathematical vertex is outside that flight.',
 prerequisite='Optional cross-topic work: complete work and energy, vertical circular motion and smooth impacts in Momentum. Review why tension is non-negative. This lesson does not gate completion of the six core projectile lessons.',
 mistake='Do not use circular acceleration after the string detaches, or projectile equations while a track supplies a force. Transfer the state at the event, then select the new model.'
)

TEACHING['equilibrium',1]=dict(
 stop=[choice('decision','Can a force far from the pivot have zero moment?','Yes: its line of action can pass through the pivot.','No: moment always increases with distance.')],
 yt=[[numeric('moment','Signed moment, anticlockwise positive','-26','N m')],[numeric('force','Downward force','30','N'),numeric('position','Position x from the left end','3','m')]],
 glossary=[('Rigid body','An extended body whose shape does not change in the model.'),('Line of action','The straight line along which a force acts.'),('Moment arm','The perpendicular distance from the pivot to the line of action.'),('Couple','Equal opposite parallel forces on different lines, with a nonzero turning effect.'),('Unilateral contact','A surface can push, but cannot pull the body towards itself.')],
 prerequisite='Resolve forces into signed horizontal and vertical components. Recall perpendicular distance, sine and the difference between mass and weight.',explorer='moment',
 revision=r'''## Balance forces and turning effects
$$\sum F_x=0,\quad\sum F_y=0,\quad\sum M_O=0,\qquad M_O=xF_y-yF_x.$$
Choose anticlockwise positive. A force through the pivot has zero moment. A smooth hinge supplies two force components, not a resisting couple. Weight acts vertically through $G$.
**Example.** At $(3,2)$ m, force $(6,8)$ N has moment $24-12=12$ N m anticlockwise. Zero resultant force alone does not establish equilibrium.''',revision_check=r'At $(2,3)$ m a force $(4,-7)$ N has moment $-26$ N m. Check both perpendicular arms.',
 extra_example=(r'A force of 12 N acts at $30^\circ$ above a horizontal rod, 5 m from the pivot. Find its moment.',[r'The vertical component is $12\sin30^\circ=6$ N. The horizontal component passes through the pivot.',r'The signed anticlockwise moment is $5(6)=30$ N m. Equivalently use $12(5\sin30^\circ)$.']),
 yt_solutions=[r'$M=2(-7)-3(4)=-26$ N m. The negative sign means clockwise.',r'Vertical balance requires $P=12+18=30$ N. About the left end, $30x=18(5)$, so $x=3$ m. Both force and moment balance hold.'])

TEACHING['equilibrium',2]=dict(stop=[choice('decision','Can tension through the hinge balance a nonzero weight moment?','No: that tension has zero moment about the hinge.','Yes: make the tension sufficiently large.')],yt=[[numeric('tension','Tension T','16*sqrt(3)','N'),numeric('hx','Rightward hinge component Hx','8*sqrt(3)','N'),numeric('hy','Upward hinge component Hy','24','N')],[numeric('ra','Algebraic left reaction RA','-10/3','N'),numeric('rb','Algebraic right reaction RB','310/3','N'),choice('possible','Can both unilateral supports maintain contact?','No.','Yes.')]],glossary=[('Hinge reaction','Two signed components, with no resisting couple for a smooth hinge.'),('Tension','A pull along a taut light string; its magnitude is nonnegative.'),('Unilateral support','A support can push but cannot supply a negative normal reaction.'),('Loss of contact','The limiting state where one support reaction becomes zero.'),('Reaction direction','An angle obtained from signed components, with its reference stated.')],explorer='beam',prerequisite='Use signed moments and resolve forces. Distinguish a negative component at a hinge from an impossible negative tension or support normal.',revision=r'''## Use the hinge as a pivot
$$\sum M_A=0,\qquad H_x+T_x=0,\qquad H_y+T_y-W-P=0.$$
For the 4 m rod, $4T\sin30^\circ=60(2)+40(4)$ gives $T=140$ N, $H_x=70\sqrt3$ N and $H_y=30$ N. Its reaction is $20\sqrt{39}$ N at $13.9^\circ$ above rightward horizontal.
For a beam, solve both reactions and require each unilateral normal to be nonnegative. Keep a negative algebraic value to explain why the proposed contact is impossible.''',revision_check=r'For supports at 0 and 3 m, weight 60 N at 2.5 m and load 40 N at 4 m, obtain $R_B=310/3$ N and $R_A=-10/3$ N: contact fails.',yt_solutions=[r'About the hinge, $3T\sin60^\circ=48(1.5)$. Thus $T=16\sqrt3$ N. Horizontally $H_x=T\cos60^\circ=8\sqrt3$ N; vertically $H_y=48-T\sin60^\circ=24$ N.',r'About the left support, $3R_B=60(2.5)+40(4)=310$. So $R_B=310/3$ N and $R_A=100-310/3=-10/3$ N. The left support would have to pull down, so this contact configuration is impossible.'])

TEACHING['equilibrium',3]=dict(stop=[choice('decision','Does G move if every linear density doubles?','No: all masses and first moments double together.','Yes: it moves towards the origin.')],yt=[[dict(key='centre',label='Ordered centre coordinates (x,y) in metres',type='pairs',expected='(20/7,9/14)',mechanics=pair(scalar('20/7','m'),scalar('9/14','m')))],[numeric('centre','Centre from left end','21/5','m')]],glossary=[('Linear density','Mass per unit length; multiply it by wire length.'),('First moment of mass','Mass multiplied by its signed coordinate.'),('Circular arc','A curved wire, not the enclosed sector.'),('Angle bisector','The symmetry direction locating an arc centroid.'),('Equivalent point mass','A replacement preserving total mass and first moments.')],explorer='wire',prerequisite='Use weighted means, midpoints, radian angle and arc length. Keep one coordinate origin for every component.',revision=r'''## Mass-weighted coordinates
$$\bar x=\frac{\sum m_ix_i}{\sum m_i},\quad \bar y=\frac{\sum m_iy_i}{\sum m_i},\qquad m=\lambda L.$$
A uniform arc of total angle $2\alpha$ has centroid distance $r\sin\alpha/\alpha$ along its bisector. A semicircular arc uses $2r/\pi$; a first-quadrant quarter arc has both coordinates $2r/\pi$.
For a D-shaped wire with diameter density $\lambda$ and arc density $2\lambda$, $\bar x=2r/(1+\pi)$ and $\bar y=0$. A common density factor cancels; a density ratio does not.''',revision_check=r'For the 6,8,10 triangular wire frame with vertices $(0,0),(6,0),(6,8)$, length-weighted midpoints give $G=(4,3)$.',yt_solutions=[r'The horizontal rod has mass proxy 4 and centre $(2,0)$. The vertical has proxy 3 and centre $(4,3/2)$. Hence $\bar x=(8+12)/7=20/7$ and $\bar y=(9/2)/7=9/14$ m.',r'The rod centre is 3 m from the left. Therefore $\bar x=(3(3)+2(6))/(3+2)=21/5$ m, between the component centres.'])

TEACHING['equilibrium',4]=dict(stop=[choice('decision','Can G lie in a hole in the lamina?','Yes: G represents its total weight, not necessarily occupied material.','No: a centroid must lie on the material.')],yt=[[dict(key='centre',label='Ordered centroid coordinates in cm',type='pairs',expected='(8/3,14/9)',mechanics=pair(scalar('8/3','cm'),scalar('14/9','cm')))],[dict(key='centre',label='Ordered centroid coordinates in terms of a',type='pairs',expected='(-a/8,0)',mechanics=pair(symbolic('-a/8',['a']),symbolic('0',['a'])))]],glossary=[('Lamina','A thin body with a mass per unit area.'),('Surface density','Mass per unit area; multiply it by each component area.'),('Signed area','A negative mass proxy for material removed at the same density.'),('Sector','The filled circular region between two radii and an arc.'),('Contained hole','A removed region wholly within the original lamina, with positive remaining area.')],explorer='lamina',prerequisite='Use common-origin weighted coordinates, triangle area and circular-sector radian formulae. Distinguish a filled sector from a curved wire.',revision=r'''## Use signed masses, not signed distances by guesswork
$$\bar x=\frac{\sum\sigma_i A_i x_i}{\sum\sigma_i A_i},\quad\bar y=\frac{\sum\sigma_i A_i y_i}{\sum\sigma_i A_i}.$$
For a sector of full angle $2\alpha$, $OG=2r\sin\alpha/(3\alpha)$ and $A=r^2\alpha$. A semicircular lamina uses $4r/(3\pi)$; a quarter disk has both coordinates $4r/(3\pi)$.
A hole has negative area and its original signed coordinates. A triangle centroid is the mean of its vertices. Check the hole is contained and total remaining mass is positive.''',revision_check=r'Remove a side-2 square centred at $(8,6)$ from a $10\times8$ rectangle. Signed moments give $G=(92/19,74/19)$ cm.',yt_solutions=[r'Take the rectangle $6\times2$ with area 12 and centre $(3,1)$. The upper triangle has area 6 and vertices $(0,2),(6,2),(0,4)$, hence centre $(2,8/3)$. Weighted means give $(8/3,14/9)$ cm.',r'Cancel $\pi a^2$ from the full disk and removed disk: mass proxies are 25 and $-1$, with centres $(0,0)$ and $(3a,0)$. Thus $\bar x=-3a/24=-a/8$ and $\bar y=0$. The hole is contained because $3a+a<5a$ for $a>0$.'])

TEACHING['equilibrium',5]=dict(stop=[choice('decision','Which equal-radius hemisphere has G farther from its plane face?','The curved shell: r/2 exceeds 3r/8.','The solid: its greater mass puts G farther away.')],yt=[[symbolic_field('centre','Signed centre from the joint into the cone','13*r/24',['r'])],[symbolic_field('volume','Pyramid volume','24*a^3',['a']),symbolic_field('height','Centre height above its base','2*a',['a'])]],glossary=[('Volume density','Mass per unit volume, used for a solid component.'),('Curved shell','A thin surface; its mass follows surface area, not enclosed volume.'),('Axial coordinate','A signed distance from one stated reference along the common axis.'),('Frustum','The body left after removing a similar smaller cone or pyramid.'),('Cavity','Removed original material, represented by negative mass and moment.')],explorer='solid',prerequisite='Use volume formulae, similar triangles and signed weighted means. All lengths and densities are positive; MF19 centroid formulae may be quoted without integration proofs.',revision=r'''## Fix the reference face before taking moments
$$\bar z=\frac{\sum\rho_iV_i z_i}{\sum\rho_iV_i}.$$
A solid hemisphere uses $3r/8$ from its flat face; the curved shell uses $r/2$. A cone or pyramid uses $h/4$ from its base, or $3h/4$ from its vertex. Different density types cannot be cancelled together.
A cylinder of length $4r$ plus equal-density hemisphere has mass proxies $4,2/3$ and centres $2r,35r/8$. Hence $\bar z=131r/56$. For frustums, subtract similar cones using one original vertex.''',revision_check=r'A radius-$2a$, height-$5a$ cylinder with a radius-$a$, depth-$3a$ top conical cavity has signed proxies $20,-1$ and centres $5a/2,17a/4$, giving $183a/76$.',yt_solutions=[r'Use the joint as zero, positive into the cone. Divide volumes by $\pi r^3$: cone mass proxy $4/3$ at $r$ and hemisphere proxy $2/3$ at $-3r/8$. Thus $\bar z=((4/3)r-(2/3)(3r/8))/2=13r/24$.',r'The square base area is $9a^2$, so $V=9a^2(8a)/3=24a^3$. MF19 gives centre height $h/4=2a$ above the base.'])

TEACHING['equilibrium',6]=dict(stop=[choice('decision','Does G move relative to a freely suspended rigid body?','No: the whole body rotates with G fixed in it.','Yes: G slides vertically to its lowest corner.')],yt=[[numeric('angle','Acute angle of the original left edge to vertical','33.690067525979785','degree','1dp')],[numeric('angle','Acute angle of the cone axis to vertical','33.690067525979785','degree','1dp')]],glossary=[('Free suspension','Support at one point, with gravity as the only other external force.'),('Body-fixed coordinates','Coordinates attached to the rigid body and unchanged by rotation.'),('Stable hanging orientation','The centre of mass lies vertically below the pivot.'),('Reference line','The named edge or axis against which the required angle is measured.'),('Neutral orientation','When G is the suspension point, gravity does not select one angle.')],explorer='suspension',prerequisite='Find a composite centroid first. Use coordinate differences from the pivot and inverse tangent in the correct triangle; identify the exact edge or axis named.',revision=r'''## First find G, then rotate the entire body
$$\Delta x=x_G-x_A,\qquad \Delta y=y_G-y_A.$$
In stable free suspension, $AG$ becomes vertical with $G$ below $A$. For the acute angle to a body-fixed vertical line, $\tan\theta=|\Delta x/\Delta y|$. The angle to the perpendicular edge is complementary.
For the L-shaped lamina, $G=(11/5,11/5)$ and $A=(0,6)$ cm give $\tan\theta=11/19$, so the original left edge is $30.1^\circ$ from vertical. If $A=G$, gravity does not select an orientation.''',revision_check=r'A cone of height $6r$ suspended from its base rim has axial offset $3r/2$ and radial offset $r$. Its axis is $33.7^\circ$ to vertical, not its complement.',yt_solutions=[r'The rectangle centre is $(2,3)$ cm; the upper-left pivot is $(0,6)$. Offsets are 2 cm horizontally and 3 cm downwards. Since $AG$ is vertical after rotation, the original left edge makes $\tan^{-1}(2/3)=33.7^\circ$ with vertical.',r'The cone centre lies $h/4=3r/2$ from its base along the axis. The pivot is one radius from that axis. The angle between the axis and $AG$ satisfies $\tan\theta=r/(3r/2)=2/3$, giving $33.7^\circ$.'])

TEACHING['equilibrium',7]=dict(stop=[choice('decision','Can a stationary body on a rough surface have zero friction?','Yes: when no tangential force is required.','No: friction always equals its limiting value.')],yt=[[numeric('mu','Minimum coefficient of friction','sqrt(3)/6','', '3sf')],[dict(key='range',label='Complete range of P in newtons',type='set',expected='[5,35]',mechanics=dict(kind='interval',lower=scalar('5','N','exact'),upper=scalar('35','N','exact'),lowerInclusive=True,upperInclusive=True,variable='P'))]],glossary=[('Required friction','The tangential force determined by static force and moment balance.'),('Limiting friction','The maximum magnitude mu R, reached only at impending slip.'),('Signed friction','A negative result means the assumed direction reverses.'),('Feasible interval','Parameter values satisfying every force, contact and friction constraint.'),('Smooth contact','A contact supplying only its normal reaction.')],explorer='ladder',prerequisite='Resolve forces and choose perpendicular moment arms. Use absolute-value inequalities. The two-rough-contact example is an optional single-body application, not a separate law or a two-body model.',revision=r'''## Find required friction before applying its bound
$$|F|\leq\mu R,\qquad R\geq0.$$
For a length-$L$ ladder at $\theta$ against a smooth wall with load $P$ at distance $s$ from the foot:
$$R=W+P,\quad N=(W/2+Ps/L)\cot\theta,\quad F=N.$$
Use $\mu_{\min}=N/R$. For opposing base-level horizontal forces, friction may reverse. A 100 N block, left force 40 N and $\mu=0.3$ gives $F=40-P$ and $10\leq P\leq70$ N. Do not assume both rough contacts are limiting.''',revision_check='For the 5 m ladder, W=100 N, P=200 N at 2 m and sin(theta)=4/5, obtain N=97.5 N, R=300 N and minimum coefficient 0.325.',yt_solutions=[r'With no load, moments about the foot give $NL\sin60^\circ=W(L/2)\cos60^\circ$. Therefore $F=N=(W/2)\cot60^\circ$ and $R=W$. The minimum coefficient is $N/R=\sqrt3/6$.',r'Take friction positive rightwards. Then $R=60$ N and $F=20-P$. The limit is $|20-P|\leq0.25(60)=15$. Hence $5\leq P\leq35$ N, including both limiting endpoints.'])

TEACHING['equilibrium',8]=dict(stop=[choice('decision','At the tipping limit, must friction equal mu R?','No: only special parameters make the two limits simultaneous.','Yes: all contact forces are at their maximum.')],yt=[[numeric('angle','Candidate toppling angle in degrees','69.44395478041653','degree','1dp')],[numeric('mu','Coefficient for simultaneous onset','1/3')]],glossary=[('Support interval','The part of the base within which the contact resultant may act.'),('Impending toppling','The resultant normal reaches the relevant edge of the base.'),('Candidate threshold','A limit which must be compared with the other failure condition.'),('First limit','The earliest loss of static feasibility as the loading changes.'),('Simultaneous onset','Both limiting conditions hold at the same parameter, without predicting later motion.')],explorer='topple',prerequisite='Use friction inequalities and moments about an edge. Distinguish full body height from centroid height and keep the normal reaction nonnegative.',revision=r'''## Check two independent conditions
For weight and contact forces only, with half-base $b$ and centre height $H$:
$$R=W\cos\alpha,\quad F=W\sin\alpha,\quad d=b-H\tan\alpha.$$
Static balance requires $|F|\leq\mu R$ and $0\leq d\leq2b$. Candidate angles are $\tan\alpha_s=\mu$ and $\tan\alpha_t=b/H$. The smaller is reached first. At toppling, the normal is at an edge, not generally zero.
An applied force changes the moment equation. For a 160 N block with half-width 0.3 m pushed at height 0.8 m, $P_t=60$ N; with $\mu=0.4$, $P_s=64$ N, so toppling is first.''',revision_check='A width-4, height-8 block has b/H=1/2: mu<1/2 slides first, mu=1/2 is simultaneous, mu>1/2 topples first.',yt_solutions=[r'A solid hemisphere has $H=3r/8$ above its plane base and support half-width $b=r$. At the candidate toppling limit $\tan\alpha=b/H=8/3$, so $\alpha=69.4^\circ$. Actual first failure still depends on friction.',r'Moments about the forward edge give $P_t(3a)=Wa$, hence $P_t=W/3$. The candidate sliding force is $P_s=\mu W$. Simultaneous onset requires $\mu W=W/3$, so $\mu=1/3$.'])

TEACHING['equilibrium',9]=dict(stop=[choice('decision','Can the body stay static when the required reaction lies outside its base?','No: the support condition fails independently of friction.','Yes: if friction remains below its maximum.')],yt=[[symbolic_field('centre','Centre from the free cylinder base','43*r/32',['r']),numeric('angle','Candidate toppling angle in degrees',str(S.N(180*S.atan(S.Rational(32,43))/S.pi,16)),'degree','1dp')],[dict(key='centre',label='Ordered centroid coordinates in terms of a',type='pairs',expected='(5*a/3,5*a/3)',mechanics=pair(symbolic('5*a/3',['a']),symbolic('5*a/3',['a']))),numeric('angle','Left edge acute angle to vertical',str(S.N(180*S.atan(S.Rational(5,7))/S.pi,16)),'degree','1dp')]],glossary=[('Model selection','Choosing geometry, external forces and the relevant physical event.'),('Inverse parameter','An unknown density, dimension or loading found from an imposed condition.'),('Common reference','One origin and signed axis for every component centre.'),('Physical feasibility','All tension, reaction, friction and support conditions hold together.'),('Method marks','Credit for justified steps that final-answer checking cannot assess.')],explorer='fbd',prerequisite='Combine the preceding eight lessons. Use one rigid body under coplanar forces and keep exact centroids until the final angle calculation.',mistake='A correct centroid alone does not settle suspension or stability: the named angle, reaction location and first limiting condition still need justification.',revision=r'''## Geometry → centre → equilibrium → feasibility
1. Draw the geometry; use signed masses with the correct density type.
2. Find $G$ using MF19 and one reference axis.
3. Resolve forces and take moments; use $AG$ vertical for free suspension.
4. Test $|F|\leq\mu R$, $R\geq0$, support position and any positive-parameter conditions.
For a cylinder of height $4r$ plus an equal-density hemisphere, $G=131r/56$ from the free base. Candidate toppling satisfies $\tan\alpha_t=56/131$, so $\alpha_t=23.1^\circ$. With $\mu=0.5$, the sliding candidate is $26.6^\circ$: toppling is first.''',revision_check=r'An 8 m beam, W=120 N, supports x=2,6 and P=200 N has $R_B=50s-40$, $R_A=360-50s$. The complete feasible range is $0.8\leq s\leq7.2$ m.',yt_solutions=[r'Cancel $\rho\pi r^3$. The cylinder mass is 2 at $r$ and hemisphere mass $2/3$ at $19r/8$. Thus $\bar z=(2+(2/3)(19/8))/(8/3)r=43r/32$. At candidate tipping, $\tan\alpha=\frac{r}{\bar z}=\frac{32}{43}$, hence $36.7^\circ$.',r'The full square has mass proxy $16a^2$ at $(2a,2a)$ and the removed square proxy $-4a^2$ at $(3a,3a)$. Both centroid coordinates are $(32-12)a/12=5a/3$. From the suspension point the offsets are $5a/3$ across and $7a/3$ down, so $\theta=\tan^{-1}(5/7)=35.5^\circ$.'])

# Per-check guidance precedes the full derivation; no generic repeated hint.
_PROJECTILE_HINTS=[
 ('Use H=h+u_y t-5t^2 for height, then combine both velocity components for speed.','The angle is from the upward vertical: the horizontal component uses sine.'),
 ('Set the height equal to zero for the nonzero landing time; then use the same time horizontally.','At the greatest height only the vertical velocity vanishes.'),
 ('Match the coefficient of x with tan(theta) and of x² with g/(2u_x²).','Substitute the specified horizontal position into the trajectory; do not treat it as time.'),
 ('Set k=tan(theta) and solve the resulting quadratic, keeping both admissible roots.','Use y and v_y at the stated time to reconstruct the signed vertical launch component.'),
 ('The required downward vertical component is negative; use v_y=u_y-gt.','Differentiate the trajectory for the velocity gradient at the stated x.'),
 ('Find the height at the wall and set it equal to its top to find the boundary speed.','Intersect the trajectory with the sloping surface and discard the launch root.'),
 ('Use time from each particle’s own launch and compare both coordinates.','Keep the horizontal component unchanged; reverse and scale only the vertical component.'),
 ('Use energy to find the release speed, then resolve its launch direction before free flight.','A downward release has negative vertical velocity; greatest height may occur at release.')]
_EQ_HINTS=[
 ('Use xFy-yFx, with anticlockwise positive.','Use vertical force balance to find the downward force, then moments to locate it.'),
 ('Take moments about the hinge first; then resolve horizontally and vertically.','Find the right reaction about x=0, then test the sign of the left reaction.'),
 ('Use lengths 4 and 3 as relative masses and each straight section’s midpoint.','Combine the rod’s mass at its midpoint with the particle at the right endpoint.'),
 ('Split into a 6 by 2 rectangle and the upper triangle; use area-weighted centres.','Subtract the hole’s mass and moment from those of the full disk, with one origin.'),
 ('Use the joint as zero, positive into the cone: the hemisphere centre has negative coordinate.','Use pyramid volume Ah/3 and the MF19 centroid measured from the base.'),
 ('Measure the centre’s horizontal and downward offsets from the upper-left corner.','The cone centre is h/4 from its base; compare that axial offset with the radial offset.'),
 ('Take moments about the foot; minimum friction coefficient is required friction divided by floor normal.','Write signed friction as 20-P and bound its magnitude by mu R.'),
 ('Use the solid hemisphere centre height 3r/8 above its plane face, not r/2.','Compare the horizontal pushing force at toppling with the candidate sliding force mu W.'),
 ('Find the common-axis centroid first, then compare its height with the support radius.','Use signed areas to find G, then form the triangle from the specified suspension corner.')]
for chapter,hints in [('projectiles',_PROJECTILE_HINTS),('equilibrium',_EQ_HINTS)]:
 for n,values in enumerate(hints,1):
  replacements=[('H=h+u_y t-5t^2',r'$H=h+u_y t-5t^2$'),('g/(2u_x²)',r'$\frac{g}{2u_x^2}$'),('k=tan(theta)',r'$k=\tan\theta$'),('tan(theta)',r'$\tan\theta$'),('coefficient of x with','coefficient of $x$ with'),('coefficient of x² with',r'coefficient of $x^2$ with'),('Use y and v_y','Use $y$ and $v_y$'),('v_y=u_y-gt',r'$v_y=u_y-gt$'),('at the stated x.','at the stated $x$.'),('xFy-yFx',r'$xF_y-yF_x$'),('at x=0','at $x=0$'),('Ah/3',r'$\frac{Ah}{3}$'),('h/4',r'$\frac{h}{4}$'),('20-P',r'$20-P$'),('mu R',r'$\mu R$'),('mu W',r'$\mu W$'),('3r/8',r'$\frac{3r}{8}$'),('r/2',r'$\frac{r}{2}$')]
  formatted=[]
  for value in values:
   for old,new in replacements:value=value.replace(old,new)
   formatted.append(value)
  TEACHING[chapter,n]['yt_hints']=formatted
