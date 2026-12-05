"""Owner Matrices 1: full manuscript, ordered assessment and vector diagrams."""
from fp1_owner_learning import *
from sympy.parsing.sympy_parser import parse_expr,standard_transformations,implicit_multiplication_application
x,y,k,p,q,n=S.symbols('x y k p q n',real=True)
SOURCE=OUT/'matrices1-source-v1.md';BASE=json.loads((OUT/'matrices1-v1.json').read_text(encoding='utf8'));PARSED=parse_source(SOURCE.read_text(encoding='utf8'),4)
CELLS={};CHECKS=[];VARIANTS={};I=S.eye(2)
def verify(tag,a,b):
 delta=a-b
 assert (all(S.simplify(v)==0 for v in delta)if isinstance(delta,S.MatrixBase)else S.simplify(delta)==0),(tag,a,b)
 CHECKS.append(tag)
def texexpr(raw):
 raw=raw.strip().replace(r'\left','').replace(r'\right','')
 def arg(text,at):
  while text[at].isspace():at+=1
  if text[at]!='{':return text[at],at+1
  j=at+1;depth=1
  while depth:
   if text[j]=='{':depth+=1
   elif text[j]=='}':depth-=1
   j+=1
  return text[at+1:j-1],j
 for command in ['frac','dfrac','tfrac']:
  while '\\'+command in raw:
   z=re.search(r'\\'+command,raw);a,j=arg(raw,z.end());b,end=arg(raw,j);raw=raw[:z.start()]+'(('+str(texexpr(a))+')/('+str(texexpr(b))+'))'+raw[end:]
 while r'\sqrt'in raw:
  z=re.search(r'\\sqrt',raw);a,end=arg(raw,z.end());raw=raw[:z.start()]+'sqrt('+str(texexpr(a))+')'+raw[end:]
 raw=raw.replace('{','(').replace('}',')').replace('^','**').replace(r'\cdot','*').replace(r'\,','')
 return parse_expr(raw,local_dict=dict(x=x,y=y,k=k,p=p,q=q,n=n),transformations=standard_transformations+(implicit_multiplication_application,))
def matrices(raw):
 out=[]
 for z in re.finditer(r'\\begin\{pmatrix\}(.*?)\\end\{pmatrix\}',raw,re.S):
  if set(re.split(r'[&\\\\\s]+',z[1].strip()))<={'+','-',''}:continue
  M=S.Matrix([[texexpr(c)for c in row.split('&')]for row in re.split(r'\\\\',z[1])])
  prefix=raw[max(0,z.start()-65):z.start()].strip();coefficient=re.search(r'(-?\s*\\(?:d|t)?frac\s*(?:\{[^{}]+\}|[0-9])\s*(?:\{[^{}]+\}|[0-9]))$',prefix)
  if coefficient:M=texexpr(coefficient[1])*M
  out.append(M)
 return out
def entries(M):return ';'.join(','.join(val(c)for c in M.row(i))for i in range(M.rows))
def matrix(key,label,M,**kw):
 M=S.Matrix(M);variables=sorted(set().union(*(c.free_symbols for c in M)),key=str);assert len(variables)<=1,(label,variables)
 return field(key,label,entries(M),'matrix',rows=M.rows,columns=M.cols,**({'variables':[str(variables[0])]}if variables else{}),**kw)
def point(key,label,v):return field(key,label+' (x, y)','('+val(v[0])+','+val(v[1])+')','pairs')
def equation(key,label,e):return field(key,label,S.expand(e),'equation',variables=['x','y'])
def aset(key,label,values):return field(key,label,','.join(val(v)for v in values)if values else'none','set')
def angle(key,label,a):return aset(key,label+' (degrees; anticlockwise in [0, 360))',[a])
def rot(deg):
 t=S.pi*S.Rational(deg,180);return S.Matrix([[S.cos(t),-S.sin(t)],[S.sin(t),S.cos(t)]])
def reflect(deg):
 t=S.pi*S.Rational(2*deg,180);return S.Matrix([[S.cos(t),S.sin(t)],[S.sin(t),-S.cos(t)]])
def inputdata(l,key):
 v=PARSED[l-1]['yt'if isinstance(key,str)else'practice'][int(key[2:])if isinstance(key,str)else key];return matrices(v['prompt'])
def put(l,key,fs):assert (l,key)not in CELLS;CELLS[l,key]=fs
ERRATA=[]
for l,group,key in [(2,'yt',2),(2,'practice',2),(3,'yt',2),(3,'practice',2)]:
 row=PARSED[l-1][group][key]
 for prop in ['prompt','solution']:
  old=row[prop];row[prop]=re.sub(r'(?<![A-Za-z])B(?![A-Za-z])','A',old)
  if row[prop]!=old:ERRATA.append(f'4.{l} {group} {key} {prop}: undeclared B corrected to A')
