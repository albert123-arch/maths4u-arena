"""Owner FP1 Vectors: complete manuscript, exact spatial checks and fresh practice."""
from fp1_owner_learning import *
import math as py_math
x,y,z,t,s,k,p=S.symbols('x y z t s k p',real=True)
SOURCE=OUT/'vectors-source-v1.md';BASE=json.loads((OUT/'vectors-v1.json').read_text(encoding='utf8'));PARSED=parse_review_source(SOURCE.read_text(encoding='utf-8-sig'),6)
CELLS={};CHECKS=[];VARIANTS={};ERRATA=[]
V=lambda a:S.Matrix(a)

def verify(tag,a,b):
 delta=a-b
 assert all(S.simplify(v)==0 for v in delta)if isinstance(delta,S.MatrixBase)else S.simplify(delta)==0,(tag,a,b)
 CHECKS.append(tag)

def matstr(M):return ';'.join(','.join(val(v)for v in M.row(i))for i in range(M.rows))
def matfield(key,label,M,**kw):
 M=V(M);return field(key,label,matstr(M),'matrix',rows=M.rows,columns=M.cols,**kw)
def vector(key,label,a,mode=None):return matfield(key,label,V(a),**({'vectorMode':mode}if mode else{}))
def point(key,label,a):return field(key,label+' (x, y, z)','('+','.join(val(c)for c in V(a))+')','pairs',dimension=3)
def plane(key,label,n,d):return field(key,label,S.expand(V(n).dot(V([x,y,z]))-d),'equation',variables=['x','y','z'])
def line(key,label,a,u):return matfield(key,label,V(a).row_join(V(u)),geometry='line')
def affineplane(key,label,a,u,v):return matfield(key,label,V(a).row_join(V(u)).row_join(V(v)),geometry='plane')
def roots(key,label,values,var='k'):return field(key,label,','.join(val(v)for v in values),'set',variables=[var])
def interval(key,label,lo,hi,var='t'):return field(key,label,'['+val(lo)+','+val(hi)+']','set',variables=[var])
def angle(key,label,ratio,sine=False):
 value=S.asin(ratio)if sine else S.acos(ratio)
 return field(key,label+' (degrees, 1 d.p. or more accurately)',str(S.N(180*value/S.pi,17)),'approximate',absolute_tolerance=0.05000000001,minimum=0,maximum=180)
def pick(key,label,right,wrong,seed=0):
 options=[right]+list(wrong);shift=seed%len(options);options=options[shift:]+options[:shift]
 letters='ABCD'[:len(options)];return choice(key,label,letters[options.index(right)],dict(zip(letters,options)))
def reason(key,right,wrong,seed=0):return pick(key,'Choose the complete reason',right,wrong,seed)
def put(l,key,fs):assert(l,key)not in CELLS;CELLS[l,key]=fs

def cross(a,b,tag):
 a,b=V(a),V(b);n=a.cross(b)
 independent=V([S.det(S.Matrix([[a[1],a[2]],[b[1],b[2]]])),-S.det(S.Matrix([[a[0],a[2]],[b[0],b[2]]])),S.det(S.Matrix([[a[0],a[1]],[b[0],b[1]]]))])
 verify(tag+' determinant',n,independent);verify(tag+' perpendicular-a',n.dot(a),0);verify(tag+' perpendicular-b',n.dot(b),0);return n

def triangle(a,b,c,tag):
 a,b,c=V(a),V(b),V(c);n=cross(b-a,c-a,tag);area=S.sqrt(n.dot(n))/2
 verify(tag+' Gram area',4*area**2,(b-a).dot(b-a)*(c-a).dot(c-a)-(b-a).dot(c-a)**2);return n,area

def plane3(a,b,c,tag):
 a,b,c=V(a),V(b),V(c);n=cross(b-a,c-a,tag);assert n!=S.zeros(3,1);d=n.dot(a)
 for q in [a,b,c]:verify(tag+' incidence',n.dot(q),d)
 return n,d

def classify(a,u,b,v,tag):
 a,u,b,v=map(V,[a,u,b,v]);n=cross(u,v,tag);M=u.row_join(-v);delta=b-a
 if n==S.zeros(3,1):return ('coincident'if u.cross(delta)==S.zeros(3,1)else'parallel'),None
 if S.simplify(delta.dot(n))!=0:
  assert M.rank()<M.row_join(delta).rank();return 'skew',None
 solution=list(S.linsolve((M,delta),(s,t)))[0];P=a+solution[0]*u;verify(tag+' intersection',P,b+solution[1]*v);return 'intersecting',P

def classfield(state,seed=0):return pick('relationship','Relationship between the lines',state.title(),[v.title()for v in ['coincident','parallel','skew','intersecting']if v!=state],seed)
def classfields(a,u,b,v,tag,seed=0):
 state,P=classify(a,u,b,v,tag);return [classfield(state,seed)]+([point('intersection','Unique intersection',P)]if P is not None else[])
def planeparam(n,d,tag):
 n=V(n);j=next(i for i,v in enumerate(n)if v!=0);free=[i for i in range(3)if i!=j];a=S.zeros(3,1);a[j]=d/n[j];directions=[]
 for i in free:
  u=S.zeros(3,1);u[i]=1;u[j]=-n[i]/n[j];directions.append(u);verify(tag+' in-plane',n.dot(u),0)
 verify(tag+' anchor',n.dot(a),d);return a,*directions

def planeintersection(n,d,m,e,tag):
 n,m=V(n),V(m);u=cross(n,m,tag)
 if u==S.zeros(3,1):
  ratio=next(m[i]/n[i]for i in range(3)if n[i]!=0);return ('coincident'if S.simplify(e-ratio*d)==0 else'parallel'),None,None
 j=next(i for i in range(3)if u[i]!=0);unknown=V([x,y,z]);sol=S.solve([n.dot(unknown)-d,m.dot(unknown)-e,unknown[j]],[x,y,z],dict=True)[0];a=unknown.subs(sol)
 verify(tag+' first plane',n.dot(a),d);verify(tag+' second plane',m.dot(a),e);return 'intersecting',a,u

def lineplane(a,u,n,d,tag):
 a,u,n=map(V,[a,u,n]);den=n.dot(u);offset=d-n.dot(a)
 if den==0:return ('contained'if offset==0 else'parallel'),None,None
 parameter=S.simplify(offset/den);H=a+parameter*u;verify(tag+' incidence',n.dot(H),d);return 'intersecting',H,parameter

def lineplanefields(a,u,n,d,tag,seed=0):
 state,H,parameter=lineplane(a,u,n,d,tag);fs=[pick('relationship','Line and plane',{'contained':'Line contained in the plane','parallel':'Parallel and separate','intersecting':'Unique intersection'}[state],[v for k,v in {'contained':'Line contained in the plane','parallel':'Parallel and separate','intersecting':'Unique intersection'}.items()if k!=state],seed)]
 if H is not None:fs += [number('t','Intersection parameter t',parameter),point('intersection','Intersection',H)]
 return fs

def footline(P,a,u,tag):
 P,a,u=map(V,[P,a,u]);parameter=S.simplify((P-a).dot(u)/u.dot(u));H=a+parameter*u;distance=S.sqrt((P-H).dot(P-H))
 verify(tag+' perpendicular',u.dot(P-H),0);verify(tag+' cross distance',distance**2,(P-a).cross(u).dot((P-a).cross(u))/u.dot(u));return H,distance,parameter

def footplane(P,n,d,tag):
 P,n=V(P),V(n);mu=S.simplify((n.dot(P)-d)/n.dot(n));H=P-mu*n;R=2*H-P;distance=S.sqrt((P-H).dot(P-H))
 verify(tag+' foot incidence',n.dot(H),d);verify(tag+' reflected side',n.dot(R)-d,-(n.dot(P)-d));return H,distance,R

def perpendicular(a,u,b,v,tag):
 a,u,b,v=map(V,[a,u,b,v]);delta=b+t*v-a-s*u;sol=S.solve([delta.dot(u),delta.dot(v)],[s,t]);assert s in sol and t in sol
 P=a+sol[s]*u;Q=b+sol[t]*v;w=Q-P;n=cross(u,v,tag);assert n!=S.zeros(3,1)
 verify(tag+' first orthogonality',w.dot(u),0);verify(tag+' second orthogonality',w.dot(v),0)
 distance=S.sqrt(w.dot(w));verify(tag+' independent distance',distance**2,((b-a).dot(n))**2/n.dot(n));return P,Q,distance,sol[s],sol[t]

