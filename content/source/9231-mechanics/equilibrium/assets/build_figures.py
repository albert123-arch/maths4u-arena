"""Original diagram generator. Coordinates in the figures match the stated examples."""
from pathlib import Path
import numpy as np, math
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle, Polygon, Circle, Arc, FancyArrowPatch
from matplotlib.transforms import Affine2D
OUT=Path(__file__).parent
plt.rcParams.update({'font.family':'DejaVu Sans','font.size':10,'svg.fonttype':'none','mathtext.fontset':'stix','axes.spines.top':False,'axes.spines.right':False})
INK='#24374b'; TEAL='#128478'; RED='#bc3f41'; GREY='#8798a9'; GOLD='#b48126'; FILL='#dceeea'
def axbase(ax,xlim,ylim):
    ax.set_aspect('equal');ax.set_xlim(*xlim);ax.set_ylim(*ylim);ax.axis('off')
def line(ax,p,q,**kw):ax.plot([p[0],q[0]],[p[1],q[1]],**({'color':INK,'lw':1.6}|kw))
def arrow(ax,p,q,label='',offset=(0,0),color=TEAL):
    ax.add_patch(FancyArrowPatch(p,q,arrowstyle='-|>',mutation_scale=12,lw=1.6,color=color,shrinkA=0,shrinkB=0))
    if label:ax.text(q[0]+offset[0],q[1]+offset[1],label,color=color,ha='center',va='center')
def mark(ax,p,label='',offset=(.15,.15),color=RED):
    ax.plot(*p,'o',color=color,ms=4,zorder=5);ax.text(p[0]+offset[0],p[1]+offset[1],label,color=color,ha='left',va='bottom')
def poly(ax,pts,**kw):ax.add_patch(Polygon(pts,closed=True,**({'facecolor':FILL,'edgecolor':TEAL,'lw':1.6}|kw)))
def save(fig,name):
    fig.tight_layout(pad=0.8);fig.savefig(OUT/(name+'.png'),dpi=175,bbox_inches='tight',facecolor='white');fig.savefig(OUT/(name+'.svg'),bbox_inches='tight',facecolor='white');plt.close(fig)