PARSED[9]['practice'][6]['prompt']=PARSED[9]['practice'][6]['prompt'].replace('the area of the image triangle','the area of the image of the triangle with vertices $(1,1),(3,1),(1,3)$')
ERRATA.append('4.10 Q6(b): made the three original triangle vertices explicit')
# 4.1 — operations.
A,B=inputdata(1,'yt1');put(1,'yt1',[matrix('result','A squared + AB - B',A*A+A*B-B)]);put(1,'yt2',[number('k','Value of k',0)]);A,B=inputdata(1,'yt2');verify('YT4.1.2 commute',(A*B-B*A).subs(k,0),S.zeros(2))
A,B=inputdata(1,1);put(1,1,[matrix('ab','AB (2 by 2)',A*B),matrix('ba','BA (3 by 3)',B*A)])
A,B=inputdata(1,2);put(1,2,[matrix('first','2A - B squared',2*A-B*B),matrix('second','A(B - I)',A*(B-I))])
A,B=inputdata(1,3);put(1,3,[number('p','Value of p',3),choice('q_condition','Restriction on q','C',{'A':r'$q=0$','B':r'$q=3$','C':'q can be any real number.'})]);verify('4.1.3 arbitrary q',(A*B-B*A).subs(p,3),S.zeros(2))
A=inputdata(1,4)[0];put(1,4,[matrix('squared','A squared',A**2),matrix('cubed','A cubed',A**3),matrix('power','Suggested A to the power n',S.Matrix([[1,-2*n],[0,1]]))]);verify('4.1.4 induction step',S.Matrix([[1,-2*n],[0,1]])*A,S.Matrix([[1,-2*(n+1)],[0,1]]))
A=inputdata(1,5)[0];put(1,5,[matrix('witness','Any non-zero matrix B with AB = O',S.Matrix([[-2,4],[1,-2]]),left_zero=entries(A))]);verify('4.1.5 witness',A*S.Matrix([[-2,4],[1,-2]]),S.zeros(2))
A=inputdata(1,6)[0];put(1,6,[matrix('squared','A squared',A**2),matrix('result','A to power 37 + A to power 38',A**37+A**38)])
# 4.2 — determinants.
A=inputdata(2,'yt1')[0];put(2,'yt1',[number('det','Determinant',A.det())]);A=inputdata(2,'yt2')[0];put(2,'yt2',[poly('det','Determinant in p',A.det(),'p'),choice('classification','Classification for real p','A',{'A':'Non-singular for every real p.','B':'Singular when p = 0.','C':'Singular when p = 2.'})])
A=inputdata(2,1)[0];put(2,1,[number('k','Singular value of k',S.solve(A.det(),k)[0])]);A=inputdata(2,2)[0];put(2,2,[number('det','Determinant',A.det())]);A=inputdata(2,3)[0];put(2,3,[poly('det','Determinant in k',A.det(),'k'),aset('parameters','All k-values for singularity',S.solve(A.det(),k))])
put(2,4,[number('product','Determinant of AB',-10),number('scaled','Determinant of 2A',-16)]);put(2,5,[number('det','Original determinant',S.Rational(15,2))]);A=inputdata(2,6)[0];verify('4.2.6 row dependency',A.row(2),A.row(0)+A.row(1));put(2,6,[number('det','Determinant',A.det()),choice('reason','Row relation','B',{'A':'Row 3 is twice row 1.','B':'Row 3 is row 1 plus row 2.','C':'The columns have the same sum.'})])
# 4.3 — inverses, with full ordered minor/cofactor/adjugate checks.
for key in ['yt1','yt2',1,2,3,4]:
 A=inputdata(3,key)[0];D=S.factor(A.det());inverse=A.inv();verify('inverse 4.3 '+str(key),A*inverse,S.eye(A.rows));fs=[number('det','Determinant',D)]if not D.free_symbols else[poly('det','Determinant in k',D,'k')]
 if key in ['yt2',2]:
  minors=S.Matrix(A.rows,A.cols,lambda i,j:A.minor_submatrix(i,j).det());cof=A.cofactor_matrix();verify('adjugate transpose '+str(key),cof.T,A.adjugate());fs+=[matrix('minors','Matrix of minors',minors),matrix('cofactors','Cofactor matrix',cof),matrix('adjugate','Adjugate (transpose of cofactors)',cof.T)]
 fs.append(matrix('inverse','Inverse matrix (exact entries)',inverse))
 if key==4:fs.append(number('excluded','Excluded value of k',S.Rational(3,2)))
 put(3,key,fs)
A=inputdata(3,5)[0];put(3,5,[number('det','Determinant',A.det()),choice('reason','Can the left side become I?','C',{'A':'Yes: a row swap is always sufficient.','B':'Yes: divide row 2 by 2.','C':'No: row 2 is twice row 1, so the left side cannot become I.'})])
A,claim=inputdata(3,6);put(3,6,[matrix('product','A times the proposed inverse',A*claim),choice('verdict','Is the proposed inverse correct?','A',{'A':'Yes: the product is I.','B':'No: an inverse cannot contain negative entries.'})])
# 4.4 — sides and order.
A,B=inputdata(4,'yt1');X=B*A.inv();verify('XA=B',X*A,B);put(4,'yt1',[matrix('x','Matrix X',X)]);put(4,'yt2',[number('a','Coefficient of P in the inverse',S.Rational(1,5)),number('b','Coefficient of I in the inverse',S.Rational(2,5))])
A,B=inputdata(4,1);X=A.inv()*(A+B);verify('AX=A+B',A*X,A+B);put(4,1,[matrix('x','Matrix X',X)])
A,B=inputdata(4,2);C=A.inv()*B.inv();verify('ACB=I',A*C*B,I);put(4,2,[matrix('c','Matrix C',C)])
A,B,C=inputdata(4,3);X=A.inv()*C*B.inv();verify('AXB=C',A*X*B,C);put(4,3,[matrix('x','Matrix X (3 by 3)',X)])
A=inputdata(4,4)[0];verify('4.4.4 identity',A*A-2*A,3*I);put(4,4,[matrix('identity','A squared - 2A',A*A-2*A),matrix('inverse','Inverse matrix',A.inv())]);put(4,5,[choice('simplify','Simplified product','B',{'A':r'$P^{-1}$','B':r'$Q^{-1}$','C':r'$P^{-1}Q^{-1}P$'}),choice('x','Solution for X','C',{'A':r'$QP^{-1}R^{-1}$','B':r'$R^{-1}QP^{-1}$','C':r'$P^{-1}QR^{-1}$'})]);put(4,6,[number('det','Determinant of A',0),choice('existence','Does such an X exist?','B',{'A':'Yes: choose X = I.','B':r'No: $\det(AX)=0$, whereas $\det I=1$.'})])