def perpfields(a,u,b,v,tag):
 P,Q,distance,sv,tv=perpendicular(a,u,b,v,tag);return [number('s','Parameter s at P',sv),number('t','Parameter t at Q',tv),point('p','Foot P',P),point('q','Foot Q',Q),line('common','Common perpendicular: position / direction columns',P,Q-P),number('distance','Exact shortest distance',distance)]
def skewdistance(a,u,b,v,tag):
 n=cross(u,v,tag);assert n!=S.zeros(3,1);return S.simplify(abs((V(b)-V(a)).dot(n))/S.sqrt(n.dot(n)))
def distanceinterval(a,u,n,d,D,tag):
 a,u,n=map(V,[a,u,n]);A=n.dot(u);B=n.dot(a)-d;assert A!=0
 ends=sorted([S.simplify((-D*S.sqrt(n.dot(n))-B)/A),S.simplify((D*S.sqrt(n.dot(n))-B)/A)],key=lambda v:float(v))
 for end in ends:verify(tag+' boundary',(A*end+B)**2,D**2*n.dot(n))
 verify(tag+' middle',A*(ends[0]+ends[1])/2+B,0);return ends

# All 84 owner exercise prompts retain their full source solution; checkpoints assess their actual results.
put(1,'yt1',[number('dot','Scalar product',3),angle('angle','Angle between the directed vectors',S.Rational(3)/S.sqrt(84))]);put(1,'yt2',[vector('unit','Unit vector from A to B',V([2,-3,6])/7)])
put(1,1,[number('k','Value of k',1)]);put(1,2,[number('dot','Scalar product',-7),angle('angle','Angle between the directed vectors',-S.Rational(7)/S.sqrt(294))])
a,b=V([5,-1,2]),V([2,1,-2]);put(1,3,[number('scalar','Signed scalar projection',a.dot(b)/b.norm()),vector('projection','Vector projection',a.dot(b)/b.dot(b)*b)])
put(1,4,[point('q','Point Q',[9,0,12])]);put(1,5,[number('multiple','Multiplier taking AB to BC',2),pick('ratio','Ratio AB : BC','1 : 2',['2 : 1','1 : 3'],1)]);put(1,6,[roots('p','All values of p',[-2,2],'p')])
a,b=V([3,1,-2]),V([2,-1,4]);n=cross(a,b,'6.2-Y1');put(2,'yt1',[vector('unit','A unit normal',n/n.norm(),'unit')])
n,A=triangle([2,0,1],[3,2,4],[-1,2,0],'6.2-Y2');put(2,'yt2',[number('area','Exact triangle area',A)])
put(2,1,[vector('cross','First vector crossed with the second',cross([1,-2,3],[2,0,1],'6.2-P1'))]);put(2,2,[number('p','Value of p',3),vector('cross','Vector product at this p',[0,0,0])]);n,A=triangle([-1,2,3],[1,0,4],[4,1,2],'6.2-P3');put(2,3,[number('area','Exact triangle area',A)])
put(2,4,[roots('k','All values of k',[-3,3])]);put(2,5,[number('a','Value of a',3)]);put(2,6,[number('area','Exact parallelogram area',cross([1,2,2],[2,4,1],'6.2-P6').norm())])
for key,data in [('yt1',([0,1,2],[1,2,1],[2,5,4],[-2,-4,-2])),('yt2',([2,0,1],[1,-1,2],[1,2,3],[2,0,1])),(1,([1,0,0],[2,1,1],[5,2,3],[-1,0,1])),(2,([2,0,0],[1,1,0],[0,1,1],[2,2,0])),(6,([1,1,1],[1,2,3],[3,5,7],[-1,-2,-3]))]:put(3,key,classfields(*data,'6.3-'+str(key),(key if isinstance(key,int)else int(key[-1])+1)))
put(3,3,[line('line','Line: position / direction columns',[1,3,4],[2,-1,2])]);put(3,4,[number('k','Value of k',0),point('intersection','Intersection',[5,2,1])]);put(3,5,[number('t','Parameter t',3),point('p','Point P',[5,7,5]),number('distance','Exact distance from the anchor',9)])
n,d=plane3([1,0,2],[3,1,1],[2,-2,5],'6.4-Y1');put(4,'yt1',[plane('cartesian','Cartesian plane equation',n,d),affineplane('vector','Plane: position / two direction columns',[1,0,2],[2,1,-1],[1,-2,3])])
a,u,v=planeparam([1,0,-2],4,'6.4-Y2');put(4,'yt2',[affineplane('plane','Plane: position / two direction columns',a,u,v)])
a,u,v=V([0,1,-2]),V([1,1,2]),V([2,-1,0]);n=cross(u,v,'6.4-P1');put(4,1,[vector('normal','Any non-zero normal',n,'direction'),plane('plane','Cartesian plane equation',n,n.dot(a))])
a,u,Q=V([3,1,0]),V([0,1,2]),V([4,0,1]);n=cross(u,Q-a,'6.4-P2');put(4,2,[plane('plane','Cartesian plane equation',n,n.dot(a))])
n=cross([1,2,-1],[2,-1,1],'6.4-P3');put(4,3,[plane('plane','Required plane equation',n,n.dot(V([1,-2,3])))])
put(4,4,[vector('cross','AB crossed with AC',[0,0,0]),reason('reason','The three points are collinear, so more than one plane contains them.',['The zero vector is a valid unique normal.','Three different points always determine a unique plane.'],2)])
a,u,v=planeparam([0,3,-2],9,'6.4-P5');put(4,5,[affineplane('plane','Plane: position / two direction columns',a,u,v)]);put(4,6,[number('k','Value of k',2),vector('normal','Any non-zero normal',[3,-2,1],'direction')])
put(5,'yt1',lineplanefields([2,1,0],[1,2,-1],[1,1,2],7,'6.5-Y1',1));state,a,u=planeintersection([1,-2,1],4,[2,1,-1],3,'6.5-Y2');put(5,'yt2',[line('line','Intersection: position / direction columns',a,u)])
put(5,1,lineplanefields([1,2,0],[1,-1,1],[2,1,-1],9,'6.5-P1',2));put(5,2,lineplanefields([1,2,0],[1,-1,1],[2,1,-1],4,'6.5-P2',1))
put(5,3,[reason('relationship','The planes are parallel and distinct.',['The planes coincide.','The planes meet in a line.'],1)])
state,a,u=planeintersection([2,1,0],4,[0,1,0],2,'6.5-P4');put(5,4,[line('line','Intersection: position / direction columns',a,u)])
put(5,5,[number('k','Value of k',0),number('anchor','Normal dotted with the anchor',8)]);put(5,6,[plane('plane','Required plane equation',[-4,5,-1],-2)])
put(6,'yt1',[angle('angle','Line-plane angle',S.Rational(5)/(3*S.sqrt(14)),True)]);put(6,'yt2',[angle('angle','Angle between planes',S.Rational(3)/S.sqrt(84))])
put(6,1,[angle('angle','Smaller angle between lines',S.Rational(2)/(3*S.sqrt(14)))]);put(6,2,[angle('angle','Line-plane angle',1/(3*S.sqrt(2)),True)]);put(6,3,[angle('angle','Angle between planes',1/S.sqrt(3))]);put(6,4,[number('p','Value of p',S.Rational(1,2))])
put(6,5,[reason('relationship','The line is parallel to the plane.',['The line is perpendicular to the plane.','The line is at an oblique angle.'],2)])
n=cross([1,0,0],[0,1,1],'6.6-P6 first normal');m=cross([1,0,0],[0,1,-1],'6.6-P6 second normal');put(6,6,[vector('first','Any non-zero first normal',n,'direction'),vector('second','Any non-zero second normal',m,'direction'),number('dot','Scalar product of the displayed model normals',0)])
for key,P,a,u in [('yt1',[3,4,1],[0,1,1],[2,1,-1]),(2,[0,2,5],[1,-1,1],[2,2,1])]:
 H,D,parameter=footline(P,a,u,'6.7-'+str(key));put(7,key,[point('h','Perpendicular foot H',H),number('distance','Exact shortest distance',D)])
