"""Create original, student-facing diagrams from recorded model inputs (no answers).
Run after practice/build_bank.py. Only written questions are illustrated.
Diagrams are axial sections for solids and schematic for unspecified geometry or free parameters.
"""
from pathlib import Path
import json, math
import sympy as S
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import Polygon, Rectangle, Circle, Arc, FancyArrowPatch
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'assets'/'questions';OUT.mkdir(exist_ok=True)
INK='#24374b'; TEAL='#128478'; RED='#b74747'; GRAY='#7e8f9f'; FILL='#dceeea'
plt.rcParams.update({'font.size':10,'font.family':'DejaVu Sans','svg.fonttype':'none','mathtext.fontset':'stix'})
a,r=S.symbols('a r',positive=True)
def num(x):return float(S.sympify(x,locals={'a':a,'r':r}).subs({a:1,r:1}))
def val(x):return f'{x:g}'
def line(ax,p,q,color=INK,lw=1.6,ls='-'):ax.plot([p[0],q[0]],[p[1],q[1]],color=color,lw=lw,ls=ls)
def arrow(ax,p,q,label,offset=(0,0),color=RED):
    ax.add_patch(FancyArrowPatch(p,q,arrowstyle='-|>',mutation_scale=12,lw=1.7,color=color));ax.text(q[0]+offset[0],q[1]+offset[1],label,ha='center',va='center',color=color)
def poly(ax,pts,fc=FILL,ec=TEAL,ls='-'):ax.add_patch(Polygon(pts,closed=True,facecolor=fc,edgecolor=ec,lw=1.6,linestyle=ls))
def box(ax,x,y,w,h,fc=FILL,ec=TEAL,ls='-'):ax.add_patch(Rectangle((x,y),w,h,facecolor=fc,edgecolor=ec,lw=1.6,linestyle=ls))
def mark(ax,p,t='',off=(0,0)):ax.plot(*p,'o',ms=4,color=INK);ax.annotate(t,p,xytext=off,textcoords='offset points',ha='center',color=INK)
def support(ax,x,y,scale):poly(ax,[(x,y),(x-scale*.13,y-scale*.18),(x+scale*.13,y-scale*.18)],fc='white',ec=GRAY)
def arc_pts(x,y,R,start,end):return [(x+R*math.cos(t),y+R*math.sin(t)) for t in np.linspace(start,end,100)]
def note(ax,t):ax.text(.5,-.04,t,transform=ax.transAxes,ha='center',va='top',fontsize=9,color=GRAY,wrap=True)
def dims(ax,x1,x2,y,t):line(ax,(x1,y),(x2,y),GRAY,.9);line(ax,(x1,y-.06),(x1,y+.06),GRAY,.9);line(ax,(x2,y-.06),(x2,y+.06),GRAY,.9);ax.text((x1+x2)/2,y-.12,t,ha='center',va='top',color=INK)
def setup():
    fig,ax=plt.subplots(figsize=(6.6,3.1));ax.set_aspect('equal');ax.axis('off');return fig,ax

def beam(ax,L,weight,load=None,pos=None,supports=None,hinge=False,theta=None,unknown=False):
    sc=L/5;line(ax,(0,0),(L,0),INK,5);mark(ax,(0,0),'A',(-5,10));mark(ax,(L,0),'B',(6,10));
    if supports:
        for x in supports:support(ax,x,0,sc)
    if hinge:
        ang=math.radians(theta);end=(0,L*math.tan(ang));line(ax,(0,-.5*sc),(0,end[1]+.15*sc),GRAY,3);line(ax,(L,0),end,GRAY,1.3);arrow(ax,(L,0),(L-.9*sc*math.cos(ang),.9*sc*math.sin(ang)),'T',(.0,.16*sc),TEAL);ax.text(L-.9*sc,.14*sc,f'{theta:g}°',fontsize=9)
    if weight:arrow(ax,(L/2,0),(L/2,-.65*sc),f'{weight:g} N',(0,-.15*sc))
    if load:
        if unknown:pos=L*.72
        arrow(ax,(pos,0),(pos,-.85*sc),f'{load:g} N',(0,-.15*sc));
        if unknown:dims(ax,0,pos,.48*sc,'x (variable)')
    dims(ax,0,L,-1.26*sc,f'{L:g} m');ax.set_xlim(-.45*sc,L+.7*sc);ax.set_ylim(-1.65*sc,max(1.3*sc,L*math.tan(math.radians(theta))+.25*sc) if hinge else 1.1*sc)