# 4.5 — geometric transformations and exact point images.
R=rot(-120);put(5,'yt1',[matrix('rotation','Rotation matrix',R),point('image','Image of (2, 0)',R*S.Matrix([2,0]))]);A=inputdata(5,'yt2')[0];put(5,'yt2',[equation('mirror','Mirror line',y+x),point('image','Image of (3, -1)',A*S.Matrix([3,-1]))])
R=rot(30);put(5,1,[matrix('rotation','Rotation matrix',R)]+[point('image'+str(i),'Image of '+str(v),R*S.Matrix(v))for i,v in enumerate([(0,1),(2,0),(1,2)])]);put(5,2,[angle('angle','Rotation angle',120),matrix('rotation','Rotation matrix',rot(120))])
A=inputdata(5,3)[0];put(5,3,[equation('mirror','Mirror line',y-x)]+[point('image'+str(i),'Image of '+str(v),A*S.Matrix(v))for i,v in enumerate([(1,1),(3,1),(1,2)])]);F=reflect(-45);put(5,4,[matrix('reflection','Reflection matrix',F),matrix('squared','Reflection applied twice',F*F)])
A=inputdata(5,5)[0];verify('4.5.5 rotation',A,rot(150));put(5,5,[angle('angle','Rotation angle',150),matrix('inverse','Inverse transformation matrix',A.inv())]);put(5,6,[aset('angles','All rotation angles (degrees)',[0,180])])
# 4.6 — stretches, shears and non-negative area factors.
A=inputdata(6,'yt1')[0];put(6,'yt1',[choice('description','Full transformation description','C',{'A':'Stretch parallel to the y-axis with factor 3.','B':'Shear parallel to the x-axis, factor 3, with y = 0 fixed.','C':'Shear parallel to the y-axis, factor 3, with x = 0 fixed.'}),point('image','Image of (2, -1)',A*S.Matrix([2,-1]))]);A=inputdata(6,'yt2')[0];put(6,'yt2',[aset('parameters','All k-values',S.solve(A.det()**2-9,k))])
A=S.diag(3,1);put(6,1,[matrix('transformation','Stretch matrix',A)]+[point('image'+str(i),'Image of '+str(v),A*S.Matrix(v))for i,v in enumerate([(1,0),(3,0),(1,2)])]+[number('area','Image area in square units',6)])
put(6,2,[number('factor','Enlargement scale factor',-2),number('area','Area scale factor',4)]);A=S.Matrix([[1,2],[0,1]]);put(6,3,[number('k','Shear factor',2),matrix('shear','Shear matrix',A),point('image','Image of (1, -2)',A*S.Matrix([1,-2]))]);A=inputdata(6,4)[0];put(6,4,[aset('parameters','All k-values',S.solve(A.det()**2-100,k))]);A=inputdata(6,5)[0];put(6,5,[number('original','Original area',6),number('image_area','Image area',6*abs(A.det())),point('p','Image of (4, 0)',A*S.Matrix([4,0])),point('q','Image of (0, 3)',A*S.Matrix([0,3]))]);A=inputdata(6,6)[0];put(6,6,[equation('line','Line containing every image',2*y-x),number('det','Determinant',A.det()),number('area','Area scale factor',0)])
# 4.7 — compose right to left and recover a map from corresponding columns.
F=reflect(45);put(7,'yt1',[matrix('composite','Composite matrix',S.diag(3,1)*F)]);put(7,'yt2',[matrix('map','Transformation matrix',S.Matrix([[4,-3],[2,6]])*S.diag(S.Rational(1,2),S.Rational(1,3)))])
T=S.diag(1,-1)*rot(-90);put(7,1,[matrix('composite','Composite matrix',T),equation('mirror','Resulting mirror line',y-x)]);T=F*S.Matrix([[1,0],[-1,1]])*(2*I);put(7,2,[matrix('composite','Composite matrix',T),number('area','Area scale factor',abs(T.det()))]);P=S.Matrix([[1,2],[2,1]]);Q=S.Matrix([[5,7],[-1,1]]);T=Q*P.inv();verify('4.7.3 vector images',T*P,Q);put(7,3,[matrix('map','Transformation matrix',T),point('image','Image of (3, 3)',T*S.Matrix([3,3]))]);A=inputdata(7,4)[0];put(7,4,[matrix('inverse','Inverse matrix',A.inv())]+[point('preimage'+str(i),'Pre-image of '+str(v),A.inv()*S.Matrix(v))for i,v in enumerate([(0,0),(5,-1),(5,2)])]);put(7,5,[number('k','Shear factor k',3),matrix('composite','Composite matrix',S.Matrix([[3,-1],[1,0]]))]);put(7,6,[choice('order','B in terms of T = BA','A',{'A':r'$B=TA^{-1}$','B':r'$B=A^{-1}T$','C':r'$B=AT$'})])
# 4.8 — fixed points, parameters and singular cases.
put(8,'yt1',[equation('fixed','Fixed-point locus',x+2*y)]);put(8,'yt2',[number('k','Value of k',2),equation('fixed','Fixed-point locus',x+2*y)]);put(8,1,[equation('fixed','Fixed-point locus',y)]);put(8,2,[point('fixed','Only invariant point',(0,0))]);A=inputdata(8,3)[0];put(8,3,[aset('parameters','All k-values with a non-zero fixed point',S.solve((A-I).det(),k))]);put(8,4,[choice('possible','Can such a non-zero fixed point exist?','C',{'A':'Yes, when k = 1.','B':'Yes, for every real k.','C':'No: the second coordinate condition is impossible.'}),number('image_coefficient','Coefficient of x in the image y-coordinate',-4)]);put(8,5,[angle('angle','Rotation angle',0)]);put(8,6,[number('det','Determinant',0),equation('fixed','Fixed-point locus',x+y)]);put(8,7,[angle('angle','Rotation angle',90),matrix('composite','Composite matrix',rot(90)*S.diag(1,-1))])
for key in ['yt1','yt2',1,2,6]:
 A=inputdata(8,key)[0];A=A.subs(k,2)if key=='yt2'else A
 if key==2:assert (A-I).det()!=0
 else:
  kernel=(A-I).nullspace();assert len(kernel)==1;verify('4.8 fixed vector '+str(key),A*kernel[0],kernel[0])
# 4.9 — invariant lines must be mapped onto a line, not collapsed.
def invariantfields(A):
 m=S.symbols('m',real=True);slopes=S.solve(A[1,0]+(A[1,1]-A[0,0])*m-A[0,1]*m*m,m);accepted=[]
 for z in slopes:
  if z.is_real is False:continue
  if S.simplify(A[0,0]+A[0,1]*z)!=0:accepted.append(z);verify('invariant direction '+str(A)+' '+str(z),A*S.Matrix([1,z]),(A[0,0]+A[0,1]*z)*S.Matrix([1,z]))
 vertical=A[0,1]==0 and A[1,1]!=0
 return [aset('slopes','All non-vertical invariant line slopes m',accepted),choice('vertical','Is x = 0 also invariant as a line?','Y'if vertical else'N',{'Y':'Yes.','N':'No.'})]