for key,P,n,d,reflect in [('yt2',[2,1,3],[1,2,2],7,False),(1,[2,3,1],[2,-1,1],4,True)]:
 H,D,R=footplane(P,n,d,'6.7-'+str(key));put(7,key,[point('h','Perpendicular foot H',H),number('distance','Exact distance',D)]+([point('reflection','Reflected point',R)]if reflect else[]))
put(7,3,[number('distance','Exact plane separation',4)]);put(7,4,[roots('k','All values of k',[-S.Rational(7,2),S.Rational(5,2)])]);lo,hi=distanceinterval([1,0,2],[1,2,-1],[1,1,1],0,S.sqrt(3),'6.7-P5');put(7,5,[interval('t','Allowed values of t',lo,hi)])
H,D,R=footplane([3,1,4],[0,0,1],2,'6.7-P6');put(7,6,[point('h','Projection H',H),point('reflection','Reflected point',R)])
for key,data in [('yt1',([0,1,2],[1,2,-1],[2,0,4],[1,0,2])),('yt2',([1,0,1],[1,-1,1],[3,2,0],[0,1,1])),(1,([1,-2,0],[2,1,1],[3,0,2],[0,1,2])),(2,([2,1,-1],[1,2,1],[0,2,3],[2,-1,0]))]:put(8,key,[number('distance','Exact shortest distance',skewdistance(*data,'6.8-'+str(key)))])
put(8,3,[roots('k','All values of k',[-4,4])]);put(8,4,[number('distance','Shortest distance',0),point('intersection','Intersection',[2,0,2])]);H,D,parameter=footline([4,0,0],[1,0,0],[0,2,1],'6.8-P5');put(8,5,[number('distance','Exact line separation',D)])
put(8,6,[number('coefficient','Coefficient of the anchor shift c in the scalar triple product',0),reason('reason','The added direction is perpendicular to the common normal, so its scalar product contributes zero.',['Moving the anchor changes the line direction.','The displacement vector itself remains unchanged.'],1)])
for key,data in [('yt1',([1,0,0],[1,2,1],[0,1,4],[2,-1,1])),('yt2',([2,-1,0],[1,1,2],[1,3,2],[2,1,0])),(1,([0,1,2],[1,-1,2],[3,0,1],[1,2,1])),(2,([1,2,3],[1,0,2],[0,3,1],[0,2,1])),(5,([1,0,2],[2,1,-1],[3,-2,1],[1,1,2]))]:put(9,key,perpfields(*data,'6.9-'+str(key)))
put(9,3,perpfields([0,0,1],[1,1,0],[2,0,4],[1,-1,0],'6.9-P3'));put(9,4,[number('dot1','Product with the first direction',0),number('dot2','Product with the second direction',0),reason('sufficient','No: the direction does not locate the line.',['Yes: direction alone determines a unique line.','No: the proposed direction fails a dot-product test.'],2)])
put(9,6,[reason('reason','The orthogonality equations no longer have a unique pair of feet; parallel lines have many shortest connecting segments.',['Parallel directions produce a non-zero vector product.','Dependent equations always mean the distance is zero.'],1)])
n,d=V([2,1,-2]),-1;state,H,parameter=lineplane([0,0,0],[1,2,1],n,d,'6.10-Y1');put(10,'yt1',[point('intersection','Intersection',H),angle('angle','Line-plane angle',S.Rational(2)/(3*S.sqrt(6)),True)])
put(10,'yt2',perpfields([0,1,0],[1,1,1],[3,1,2],[1,0,-1],'6.10-Y2'))
n,d=plane3([1,2,1],[3,1,1],[2,2,3],'6.10-P1');lo,hi=distanceinterval([2,0,1],[1,2,-1],n,d,2,'6.10-P1');put(10,1,[plane('plane','Plane equation',n,d),interval('t','Allowed values of t',lo,hi)])
n,A=triangle([1,0,0],[2,2,1],[3,-1,2],'6.10-P2');put(10,2,[vector('cross','AB crossed with AC',n),number('area','Exact triangle area',A),plane('plane','Plane equation',n,n.dot(V([1,0,0])))])
put(10,3,[classfield('skew',1)]+perpfields([1,0,2],[1,2,1],[0,3,0],[2,1,-1],'6.10-P3'))
a,u,A=V([2,1,0]),V([1,-1,2]),V([1,2,2]);n=cross(u,A-a,'6.10-P4');m=V([1,2,-1]);put(10,4,[plane('plane','Plane through the line and A',n,n.dot(a)),angle('angle','Angle between planes',abs(n.dot(m))/(n.norm()*m.norm()))])
a,u,n=V([1,2,3]),V([2,2,-1]),V([1,2,3]);state,H,parameter=lineplane(a,u,n,14,'6.10-P5');put(10,5,[number('k','Value of k for containment',S.Rational(1,2)),point('intersection','Intersection when k = 2',H),angle('angle','Line-plane angle when k = 2',abs(u.dot(n))/(u.norm()*n.norm()),True)])
P,n=V([4,1,3]),V([2,-1,2]);H,D,R=footplane(P,n,6,'6.10-P6');put(10,6,[line('perpendicular','Perpendicular: position / direction columns',P,n),point('h','Perpendicular foot H',H),point('reflection','Reflected point',R),number('length','Exact distance from P to its reflection',2*D)])
n,m=V([1,2,-1]),V([2,-1,1]);state,a,u=planeintersection(n,1,m,6,'6.10-P7');q=n*m.dot(m)-m*n.dot(m);e=1*m.dot(m)-6*n.dot(m);verify('6.10-P7 perpendicular plane',q.dot(m),0);put(10,7,[line('intersection','Intersection: position / direction columns',a,u),plane('plane','Required plane equation',q,e)])
P,Q,D,sv,tv=perpendicular([0,0,0],[1,2,0],[2,1,5],[2,-1,0],'6.10-P8');put(10,8,[roots('p','Both values of p',[-5,5],'p'),point('pfoot','First foot for positive p',P),point('qfoot','Second foot for positive p',Q),line('common','Common perpendicular: position / direction columns',P,Q-P)])
state,a,u=planeintersection([1,-2,2],3,[0,-4,4],12,'6.10-P9');put(10,9,[number('k','Value of k for parallel planes',2),number('distance','Exact plane separation at this k',1),line('intersection','Intersection when k = 0',a,u)])
a,u,b,v=map(V,[[1,1,0],[2,1,1],[0,1,4],[1,-1,2]]);P,Q,D,sv,tv=perpendicular(a,u,b,v,'6.10-P10');normal,A=triangle(P,Q,a,'6.10-P10 area');put(10,10,[point('p','Foot P',P),point('q','Foot Q',Q),angle('angle','Acute angle between lines',abs(u.dot(v))/(u.norm()*v.norm())),number('area','Exact triangle area',A)])


STOPS={
1:[reason('reason','The zero vector has no direction, so the angle and perpendicular-direction claim are undefined.',['A zero scalar product always defines a right angle.','Only the second vector needs to be non-zero.'],1)],
2:[vector('reverse','Reversed vector product',[-2,3,-5]),reason('unchanged','The area and the unoriented normal line stay the same.',['The oriented normal stays unchanged.','The cross product changes magnitude.'],2)],
3:[reason('reason','No: perpendicular directions do not guarantee that the two lines meet.',['Yes: zero scalar product guarantees an intersection.','No: the directions must be parallel to meet.'],0)],
4:[reason('reason','No: the constants do not scale by the same factor as the normals.',['Yes: proportional normals always describe the same plane.','No: the normal vectors are not proportional.'],1)],
5:[reason('reason','The intersection can have a fixed non-zero z-coordinate; use a genuinely free coordinate.',['Setting any coordinate to zero always gives a point.','Two planes can never have a line at constant z.'],2)],
6:[number('angle','Angle in degrees',90)],
7:[reason('reason','Distance is the magnitude of the signed projection and is non-negative.',['A negative projection means a negative distance.','A negative projection means the point lies in the plane.'],1)],
8:[reason('reason','The non-parallel coplanar lines intersect.',['The lines are parallel.','A zero distance proves that the lines are skew.'],2)],
9:[reason('reason','No: a direction alone does not locate the common perpendicular.',['Yes: a direction vector determines a unique line.','No: the vector product is never perpendicular to both directions.'],0)],
10:[reason('reason','Finding both feet locates the whole perpendicular and gives its length.',['A length alone determines both feet.','Finding the distance makes the position vectors unnecessary.'],2)]}

