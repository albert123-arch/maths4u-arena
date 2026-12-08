from pathlib import Path
import math,json
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import Circle, Rectangle, FancyArrowPatch
import sys
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"practice"))
from build_bank import INFO,collision,R
OUT=Path(__file__).resolve().parents[2]
INFO=[i for i in INFO if i["stem"]+"_Codex"==Path(__file__).resolve().parents[1].name]
plt.rcParams.update({'font.size':11,'font.family':'DejaVu Sans','axes.spines.top':False,'axes.spines.right':False,'axes.labelcolor':'#334155','text.color':'#173047','axes.edgecolor':'#94a3b8','svg.fonttype':'none','mathtext.fontset':'dejavusans'})
blue='#176b87'; orange='#b45b24'; grey='#64748b'; green='#21856b'
def save(fig,root,n):
    p=root/'assets'/f'lesson-{n:02d}';p.parent.mkdir(exist_ok=True,parents=True)
    fig.savefig(str(p)+'.svg',bbox_inches='tight',pad_inches=.14,facecolor='white');fig.savefig(str(p)+'.png',dpi=175,bbox_inches='tight',pad_inches=.14,facecolor='white');plt.close(fig)
def chart(title,xlabel,ylabel):
    f,a=plt.subplots(figsize=(7.2,2.5));a.set_title(title,loc='left',fontsize=12,fontweight='bold');a.set_xlabel(xlabel);a.set_ylabel(ylabel);a.grid(alpha=.16);a.axhline(0,color='#94a3b8',lw=.8);return f,a
def vec(a,x,y,dx,dy,color=blue,label=None):
    a.add_patch(FancyArrowPatch((x,y),(x+dx,y+dy),arrowstyle='-|>',mutation_scale=12,color=color,linewidth=2));
    if label:a.text(x+dx*.66,y+dy*.66+.12,label,color=color,fontsize=10,ha='center')
def sphere(a,x,y,label,color=blue):
    a.add_patch(Circle((x,y),.32,facecolor=color+'22',edgecolor=color,lw=1.5));a.text(x,y,label,ha='center',va='center',weight='bold')
def diag(title,xlim=(-.5,8.5),ylim=(-1.5,2.3)):
    f,a=plt.subplots(figsize=(7.2,2.8));a.set_title(title,loc='left',fontsize=12,fontweight='bold');a.set_xlim(*xlim);a.set_ylim(*ylim);a.set_aspect('equal');a.axis('off');return f,a