A=inputdata(9,'yt1')[0];put(9,'yt1',invariantfields(A));put(9,'yt2',[choice('vertical','Does every vertical line map onto itself?','A',{'A':r'Yes: $X=c_0$ and $Y=2c_0+3y$ covers every real height.','B':'No: only x = 0 is invariant.'}),equation('fixed','Locus of points fixed pointwise',x+y)])
for j in [1,2,6,7]:put(9,j,invariantfields(inputdata(9,j)[0]))
put(9,3,[choice('family','Complete family of invariant lines','B',{'A':'Only the two coordinate axes.','B':r'Every horizontal line $y=c_0$, together with the vertical axis $x=0$.','C':'Every vertical line, but no horizontal lines.'})]);put(9,4,[equation('fixed','Line of fixed points',y),number('displacement','Horizontal displacement on y = 3',6)]);put(9,5,[number('k','Value of k',-S.Rational(3,2)),number('factor','Non-zero x-coordinate factor on y = 2x',S.Rational(5,2))]);CELLS[9,6]+=[choice('collapsed','What happens to the candidate slope -1/2?','C',{'A':'It is fixed pointwise.','B':'It is another invariant line.','C':'It collapses to the origin, so its image is not a whole line.'})];CELLS[9,7]+=[field('angle','Acute angle in degrees (1 decimal place)','26.6','approximate',absolute_tolerance=0.000001,minimum=0,maximum=90)]
verify('angle between slopes',S.tan(S.pi/4-S.atan(S.Rational(1,3))),S.Rational(1,2));assert round(float(180*S.atan(S.Rational(1,2))/S.pi),1)==26.6
# 4.10 — named result fields for every part.
A=inputdata(10,'yt1')[0];put(10,'yt1',[matrix('inverse','Inverse matrix',A.inv())]+invariantfields(A)+[number('area','Image area',10)]);put(10,'yt2',[number('k','Value of k',0),equation('fixed','Fixed-point locus',2*x+3*y),number('area','Area scale factor',4)])
A=inputdata(10,1)[0];put(10,1,[poly('det','Determinant in k',A.det(),'k'),aset('parameters','All singular k-values',S.solve(A.det(),k)),matrix('inverse','Inverse when k = 2',A.subs(k,2).inv())])
A,B=inputdata(10,2);put(10,2,[matrix('product','Product AB',A*B),matrix('x','Matrix X',B.inv()*A.inv()),choice('order','Correct inverse order','B',{'A':r'$A^{-1}B^{-1}$','B':r'$B^{-1}A^{-1}$','C':r'$AB$'})]);verify('4.10.2 inverse order',A*B*B.inv()*A.inv(),S.eye(3))
A=inputdata(10,3)[0];put(10,3,[number('det','Determinant',A.det())]+invariantfields(A)+[equation('fixed','Fixed-point locus',2*x+y),number('area','Original triangle area',5)])
R=rot(90);F=reflect(45);put(10,4,[matrix('first','First composite FR',F*R),equation('first_mirror','First mirror line',y),matrix('reversed','Reversed composite RF',R*F),equation('reversed_mirror','Reversed mirror line',x)])
A=inputdata(10,5)[0];put(10,5,[aset('parameters','All k-values',S.solve(A.det()**2-4,k)),matrix('inverse','Inverse for the smaller k',A.subs(k,2).inv()),point('fixed','Only fixed point for the smaller k',(0,0))]);assert (A.subs(k,2)-I).det()!=0
P=S.Matrix([[1,3],[1,1]]);Q=S.Matrix([[3,7],[0,-2]]);T=Q*P.inv();verify('4.10.6 map',T*P,Q);put(10,6,[matrix('map','Transformation matrix',T),point('image','Image of (1, 3)',T*S.Matrix([1,3])),number('area','Image triangle area',6),point('preimage','Pre-image of (4, 1)',T.inv()*S.Matrix([4,1]))])
put(10,7,[number('k','Value of k',1),equation('other','Other invariant line',x+2*y),number('factor','Scale along the line y = x',3),choice('fixed','Is y = x fixed pointwise?','N',{'Y':'Yes.','N':'No: non-zero points move.'})]);put(10,8,[poly('family_slope','Slope of every line in part (a)',2),equation('fixed','Fixed-point locus',x),equation('image_line','Image of y = 3x + 1',y-S.Rational(5,2)*x-1)])
A=inputdata(10,9)[0];B=2*A.inv()-I;put(10,9,[matrix('identity','A squared - 4A + 3I',A*A-4*A+3*I),matrix('inverse','Inverse matrix',A.inv()),matrix('b','Matrix B',B),matrix('common','Common product AB = BA',A*B)]);verify('4.10.9 commute',A*B,B*A)
B,C=inputdata(10,10);put(10,10,[matrix('bc','BC (2 by 2)',B*C),matrix('cb','CB (3 by 3)',C*B),number('det','Determinant of CB',(C*B).det()),matrix('inverse','Inverse of BC',(B*C).inv()),choice('inverses','Why is the claimed inverse identity unavailable?','A',{'A':'B and C are not square and CB is singular.','B':'The identity never works for any pair of matrices.','C':'BC is singular.'})]);verify('4.10.10 row dependence',(C*B).row(2),3*(C*B).row(1)-5*(C*B).row(0))
assert len(CELLS)==86
# Compare source solution matrices against separately calculated results.
for (l,key),fs in CELLS.items():
 row=PARSED[l-1]['yt'if isinstance(key,str)else'practice'][int(key[2:])if isinstance(key,str)else key];given=matrices(row['solution'])
 for f in fs:
  if f['type']=='matrix'and f.get('left_zero')is None:
   expected=S.Matrix([[S.sympify(v.replace('^','**'),locals=dict(n=n,k=k))for v in line.split(',')]for line in f['expected'].split(';')])
   if any(S.simplify(expected-M)==S.zeros(*expected.shape)for M in given if M.shape==expected.shape):CHECKS.append('Source matrix match 4.'+str(l)+' '+str(key)+' '+f['key'])
DIAGRAMS=json.loads((OUT/'matrices1-diagrams-v1.json').read_text(encoding='utf8'));IMAGES={}
for item in DIAGRAMS['illustrations']:
 if item['files']:
  IMAGES[item['source']]=''.join(para('<img src="'+f['src']+'" alt="'+html.escape(Path(item['source']).stem.replace('_',' '),quote=True)+(f' panel {i+1} of {len(item["files"])}'if len(item['files'])>1 else'')+'" width="360" height="'+str(round(360*f['height']/f['width']))+'">')for i,f in enumerate(item['files']))+para('<em>Dashed grey: original. Solid blue: image. Orange: fixed or invariant line, or displacement.</em>')
IMAGES['diagrams/row_column.svg']=md(r'### Row times column\nFor $A=\begin{pmatrix}2&-1&3\\1&4&0\end{pmatrix}$ and $B=\begin{pmatrix}1&2\\3&-1\\2&5\end{pmatrix}$, entry (1,2) uses row 1 and column 2: $$2(2)+(-1)(-1)+3(5)=20.$$ The product has two rows and two columns.'.replace('\\n','\n'))
IMAGES['diagrams/minors.svg']=md(r'### A minor is a smaller determinant\nDelete row i and column j, then calculate the remaining determinant. For $$A=\begin{pmatrix}1&2&3\\0&1&4\\5&6&0\end{pmatrix},\qquad M_{12}=\begin{vmatrix}0&4\\5&0\end{vmatrix}=-20.$$ Its cofactor is $C_{12}=(-1)^{1+2}M_{12}=20$. Transpose the complete cofactor matrix to form the adjugate.'.replace('\\n','\n'))
STOPS={
 1:[choice('order','Which products exist?','B',{'A':r'Both exist and are $2\times1$.','B':r'Only $AB$ exists; its order is $2\times1$.','C':r'Only $BA$ exists.'})],
 2:[number('det','New determinant',-24)],3:[choice('transpose','Is the proposed inverse always correct?','N',{'Y':'Yes: cofactors alone are sufficient.','N':r'No: in general use $\dfrac{C^T}{\det A}$.'})],
 4:[choice('order','Correct inverse multiplication','A',{'A':r'$X=A^{-1}B$','B':r'$X=BA^{-1}$','C':r'$X=AB^{-1}$'})],5:[choice('reflection','Must it be a reflection?','N',{'Y':'Yes: its determinant is sufficient.','N':'No: determinant -1 alone does not establish a reflection.'})],
 6:[number('area','Area scale factor',9)],7:[choice('order','Composite matrix','B',{'A':r'$FR$','B':r'$RF$'})],8:[choice('fixed','Is y = 2 fixed pointwise?','N',{'Y':'Yes.','N':'No: points move along the line.'})],9:[choice('fixed','Does 2I fix all points on those lines?','N',{'Y':'Yes.','N':'No: only the origin stays in place.'})],10:[choice('test','Determinant to test for non-zero fixed points','B',{'A':r'$\det A$','B':r'$\det(A-I)$'})]
}
HINTS=['Check the inner dimensions. Use a complete row-times-column dot product for each entry and preserve the factor order.','Expand along a row or column with zeros. Apply the alternating cofactor signs; set the determinant to zero only when testing singularity.','Find the determinant, calculate minors, add signs, transpose and divide. Verify by multiplication.','Undo multiplication on the same side. Inverting a product reverses its factor order.','Compare columns with the unit-vector images. State the centre and signed angle, or the complete mirror line.','Write the coordinate rule. Use the determinant magnitude for area; retain both signs when solving for a parameter.','The first transformation is the rightmost factor. Align corresponding vectors in columns when recovering a map.','Solve both fixed-point equations. Singularity of A is different from the zero determinant condition for A minus I.','Check finite slopes and vertical lines separately. A whole line must map onto itself, rather than collapse to the origin.','Choose the correct determinant, inverse or coordinate equation. Verify every requested part and the order of inverse factors.']
def hint(l,key):
 if (l,key)==(1,'practice-5'):return 'Each column of B must be in the nullspace of A. Choose at least one non-zero column; many different examples work.'
 if (l,key)==(9,'practice-6'):return 'Test the coordinate scale along each candidate direction; a slope may satisfy the equation but collapse every point to zero.'
 return HINTS[l-1]

