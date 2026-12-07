from pathlib import Path
import numpy as np, matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from math import sqrt,acos,pi
P=Path(__file__).resolve().parent
plt.rcParams.update({'font.family':'DejaVu Sans','font.size':10,'axes.spines.top':False,'axes.spines.right':False,'axes.labelcolor':'#20364a','xtick.color':'#43586b','ytick.color':'#43586b','text.color':'#20364a','svg.fonttype':'none','axes.titleweight':'bold','axes.titlesize':11})
C='#126e78'; B='#536cc4'; O='#b5662c'; R='#bf4b4b'; G='#b5c1cc'
def axstyle(ax):
 ax.grid(alpha=.16);ax.set_xlabel('Horizontal displacement (m)');ax.set_ylabel('Height (m)');ax.axhline(0,color='#43586b',lw=1);ax.set_ylim(bottom=0)
def path(ax,ux,uy,h=0,color=C,label=None,x0=0):
 T=(uy+sqrt(uy*uy+20*h))/10; t=np.linspace(0,T,160);x=x0+ux*t;y=h+uy*t-5*t*t;ax.plot(x,y,color=color,lw=2.4,label=label);return T

def save(fig,name):
 fig.tight_layout(pad=1.05);fig.savefig(P/(name+'.png'),dpi=180,bbox_inches='tight',facecolor='white');fig.savefig(P/(name+'.svg'),bbox_inches='tight',facecolor='white');plt.close(fig)
# 1: true components at three times; arrow scales equal for horizontal and vertical in data coordinates.
fig,ax=plt.subplots(figsize=(7,3.4));T=path(ax,15,20);axstyle(ax);ax.set_aspect('equal',adjustable='box');ax.set_ylim(0,27);ax.set_xlim(-3,64)
for t in (.55,2,3.45):
 x=15*t;y=20*t-5*t*t;vx=15;vy=20-10*t;ax.scatter(x,y,color=C,s=22,zorder=5);s=.36
 ax.annotate('',(x+s*vx,y+s*vy),(x,y),arrowprops={'arrowstyle':'->','color':C,'lw':2});ax.annotate('',(x+s*vx,y),(x,y),arrowprops={'arrowstyle':'->','color':B,'lw':1.4});
 if abs(vy)>.1:ax.annotate('',(x,y+s*vy),(x,y),arrowprops={'arrowstyle':'->','color':O,'lw':1.4})
 ax.annotate('',(x-2,y-5),(x-2,y-1),arrowprops={'arrowstyle':'->','color':R,'lw':1.4});ax.text(x-3.5,y-4,'g',color=R)
ax.text(30,22.4,'At the apex: vertical velocity = 0',ha='center',fontsize=9);ax.set_title('Horizontal velocity is constant; vertical velocity changes uniformly');save(fig,'01-components')
# 2
fig,axs=plt.subplots(2,2,figsize=(7.4,5.5),sharex=False,sharey=False)
for ax,(ux,uy,h,title) in zip(axs.ravel(),[(12,15,0,'Same-level oblique launch'),(12,12,12,'Upward launch from a platform'),(12,0,12,'Horizontal projection'),(12,-5,12,'Downward projection')]):
 T=path(ax,ux,uy,h);axstyle(ax);ax.scatter([0,ux*T],[h,0],s=20,color=[C,O],zorder=4);ax.set_title(title);ax.set_ylim(0,max(2,h+max(0,uy)**2/20)*1.16);ax.set_xlim(-.8,ux*T*1.06);ax.set_xlabel('x (m)');ax.set_ylabel('H (m)');ax.tick_params(labelsize=8)
 if h:ax.plot([0,0],[0,h],color=G,lw=3)