def make(case):
    name=case['model'];I={k:num(v) for k,v in case['inputs'].items()};get=lambda *names:[I[k] for k in names];fig,ax=setup();cap='';
    if name=='m_resolve':
        x,y,fx,fy=get('x','y','fx','fy');s=max(x,y);p=np.array([x,y]);O=(0,0);line(ax,O,p,GRAY,1.2,'--');mark(ax,O,'O',(-9,-10));mark(ax,p,f'P ({x:g}, {y:g})',(18,10));v=np.array([fx,fy]);fscale=s*.6/max(abs(fx),abs(fy));arrow(ax,p,p+fscale*v,f'({fx:g}, {fy:g}) N',(0,.16*s));line(ax,(0,0),(x,0),GRAY,.9);line(ax,(x,0),p,GRAY,.9,'--');ax.set_xlim(min(-s*.3,p[0]+fscale*fx-s*.3),max(x,p[0]+fscale*fx)+s*.65);ax.set_ylim(min(-s*.3,p[1]+fscale*fy-s*.25),max(y,p[1]+fscale*fy)+s*.45)
    elif name=='m_oblique':
        L,F,theta=get('L','F','theta');t=math.radians(theta);line(ax,(0,0),(L,0),INK,5);mark(ax,(0,0),'O',(-5,-12));arrow(ax,(L,0),(L+.27*L*math.cos(t),.27*L*math.sin(t)),f'{F:g} N',(0,.05*L));arrow(ax,(L/2,0),(L/2,-.25*L),'P',(0,-.05*L));ax.text(L-.05*L,.08*L,f'{theta:g}°');dims(ax,0,L,-.42*L,f'{L:g} m');ax.set_xlim(-.15*L,1.45*L);ax.set_ylim(-.56*L,.48*L)
    elif name in ('m_balance','m_couple'):
        L=I['L'];line(ax,(0,0),(L,0),INK,5);mark(ax,(0,0),'O',(-4,-12));A=I.get('A',I.get('F',0));B=I.get('B',I.get('F',0));arrow(ax,(0,0),(0,.25*L),f'{A:g} N',(0,.05*L));arrow(ax,(L,0),(L,(1 if name=='m_balance' else -1)*.25*L),f'{B:g} N',(0,(1 if name=='m_balance' else -1)*.05*L));
        if name=='m_balance':arrow(ax,(L*.42,0),(L*.42,-.25*L),'P',(0,-.04*L));dims(ax,0,L*.42,.12*L,'x');cap='Unknown x shown schematically.'
        dims(ax,0,L,-.43*L,f'{L:g} m');ax.set_xlim(-.2*L,1.2*L);ax.set_ylim(-.6*L,.45*L)
    elif name in ('beam_end','beam_overhang','beam_inset','exam_range'):
        L,A,P=get('L','A','P');ss=[0,L] if name=='beam_end' else [0,I['s']] if name=='beam_overhang' else [I['s'],L-I['s']];beam(ax,L,A,P,I.get('x'),ss,unknown=name!='beam_end');cap='Supports and beam length as specified. Variable load position is schematic.' if name!='beam_end' else ''
    elif name=='beam_hinge':
        L,A,P,th=get('L','A','P','theta');beam(ax,L,A,P,L,hinge=True,theta=th)
    elif name in ('beam_incline','fr_rod'):
        x,y=get('x','y');s=max(x,y);line(ax,(0,0),(x,y),INK,5);mark(ax,(0,0),'A',(-5,-10));mark(ax,(x,y),'B',(6,10));line(ax,(0,0),(x,0),GRAY,1,'--');line(ax,(x,0),(x,y),GRAY,1,'--');arrow(ax,(x,y),(x-.45*s,y),'T' if name=='beam_incline' else 'P',(0,.08*s),TEAL);arrow(ax,(x/2,y/2),(x/2,y/2-.36*s),f'{I.get("A",I.get("Wn")):g} N',(0,-.08*s));ax.text(x/2,-.12*s,f'{x:g} m',ha='center');ax.text(x+.12*s,y/2,f'{y:g} m',va='center');ax.set_xlim(-.3*s,x+.42*s);ax.set_ylim(-.3*s,y+.3*s)
    elif name=='wire_masses':
        L,M,m,n=get('L','M','m','n');line(ax,(0,0),(L,0),INK,4);mark(ax,(0,0),f'{m:g} kg',(0,12));mark(ax,(L,0),f'{n:g} kg',(0,12));ax.text(L/2,.12*L,f'Rod: {M:g} kg',ha='center');dims(ax,0,L,-.2*L,f'{L:g} m');ax.set_xlim(-.2*L,1.2*L);ax.set_ylim(-.45*L,.42*L)
    elif name in ('wire_l','wire_tri'):
        x,y=get('x','y') if name=='wire_l' else get('u','v');pts=[(0,0),(x,0),(x,y)];s=max(x,y);line(ax,*pts[:2],TEAL,3);line(ax,*pts[1:],TEAL,3);
        if name=='wire_tri':line(ax,pts[2],pts[0],TEAL,3)
        for pt,t,off in zip(pts,['(0,0)',f'({x:g},0)',f'({x:g},{y:g})'],[(-12,-13),(9,-13),(4,12)]):mark(ax,pt,t,off)
        ax.set_xlim(-.25*s,x+.3*s);ax.set_ylim(-.25*s,y+.3*s)
    elif name in ('wire_d','susp_d','solid_shell'):
        R=I['rad'];th=np.linspace(-math.pi/2,math.pi/2,100)
        ax.plot(R*np.cos(th),R*np.sin(th),color=TEAL,lw=3);line(ax,(0,-R),(0,R),INK,3);mark(ax,(0,0),'O',(-12,0));
        if name=='susp_d':mark(ax,(0,R),'A',(-10,8))
        ax.text(R*.65,.15*R,'r',color=GRAY);line(ax,(0,0),(R,0),GRAY,1,'--');ax.set_xlim(-.6*R,1.8*R);ax.set_ylim(-1.25*R,1.25*R);cap='Axial section of curved shell and closing disk.' if name=='solid_shell' else 'Straight diameter and circular wire arc.'
    elif name in ('wire_arc','lam_sector'):
        d,R=get('deg','radius');t=math.radians(d/2);pts=arc_pts(0,0,R,-t,t);xx,yy=zip(*pts);
        if name=='wire_arc':ax.plot(xx,yy,color=TEAL,lw=3);line(ax,(0,0),pts[0],GRAY,1,'--');line(ax,(0,0),pts[-1],GRAY,1,'--')
        else:poly(ax,[(0,0)]+pts)
        line(ax,(0,0),(R*1.15,0),GRAY,1,'--');mark(ax,(0,0),'O',(-9,-12));ax.text(.35*R,.12*R,f'{d:g}°',color=INK);ax.text(.7*R,-.2*R,f'{R:g} cm');ax.set_xlim(-.25*R,1.4*R);ax.set_ylim(-1.18*R,1.18*R)
    elif name in ('lam_hole','exam_lam_suspend'):
        L,H,s=get('L','H','s');box(ax,0,0,L,H);x,y=(I['x'],I['y']) if name=='lam_hole' else (L-s/2,H-s/2);box(ax,x-s/2,y-s/2,s,s,'white',RED,'--');ax.text(x,y,'hole',ha='center',va='center',color=RED,fontsize=9);ax.text(L/2,-.1*max(L,H),f'{L:g} cm',ha='center');ax.text(-.08*max(L,H),H/2,f'{H:g} cm',rotation=90,va='center');mark(ax,(0,0),'O',(-7,-10));
        if name=='exam_lam_suspend':mark(ax,(0,H),'A',(-8,8))
        ax.set_xlim(-.2*L,1.1*L);ax.set_ylim(-.22*H,1.17*H)
    elif name=='lam_disk':
        R,s,x,y=get('R','s','x','y');ax.add_patch(Circle((0,0),R,fc=FILL,ec=TEAL,lw=1.6));ax.add_patch(Circle((x,y),s,fc='white',ec=RED,lw=1.6,ls='--'));mark(ax,(0,0),'O',(-10,-10));mark(ax,(x,y),f'({x:g},{y:g})',(0,10));line(ax,(0,0),(R,0),GRAY,1,'--');ax.text(.6*R,-.12*R,f'{R:g} cm');ax.set_xlim(-1.25*R,1.25*R);ax.set_ylim(-1.2*R,1.2*R)
    elif name=='lam_trap':
        L,H,h=get('L','H','h');poly(ax,[(0,0),(L,0),(L,h),(0,H)]);s=max(L,H)
        for pt,t,off in [((0,0),'O',(-10,-10)),((L,0),f'({L:g},0)',(10,-10)),((L,h),f'({L:g},{h:g})',(10,10)),((0,H),f'(0,{H:g})',(-10,10))]:mark(ax,pt,t,off)
        ax.set_xlim(-.25*s,L+.25*s);ax.set_ylim(-.2*s,H+.25*s)
    elif name=='lam_semicircle':
        R,L=get('rad','L');box(ax,0,0,L,2*R);poly(ax,arc_pts(L,R,R,-math.pi/2,math.pi/2));line(ax,(L,0),(L,2*R),GRAY,1,'--');mark(ax,(0,0),'O',(-10,-10));line(ax,(L,R),(L+R,R),GRAY,1,'--');ax.text(L+R/2,R+.1*R,'r',ha='center');ax.text(L/2,-.2*R,'rectangle',ha='center');ax.set_xlim(-.4*R,L+1.4*R);ax.set_ylim(-.5*R,2.4*R)
    elif name=='lam_density':
        L,M,H=get('L','M','H');box(ax,0,0,L,H);box(ax,L,0,M,H,'#e8edf3',INK);ax.text(L/2,H/2,'σ',ha='center');ax.text(L+M/2,H/2,'kσ',ha='center');ax.text(L/2,-.12*H,f'{L:g}',ha='center');ax.text(L+M/2,-.12*H,f'{M:g}',ha='center');ax.set_xlim(-.2,L+M+.5);ax.set_ylim(-.35*H,1.2*H)
    elif name in ('solid_join','susp_solid','exam_cyl_hemi','solid_cavity','solid_hemi_cavity'):
        if name in ('solid_join','susp_solid','exam_cyl_hemi'):
            H=I.get('k',I.get('h'));R=1.;box(ax,0,-R,H,2*R);poly(ax,arc_pts(H,0,R,-math.pi/2,math.pi/2));line(ax,(H,-R),(H,R),GRAY,1,'--');ax.text(H/2,-R-.22,f'{H:g}r',ha='center');ax.text(H+.6,0,'r',ha='center',color=GRAY);line(ax,(H,0),(H+1,0),GRAY,1,'--');
            if name=='susp_solid':mark(ax,(0,1),'A',(-7,10));mark(ax,(0,0),'B',(-8,10))
            xmax=H+1
        else:
            H,R,s=get('H','R','s');box(ax,0,-R,H,2*R);
            if name=='solid_cavity':h=I['h'];poly(ax,[(H,-s),(H-h,0),(H,s)],'white',RED,'--');ax.text(H-h/2,.25*s,'cavity',ha='center',fontsize=8,color=RED)
            else:poly(ax,arc_pts(H,0,s,math.pi/2,3*math.pi/2),'white',RED,'--');ax.text(H-s*.5,.22*s,'hole',ha='center',fontsize=8,color=RED)
            ax.text(H/2,-R-.25,f'{H:g}a',ha='center');xmax=H
        line(ax,(-.3,0),(xmax+.35,0),GRAY,1,'--');ax.set_xlim(-.5,xmax+.65);ax.set_ylim(-R-.6,R+.65);cap='Axial section; mass uses three-dimensional volumes.'
    elif name in ('solid_frustum','exam_frust'):
        H,h,R=get('H','h','R');rr=R*h/H;poly(ax,[(h,rr),(H,R),(H,-R),(h,-rr)]);line(ax,(0,0),(h,rr),RED,1,'--');line(ax,(0,0),(h,-rr),RED,1,'--');line(ax,(0,0),(H+.3,0),GRAY,1,'--');mark(ax,(0,0),'Original apex',(5,-12));ax.text(h,-rr-.2,f'{h:g}a',ha='center');ax.text(H,-R-.25,f'{H:g}a',ha='center');ax.set_xlim(-.6,H+.8);ax.set_ylim(-R-.65,R+.65);cap='Axial section; dashed cone has been removed.'
    elif name in ('solid_cone_join','exam_density','exam_height'):
        H=I.get('h',4);poly(ax,arc_pts(0,0,1,math.pi/2,3*math.pi/2));poly(ax,[(0,-1),(H,0),(0,1)]);line(ax,(0,-1),(0,1),GRAY,1,'--');line(ax,(-1.1,0),(H+.25,0),GRAY,1,'--');ax.text(H/2,-1.2,'h (unknown)' if name=='exam_height' else f'{H:g}r',ha='center');ax.set_xlim(-1.4,H+.7);ax.set_ylim(-1.6,1.5);cap='Axial section; unknown height shown schematically.' if name=='exam_height' else 'Axial section; common base at z = 0.'
    elif name=='top_cone':
        H=I['h'];alpha=math.radians(12);rot=np.array([[math.cos(alpha),-math.sin(alpha)],[math.sin(alpha),math.cos(alpha)]]);cv=lambda p:rot@np.array(p);poly(ax,[cv((-1,0)),cv((1,0)),cv((0,H))]);line(ax,cv((-2,0)),cv((2,0)),GRAY,2.3);line(ax,cv((0,0)),cv((0,H)),GRAY,1,'--');mark(ax,cv((-1,0)),'O',(-9,-10));ax.autoscale_view();ax.margins(.18);cap='Axial section on a gradually inclined plane; angle illustrative.'
    elif name in ('solid_pyramid','susp_cone'):
        H=I['h'];R=I.get('rad',I.get('s',2)/2 if name=='solid_pyramid' else 1);poly(ax,[(0,-R),(H,0),(0,R)]);line(ax,(0,0),(H+.2,0),GRAY,1,'--');ax.text(H/2,-R-.2,f'{H:g}'+('r' if name=='top_cone' else 'a'),ha='center');
        if name=='susp_cone':mark(ax,(0,R),'A',(-9,8));mark(ax,(0,0),'B',(-9,8))
        ax.set_xlim(-.55,H+.55);ax.set_ylim(-R-.65,R+.65);cap='Central section through the axis.'
    elif name in ('susp_rect','susp_l'):
        L,H=get('L','H');b=I.get('b');pts=[(0,0),(L,0),(L,H),(0,H)] if b is None else [(0,0),(L,0),(L,b),(b,b),(b,H),(0,H)];poly(ax,pts);mark(ax,(0,H),'A',(-7,10));ax.text(L/2,-.1*H,f'{L:g} cm',ha='center');ax.text(-.1*L,H/2,f'{H:g} cm',rotation=90,va='center');ax.set_xlim(-.23*L,1.15*L);ax.set_ylim(-.2*H,1.2*H);cap='Original body coordinates before free suspension.'
    elif name in ('ladder_load','ladder_pos','fr_two'):
        L=I.get('L',5);angle=math.pi/4 if name=='fr_two' else math.atan2(4,3);x=L*math.cos(angle);y=L*math.sin(angle);line(ax,(-L*.14,0),(x+L*.15,0),GRAY,3);line(ax,(x,0),(x,y+L*.16),GRAY,3);line(ax,(0,0),(x,y),INK,5);mark(ax,(0,0),'A',(-10,-10));mark(ax,(x,y),'B',(8,7));W=I.get('A',I.get('Wn'));arrow(ax,(x/2,y/2),(x/2,y/2-.2*L),f'{W:g} N',(-.08*L,-.03*L));
        if 'P' in I:
            ss=I.get('s',.73*L);px=ss*math.cos(angle);py=ss*math.sin(angle);arrow(ax,(px,py),(px,py-.25*L),f'{I["P"]:g} N',(.07*L,-.04*L));
        ax.text(.18*L,.035*L,'45°' if name=='fr_two' else 'tan θ = 4/3',fontsize=9);ax.set_xlim(-.25*L,x+.25*L);ax.set_ylim(-.17*L,y+.25*L);cap='Movable load position is schematic.' if name=='ladder_pos' else ''
    elif name=='fr_rev':
        box(ax,-1,0,2,1.4);line(ax,(-2,0),(2,0),GRAY,2);arrow(ax,(-1,0),(-1.8,0),f'{I["C"]:g} N',(0,.18));arrow(ax,(1,0),(1.8,0),'x N',(0,.18));arrow(ax,(0,.7),(0,.1),f'{I["A"]:g} N',(.32,.1));ax.set_xlim(-2.3,2.3);ax.set_ylim(-.4,1.9);cap='Block dimensions unspecified; horizontal forces act at base level.'
    elif name in ('top_block','top_uphill'):
        b,H=get('b0','H');alpha=math.atan2(3,4) if name=='top_uphill' else math.radians(16);Rmat=np.array([[math.cos(alpha),-math.sin(alpha)],[math.sin(alpha),math.cos(alpha)]]);cv=lambda p:Rmat@np.array(p);poly(ax,[cv(p) for p in [(-b,0),(b,0),(b,2*H),(-b,2*H)]]);line(ax,cv((-b-H*.6,0)),cv((b+H*.6,0)),GRAY,2.3);mark(ax,cv((-b,0)),'O',(-10,-10));
        if name=='top_uphill':G=cv((0,H));arrow(ax,G,G+Rmat@np.array([b,0]),'P',(0,.13*H),TEAL)
        ax.autoscale_view();ax.margins(.18);cap='Inclination varies; shown angle is illustrative.' if name=='top_block' else 'Applied force parallel to the given inclined plane.'
    elif name in ('top_push','top_oblique','top_design'):
        b=I['b0'];h=I.get('h',1);box(ax,-b,0,2*b,max(h,2*b));line(ax,(-b-h*.6,0),(b+h*.9,0),GRAY,2);p=(b,h);theta=math.radians(I.get('theta',0));arrow(ax,p,(b+h*.55*math.cos(theta),h+h*.55*math.sin(theta)),'P',(0,.1*h),TEAL);mark(ax,(b,0),'O',(7,-12));ax.text(0,-.16*h,f'{2*b:g} m',ha='center');ax.text(b+.07*h,h*.45,'h' if name=='top_design' else f'{h:g} m',rotation=90,va='center');ax.set_xlim(-b-h*.65,b+h*1.1);ax.set_ylim(-h*.3,max(h,2*b)+h*.5);cap='Block height unspecified; application height is the stated h.'
    else:
        plt.close(fig);return None
    if cap:note(ax,cap)
    fig.tight_layout(pad=1.1);out=OUT/(case['id']+'.svg');fig.savefig(out,bbox_inches='tight',facecolor='white');plt.close(fig);return str(out.relative_to(ROOT))

bankp=ROOT/'practice/questions.json';bank=json.loads(bankp.read_text());idx={x['id']:x for x in bank['questions']};cases=json.loads((ROOT/'qa/model_cases.json').read_text());n=0
for c in cases:
    item=idx[c['id']]
    if item['mode']=='WRITTEN':
        out=make(c)
        if out:item['diagram_path']=out;item['diagram_alt']='Diagram of the geometry in the question; use the stated dimensions and conditions.';n+=1
bankp.write_text(json.dumps(bank,ensure_ascii=False,indent=2));print(f'Created {n} written-question SVG diagrams.')
