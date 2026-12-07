"""Run from anywhere. Independent numeric checks for every family and variant,
plus integrity, marks, diagrams and boundary tests. No student strings evaluated.
"""
import json,math,sys,collections,xml.etree.ElementTree as ET,re
from pathlib import Path
P=Path(__file__).resolve().parents[1];sys.path.insert(0,str(P/'practice'))
import build_bank as b
from math import sqrt,pi,sin,cos,acos,degrees
checks=0; answers=0
def ck(t,msg=''):
 global checks;checks+=1;assert t,msg
def near(x,y,msg=''):
 global answers;answers+=1;ck(math.isclose(float(x),float(y),rel_tol=1e-9,abs_tol=1e-9),(msg,x,y))
# Independent float calculations; these use force/energy balances rather than
# calling the authoring functions to compute the expected values.
def expected(j,i):
 g=10
 if j==0:
  r=(4+i)/2;m=(2+i)/5;w=2*pi*(12+3*i)/60;return [w,r*w,m*(r*w)**2/r]
 if j==1:
  r=(3+i)/2;p=(5+i)/2;v=2*pi*r/p;return [1/p,v,v*v/r]
 if j==2:
  a=3+i;v=5+i;r=v*v/a;return [r,v/r,2*pi*r/v]
 if j==3:
  r=(2+i)/2;q=2+i;w=(3+i)/2;m=(2+i)/3;return [q,m*r*q*w*w,1/q]
 if j==4:
  m=(3+i)/2;r=(4+i)/2;mu=(3+i)/10;w=sqrt(mu*g/(4*r));return [m*r*w*w,sqrt(mu*g/r),mu*m*g]
 if j==5:
  m=2+i;M=3+i;r=(3+i)/2;mu=(1+i)/5;return [M*g,(sqrt(max(0,(M*g-mu*m*g)/(m*r))),sqrt((M*g+mu*m*g)/(m*r))),sqrt(M*g/(m*r))]
 if j==6:
  m=(2+i)/2;r=(3+i)/2;mu=(2+i)/5;w=2*sqrt(g/(mu*r));return [m*r*w*w,m*g,sqrt(g/(mu*r))]
 if j==7:
  m=1+i;M=2+i;r=(2+i)/2;s=r+1;w=2+i;T2=M*s*w*w;return [T2,T2+m*r*w*w,s/r]
 if j==8:
  L=(5+i)/2;c=.6 if i%2==0 else .8;m=(3+i)/2;s=sqrt(1-c*c);r=L*s;T=m*g/c;return [r,T,sqrt(T*s*r/m)]
 if j==9:
  L=(4+i)/2;d=.6*L;w=sqrt(g/d);return [d,sqrt(L*L-d*d),2*pi/w]
 if j==10:
  a=2+i;d=.6*a;m=(2+i)/2;return [sqrt(a*a-d*d),m*g*a/d,sqrt(.8*a/d)]
 if j==11:
  h=2+i;m=(2+i)/3;s=.6 if i%2==0 else 5/13;c=sqrt(1-s*s);r=h*s/c;N=m*g/s;return [r,N,sqrt(N*c*r/m)]
 if j in (12,13,14,15):
  if j==12:
   r=30+5*i;t=(1+i)/(5+i);m=500+100*i;c=1/sqrt(1+t*t);return [m*g/c,sqrt(r*g*t),g*t]
  if j==13:
   r=40+5*i;m=800+50*i;t=.5;q=(1+i)/8;c=1/sqrt(1+t*t);s=t*c;F=m*g*(q*c-s);N=m*g*(c+q*s);near(N*c-F*s,m*g,'bank vertical');near(N*s+F*c,m*g*q,'bank radial');return [F,N,abs(F)/N]
  if j==14:
   r=40+10*i;t=(2+i)/(5+i);mu=(1+i)/(10+i);lo=(t-mu)/(1+mu*t);hi=(t+mu)/(1-mu*t);return [sqrt(r*g*t),(sqrt(r*g*lo),sqrt(r*g*hi)),'Up the bank']
  r=25+5*i;t=(1+i)/(5+i);mu=t+.1;return [0,sqrt(r*g*(t+mu)/(1-mu*t)),t]
 if j==16:
  r=3+i;h1=4*r/3;h2=3*r/4;m=1+i;w=3+i;L1=math.hypot(r,h1);L2=math.hypot(r,h2);a=h1/L1;b0=h2/L2;c=r/L1;d=r/L2;det=a*d+b0*c;T1=(m*g*d+b0*m*r*w*w)/det;T2=(a*m*r*w*w-c*m*g)/det;ck(T1>0 and T2>0,'two taut strings');return [T1,T2,sqrt(g/h1)]
 if j==17:
  m=2+i;M=2*m;r=(4+i)/2;T=M*g;L=r/sqrt(1-(m*g/T)**2);return [T,L,sqrt(T/(m*L))]
 if j==18:
  l=(3+i)/2;m=1+i;lam=20+10*i;T=m*g/.6;x=T*l/lam;return [T,x,sqrt(T/(m*(l+x)))]
 if j==19:
  l=(2+i)/2;r=l+.5;lam=30+5*i;m=2+i;T=lam*(r-l)/l;f=.2*m*g;return [T,(sqrt(max(0,T-f)/(m*r)),sqrt((T+f)/(m*r))),sqrt(T/(m*r))]
 if j==20:
  r=(3+i)/2;m=(2+i)/2;k=6+i;c=.5 if i%2==0 else -.5;h=r*(1-c);v2=k*g*r-2*g*h;return [h,sqrt(v2),m*v2/r+m*g*c]
 if j==21:
  r=(2+i)/2;m=1+i;q=2+i;k=(5*q+1)/(q-1);u=sqrt(k*g*r);Tt=m*((u*u-4*g*r)/r-g);Tb=m*(u*u/r+g);near(Tb,q*Tt,'ratio');return [u,Tt,Tb]
 if j==22:
  r=(4+i)/2;m=1+i;rise=.8*r;v2=4*g*r-2*g*rise;return [rise,sqrt(v2),m*v2/r-.2*m*g]
 if j==23:
  r=(3+i)/2;m=(2+i)/2;k=(13+i)/2;c=-.6;R=m*g*(k-2+3*c);v2=r*(R/m-g*c);u2=v2+2*g*r*(1-c);return [sqrt(v2),sqrt(u2),m*(u2/r+g)]
 if j==24:
  k=(5+i)/10;r=(3+i)/2;m=1+i;c=1-k/2;return [degrees(acos(c)),m*g*c,r*(1-c)]
 if j==25:
  k=(11+i)/5;r=(3+i)/2;m=1+i;c=(2-k)/3;v2=k*g*r-2*g*r*(1-c);near(m*v2/r+m*g*c,0,'slack condition');ck(v2>0);return [degrees(acos(c)),sqrt(v2),r*(1-c)]
 if j==26:
  r=(2+i)/2;m=(3+i)/2;u=sqrt(5*g*r);return [u,sqrt(u*u-4*g*r),m*(u*u/r+g)]
 if j==27:
  r=(3+i)/2;m=1+i;k=(41+i)/10;v2=(k-4)*g*r;return [sqrt(v2),m*(g-v2/r),degrees(acos((2-k)/3))]
 if j==28:
  r=(3+i)/2;m=1+i;k=(1+i)/10;c=(2+k)/3;v2=k*g*r+2*g*r*(1-c);near(m*g*c-m*v2/r,0);return [m*g*(1-k),degrees(acos(c)),sqrt(v2)]
 if j==29:
  r=(4+i)/2;c=(71+4*i)/100;v2=g*r*c;return [sqrt(v2-2*g*r*(1-c)),r*(1-c),sqrt(v2)]
 if j==30:
  r=(3+i)/2;m=(2+i)/2;k=5+i;c=-.5;v2=k*g*r-2*g*r*(1-c);return [sqrt(v2),m*(v2/r+g*c),'At the endpoint']
 if j==31:
  r=2+i;c=(75+3*i)/100;h=r*(1-c);return [h,(sqrt(2*g*h),sqrt(g*r*c)),0]
 if j==32:
  r=(3+i)/2;k=(13+i)/5;c=(2-k)/3;s=sqrt(1-c*c);v=sqrt(-g*r*c);vy=v*s;ta=vy/g;near(vy*ta-g*ta*ta/2,vy*vy/(2*g));return [degrees(acos(c)),vy,r*(1-c)+vy*ta-.5*g*ta*ta]
 if j==33:
  r=(3+i)/2;c=.75;s=sqrt(1-c*c);v=sqrt(g*r*c);vy=-v*s;y=r*c;x=r*s;t=(vy+sqrt(vy*vy+2*g*y))/g;near(y+vy*t-.5*g*t*t,0);return [c,t,x+v*c*t]
 if j==34:
  r=(2+i)/2;k=6+i;v=sqrt(g*r*(k-4));t=sqrt(2*(2*r)/g);return [v,t,v*t]
 if j==35:
  r=(4+i)/2;c=-(1+i)/10;s=sqrt(1-c*c);v=sqrt(-g*r*c);t=2*v*s/g;return [v,t,abs(v*c*t)]
 if j==36:
  r=(4+i)/2;m=1+i;k=6+i;return [r,sqrt(5*g*r),m*((k*g*r-4*g*r)/r-g)]
 if j==37:
  m=1+i;M=2+i;r=(3+i)/2;v=sqrt((6+i)*g*r);U=v*(m+M)/m;return [m*U/(m+M),.5*m*U*U-.5*(m+M)*v*v,(m+M)*((v*v-4*g*r)/r-g)]
 if j==38:
  r=(3+i)/2;m=1+i;k=(41+i)/10;c=.6;u=sqrt(k*g*r);return [u,m*((u*u-2*g*r*(1+c))/r-g*c),m*((u*u-4*g*r)/r-g)]
 if j==39:
  r=(2+i)/2;C=7+i;lo=sqrt(5*g*r);hi=sqrt((C-1)*g*r);return [lo,hi,(lo,hi)]
 raise AssertionError(j)
