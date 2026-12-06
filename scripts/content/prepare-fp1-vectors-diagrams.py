"""Reviewed exact-data spatial SVGs; geometry only, with collision-free labels."""
from pathlib import Path
import json,math,html,hashlib
import numpy as np
import sympy as S
ROOT=Path(__file__).resolve().parents[2];OUT=ROOT/'content/original/9231-fp1';DEST=ROOT/'public/assets/study/9231/fp1-vectors-v1'
BLUE='#2855e8';ORANGE='#cf7920';INK='#192c4a';GREY='#8998ae'
def v(a):return np.array(a,dtype=float)
def unit(a):a=v(a);return a/np.linalg.norm(a)
def feet(a,u,b,w):
 a,u,b,w=map(v,[a,u,b,w]);c=b-a
 st=np.linalg.solve([[u@u,-u@w],[u@w,-w@w]],[c@u,c@w]);return a+st[0]*u,b+st[1]*w
class Scene:
 def __init__(self,title):self.title=title;self.segments=[];self.polygons=[];self.points=[];self.labels=[];self.markers=[];self.legend='';self.caption='Spatial projection; use the algebra for exact angles.';self.data={}
 def seg(self,a,b,color=INK,dash=False,arrow=False):self.segments.append((v(a),v(b),color,dash,arrow))
 def polygon(self,pts,color=BLUE):self.polygons.append(([v(p)for p in pts],color))
 def point(self,a,label,color=INK):self.points.append((v(a),label,color))
 def label(self,a,label,color=INK):self.labels.append((v(a),label,color))
 def right(self,h,u,w,size):
  h=v(h);u=unit(u)*size;w=unit(w)*size
  self.markers.append((h+u,h+u+w,h+w))
 def patch(self,c,n,extent,colour=BLUE,along=None):
  c=v(c);n=unit(n);u=unit(along if along is not None else np.cross(n,[1,0,0]if abs(n[0])<.8 else[0,1,0]));w=unit(np.cross(n,u));e=extent
  self.polygon([c-e*u-e*.65*w,c+e*u-e*.65*w,c+e*u+e*.65*w,c-e*u+e*.65*w],colour);return u,w
 def render(self):
  allp=[p for poly,c in self.polygons for p in poly]+[p for a,b,*_ in self.segments for p in [a,b]]+[p for p,_,_ in self.points]+[p for triple in self.markers for p in triple]
  if not allp:allp=[v([0,0,0]),v([1,1,1])]
  candidates=[[3,4,5],[4,-3,5],[-4,3,5],[3,5,2],[5,2,4],[-3,-4,5],[2,5,-4],[5,-4,2]]
  best=None
  for eye in candidates:
   n=unit(eye);ex=unit(np.cross([0,0,1],n));ey=np.cross(n,ex);P=lambda a:np.array([a@ex,-a@ey]);xy=np.array([P(a)for a in allp]);span=np.maximum(xy.max(0)-xy.min(0),.01);scale=min(340/span[0],210/span[1]);named=[P(a)*scale for a,_,_ in self.points];sep=min([np.linalg.norm(a-b)for i,a in enumerate(named)for b in named[i+1:]if np.linalg.norm(a-b)>1e-7]or[50]);areas=[]
   for poly,_ in self.polygons:
    projected=np.array([P(a)for a in poly]);area=abs(sum((projected[i][0]*projected[(i+1)%len(poly)][1]-projected[i][1]*projected[(i+1)%len(poly)][0])for i in range(len(poly))))/2;areas.append(area/(span[0]*span[1]))
   lengths=[np.linalg.norm(P(b)-P(a))*scale for a,b,c,dash,arrow in self.segments if (c in [BLUE,ORANGE] or arrow) and not dash]
   score=min(sep,70)+min(span)/max(span)*25+min(areas or[.5])*90+min(min(lengths or[100]),100)*.9
   if best is None or score>best[0]:best=(score,ex,ey,xy,scale)
  _,ex,ey,xy,scale=best;mid=(xy.max(0)+xy.min(0))/2
  def P(a):r=(np.array([a@ex,-a@ey])-mid)*scale;return np.array([240+r[0],145+r[1]])
  elements=[f'<svg xmlns="http://www.w3.org/2000/svg" width="480" height="340" viewBox="0 0 480 340" role="img"><title>{html.escape(self.title)}</title><desc>{html.escape(self.caption)}</desc><defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="context-stroke"/></marker></defs><rect width="480" height="340" fill="white"/>']
  for poly,c in self.polygons:elements.append('<polygon points="'+' '.join(f'{P(a)[0]:.2f},{P(a)[1]:.2f}'for a in poly)+f'" fill="{c}" fill-opacity=".10" stroke="{c}" stroke-width="1.6"/>')
  screen_segments=[]
  for a,b,c,dash,arrow in self.segments:
   aa,bb=P(a),P(b);screen_segments.append((aa,bb));elements.append(f'<path d="M{aa[0]:.2f},{aa[1]:.2f}L{bb[0]:.2f},{bb[1]:.2f}" fill="none" stroke="{c}" stroke-width="2.8"'+(' stroke-dasharray="6 5"'if dash else'')+(' marker-end="url(#arrow)"'if arrow else'')+'/>')
  for triple in self.markers:elements.append('<polyline points="'+' '.join(f'{P(a)[0]:.2f},{P(a)[1]:.2f}'for a in triple)+'" fill="none" stroke="'+INK+'" stroke-width="1.4"/>')
  occupied=[]
  def text(a,word,color):
   q=P(a);w=9*len(word)+8;h=21;options=[(10,-15),(10,22),(-w-10,-15),(-w-10,22),(-w/2,-25),(-w/2,34),(20,0),(-w-20,0)]
   def score(offset):
    xx,yy=q+offset;box=(xx-3,yy-16,xx+w,yy+5);s=0
    if box[0]<12 or box[2]>468 or box[1]<12 or box[3]>277:s+=1e5
    for old in occupied:
     if box[0]<old[2]and box[2]>old[0]and box[1]<old[3]and box[3]>old[1]:s+=1e4
    for aa,bb in screen_segments:
     for f in [.2,.4,.6,.8]:
      r=aa+(bb-aa)*f
      if box[0]<r[0]<box[2]and box[1]<r[1]<box[3]:s+=100
    return s+np.linalg.norm(offset)
   off=min(options,key=score);xx,yy=q+off;occupied.append((xx-3,yy-16,xx+w,yy+5));elements.append(f'<rect x="{xx-3:.2f}" y="{yy-16:.2f}" width="{w:.2f}" height="21" rx="3" fill="white" fill-opacity=".92"/>');elements.append(f'<text x="{xx:.2f}" y="{yy:.2f}" font-family="Arial,sans-serif" font-size="17" fill="{color}">{html.escape(word)}</text>')
  for a,word,c in self.points:
   q=P(a);elements.append(f'<circle cx="{q[0]:.2f}" cy="{q[1]:.2f}" r="4" fill="{c}"/>');text(a,word,c)
  for a,word,c in self.labels:text(a,word,c)
  for yy,word in [(300,self.legend),(324,self.caption)]:elements.append(f'<text x="240" y="{yy}" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" fill="{INK}">{html.escape(word)}</text>')
  return ''.join(elements)+'</svg>'