save(fig,'02-launches')
# 3
fig,ax=plt.subplots(figsize=(6.8,3.1));x=np.linspace(0,30,200);ax.plot(x,.75*x-x*x/40,lw=2.4,color=C);axstyle(ax);ax.scatter([0,15,30],[0,45/8,0],color=C,s=25);ax.annotate('Vertex (15, 5.625)',(15,45/8),xytext=(17,7),arrowprops={'arrowstyle':'->','color':G});ax.text(17,2.7,r'$y=\frac{3}{4}x-\frac{x^2}{40}$',fontsize=12);ax.set_ylim(0,8);ax.set_xlim(0,32);save(fig,'03-cartesian')
# 4 exact example
fig,ax=plt.subplots(figsize=(7,3.8));
for k,col in [((5-sqrt(11))/2,C),((5+sqrt(11))/2,B)]:
 ux=20/sqrt(1+k*k);uy=k*ux;path(ax,ux,uy,color=col,label=f'{np.degrees(np.arctan(k)):.1f}°')
axstyle(ax);ax.scatter([16],[8],color=O,s=44,zorder=5);ax.annotate('Common target (16, 8)',(16,8),xytext=(22,10),arrowprops={'arrowstyle':'->','color':O});ax.set_ylim(0,21);ax.set_xlim(0,42);ax.legend(title='Launch angle',frameon=False);save(fig,'04-two-angles')
# 5 tangent
fig,ax=plt.subplots(figsize=(7,3.4));x=np.linspace(0,30,150);ax.plot(x,x-x*x/30,color=C,lw=2.4);axstyle(ax);d=20;y=d-d*d/30;xline=np.array([13,26]);ax.plot(xline,y-(xline-d)/3,color=O,ls='--',lw=1.8,label='Tangent (direction of motion)');ax.plot([0,d],[0,y],ls=':',color=B,lw=1.8,label='Line joining launch to particle');ax.scatter([d],[y],color=O,s=30);ax.set_ylim(0,10);ax.legend(frameon=False,fontsize=9,loc='upper left');save(fig,'05-tangent')
# 6
fig,axs=plt.subplots(1,2,figsize=(8,3.4));ax=axs[0];axstyle(ax);path(ax,sqrt(90),sqrt(90));ax.plot([12,12],[0,4],lw=5,color=O);ax.scatter([12],[4],color=O,s=25,zorder=4);ax.set_title('Threshold: reaches wall top');ax.set_ylim(0,6);ax.set_xlim(0,20);ax.set_xlabel('x (m)');ax.set_ylabel('H (m)');ax=axs[1];axstyle(ax);x=np.linspace(0,28.8,150);ax.plot(x,1.5*x-5*x*x/144,color=C,lw=2.4);ax.plot(x,x/2,color=O,lw=2);ax.scatter([28.8],[14.4],color=O,s=25);ax.set_title('First nonzero intersection with slope');ax.set_ylim(0,18);ax.set_xlim(0,32);ax.set_xlabel('x (m)');ax.set_ylabel('y (m)');save(fig,'06-obstacle')
# 7
fig,ax=plt.subplots(figsize=(7,3.4));path(ax,8,15,label='First flight');path(ax,8,9,color=B,x0=24,label='After rebound (e = 0.6)');axstyle(ax);ax.scatter([24,38.4],[0,0],color=O,s=28,zorder=5);ax.annotate('Impact at x = 24 m',(24,0),xytext=(18,2.8),arrowprops={'arrowstyle':'->','color':O});ax.set_xlim(0,40);ax.set_ylim(0,13);ax.legend(frameon=False);save(fig,'07-rebound')
# 8
fig,ax=plt.subplots(figsize=(6.8,3.8));phi=acos(-.75);ph=np.linspace(0,phi,150);ax.plot(2*np.sin(ph),3-2*np.cos(ph),color=B,lw=2.4,label='Constrained motion');xx=2*np.sin(phi);yy=3-2*np.cos(phi);ux=sqrt(15)*np.cos(phi);uy=sqrt(15)*np.sin(phi);path(ax,ux,uy,yy,x0=xx,label='Free flight');axstyle(ax);ax.scatter([xx],[yy],color=O,s=40,zorder=4);ax.plot([0,xx],[3,yy],ls='--',color=G);ax.scatter([0],[3],color='#43586b');ax.annotate('Tension = 0',(xx,yy),xytext=(2.1,5.1),arrowprops={'arrowstyle':'->','color':O});ax.set_xlim(-4,4);ax.set_ylim(0,5.7);ax.set_aspect('equal');ax.legend(loc='lower left',frameon=False,fontsize=9);save(fig,'08-circle-release')