# Fresh, friendly-data practice pairs. The owner's independent questions stay in Notes.
def inv_work(A):
 d=A.det();C=A.cofactor_matrix();verify('fresh inverse '+str(A),A*A.inv(),S.eye(A.rows))
 return r'Calculate $\det A='+tex(d)+r'\ne0$. Find the cofactors, then transpose: $$C='+tex(C)+r',\qquad C^T='+tex(C.T)+r'.$$ Divide by the determinant: $$A^{-1}=\frac1{'+tex(d)+r'}C^T='+tex(A.inv())+r'.$$ Multiplication by the original matrix gives I.'
for l in range(1,11):
 for j in range(1,4):
  for v in [0,1]:
   a=S.Integer(2*j+v+1);b=S.Integer(j+v+1)
   if l==1:
    A=S.Matrix([[1,a],[0,1]]);B=S.Matrix([[b,1],[1,0]])
    if j==3:
     F=S.Matrix([[1,a*n],[0,1]]);fs=[matrix('squared','A squared',A*A),matrix('power','A to the power n',F)];prompt=r'Let $A='+tex(A)+r'$. Calculate $A^2$ and suggest $A^n$ for positive integers n.';solution=r'Row-column multiplication gives $$A^2='+tex(A*A)+r'.$$ Each multiplication adds '+str(a)+r' to the upper-right entry, giving $$A^n='+tex(F)+r'.$$ Check the first value; multiplying this expression by A produces the next value.'
    else:
     fs=[matrix('ab','AB',A*B),matrix('ba','BA',B*A)];prompt=r'For $A='+tex(A)+r'$ and $B='+tex(B)+r'$, find $AB$ and $BA$. Explain why order matters.';solution=r'The first entry of AB is $1('+str(b)+r')+('+str(a)+r')(1)='+tex(b+a)+r'$. Compute each other row-column product: $$AB='+tex(A*B)+r'.$$ Reverse the factors and recalculate: $$BA='+tex(B*A)+r'.$$ These differ, so ordinary commutative cancellation cannot be used.'
   elif l==2:
    A=S.Matrix([[a,1,0],[1,b,1],[0,1,2]]);fs=[number('det','Determinant',A.det()),number('scaled','Determinant of 2A',8*A.det())];prompt=r'For $A='+tex(A)+r'$, find $\det A$ and $\det(2A)$.';solution=r'Expand along row 1 with its alternating signs: $$\det A='+tex(a)+r'('+tex(2*b-1)+r')-1(2)='+tex(A.det())+r'.$$ Doubling every entry of an order-3 matrix scales the determinant by $2^3$: $$\det(2A)='+tex(8*A.det())+r'.$$'
   elif l==3:
    A=S.Matrix([[1,a,0],[0,1,b],[0,0,2]])if j==2 else S.Matrix([[a,1],[1,b]]);fs=[number('det','Determinant',A.det()),matrix('inverse','Inverse matrix',A.inv())];prompt=r'Find the inverse of $A='+tex(A)+r'$, showing the determinant and cofactor transpose for order 3.';solution=inv_work(A)
   elif l==4:
    A=S.Matrix([[1,a],[0,1]]);B=S.Matrix([[b,1],[1,0]]);X=S.Matrix([[j,v+1],[-1,b]])
    if j==1:C=A*X;prompt=r'Solve $AX=C$ for $A='+tex(A)+r'$ and $C='+tex(C)+r'$.';order=r'$X=A^{-1}C$'
    elif j==2:C=X*A;prompt=r'Solve $XA=C$ for $A='+tex(A)+r'$ and $C='+tex(C)+r'$.';order=r'$X=CA^{-1}$'
    else:C=A*X*B;prompt=r'Solve $AXB=C$ for $A='+tex(A)+r'$, $B='+tex(B)+r'$ and $C='+tex(C)+r'$.';order=r'$X=A^{-1}CB^{-1}$'
    fs=[matrix('x','Matrix X',X)];solution='Multiply on the matching sides: '+order+'. '+inv_work(A)+r' Substitute and keep the factor order to obtain $$X='+tex(X)+r'.$$ Substituting it in the original equation gives exactly C.'
   elif l==5:
    deg=[30,60,120,150,210,240][2*(j-1)+v];A=rot(deg);P=S.Matrix([j,v+1]);fs=[matrix('rotation','Rotation matrix',A),point('image','Image of '+str(tuple(P)),A*P)];prompt=r'Write the matrix for rotation through $'+str(deg)+r'^\circ$ anticlockwise about O. Find the image of $('+','.join(tex(t)for t in P)+r')$.';solution=r'Use $$R(\theta)=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}.$$ Substitute the exact trigonometric values: $$R='+tex(A)+r'.$$ Multiplying the point column gives $$R'+tex(P)+'='+tex(A*P)+r'.$$ The centre is O and the determinant is 1.'
   elif l==6:
    A=S.Matrix([[1,a],[0,1]])if j==1 else S.Matrix([[1,0],[-a,1]])if j==2 else S.diag(-a,b);P=S.Matrix([2,-1]);area=abs(A.det())*6;fs=[point('image','Image of (2, -1)',A*P),number('det','Signed determinant',A.det()),number('area','Image of a region of area 6',area)];prompt=r'For $A='+tex(A)+r'$, describe the coordinate rule, find the image of $(2,-1)$, and the image area of a region of area 6.';solution=r'The point-image rule is $$X='+tex(A[0,0]*x+A[0,1]*y)+r',\qquad Y='+tex(A[1,0]*x+A[1,1]*y)+r'.$$ Substitute the point: $('+','.join(tex(t)for t in A*P)+r')$. The signed determinant is $'+tex(A.det())+r'$, hence the non-negative area factor is $'+tex(abs(A.det()))+r'$. Multiplying by 6 gives area $'+tex(area)+r'$. A negative determinant changes orientation, not the sign of the area.'
   elif l==7:
    A=S.Matrix([[1,a],[0,1]]);B=rot(90)if j==1 else S.diag(b,1)if j==2 else reflect(45);T=B*A;fs=[matrix('composite','Composite matrix',T),matrix('inverse','Inverse composite matrix',T.inv())];prompt=r'A is followed by B, with $A='+tex(A)+r'$ and $B='+tex(B)+r'$. Find the composite and its inverse matrix.';solution=r'Track the column: v becomes Av and then BAv. Thus $$T=BA='+tex(T)+r'.$$ Undo the transformations in reverse order: $$T^{-1}=A^{-1}B^{-1}='+tex(T.inv())+r'.$$ Both products with T equal I.'
   elif l==8:
    slope=2*j+v+1;A=I+S.Matrix([1,2])*S.Matrix([[-slope,1]])if j!=3 else S.Matrix([[1,0],[slope,0]]);fs=[equation('fixed','Fixed-point locus',y-slope*x),number('det','Determinant',A.det())];prompt=r'Find all invariant points of $A='+tex(A)+r'$. Is the plane map invertible?';solution=r'Solve $(A-I)\binom{x}{y}=0$. Both equations reduce to $$y='+str(slope)+r'x.$$ All points on this line are fixed. The determinant is $'+tex(A.det())+r'$; '+('it is zero, so the plane map is singular.'if A.det()==0 else'it is non-zero, so the plane map is invertible.')
   elif l==9:
    first=S.Integer(j);second=-S.Integer(j+v+1);P=S.Matrix([[1,1],[first,second]]);A=P*S.diag(2,3)*P.inv();fs=invariantfields(A);prompt=r'Find every invariant line through O for $A='+tex(A)+r'$. Check the vertical case separately.';solution=r'For $y=mx$, impose $Y=mX$. The condition becomes $$'+tex(S.factor(A[0,1]*S.Symbol('m')**2+(A[0,0]-A[1,1])*S.Symbol('m')-A[1,0]))+r'=0.$$ The slopes are $'+tex(first)+r'$ and $'+tex(second)+r'$. They scale along their directions by 2 and 3, so neither collapses. The vertical axis is not invariant because its x-coordinate image is not always zero.'
   else:
    slope=2*j+v+1;A=I+S.Matrix([1,1])*S.Matrix([[-slope,1]]);assert A.det()!=0
    fs=[number('det','Determinant',A.det()),matrix('inverse','Inverse matrix',A.inv()),equation('fixed','Fixed-point locus',y-slope*x),number('area','Pre-image area of a region of area 12',S.Rational(12,abs(A.det())))];prompt=r'For $A='+tex(A)+r'$, find its determinant and inverse, all fixed points, and the original area of a region whose image has area 12.';solution=inv_work(A)+r' The two equations in $(A-I)v=0$ reduce to $y='+str(slope)+r'x$. Divide the image area by the determinant magnitude: $$\text{original area}=\frac{12}{'+tex(abs(A.det()))+r'}='+tex(S.Rational(12,abs(A.det())))+r'.$$'
   VARIANTS[l,j,v]=dict(prompt=prompt,fields=fs,solution=solution,hint=HINTS[l-1])

