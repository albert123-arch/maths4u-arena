"""Offline structural checks and independent numerical/model residual tests.
Usage: python qa/check_package.py (from either package; dependencies numpy, scipy, sympy).
This checks authored data and reference models, not Arena's production checker.
"""
from pathlib import Path
import sys, math, json, collections, re
import numpy as np
from scipy.integrate import quad,solve_ivp
from scipy.optimize import brentq
import sympy as S
root=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'practice'))
import build_bank as b
info=next(i for i in b.INFO if i['stem']+'_Codex'==root.name)
q=json.loads((root/'practice/questions.json').read_text())['questions']; manifest=json.loads((root/'practice/manifest.json').read_text()); lessons=json.loads((root/'lessons/manifest.json').read_text()); tests=json.loads((root/'practice/chapter_tests.json').read_text()); counters=collections.Counter(); ids=set(); prompts=set();
def ok(x,ctx):
    assert x,ctx;counters['structure']+=1
def check_part(p,ctx):
    a=p['answer'];ok(bool(p['solution_md']) and bool(p['hint_md']),ctx);ok(sum(r['marks'] for r in p['mark_scheme'])==p['marks'],ctx)
    if a['type']=='numeric':
        z=float(S.sympify(a['expression']).evalf());ok(math.isfinite(z) and math.isclose(z,a['numeric_value'],rel_tol=1e-12,abs_tol=1e-12),ctx)
        if 'speed' in p['prompt_md'].lower() and not any(k in p['prompt_md'].lower() for k in ['signed','component']):ok(z>=-1e-10,ctx)
    elif a['type']=='symbolic':ok(bool(S.sympify(a['expression']).free_symbols) and bool(a.get('domain')),ctx)
    elif a['type']=='manual':ok(bool(a.get('grading')) and len(p['mark_scheme'])>=2,ctx)
    elif a['type']=='choice':pass
    else:raise AssertionError(a)
def check_q(item,check_duplicate=True):
    ident=item['id'];ok(ident not in ids,ident);ids.add(ident);ok(1<=item['lesson']<=8 and item['topic_id'] in [a['id'] for a in lessons],ident)
    stem=item['prompt_md']+''.join(p['prompt_md'] for p in item.get('parts',[]));ok(stem not in prompts,ident);prompts.add(stem)
    if item['mode']=='WRITTEN':
        ok(sum(p['marks'] for p in item['parts'])==item['marks'] and len(item['parts'])>=3,ident)
        for p in item['parts']:check_part(p,ident)
    else:
        check_part(item,ident)
        if item['mode']=='MC':ok(len(item['options_md'])==4 and len(set(item['options_md']))==4 and item['options_md'][item['correct_option_index']]==item['answer']['display'],ident)
    if 'diagram' in item:ok((root/item['diagram']).is_file(),ident)
for item in q:check_q(item)
for test in tests:
    ok(sum(item['marks'] for item in test['questions'])==test['marks'],'test totals')
    for item in test['questions']:check_q(item)
ok(collections.Counter(item['mode'] for item in q)==manifest['counts'],'counts');ok(len(lessons)==8,'lessons');ok(len(tests)==2,'tests')
for n,l in enumerate(lessons,1):
    ok((root/'lessons'/l['file']).exists(),l);ok((root/'assets'/f'lesson-{n:02d}.svg').exists(),l)

# Independent numerical checks: solve linear systems with numpy, use quadrature and integrate the ODE instead of the generator's closed form.
context=''
def same(a,z):
    a=float(a);z=float(z);assert math.isfinite(a) and math.isfinite(z) and math.isclose(a,z,rel_tol=3e-7,abs_tol=2e-7),(context,a,z);counters['model_comparisons']+=1
def compare(parts,i,z,at=None):
    a=parts[i]['answer'];assert a['type']!='manual',(context,i); expr=S.sympify(a['expression']);
    if at:expr=expr.subs({sym:at[str(sym)] for sym in expr.free_symbols})
    same(float(expr.evalf()),z)