HINTS=[
'Form displacements from their endpoints; distinguish a signed projection from a magnitude.',
'Use the vector product in the stated order, then take a magnitude for area or divide by the magnitude for a unit normal.',
'Use independent parameters. Check proportional directions first, then all three coordinate equations.',
'Find two independent in-plane directions. Their vector product is a normal; use one point for the constant.',
'Substitute the line into the plane. A zero parameter coefficient requires a separate anchor check.',
'Identify directions and normals first: a line-plane angle uses sine, whereas two lines or two planes use cosine.',
'Find the perpendicular foot from the appropriate orthogonality condition, then take the length.',
'For non-parallel directions project the anchor displacement onto their common normal. Parallel lines need another method.',
'Write points on both lines with different parameters. The connecting vector must have zero dot product with both directions.',
'Choose the complete geometry before calculating; retain all exceptional cases and all parts of the question.']
def hint(l,key):
 if key=='stop':return ['Ask whether the angle between a zero vector and another vector is defined.','Reversing the order changes the sign, not the magnitude.','Separate the direction test from the position equations.','Scale the whole equation, including the constant.','Consider a vertical shift of the entire intersection line.','Compare the line direction with a normal, not with an in-plane direction.','A signed displacement records a side; a length does not.','Assume the vector product is non-zero before using the common-normal formula.','How many distinct parallel lines share one direction?','Which method supplies position as well as length?'][l-1]
 k0='yt'+key.rsplit('-',1)[1]if key.startswith('your-turn-')else int(key.rsplit('-',1)[1]);fs=CELLS[l,k0];keys={f['key']for f in fs}
 if any(f.get('geometry')=='plane'for f in fs):return 'Use any point in the plane and two independent in-plane directions as the three columns. Check that both directions are perpendicular to its normal.'
 if 'common'in keys:return 'Find both feet using two independent orthogonality equations. The common perpendicular passes through either foot and has the direction joining them.'
 if any(f['key']=='angle'for f in fs):return HINTS[l-1]+' Keep the exact dot product and magnitudes until the last step.'
 if 'reflection'in keys:return 'Find the foot H first. The reflected point is twice H minus the original point; use exact coordinates.'
 if any(f['type']=='equation'for f in fs):return HINTS[l-1]+' Substitute a supplied point into your final equation as a check.'
 if any(f.get('vectorMode')=='unit'for f in fs):return 'A vector product supplies a normal direction. Divide it by its exact magnitude; either unit-normal sign is allowed.'
 if any(f['type']=='set'for f in fs):return HINTS[l-1]+' Retain both signs where a squared quantity or a modulus occurs, and check interval endpoints.'
 if 'relationship'in keys:return HINTS[l-1]+' A direction test alone does not settle coincidence or intersection.'
 return HINTS[l-1]+' Write the intermediate scalar products or component equations before simplifying.'

def P(e):return '$'+tex(e)+'$'
def M(v):return P(V(v))
def lp(a,u,parameter='t'):return '$\\mathbf r='+tex(V(a))+'+'+parameter+tex(V(u))+'$'
def plane_text(n,d):return '$'+tex(V(n).dot(V([x,y,z])))+'='+tex(d)+'$'
def pp(n,j,v,prompt,fs,solution):
 VARIANTS[n,j,v]=dict(prompt=prompt+'\n\nGive exact lengths, areas and coordinates. Give any angle in degrees to 1 decimal place or more accurately. Write the full reasoning on paper.',fields=fs,solution=solution,hint=HINTS[n-1])

