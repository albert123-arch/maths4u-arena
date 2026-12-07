"""Independent model calculations and package consistency checks.
Reads generated question/answer specifications; does not import the bank generator.
These are local QA checks, not production Arena tests or examiner certification.
"""
import json,math,collections,re
from pathlib import Path
import sympy as S
ROOT=Path(__file__).resolve().parents[1]
a,r,W=S.symbols('a r W',positive=True);q=S.Rational;pi=S.pi;z=S.Symbol('z');loc={'a':a,'r':r,'W':W,'pi':pi};count=0;answer_count=0

def parse(v):return S.sympify(v,locals=loc)
def same(x,y):return S.simplify(x-y)==0 or (not (x-y).free_symbols and abs(float(x-y))<1e-10)
def check(ok,why):
    global count
    assert ok,why
    count+=1

def centroid(mass,positions):
    # Independent solve of the first-moment equation rather than copying the generation formula.
    out=S.solve(sum(m*(p-z) for m,p in zip(mass,positions)),z)
    assert len(out)==1
    return S.simplify(out[0])
def ang(v):return S.atan(v)*180/pi
def kind(s,t):
    return 'Simultaneous limiting conditions' if same(s,t) else ('Sliding first' if float(s)<float(t) else 'Toppling first')
def calc(name,I):
    # Use positive a,r and exact arithmetic; all forces and coordinates follow the stated axes.
    v={k:parse(x) for k,x in I.items()}
    def take(*keys):return [v[k] for k in keys]
    if name=='m_resolve':
        x,y,fx,fy=take('x','y','fx','fy');M=S.det(S.Matrix([[x,y],[fx,fy]]));F=S.sqrt(fx**2+fy**2);return [M,F,abs(M)/F]
    if name=='m_oblique':
        L,F,theta=take('L','F','theta');M=F*L*S.sin(theta*pi/180);return [M,M/(L/2),-F*S.cos(theta*pi/180)]
    if name=='m_balance':
        L,A,B=take('L','A','B');return [A+B,centroid([A,B],[0,L]),'No']
    if name=='m_couple':
        L,F,D=take('L','F','D');return [0,-F*L,F*(-L-D)-F*(-D),'No']
    if name=='beam_end':
        L,x,A,P=take('L','x','A','P');G=centroid([A,P],[L/2,x]);rb=(A+P)*G/L;return [rb,A+P-rb,G]
    if name=='beam_hinge':
        L,A,P,th=take('L','A','P','theta');vertical=(A*L/2+P*L)/L;T=vertical/S.sin(th*pi/180);horizontal=vertical/S.tan(th*pi/180);hy=A+P-vertical;return [T,(horizontal,hy),S.sqrt(horizontal**2+hy**2),ang(hy/horizontal)]
    if name=='beam_incline':
        x,y,A=take('x','y','A');t=A*x/(2*y);return [t,S.sqrt(t*t+A*A),ang(t/A)]
    if name=='beam_overhang':
        L,s,A,P=take('L','s','A','P');rb=(A+P)*centroid([A,P],[L/2,L])/s;maxx=s+(A/P)*(s-L/2);return [rb,maxx,'Left support']
    if name=='beam_inset':
        L,s,A,P=take('L','s','A','P');G0=centroid([A,P],[L/2,0]);rb=(A+P)*(G0-s)/(L-2*s);lo=s+A/P*(s-L/2);hi=L-s+A/P*(L-s-L/2);return [rb,(lo,hi)]
    if name=='wire_masses':
        L,M,m,n=take('L','M','m','n');G=centroid([M,m,n],[L/2,0,L]);return [M+m+n,G,L-G]
    if name=='wire_l':
        x,y,k=take('x','y','k');return [k*y/x,(centroid([x,k*y],[x/2,x]),centroid([x,k*y],[0,y/2]))]
    if name=='wire_tri':
        u,vv,d=take('u','v','d');hyp=S.sqrt(u*u+vv*vv);assert same(d,hyp);return [u+vv+hyp,(centroid([u,vv,hyp],[u/2,u,u/2]),centroid([u,vv,hyp],[0,vv/2,vv/2]))]
    if name=='wire_d':
        k,R=take('k','rad');# integrate x on the curved half, using length measure
        arc=2*R/pi;return [arc,centroid([2*R,k*pi*R],[0,arc]),0]
    if name=='wire_arc':
        d,R=take('deg','radius');th=d*pi/180;return [R*th,2*R*S.sin(th/2)/th,0]
    if name=='lam_hole':
        L,H,s,x,y=take('L','H','s','x','y');assert s/2<=x<=L-s/2 and s/2<=y<=H-s/2;return [L*H-s*s,(centroid([L*H,-s*s],[L/2,x]),centroid([L*H,-s*s],[H/2,y]))]
    if name=='lam_disk':
        R,s,x,y=take('R','s','x','y');assert S.sqrt(x*x+y*y)+s<=R;return [pi*(R*R-s*s),(centroid([R*R,-s*s],[0,x]),centroid([R*R,-s*s],[0,y]))]
    if name=='lam_trap':
        L,H,h=take('L','H','h');# direct integration of height function
        t=S.Symbol('t');f=H+(h-H)*t/L;A=S.integrate(f,(t,0,L));return [A,(S.integrate(t*f,(t,0,L))/A,S.integrate(f*f/2,(t,0,L))/A)]
    if name=='lam_semicircle':
        k,R,L=take('k','rad','L');A=2*R*L;B=pi*R*R/2;return [A+B,centroid([A,B],[L/2,L+4*R/(3*pi)]),R]
    if name=='lam_sector':
        d,R=take('deg','radius');th=d*pi/180;return [R*R*th/2,4*R*S.sin(th/2)/(3*th),0]
    if name=='lam_density':
        L,M,H=take('L','M','H');k=S.solve(L*H*(-L/2)+z*M*H*(M/2),z)[0];return [k,k*M/L]
    if name in ('solid_join','susp_solid','exam_cyl_hemi'):
        h,d=take('k','d') if name=='solid_join' else take('h','d');m=[h,2*d/3];G=centroid(m,[h/2,h+q(3,8)]);
        if name=='solid_join':return [m[1]/m[0],G*r]
        if name=='susp_solid':return [G*r,ang(G)]
        mu=v['mu'];return [G*r,ang(1/G),ang(mu),kind(mu,1/G)]
    if name in ('solid_frustum','exam_frust'):
        H,h,R=take('H','h','R');# direct axial slice integration for frustum as independent derivation
        t=S.Symbol('t');rr=R*t/H;V=S.integrate(rr**2,(t,h,H));x=S.integrate(t*rr**2,(t,h,H))/V;base=H-x;small=R*h/H;
        if name=='solid_frustum':return [small*a,pi*V*a**3,base*a]
        return [small*a,base*a,ang(R/base),kind(v['mu'],R/base)]
    if name=='solid_cavity':
        H,R,h,s=take('H','R','h','s');# integrate the conical cavity along z, starting at its apex
        t=S.Symbol('t');hole=pi*(s*t/h)**2;B=S.integrate(hole,(t,0,h));BM=S.integrate((H-h+t)*hole,(t,0,h));A=pi*R**2*H;return [(A-B)*a**3,(A*H/2-BM)/(A-B)*a]
    if name=='solid_hemi_cavity':
        H,R,s=take('H','R','s');t=S.Symbol('t');B=S.integrate(pi*(s*s-t*t),(t,0,s));BM=S.integrate((H-t)*pi*(s*s-t*t),(t,0,s));A=pi*R*R*H;return [B*a**3,(A*H/2-BM)/(A-B)*a]
    if name=='solid_cone_join':
        h,k=take('h','k');A=k*h/3;B=q(2,3);return [A/B,centroid([A,B],[h/4,-q(3,8)])*r]
    if name=='solid_shell':
        R,d=take('rad','d');return [d/2,centroid([2,d],[R/2,0])]
    if name=='solid_pyramid':
        h,s=take('h','s');return [s*s*h*a**3/3,h*a/4,0]
    if name=='susp_rect':
        L,H=take('L','H');return [S.sqrt(L*L+H*H)/2,ang(L/H),ang(H/L)]
    if name=='susp_l':
        L,H,b=take('L','H','b');# subtract top-right missing rectangle from outer rectangle
        m=[L*H,-(L-b)*(H-b)];gx=centroid(m,[L/2,(L+b)/2]);gy=centroid(m,[H/2,(H+b)/2]);return [(gx,gy),ang(gx/(H-gy))]
    if name=='susp_d':
        k,R=take('k','rad');G=centroid([2,k*pi],[0,2*R/pi]);return [G,ang(G/R)]
    if name=='susp_cone':
        h,R=take('h','rad');return [h*a/4,S.sqrt(R*R+(h/4)**2)*a,ang(4*R/h)]
    if name=='ladder_load':
        L,A,P,s=take('L','A','P','s');N=(A+P)*centroid([A,P],[L/2,s])*3/(4*L);return [N,A+P,N/(A+P)]
    if name=='ladder_pos':
        L,A,P,mu=take('L','A','P','mu');N=mu*(A+P);x=S.solve((A*L/2+P*z)*3-4*L*N,z)[0];return [A+P,x,'Impending sliding at the floor']
    if name=='fr_rev':
        A,mu,C=take('A','mu','C');return [-10,(C-mu*A,C+mu*A),C]
    if name=='fr_two':
        Wn,mu=take('Wn','mu');x=S.solve(z-mu*(Wn/2-z),z)[0];return [Wn/2,(0,x)]
    if name=='fr_rod':
        Wn,x,y=take('Wn','x','y');P=Wn*x/(2*y);return [P,Wn,P/Wn]
    if name=='top_block':
        b,H,mu=take('b0','H','mu');return [ang(mu),ang(b/H),kind(mu,b/H)]
    if name=='top_push':
        Wn,b,h,mu,P=take('Wn','b0','h','mu','P');slide=mu*Wn;tip=Wn*b/h;return [b-P*h/Wn,min(slide,tip),kind(slide,tip)]
    if name=='top_oblique':
        Wn,b,h,mu,th=take('Wn','b0','h','mu','theta');c=S.cos(th*pi/180);s=S.sin(th*pi/180);slide=S.solve(z*c-mu*(Wn-z*s),z)[0];tip=S.solve(z*h*c-Wn*b,z)[0];return [slide,tip,kind(slide,tip)]
    if name=='top_cone':
        h,mu=take('h','mu');return [h*r/4,ang(4/h),ang(mu),kind(mu,4/h)]
    if name=='top_design':
        Wn,b,mu=take('Wn','b0','mu');return [mu*Wn,b/mu,'No']
    if name=='top_uphill':
        Wn,b,H=take('Wn','b0','H');R=4*Wn/5;F0=3*Wn/5;tip=F0+R*b/H;slide=F0+q(3,2)*R;return [F0,tip,slide,kind(slide,tip)]
    if name=='exam_density':
        h=v['h'];k=S.solve(z*h/3*h/4-q(2,3)*q(3,8),z)[0];return [h/2,k,'Yes']
    if name=='exam_lam_suspend':
        L,H,s=take('L','H','s');A=L*H-s*s;gx=centroid([L*H,-s*s],[L/2,L-s/2]);gy=centroid([L*H,-s*s],[H/2,H-s/2]);return [A,(gx,gy),ang(gx/(H-gy))]
    if name=='exam_range':
        L,s,A,P=take('L','s','A','P');G0=centroid([A,P],[L/2,0]);lo=S.solve((A*L/2+P*z)/(A+P)-s,z)[0];hi=S.solve((A*L/2+P*z)/(A+P)-(L-s),z)[0];return [G0,(lo,hi),'Right support']
    if name=='exam_height':
        d=v['density'];h=S.sqrt(3/d);return [h,d*h/2]
    raise ValueError(name)

