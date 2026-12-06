"""Owner Matrices 2 v2: retain the full manuscript and immutable examination bank."""
import fp1_owner_learning as H
from fp1_owner_learning import *
from sympy.parsing.sympy_parser import parse_expr,standard_transformations,implicit_multiplication_application
H.OUT=ROOT/'content/original/9231-fp2';OUT=H.OUT
SOURCE=OUT/'matrices2-source-v2.md';BASE=json.loads((OUT/'matrices2-v1.0.1.json').read_text(encoding='utf8'))
raw=SOURCE.read_text(encoding='utf-8-sig');text=re.sub(r'\{width=\d+%\}','',raw)
PARSED=parse_review_source(text,2)
x,y,z,a,b,c,k,p,q,m,n,t,l=S.symbols('x y z a b c k p q m n t l',real=True)
CELLS={};STOPS={};VARIANTS={};CHECKS=[];ERRATA=[]
def verify(tag,left,right):
 assert S.simplify(left-right)==(S.zeros(*left.shape)if isinstance(left,S.MatrixBase)else 0),(tag,left,right)
 CHECKS.append(tag)
def texexpr(raw):
 raw=raw.strip()
 def arg(text,at):
  while text[at].isspace():at+=1
  if text[at]!='{':return text[at],at+1
  depth=1;j=at+1
  while depth:
   if text[j]=='{':depth+=1
   elif text[j]=='}':depth-=1
   j+=1
  return text[at+1:j-1],j
 for command in ['dfrac','tfrac','frac']:
  while '\\'+command in raw:
   found=re.search(r'\\'+command,raw);aa,j=arg(raw,found.end());bb,end=arg(raw,j);raw=raw[:found.start()]+'(('+str(texexpr(aa))+')/('+str(texexpr(bb))+'))'+raw[end:]
 raw=raw.replace('{','(').replace('}',')').replace('^','**').replace(r'\cdot','*').replace(r'\,','')
 return parse_expr(raw,local_dict={str(v):v for v in [x,y,z,a,b,c,k,p,q,m,n,t,l]},transformations=standard_transformations+(implicit_multiplication_application,))
def matrices(raw):
 result=[]
 for match in re.finditer(r'\\begin\{pmatrix\}(.*?)\\end\{pmatrix\}',raw,re.S):
  try:M=S.Matrix([[texexpr(cell)for cell in row.split('&')]for row in re.split(r'\\\\',match[1])])
  except Exception:continue
  prefix=raw[max(0,match.start()-65):match.start()].strip();coefficient=re.search(r'(-?\s*\\(?:d|t)?frac\s*(?:\{[^{}]+\}|[0-9])\s*(?:\{[^{}]+\}|[0-9]))$',prefix)
  if coefficient:M=texexpr(coefficient[1])*M
  result.append(M)
 return result
def entries(M):return ';'.join(','.join(val(v)for v in M.row(i))for i in range(M.rows))
def characteristic(A):
 polynomial=A.charpoly();return polynomial.as_expr().subs(polynomial.gen,t)
def N(key,label,value):return number(key,label,value)
def M(key,label,value,**kw):
 value=S.Matrix(value);variables=sorted(set().union(*(v.free_symbols for v in value)),key=str);assert len(variables)<=1
 return field(key,label,entries(value),'matrix',rows=value.rows,columns=value.cols,**({'variables':[str(variables[0])]}if variables else{}),**kw)
def V(key,label,value):return M(key,label,S.Matrix(value),vectorMode='direction')
def P(key,label,value,var='t'):return poly(key,label,value,var)
def I(key,label,values,var=None):return field(key,label,values,'set',**({'variables':[var]}if var else{}))
def C(key,label,correct,others):
 opts=[correct,*others];shift=sum(map(ord,key+label))%len(opts);opts=opts[shift:]+opts[:shift]
 return choice(key,label,chr(65+opts.index(correct)),{chr(65+i):v for i,v in enumerate(opts)})
def why(correct,others):return C('reason','Reason for the conclusion',correct,others)
def point(key,label,values):return M(key,label,S.Matrix(values))
def line(key,label,anchor,direction):return M(key,label,S.Matrix.hstack(S.Matrix(anchor),S.Matrix(direction)),geometry='line')
def plane(key,label,anchor,u,v):return M(key,label,S.Matrix.hstack(S.Matrix(anchor),S.Matrix(u),S.Matrix(v)),geometry='plane')
def put(i,j,fields):assert(i,j)not in CELLS;CELLS[i,j]=fields
def source(i,j):return PARSED[i-1]['yt'][int(j[2:])]['prompt']if isinstance(j,str)and j.startswith('yt')else PARSED[i-1]['practice'][j]['prompt']
def matrix_at(i,j,index=0):return matrices(source(i,j))[index]
def eigens(A,tag):
 result=[]
 for j,(value,multiplicity,vectors)in enumerate(sorted(A.eigenvects(),key=lambda row:row[0]),1):
  assert multiplicity==1 and len(vectors)==1 and value.is_real
  vec=vectors[0];scale=S.ilcm(*[S.denom(v)for v in vec]);vec=vec*scale
  verify(tag+' eigenvector '+str(value),A*vec,value*vec)
  result.extend([N('lambda'+str(j),'Eigenvalue '+str(j)+' (in increasing order)',value),V('vector'+str(j),'Non-zero eigenvector for eigenvalue '+str(value),vec)])
 return result
# 2.1: systems are checked as full columns and as reversible reasoning.
put(1,'yt1',[M('coefficients','Coefficient matrix with columns x, y, z',[[2,1,0],[1,0,1],[0,1,1]]),point('solution','Solution column (x, y, z)',[2,3,2])])
put(1,'yt2',[N('p','Value of p',0),N('q','Value of q',-5),N('r','Value of r',4)])
for j,A0,b0 in [(1,[[1,2,1],[1,-1,2],[2,1,-1]],[9,2,3]),(4,[[1,1,0],[0,1,1],[2,0,-1]],[4,6,0]),(5,[[1,1,1],[2,1,0],[1,-1,1]],[3,4,1])]:
 A0=S.Matrix(A0);v=A0.inv()*S.Matrix(b0);verify('2.1-P'+str(j)+' solution',A0*v,S.Matrix(b0));put(1,j,[point('solution','Unique solution column (x, y, z)',v)])
put(1,2,[why('Subtracting the same multiple of row one reverses the operation.',['An added row always changes the solution set.','Only the coefficients need to be updated.'])])
put(1,3,[C('count','Can there be a second distinct solution?','No; the non-zero determinant makes the matrix invertible.',['Yes; an invertible matrix may have a free variable.','The determinant alone never proves uniqueness.'])])
put(1,6,[point('solution','Unique solution column (x, y, z)',[1,2,1]),N('free','Number of free variables',0)])
A0=matrix_at(1,7);v=A0.inv()*S.Matrix([5,7,6]);verify('2.1-P7 solution',A0*v,S.Matrix([5,7,6]));put(1,7,[N('det','Determinant',A0.det()),point('solution','Unique solution column (x, y, z)',v)])
STOPS[1]=[why('The right product is not defined: a three-by-one column cannot premultiply a three-by-three inverse.',['Matrix multiplication is commutative.','The inverse should multiply the constant column on the left twice.'])]
# 2.2: equivalent affine lines and planes are accepted, with independent directions.
put(2,'yt1',[line('line','Solution line: anchor column then direction column',[5,0,4],[-1,1,-1])])
put(2,'yt2',[C('consistent','Is the system consistent?','No: two proportional left sides demand incompatible constants.',['Yes: a zero determinant guarantees infinitely many solutions.','Yes: the third equation removes the contradiction.'])])
put(2,1,[plane('plane','Solution plane: anchor then two independent direction columns',[1,0,0],[-1,1,0],[1,0,1])])
put(2,2,[N('difference','Value forced for x minus z by the first two equations',1),why('The third equation contradicts that forced value, while no normals are proportional.',['All inconsistent systems consist of three parallel planes.','A contradiction can be ignored when the determinant vanishes.'])])
put(2,3,[point('point','Unique common point column',[3,2,4]),N('free','Number of free variables',0)])
put(2,4,[N('dimension','Dimension of the required common set',1),why('Two independent plane constraints determine a line; a distinct dependent third plane contains it.',['Three independent constraints always leave a line.','Three identical equations describe three distinct planes.'])])
put(2,5,[N('c','Value of c',6),line('line','Complete common line: anchor then direction',[2,0,2],[1,1,-2])])
put(2,6,[N('multiple','Multiple of the first equation giving the second',2),line('line','Complete common line: anchor then direction',[2,1,0],[0,1,1])])
put(2,7,[N('det','Determinant of your parallel-plane coefficient matrix',0),why('Proportional normals and incompatible constants give distinct parallel planes.',['Identical equations describe distinct parallel planes.','Non-proportional normals describe parallel planes.'])])
STOPS[2]=[C('conclusion','Does a zero determinant prove inconsistency?','No; check the augmented system for a contradiction.',['Yes; no singular system has a solution.','No; it always proves an entire solution plane.'])]
# 2.3: parameter cases keep their original consistency tests.
put(3,'yt1',[N('p','Parameter p',1),line('line','Common line at the exceptional value',[4,0,2],[-1,1,0])])
put(3,'yt2',[N('k','Parameter k',2),N('m','Parameter m',11),line('line','Common line in the consistent singular case',[3,1,0],[0,-1,1])])
put(3,1,[I('unique','k-values giving a unique solution','(-inf,1)U(1,inf)','k'),C('exception','What happens at the exceptional value?','No solution: the reduced equation becomes zero equals four.',['Infinitely many solutions.','The same unique solution.'])])
put(3,2,[N('p','Parameter p',1),N('q','Parameter q',5),line('line','Common line in the consistent singular case',[2,0,3],[-1,1,-1])])
A0=matrix_at(3,3);put(3,3,[P('det','Determinant as a polynomial in a',S.factor(A0.det()),'a'),I('unique','a-values giving uniqueness for every right side','(-inf,1)U(1,inf)','a')])
put(3,4,[plane('plane','Complete solution plane: anchor then two directions',[3,0,0],[-1,1,0],[-1,0,1])])
put(3,5,[I('unique','k-values giving a unique solution','(-inf,-2)U(-2,2)U(2,inf)','k'),point('point','Unique solution in that case',[0,0,1]),line('minus','Common line when k is minus two',[0,0,1],[1,-1,0]),line('plus','Common line when k is two',[1,0,0],[-1,0,1])])
put(3,6,[I('unique','a-values giving a unique solution','(-inf,1)U(1,2)U(2,inf)','a'),N('b','Required b when a is one',2),line('lineOne','Common line when a is one and consistent',[2,0,0],[-1,0,1]),P('x0','When a is two and y is zero: x in terms of b',4-b,'b'),P('z0','When a is two: z in terms of b',b-2,'b')])
put(3,7,[N('c','Required parameter c',2),line('line','Complete common line',[-3,2,0],[-1,-1,1])])
STOPS[3]=[C('divide','Can you always conclude z is zero?','No; at a equals two the equation imposes no restriction.',['Yes; any product equal to zero has both factors zero.','No; z must instead equal two.'])]
# 2.4: complete eigendirections, with nonzero multiples accepted.
put(4,'yt1',eigens(matrix_at(4,'yt1'),'2.4-Y1'))
put(4,'yt2',[N('p','Value of p',3),N('lambda','Corresponding eigenvalue',5)])
put(4,1,[P('characteristic','Monic characteristic polynomial in t',t*t-3*t-4)]+eigens(matrix_at(4,1),'2.4-P1'))
put(4,2,[point('image','Actual image column of the proposed vector',[4,-4]),C('verdict','Is the claim correct?','No; the actual image is not proportional to the proposed vector.',['Yes; every non-zero image gives an eigenvector.','Yes; a repeated sign is enough.'])])
put(4,3,[N('a','Value of a',2),V('vector','Non-zero eigenvector for eigenvalue four',[1,2])])
put(4,4,eigens(matrix_at(4,4),'2.4-P4'))
put(4,5,[N('det','Determinant',0),why('A nonzero vector in the kernel makes the matrix singular.',['Zero cannot be an eigenvalue.','Every vector in a kernel is forbidden.'])])
put(4,6,[P('characteristic','Monic characteristic polynomial in t',t*t-5*t+6)]+eigens(matrix_at(4,6),'2.4-P6'))
put(4,7,[N('a','Value of a',2),N('b','Value of b',5),N('other','Other eigenvalue',4),V('vector','Non-zero eigenvector for the other eigenvalue',[1,1])])
STOPS[4]=[C('multiple','Is the proposed nonzero multiple also an eigenvector?','Yes; linearity preserves the same eigenvalue.',['No; eigenvectors must have length one.','No; negative multiples are forbidden.'])]