def ode(f,U,T):
    if T==0:return U,0
    sol=solve_ivp(lambda t,y:[f(t,y[0]),y[0]],(0,T),[float(U),0.],rtol=1e-10,atol=1e-11)
    assert sol.success;return sol.y[0,-1],sol.y[1,-1]
def collision(M,N,U,W,E):return np.linalg.solve([[M,N],[-1,1]],[M*U+N*W,E*(U-W)])
def energy(M,N,U,W,A,B):return (M*(U*U-A*A)+N*(W*W-B*B))/2
for idx,fam in enumerate(info['families'],1):
    for j in range(13):
        context=(info['key'],fam['skill'],j);stem,p=fam['fn'](j)
        if info['key']=='linear':
            if idx==1:
                A=j+2;B=j%3+2;C=j%4+1;M=j%3+2;d=j%3+1;fun=lambda T:A*T**3-B*T*T+C*T
                compare(p,0,3*A*d*d-2*B*d+C,{'t':d});compare(p,1,6*A*d-2*B);compare(p,2,M*(6*A*(d+1)-2*B));compare(p,3,fun(d+2))
            elif idx==2:
                U=j+3;h=j%4+2;T=h+1;f=lambda t:U*(1-t/h)
                compare(p,0,h);compare(p,1,quad(f,0,T)[0]);compare(p,2,quad(lambda t:abs(f(t)),0,T,points=[h])[0]);compare(p,3,abs(f(T)))
            elif idx==3:
                A=j+2;B=j%4+2;C=j%3+1;tm=A/B;V,X=ode(lambda t,v:A-B*t,C,tm)
                compare(p,0,V,{'t':tm});compare(p,1,X,{'t':tm});compare(p,2,tm);compare(p,3,V)
            elif idx in (4,5,6,27,29):
                if idx==4:A=j+3;B=j%4+1;U=j%4+2;d=j%3+1;af=lambda t:A+B*t*t
                if idx==5:A=j+2;B=j%4+1;U=j%3+1;d=j%3+1;af=lambda t:A*math.exp(-B*t)
                if idx==6:A=j+2;B=j%3+1;U=2*A;d=math.pi/B;af=lambda t:A*math.sin(B*t)
                if idx==27:A=j%4+2;B=j%3+1;U=j+3;d=j%3+1;af=lambda t:A*t*math.exp(-B*t)
                if idx==29:A=j%4+1;B=j%3+1;U=j+3;d=j%4+1;af=lambda t:A/(1+B*t)
                V,X=ode(lambda t,v:af(t),U,d)
                if idx==4:compare(p,0,af(d),{'t':d});compare(p,1,V,{'t':d});compare(p,2,X,{'t':d});compare(p,3,X)
                else:
                    compare(p,0,V,{'t':d});compare(p,1,X,{'t':d})
                    if idx==5:compare(p,2,U+quad(af,0,np.inf)[0]);compare(p,3,X)
                    elif idx==6:compare(p,2,d);compare(p,3,V)
                    elif idx==27:compare(p,2,U+quad(af,0,np.inf)[0]);compare(p,3,af(d))
                    elif idx==29:compare(p,2,V);compare(p,3,X)
            elif idx in (7,8,9,20,26):
                if idx==7:U=j+3;K=j%4+1;M=j%3+1;d=j%3+2;af=lambda x:K*x
                if idx==8:U=j+4;K=j%4+2;M=j%3+1;d=U/math.sqrt(K)/2;af=lambda x:-K*x
                if idx==9:A=j+2;U=2*A+3;K=j%3+1;d=j%3+1;af=lambda x:-A*math.exp(-K*x)
                if idx==20:U=j+4;A=j%3+2;B=j%4+1;d=A/B;af=lambda x:A-B*x
                if idx==26:U=j+3;B=j%4+1;M=j%3+1;d=j%4+2;af=lambda x:B/(1+x)**2
                y=lambda x:U*U+2*quad(af,0,x)[0];compare(p,0,y(d),{'x':d})
                if idx==7:compare(p,1,math.sqrt(y(d)));compare(p,2,M*quad(af,0,d)[0]);compare(p,3,af(d+1))
                if idx==8:L=brentq(y,d,d*3);compare(p,1,L);compare(p,2,math.sqrt(y(L/2)));compare(p,3,af(L))
                if idx==9:compare(p,1,math.sqrt(y(d)));compare(p,2,math.sqrt(U*U+2*quad(af,0,np.inf)[0]));compare(p,3,-quad(af,0,np.inf)[0])
                if idx==20:L=brentq(y,d,d+2*(U+2*A+1));compare(p,1,d);compare(p,2,math.sqrt(y(d)));compare(p,3,L)
                if idx==26:compare(p,1,math.sqrt(y(d)));compare(p,2,math.sqrt(U*U+2*quad(af,0,np.inf)[0]));compare(p,3,M*quad(af,0,d)[0])
            elif idx in (10,11,12,13,16,19,23,24):
                if idx==10:U=j+4;k=(j%4+1)/2;d=1;af=lambda t,v:-k*v;V,X=ode(af,U,d);compare(p,0,V,{'t':d});compare(p,1,X,{'t':d});compare(p,2,quad(lambda s:U*math.exp(-k*s),0,np.inf)[0]);compare(p,3,quad(lambda z:1/(k*z),U/(j%3+2),U)[0])
                if idx==11:U=j+5;c=j%3+2;k=(j%4+1)/2;ts=quad(lambda z:1/(c+k*z),0,U)[0];ds=quad(lambda z:z/(c+k*z),0,U)[0];compare(p,0,ode(lambda t,v:-c-k*v,U,ts/2)[0],{'t':ts/2});compare(p,1,ts);compare(p,2,ds);compare(p,3,-c-k*U)
                if idx==12:Vt=j+8;k=(j%4+1)/3;U=j%3+1;V,X=ode(lambda t,v:k*(Vt-v),U,1);compare(p,0,V,{'t':1});compare(p,1,X,{'t':1});compare(p,2,Vt);compare(p,3,quad(lambda z:1/(k*(Vt-z)),U,(U+Vt)/2)[0])
                if idx==13:U=j+3;k=(j%4+1)/5;V,X=ode(lambda t,v:-k*v*v,U,1);qv=U/(j%3+2);compare(p,0,V,{'t':1});compare(p,1,X,{'t':1});compare(p,2,quad(lambda z:1/(k*z),qv,U)[0]);compare(p,3,quad(lambda z:1/(k*z*z),qv,U)[0])
                if idx==16:Vt=j+5;k=(j%4+1)/2;U=Vt+j%4+2;d=j%3+1;V,X=ode(lambda t,v:k*(Vt-v),U,d);compare(p,0,V,{'t':d});compare(p,1,Vt);compare(p,2,k*(Vt-V));compare(p,3,quad(lambda z:1/(k*(z-Vt)),Vt+(U-Vt)/4,U)[0])
                if idx==19:U=j+4;k=(j%4+1)/3;d=j%3+1;V,X=ode(lambda t,v:-k*v,U,d+1);compare(p,0,k);compare(p,1,quad(lambda z:1/(k*z),U/2,U)[0]);compare(p,2,quad(lambda z:1/k,0,U)[0]);compare(p,3,X)
                if idx==23:U=j+4;k=(j%4+1)/3;d=j%3+1;c=j%4+2;V,X=ode(lambda t,v:-k*v,U,d);compare(p,0,V);compare(p,1,X);compare(p,2,d+V/c);compare(p,3,X+quad(lambda z:z/c,0,V)[0])
                if idx==24:U=j+5;k=(j%4+1)/3;Vt=j+8;d=j%3+1;V,X=ode(lambda t,v:k*(Vt-v),U,d);D=quad(lambda z:1/k,0,V)[0];compare(p,0,V);compare(p,1,X);compare(p,2,D);compare(p,3,X+D)
            elif idx in (14,15,25,28,30):
                if idx==14:Vt=j+6;k=10/Vt**2;z=(j%3+1)/4;compare(p,1,Vt);compare(p,2,quad(lambda v:v/(10-k*v*v),0,z*Vt)[0]);d=j%4+1;target=brentq(lambda w:quad(lambda v:v/(10-k*v*v),0,w)[0]-d,0,Vt*(1-1e-10));compare(p,3,target)
                if idx==15:Vt=j+6;k=10/Vt**2;U=j%3+2;compare(p,1,quad(lambda v:1/(10+k*v*v),0,U)[0]);compare(p,2,quad(lambda v:v/(10+k*v*v),0,U)[0]);compare(p,3,-10-k*U*U)
                if idx==25:Vt=j+6;k=(j%4+1)/5;U=Vt/3;compare(p,1,Vt);compare(p,2,quad(lambda v:1/(k*(Vt*Vt-v*v)),U,.75*Vt)[0]);compare(p,3,k*(Vt*Vt-U*U))
                if idx==28:U=j+6;c=j%4+1;k=(j%3+1)/4;compare(p,1,quad(lambda v:1/(c+k*v*v),0,U)[0]);compare(p,2,c+k*U*U);compare(p,3,quad(lambda v:v/(c+k*v*v),U/2,U)[0])
                if idx==30:Vt=j+5;k=10/Vt**2;U=2*Vt;compare(p,1,Vt);compare(p,2,quad(lambda v:1/(k*v*v-10),1.5*Vt,U)[0]);compare(p,3,10-k*U*U)
            elif idx==17:
                U=j+3;P=j+10;M=j%3+1;d=j%4+1;V,X=ode(lambda t,v:P/(M*v),U,d);compare(p,0,V*V,{'t':d});compare(p,1,V);compare(p,2,X);V2,X2=ode(lambda t,v:P/(M*v),U,d+1);compare(p,3,P/V2)
            elif idx==18:
                Vt=j+5;U=j%3+1;k=(j%4+1)/3;P=k*Vt*Vt;compare(p,1,Vt);target=math.sqrt((Vt*Vt+U*U)/2);compare(p,2,quad(lambda v:1/(P/v-k*v),U,target)[0]);compare(p,3,P/U-k*U)
            elif idx==21:
                U=j+4;k=j%4+1;d=j%3+1;sol=solve_ivp(lambda t,y:[U-k*y[0]],(0,d),[0],rtol=1e-10,atol=1e-11);X=sol.y[0,-1];compare(p,1,X,{'t':d});compare(p,2,U/k);compare(p,3,U-k*X)
            elif idx==22:
                U=j%3+2;A=j+3;B=j%3+1;V,X=ode(lambda t,v:A-B*t,U,1);compare(p,0,V);compare(p,1,X);compare(p,2,X+V*V/20);compare(p,3,1+V/10)
            else:raise AssertionError(context)
        else:
            if idx in (1,2,3,5,6,10,11,12,16,23,24,25):
                if idx==1:M=j%4+1;N=j%3+2;U=j+6;W=j%3;E=(j%4+1)/5
                if idx==2:M=j%4+2;N=j%3+1;U=j+3;W=-(j%4+1);E=(j%3+1)/4
                if idx==3:M=j%4+2;N=j%3+2;U=j+4;W=0;E=j%2
                if idx==5:M=j%4+1;N=j%3+2;U=j+5;W=0;E=(j%4+1)/5
                if idx==6:M=j%3+1;N=j%4+2;U=j+4;W=0;E=(j%4+1)/5
                if idx==10:M=j%4+1;N=j%3+2;U=j+5;W=0;E=(j%4+1)/5;Q=j%4+2
                if idx==11:M=j%4+1;N=j%3+2;U=j+5;W=-(j%4+1);E=(j%4+1)/5;Q=j%3+1;Z=-(j%4+2)
                if idx==12:M=j%3+1;N=j%4+2;U=j+6;W=0;E=(j%4+1)/5;Q=j%4+2
                if idx==16:M=2;N=1;U=j+5;W=0;E=(j%4+1)/5;C=3;F=(j%3+1)/4
                if idx==23:M=j%3+1;N=j%4+2;U=j+6;W=0;E=(j%4+1)/5;K=j%4+3
                if idx==24:M=j%3+1;N=j%4+2;U=j+5;W=0;E=(j%4+1)/5;k=(j%4+1)/3
                if idx==25:M=j%3+1;N=j%4+2;U=j+6;W=0;E=(j%4+1)/5
                A,B=collision(M,N,U,W,E);L=energy(M,N,U,W,A,B)
                if idx==1:values=[A,B,L,B-A]
                elif idx==2:values=[M*U+N*W,A,B,L]
                elif idx==3:values=[A,B,(M*A*A+N*B*B)/2,L/(M*U*U/2)]
                elif idx==5:values=[A,E,L,M*U*U/2]
                elif idx==6:values=[None,E,A,B]
                elif idx==10:values=[A,B,math.hypot(A,Q),L]
                elif idx==11:values=[A,B,math.hypot(A,Q),math.hypot(B,Z)]
                elif idx==12:ang=math.degrees(math.atan2(Q,A));values=[A,ang,ang-math.degrees(math.atan2(Q,U)),math.hypot(A,Q)]
                elif idx==16:B2,C2=collision(N,C,B,0,F);values=[A,B,B2,C2]
                elif idx==23:comp=math.sqrt(N*B*B/K);values=[B,N*B*B/2,comp,K*comp]
                elif idx==24:values=[B,None,B/k,math.log(2)/k];compare(p,1,ode(lambda t,v:-k*v,B,1)[0],{'t':1})
                elif idx==25:values=[N,E,(M*A*A+N*B*B)/2,L]
                for i,z in enumerate(values):
                    if z is not None:compare(p,i,z)
                assert L>=-1e-7 and B>=A-1e-7
            elif idx==4:
                K=j%4+2;U=j+4;A,B=collision(1,K,U,0,.4);compare(p,0,A,{'e':.4});compare(p,1,B,{'e':.4});compare(p,2,1/K)
            elif idx in (7,8,9,14):
                if idx==7:M=j%4+1;U=j+5;E=(j%4+1)/5;values=[-E*U,E*U,M*(U*U-(E*U)**2)/2,E*E]
                if idx==8:M=j%3+1;U=j+5;T=j%4+2;E=(j%4+1)/5;values=[-E*U,math.hypot(E*U,T),math.degrees(math.atan2(E*U,T)),M*(U*U-(E*U)**2)/2]
                if idx==9:U=j%4+3;T=j%3+2;E=(j%4+1)/5;values=[E,math.hypot(E*U,T)/math.hypot(U,T),math.degrees(math.atan2(T,U)),math.degrees(math.atan2(T,E*U))]
                if idx==14:M=j%4+1;U=j+5;T=j%3+1;E=T*T/(U*U);values=[None,E,math.hypot(E*U,T),M*(U*U-(E*U)**2)/2];same((-E*U)*U+T*T,0)
                for i,z in enumerate(values):
                    if z is not None:compare(p,i,z)
            elif idx==13:
                K=j%4+3;U=j+5;Q=j%3+1;A,B=collision(1,K,U,0,1/K);compare(p,0,1/K);compare(p,1,Q);compare(p,2,B);compare(p,3,90-math.degrees(math.atan2(Q,U)));same(A,0)
            elif idx in (15,26,27):
                if idx==15:U=j+5;K=2;E=(j%4+4)/8;A,B=collision(1,K,U,0,E);Q=math.sqrt(B*B-A*A);values=[A,B,Q,math.hypot(U,Q)];same(math.hypot(A,Q),B)
                if idx==26:U=j+6;K=3;E=(j%4+3)/7;A,B=collision(1,K,U,0,E);Q=math.sqrt(K*B*B-A*A);values=[A,B,Q,math.hypot(A,Q)];same(A*A+Q*Q,K*B*B)
                if idx==27:U=j+7;K=2;E=(j%3+5)/8;Q=j%4+2;A,B=collision(1,K,U,0,E);Z=-A*B/Q;values=[A,B,Z,math.hypot(B,Z)];same(A*B+Q*Z,0)
                for i,z in enumerate(values):compare(p,i,z)
            elif idx in (17,28):
                U=j+5;E=(j%4+1)/5;F=(j%3+1)/4;A,B=collision(1,1,U,0,E)
                if idx==17:D=j%4+3;r=0
                else:D=j+3;r=(j%3+1)/10
                t1=(D-r)/B;gap=(B-A)*t1;dt=gap/(A+F*B);compare(p,0,B);compare(p,1,t1)
                if idx==17:compare(p,2,dt);compare(p,3,F*B*dt)
                else:compare(p,2,gap);compare(p,3,r+F*B*dt)
                same((D-r-F*B*dt)-(-2*r+A*(t1+dt)),2*r)
            elif idx==18:
                K=j%4+2;F=(j%3+1)/10;U=j+5;lo=1/K;hi=(1+F)/(K-F);z=(lo+hi)/2;A,B=collision(1,K,U,0,z);compare(p,0,A,{'e':z});compare(p,1,-F*B,{'e':z});compare(p,4,lo);assert A<0 and -F*B<A and hi<=1
            elif idx==19:
                U=j+4;Q=j%4+2;E=(j%3+1)/4;F=(j%4+1)/5;M=j%3+1;X=-E*U;Y=-F*Q;values=[X,Y,math.hypot(X,Y),M*(U*U+Q*Q-X*X-Y*Y)/2]
                for i,z in enumerate(values):compare(p,i,z)
            elif idx==20:
                U=j+8;Q=j%3+2;E=(j%4+1)/5;F=(j%3+1)/4;V=np.array([U,E*Q]);n=np.array([.6,-.8]);tan=np.array([.8,.6]);dn=V@n;dt=V@tan;Z=-F*dn*n+dt*tan;assert dn>0
                for i,z in enumerate([V[1],dn,Z[0],np.linalg.norm(Z)]):compare(p,i,z)
                same(Z@tan,dt)
            elif idx==21:
                H=j+3;E=(j%4+1)/5;U=math.sqrt(20*H);compare(p,0,U);compare(p,1,(E*U)**2/20);compare(p,2,(E**3*U)**2/20);compare(p,3,E*U/5)
            elif idx==22:
                U=j+6;W=j%4+2;E=(j%4+1)/5;M=j%3+1;V=E*W;T=V/5;values=[V,T,U*T,M*(W*W-V*V)/2]
                for i,z in enumerate(values):compare(p,i,z)
            elif idx==29:
                r=j%4+1;N=j%3+1;M=j%4+2;E=(j%4+1)/5;U=math.sqrt(60*r)*(M+N)/(M*(1+E));A,B=collision(M,N,U,0,E);top=math.sqrt(B*B-40*r);values=[B,N*(B*B/r+10),top,N*(top*top/r-10)]
                for i,z in enumerate(values):compare(p,i,z)
                assert values[-1]>0
            elif idx==30:
                K=j%3+2;U=j+5;N=j%4+5;E=1/K;A,B=collision(1,K,U,0,E);compare(p,0,K);compare(p,1,B);B2,C2=collision(K,N,B,0,.4);compare(p,2,B2,{'e':.4});same(A,0)
            else:raise AssertionError(context)
print('PASS:',dict(counters),'across 30 model families × 13 parameter variants, plus all main bank and holdout-test structural records.')
print('Independent comparisons check numerical outputs, branches and selected residuals; manual proof wording and native production behaviour still require review.')
