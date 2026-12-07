from pathlib import Path
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import Circle, FancyArrowPatch, Ellipse, Rectangle
D=Path(__file__).parent
plt.rcParams.update({'font.size':10,'font.family':'DejaVu Sans','svg.fonttype':'none','axes.spines.top':False,'axes.spines.right':False})
T='#087d78'; B='#365b81'; R='#bc4336'; G='#526273'; O='#b46b17'
def base(n=1,size=(7,2.5)):
    fig, ax=plt.subplots(1,n,figsize=size,squeeze=False)
    for a in ax[0]: a.set_aspect('equal'); a.axis('off')
    return fig,ax[0]
def line(a,x,y,**kw):a.plot(x,y,**({'color':G,'lw':1.5}|kw))
def pt(a,p,label=None,offset=(.05,.08),color=T):
    a.plot(*p,'o',color=color,ms=5,zorder=5)
    if label:a.text(p[0]+offset[0],p[1]+offset[1],label,color=color)
def arr(a,p,q,l,col=T,off=(.03,.03)):
    a.annotate('',xy=q,xytext=p,arrowprops=dict(arrowstyle='-|>',color=col,lw=1.6,mutation_scale=12));a.text(q[0]+off[0],q[1]+off[1],l,color=col)
def circ(a,center=(0,0),r=1,**kw):a.add_patch(Circle(center,r,fill=False,**({'ec':G,'lw':1.4}|kw)))
def lim(a,x,y):a.set(xlim=x,ylim=y)
def save(fig,name):
    fig.tight_layout(pad=.5);fig.savefig(D/(name+'.svg'),bbox_inches='tight',pad_inches=.08);fig.savefig(D/(name+'.png'),dpi=160,bbox_inches='tight',pad_inches=.08);plt.close(fig)
# Angular motion
f,(a,)=base(size=(5.8,2.45));circ(a);p=np.array([.8,.6]);pt(a,(0,0),'O');pt(a,p,'P',(.08,.03));line(a,[0,p[0]],[0,p[1]],ls='--');arr(a,p,p+.72*np.array([-.6,.8]),'$v$',T);arr(a,p,p-.63*p,'$a_r$',R);a.text(-1.08,-1.21,'Velocity tangent; radial acceleration inward',fontsize=10);lim(a,(-1.25,1.6),(-1.28,1.45));save(f,'01-angular')
# disc side elevation
f,(a,)=base(size=(6.5,2.6));line(a,[-2,2],[0,0],lw=3);a.add_patch(Rectangle((.9,0),.3,.2,color='#badbd9',ec=T));a.add_patch(Rectangle((-.12,-1.13),.24,.26,color='#d5e1ed',ec=B));line(a,[1.05,0,0],[.1,.1,-.87]);pt(a,(0,0),'O',(-.19,.14));a.text(1.2,.05,'P');a.text(.19,-1.04,'Q');arr(a,(1.05,.1),(.4,.1),'$T$');arr(a,(1.05,.22),(1.05,.8),'$R$',B);arr(a,(1.05,0),(1.05,-.64),'$mg$',R);arr(a,(0,-.87),(0,-.3),'$T$');arr(a,(0,-1.13),(0,-1.75),'$Mg$',R);arr(a,(1.25,.45),(1.82,.45),'$F<0$',O);arr(a,(.85,.45),(.28,.45),'$F>0$',O,(-.12,.06));a.text(.4,-.24,'$r$');lim(a,(-2.1,2.15),(-1.85,1.05));save(f,'02-disc')
# three models
f,axs=base(3,(8.1,2.5));
for a,typ in zip(axs,['pendulum','bowl','cone']):
    if typ=='pendulum':
        p=np.array([.8,-.6]);line(a,[0,p[0]],[0,p[1]],lw=2);line(a,[0,0,p[0]],[0,p[1],p[1]],ls='--');pt(a,(0,0),'O');a.text(.48,-.23,'$L$');n=-p
    elif typ=='bowl':
        t=np.linspace(np.pi,2*np.pi,100);line(a,np.cos(t),np.sin(t),lw=2.3);p=np.array([.8,-.6]);line(a,[0,0,p[0],0],[0,p[1],p[1],0],ls='--');pt(a,(0,0),'O');n=-p
    else:
        p=np.array([.6,-.2]);line(a,[-1,0,1],[.6,-1.4,.6],lw=2.3);line(a,[0,0,p[0]],[.6,p[1],p[1]],ls='--');n=np.array([-2,1])/np.sqrt(5)
    a.add_patch(Ellipse((0,p[1]),2*p[0],.24*p[0],fill=False,ec=T,ls='--'));pt(a,p);arr(a,p,p+.48*n,'$T$' if typ=='pendulum' else '$R$');arr(a,p,p+np.array([0,-.42]),'$mg$',R);a.text(.23,p[1]+.09,'$r$');a.set_title({'pendulum':'Conical pendulum','bowl':'Smooth bowl','cone':'Smooth cone'}[typ]);lim(a,(-1.15,1.25),(-1.48,.7))
save(f,'03-conical')
# bank
f,axs=base(3,(8.3,2.5));alpha=np.arctan(1/2);t=np.array([np.cos(alpha),np.sin(alpha)]);n=np.array([-t[1],t[0]])
for a,d,label in zip(axs,[1,0,-1],['Low speed','Design speed','High speed']):
    line(a,[-1,1],[-.5,.5],lw=2.5);pt(a,(0,0));arr(a,(0,0),.85*n,'$R$');arr(a,(0,0),(0,-.8),'$mg$',R)
    if d:arr(a,(0,0),d*.85*t,'$F$',O)
    arr(a,(-.3,-.65),(-.95,-.65),'inward',B,(-.05,-.14));a.set_title(label);lim(a,(-1.2,1.2),(-1,1.05))