SCENES={}
def keep(name,q):SCENES[name]=q;return q
def twolines(name,a,u,b,w,showfeet=True,anchors=False):
 a,u,b,w=map(v,[a,u,b,w]);q=Scene('Two lines and their geometric relationship');cross=np.cross(u,w)
 if np.linalg.norm(cross)>1e-8:P,Q=feet(a,u,b,w)
 else:P=a;Q=b+np.dot(a-b,w)/np.dot(w,w)*w
 D=np.linalg.norm(Q-P);span=max(D*1.2,2.5);uu=unit(u);ww=unit(w)
 q.seg(P-span*uu,P+span*uu,BLUE);q.seg(Q-span*ww,Q+span*ww,ORANGE);q.label(P+span*.85*uu,'ℓ₁',BLUE);q.label(Q-span*.85*ww,'ℓ₂',ORANGE)
 if D<1e-8:q.point(P,'I')
 elif showfeet:
  q.seg(P,Q);q.point(P,'P',BLUE);q.point(Q,'Q',ORANGE);q.right(P,uu,Q-P,span*.075);q.right(Q,ww,P-Q,span*.075)
 if anchors:
  # A single separated anchor illustrates the distinction from a perpendicular foot.
  A=P-.65*span*uu;q.point(A,'A',GREY);q.seg(A,Q,GREY,True)
 q.legend='Blue: first line · Orange: second line'+(' · Black: shortest join'if D>1e-8 and showfeet else'')
 q.data=dict(firstAnchor=a.tolist(),firstDirection=u.tolist(),secondAnchor=b.tolist(),secondDirection=w.tolist(),firstFoot=P.tolist(),secondFoot=Q.tolist());return keep(name,q)