DESCRIPTIONS=['Multiply compatible matrices, preserve product order, use identities and recognise simple repeating powers.','Calculate determinants of order two and three, test singularity and track the effect of row operations.','Find exact inverses using cofactors, a transpose or row operations, and verify by multiplication.','Solve matrix equations on the correct side and reverse the order when inverting a product.','Build rotation and reflection matrices, describe complete transformations and find exact point images.','Describe enlargements, stretches and shears, find images and distinguish determinants from area factors.','Compose and undo plane transformations and recover a matrix from corresponding vector images.','Find fixed points from coordinate equations and handle parameters, singularity and reflection cases.','Find invariant lines, check vertical cases and distinguish fixed lines from collapsed directions.','Connect algebra, determinants, inverses, plane transformations and invariance in original multi-part problems.']
TERMS=[
 [('Order','The number of rows followed by the number of columns.'),('Compatible product','The inner dimensions must agree.'),('Entry','A row-column dot product in the product matrix.'),('Identity','Multiplying by the compatible identity changes nothing.'),('Zero matrix','Every entry is zero.'),('Non-commutative','Changing factor order can change or destroy a product.')],
 [('Determinant','A signed scalar of a square matrix.'),('Singular','A square matrix with determinant zero.'),('Non-singular','A square matrix with an inverse.'),('Minor','Delete a row and column, then find the remaining determinant.'),('Cofactor','A minor with its alternating sign.'),('Row operation','Track its effect on the determinant.')],
 [('Inverse',r'$AA^{-1}=A^{-1}A=I$.'),('Minor matrix','The array of minor determinants.'),('Cofactor matrix','Apply alternating signs to the minors.'),('Transpose','Interchange rows and columns.'),('Adjugate','The transpose of the cofactor matrix.'),('Augmented matrix',r'Reduce $(A\mid I)$ to $(I\mid A^{-1})$.')],
 [('Pre-multiply','Multiply on the left.'),('Post-multiply','Multiply on the right.'),('Inverse order',r'$(AB)^{-1}=B^{-1}A^{-1}$.'),('Polynomial identity','Use I for the scalar constant term.'),('Non-commuting factors','Do not move factors past each other.'),('Verification','Substitute into the original matrix equation.')],
 [('Rotation','State centre, angle and direction.'),('Reflection','State the complete mirror line.'),('Unit vector','The two images form the matrix columns.'),('Signed angle','Anticlockwise is positive.'),('Mirror line','Every point on it is fixed.'),('Inverse rotation','Reverse the signed angle.')],
 [('Enlargement','Both coordinates scale from a centre.'),('Stretch','One coordinate scales while the perpendicular axis stays fixed.'),('Shear','Displacement parallel to a fixed line depends on distance from it.'),('Orientation','Its reversal is indicated by the determinant sign.'),('Area factor',r'Use $|\det A|$.'),('Collapse','A singular plane map can send a region into a line.')],
 [('Composite','The first transformation is the rightmost factor.'),('Inverse transformation','Undo the complete mapping.'),('Corresponding columns','Align each image with its original vector.'),('Independent vectors','Two non-parallel vectors determine a plane map.'),('Pre-image','The original point before the map.'),('Order check','Follow a point through both transformations.')],
 [('Invariant point','Its own coordinates do not change.'),('Fixed-point equation',r'Solve $(A-I)v=0$.'),('Fixed locus','The complete set of invariant points.'),('Non-zero solution','A fixed point distinct from the origin.'),('Parameter condition',r'Use $\det(A-I)=0$ for a non-zero fixed point.'),('Pointwise fixed','Every point stays at its own location.')],
 [('Invariant line','Its image is the whole original line.'),('Line of fixed points','Each point stays at its own location.'),('Direction equation','Find finite slopes, then check the actual images.'),('Vertical case','Not included by a finite-gradient substitution.'),('Onto','Every point of the original line is represented.'),('Collapsed direction','A point image is not an invariant line.')],
 [('Matrix model','Choose the right equation before calculating.'),('Singularity',r'Test $\det A=0$.'),('Fixed points',r'Solve $(A-I)v=0$.'),('Original area','Divide the image area by the determinant magnitude.'),('Inverse product','Undo operations in reverse order.'),('Complete answer','Include every part, condition and exact entry.')]
]
REVISION=[
 r'### Operations\nAB exists when the inner dimensions agree. The (i,j) entry is row i of A dotted with column j of B. $$A(B+C)=AB+AC,\qquad (AB)C=A(BC).$$ In general $AB\ne BA$. A zero product does not force a zero factor. Powers are repeated matrix products, not entry-by-entry powers.',
 r'### Determinants\n$$\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc.$$ For order 3, choose a row or column with zeros and apply alternating signs. Singular means determinant zero. $$\det(AB)=\det A\det B,\qquad\det(tA)=t^n\det A$$ for order n. A row swap reverses the sign. Scaling one row scales the determinant; adding a multiple of a different row leaves it unchanged.',
 r'### Inverse method\nWhen $ad-bc\ne0$, $$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}.$$ For order 3: minors, signs, transpose, determinant factor. $$A^{-1}=\frac{C^T}{\det A}.$$ Alternatively reduce $(A\mid I)$ to $(I\mid A^{-1})$. Verify a product with A. No inverse exists if the determinant is zero.',
 r'### Inverse order\n$$AX=B\Rightarrow X=A^{-1}B,\qquad XA=B\Rightarrow X=BA^{-1}.$$ $$AXB=C\Rightarrow X=A^{-1}CB^{-1}.$$ $$ (AB)^{-1}=B^{-1}A^{-1}. $$ In a matrix polynomial identity, the constant multiplies I. Keep the inverse on the side where cancellation is valid.',
 r'### Rotation and reflection\n$$R(\theta)=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}.$$ Centre O; positive angles are anticlockwise. $$F(\phi)=\begin{pmatrix}\cos2\phi&\sin2\phi\\\sin2\phi&-\cos2\phi\end{pmatrix}.$$ This reflects in the line through O at angle phi. State the complete line. $R(\theta)^{-1}=R(-\theta)$; $F^2=I$.',
 r'### Shear, scale, area\n$$\operatorname{diag}(a,b):(x,y)\mapsto(ax,by).$$ $$\begin{pmatrix}1&h\\0&1\end{pmatrix}:(x,y)\mapsto(x+hy,y).$$ $$\begin{pmatrix}1&0\\h&1\end{pmatrix}:(x,y)\mapsto(x,y+hx).$$ Describe direction, factor and fixed axis. Image area is $|\det A|$ times original area. A negative determinant reverses orientation; a zero one collapses the plane region.',
 r'### Combine and undo\nA followed by B is BA: $$v\mapsto Av\mapsto BAv.$$ For two independent original vectors in P and matching image columns in Q: $$TP=Q\Rightarrow T=QP^{-1}.$$ Recover an original point with $T^{-1}$. Verify both vector images and keep their column order.',
 r'### Fixed points\n$$A\binom{x}{y}=\binom{x}{y}\Longleftrightarrow(A-I)\binom{x}{y}=0.$$ Solve both equations. If $A-I$ is invertible, only O is fixed. If its determinant is zero, examine the equations: a fixed line is possible, or the whole plane when $A=I$. This is different from testing singularity of A.',
 r'### Invariant lines\nFor $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ and $y=mx+h$, require $Y=mX+h$ for every point: $$bm^2+(a-d)m-c=0,\quad(d-bm-1)h=0.$$ Check vertical lines separately. For a line through O require $a+bm\ne0$; otherwise its image is only O. Pointwise fixed is stronger than invariant as a set.',
 r'### Mixed decisions\nRead compositions from right to left. An inverse needs determinant, cofactors, transpose, division and verification. Use the determinant magnitude for area. Fixed points satisfy $(A-I)v=0$. For invariant lines check vertical directions and reject collapse. Non-square matrices do not have ordinary two-sided inverses.'
]
# One relevant diagram per geometric A4 sheet; avoid loading a complete multi-panel figure.
REVIMAGES={}
for i,name in [(4,'rotation_60'),(5,'shear_negative'),(6,'composition'),(7,'fixed_diagonal'),(8,'two_lines'),(9,'mixed_invariants')]:
 f=next(d for d in DIAGRAMS['illustrations']if d['source']=='diagrams/'+name+'.svg')['files'][-1]
 token='revision/'+name+'.svg';REVIMAGES[token]=para('<img src="'+f['src']+'" alt="'+html.escape(name.replace('_',' '),quote=True)+'" width="240" height="'+str(round(240*f['height']/f['width']))+'">')
 REVISION[i]+='\n\n![Revision sketch.]('+token+')'