# Three primary tasks and three genuinely fresh review variants per lesson.
for l in range(1,11):
 for j in range(1,4):
  for version in [0,1]:
   tag=f'fresh-{l}-{j}-{version}';v=version
   if l==1:
    if j==1:
     a,b=V([v+1,2,1]),V([2,1,-v-1]);dot=a.dot(b);ratio=dot/(a.norm()*b.norm());pp(l,j,v,'Find the angle between '+M(a)+' and '+M(b)+'.',[number('dot','Scalar product',dot),angle('angle','Angle',ratio)],'The scalar product is '+P(dot)+'. The magnitudes are '+P(a.norm())+' and '+P(b.norm())+'. Thus $\\cos\\theta='+tex(ratio)+'$. Use the inverse cosine and retain its obtuse branch when the scalar product is negative.')
    elif j==2:
     a=V([1+v,0,2]);b=a+V([2,2+v,1]);u=b-a;pp(l,j,v,'Find the unit vector directed from '+M(a)+' to '+M(b)+'.',[vector('unit','Directed unit vector',u/u.norm())],'First subtract the starting point: $\\overrightarrow{AB}='+tex(u)+'$. Its magnitude is '+P(u.norm())+'. Divide every component by this magnitude. The sign is fixed by the requested direction from A to B.')
    else:
     a,b=V([3+v,2,1]),V([1,1+v,2]);pp(l,j,v,'Find the signed scalar projection of '+M(a)+' onto '+M(b)+', and its vector projection.',[number('scalar','Signed scalar projection',a.dot(b)/b.norm()),vector('projection','Vector projection',a.dot(b)/b.dot(b)*b)],'The scalar product is '+P(a.dot(b))+' and the squared magnitude of the direction is '+P(b.dot(b))+'. The signed scalar projection is $\\frac{\\mathbf a\\cdot\\mathbf b}{|\\mathbf b|}$. Multiply the direction vector by $\\frac{\\mathbf a\\cdot\\mathbf b}{|\\mathbf b|^2}$ for the vector projection. Subtracting the projection leaves a vector perpendicular to the direction.')
   elif l==2:
    if j==1:
     a,b=V([1+v,2,-1]),V([2,-1,1+v]);n=cross(a,b,tag);pp(l,j,v,'Find a unit vector perpendicular to both '+M(a)+' and '+M(b)+'.',[vector('unit','Any unit normal',n/n.norm(),'unit')],'Expand the vector product with alternating cofactor signs: $\\mathbf a\\times\\mathbf b='+tex(n)+'$. Its magnitude is '+P(n.norm())+'. Divide by that magnitude. Both the resulting unit vector and its negative are perpendicular to the two supplied vectors.')
    elif j==2:
     a=V([v,1,0]);b=a+V([1,2+v,1]);c=a+V([-1,1,3+v]);n,A=triangle(a,b,c,tag);pp(l,j,v,'A triangle has vertices '+M(a)+', '+M(b)+' and '+M(c)+'. Find its exact area.',[number('area','Exact triangle area',A)],'Use two sides from the same vertex: '+M(b-a)+' and '+M(c-a)+'. Their vector product is '+M(n)+'. Half its magnitude gives the triangle area. The full magnitude would be the area of the corresponding parallelogram.')
    else:
     kk=2+v;A=S.sqrt(kk**2+(1+v)**2);pp(l,j,v,'A triangle has sides $(2,0,0)$ and $(1,k,'+str(1+v)+')$ from the same vertex. Its area is '+P(A)+'. Find all real values of $k$.',[roots('k','All possible values of k',[-kk,kk])],'The vector product is $(0,-'+str(2*(1+v))+',2k)$, so half its magnitude is $\\sqrt{k^2+'+str((1+v)**2)+'}$. Square the area equation to obtain $k^2='+str(kk**2)+'$. Both signs satisfy the original area condition.')
   elif l==3:
    if j==1:
     P0=V([2+v,1,3]);u,w=V([1,2,1+v]),V([2,-1,1]);a=P0-2*u;b=P0+(v+1)*w;fs=classfields(a,u,b,w,tag,j+v);pp(l,j,v,'Classify the lines '+lp(a,u,'s')+' and '+lp(b,w)+'. Find the intersection if it is unique.',fs,'The direction vectors are not proportional. Equate all three components using independent parameters. The solution is $s=2$ and $t=-'+str(v+1)+'$. Substitution in both vector equations gives the same point '+M(P0)+', so this is a unique intersection.')
    elif j==2:
     a,u=V([1+v,0,2]),V([1,1,1+v]);b=a+V([0,1,0]);w=-2*u;pp(l,j,v,'Classify the lines '+lp(a,u,'s')+' and '+lp(b,w)+'. Justify your conclusion.',[classfield('parallel',v+1),vector('test','First direction crossed with the anchor displacement',cross(u,b-a,tag))],'The second direction is $-2$ times the first, so the lines have the same direction. The displacement between the anchor points is '+M(b-a)+'. Its vector product with the first direction is non-zero, so the anchors do not lie on one common line. Therefore the lines are distinct and parallel.')
    else:
     a=V([1,v,2]);b=V([3,2+v,-1]);pp(l,j,v,'Find a vector equation for the line through '+M(a)+' and '+M(b)+'.',[line('line','Line: position / direction columns',a,b-a)],'Subtract the points to get the direction '+M(b-a)+'. Use either supplied point, or any other point on the resulting line, as the position column. Any non-zero multiple of the direction gives the same complete line.')
   elif l==4:
    if j==1:
     a=V([1,v,2]);b=a+V([2,1,-1]);c=a+V([1,-2,2+v]);n,d=plane3(a,b,c,tag);pp(l,j,v,'Find the Cartesian and vector equations of the plane through '+M(a)+', '+M(b)+' and '+M(c)+'.',[plane('cartesian','Cartesian equation',n,d),affineplane('vector','Position / two independent direction columns',a,b-a,c-a)],'Two independent directions are '+M(b-a)+' and '+M(c-a)+'. Their vector product is '+M(n)+'. Dot this normal with a point to get the constant '+P(d)+'. This gives '+plane_text(n,d)+'. For the vector form, use one point plus two independent directions in this plane.')
    elif j==2:
     n=V([1,1+v,-2]);d=3+v;a,u,w=planeparam(n,d,tag);pp(l,j,v,'Write '+plane_text(n,d)+' in vector parametric form.',[affineplane('plane','Position / two independent direction columns',a,u,w)],'Set two coordinates free and solve for the remaining coordinate. One point is '+M(a)+', with independent directions '+M(u)+' and '+M(w)+'. Substitution verifies the point and gives zero for the normal dotted with either direction. Different independent in-plane directions are equally valid.')
    else:
     a,u=V([1,0,v]),V([1,2,-1-v]);q=a+V([0,1,2]);n=cross(u,q-a,tag);d=n.dot(a);pp(l,j,v,'Find a Cartesian equation of the plane containing '+lp(a,u)+' and the point '+M(q)+'.',[plane('plane','Cartesian plane equation',n,d)],'The line direction '+M(u)+' lies in the plane. A second direction joins the anchor to the supplied point: '+M(q-a)+'. Their vector product gives the normal '+M(n)+'. Use the anchor to find the constant '+P(d)+', then write the complete plane equation.')
   elif l==5:
    if j==1:
     a,u,n=V([0,1,v]),V([1,-1,2]),V([1,2,1+v]);d=n.dot(a)+(v+1)*n.dot(u);state,H,tv=lineplane(a,u,n,d,tag);pp(l,j,v,'Determine the relationship between '+lp(a,u)+' and '+plane_text(n,d)+'. Find any unique intersection.',lineplanefields(a,u,n,d,tag,v),'Substitution gives $'+tex(n.dot(a))+'+t('+tex(n.dot(u))+')='+tex(d)+'$. Its parameter coefficient is non-zero, so $t='+tex(tv)+'$. Substitute in the line to obtain '+M(H)+' and verify this point in the plane.')
    elif j==2:
     n,m=V([1,-1,2]),V([2,1+v,-1]);q=V([1+v,0,2]);d,e=n.dot(q),m.dot(q);state,a,u=planeintersection(n,d,m,e,tag);pp(l,j,v,'Find the line of intersection of '+plane_text(n,d)+' and '+plane_text(m,e)+'.',[line('line','Intersection: position / direction columns',a,u)],'The normal vectors are not proportional. A direction along both planes is their vector product '+M(u)+'. A common point is '+M(a)+'. Substitute the point into both equations and check that both normals are perpendicular to the direction before writing the full line.')
    else:
     n=V([2,1,1]);a=V([1,0,2]);kk=-3-v;pp(l,j,v,'The line $\\mathbf r=(1,0,2)+t(1,k,'+str(1+v)+')$ lies entirely in '+plane_text(n,n.dot(a))+'. Find $k$ and justify both conditions.',[number('k','Value of k',kk),number('anchor','Normal dotted with the anchor',n.dot(a)),number('direction','Normal dotted with the direction',0)],'The anchor satisfies the plane because $2(1)+0+2=4$. Containment also requires $2+k+'+str(1+v)+'=0$, giving $k='+str(kk)+'$. Since the whole parameter coefficient is zero, every point on the line satisfies the plane, not merely one point.')
   elif l==6:
    u,n=V([1+v,2,-1]),V([2,-1,1+v]);ratio=abs(u.dot(n))/(u.norm()*n.norm())
    if j==1:prompt='Find the smaller angle between lines with directions '+M(u)+' and '+M(n)+'.';sol='Use the absolute scalar product for the smaller angle between undirected lines. Divide by the two direction magnitudes to obtain the cosine.';fs=[angle('angle','Smaller line angle',ratio)]
    elif j==2:prompt='Find the angle (between zero and ninety degrees) between '+lp([0,1,2],u)+' and '+plane_text(n,3+v)+'.';sol='The scalar product of the direction and normal gives the cosine of the complementary angle. Therefore divide the absolute scalar product by their magnitudes and use the inverse sine for the line-plane angle.';fs=[angle('angle','Line-plane angle',ratio,True)]
    else:
     n,m=V([1,2,1+v]),V([2,-1,2]);ratio=abs(n.dot(m))/(n.norm()*m.norm());prompt='Find the smaller angle between '+plane_text(n,4+v)+' and '+plane_text(m,1)+'.';sol='The smaller plane angle equals the smaller angle between their normals. Use the absolute scalar product and inverse cosine. The plane constants determine position and do not alter this angle.';fs=[angle('angle','Plane angle',ratio)]
    pp(l,j,v,prompt,fs,sol+' The exact scalar-product ratio is '+P(ratio)+'. Round only after taking the inverse trigonometric function.')
   elif l==7:
    if j==1:
     a,u=V([1,v,0]),V([1,2,1]);w=cross(u,[0,0,1],tag);H=a+2*u;P0=H+(v+1)*w;h,D,tv=footline(P0,a,u,tag);pp(l,j,v,'Find the perpendicular foot from '+M(P0)+' to '+lp(a,u)+', and the shortest distance.',[point('h','Perpendicular foot',h),number('distance','Exact distance',D)],'Write the foot as $H='+tex(a)+'+t'+tex(u)+'$. The condition $(\\overrightarrow{OH}-\\overrightarrow{OP})\\cdot\\mathbf u=0$ gives $t='+tex(tv)+'$. Hence the foot is '+M(h)+'. The connecting vector is perpendicular to the line; its magnitude is the required distance.')
    else:
     n=V([1,-1,2])if j==2 else V([2,1,-1]);H=V([1,2,v+1])if j==2 else V([v,1,2]);P0=H+(v+j)*n;d=n.dot(H);h,D,R=footplane(P0,n,d,tag);fs=[point('h','Perpendicular foot',h),number('distance','Exact distance',D)]
     if j==3:fs += [point('reflection','Reflected point',R)]
     pp(l,j,v,'Find the foot and distance from '+M(P0)+' to '+plane_text(n,d)+('. Hence find the reflected point.'if j==3 else'.'),fs,'Move from the point along the normal. The signed multiplier is $\\frac{\\mathbf n\\cdot\\mathbf p-d}{|\\mathbf n|^2}='+tex(v+j)+'$. Subtract this multiple of the normal to get '+M(h)+'. Taking the magnitude gives the distance.'+(' The foot is the midpoint of the point and its reflection, so the reflected point is '+M(R)+'.'if j==3 else' Verify the foot by substitution in the plane.'))
   elif l==8:
    if j<3:
     P0=V([1+v,j-1,0]);u,w=V([1,2,j]),V([2,-1,v+1]);n=cross(u,w,tag);Q=P0+(v+1)*n;a=P0-2*u;b=Q+(v+1)*w;D=skewdistance(a,u,b,w,tag);fs=[number('distance','Exact shortest distance',D)]
     if j==2:fs+=[number('shifted','Exact distance after shifting the first anchor by three first-direction vectors',D)]
     pp(l,j,v,'Find the shortest distance between '+lp(a,u,'s')+' and '+lp(b,w)+'.'+(' Show that shifting the first anchor three steps along its own direction leaves the distance unchanged.'if j==2 else''),fs,'A common normal is '+M(n)+'. The scalar triple product is '+P((b-a).dot(n))+'. Divide its absolute value by the normal magnitude '+P(n.norm())+'. A shift along the first direction contributes zero to this scalar product, so the separation does not depend on the anchor choice.')
    else:
     a,u=V([1,0,v]),V([1,2,1]);b=a+(2+v)*V([2,-1,0]);H,D,tv=footline(b,a,u,tag);pp(l,j,v,'Find the separation of the parallel lines '+lp(a,u,'s')+' and '+lp(b,-(2+v)*u)+'.',[number('distance','Exact line separation',D),reason('method','Project the anchor displacement perpendicular to the common direction.',['Divide by the magnitude of the zero vector product.','Use the distance between arbitrary anchors without a direction check.'],v)],'The directions are proportional, so the common-normal quotient would have zero denominator. Project the anchor displacement perpendicular to the direction instead. Here the displacement '+M(b-a)+' is already perpendicular, as its dot product with the direction is zero. Its magnitude is the required separation.')
   elif l==9:
    P0=V([v+1,j-1,0]);u,w=V([1,j,1]),V([2,-1,v+j]);n=cross(u,w,tag);Q=P0+n;a=P0-(v+1)*u;b=Q+j*w;P0,Q,D,sv,tv=perpendicular(a,u,b,w,tag)
    pp(l,j,v,'Find both feet, a complete equation of the common perpendicular and the exact distance between '+lp(a,u,'s')+' and '+lp(b,w)+'.',perpfields(a,u,b,w,tag),'Write $P=\\mathbf a+s\\mathbf u$ and $Q=\\mathbf b+t\\mathbf v$. The two conditions $(Q-P)\\cdot\\mathbf u=0$ and $(Q-P)\\cdot\\mathbf v=0$ give $s='+tex(sv)+'$ and $t='+tex(tv)+'$. Thus $P='+tex(P0)+'$ and $Q='+tex(Q)+'$. Use either point and direction $Q-P$ for the complete common perpendicular. Independently project the anchor displacement onto $\\mathbf u\\times\\mathbf v$ to check the distance.')
   else:
    if j==1:
     a=V([1,v,1]);b=a+V([2,1,0]);c=a+V([1,0,2]);n,d=plane3(a,b,c,tag);P0=V([2,1+v,4]);H,D,R=footplane(P0,n,d,tag);pp(l,j,v,'A plane contains '+M(a)+', '+M(b)+' and '+M(c)+'. Find its Cartesian equation, the perpendicular foot from '+M(P0)+' and the reflected point.',[plane('plane','Plane equation',n,d),point('h','Perpendicular foot',H),point('reflection','Reflected point',R)],'Cross the side vectors to obtain '+M(n)+'. The plane constant is '+P(d)+'. Subtract $\\frac{\\mathbf n\\cdot\\mathbf p-d}{|\\mathbf n|^2}\\mathbf n$ from the point to locate '+M(H)+'. The reflection is twice this foot minus the original point, namely '+M(R)+'.')
    elif j==2:
     P0=V([1+v,0,1]);u,w=V([1,2,1]),V([2,-1,1+v]);n=cross(u,w,tag);Q=P0+n;a=P0-2*u;b=Q+w;P0,Q,D,sv,tv=perpendicular(a,u,b,w,tag);nn,A=triangle(P0,Q,a,tag+' area');pp(l,j,v,'For '+lp(a,u,'s')+' and '+lp(b,w)+', find both perpendicular feet, the common perpendicular, the acute line angle, and the area of the triangle formed by the feet and the first stated anchor.',perpfields(a,u,b,w,tag)+[angle('angle','Acute line angle',abs(u.dot(w))/(u.norm()*w.norm())),number('area','Exact triangle area',A)],'Use both orthogonality equations to find the feet '+M(P0)+' and '+M(Q)+'. Their connecting vector gives the whole common perpendicular. For the acute angle use the absolute direction dot product. For the triangle, use the two sides from the first foot; half the magnitude of their vector product gives '+P(A)+'.')
    else:
     n,m=V([1,2,-1]),V([2,-1,1+v]);q=V([1,v,2]);d,e=n.dot(q),m.dot(q);state,a,u=planeintersection(n,d,m,e,tag);normal=n*m.dot(m)-m*n.dot(m);constant0=d*m.dot(m)-e*n.dot(m);verify(tag+' perpendicular normal',normal.dot(m),0);pp(l,j,v,'Find the line of intersection of '+plane_text(n,d)+' and '+plane_text(m,e)+'. Find a plane containing that line and perpendicular to the second plane.',[line('line','Intersection: position / direction columns',a,u),plane('plane','Required plane equation',normal,constant0)],'The vector product of the normals is '+M(u)+' and a common point is '+M(a)+'. For the required plane take a linear combination of the two plane equations. Choose its normal perpendicular to the second normal; one choice is '+M(normal)+'. Apply the same linear combination to the constants, giving '+P(constant0)+'.')