# 2.5: each complete eigenvector is independently verified by multiplication.
put(5,'yt1',eigens(matrix_at(5,'yt1'),'2.5-Y1'))
A0=matrix_at(5,'yt2');vec=S.Matrix([2,-2,-1]);verify('2.5-Y2',A0*vec,2*vec);put(5,'yt2',[V('vector','Non-zero eigenvector for eigenvalue two',vec)])
for j in [1,2,3,6]:put(5,j,eigens(matrix_at(5,j),'2.5-P'+str(j)))
put(5,4,[V('vector','Non-zero eigenvector for eigenvalue five',[1,0,3]),point('image','Image of the representative column (1, 0, 3)',[5,0,15])])
put(5,5,[N('det','Determinant',8),why('Zero is not an eigenvalue, so the determinant is non-zero.',['The determinant equals the sum of eigenvalues.','Every characteristic polynomial guarantees invertibility.'])])
put(5,7,[C('exists','Does any real p make the claim true?','No; the first two coordinates require different eigenvalues.',['Yes; set p equal to zero.','Yes; choose p to match the third coordinate only.'])])
A0=matrix_at(5,8).subs({p:-3,q:-2});put(5,8,[N('p','Value of p',-3),N('q','Value of q',-2)]+eigens(A0,'2.5-P8'))
STOPS[5]=[why('The eigendirection may force z to be zero, so choose a component that can be non-zero.',['Every eigenvector must end in one.','Every component must be non-zero.'])]
# 2.6: proofs are checked by named identities, retaining the complete written derivation.
put(6,'yt1',[N('first','Eigenvalue corresponding to minus two',1),N('second','Eigenvalue corresponding to three',11)])
put(6,'yt2',[P('factor','Eigenvalue multiplier in t, where t is lambda',t**3),why('Apply the defining equation three times and use linearity.',['Cube each entry of the matrix.','Assume all matrices commute.'])])
put(6,1,[N('first','Eigenvalue corresponding to four',-S.Rational(1,4)),N('second','Eigenvalue corresponding to minus one',-4)])
put(6,2,[N('c','Value of c',-2)])
put(6,3,[I('values','Complete transformed eigenvalue set','0,8'),N('nonzero','Non-zero transformed eigenvalue',8),N('zero','Number of independent eigendirections mapped to zero',2)])
put(6,4,[P('plus','Multiplier for A plus I, using t for lambda',t+1),P('minus','Multiplier for A minus I, using t for lambda',t-1)])
put(6,5,[I('values','All possible real eigenvalues of A','-3,3')])
put(6,6,[N('square','Eigenvalue of the squared difference',25),N('combination','Eigenvalue of two AB plus A minus B',-7)])
put(6,7,[N('first','First paired transformed eigenvalue',7),N('second','Second paired transformed eigenvalue',2),N('third','Third paired transformed eigenvalue',20),I('singular','c-values giving a singular matrix','2,7,20','c')])
put(6,8,[field('formula','Multiplier in t, where t is the non-zero original eigenvalue','t+1/t','expression',variables=['t']),I('values','All possible original eigenvalues','1/2,2')])
STOPS[6]=[C('inverse','Can an inverse-eigenvalue rule be used at lambda equals zero?','No; the matrix is singular and its inverse does not exist.',['Yes; define the reciprocal as zero.','Yes; an eigenvalue never controls invertibility.'])]
# 2.7: ordered eigendirections fix the diagonal order but allow every nonzero column scaling.
put(7,'yt1',eigens(matrix_at(7,'yt1'),'2.7-Y1'))
Q=S.Matrix([[1,1],[0,2]]);D=S.diag(3,5);put(7,'yt2',[M('matrix','Reconstructed matrix A',Q*D*Q.inv())])
put(7,1,eigens(matrix_at(7,1),'2.7-P1')+[C('inverse','How must your inverse be checked?',r'$QQ^{-1}=Q^{-1}Q=I$',[r'$QQ^{-1}=O$',r'$Q^{-1}=Q$ for every choice of columns.'])])
put(7,2,eigens(matrix_at(7,2),'2.7-P2'))
put(7,3,[N('first','First diagonal entry matching the first supplied column',3),N('second','Second diagonal entry matching the second supplied column',1)])
Q=S.Matrix([[1,1],[1,-1]]);put(7,4,[M('matrix','Reconstructed matrix A',Q*S.diag(4,-2)*Q.inv())])
put(7,5,[C('identity','Identity obtained by multiplying on the right by Q',r'$AQ=QD$',[r'$QA=DQ$',r'$AQ=Q^{-1}D$']),why('Compare corresponding columns of that identity.',['Compare unrelated columns in different positions.','An invertible matrix must have identical columns.'])])
A0=matrix_at(7,6);fs=eigens(A0,'2.7-P6');put(7,6,fs+[M('diagonal','Diagonal E matching eigenvectors for A eigenvalues 1, 3, 4',S.diag(1,9,16))])
Q=S.Matrix([[1,1,1],[0,1,1],[0,0,1]]);A0=Q*S.diag(-1,2,4)*Q.inv();verify('2.7-P7 last eigenpair',A0*S.ones(3,1),4*S.ones(3,1));put(7,7,[M('matrix','Reconstructed matrix A',A0)])
for f in CELLS[7,6]:
 if f['key'].startswith('lambda'):f['label']='Original A: '+f['label'].lower()