save(f,'04-bank')
# strings
f,(a,)=base(size=(5.6,2.8));p=np.array([3.,0]);A=np.array([0.,4]);C=np.array([0.,-np.sqrt(7)]);line(a,[0,0],[-3,4.3],lw=2);line(a,[0,3,0],[4,0,C[1]],lw=1.7);line(a,[0,3],[0,0],ls='--');pt(a,A,'A');pt(a,C,'B');pt(a,p,'P');arr(a,p,p+.38*(A-p),'$T_1$');arr(a,p,p+.38*(C-p),'$T_2$',B);arr(a,p,p+[0,-1.5],'$mg$',R);a.text(1.3,.15,'$r=3$');a.text(.15,2,'$h_1=4$');a.text(.12,-1.3,'$h_2=\sqrt{7}$');lim(a,(-1.3,4.4),(-3.1,4.6));save(f,'05-strings')
# vertical
f,(a,)=base(size=(5.5,2.75));circ(a);theta=np.deg2rad(120);p=np.array([np.sin(theta),-np.cos(theta)]);pt(a,(0,0),'O',(-.18,.08));pt(a,(0,-1),'A',(-.2,-.04));pt(a,p,'P');line(a,[0,0],[0,-1],ls='--');line(a,[0,p[0]],[0,p[1]],ls='--');q=np.linspace(0,theta,60);line(a,.28*np.sin(q),-.28*np.cos(q),color=B);a.text(.37,-.14,r'$\theta$');arr(a,p,p-.65*p,'$Q$');arr(a,p,p+[0,-.74],'$mg$',R);arr(a,p,p+.6*np.array([np.cos(theta),np.sin(theta)]),'$v$',B);lim(a,(-1.25,1.3),(-1.2,1.3));save(f,'06-vertical')
# event graphs
f,a=plt.subplots(figsize=(7.5,2.6));k=3.5;theta=np.linspace(0,np.pi,300);end=np.arccos((2-k)/3);mask=theta<=end
for yy,col,lab in [(k-2+2*np.cos(theta),T,'$v^2/(gr)$'),(k-2+3*np.cos(theta),B,'$T/(mg)$')]:
    a.plot(np.degrees(theta),yy,'--',color=col,alpha=.55);a.plot(np.degrees(theta[mask]),yy[mask],color=col,lw=2.4,label=lab)
a.axhline(0,color=G,lw=.8);a.axvline(np.degrees(end),color=R,ls=':');a.axvspan(np.degrees(end),180,color='#dce2e8',alpha=.45);a.text(123,3.1,'not constrained',fontsize=9);a.set(xlim=(0,180),xlabel='Angle from downward vertical (degrees)',xticks=[0,30,60,90,120,150,180]);a.legend(frameon=False,loc='upper right');a.grid(alpha=.18);save(f,'07-events')
# contacts
f,axs=base(2,(7,2.55));
for a,outer in zip(axs,[False,True]):
    p=np.array([.8,.6]);t=np.linspace(0,2*np.pi if not outer else np.pi,200);line(a,np.cos(t),np.sin(t),lw=2.3);pt(a,(0,0),'O');pt(a,p,'P');line(a,[0,p[0]],[0,p[1]],ls='--');arr(a,p,p+(1 if outer else -1)*.6*p,'$R$');arr(a,p,p+[0,-.9],'$mg$',R);a.set_title('Outside surface' if outer else 'Inside surface');lim(a,(-1.15,1.65),(-1.15,1.35))
save(f,'08-contact')
# release k=4
f,(a,)=base(size=(6.6,2.7));c=-2/3;s=np.sqrt(1-c*c);v=np.sqrt(-c);theta=np.arccos(c);circ(a,ls='--');q=np.linspace(0,theta,150);line(a,np.sin(q),-np.cos(q),color=T,lw=2.5);p=np.array([s,-c]);pt(a,p,'P');pt(a,(0,0),'O');line(a,[0,s],[0,-c],ls='--');vel=v*np.array([c,s]);arr(a,p,p+.55*vel,'$v$',B);tau=np.linspace(0,1.6*vel[1],100);x=s+vel[0]*tau;y=-c+vel[1]*tau-.5*tau*tau;line(a,x,y,color=O,lw=2.5);ap=p+np.array([vel[0]*vel[1],.5*vel[1]**2]);pt(a,ap,'apex',(-.44,.1),O);pt(a,(0,-1),'A',(-.2,-.05));a.text(-1.2,-1.33,'Circular stage',color=T);a.text(.3,-1.33,'Free flight',color=O);lim(a,(-1.3,1.45),(-1.4,1.25));save(f,'09-release')
# peg
f,(a,)=base(size=(5.8,3));circ(a,(0,1),2,ls='--');circ(a,(0,0),1,ec=T,lw=2);line(a,[0,0],[1,-1],lw=1.7);pt(a,(0,1),'Original pivot',(.1,.05),B);pt(a,(0,0),'Peg',(.1,.05));pt(a,(0,-1),'P',(.08,-.16));arr(a,(0,-1),(.9,-1),'$u$',B);a.text(-.85,.25,'new radius');lim(a,(-2.15,2.15),(-1.35,3.1));save(f,'10-peg')