# Owner worked examples: independently verify their numerical and geometric paths.
verify('WE6.1.1 scalar product',V([2,-1,2]).dot(V([-1,2,-2])),-8)
verify('WE6.1.2 projection',V([3,4,-1]).dot(V([1,2,2]))/9*V([1,2,2]),V([1,2,2]))
verify('WE6.1.3 parameter',V([2,12,3]).dot(V([3,-1,2])),0)
verify('WE6.2.1 cross',cross([2,-1,3],[1,2,0],'WE6.2.1'),V([-6,3,5]))
verify('WE6.2.2 area',triangle([1,-2,0],[4,0,1],[2,1,3],'WE6.2.2')[1],S.sqrt(122)/2)
verify('WE6.2.3 area',cross([2,0,0],[1,3,2],'WE6.2.3').norm()/2,S.sqrt(13))
verify('WE6.3.1 parameter',V([2,-1,3])+2*V([-3,6,-2]),V([-4,11,-1]))
assert classify([1,0,2],[2,1,-1],[6,1,-1],[-1,1,1],'WE6.3.2')[0]=='intersecting'
assert classify([1,2,0],[2,-1,1],[0,1,3],[1,1,-1],'WE6.3.3')[0]=='skew'
assert plane3([1,2,-1],[3,1,0],[0,4,1],'WE6.4.1')==(V([-4,-5,3]),-17)
a,u,w=planeparam([2,-1,3],6,'WE6.4.2');verify('WE6.4.2 anchor',a,V([3,0,0]))
verify('WE6.4.3 normal',cross([1,2,-1],[0,3,2],'WE6.4.3'),V([7,-2,3]))
assert lineplane([1,-2,3],[2,1,-1],[2,-1,3],5,'WE6.5.1')[0]=='parallel'
assert planeintersection([1,2,-1],3,[2,-1,1],6,'WE6.5.2')[0]=='intersecting'
assert lineplane([1,0,1],[2,1,-1],[1,-1,1],2,'WE6.5.3')[0]=='contained'
verify('WE6.6.1 cosine',V([1,2,2]).dot(V([2,-1,2]))/9,S.Rational(4,9))
verify('WE6.6.2 sine',abs(V([2,1,-2]).dot(V([1,2,3])))/(3*S.sqrt(14)),S.sqrt(14)/21)
verify('WE6.6.3 parameter',S.sqrt(S.Rational(2,3))/S.sqrt(S.Rational(8,3)),S.Rational(1,2))
verify('WE6.7.1 distance',footline([4,0,2],[1,2,-1],[1,1,2],'WE6.7.1')[1],S.sqrt(498)/6)
verify('WE6.7.2 distance',footplane([4,-1,5],[2,-1,2],3,'WE6.7.2')[1],S.Rational(16,3))
verify('WE6.7.3 reflection',footplane([1,4,3],[1,2,-2],0,'WE6.7.3')[2],V([S.Rational(1,3),S.Rational(8,3),S.Rational(13,3)]))
verify('WE6.8.1 distance',skewdistance([1,0,2],[2,1,1],[0,3,4],[1,-1,2],'WE6.8.1'),2*S.sqrt(3))
verify('WE6.8.2 distance',skewdistance([2,-1,1],[1,2,0],[1,0,4],[2,0,1],'WE6.8.2'),5*S.sqrt(21)/7)
verify('WE6.8.3 distance',footline([3,1,-1],[1,0,1],[1,2,2],'WE6.8.3')[1],3)
verify('WE6.9.1 distance',perpendicular([0,0,0],[1,1,0],[0,3,6],[0,1,1],'WE6.9.1')[2],S.sqrt(3))
verify('WE6.9.2 distance',perpendicular([1,2,0],[2,1,-1],[2,0,4],[1,2,1],'WE6.9.2')[2],7*S.sqrt(3)/3)
verify('WE6.9.3 distance',perpendicular([1,0,0],[1,1,1],[2,-1,0],[1,1,-1],'WE6.9.3')[2],S.sqrt(2))
n,d=plane3([1,0,1],[3,1,1],[1,2,2],'WE6.10.1');verify('WE6.10.1 distance',footplane([4,1,0],n,d,'WE6.10.1')[1],S.sqrt(21)/7)
planeintersection([1,1,1],4,[2,-1,1],3,'WE6.10.2');verify('WE6.10.2 angle cosine',V([1,1,1]).dot(V([2,-1,1]))/(S.sqrt(3)*S.sqrt(6)),S.sqrt(2)/3)
state,R,tv=lineplane([1,0,2],[2,1,-1],[1,2,1],5,'WE6.10.3');verify('WE6.10.3 new plane',V([2,1,-1]).dot(R),4)