STOPS[7]=[C('swap','What must accompany swapped eigenvector columns?','Swap the corresponding diagonal entries as well.',['Leave the diagonal entries unchanged.','Replace both eigenvalues by their reciprocals.'])]
# 2.8: general n formulae remain fully worked; check their structure and exact applications.
A0=matrix_at(8,'yt1');put(8,'yt1',[M('power','Matrix A to the fourth power',A0**4)])
A0=matrix_at(8,'yt2');put(8,'yt2',[N('lower','Smaller eigenvalue of the inverse',S.Rational(1,4)),N('upper','Larger eigenvalue of the inverse',S.Rational(1,2)),M('inverse','Inverse matrix',A0.inv())])
put(8,1,[C('formula','Complete general power',r'$\begin{pmatrix}1&3^n-1\\0&3^n\end{pmatrix}$',[r'$\begin{pmatrix}1&2n\\0&3^n\end{pmatrix}$',r'$\begin{pmatrix}1&3^n\\0&3^n-1\end{pmatrix}$']),N('zero','Upper-right entry when n equals zero',0)])
put(8,2,[N('n','Smallest positive integer n',5)])
Q=S.Matrix([[1,1],[1,-1]]);put(8,3,[M('power','Matrix A to the sixth power',Q*S.diag(2**6,(-1)**6)*Q.inv())])
put(8,4,[C('formula','Complete general power',r'$\begin{pmatrix}2^n&3^n-2^n&0\\0&3^n&0\\0&0&5^n\end{pmatrix}$',[r'$\begin{pmatrix}2^n&n&0\\0&3^n&0\\0&0&5^n\end{pmatrix}$',r'$\begin{pmatrix}2^n&3^n+2^n&0\\0&3^n&0\\0&0&5^n\end{pmatrix}$']),N('entry','Entry in row one column two at n equals four',65)])
put(8,5,[N('e','Coefficient of e',162),N('f','Coefficient of f',-16)])
A0=matrix_at(8,6);put(8,6,eigens(A0,'2.8-P6')+[C('formula','Complete general shifted power',r'$\frac12\begin{pmatrix}3^n+1&3^n-1\\3^n-1&3^n+1\end{pmatrix}$',[r'$\frac12\begin{pmatrix}4^n+2^n&4^n-2^n\\4^n-2^n&4^n+2^n\end{pmatrix}$',r'$\begin{pmatrix}3^n&1\\1&3^n\end{pmatrix}$']),M('power','Shifted matrix to the fourth power',(A0-S.eye(2))**4)])
put(8,7,[M('d','Original diagonal D in the given column order',S.diag(1,2,5)),M('e','Transformed diagonal E in the same order',S.diag(-8,1,10648)),C('inverse','Does the inverse of A minus two I exist?','No; the shifted matrix has a zero eigenvalue.',['Yes; the original A is invertible.','Yes; cubing makes every eigenvalue non-zero.'])])
STOPS[8]=[why('Only adjacent inverse factors cancel; matrices cannot generally be reordered.',['All matrix powers distribute over arbitrary products.','Q and D always commute.'])]
# 2.9: encode matrix identities as polynomials with the displayed dummy variable t.
put(9,'yt1',[P('inverse','Polynomial p(t) such that the inverse is p(A)',(5-t)/6)])
put(9,'yt2',[N('a','Coefficient of A in its cube',7),N('i','Coefficient of I in its cube',-6)])
A0=matrix_at(9,1);put(9,1,[P('polynomial','Monic characteristic polynomial in t',characteristic(A0)),M('inverse','Inverse matrix',A0.inv())])
put(9,2,[P('inverse','Polynomial p(t) such that the inverse is p(A)',(t*t-6*t+11)/6)])
put(9,3,[P('cube','Polynomial in t giving B cubed, with t standing for B',21*t-20),P('fourth','Polynomial in t giving B to the fourth power',85*t-84)])
put(9,4,[why('The identity has no nonzero constant term and alone does not establish invertibility.',['Every matrix satisfying the identity is singular.','Any zero constant term can be divided out.'])])
put(9,5,[P('polynomial','Monic characteristic polynomial in t',(t-1)*(t-2)*(t-5)),P('cube','Polynomial of degree at most two giving A cubed',8*t*t-17*t+10)])
put(9,6,[P('inverse','Polynomial giving the inverse of M',(-t*t+4*t+1)/4),N('a','Coefficient a in the fourth power',17),N('b','Coefficient b in the fourth power',0),N('c','Coefficient c in the fourth power',-16)])
A0=matrix_at(9,7);put(9,7,[P('polynomial','Monic characteristic polynomial in t',characteristic(A0)),N('p','Coefficient p of A',7),N('q','Coefficient q of I',-8)])
STOPS[9]=[C('identity','Correct matrix identity',r'$A^2-7A+10I=O$',[r'$A^2-7A+10=0$',r'$A^2-7A+10O=I$'])]
# 2.10: complete prompts remain visible; each checked result belongs to its named part.
Q=S.Matrix([[1,1],[1,-1]]);A0=Q*S.diag(2,3)*Q.inv();put(10,'yt1',[M('matrix','Reconstructed A',A0),M('cube','Matrix A cubed',A0**3)])
put(10,'yt2',[N('k','Parameter k',2),N('m','Parameter m',7),line('line','Complete common line',[2,1,0],[-1,0,1])])
A0=matrix_at(10,1);put(10,1,eigens(A0,'2.10-P1')+[C('power','Complete general power',r'$\begin{pmatrix}\frac{1+3^n}{2}&\frac{3^n-1}{2}&0\\\frac{3^n-1}{2}&\frac{1+3^n}{2}&0\\0&0&5^n\end{pmatrix}$',[r'$\begin{pmatrix}1&3^n-1&0\\0&3^n&0\\0&0&5^n\end{pmatrix}$',r'$\begin{pmatrix}2^n&1&0\\1&2^n&0\\0&0&5^n\end{pmatrix}$'])])
A0=matrix_at(10,2);put(10,2,eigens(A0,'2.10-P2')+[N('first','Inverse eigenvalue corresponding to original three',S.Rational(1,3)),N('second','Inverse eigenvalue corresponding to original seven',S.Rational(1,7))])
put(10,3,[I('unique','p-values giving a unique solution','(-inf,3)U(3,inf)','p'),N('p','p for infinitely many solutions',3),N('q','q for infinitely many solutions',10),line('line','Complete common line in that case',[2,2,0],[0,-1,1]),C('geometry','Geometry in the inconsistent case','Three planes with parallel distinct pairwise intersection lines.',['Three identical planes.','Three mutually parallel planes.'])])
put(10,4,[P('cube','Polynomial giving A cubed',13*t-12),P('inverse','Polynomial giving the inverse',(4-t)/3)])
put(10,5,[N('p','Value of p',2)]+eigens(S.Matrix([[2,1],[2,3]]),'2.10-P5'))
A0=matrix_at(10,6);put(10,6,[P('identity','Characteristic polynomial in t',t*t-4*t+3),M('inverse','Inverse matrix',A0.inv()),N('first','Transformed eigenvalue corresponding to original three',6),N('second','Transformed eigenvalue corresponding to original one',0)])
put(10,7,[P('multiplier','Eigenvalue multiplier in t',t*t+1),N('u','Coefficient of u in the transformed vector',128),N('v','Coefficient of v in the transformed vector',-486)])
A0=matrix_at(10,8);put(10,8,[P('polynomial','Monic characteristic polynomial in t',characteristic(A0)),P('cube','Polynomial of degree at most two giving A cubed',11*t*t-38*t+40)])
Q=S.Matrix([[1,1],[1,-1]]);D=S.diag(0,14641);put(10,9,[N('first','Eigenvalue of A plus two B on u',0),N('second','Eigenvalue of A plus two B on v',11),M('diagonal','Diagonal D for the fourth power, in u then v order',D),M('power','Actual fourth-power matrix',Q*D*Q.inv()),N('det','Determinant of the resulting matrix',0)])
put(10,10,[P('det','Determinant in k',(k-2)*(k-1),'k'),I('unique','k-values giving a unique solution','(-inf,1)U(1,2)U(2,inf)','k'),N('m','Required m when k is one',3),line('line','Common line when k is one and consistent',[3,0,0],[-1,0,1]),P('anchorX','When k is two, choose y zero: anchor x in terms of m',6-m,'m'),P('anchorZ','Anchor z in terms of m',m-3,'m'),V('direction','Common-line direction at k equals two',[-1,1,0])])
A0=matrix_at(10,11);put(10,11,[P('polynomial','Monic characteristic polynomial in t',characteristic(A0))]+eigens(A0,'2.10-P11')+[M('diagonal','Diagonal E for the shifted cube, with eigenvalues in increasing original order',S.diag(0,1,27)),C('invertible','Is A minus I invertible?','No; the shifted matrix has a zero eigenvalue.',['Yes; A itself is invertible.','Yes; cubing a matrix repairs singularity.'])])
A0=matrix_at(10,12);put(10,12,[P('polynomial','Monic characteristic polynomial in t',characteristic(A0)),M('inverse','Inverse matrix',A0.inv()),N('a','Coefficient a of C in the shifted cube',7),N('b','Coefficient b of I in the shifted cube',-8)])
STOPS[10]=[C('method','Which method answers the command hence?',r'Use $p(A)=O$ and justify multiplication by $A^{-1}$.',[r'Ignore the identity and calculate cofactors only.',r'Invert every entry separately.'])]
# Explicit notes explain the limits of automatic marking on constructions and proofs.
for i,j in [(2,4),(2,7)]:
 PARSED[i-1]['practice'][j]['prompt']+='\n\nWrite your own construction and justify it on paper. The fields check the required geometric criteria; compare your actual equations with the model solution.'
for i in [4,5,7,10]:
 for key,fs in list(CELLS.items()):
  if key[0]!=i or not any(f.get('vectorMode')for f in fs):continue
  item=PARSED[i-1]['yt'][int(key[1][2:])]if isinstance(key[1],str)else PARSED[i-1]['practice'][key[1]]
  item['prompt']+='\n\nFor the checks, list eigenvalues in increasing order where requested and give a non-zero eigenvector for each named value. Any non-zero scalar multiple is accepted. Show the determinant and any requested diagonalisation or inverse working on paper.'

# Native geometry stays SVG. Pure calculations and decision flows are live HTML/KaTeX.
DIAGRAMS=json.loads((OUT/'matrices2-owner-verification-v2.json').read_text(encoding='utf8'));IMAGES={}
source_alts={m[2]:m[1]for m in re.finditer(r'!\[([^\]]+)\]\(([^)]+\.svg)\)',raw)}
for row in DIAGRAMS['illustrations']:
 IMAGES[row['source']]=''.join(para('<img src="'+f['src']+'" alt="'+html.escape(source_alts[row['source']],quote=True)+'" width="'+str(round(f['width']))+'" height="'+str(round(f['height']))+'">')for f in row['files'])
FORMULA_DIAGRAMS={
'row_reduction':r'''Record each equivalent augmented matrix:
$$\left(\begin{array}{ccc|c}1&1&1&6\\2&-1&1&3\\1&2&-1&2\end{array}\right)
\longrightarrow\left(\begin{array}{ccc|c}1&1&1&6\\0&-3&-1&-9\\0&1&-2&-4\end{array}\right)
\longrightarrow\left(\begin{array}{ccc|c}1&1&1&6\\0&1&-2&-4\\0&0&-7&-21\end{array}\right).$$
Back-substitute to obtain $z=3$, $y=2$ and $x=1$.''',
'parameter_flow':r'''1. Find $\det A(k)$.
2. If it is non-zero, state that the solution is unique.
3. At every exceptional value, substitute back into the augmented equations.
4. A contradiction gives no solution; otherwise count free variables and state the complete line or plane.''',
'column_matching':r'''Match the columns explicitly:
$$Q=(\mathbf e_1\ \mathbf e_2\ \mathbf e_3),\qquad D=\operatorname{diag}(\lambda_1,\lambda_2,\lambda_3).$$
$$AQ=(\lambda_1\mathbf e_1\ \lambda_2\mathbf e_2\ \lambda_3\mathbf e_3)=QD.$$
The position of each eigenvalue must match the position of its eigenvector.''',
'diagonal_flow':r'''Find the characteristic roots, then the corresponding non-zero vectors. Build $Q$ from the columns and $D$ from the matching eigenvalues. Verify $AQ=QD$ before calculating
$$A=QDQ^{-1},\qquad A^n=QD^nQ^{-1}.$$''',
'power_cancel':r'''Only neighbouring factors cancel:
$$A^2=(QDQ^{-1})(QDQ^{-1})=QD(Q^{-1}Q)DQ^{-1}=QD^2Q^{-1}.$$
Induction gives $A^n=QD^nQ^{-1}$. This does not require, and does not permit, arbitrary reordering.''',
'characteristic_flow':r'''First calculate the scalar polynomial, then use the matrix identity:
$$p(t)=t^3+bt^2+ct+d,\qquad A^3+bA^2+cA+dI=O.$$
For reducing powers, use $A^3=-bA^2-cA-dI$. If $d\ne0$, the matrix is invertible and
$$A^{-1}=-\frac{A^2+bA+cI}{d}.$$'''}
for name,value in FORMULA_DIAGRAMS.items():IMAGES['diagrams/'+name+'.svg']=md(value)
IMAGES['diagrams/row_cross.svg']+=md(r'''For independent rows $\mathbf r_1,\mathbf r_2$ of $A-\lambda I$,
$$\mathbf r_1\cdot\mathbf e=0,\quad\mathbf r_2\cdot\mathbf e=0,\quad
\mathbf e\parallel\mathbf r_1\times\mathbf r_2.$$
Choose a non-zero cross product and verify the remaining row.''')
def fresh(i,j,v,prompt,fields,solution,hint):
 if re.search(r'prove|show that',prompt,re.I)and'justify'not in prompt.lower():prompt+=' Justify each step.'
 VARIANTS[i,j,v]=dict(prompt=prompt,fields=fields,solution=solution,hint=hint)