for j,(lesson,skill,fn,cross) in enumerate(b.models):
 for i in range(5):
  prompt,parts=fn(i);exp=expected(j,i);ck(len(parts)==len(exp),skill)
  for p,z in zip(parts,exp):
   a=p['answer'];typ=a['type']
   if isinstance(z,tuple):near(a['lower'],z[0],skill);near(a['upper'],z[1],skill);ck(a['include_upper']);ck(a['include_lower']==(j!=31))
   elif isinstance(z,str):ck(a['display']==z,(skill,z,a))
   else:near(a['numeric_value'],z,skill)
# Serialized bank, authored marks and XML assets.
obj=json.loads((P/'practice/questions.json').read_text());qs=obj['questions'];counts=collections.Counter(x['mode'] for x in qs)
ck(counts=={'MC':80,'SHORT':110,'WRITTEN':37});ck(len({q['id'] for q in qs})==len(qs));ck(len({q['prompt_md'] for q in qs})==len(qs))
def validate_part(p):
 ck(p['prompt_md'] and p['solution_md'] and p['hint_md']);ck(p['marks']==sum(x['marks'] for x in p['mark_scheme']));ck(p['answer']['type'] in {'numeric','interval','classification','explanation'});ck(p['prompt_md'].count('$')%2==0,p['prompt_md']);ck(p['solution_md'].count('$')%2==0,p['solution_md'])
 if p['answer']['type']=='numeric':ck(math.isfinite(p['answer']['numeric_value']))