DIAGRAMS=json.loads((OUT/'vectors-diagrams-v1.json').read_text(encoding='utf8'));IMAGES={}
for row in DIAGRAMS['illustrations']:
 IMAGES[row['source']]=''.join(para('<img src="'+f['src']+'" alt="'+html.escape(Path(row['source']).stem.replace('_',' '),quote=True)+'" width="480" height="340">')for f in row['files'])
DESCRIPTIONS=[
'Build directed vectors, calculate scalar products and projections, and distinguish angles between vectors from angles between lines.',
'Calculate vector products, find normals, and use true magnitudes for triangle and parallelogram areas.',
'Write complete vector lines and classify them as coincident, parallel, intersecting or skew using all three coordinates.',
'Build vector and Cartesian planes from independent directions, three points, or a line and an external point.',
'Intersect lines and planes, identify containment and parallel cases, and construct the line shared by two planes.',
'Choose the correct sine or cosine for line-line, line-plane and plane-plane angles, including parameter problems.',
'Locate perpendicular feet, calculate exact shortest distances and reflect points in planes with geometric checks.',
'Project onto a common normal to measure skew-line separation, and handle parallel directions separately.',
'Find both feet and a complete equation of a common perpendicular using two independent line parameters.',
'Combine planes, angles, exact distances, reflections and common perpendiculars in multi-part examination problems.']
HEADINGS=[('What does the scalar product measure?','How do I choose a direction and a projection?'),('How can two vectors determine a normal?','How does a vector product give an area?'),('How does one parameter describe a line?','Do these lines meet in three dimensions?'),('What information determines a plane?','How do vector and Cartesian forms describe the same plane?'),('Does a line meet, miss or lie in a plane?','What is the complete intersection of two planes?'),('Which two directions define the required angle?','Should I use sine, cosine or a complementary angle?'),('Where is the perpendicular foot?','How do I use the foot for distance and reflection?'),('What is the common normal measuring?','What changes when the directions are parallel?'),('How do I find both feet at once?','Does my perpendicular meet both original lines?'),('Which geometric object should I construct first?','How do I connect and verify the results?')]
TERMS=[
[('Position vector','A vector from the origin to a point.'),('Displacement',r'$\overrightarrow{AB}=\mathbf b-\mathbf a$.'),('Unit vector','A directed vector with magnitude one.'),('Scalar product','A number measuring alignment, including its sign.'),('Scalar projection','The signed component in a specified unit direction.'),('Vector projection','The directed component parallel to another non-zero vector.')],
[('Vector product','A vector perpendicular to two non-parallel vectors.'),('Right-hand rule','Determines the orientation of an ordered vector product.'),('Normal','A non-zero vector perpendicular to a plane or two independent directions.'),('Parallelogram area',r'$|\mathbf a\times\mathbf b|$ for the actual side vectors.'),('Triangle area','Half the magnitude of the product of two sides from a common vertex.'),('Collinear','Points on one straight line; their side vectors are proportional.')],
[('Anchor','Any one point on a line.'),('Direction vector','Any non-zero vector parallel to the line.'),('Independent parameters','Different lines need not reach a common point at the same parameter.'),('Coincident lines','Different equations describing exactly the same points.'),('Parallel lines','Distinct lines with proportional directions.'),('Skew lines','Non-parallel spatial lines that do not intersect.')],
[('Plane','A flat two-dimensional set of points in space.'),('Independent directions','Two non-parallel in-plane vectors spanning the complete plane.'),('Cartesian plane',r'$ax+by+cz=d$ with non-zero normal $(a,b,c)$.'),('Vector plane',r'$\mathbf r=\mathbf a+s\mathbf u+t\mathbf v$ with independent directions.'),('Normal equation',r'$\mathbf r\cdot\mathbf n=d$.'),('Incidence check','Substitute a point into the plane and dot each direction with the normal.')],
[('Unique intersection','A single common point of a line and plane.'),('Contained line','Its anchor satisfies the plane and its direction is perpendicular to the normal.'),('Parallel and separate','The direction is in-plane but the anchor is outside.'),('Intersection line','All points common to two non-parallel planes.'),('Proportional normals','Planes may be parallel or coincident; compare constants as well.'),('Plane family','A linear combination of two plane equations contains their intersection.')],
[('Directed angle','Retains the signs and directions of the supplied vectors.'),('Smaller line angle','Use the absolute scalar product for undirected lines.'),('Line-plane angle','The angle between the line and its in-plane projection.'),('Dihedral angle','An angle between planes; the smaller angle uses their normals.'),('Complementary angles',r'The line-normal and line-plane acute angles add to $90^\circ$.'),('Degenerate case','A parallel or perpendicular situation gives zero or ninety degrees.')],
[('Perpendicular foot','The point where the perpendicular meets the target line or plane.'),('Shortest distance','The non-negative length of that perpendicular segment.'),('Orthogonality equation','A scalar product equal to zero locates the foot.'),('Signed offset',r'$\mathbf n\cdot\mathbf p-d$ before dividing by the normal magnitude.'),('Reflection','The foot is the midpoint of the original and reflected points.'),('Independent distance check','Use a vector product or normal projection to check the foot calculation.')],
[('Common normal','A direction perpendicular to both non-parallel line directions.'),('Scalar triple product','The scalar product of an anchor displacement with a vector product.'),('Anchor invariance','Moving an anchor along its own line cannot change the separation.'),('Skew separation','The component of the anchor displacement along a unit common normal.'),('Parallel exception','A zero vector product cannot be used as a denominator.'),('Coplanar test','A zero scalar triple product indicates coplanarity for non-parallel lines.')],
[('First foot','A point on the first line, found with its own parameter.'),('Second foot','A point on the second line, found with a different parameter.'),('Two perpendicularity conditions','The connecting vector must have zero dot product with each direction.'),('Complete common perpendicular','A line with a point and a non-zero normal direction.'),('Anchor check','Each foot must satisfy its corresponding original line.'),('Distance check','The length between the feet agrees with the common-normal formula.')],
[('Method decision','Choose construction, intersection, projection or angle before calculating.'),('Exact result','Keep fractions and surds where the question requests an exact quantity.'),('Distance restriction','A modulus inequality can produce a whole interval of parameters.'),('Linked parts','Use a verified earlier result, retaining the original data and restrictions.'),('Full argument','A final value does not establish containment, classification or a proof.'),('Verification','Check incidence, orthogonality, units and all requested parts.')]]
REVISION=[
r'''### Directions and scalar products
$$\overrightarrow{AB}=\mathbf b-\mathbf a,\qquad\hat{\mathbf u}=\frac{\mathbf u}{|\mathbf u|}.$$
$$\mathbf a\cdot\mathbf b=|\mathbf a||\mathbf b|\cos\theta.$$
Both angle directions must be non-zero. Retain the sign for a directed vector angle. Use an absolute value for the smaller angle between undirected lines. Scalar projection onto a non-zero direction is $\frac{\mathbf a\cdot\mathbf b}{|\mathbf b|}$; vector projection is $\frac{\mathbf a\cdot\mathbf b}{|\mathbf b|^2}\mathbf b$.''',
r'''### Vector products and areas
$$\mathbf a\times\mathbf b=\begin{pmatrix}a_2b_3-a_3b_2\\a_3b_1-a_1b_3\\a_1b_2-a_2b_1\end{pmatrix}.$$
Check the product is perpendicular to both input vectors. Reverse the order and its sign reverses. Parallel directions give zero.
$$A_{\triangle ABC}=\frac12|\overrightarrow{AB}\times\overrightarrow{AC}|.$$
Use sides from one vertex. Do not simplify the product by a common factor before using its magnitude for an area.''',
r'''### Complete vector lines
$$\mathbf r=\mathbf a+t\mathbf u,\qquad\mathbf u\ne\mathbf0.$$
Any point on the line can be an anchor; any non-zero multiple gives an equivalent direction. Use separate parameters for separate lines. Proportional directions: compare anchors to distinguish coincidence from distinct parallel lines. Non-proportional directions: solve all three component equations. Consistency gives an intersection; inconsistency gives skew lines.''',
r'''### Vector and Cartesian planes
$$\mathbf r=\mathbf a+s\mathbf u+t\mathbf v,\qquad\mathbf u\times\mathbf v\ne\mathbf0.$$
$$\mathbf n=\mathbf u\times\mathbf v,\qquad\mathbf r\cdot\mathbf n=\mathbf a\cdot\mathbf n=d.$$
For three points use two side vectors from one vertex. A line and an external point give two independent directions. For a Cartesian equation choose two free coordinates and solve the third. Verify the anchor and both in-plane directions.''',
r'''### Intersections and special cases
Substitute $\mathbf r=\mathbf a+t\mathbf u$ into $\mathbf r\cdot\mathbf n=d$:
$$\mathbf n\cdot\mathbf a+t(\mathbf n\cdot\mathbf u)=d.$$
A non-zero coefficient gives one intersection. A zero coefficient gives containment if the constants agree, otherwise a parallel separate line. For two planes use $\mathbf n_1\times\mathbf n_2$ for the intersection direction and solve for one common point. Proportional normals require comparing constants.''',
r'''### Choose the correct angle
For non-zero directions and normals, the smaller angles satisfy
$$\cos\alpha=\frac{|\mathbf u\cdot\mathbf v|}{|\mathbf u||\mathbf v|}\quad\hbox{(two lines)},$$
$$\sin\beta=\frac{|\mathbf u\cdot\mathbf n|}{|\mathbf u||\mathbf n|}\quad\hbox{(line and plane)},$$
$$\cos\gamma=\frac{|\mathbf n_1\cdot\mathbf n_2|}{|\mathbf n_1||\mathbf n_2|}\quad\hbox{(two planes)}.$$
The line-plane angle is complementary to the line-normal angle. Keep exact ratios and round only at the end.''',
r'''### Feet, distances and reflections
For a foot on a line, write $H=\mathbf a+t\mathbf u$ and solve $(H-P)\cdot\mathbf u=0$.
For a plane $\mathbf n\cdot\mathbf r=d$,
$$H=P-\frac{\mathbf n\cdot P-d}{|\mathbf n|^2}\mathbf n,\qquad D=\frac{|\mathbf n\cdot P-d|}{|\mathbf n|}.$$
The reflected point is $P'=2H-P$. Check the foot belongs to the target and the joining vector is perpendicular to it.''',
r'''### Distances between lines
For non-parallel directions,
$$D=\frac{|(\mathbf b-\mathbf a)\cdot(\mathbf u\times\mathbf v)|}{|\mathbf u\times\mathbf v|}.$$
This is the projection of the anchor displacement onto a unit common normal. Shifting either anchor along its own direction changes no distance. For parallel directions the denominator is zero: instead calculate the distance from one anchor to the other line. A zero distance for non-parallel lines indicates an intersection.''',
r'''### Common perpendicular
Write $P=\mathbf a+s\mathbf u$ and $Q=\mathbf b+t\mathbf v$ with separate parameters. Solve
$$(Q-P)\cdot\mathbf u=0,\qquad(Q-P)\cdot\mathbf v=0.$$
Substitute both parameters to find the two feet. The complete perpendicular is $\mathbf r=P+\lambda(Q-P)$ when the feet are distinct. Check both feet in the original lines and both dot products. Its length must agree with the common-normal formula.''',
r'''### Combine and verify
Read every part before choosing a method. Build independent plane directions, retain non-zero normals and distinguish vectors from points. Check special parallel or contained cases before dividing. Use the verified foot for a reflection or exact distance. Convert a distance bound into a modulus inequality and retain both boundaries. Write a full explanation for classifications and proofs; checking a named result is not a complete argument.''']
for i,name in enumerate(['01_projection','02_triangle','03_intersect','04_three','05_pp','06_lineplane','07_reflect','08_skew','09_two','10_pp']):
 token='revision/'+name+'.svg';f=next(d for d in DIAGRAMS['illustrations']if Path(d['source']).stem==name)['files'][0];IMAGES[token]=para('<img src="'+f['src']+'" alt="Revision geometry" width="240" height="170">');REVISION[i]+='\n\n![Revision geometry.]('+token+')'