def mt(A):return S.latex(S.Matrix(A),mat_delim='(',mat_str='matrix').replace(r'\left[',r'\left(').replace(r'\right]',r'\right)')
for v in [0,1]:
 A0=S.Matrix([[[1,1,0],[0,1,1],[1,0,1]],[[1,2,0],[0,1,1],[1,0,1]]][v]);sol=S.Matrix([[2,1,3],[1,2,-1]][v]);rhs=A0*sol
 fresh(1,1,v,'Solve $'+mt(A0)+r'\mathbf x='+mt(rhs)+'$ by a matrix method. Verify all three equations.',
 [N('det','Determinant',A0.det()),point('solution','Solution column (x, y, z)',sol)],
 'The determinant is $'+tex(A0.det())+r'\ne0$, so the solution is unique. Eliminate using the unchanged augmented column, or premultiply by the inverse. This gives $\mathbf x='+mt(sol)+'$. Multiplying the original matrix by this column gives $'+mt(rhs)+'$, confirming every equation.',
 'Keep the constants with their rows and check the original equations.')
 A0=S.Matrix([[2,1,0],[1,-1,2],[0,2,1]]);sol=S.Matrix([[1,-2,2],[-2,1,3]][v]);rhs=A0*sol
 fresh(1,2,v,r'Find $p,q,r$ if $\mathbf x='+mt(sol)+'$ satisfies $'+mt(A0)+r'\mathbf x=(p,q,r)^T$. Show the row products.',
 [N('p','Value of p',rhs[0]),N('q','Value of q',rhs[1]),N('r','Value of r',rhs[2])],
 'Multiply each coefficient row by the column: $p='+tex(2*sol[0]+sol[1])+'$, $q='+tex(sol[0]-sol[1]+2*sol[2])+'$, and $r='+tex(2*sol[1]+sol[2])+'$. These are ordered row products, not entrywise multiplication.',
 'A row of coefficients acts on the entire unknown column.')
 sol=S.Matrix([[1,2,-1],[2,-1,3]][v]);A0=S.Matrix([[1,2,-1],[0,1,2],[0,0,3]]);rhs=A0*sol
 fresh(1,3,v,'A reduced system has augmented matrix $'+r'\left('+r'\begin{array}{ccc|c}'+''.join('&'.join(val(x)for x in list(A0.row(r))+[rhs[r]])+(r'\\'if r<2 else'')for r in range(3))+r'\end{array}\right)'+r'$. Solve without further elimination and justify uniqueness.',
 [point('solution','Solution column (x, y, z)',sol),N('free','Number of free variables',0)],
 'The last row gives $z='+tex(sol[2])+'$. Back-substitute in row two for $y='+tex(sol[1])+'$, then row one for $x='+tex(sol[0])+'$. All three pivots are non-zero, so there is no free variable and the solution is unique.',
 'Start with the last pivot and work upwards.')
 aa,bb=[(7,5),(4,6)][v];anchor=[aa,0,bb];direction=[-1,1,-1]
 fresh(2,1,v,'Solve and interpret the planes $x+y='+str(aa)+'$, $y+z='+str(bb)+'$, $x+2y+z='+str(aa+bb)+'$.',
 [line('line','Complete common line: anchor then direction',anchor,direction)],
 'The third equation is the sum of the first two, so it adds no restriction. Set $y=t$. Then $x='+str(aa)+'-t$ and $z='+str(bb)+'-t$. The complete common set is the line with anchor $'+mt(anchor)+'$ and direction $'+mt(direction)+'$.',
 'Check whether the third equation is an exact sum before finding an inverse.')
 aa,bb=[(6,2),(5,3)][v];forced=aa-bb
 fresh(2,2,v,'Show that $x+y='+str(aa)+'$, $y+z='+str(bb)+'$, $x-z='+str(forced+1)+'$ has no solution. Are any of the three planes parallel?',
 [N('forced','Value of x minus z forced by the first two equations',forced),C('parallel','Do any two plane normals have proportional directions?','No.',['Yes; all three are parallel.','Yes; exactly two are parallel.'])],
 'Subtract the second equation from the first: $x-z='+str(forced)+'$, contradicting '+str(forced+1)+'. The normals $(1,1,0)$, $(0,1,1)$ and $(1,0,-1)$ are pairwise non-proportional. Thus there is no common point although no pair is parallel.',
 'Distinguish inconsistency from parallelism of every plane.')
 cc=4+v
 fresh(2,3,v,'Solve $2x-y+z='+str(cc)+'$, $4x-2y+2z='+str(2*cc)+'$, $-2x+y-z='+str(-cc)+'$. State the complete geometry.',
 [plane('plane','Solution plane: anchor then two independent directions',[S.Rational(cc,2),0,0],[1,2,0],[0,1,1])],
 'The last two equations are scalar multiples of the first. Let $x='+tex(S.Rational(cc,2))+'+s$ and $z=t$. The first equation gives $y=2s+t$. This describes the whole plane, with two independent direction columns; the three original planes coincide.',
 'One independent constraint leaves two free parameters.')
 rr,ss=[(2,4),(-1,3)][v];cc=3+v
 fresh(3,1,v,'A system reduces to $x+y+z='+str(cc)+'$, $(k-('+str(rr)+'))y=0$, $(k-('+str(ss)+'))z=0$. Classify every case.',
 [I('unique','k-values giving a unique solution',f'(-inf,{rr})U({rr},{ss})U({ss},inf)','k'),point('point','Unique common point in those cases',[cc,0,0]),line('first','Common line at the smaller exceptional value',[cc,0,0],[-1,1,0]),line('second','Common line at the larger exceptional value',[cc,0,0],[-1,0,1])],
 'When neither coefficient vanishes, $y=z=0$ and $x='+str(cc)+'$. At $k='+str(rr)+'$, y is free and z is zero. At $k='+str(ss)+'$, z is free and y is zero. Both exceptional systems are consistent lines, not contradictions.',
 'Treat each vanishing parameter factor as its own case.')
 cc=5+v
 fresh(3,2,v,'For $A(a)=\\begin{pmatrix}1&1&1\\\\1&a&1\\\\1&1&a\\end{pmatrix}$ and $A(a)\\mathbf x=('+str(cc)+','+str(cc)+','+str(cc)+')^T$, determine the unique-solution parameters and solve the exceptional case.',
 [P('det','Determinant in a',(a-1)**2,'a'),I('unique','a-values giving a unique solution','(-inf,1)U(1,inf)','a'),plane('plane','Complete solution plane when a equals one',[cc,0,0],[-1,1,0],[-1,0,1])],
 'Subtract row one from the last two rows. The determinant is $(a-1)^2$. For $a\\ne1$ both remaining coordinates are forced. At $a=1$ all three equations coincide as $x+y+z='+str(cc)+'$, so two independent parameters describe the solution plane.',
 'A zero determinant is followed by a consistency check, not an automatic no-solution claim.')
 dd,ee=[(5,8),(4,7)][v];xx=ee-dd;yy=2*dd-ee
 fresh(3,3,v,'Determine k and m for a consistent singular system $x+y+z='+str(dd)+'$, $2x+y+z='+str(ee)+'$, $3x+2y+kz=m$. Give the whole solution set.',
 [N('k','Parameter k',2),N('m','Parameter m',dd+ee),line('line','Complete common line',[xx,yy,0],[0,-1,1])],
 'Subtract the first two equations from the third to get $(k-2)z=m-'+str(dd+ee)+'$. Singularity requires k to be 2, and consistency then requires m to be '+str(dd+ee)+'. The difference of the first two gives $x='+str(xx)+'$, leaving $y+z='+str(yy)+'$ and the stated line.',
 'The exceptional coefficient and augmented constant must both vanish.')
 A0=[S.Matrix([[4,1],[1,4]]),S.Matrix([[2,2],[2,5]])][v]
 fresh(4,1,v,'Form the characteristic equation and find every eigenpair of $A='+mt(A0)+'$. List eigenvalues in increasing order.',
 [P('polynomial','Monic characteristic polynomial in t',characteristic(A0))]+eigens(A0,'fresh 4.1 '+str(v)),
 '$\\det(tI-A)='+tex(S.factor(characteristic(A0)))+'$. For each root solve $(A-\\lambda I)\\mathbf e=0$, choose a non-zero column and check the product. '+''.join('$'+mt(A0)+' '+mt(vecs[0])+'='+tex(value)+mt(vecs[0])+'$. 'for value,_,vecs in A0.eigenvects()),
 'A scalar multiple is allowed, but the zero column is never an eigenvector.')
 lambda0=4+v;A0=S.Matrix([[p,2],[1,lambda0-1]])
 fresh(4,2,v,'The column $(1,1)^T$ is an eigenvector of $A='+mt(A0)+'$ with eigenvalue '+str(lambda0)+'. Find p and the other eigenvalue.',
 [N('p','Value of p',lambda0-2),N('other','Other eigenvalue',lambda0-3)],
 'Multiplication gives $(p+2,'+str(lambda0)+')^T$. The first coordinate therefore requires $p='+str(lambda0-2)+'$. The trace equals the sum of eigenvalues, so the remaining value is '+str(lambda0-3)+'. It can also be checked from the characteristic polynomial.',
 'Both coordinates must have the same eigenvalue multiplier.')
 A0=S.Matrix([[1,-2],[-1,2]]);vec=S.Matrix([[1,2],[2,1]][v]);image=A0*vec;isEigen=bool(S.det(S.Matrix.hstack(vec,image))==0)
 fresh(4,3,v,'Decide whether $'+mt(vec)+'$ is an eigenvector of $'+mt(A0)+'$. Justify by multiplication, including the possibility of eigenvalue zero.',
 [point('image','Actual image column',image),C('verdict','Is it an eigenvector?',('Yes; the non-zero original vector has a proportional image.'if isEigen else'No; the image is not proportional.'),['No; a zero eigenvalue is forbidden.','Yes; every input vector is an eigenvector.'])],
 'The image is $'+mt(image)+'$. Compare the two component ratios without dividing by a zero coordinate. '+('Here it equals zero times the non-zero original column, so zero is a valid eigenvalue.'if isEigen else'The required multipliers disagree, so the vector is not an eigenvector.'),
 'The eigenvector must be non-zero; its eigenvalue may be zero.')

 Q=S.Matrix([[1,1,1],[0,1,1],[1,0,1]]);D=S.diag(*[(1,2,4),(-2,1,3)][v]);A0=Q*D*Q.inv()
 fresh(5,1,v,'Find the monic characteristic polynomial and all eigenpairs of the non-triangular matrix $A='+mt(A0)+'$. List the roots in increasing order.',
 [P('polynomial','Monic characteristic polynomial in t',characteristic(A0))]+eigens(A0,'fresh 5.1 '+str(v)),
 'Expand the characteristic determinant and factor: $'+tex(S.factor(characteristic(A0)))+'$. For each root use two independent rows of $A-\\lambda I$ to determine a direction, then verify it in the third row. The complete non-zero eigenvectors are given below; each satisfies the original defining equation.',
 'A dense matrix still has the same eigenvector test; check all three coordinates.')
 A0=[S.Matrix([[1,2,0],[0,3,1],[0,0,5]]),S.Matrix([[2,1,0],[0,4,2],[0,0,5]])][v]
 fresh(5,2,v,'Find every eigenpair of $T='+mt(A0)+'$. Explain which free component can be chosen in each eigendirection. Use increasing eigenvalue order.',
 eigens(A0,'fresh 5.2 '+str(v)),
 'The triangular characteristic determinant is the product of its diagonal differences. For each root, back-substitute in $T-\\lambda I$. Some directions force the last component to vanish, so choose a free component only after solving the constraints. Verify every complete column by multiplication.',
 'Do not set the last coordinate to one before checking it is free.')
 value=[3,-2][v];A0=S.Matrix([[1,0,value-1],[p,5,3],[0,0,q]])
 fresh(5,3,v,'The matrix $M='+mt(A0)+'$ has eigenvector $(1,0,1)^T$. Find p, q and the corresponding eigenvalue, justifying all three coordinates.',
 [N('p','Value of p',-3),N('q','Value of q',value),N('lambda','Corresponding eigenvalue',value)],
 'The image is $('+str(value)+',p+3,q)^T$. Comparison with $\\lambda(1,0,1)^T$ gives $\\lambda='+str(value)+'$, $p=-3$ and $q='+str(value)+'$. All three coordinates now agree, and the given column is non-zero.',
 'A zero component of an eigenvector imposes an equation on the corresponding image.')
 roots=[[-2,3],[1,4]][v];transformed=[r*r-3*r+1 for r in roots]
 fresh(6,1,v,'The two eigenvalues of A are '+str(roots[0])+' and '+str(roots[1])+'. Derive the corresponding eigenvalues of $A^2-3A+I$ from the defining equation.',
 [N('first','Eigenvalue corresponding to the first original value',transformed[0]),N('second','Eigenvalue corresponding to the second original value',transformed[1]),P('formula','Multiplier as a polynomial in t, where t is the original eigenvalue',t*t-3*t+1)],
 'From $A\\mathbf e=\\lambda\\mathbf e$ obtain $A^2\\mathbf e=\\lambda^2\\mathbf e$. Thus the multiplier is $\\lambda^2-3\\lambda+1$, giving '+str(transformed[0])+' and '+str(transformed[1])+' in the corresponding order. The eigenvector remains non-zero.',
 'Prove the polynomial eigenvalue rule before substituting the two values.')
 aa,bb=[(2,-3),(-1,4)][v]
 fresh(6,2,v,'For the same non-zero column e, $A\\mathbf e='+str(aa)+r'\mathbf e$ and $B\mathbf e='+str(bb)+r'\mathbf e$. Find the eigenvalues of $(A+B)^2$ and $2AB-A$. Justify the common-vector condition.',
 [N('sum','Eigenvalue of the squared sum',(aa+bb)**2),N('product','Eigenvalue of two AB minus A',2*aa*bb-aa),why('The same non-zero column is an eigenvector of both matrices.',['Any eigenvalues from different matrices can be paired.','All square matrices commute.'])],
 'On this common column, the sum acts with multiplier '+str(aa+bb)+' and its square with '+str((aa+bb)**2)+'. The product acts with multiplier '+str(aa*bb)+', so $2AB-A$ acts with '+str(2*aa*bb-aa)+'. This uses the given common vector and does not assume $AB=BA$ everywhere.',
 'Keep the matching eigenvalue pair on one specified common eigenvector.')
 target=[S.Rational(10,3),S.Rational(13,6)][v];values=S.solve(t*t-target*t+1,t)
 fresh(6,3,v,'An invertible matrix has a real eigenvalue lambda. Its corresponding eigenvalue in $A+A^{-1}$ is $'+tex(target)+'$. Prove the transformation rule and find every possible lambda.',
 [P('polynomial','Monic quadratic in t for the original eigenvalue',t*t-target*t+1),I('values','Complete set of possible original eigenvalues',','.join(val(r)for r in values))],
 'Multiplying the defining equation by the inverse gives the multiplier $\\lambda^{-1}$, with $\\lambda\\ne0$. Hence $\\lambda+\\lambda^{-1}='+tex(target)+'$. Multiply by lambda and solve $'+tex(t*t-target*t+1)+'=0$. Both non-zero roots below satisfy the original equation.',
 'The inverse rule requires a non-zero original eigenvalue.')
 Q=S.Matrix([[1,1],[1,-1]]);D=S.diag(*[(2,5),(-1,4)][v]);A0=Q*D*Q.inv()
 fresh(7,1,v,'Reconstruct A from eigenvalues '+str(D[0,0])+', '+str(D[1,1])+' and corresponding columns $(1,1)^T,(1,-1)^T$. Verify one eigenpair.',
 [M('matrix','Reconstructed A',A0)],
 'Place the given columns in $Q='+mt(Q)+'$ and the matching values in $D='+mt(D)+'$. Since $Q^{-1}=\\frac12Q$, multiply $QDQ^{-1}$ to obtain $A='+mt(A0)+'$. The first column test gives $A(1,1)^T='+tex(D[0,0])+'(1,1)^T$.',
 'Keep the column order identical to the diagonal order.')
 Q=S.Matrix([[1,1,0],[0,1,1],[0,0,1]]);D=S.diag(*[(1,3,4),(-2,2,5)][v]);A0=Q*D*Q.inv()
 fresh(7,2,v,'The columns of $Q='+mt(Q)+'$ are eigenvectors with matching diagonal $D='+mt(D)+'$. Reconstruct A and find Q inverse.',
 [M('inverse','Inverse of the supplied Q',Q.inv()),M('matrix','Reconstructed A',A0)],
 'Back-substitute to obtain $Q^{-1}='+mt(Q.inv())+'$. Multiplication gives $QDQ^{-1}='+mt(A0)+'$. Check $AQ=QD$: each column is multiplied by its matching diagonal value.',
 'Only the supplied Q is being inverted; do not exchange its eigenvector columns.')
 aa,bb=[(5,1),(4,-2)][v];Q=S.Matrix([[1,1],[1,-1]]);A0=Q*S.diag(aa,bb)*Q.inv()
 fresh(7,3,v,'Using the specified $Q='+mt(Q)+'$, diagonalise $A='+mt(A0)+'$. Find the matching D and Q inverse. Explain why swapping only D entries would fail.',
 [M('diagonal','Matching diagonal D',S.diag(aa,bb)),M('inverse','Inverse of the specified Q',Q.inv())],
 'Multiply A by each fixed Q column: the multipliers are '+str(aa)+' and '+str(bb)+'. Thus $D='+mt(S.diag(aa,bb))+'$ in that order. The inverse is $\\frac12Q$. Swapping D entries without changing columns would break $AQ=QD$.',
 'The question fixes Q, so its column order fixes D uniquely.')
 aa,bb=[(4,2),(5,3)][v];Q=S.Matrix([[1,1],[1,-1]]);A0=Q*S.diag(aa,bb)*Q.inv();power=(A0-S.eye(2))**3
 fresh(8,1,v,'Given $A='+mt(A0)+'$, use diagonalisation to find $(A-I)^3$. State the two eigenvalues of A minus I first, in increasing order.',
 [I('values','Eigenvalues of the shifted matrix',str(bb-1)+','+str(aa-1)),M('power','Actual shifted cube',power)],
 'The eigenvectors are $(1,1)^T,(1,-1)^T$, with original multipliers '+str(aa)+' and '+str(bb)+'. Subtract one from each diagonal entry and cube, retaining the outer matrices. Thus $(A-I)^3=Q'+mt(S.diag((aa-1)**3,(bb-1)**3))+'Q^{-1}='+mt(power)+'$.',
 'A shift changes eigenvalues, not the eigenvector columns.')
 Q=S.Matrix([[1,1,1],[0,1,1],[0,0,1]]);D=S.diag(*[(1,2,3),(-1,2,4)][v]);A0=Q*D*Q.inv()
 fresh(8,2,v,'For $Q='+mt(Q)+'$ and $A=Q'+mt(D)+'Q^{-1}$, calculate the actual matrix $A^3$. Show where cancellation occurs.',
 [M('power','Actual matrix A cubed',A0**3)],
 'In the three-factor product only neighbouring $Q^{-1}Q=I$ cancel. The remaining diagonal cube is $'+mt(D**3)+'$, so $A^3=Q'+mt(D**3)+'Q^{-1}='+mt(A0**3)+'$. No arbitrary matrix factors have been reordered.',
 'Cube the diagonal entries, then retain both outer factors.')
 aa,bb,power=[(2,-1,4),(3,-2,3)][v]
 fresh(8,3,v,'Independent eigenvectors u and v of A have eigenvalues '+str(aa)+' and '+str(bb)+'. Find $A^{'+str(power)+'}(3\\mathbf u+2\\mathbf v)$ and explain why the sign of the second multiplier is retained or reversed.',
 [N('u','Coefficient of u',3*aa**power),N('v','Coefficient of v',2*bb**power)],
 'Linearity and the power rule give $3('+str(aa)+')^{'+str(power)+'}\\mathbf u+2('+str(bb)+')^{'+str(power)+'}\\mathbf v='+str(3*aa**power)+'\\mathbf u'+('+'if bb**power>=0 else'')+str(2*bb**power)+'\\mathbf v$. The parity of the integer exponent controls the negative multiplier.',
 'Apply each power to its corresponding eigenvalue before multiplying the vector coefficient.')
 A0=[S.Matrix([[4,1],[2,3]]),S.Matrix([[3,2],[1,4]])][v];poly0=characteristic(A0)
 fresh(9,1,v,'Find the characteristic polynomial of $A='+mt(A0)+'$ and hence calculate its inverse using the characteristic identity.',
 [P('polynomial','Monic characteristic polynomial in t',poly0),M('inverse','Inverse obtained from the matrix identity',A0.inv())],
 'The characteristic polynomial is $'+tex(poly0)+'$. Replace t by A and its scalar constant by that multiple of I. The constant is non-zero, so multiply the matrix identity by the inverse and rearrange. This gives $A^{-1}='+mt(A0.inv())+'$; direct multiplication confirms I.',
 'Show the matrix identity and why the inverse exists before rearranging.')
 values=[[-1,2,3],[1,2,4]][v];poly0=S.expand(S.prod(t-r for r in values));inverse=S.invert(t,poly0,t);fourth=S.rem(t**4,poly0,t)
 verify('fresh CH inverse '+str(v),S.rem(t*inverse-1,poly0,t),0)
 fresh(9,2,v,'A three-by-three matrix has characteristic polynomial $'+tex(poly0)+'$. Express its inverse and fourth power as polynomials of degree at most two.',
 [P('inverse','Polynomial p(t) giving the inverse',inverse),P('fourth','Polynomial q(t) giving the fourth power',fourth)],
 'Use the identity $'+tex(poly0)+'=0$, interpreted with t replaced by A and constants by multiples of I. Rearranging after multiplication by the inverse gives $p(t)='+tex(inverse)+'$. Multiplying by A and reducing again gives $q(t)='+tex(fourth)+'$. The non-zero constant justifies invertibility.',
 'Reduce powers with the characteristic identity; never add a scalar to a matrix.')
 A0=[S.Matrix([[2,1],[3,4]]),S.Matrix([[3,1],[2,4]])][v];poly0=characteristic(A0);shift=2+v;remainder=S.rem((t-shift)**3,poly0,t)
 verify('fresh shifted cube '+str(v),(A0-shift*S.eye(2))**3,remainder.coeff(t)*A0+remainder.subs(t,0)*S.eye(2))
 fresh(9,3,v,'For $A='+mt(A0)+'$, use the characteristic identity to express $(A-'+str(shift)+'I)^3=pA+qI$.',
 [P('polynomial','Monic characteristic polynomial in t',poly0),N('p','Coefficient p of A',remainder.coeff(t)),N('q','Coefficient q of I',remainder.subs(t,0))],
 'First calculate $'+tex(poly0)+'=0$. Expand the shifted cube and replace each occurrence of A squared or cubed using that identity. The remainder is $'+tex(remainder)+'$, so substitute A for t and I for the constant term. This gives the checked coefficients below without repeated matrix multiplication.',
 'Expand the shifted polynomial first; reduce its powers second.')
 Q=S.Matrix([[1,1],[1,-1]]);values=[(2,5),(-1,3)][v];A0=Q*S.diag(*values)*Q.inv();shift=1;D=S.diag(*[(r-shift)**3 for r in values])
 fresh(10,1,v,'For $A='+mt(A0)+'$, find its characteristic polynomial, prove a diagonalisation and calculate both $A^{-1}$ and $(A-I)^3$. Use the characteristic identity as an independent check.',
 [P('polynomial','Monic characteristic polynomial in t',characteristic(A0)),M('inverse','Inverse of A',A0.inv()),M('diagonal','Diagonal for the shifted cube in the order of columns (1, 1), (1, minus 1)',D),M('power','Actual shifted cube',(A0-S.eye(2))**3)],
 'The two fixed columns have multipliers '+str(values[0])+' and '+str(values[1])+'. Their diagonalisation gives the characteristic factors and a non-zero determinant. Invert diagonal entries for the inverse, and subtract one before cubing for the shifted power. The actual answers are $A^{-1}='+mt(A0.inv())+'$ and $(A-I)^3='+mt((A0-S.eye(2))**3)+'$. Multiplying the characteristic identity by A and reducing verifies the power independently.',
 'Check the same eigenvector order throughout the linked calculations.')
 av,bv=[((2,-1),(-1,3)),((3,1),(-1,2))][v];evalues=[av[j]+2*bv[j]for j in range(2)];D=S.diag(*[r**3 for r in evalues]);Q=S.Matrix([[1,1],[1,-1]]);result=Q*D*Q.inv()
 fresh(10,2,v,'Matrices A and B share the columns of $Q='+mt(Q)+'$. Their matching eigenvalues are '+str(av)+' and '+str(bv)+'. Prove the common-vector rule, then find the actual matrix $(A+2B)^3$ and its determinant.',
 [N('first','Eigenvalue of A plus two B on the first column',evalues[0]),N('second','Eigenvalue of A plus two B on the second column',evalues[1]),M('power','Actual cube of A plus two B',result),N('det','Determinant of that cube',result.det())],
 'On a common column the multiplier is $\\lambda+2\\mu$, giving '+str(evalues[0])+' and '+str(evalues[1])+'. Cube these values in the same order, then multiply $QD^3Q^{-1}$. The actual matrix is $'+mt(result)+'$, with determinant '+tex(result.det())+'. A zero eigenvalue makes the cube singular; otherwise its eigenvalue product is non-zero.',
 'Pair eigenvalues on the same supplied common eigenvector; do not pair arbitrary spectra.')
 rr,dd=[(2,2),(-1,3)][v];A0=S.Matrix([[k-rr,1,0],[0,k-rr-1,1],[0,0,2]])
 fresh(10,3,v,'Classify the solutions of $'+mt(A0)+r'\mathbf x=('+str(dd)+',m,2)^T$ for every k and m. Give complete common lines in the consistent exceptional cases.',
 [P('det','Determinant in k',2*(k-rr)*(k-rr-1),'k'),I('unique','k-values giving a unique solution',f'(-inf,{rr})U({rr},{rr+1})U({rr+1},inf)','k'),N('firstM','Required m at the smaller exceptional k',1-dd),N('secondM','Required m at the larger exceptional k',1),line('firstLine','Common line at the smaller exceptional k when consistent',[0,dd,1],[1,0,0]),line('secondLine','Common line at the larger exceptional k when consistent',[dd,0,1],[-1,1,0])],
 'The last row gives z = 1. The determinant is $'+tex(S.factor(A0.det()))+'$. Away from its two roots there is exactly one solution. At k = '+str(rr)+', row one forces y = '+str(dd)+' and row two requires m = '+str(1-dd)+', leaving x free. At k = '+str(rr+1)+', row two requires m = 1 and row one becomes x + y = '+str(dd)+'. Otherwise the exceptional system is inconsistent. The two common lines are checked below.',
 'Substitute each exceptional value into both the coefficients and constants before deciding consistency.')