IMAGES.update(REVIMAGES);REVISION=[re.sub(r'\\n(?=[A-Z#0-9])','\n',s)for s in REVISION]
HEADINGS=[('Which matrix products exist?','How do identities and powers preserve order?'),('When is a matrix singular?','How can zeros and row operations simplify a determinant?'),('How do I undo a matrix?','Why must I transpose the cofactors?'),('Which side should the inverse multiply?','How do I undo a product in order?'),('What do matrix columns mean geometrically?','How do I recognise rotations and reflections?'),('Which coordinates change?','How do determinants control image area?'),('Which transformation happens first?','How do I recover or undo a complete map?'),('Which points stay at their own positions?','How do parameters create a fixed line?'),('Can points move while their line stays?','Which vertical or collapsed cases need another check?'),('Which matrix method does the problem require?','Can I connect algebra and geometry?')]
CONFIG=dict(name='matrices1',edition='v1',prefix='matrices-v1',code='MAT-V1',title='Matrices 1',source=SOURCE,base=BASE,parsed=PARSED,cells=CELLS,stops=STOPS,variants=VARIANTS,checks=CHECKS,hints=HINTS,hint=hint,images=IMAGES,
 ids=['fp1_matrices_operations','fp1_matrices_determinants','fp1_matrices_inverses','fp1_matrices_equations','fp1_matrices_plane_maps','fp1_matrices_stretches_shears','fp1_matrices_composition','fp1_matrices_fixed_points','fp1_matrices_invariants','fp1_matrices_mixed'],
 keys=['operations','determinants','inverses','equations','plane-maps','stretches-shears','composition','fixed-points','invariants','mixed'],descriptions=DESCRIPTIONS,headings=HEADINGS,terms=TERMS,revision=REVISION,
 revisionChecks=['Calculate AB and BA, checking the orders and dot products.','Explain doubling a row versus doubling every entry.','Find a 3 by 3 inverse with the transpose and multiply back.','Solve AX=B and XA=B without reversing factors.','State a full rotation or mirror line and verify an image.','Describe a shear and explain its non-negative area factor.','Track a composite and undo it with the inverse.','Find all fixed points from the two coordinate equations.','Check finite slopes, vertical lines and possible collapse.','Solve a mixed problem with all determinant and geometric conditions.'],
 mistakes=[[HINTS[i],'Retain the determinant restriction and inverse transpose.','Check the complete matrix and its order.']for i in range(10)],prerequisites=['Use exact fractions, linear equations and matrix rows and columns.']+['Use preceding matrix methods with exact entries; keep product order visible.']*9,
 methods=['1. Identify matrix orders and the required result.\n2. Write the matrix equation or coordinate rule.\n3. Show products, cofactor signs and the inverse transpose.\n4. Verify the complete answer and its conditions.']*10)