CONFIG=dict(name='vectors',edition='v1',prefix='vectors-v1',code='VEC-V1',title='Vectors',source=SOURCE,base=BASE,parsed=PARSED,cells=CELLS,stops=STOPS,variants=VARIANTS,checks=CHECKS,hints=HINTS,hint=hint,images=IMAGES,workedParser=worked_review,
 ids=['fp1_vectors_fundamentals','fp1_vectors_products','fp1_vectors_lines','fp1_vectors_planes','fp1_vectors_intersections','fp1_vectors_angles','fp1_vectors_distances','fp1_vectors_skew','fp1_vectors_common_perpendicular','fp1_vectors_parameters'],
 keys=['fundamentals','products','lines','planes','intersections','angles','distances','skew','common-perpendicular','parameters'],descriptions=DESCRIPTIONS,headings=HEADINGS,terms=TERMS,revision=REVISION,
 revisionChecks=['Distinguish direction, magnitude and scalar or vector projection.','Check a normal and retain the true cross-product magnitude for an area.','Classify lines using all coordinates and independent parameters.','Verify a plane anchor and two independent directions.','Check unique, contained, parallel and coincident cases.','Choose the right angle formula before substituting.','Verify a foot and use its midpoint property for reflection.','Justify the common-normal formula and the parallel exception.','Find and check both feet and a complete perpendicular line.','Connect all parts and give a complete geometric argument.'],
 mistakes=[[HINTS[i],'A non-zero multiple changes magnitude but not a line direction or plane normal.','Checking named results does not replace the complete working.']for i in range(10)],prerequisites=['Use three-dimensional coordinates, exact fractions, square roots and basic trigonometry.']+['Use the earlier vector methods and keep separate parameters for independent objects.']*9,
 methods=['1. Identify the points, directions and non-zero normals.\n2. Choose the relevant vector construction and check special cases.\n3. Show all component, scalar-product or vector-product steps.\n4. Verify incidence and orthogonality before stating the complete result.']*10)
if __name__=='__main__':
 assert len(CELLS)==84 and len(VARIANTS)==60
 report=build(CONFIG);report.update(sourceErrata=ERRATA,diagrams=DIAGRAMS);writejson('vectors-learning-v1-verification.json',report)