for info in INFO:
    root=OUT/(info['stem']+'_Codex')
    if info['key']=='linear':
        f,a=chart('Signed velocity: area, reversal and distance','Time t (s)','Velocity v (m/s)'); ts=np.linspace(0,3,200);y=4-ts**2;a.plot(ts,y,color=blue,lw=2);a.fill_between(ts,0,y,where=y>=0,color=green,alpha=.18);a.fill_between(ts,0,y,where=y<0,color=orange,alpha=.2);a.scatter([2],[0],color=orange);a.annotate('Reversal: t = 2',(2,0),xytext=(2.15,2),arrowprops=dict(arrowstyle='-',color=grey));save(f,root,1)
        f,a=chart('A decreasing drive can produce an increasing speed','Time t (s)','Value');ts=np.linspace(0,5,200);a.plot(ts,2*np.exp(-ts),color=orange,label='a = 2 exp(−t) (m/s²)');a.plot(ts,1+2*(1-np.exp(-ts)),color=blue,label='v = 3 − 2 exp(−t) (m/s)');a.legend(frameon=False,loc='center right');save(f,root,2)
        f,a=chart('Position-dependent restoring force: first turning point','Displacement x (m)','Squared speed (m²/s²)');xs=np.linspace(0,4/np.sqrt(2),120);a.plot(xs,16-2*xs**2,color=blue,lw=2);a.scatter([4/np.sqrt(2)],[0],color=orange);a.annotate('v² = 0',(4/np.sqrt(2),0),xytext=(1.7,4),arrowprops=dict(arrowstyle='-',color=grey));save(f,root,3)
        f,a=chart('Pure linear drag versus linear drag with constant friction','Time t (s)','Speed (m/s)');ts=np.linspace(0,7,150);a.plot(ts,6*np.exp(-.6*ts),color=blue,label='Pure drag');stop=np.log(1+.6*6/2)/.6;z=np.linspace(0,stop,100);a.plot(z,(6+2/.6)*np.exp(-.6*z)-2/.6,color=orange,label='Drag + friction');a.scatter([stop],[0],color=orange);a.legend(frameon=False);save(f,root,4)
        f,a=chart('Quadratic resistance: approach from below and above','Time t (s)','Downward speed (m/s)');ts=np.linspace(0,8,180);V=12;b=10/V**2
        for U,col in [(0,blue),(24,orange)]:
            c=(U-V)/(U+V);z=c*np.exp(-2*b*V*ts);a.plot(ts,V*(1+z)/(1-z),color=col,label=f'Initial speed {U} m/s')
        a.axhline(V,color=grey,ls='--',label='Terminal speed');a.legend(frameon=False);save(f,root,5)
        f,a=chart('Pure drag: limiting displacement is not the same as limiting speed','Time t (s)','Distance (m)');ts=np.linspace(0,12,180);a.plot(ts,6*(1-np.exp(-.5*ts))/.5,color=blue,label='Linear drag');a.plot(ts,np.log(1+.5*6*ts)/.5,color=orange,label='Quadratic drag');a.axhline(12,color=grey,ls='--',label='Linear limiting distance');a.legend(frameon=False);save(f,root,6)
        f,a=chart('Maximum speed and greatest displacement are different events','Displacement x (m)','Squared speed (m²/s²)');A,B,U=2,1,4;xm=A+math.sqrt(A*A+U*U);xs=np.linspace(0,xm,180);a.plot(xs,U*U+2*A*xs-B*xs**2,color=blue);a.scatter([A,xm],[U*U+A*A,0],color=[green,orange]);a.annotate('a = 0',(A,20),xytext=(2.8,15),arrowprops=dict(arrowstyle='-',color=grey));a.annotate('v = 0',(xm,0),xytext=(4.8,7),arrowprops=dict(arrowstyle='-',color=grey));save(f,root,7)
        f,a=chart('Change of force: position and velocity are transferred','Time t (s)','Upward velocity (m/s)');ts=np.linspace(0,1,100);v=2+3*ts-ts**2/2;vc=v[-1];t2=np.linspace(1,1+vc/10,100);a.plot(ts,v,color=blue,label='Driven stage');a.plot(t2,vc-10*(t2-1),color=orange,label='Gravity only');a.axvline(1,color=grey,ls='--');a.legend(frameon=False);save(f,root,8)
    else:
        f,a=diag('One signed axis; use signed velocities before and after');a.plot([0,8],[0,0],color=grey,lw=1);sphere(a,2,0,'A');sphere(a,6,0,'B',orange);vec(a,2.35,0,1.7,0,label='uA');vec(a,5.65,0,-1,0,orange,'uB < 0');vec(a,4,-.85,1.4,0,grey,'positive');save(f,root,1)
        f,a=chart('Stationary target: direction of A depends on mass ratio and e','Restitution e','Velocity ratio vA / u');es=np.linspace(0,1,160)
        for K,col in [(1,grey),(2,blue),(4,orange)]:a.plot(es,(1-K*es)/(1+K),label=f'k = {K}',color=col,lw=2)
        a.legend(frameon=False);save(f,root,2)
        f,a=diag('Smooth wall: tangent unchanged, normal reversed and scaled',(-.5,8.5),(-2,2.7));a.plot([5,5],[-1.8,2.3],color=grey,lw=4);a.plot([2.3,5],[0,0],ls='--',color=grey);vec(a,2,1.7,3,-1.7,grey,'incident');vec(a,5,0,-1.5,-1.7,blue,'rebound');a.text(5.2,1.7,'Wall',color=grey);a.text(2.1,.2,'Normal');save(f,root,3)
        f,a=diag('Resolve along the line of centres and its perpendicular',(-1,8.5),(-1.7,2.7));sphere(a,3,0,'A');sphere(a,3.64,0,'B',orange);a.plot([0,8],[0,0],ls='--',color=grey);vec(a,3,0,1.6,1.35,grey,'uA');vec(a,3,0,1.6,0,blue,'normal');vec(a,3,0,0,1.35,orange,'tangent');a.plot([3,4.6],[1.35,1.35],ls=':',color=grey);a.plot([4.6,4.6],[0,1.35],ls=':',color=grey);save(f,root,4)
        f,a=diag('Perpendicular outgoing directions require a zero scalar product',(-.5,8.5),(-1.5,2.6));sphere(a,3,0,'A');sphere(a,3.64,0,'B',orange);a.plot([.5,7.5],[0,0],ls='--',color=grey);vec(a,3,0,-.85,1.7,blue,'vA');vec(a,3.64,0,2,.999,orange,'vB');a.text(5,-.7,'Both tangential components retained',ha='center',fontsize=10);save(f,root,5)
        f,a=diag('Successive collisions: update the gap after each event',(-.5,8.5),(-1.8,2));a.plot([0,8],[0,0],color=grey);sphere(a,1.5,0,'A');sphere(a,3.8,0,'B',orange);sphere(a,6.6,0,'C',green);vec(a,1.85,0,1.2,0,blue,'vA');vec(a,4.15,0,.8,0,orange,'vB');a.annotate('current gap',xy=(3.45,-.48),xytext=(1.85,-.48),arrowprops=dict(arrowstyle='<->',color=grey),ha='left',va='center');save(f,root,6)
        f,a=diag('At the second wall, construct a new normal and tangent',(-.5,8.5),(-.7,4.3));a.plot([0,8],[0,0],color=grey,lw=3);a.plot([5,8],[0,4],color=grey,lw=3);vec(a,1.1,2.1,1.9,-2.1,grey,'u');vec(a,3,0,2.8,1.68,blue,'after 1');# actually wall y=4/3*(x-5), at x? solve .6(x-3)=1.333(x-5) x=6.636; y=2.182. use exact geometry
        a.cla();a.set_xlim(-.5,8.5);a.set_ylim(-.7,4.3);a.set_aspect('equal');a.axis('off');a.set_title('At the second wall, construct a new normal and tangent',loc='left',fontsize=12,fontweight='bold');a.plot([0,8],[0,0],color=grey,lw=3);a.plot([5,8],[0,4],color=grey,lw=3);vec(a,1.1,2.1,1.9,-2.1,grey,'u');xx=73/11;yy=.6*(xx-3);vec(a,3,0,xx-3,yy,blue,'after 1');# approach to wall n=(.8,-.6) from left side. reflect e=.5
        ux,uy=1,.6;dot=.8*ux-.6*uy;vx=ux-1.5*dot*.8;vy=uy+1.5*dot*.6;vec(a,xx,yy,vx*1.25,vy*1.25,orange,'after 2');save(f,root,7)
        f,a=diag('Impact sets new initial conditions for projectile motion',(-.5,8.5),(-.4,3.2));a.plot([0,8],[0,0],color=grey,lw=2);vec(a,.7,1.9,2.3,-1.9,grey,'before');tt=np.linspace(0,1,100);a.plot(3+4*tt,4*tt*(1-tt),color=blue,lw=2);vec(a,3,0,1,1,orange,'after');a.scatter([3,7],[0,0],color=blue);a.text(5,1.23,'Free flight',ha='center');save(f,root,8)
    print(info['key'],'8 lesson diagrams')