def verify(expected,actual,why):
    global answer_count
    t=actual['type']
    if t in ('numeric','symbolic'):
        exp=parse(actual['expression']);check(same(S.sympify(expected),exp),why+f': {expected} vs {exp}')
        if 'numeric_value' in actual:check(math.isclose(float(exp),actual['numeric_value'],rel_tol=1e-10,abs_tol=1e-10),why+' numeric value')
        if t=='numeric' and actual['unit']=='°':check(actual['display']==f'{float(exp):.1f}°',why+' angle rounding')
    elif t=='coordinate_pair':check(len(expected)==2 and all(same(x,parse(y)) for x,y in zip(expected,actual['expressions'])),why+' pair')
    elif t=='interval':check(same(expected[0],parse(actual['lower'])) and same(expected[1],parse(actual['upper'])) and actual['lower_inclusive'] and actual['upper_inclusive'],why+' closed interval')
    else:check(expected==actual['display'],why+' classification')
    answer_count+=1
bank=json.loads((ROOT/'practice/questions.json').read_text());items=bank['questions'];cases=json.loads((ROOT/'qa/model_cases.json').read_text());manifest=json.loads((ROOT/'practice/manifest.json').read_text());idx={x['id']:x for x in items}
check(len(items)==len(idx)==260,'unique question IDs');check(collections.Counter(x['mode'] for x in items)==manifest['counts'],'counts');check(len(set(x['prompt_md'] for x in items))==260,'unique prompts');check(len(cases)==233,'model-derived items (27 qualitative items excluded)')
for case in cases:
    item=idx[case['id']];expected=calc(case['model'],case['inputs']);actuals=case['answers'];
    check(len(case['part_indices'])==len(actuals),case['id']+' parts')
    for part,actual in zip(case['part_indices'],actuals):verify(expected[part],actual,case['id']+' part '+str(part+1))
    if item['mode']=='WRITTEN':check([p['answer'] for p in item['parts']]==actuals,item['id']+' answer record consistency')
    elif item['mode']=='SHORT':check(item['answer']==actuals[0],item['id']+' answer consistency')
    else:check(item['options_md'][item['correct_index']]==actuals[0]['display'],item['id']+' correct option')