# Independent checks for every supplied worked-example pathway.
EX={}
for l in PARSED:
 for m in re.finditer(r'^### Worked Example (4\.\d+\.\d+): [^\n]*\n(.*?)(?=^### |\Z)',l['main'],re.M|re.S):EX[m[1]]=m[2]
def claim(tag,expected):
 options=matrices(EX[tag]);assert any(M.shape==expected.shape and all(S.simplify(c)==0 for c in M-expected)for M in options),(tag,expected)
 CHECKS.append('Worked example '+tag+' independently computed matrix agrees with source')
A,B=matrices(EX['4.1.1'])[:2];claim('4.1.1',A*B);claim('4.1.1',B*A)
A,B=matrices(EX['4.1.2'])[:2];claim('4.1.2',A*A);claim('4.1.2',2*A*0-2*B);claim('4.1.2',A*A-2*B+3*I)
A=matrices(EX['4.1.3'])[0];claim('4.1.3',A*A);claim('4.1.3',A**3);claim('4.1.3',A**20)
A=matrices(EX['4.2.1'])[0];verify('WE4.2.1 determinant',A.det(),-29)
A=matrices(EX['4.2.2'])[0];verify('WE4.2.2 determinant',A.det(),k*k-2*k-2)
A=matrices(EX['4.2.3'])[0];verify('WE4.2.3 determinant',A.det(),1)
for tag in ['4.3.1','4.3.2','4.3.3']:
 A=matrices(EX[tag])[0];claim(tag,A.inv());verify(tag+' inverse product',A*A.inv(),S.eye(A.rows))
A,B,C=matrices(EX['4.4.1'])[:3];claim('4.4.1',A.inv()*C*B.inv())
A,B,C=matrices(EX['4.4.2'])[:3];claim('4.4.2',A*B*C);claim('4.4.2',(A*B*C).inv())
A=matrices(EX['4.4.3'])[0];verify('WE4.4.3 identity',A*A-3*A,I);claim('4.4.3',A.inv())
verify('WE4.5.1 exact rotation',rot(60)*rot(-60),I)
A=matrices(EX['4.5.2'])[0];verify('WE4.5.2 reflection recognition',A,reflect(30))
A=matrices(EX['4.5.3'])[0];verify('WE4.5.3 signed rotation',A,rot(225));claim('4.5.3',A.inv())
A=matrices(EX['4.6.1'])[0];verify('WE4.6.1 image area',7*abs(A.det()),42)
claim('4.6.2',S.Matrix([[1,-2],[0,1]]))
A=matrices(EX['4.6.3'])[0];verify('WE4.6.3 fixed line',A*S.Matrix([1,-1]),S.Matrix([1,-1]));verify('WE4.6.3 shear determinant',A.det(),1)
A=matrices(EX['4.6.4'])[0];assert S.solve(A.det()**2-25,k)==[1,11];CHECKS.append('WE4.6.4 both area signs k=1,11')
claim('4.7.1',rot(90)*S.Matrix([[1,1],[0,1]]))
T=S.Matrix([[1,5],[2,1]])*S.Matrix([[1,2],[1,-1]]).inv();claim('4.7.2',T)
A=matrices(EX['4.7.3'])[0];claim('4.7.3',A.inv());verify('WE4.7.3 original area',S.Rational(9,2)/abs(A.det()),S.Rational(3,2))
A=matrices(EX['4.8.1'])[0];verify('WE4.8.1 fixed line',A*S.Matrix([1,1]),S.Matrix([1,1]))
A=matrices(EX['4.8.2'])[0];assert (A-I).det()!=0;CHECKS.append('WE4.8.2 origin only')
A=matrices(EX['4.8.3'])[0];verify('WE4.8.3 parameter condition',(A-I).det(),3*(k-3));verify('WE4.8.3 fixed line',A.subs(k,3)*S.Matrix([1,-1]),S.Matrix([1,-1]))
for tag in ['4.9.1','4.9.2']:invariantfields(matrices(EX[tag])[0]);CHECKS.append('WE'+tag+' directions and vertical case checked')
A=matrices(EX['4.9.3'])[0];h=S.symbols('h');image=A*S.Matrix([x,x+h]);verify('WE4.9.3 all parallel lines',image[1]-image[0],h);verify('WE4.9.3 fixed vertical axis',A*S.Matrix([0,y]),S.Matrix([0,y]))
A=matrices(EX['4.10.1'])[0];verify('WE4.10.1 singular condition',A.det(),6-k);claim('4.10.1',A.subs(k,2).inv());verify('WE4.10.1 area',9*abs(A.subs(k,2).det()),36)
A=matrices(EX['4.10.2'])[0];verify('WE4.10.2 identity',A*A-A,2*I);claim('4.10.2',A.inv());claim('4.10.2',I+A.inv())
T=S.Matrix([[k,-1],[1,0]]);verify('WE4.10.3 parameter',(T-I).det(),2-k);claim('4.10.3',T.subs(k,2).inv());verify('WE4.10.3 inverse order',rot(-90)*S.Matrix([[1,-2],[0,1]]),T.subs(k,2).inv())
assert len(EX)==31

if __name__=='__main__':
 report=build(CONFIG);report['sourceErrata']=ERRATA;report['diagrams']=DIAGRAMS;writejson('matrices1-learning-v1-verification.json',report)