for q in qs:
 ck(q['lesson'] in range(1,11));ck(q['prompt_md'].count('$')%2==0,q['prompt_md']);ck(q['skill']);ck(q['source'].startswith('Original'))
 if q['mode']=='MC':
  ck(len(set(q['options_md']))==4);ck(q['options_md'][q['correct_index']]==q['answer']['display']);ck(q['solution_md'].count('$')%2==0,q['solution_md'])
 elif q['mode']=='SHORT':validate_part(q)
 else:
  ck(q['marks']==sum(p['marks'] for p in q['parts']));ck(ET.parse(P/q['diagram']['path']).getroot().tag.endswith('svg'))
  for p in q['parts']:validate_part(p)
for i in range(1,11):ck(len(list((P/'assets').glob(f'{i:02d}-*.svg')))==1)
# Specific theory worked examples and boundaries, independent calculations.
near(5*(18-52/(4+sqrt(7))),50.877, 'two-string worked example') if False else ck(abs(5*(18-52/(4+sqrt(7)))-50.9)<.05)
near(4+0,4);near(5/3+5/27,50/27);near((sqrt(585)-sqrt(105))/40,( -sqrt(105)/4+sqrt(105/16+30))/10)
for k in [0.5,1,2,2.1,3,4.9,5,6]:
 c=1-k/2 if k<=2 else (2-k)/3 if k<5 else -1
 v=k-2+2*c;T=k-2+3*c;ck(v>=-1e-9 and T>=-1e-9)
 if k<2:near(v,0);ck(T>0)
 elif k==2:near(v,0);near(T,0)
 elif k<5:near(T,0);ck(v>0)
 elif k==5:near(T,0);near(v,1)
 else:ck(T>0)
print(f'PASS: {checks} checks; {answers} numerical comparisons (including interval endpoints and physical residuals).')