# Distinct hints follow the actual mathematical decision, not one template per chapter.
HINT_ROWS=[
['Keep x, y, z in the same column order.','Multiply each coefficient row by the supplied column.','Eliminate one coordinate at a time; substitute in all three original equations.','Explain the reverse row operation as well as the forward one.','A non-zero determinant permits multiplication by the inverse.','Use the last equation to replace z, then solve for x.','Subtract equations one and three to isolate y.','Start with the final pivot, then back-substitute.','Find the determinant, then use the pairwise sums to solve.'],
['Test whether the third equation is the sum of the first two.','Compare proportional left sides with their different constants.','Only one independent equation remains, so use two free variables.','Subtract the first two equations before comparing with the third.','Use all three pairwise sums to determine the point.','Choose two independent planes and one distinct plane containing their line.','Add the two original equations to identify the required c.','The second plane coincides with the first; combine with the third.','Use proportional normals with different incompatible constants.'],
['Subtract row one before deciding when the coefficient of y vanishes.','Compare the third equation with the sum of the first two.','Record the contradiction at the exceptional k.','Use the augmented equation after eliminating x and y.','Subtract the first row from each of the other two.','All three equations coincide at the exceptional value.','Separate the two exceptional k-values before dividing.','Treat a equals one and a equals two independently, retaining b.','The second coefficient row is twice the first.'],
['Find the roots of the characteristic determinant before their directions.','The image must be the same scalar times both original components.','Use a monic characteristic polynomial and verify both columns.','Compare the two original-to-image coordinate ratios.','Substitute the known eigenvalue in the determinant.','Solve the homogeneous system separately for each eigenvalue.','A nonzero kernel vector proves singularity.','Expand the determinant, then check the proposed roots and columns.','Use the supplied eigenvector equations before calculating a determinant.'],
['The triangular characteristic roots are its diagonal entries.','Solve the homogeneous equations without assuming the last component is one.','Back-substitute for each of the three distinct roots.','Factor the two-by-two block and retain the third root.','Verify the supplied root, then solve the remaining eigendirections.','Choose an integer column and multiply it by the original matrix.','The determinant is the product of the eigenvalues.','Use the supplied vector to find one root, then factor the remaining quadratic.','Two incompatible coordinate multipliers cannot be repaired by the third row.','The first and third image coordinates determine the eigenvalue and q.'],
['Apply the same linear polynomial to each original eigenvalue.','Apply the defining matrix-vector equation three times.','Use the inverse eigenvalue before scaling and translating.','The supplied vector is nonzero, so its scalar multiplier must vanish.','Apply the polynomial to every original eigenvalue.','Prove each result by acting on the original nonzero column.','Use the nonzero inverse restriction when solving for lambda.','The two eigenvalues belong to one specified common column.','Retain the matching pairs before shifting for singularity.','Premultiply the defining equation by the inverse.'],
['Build the eigenvector columns in the same order as the diagonal.','Multiply Q D Q inverse, using the supplied eigenvector order.','Calculate the inverse of the Q you actually chose.','Check the full vector for every triangular eigenvalue.','Compare each fixed Q column with its actual eigenvalue.','Use matching ordered eigenvectors and eigenvalues in the reconstruction.','Multiply by Q on the right and compare columns.','Square the diagonal entries, retaining the eigenvector columns.','The supplied eigenvectors determine Q, then reconstruct the whole matrix.'],
['Raise the diagonal entries to the fourth power only.','Invert each nonzero eigenvalue and retain the eigenvectors.','Check your general formula at n equals zero and one.','Compare neighbouring integer powers of three.','Even powers remove the negative eigenvalue sign.','Keep the independent third diagonal power.','Apply the fourth power to each independent eigenvector.','Subtract one from each diagonal entry before raising the power.','A shifted zero eigenvalue forbids the requested inverse.'],
['Replace the constant term by a multiple of I, then multiply by the inverse.','Reduce the cube using the quadratic identity twice.','Compute the characteristic polynomial before invoking the theorem.','Multiply the cubic matrix identity by the inverse.','Reduce the next power after multiplying the previous expression by B.','The identity alone does not prove that the inverse exists.','Expand the product of the three characteristic factors.','Reduce the fourth power after deriving the inverse identity.','Expand the shifted cube and reduce it with the characteristic polynomial.'],
['Match the eigenvector order in both reconstruction and cubing.','Use the augmented constant when the final coefficient vanishes.','Form the determinant, find full eigendirections, then diagonalise.','Inverse eigenvalues retain the corresponding eigenvector directions.','Describe the inconsistent normals, not just the determinant.','Use the characteristic matrix identity in both parts.','Use the known eigenvalue to find the unknown entry first.','Transform the original eigenvalues with lambda squared minus lambda.','Use a polynomial proof and linearity of the transformed vector.','Replace the scalar constant by its multiple of I.','Pair both spectra on the same common columns before taking powers.','Consider the two exceptional k-values separately.','Keep the determinant proof and all three eigendirections.','Use the characteristic identity to reduce the shifted cube.']]
STOP_HINTS=['Check the dimensions of the proposed product.','A determinant test alone does not decide consistency.','Ask what happens when the parameter factor vanishes.','Use linearity and retain a nonzero original vector.','Some components may be forced to vanish.','An inverse exists only for a nonsingular matrix.','Keep the eigenvalue-column correspondence.','Cancellation requires adjacent factors in their given order.','A matrix identity uses I and the zero matrix.','The command hence asks you to use the preceding characteristic result.']
def hint(i,key):
 if key=='stop':return STOP_HINTS[i-1]
 j=int(key.rsplit('-',1)[1]);return HINT_ROWS[i-1][j-1 if key.startswith('your-turn-')else j+1]