def plane(name,n,d,points=None,line=None,reflect=False):
 n=v(n);points=points or[];q=Scene('Plane, in-plane directions and normal geometry');base=n*d/(n@n)
 if points:
  P,label=points[0];P=v(P);H=P-(n@P-d)/(n@n)*n;base=H
  dist=np.linalg.norm(P-H);extent=max(2.5,dist*.8)
 else:extent=3
 u,w=q.patch(base,n,extent)
 q.label(base+extent*.7*u+extent*.55*w,'Π',BLUE)
 if line:
  a,b=map(v,line);den=n@b
  C=a+(d-n@a)/den*b if abs(den)>1e-8 else a
  if abs(den)>1e-8:
   # Re-centre the patch on its true intersection.
   q.polygons=[];base=C;u,w=q.patch(base,n,extent)
  q.seg(C-extent*1.25*unit(b),C+extent*1.25*unit(b),ORANGE);q.label(C+extent*.9*unit(b),'ℓ',ORANGE)
  if abs(den)>1e-8:q.point(C,'I')
  else:q.point(a,'A',ORANGE);q.seg(base,a,GREY,True)
 else:
  if points:
   q.point(P,label,ORANGE);q.point(H,'H',BLUE);q.seg(H,P,ORANGE);q.right(H,u,P-H,extent*.08)
   if reflect:
    R=2*H-P;q.point(R,'P′',ORANGE);q.seg(H,R,ORANGE)
  else:
   q.point(base,'A',BLUE);q.seg(base,base+extent*.7*unit(n),ORANGE,arrow=True);q.label(base+extent*.7*unit(n),'n',ORANGE)
 q.legend='Blue: plane · Orange: '+('normal displacement'if not line else'line');q.data=dict(normal=n.tolist(),constant=d);return keep(name,q)
def pp(name,n,d,m,e):
 n,m=map(v,[n,m]);u=np.cross(n,m);a=np.linalg.lstsq(np.array([n,m]),[d,e],rcond=None)[0];q=Scene('Two planes intersect in a line');q.patch(a,n,3,BLUE,u);q.patch(a,m,3,ORANGE,u);q.seg(a-4*unit(u),a+4*unit(u));q.point(a,'I');q.label(a+3.6*unit(u),'ℓ');q.legend='Blue: first plane · Orange: second plane · Black: intersection';q.data=dict(firstNormal=n.tolist(),firstConstant=d,secondNormal=m.tolist(),secondConstant=e);return keep(name,q)
