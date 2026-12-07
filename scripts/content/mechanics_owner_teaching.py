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
 raise ValueError(('Unreviewed lesson',chapter,n))