for item in items:
    check(item['lesson'] in range(1,10) and item['syllabus']=='9231 §3.2',item['id']+' scope')
    check(item['prompt_md'] and item['solution_md'] and item['hint_md'],item['id']+' content')
    if item['mode']=='WRITTEN':
        check(item['marks']==sum(p['marks'] for p in item['parts']) and 4<=item['marks']<=12,item['id']+' marks')
        for p in item['parts']:
            check(p['marks']==sum(m['marks'] for m in p['mark_scheme']),item['id']+' part marks')
            check(all(m['criterion'] and m['code'] in ['M1','A1','B1'] for m in p['mark_scheme']),item['id']+' criteria')
    elif item['mode']=='MC':check(len(set(item['options_md']))==4 and item['options_md'][item['correct_index']]==item['answer']['display'],item['id']+' options')
    if 'diagram_path' in item:check((ROOT/item['diagram_path']).exists(),item['id']+' diagram path')
    for field in ['prompt_md','solution_md','hint_md']:
        check(item[field].count('$')%2==0,item['id']+' math delimiters '+field)
# Selected independent theory checkpoints, including previously vulnerable reference/angle errors.
checks=[(centroid([4,q(2,3)],[2,q(35,8)]),q(131,56)),(centroid([18,-q(2,3)],[q(9,2),q(3,2)]),q(60,13)),(centroid([20,-1],[q(5,2),q(17,4)]),q(183,76)),(centroid([80,-4],[5,8]),q(92,19)),(centroid([80,-4],[4,6]),q(74,19)),(S.sqrt((70*S.sqrt(3))**2+30**2),20*S.sqrt(39)),(centroid([12,8],[3,1]),q(11,5)),(centroid([2,q(2,3)],[1,q(19,8)]),q(43,32)),(centroid([q(4,3),q(2,3)],[1,-q(3,8)]),q(13,24))]
for x,y in checks:check(same(x,y),'theory checkpoint')
for f in sorted((ROOT/'lessons').glob('*.md')):
    md=f.read_text();check(all(t in md for t in ['Learning objectives','Worked','Stop & Think','Your Turn','Common mistake' if f.name!='09-exam-modelling.md' else 'Exam tip']),f.name+' teaching blocks')
    for path in re.findall(r'!\[[^\]]*\]\(([^)]+)\)',md):check((ROOT/path).exists(),f.name+' image')
check(len(list((ROOT/'lessons').glob('*.md')))==9,'lesson count');check(len(list((ROOT/'assets').glob('[0-9]*.svg')))==9,'lesson SVG count')
print(f'PASS: {count} structural/consistency and independent model checks; {answer_count} model-derived answers independently recomputed. {len(cases)} parameterised questions, 27 qualitative MCQ checked structurally. Selected theory checkpoints passed.')