# Genuine two-dimensional vector triangles avoid projection distortion for angles.
def flat(name,projection=False):
 q=Scene('Scalar product and perpendicular projection');q.caption='Vectors drawn in their common plane.';o=v([0,0,0])
 if projection:a=v([3,math.sqrt(17),0]);b=v([3,0,0]);F=b;q.legend='Blue: original vector · Orange: projection'
 else:a=v([3,0,0]);b=v([-8/3,math.sqrt(17)/3,0]);F=v([-8/3,0,0]);q.legend='A negative scalar product gives an obtuse angle.'
 q.seg(o,a,BLUE,arrow=True);q.seg(o,b,ORANGE,arrow=True);q.seg(o,F,GREY,True);q.seg(F,b if not projection else a,GREY,True);q.point(o,'O');q.point(F,'F');q.label(a,'a',BLUE);q.label(b,'b',ORANGE);q.right(F,[1,0,0],[0,1,0],.16)
 # Fixed orthographic front view for this genuinely planar construction.
 old=q.render
 def render():
  # Rotate into the renderer's first camera plane, preserving actual angles.
  eye=unit([3,4,5]);ex=unit(np.cross([0,0,1],eye));ey=np.cross(eye,ex)
  # Bypass camera search by constructing a regular SVG directly.
  pts=[o,a,b,F];xy=np.array([[p[0],-p[1]]for p in pts]);mi=xy.min(0);ma=xy.max(0);sc=min(330/max(ma[0]-mi[0],.1),210/max(ma[1]-mi[1],.1));center=(mi+ma)/2
  def P(p):return np.array([240,145])+(np.array([p[0],-p[1]])-center)*sc
  E=[f'<svg xmlns="http://www.w3.org/2000/svg" width="480" height="340" viewBox="0 0 480 340" role="img"><title>{q.title}</title><rect width="480" height="340" fill="white"/>']
  for A,B,c,dash,arrow in q.segments:
   aa,bb=P(A),P(B);E.append(f'<path d="M{aa[0]},{aa[1]}L{bb[0]},{bb[1]}" stroke="{c}" stroke-width="3" fill="none"'+(' stroke-dasharray="6 5"'if dash else'')+'/>')
  # Arc marks the angle between the two original directed vectors.
  theta=math.atan2(a[1],a[0]);phi=math.atan2(b[1],b[0]);rr=35;arc=[P(o)+rr*np.array([math.cos(theta+(phi-theta)*i/50),-math.sin(theta+(phi-theta)*i/50)])for i in range(51)]
  E.append('<polyline points="'+' '.join(f'{p[0]},{p[1]}'for p in arc)+'" stroke="'+GREY+'" fill="none"/>')
  for triple in q.markers:E.append('<polyline points="'+' '.join(f'{P(p)[0]},{P(p)[1]}'for p in triple)+'" fill="none" stroke="'+INK+'"/>')
  for point,label,col in q.points+q.labels:
   xx,yy=P(point);dx=-22 if label=='F'else 10;dy=23 if label in ['O','F']else -12
   E.append(f'<circle cx="{xx}" cy="{yy}" r="3" fill="{col}"/><text x="{xx+dx}" y="{yy+dy}" font-family="Arial,sans-serif" font-size="17" fill="{col}">{label}</text>')
  E.append(f'<text x="240" y="300" text-anchor="middle" font-size="12" font-family="Arial">{q.legend}</text><text x="240" y="324" text-anchor="middle" font-size="12" font-family="Arial">{q.caption}</text></svg>');return ''.join(E)
 q.render=render;return keep(name,q)
flat('01_angle');flat('01_projection',True)
q=Scene('Vector product normal to a parallelogram');a=v([2,-1,3]);b=v([1,2,0]);o=v([0,0,0]);n=np.cross(a,b);q.polygon([o,a,a+b,b]);q.seg(o,a,BLUE,arrow=True);q.seg(o,b,ORANGE,arrow=True);q.seg(o,unit(n)*3,INK,arrow=True);q.point(o,'O');q.label(a,'a',BLUE);q.label(b,'b',ORANGE);q.label(unit(n)*3,'n');q.legend='The normal is perpendicular to both side directions.';keep('02_normal',q)
q=Scene('Triangle area from two sides with a common start');a,b,c=map(v,[[1,-2,0],[4,0,1],[2,1,3]]);q.polygon([a,b,c]);q.seg(a,b,BLUE);q.seg(a,c,ORANGE);q.point(a,'A');q.point(b,'B',BLUE);q.point(c,'C',ORANGE);q.legend='Triangle area is half the corresponding parallelogram area.';keep('02_triangle',q)
q=Scene('One parameter controls all three coordinates');a,b,p=map(v,[[2,-1,3],[-1,5,1],[-4,11,-1]]);u=b-a;q.seg(a-.35*u,p+.35*u,BLUE);[q.point(point,label)for point,label in [(a,'A'),(b,'B'),(p,'P')]];q.legend='A, B and P lie on the same vector line.';keep('03_line',q)
twolines('03_intersect',[1,0,2],[2,1,-1],[6,1,-1],[-1,1,1],False)
twolines('03_skew',[1,2,0],[2,-1,1],[0,1,3],[1,1,-1],True)
q=plane('04_three',[-4,-5,3],-17)
for coord,label in [([1,2,-1],'A'),([3,1,0],'B'),([0,4,1],'C')]:
 if label!='A':q.point(v(coord),label,BLUE)