# 1: moment and force diagram
fig,axs=plt.subplots(1,2,figsize=(8,3.2));a,b=axs
axbase(a,(-.5,5.1),(-.5,4.5));O=np.array([0.,0.]);P=np.array([3.,2.]);v=np.array([.6,.8]);foot=P-np.dot(P,v)*v
line(a,O,P,color=GREY,ls='--');line(a,P-2.9*v,P+1.6*v,color=GREY,ls=':');line(a,O,foot,color=GOLD,ls='--');mark(a,O,'O',(-.2,-.3),INK);mark(a,P,'P',(.1,-.3),INK);arrow(a,P,P+1.4*v,'F',(.22,.12));a.text(.5,.16,'perpendicular arm',fontsize=8,color=GOLD);a.set_title('Moment about O',color=INK)
axbase(b,(-.5,5.5),(-1.6,1.6));line(b,(0,0),(5,0),lw=6,color=GREY);arrow(b,(.5,0),(.5,1.15),'R',(.15,.1));arrow(b,(4.5,0),(4.5,1.15),'R',(.15,.1));arrow(b,(2.5,0),(2.5,-1.15),'2R',(.25,-.12),RED);b.set_title('Force and moment balance',color=INK);save(fig,'01-moments')
# 2 horizontal beam exact geometry
fig,a=plt.subplots(figsize=(7,3.5));axbase(a,(-.7,5.1),(-1.05,2.8));line(a,(0,-.3),(0,2.6),lw=3,color=GREY);line(a,(0,0),(4,0),lw=5);line(a,(4,0),(0,4/math.sqrt(3)),color=GREY);arrow(a,(4,0),(2.9,1.1/math.sqrt(3)),'T',(.08,.2));arrow(a,(0,0),(1.05,0),'$H_x$',(.1,.23));arrow(a,(0,0),(0,.85),'$H_y$',(-.35,.0));arrow(a,(2,0),(2,-.7),'60 N',(.0,-.16),RED);arrow(a,(4,0),(4,-.7),'40 N',(.0,-.16),RED);mark(a,(0,0),'A',(-.2,-.3),INK);mark(a,(4,0),'B',(.12,.05),INK);a.text(3.2,.17,'30°');a.text(1,-.33,'2 m',ha='center');a.text(3,-.33,'2 m',ha='center');save(fig,'02-beams')
# 3 D wire exact centroid equal density
fig,a=plt.subplots(figsize=(6.2,3.1));axbase(a,(-1.2,2.3),(-1.3,1.3));th=np.linspace(-math.pi/2,math.pi/2,151);a.plot(np.cos(th),np.sin(th),lw=3,color=TEAL);line(a,(0,-1),(0,1),lw=3);line(a,(-.45,0),(1.7,0),color=GREY,ls='--');mark(a,(0,0),'O = diameter centre',(-1.1,.1),INK);mark(a,(2/math.pi,0),'arc centre',(.08,.1),GOLD);mark(a,(2/(math.pi+2),0),'G (equal density)',(.08,-.27),RED);a.text(-.2,.55,'$2r$',ha='right',color=INK);a.text(1.02,.65,'$\pi r$',color=TEAL);save(fig,'03-wires')
# 4 rectangle minus square
fig,a=plt.subplots(figsize=(6.6,3.6));axbase(a,(-.8,11),(-.9,8.65));a.add_patch(Rectangle((0,0),10,8,facecolor=FILL,edgecolor=TEAL,lw=1.6));a.add_patch(Rectangle((7,5),2,2,facecolor='white',edgecolor=RED,lw=1.5,linestyle='--'));mark(a,(8,6),'hole',(0.18,.08),RED);mark(a,(5,4),'original',(0.13,.15),GREY);mark(a,(92/19,74/19),'remaining G',(-2.4,-.55),TEAL);line(a,(0,74/19),(92/19,74/19),color=TEAL,ls=':');line(a,(92/19,0),(92/19,74/19),color=TEAL,ls=':');a.text(5,-.5,'10 cm',ha='center');a.text(-.5,4,'8 cm',rotation=90,ha='center');a.text(8,7.35,'2 cm',ha='center',color=RED);save(fig,'04-laminas')
# 5 frustum and cylinder/hemisphere axial sections
fig,axs=plt.subplots(1,2,figsize=(8.6,3.1));a,b=axs
axbase(a,(-.4,6.5),(-3.2,3.5));poly(a,[(2,1),(6,3),(6,-3),(2,-1)]);line(a,(0,0),(2,1),color=RED,ls='--');line(a,(0,0),(2,-1),color=RED,ls='--');line(a,(0,0),(6.2,0),color=GREY,ls=':');mark(a,(60/13,0),'G',(.12,.12));a.text(0,-.5,'apex',color=INK);a.text(2,-1.35,'2a',ha='center');a.text(6,-3.05,'6a',ha='center',va='top');a.set_title('Frustum: original apex as origin',fontsize=10,color=INK)
axbase(b,(-.5,5.5),(-1.6,1.6));b.add_patch(Rectangle((0,-1),4,2,facecolor=FILL,edgecolor=TEAL,lw=1.6));th=np.linspace(-math.pi/2,math.pi/2,151);poly(b,[(4+math.cos(x),math.sin(x)) for x in th]);line(b,(0,0),(5.3,0),color=GREY,ls=':');mark(b,(2,0),'$G_c$',(-.1,.18),GREY);mark(b,(35/8,0),'$G_h$',(.1,.15),GOLD);mark(b,(131/56,0),'G',(.05,-.4));b.text(2,-1.3,'4r',ha='center');b.text(4.65,-1.3,'r',ha='center');b.set_title('Cylinder + hemisphere',fontsize=10,color=INK);save(fig,'05-solids')
# 6 exact suspension rotate original around A=(0,6)
fig,axs=plt.subplots(1,2,figsize=(8,3.4));pts=np.array([[0,0],[6,0],[6,2],[2,2],[2,6],[0,6]],float);A=np.array([0.,6.]);G=np.array([2.2,2.2]);ang=-math.atan2(2.2,3.8);rot=np.array([[math.cos(ang),-math.sin(ang)],[math.sin(ang),math.cos(ang)]]);# rotate clockwise in mathematical coordinates to align vector to downward axis
for i,a in enumerate(axs):
    if i==0:
        axbase(a,(-1,7),(-.7,7));poly(a,pts);mark(a,A,'A',(-.35,.1),INK);mark(a,G,'G');line(a,A,G,color=GREY,ls='--');a.set_title('Locate G in body coordinates',fontsize=10,color=INK)
    else:
        pp=(pts-A)@rot.T;gg=rot@(G-A);axbase(a,(-4.4,6.3),(-8.2,1.1));poly(a,pp);mark(a,(0,0),'A',(-.5,.12),INK);mark(a,gg,'G');line(a,(0,0),gg,color=GREY,ls='--');arrow(a,gg,gg+[0,-1.25],'W',(.35,0),RED);a.set_title('Suspended: AG vertical',fontsize=10,color=INK)