DESCRIPTIONS=[
'Represent three simultaneous equations as a matrix equation, solve by valid row operations and verify every coordinate.',
'Use augmented equations and plane geometry to distinguish a unique point, common line, common plane and inconsistency.',
'Handle every exceptional parameter value separately and give complete conditions for unique, infinite or impossible solutions.',
'Derive the characteristic equation for a two-by-two matrix and find every non-zero eigendirection with exact verification.',
'Calculate complete three-dimensional eigensystems and use independent row constraints to verify each non-zero column.',
'Prove eigenvalue properties from the definition and transform matched common eigenvectors through matrix expressions.',
'Build matching eigenvector and diagonal matrices, justify diagonalisation and reconstruct the original transformation.',
'Use diagonalisation to calculate general, shifted and inverse powers while retaining the correct order of matrix factors.',
'Use characteristic matrix identities to reduce higher powers and derive inverse matrices with full justification.',
'Connect systems, eigenpairs, common eigenvectors, diagonalisation and characteristic identities in mixed problems.']
HEADINGS=[('How does a matrix encode three equations?','How do row operations preserve all solutions?'),('What do the common points of three planes look like?','What does the augmented system say about consistency?'),('Which parameter values are exceptional?','What happens at every exceptional value?'),('What makes a vector an eigenvector?','How does the characteristic equation find every direction?'),('How do I solve a three-dimensional eigenvector system?','Which independent rows determine the direction?'),('Why do eigenvalues transform under matrix algebra?','When can I combine the eigenvalues of two matrices?'),('How do matching columns give a diagonalisation?','How do I reconstruct and verify the original matrix?'),('Why do only the middle inverse factors cancel?','How do shifts and inverse powers affect the diagonal?'),('How does a scalar polynomial become a matrix identity?','How can I use the identity for an inverse or a power?'),('Which method does each command word require?','How do I connect and independently verify the parts?')]
TERMS=[
[('Coefficient matrix','Rows record equation coefficients in one fixed variable order.'),('Augmented matrix','The coefficient matrix with the constant column kept beside it.'),('Pivot','A nonzero entry used to eliminate one variable.'),('Row operation','An invertible operation on equations, including their constants.'),('Back-substitution','Use the last nonzero row to work upwards.'),('Nonsingular','A square matrix with nonzero determinant and a unique inverse.')],
[('Consistent','At least one solution satisfies all original equations.'),('Inconsistent','The equations contain a contradiction and have no common solution.'),('Free variable','A parameter unconstrained by the independent reduced equations.'),('Coincident planes','Different equations describing the same complete plane.'),('Common line','The full one-parameter set shared by the three planes.'),('Plane normal','A nonzero vector of the coefficients of a genuine plane equation.')],
[('Exceptional value','A parameter value where the determinant vanishes.'),('Parameter division','Division by an unknown factor requires considering its zero case.'),('Consistency condition','An augmented constant must vanish when its coefficient row vanishes.'),('Unique-solution set','Every parameter value with a nonzero determinant.'),('Singular case','Must be solved independently in the original augmented equations.'),('Complete classification','Includes all nonsingular and exceptional cases with their geometry.')],
[('Eigenvector',r'A nonzero column $\mathbf e$ with $A\mathbf e=\lambda\mathbf e$.'),('Eigenvalue','The scalar multiplier on an eigendirection, which can be zero.'),('Characteristic equation',r'$\det(A-\lambda I)=0$, equivalently $\det(\lambda I-A)=0$.'),('Eigendirection','All nonzero scalar multiples of an eigenvector.'),('Monic polynomial','A polynomial whose leading coefficient is one.'),('Verification','Multiply the complete original matrix by each proposed column.')],
[('Homogeneous system',r'$(A-\lambda I)\mathbf e=\mathbf0$.'),('Distinct roots','Different eigenvalues; the syllabus uses real distinct original eigenvalues.'),('Independent rows','Row constraints whose normals are not proportional.'),('Vector-product method','A nonzero cross product of independent rows gives an eigendirection.'),('Free component','A coordinate chosen only after identifying which can be nonzero.'),('Complete eigensystem','Every eigenvalue paired with a full nonzero eigenvector.')],
[('Common eigenvector','One specified nonzero column that is an eigenvector of both matrices.'),('Polynomial in a matrix','A sum of matrix powers with its scalar constant multiplied by I.'),('Inverse eigenvalue',r'For an invertible matrix, the corresponding multiplier is $\lambda^{-1}$.'),('Corresponding order','Keep each original eigenvalue paired with its own column.'),('Singular transform','A transformed matrix with a zero eigenvalue.'),('Proof from the definition','Apply the matrix expression directly to the given nonzero column.')],
[('Diagonalisation',r'$A=QDQ^{-1}$ with matching eigenvector columns and eigenvalues.'),('Eigenvector matrix','Q has independent eigenvectors as its columns.'),('Diagonal matrix','All entries off the main diagonal are zero.'),('Similarity','Two representations related by an invertible change of basis.'),('Reconstruction','Find A from its complete specified eigenpairs.'),('Column correspondence',r'The same-index columns in $AQ=QD$ must agree.')],
[('Diagonal power','Raise each diagonal entry to the integer power.'),('Adjacent cancellation',r'$Q^{-1}Q=I$ removes only neighbouring inverse factors.'),('Shifted matrix',r'$A-cI$ has eigenvalues $\lambda-c$ on the same columns.'),('Negative power','Permitted only when the matrix being powered is invertible.'),('Transformed vector','Apply powers to each known independent eigenvector separately.'),('General power','A formula retaining its integer parameter and verifying the base cases.')],
[('Characteristic identity','The matrix satisfies its scalar characteristic polynomial.'),('Cayley–Hamilton theorem','Used here for two-by-two and three-by-three matrices; no general proof is required.'),('Identity matrix','The matrix replacing the scalar constant coefficient.'),('Zero matrix','The correct right side of a characteristic matrix identity.'),('Polynomial reduction','Replace a high matrix power by lower powers using its identity.'),('Inverse derivation','A nonzero characteristic constant allows an inverse to be obtained by rearrangement.')],
[('Hence','Use an earlier result as part of the requested method.'),('Complete eigenpair','An eigenvalue with a corresponding nonzero column.'),('Method selection','Choose elimination, the definition, diagonalisation or the characteristic identity.'),('Consistency check','Apply both coefficient and augmented-constant conditions.'),('Independent verification','Check a product, substituted original equation or characteristic identity.'),('Written argument','Full determinant, vector and matrix working accompanying checked named results.')]]
REVISION=[
r'''### Matrix equations and elimination
$$A\mathbf x=\mathbf b,\qquad\det A\ne0\ \Longrightarrow\ \mathbf x=A^{-1}\mathbf b.$$
Record $(A\mid\mathbf b)$. Swap rows, multiply a row by a nonzero scalar, or add a multiple of another row. Every operation includes the constants. Choose a nonzero pivot, eliminate below it, then back-substitute.
Never divide by a parameter before checking when it is zero. Verify the final column in every original equation.''',
r'''### Decide consistency from the augmented equations
| Reduced system | Common set |
|---|---|
| Three pivots | One point |
| Two pivots; no contradiction | A line |
| One pivot; no contradiction | A plane |
| A row $0=c$, $c\ne0$ | No solution |
A singular determinant alone cannot distinguish no solution from infinitely many. Genuine coincident planes leave a solution plane. For inconsistency, compare normals before describing the planes as parallel.''',
r'''### Parameters: complete the case split
1. Find and factor $\det A(k)$.
2. Nonzero determinant gives a unique solution.
3. Substitute every exceptional value into the original augmented equations.
4. A contradiction gives no solution; otherwise find all free variables.
5. State the complete line or plane, including any condition on the right-hand side.
If $(k-a)z=b$, the case $k=a$ needs $b=0$ for consistency. Do not divide first.''',
r'''### Eigenpairs in two dimensions
$$A\mathbf e=\lambda\mathbf e,\quad\mathbf e\ne\mathbf0.$$
$$\det(A-\lambda I)=0,\qquad(A-\lambda I)\mathbf e=\mathbf0.$$
Calculate the characteristic polynomial, solve all roots and find a nonzero column for each. Multiply by the original A to check the whole column. Any nonzero multiple is valid. The eigenvalue can be zero; the eigenvector cannot. Do not replace a determinant proof by checking only a proposed root.''',
r'''### Three-dimensional eigenvectors
Form the characteristic cubic and find every real distinct root. At each root, solve the homogeneous equations.
If two row normals $\mathbf r_1,\mathbf r_2$ are independent,
$$\mathbf e=\mathbf r_1\times\mathbf r_2$$
is a nonzero candidate. Check the third row and $A\mathbf e=\lambda\mathbf e$. A zero cross product means choose a different independent pair. Do not assume the final coordinate can always be one.''',
r'''### Prove properties on the given nonzero column
$$A^n\mathbf e=\lambda^n\mathbf e,\qquad
A^{-1}\mathbf e=\lambda^{-1}\mathbf e\quad(\det A\ne0).$$
$$p(A)\mathbf e=p(\lambda)\mathbf e.$$
For the same common vector, if $B\mathbf e=\mu\mathbf e$,
$$(A+B)\mathbf e=(\lambda+\mu)\mathbf e,\qquad
AB\mathbf e=\lambda\mu\mathbf e.$$
Do not pair arbitrary eigenvalues of unrelated matrices. A negative power requires a nonzero eigenvalue and the relevant inverse to exist.''',
r'''### Match columns and diagonal entries
$$Q=(\mathbf e_1\ \cdots\ \mathbf e_r),\quad
D=\operatorname{diag}(\lambda_1,\ldots,\lambda_r).$$
$$AQ=QD,\qquad A=QDQ^{-1}.$$
Distinct real eigenvalues give independent columns, so Q is invertible. Any nonzero rescaling is allowed, but a permutation of columns requires the same permutation of diagonal entries. To reconstruct A, calculate the product. Verify with $AQ=QD$.''',
r'''### Powers without reordering
$$A^n=QD^nQ^{-1},\qquad(A-cI)^n=Q(D-cI)^nQ^{-1}.$$
Only adjacent inverse factors cancel. Compute diagonal powers first, then the outer products.
For a negative power, every diagonal value being inverted must be nonzero. In particular, $(A-cI)^{-1}$ exists only if no original eigenvalue equals c.
For a vector written in an eigenvector basis, apply the relevant scalar power to each coefficient separately.''',
r'''### Characteristic identities
If $p(t)=t^2+bt+c$,
$$A^2+bA+cI=O,\qquad A^{-1}=-\frac{A+bI}{c}\quad(c\ne0).$$
If $p(t)=t^3+bt^2+ct+d$,
$$A^3+bA^2+cA+dI=O,$$
$$A^{-1}=-\frac{A^2+bA+cI}{d}\quad(d\ne0).$$
Derive each inverse from the identity. For powers, multiply once and reduce again. Constants become multiples of I, never scalar additions to a matrix.''',
r'''### Mixed matrix questions
| Command or structure | First decision |
|---|---|
| Three equations or parameters | Matrix form and augmented elimination |
| Eigenpairs | Characteristic determinant and nonzero columns |
| Common eigenvectors | Apply the expression to that same column |
| Diagonalisation or powers | Match Q columns with D entries |
| Characteristic equation, then hence | Use $p(A)=O$ |
Keep every original condition, justify inverses and show the requested method. Check the complete matrix or line, not just one entry. Suggested practice marks are not official Cambridge mark schemes.''']
REVISION[-1]+='\n\nThese FP2 matrix results are not listed in MF19. Learn the methods and be able to derive the required result.'
KEYS=['systems','consistency','parameters','eigen','eigen3','algebra','reconstruct','diagonal','cayley','mixed'];IDS=['fp2_matrices2_'+key for key in KEYS]
CONFIG=dict(preservePreamble=True,name='matrices2',edition='v2',prefix='matrices2-v2',code='MAT2-V2',title='Matrices 2',courseKey='maths4u-9231-fp2',source=SOURCE,base=BASE,parsed=PARSED,cells=CELLS,stops=STOPS,variants=VARIANTS,checks=CHECKS,hints=STOP_HINTS,hint=hint,images=IMAGES,workedParser=worked_review,ids=IDS,keys=KEYS,descriptions=DESCRIPTIONS,headings=HEADINGS,terms=TERMS,revision=REVISION,revisionChecks=['Solve one system and check every original equation.','Classify an augmented system and state its full geometry.','Test every exceptional parameter and augmented constant.','Calculate and verify both nonzero eigendirections.','Find all three eigenvalues and verify every full column.','Prove a transformed-eigenvalue rule on its common vector.','Check the matching order in AQ = QD.','Verify a general power at zero and one, and its inverse restrictions.','Derive an inverse and reduce a power using the matrix identity.','Choose and justify a different method for each linked part.'],mistakes=[[STOP_HINTS[i],'A checked final result does not replace the requested determinant or written argument.','Retain nonzero conditions before dividing or using an inverse.']for i in range(10)],prerequisites=['Use FP1 matrix multiplication, exact determinants, inverses and Cartesian plane equations.']+['Use the earlier matrix and vector definitions and show every nonzero condition.']*9,methods=['1. Read the command word and identify all conditions.\n2. Choose elimination, a defining equation or a characteristic identity.\n3. Show each intermediate matrix or vector calculation.\n4. State the complete solution and verify it in the original problem.']*10)
def verify_mathematics():
 # Independently re-evaluate the manuscript's stated systems, eigenpairs,
 # inverse matrices and closed power formulae, rather than echoing answer fields.
 def example(i,j):
  match=re.search(r'^### Worked Example 2\.'+str(i)+r'\.'+str(j)+r':[^\n]*\n(.*?)(?=^### |^:::|\Z)',text,re.M|re.S)
  assert match;return match[1]
 def first(i,j):return matrices(example(i,j))[0]
 for i,j,values in [(4,1,[2,5]),(4,3,[0,4]),(5,1,[1,3,4]),(5,2,[1,3,4]),(5,3,[(7-S.sqrt(17))/2,3,(7+S.sqrt(17))/2]),(5,4,[-2,1,3]),(7,1,[2,4]),(7,2,[1,3,4]),(7,4,[1,2,4])]:
  A0=first(i,j);claimed=S.expand(S.prod(t-value for value in values))
  verify(f'worked 2.{i}.{j} complete characteristic polynomial',characteristic(A0),claimed)
  for value in values:
   assert(A0-value*S.eye(A0.rows)).nullspace()
 for tag,A0,rhs,solution in [
  ('1.1',[[1,1,1],[2,-1,1],[1,2,-1]],[6,3,2],[1,2,3]),
  ('1.4',[[0,1,2],[1,2,-1],[2,-1,1]],[1,5,3],[S.Rational(29,13),S.Rational(17,13),-S.Rational(2,13)]),
  ('2.1',[[1,1,1],[2,-1,1],[3,0,2]],[4,1,5],[-3+2*t,t,7-3*t]),
  ('2.3',[[1,-2,1],[2,-4,2],[-1,2,-1]],[3,6,-3],[3+2*a-b,a,b])]:
  verify('worked system '+tag,S.Matrix(A0)*S.Matrix(solution),S.Matrix(rhs))
 verify('worked supplied inverse 1.2',first(1,2)*S.Matrix([4,6,8]),S.Matrix([3,1,5]))
 verify('worked 3.1 determinant',S.Matrix([[1,1,1],[1,2,1],[1,1,k]]).det(),k-1)
 verify('worked 3.2 determinant',S.Matrix([[1,1,1],[1,2,3],[2,3,k]]).det(),k-4)
 verify('worked 3.3 determinant',S.Matrix([[1,1,1],[1,k,1],[1,1,k-2]]).det(),(k-1)*(k-3))
 B=first(5,4)
 for value,vector in [(-2,[1,1,0]),(1,[1,2,1]),(3,[1,1,1])]:
  vector=S.Matrix(vector);verify('worked row-cross eigendirection '+str(value),B*vector,value*vector)
 verify('worked common multiplier',(-2)*(3-4),2)
 Q=S.Matrix([[1,1],[1,-1]]);A0=Q*S.diag(2,5)*Q.inv();B0=Q*S.diag(-1,3)*Q.inv()
 verify('worked common sum',A0+B0,Q*S.diag(1,8)*Q.inv());verify('worked common product',A0*B0,Q*S.diag(-2,15)*Q.inv())
 for tag,A0,Q,D,inverse in [
  ('7.1',first(7,1),S.Matrix([[1,1],[1,-1]]),S.diag(4,2),S.Matrix([[1,1],[1,-1]])/2),
  ('7.2',first(7,2),S.Matrix([[3,1,0],[-3,1,0],[-2,0,1]]),S.diag(1,3,4),S.Matrix([[S.Rational(1,6),-S.Rational(1,6),0],[S.Rational(1,2),S.Rational(1,2),0],[S.Rational(1,3),-S.Rational(1,3),1]])),
  ('7.4',first(7,4),S.Matrix([[1,1,1],[1,1,0],[1,0,1]]),S.diag(1,2,4),S.Matrix([[-1,1,1],[1,0,-1],[1,-1,0]]))]:
  verify('worked '+tag+' column correspondence',A0*Q,Q*D);verify('worked '+tag+' inverse',Q*inverse,S.eye(Q.rows))
 A0=first(8,1);verify('worked 8.1 cube',A0**3,S.Matrix([[36,28],[28,36]]))
 A0=first(8,2)
 for power in [0,1,2,5]:
  formula=S.Matrix([[1,3**power-1,S.Rational(1+2*4**power,3)-3**power],[0,3**power,4**power-3**power],[0,0,4**power]])
  verify('worked 8.2 general power '+str(power),A0**power,formula)
 verify('worked 8.3 transformed column',first(8,3)**5*S.Matrix([3,1]),S.Matrix([487,485]))
 verify('worked 8.4 shifted cube',(first(8,4)-3*S.eye(2))**3,S.Matrix([[5,3],[6,2]]))
 for value,result in [(S.Integer(-2),S.Rational(49,4)),(S.Integer(1),4),(S.Integer(3),S.Rational(784,9))]:
  verify('worked 8.5 transformed eigenvalue '+str(value),(value**2+1/value)**2,result)
 verify('worked 9.1 inverse',first(9,1)*S.Matrix([[3,-2],[-1,4]])/10,S.eye(2))
 verify('worked 9.2 inverse',first(9,2)*S.Matrix([[12,-4,1],[0,8,-2],[0,0,6]])/24,S.eye(3))
 C=first(9,3);verify('worked 9.3 fourth power',C**4,40*C-39*S.eye(2))
 B=first(9,4);verify('worked 9.4 square',B**2,S.Matrix([[12,-8,5],[11,-7,5],[8,-8,9]]));verify('worked 9.4 inverse',B*S.Matrix([[-7,4,5],[-13,10,5],[-4,4,2]])/6,S.eye(3))
 verify('worked 9.5 shifted cube',S.rem((t+1)**3,t**3-2*t*t-5*t+6,t),5*t*t+8*t-5)
 A0=first(10,1).subs(k,2);verify('worked 10.1 full polynomial',characteristic(A0),(t-3)*(t*t-3*t+1))
 A0=first(10,2)
 for power in [0,1,3,5]:
  formula=S.Matrix([[2*5**power+2**power,5**power-2**power],[2*(5**power-2**power),5**power+2*2**power]])/3
  verify('worked 10.2 general power '+str(power),A0**power,formula)
 verify('worked 10.3 inverse',first(10,3)*S.Matrix([[15,-5,1],[0,10,-2],[0,0,6]])/30,S.eye(3))
if __name__=='__main__':
 assert len(CELLS)==97 and len(VARIANTS)==60 and len(PARSED)==10
 verify_mathematics()
 report=build(CONFIG);report.update(sourceErrata=ERRATA,diagrams=DIAGRAMS)
 writejson('matrices2-learning-v2-verification.json',report)