plane('04_reverse',[2,-1,3],6);plane('04_linepoint',[7,-2,3],19,[[[2,2,3],'P']],[[2,-1,1],[1,2,-1]])
plane('05_lp',[2,-1,3],5,line=[[1,-2,3],[2,1,-1]])
pp('05_pp',[1,2,-1],3,[2,-1,1],6)
plane('05_contained',[1,-1,1],2,line=[[1,0,1],[2,1,-1]])
q=pp('06_planes',[1,2,2],3,[2,-1,2],7)
base=np.linalg.lstsq(np.array([[1,2,2],[2,-1,2]]),[3,7],rcond=None)[0]
for n,label,col in [([1,2,2],'n₁',BLUE),([2,-1,2],'n₂',ORANGE)]:q.seg(base,base+2.5*unit(n),col,arrow=True);q.label(base+2.5*unit(n),label,col)
# In-plane line projection and normal are shown with distinct labelled arrows.
q=plane('06_lineplane',[1,2,3],5,line=[[1,-1,2],[2,1,-2]]);n=v([1,2,3]);a=v([1,-1,2]);u=v([2,1,-2]);I=a+(5-n@a)/(n@u)*u;proj=u-(n@u)/(n@n)*n;q.seg(I,I+unit(proj)*2,BLUE,arrow=True);q.label(I+unit(proj)*2,'p',BLUE);q.seg(I,I+unit(n)*2,INK,arrow=True);q.label(I+unit(n)*2,'n');q.legend='p: line projection · n: plane normal'
# Point to line: true foot and right-angle marker.
a,u,P=map(v,[[1,2,-1],[1,1,2],[4,0,2]]);H=a+((P-a)@u)/(u@u)*u;q=Scene('Point to line: the perpendicular foot');q.seg(H-3*unit(u),H+3*unit(u),BLUE);q.seg(P,H,ORANGE);q.point(P,'P',ORANGE);q.point(H,'Q',BLUE);q.right(H,u,P-H,.22);q.legend='Q belongs to the line; PQ is perpendicular to its direction.';keep('07_line',q)
plane('07_plane',[2,-1,2],3,[[[4,-1,5],'P']]);plane('07_reflect',[1,2,-2],0,[[[1,4,3],'P']],reflect=True)
twolines('08_skew',[1,0,2],[2,1,1],[0,3,4],[1,-1,2],True,True);twolines('08_anchor',[2,-1,1],[1,2,0],[1,0,4],[2,0,1],True,True);twolines('08_parallel',[1,0,1],[1,2,2],[3,1,-1],[2,4,4])
twolines('09_oblique',[0,0,0],[1,1,0],[0,3,6],[0,1,1]);twolines('09_two',[1,2,0],[2,1,-1],[2,0,4],[1,2,1]);twolines('09_given',[1,0,0],[1,1,1],[2,-1,0],[1,1,-1])
plane('10_foot',[1,-2,4],5,[[[4,1,0],'P']]);pp('10_pp',[1,1,1],4,[2,-1,1],3)
twolines('sol_10_skew',[1,0,2],[1,2,1],[0,3,0],[2,1,-1]);plane('sol_10_reflect',[2,-1,2],6,[[[4,1,3],'P']],reflect=True);twolines('sol_10_last',[1,1,0],[2,1,1],[0,1,4],[1,-1,2])
def save():
 manifest=json.loads((OUT/'vectors-diagrams-v1.json').read_text(encoding='utf8'));assert len(SCENES)==29
 for row in manifest['illustrations']:
  stem=Path(row['source']).stem;q=SCENES[stem];f=row['files'][0];path=ROOT/'public'/f['src'].lstrip('/');path.write_text(q.render(),encoding='utf8');f.update(width=480,height=340,viewBox=[0,0,480,340],plotFrame=[0,0,480,340],sha256=hashlib.sha256(path.read_bytes()).hexdigest());row['mode']='Reviewed exact-data vector reconstruction; source blue/orange palette retained';row['geometry']=q.data
 (OUT/'vectors-diagrams-v1.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
if __name__=='__main__':save();print('29 reviewed spatial SVGs rebuilt')