save(fig,'06-suspension')
# 7 ladder wall on right
fig,a=plt.subplots(figsize=(6.4,4.1));axbase(a,(-1,4.1),(-1,4.7));line(a,(-.8,0),(3.7,0),lw=3,color=GREY);line(a,(3,0),(3,4.6),lw=3,color=GREY);line(a,(0,0),(3,4),lw=5);arrow(a,(3,4),(2,4),'S',(-.1,.23));arrow(a,(0,0),(0,1.15),'R',(-.28,.1));arrow(a,(0,0),(.95,0),'F',(.12,-.3));arrow(a,(1.5,2),(1.5,1.1),'100 N',(.4,-.08),RED);arrow(a,(1.2,1.6),(1.2,.6),'200 N',(-.52,-.08),RED);mark(a,(0,0),'A',(-.35,-.35),INK);mark(a,(3,4),'B',(.1,.16),INK);a.text(1.5,-.6,'3 m',ha='center');a.text(3.36,2,'4 m',rotation=90);a.text(2,2.8,'5 m',rotation=53);save(fig,'07-friction')
# 8 toppling: block width4, height8, at 12deg and at arctan(1/2)
fig,axs=plt.subplots(1,2,figsize=(8,4.0));
for a,deg in zip(axs,[12,math.degrees(math.atan(.5))]):
    ang=math.radians(deg);rot=np.array([[math.cos(ang),-math.sin(ang)],[math.sin(ang),math.cos(ang)]]);conv=lambda p:rot@np.asarray(p);axbase(a,(-6.8,6.8),(-2.3,9));line(a,conv((-7,0)),conv((7,0)),lw=2.5,color=GREY);poly(a,[conv(p) for p in [(-2,0),(2,0),(2,8),(-2,8)]]);G=conv((0,4));Q=conv((-4*math.tan(ang),0));mark(a,G,'G');mark(a,Q,'R point',(.12,-.6),TEAL);mark(a,conv((-2,0)),'O',(-.4,-.45),INK);arrow(a,G,(G[0],Q[1]-.45),'W',(.32,.08),RED);a.set_title(f'Inclination {deg:.1f}°'+(' — tipping limit' if deg>20 else ''),fontsize=10,color=INK)
save(fig,'08-toppling')
# 9 composite upright and actual tipping angle
fig,axs=plt.subplots(1,2,figsize=(8,3.5));t=math.atan(56/131);th=np.linspace(0,math.pi,101);pts=np.array([[-1,0],[1,0],[1,4]]+[[math.cos(p),4+math.sin(p)] for p in th]+[[-1,0]]);G=np.array([0,131/56]);
for a,ang in zip(axs,[0,t]):
    rot=np.array([[math.cos(ang),-math.sin(ang)],[math.sin(ang),math.cos(ang)]]);c=lambda p:rot@np.array(p);axbase(a,(-4.1,3.3),(-1.6,5.5));poly(a,[c(p) for p in pts]);line(a,c((-1,4)),c((1,4)),color=GREY,ls='--');line(a,c((-4,0)),c((4,0)),color=GREY,lw=2);g=c(G);mark(a,g,'G');q=c((-G[1]*math.tan(ang),0));arrow(a,g,(g[0],q[1]-.45),'W',(.3,0),RED);a.set_title('Find centroid first' if ang==0 else 'Weight line through downhill rim',fontsize=10,color=INK)
save(fig,'09-combined')
