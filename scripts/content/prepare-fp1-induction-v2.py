"""Owner FP1 Induction v2: complete proofs, named checkpoints and exact verification."""
from fp1_owner_learning import *
n,k,r=S.symbols('n k r',integer=True,nonnegative=True);x,u,q,z=S.symbols('x u q z',real=True)
SOURCE=OUT/'induction-source-v2.md';BASE=json.loads((OUT/'induction-v1.json').read_text(encoding='utf8'));NOTATION=json.loads((OUT/'induction-curriculum-revision.json').read_text(encoding='utf8'));BASE['version']=NOTATION['version'];patches={v['id']:v for v in NOTATION['questions']};BASE['questions']=[patches.get(v['id'],v)for v in BASE['questions']]
PARSED=parse_review_source(SOURCE.read_text(encoding='utf8'),7,min_practice=4);CELLS={};CHECKS=[];VARIANTS={};ERRATA=[]
def verify(tag,a,b):
 d=a-b
 ok=all(S.simplify(S.expand_power_exp(v))==0 for v in d)if isinstance(d,S.MatrixBase)else S.simplify(S.expand_power_exp(d))==0
 assert ok,(tag,a,b);CHECKS.append(tag)
def P(v):return '$'+tex(v)+'$'
def cp(key,label,value,var='k'):return poly(key,label,value,var)
def mat(key,label,value,var=None):
 M=S.Matrix(value);return field(key,label,';'.join(','.join(val(v)for v in M.row(i))for i in range(M.rows)),'matrix',rows=M.rows,columns=M.cols,**({'variables':[var]}if var else{}))
def pick(key,label,right,wrong,seed):
 options=[right]+wrong;shift=seed%len(options);options=options[shift:]+options[:shift];return choice(key,label,'ABCD'[options.index(right)],dict(zip('ABCD',options)))
def reason(right,wrong,seed=0,key='reason',label='Choose the complete reason'):return pick(key,label,right,wrong,seed)
def formula(label,right,wrong,seed=0,key='formula'):return pick(key,label,'$'+right+'$',['$'+w+'$'for w in wrong],seed)
def put(l,index,fields,note=''):
 CELLS[l,index]=fields
 if note:
  group='yt'if isinstance(index,str)else'practice';j=int(index[2:])if isinstance(index,str)else index;PARSED[l-1][group][j]['prompt']+='\n\n**Checkpoints for your written proof.** '+note

def sumproof(tag,term,F,start=1):
 verify(tag+' closed sum',S.summation(term,(r,start,n)),F);verify(tag+' base',F.subs(n,start),term.subs(r,start));verify(tag+' forward bridge',F.subs(n,k)+term.subs(r,k+1),F.subs(n,k+1));return F.subs(n,k+1)
def sumcheck(l,j,term,F,start=1,extra=None):
 target=sumproof(f'7.{l}-{j}',term,F,start);fs=[number('base','Value on each side at the starting index',F.subs(n,start)),cp('next','The new summand, in k',term.subs(r,k+1)),cp('target','The complete next-case sum, in k',target)]
 if extra:fs+=extra
 put(l,j,fs,'Enter the first-case value, the term added at index $k+1$, and the simplified expression for $S_{k+1}$. Write the assumption and conclusion on paper.')
def recproof(tag,F,G,start,initial):
 verify(tag+' base',F.subs(n,start),initial);verify(tag+' recurrence bridge',G.subs(u,F.subs(n,k)),F.subs(n,k+1));return F.subs(n,k+1)
def divproof(tag,F,divisor,multiplier=1,start=0):
 base=S.simplify(F.subs(n,start));assert base.is_integer and int(base)%divisor==0;bridge=S.simplify(S.expand_power_exp(F.subs(n,k+1)-multiplier*F.subs(n,k)));CHECKS.append(tag+' base divisible');return bridge

def matrixproof(tag,A,F,start=0):
 A=S.Matrix(A);F=S.Matrix(F);verify(tag+' base matrix',F.subs(n,start),A**start);verify(tag+' ordered multiplication',F.subs(n,k)*A,F.subs(n,k+1));return F

def derivativeproof(tag,f,F,start=0,step=1):
 verify(tag+' base derivative',S.diff(f,x,start*step),F.subs(n,start));verify(tag+' next derivative',S.diff(F.subs(n,k),x,step),F.subs(n,k+1));return F
# Correct two matrix-name slips and an irrelevant copied justification in the supplied solutions.
row=PARSED[5]['practice'][6];before=row['solution'];row['solution']=before.replace('B^{k+1}=B^kA','B^{k+1}=B^kB');assert row['solution']!=before;ERRATA.append(dict(source=row['source'],correction='Multiply B to the right of B^k, consistently with the displayed matrix product.'))
row=PARSED[7]['practice'][9];before=row['solution'];row['solution']=before.replace('A^kA','B^kB').replace('A^','B^');assert row['solution']!=before;ERRATA.append(dict(source=row['source'],correction='Use B throughout the proof of powers of the stated matrix B.'))
old='The expression in parentheses is an integer: $k(k+1)$ is even because $k$ and $k+1$ are consecutive integers.'
new='The expression in parentheses is an integer because $m$ is an integer.'
assert old in PARSED[2]['main'];PARSED[2]['main']=PARSED[2]['main'].replace(old,new,1);ERRATA.append(dict(source='Worked Example 7.3.2',correction='The integer in 7m+1 follows from m being an integer; no parity argument is needed.'))
# 7.1: the logic is checked explicitly, not inferred from several successful trial values.
recproof('7.1-Y1',2*3**n,3*u,0,2);put(1,'yt1',[number('base','Starting value',2),number('coefficient','Coefficient A in the next-case expression',6),reason('Use the assumed kth formula in the recurrence, then rewrite the exponent.',['Assume the next formula and simplify backwards.','Check three more numerical cases instead of the general implication.'],1)],r'After substitution write $u_{k+1}=A\,3^k$. Enter $A$, and identify the valid forward step.')
put(1,'yt2',[reason('A general implication from an arbitrary allowed k to k+1 is still required.',['Five cases prove all integer cases.','The only missing step is to check the sixth case.'],2)])
recproof('7.1-P1',4+3*n,u+3,0,4);put(1,1,[number('base','Starting value',4),cp('next','The next-case expression in k',7+3*k)])
put(1,2,[reason('The implication has been reversed; it must carry P_k to P_{k+1}.',['Proving P_{k+1} implies P_k always carries truth forwards.','The argument works whenever five cases have been checked.'],1)])
sumcheck(1,3,2*r-1,n*n-1,2,[number('start','First allowed index',2)])
recproof('7.1-P4',4*n-1,u+4,2,7);put(1,4,[number('start','Starting index',2),number('base','Starting value',7),cp('next','Next-case value in k',4*k+3)])
verify('7.1-P5 counterexample',17**2+17+17,17*19);put(1,5,[pick('candidate','Which displayed index gives a counterexample?','17',['0','1','3'],2),reason('A finite list can suggest a conjecture; one counterexample disproves a universal claim.',['Testing four cases proves the formula always produces primes.','A counterexample invalidates only that one value and leaves the universal claim proved.'],1)],'Choose a counterexample from the displayed candidates. Any other valid counterexample can still be justified in your written argument.')
put(1,6,[reason('The statement holds for every non-negative integer n, by the base at zero and the forward implication.',['The statement is proved only for n=0.','The conclusion includes every negative integer as well.'],0)])
# 7.2: symbolic sums, their actual lower limits and the exact inductive target.
sumcheck(2,'yt1',3*r-2,n*(3*n-1)/2);sumcheck(2,'yt2',r*r-r,n*(n-1)*(n+1)/3)
sumcheck(2,1,r*(r+3),n*(n+1)*(n+5)/3);sumcheck(2,2,(2*r-1)**2,n*(2*n-1)*(2*n+1)/3);sumcheck(2,3,r**3,n*n*(n+1)**2/4);sumcheck(2,4,r*(r-1)*(r+1),n*(n-1)*(n+1)*(n+2)/4);sumcheck(2,5,r,n*(n+1)/2-3,3)
sumproof('7.2-P6',2**r,2*(2**n-1));put(2,6,[number('s1','First partial sum',2),number('s2','Second partial sum',6),number('s3','Third partial sum',14),formula('Choose the conjectured complete sum',r'S_n=2^{n+1}-2',[r'S_n=2^n-2',r'S_n=2^{n+1}-1'],1),number('coefficient','Coefficient A after writing the next sum as A times 2^k minus 2',4)],r'Write the complete induction proof. For the last field use $S_{k+1}=A\,2^k-2$.')
# 7.3: each bridge is an integer multiple after using the hypothesis.
for j,F,d,a,start in [('yt1',5**n-1,4,5,1),('yt2',3**(2*n)-1,8,9,0),(3,2**(3*n)-1,7,8,0)]:
 B=divproof(f'7.3-{j}',F,d,a,start);verify(f'7.3-{j} bridge',B,d);put(3,j,[number('base','Starting value of the expression',F.subs(n,start)),number('multiplier','Multiplier A in the bridge',a),number('addition','Constant C in the bridge',d)],'Find the coefficients in $f(k+1)=A f(k)+C$. Explain why substituting the integer-multiple hypothesis proves divisibility.')
B=divproof('7.3-P1',n*n+n,2,1,0);verify('7.3-P1 quotient',B/2,k+1);put(3,1,[number('base','Starting expression value',0),cp('quotient','The increment divided by 2, in k',k+1)])
B=divproof('7.3-P2',11**n-4**n,7,11,1);verify('7.3-P2 bridge',B,7*4**k);put(3,2,[number('base','Expression value at n = 1',7),number('multiplier','Multiplier A',11),number('coefficient','Coefficient C',7)],r'Use $f(k+1)=A f(k)+C\,4^k$. State why the bracket is an integer.')
B=divproof('7.3-P4',n**3+5*n,6,1,1);verify('7.3-P4 increment',B,3*(k*k+k+2));put(3,4,[number('base','Expression value at n = 1',6),cp('quotient','The increment divided by 6, in k',(k*k+k+2)/2),reason('The product of consecutive integers k(k+1) is even.',['Both k and k+1 are always even.','A fraction with denominator 2 is automatically an integer.'],2)])
B=divproof('7.3-P5',3**n+2*5**n-3,2,3,0);verify('7.3-P5 increment',B,4*5**k+6);put(3,5,[number('multiplier','Multiplier A',3),number('coefficient','Coefficient B',4),number('constant','Constant C',6)],r'Use $f(k+1)=A f(k)+B\,5^k+C$ and then write the expression as an integer multiple of 2.')
B=divproof('7.3-P6',9**n-1,8,9,0);verify('7.3-P6 increment',B,8);put(3,6,[number('remainder','Remainder',1),number('multiplier','Coefficient of m in the next quotient',9),number('constant','Constant in the next quotient',1)],'Assume $9^k=8m+1$. Write $9^{k+1}=8(Am+B)+1$ and enter $A,B$.')
# 7.4: use explicit normalisations when variable exponents would hide the bridge.
for j,F,G,start,initial,power,coef,const in [('yt1',2**n+1,2*u-1,0,2,2,2,1),('yt2',3-2*3**(1-n),u/3+2,1,1,S.Rational(1,3),-2,3),(1,2*4**(n-1)-1,4*u+3,1,1,4,2,-1),(2,6-2**n,2*u-6,0,5,2,-2,6),(4,(-1)**n+2,4-u,0,3,-1,-1,2),(6,3+2**n,2*u-3,1,5,2,2,3)]:
 next0=recproof(f'7.4-{j}',F,G,start,initial);verify(f'7.4-{j} normalised next',next0,coef*power**k+const);fs=[number('base','Correct initial value',initial),cp('next','Next-case expression in q',coef*q+const,'q')]
 if j==2:fs=[number('u0','u zero',5),number('u1','u one',4),number('u2','u two',2),number('u3','u three',-2)]+fs[1:]
 if j==6:fs=[number('failed','First failed index of the proposed formula',1),formula('Choose the corrected conjecture',r'u_n=3+2^n',[r'u_n=2^n+2',r'u_n=3+2^{n-1}'],2)]+fs
 put(4,j,fs,'For the final field let $q='+r'\left('+tex(power)+r'\right)^k$ and simplify the recurrence to an expression in $q$. The initial condition and complete conclusion must appear in your written proof.')
F=1/(2*n+1);recproof('7.4-P3',F,u/(2*u+1),0,1);put(4,3,[number('base','Initial value',1),cp('denominator','Denominator of the simplified next term, in k',2*k+3),reason('The assumed positive term makes the next denominator positive.',['The recurrence is defined even when its denominator is zero.','The initial value alone proves every later denominator is non-zero.'],1)])
verify('7.4-P5 base',1+3,4);verify('7.4-P5 bridge',k*k+3+2*k+1,(k+1)**2+3);put(4,5,[number('base','Initial value',4),cp('next','Next value in k',(k+1)**2+3)])
# 7.5: preserve exactly the v2 bounds programme; no factorial or advanced inequality additions.
def boundcheck(j,G,lower,upper=None,trend=None):
 low=S.cancel(G-lower);fs=[]
 if upper is None:fs=[expr('gap','Next lower-bound gap as a function of u',low,'u')]
 else:fs=[expr('lower','Next term minus its lower bound, in u',low,'u'),expr('upper','Upper bound minus the next term, in u',S.cancel(upper-G),'u')]
 if trend:
  fs+=[expr('difference','Next term minus the current term, in u',S.cancel(G-u),'u'),pick('trend','Monotonic behaviour',trend,['Increasing'if trend!='Increasing'else'Decreasing','Constant'],len(fs))]
 put(5,j,fs,'Use $u$ for the assumed current term $u_k$ in the expression fields. State the domain and denominator sign before using these differences in your written proof.');CHECKS.append('7.5-'+str(j)+' exact gap identities')
boundcheck('yt1',(u+10)/3,5,trend='Decreasing');boundcheck('yt2',(2*u+3)/(u+2),1,3);boundcheck(1,(2*u+8)/3,3,8,'Increasing');boundcheck(2,4*u/(u+1),3,trend='Decreasing');boundcheck(3,(3*u+4)/(u+2),2,4)
verify('7.5-P4 extra gap',S.Rational(3,2)*(1+k/2)-(1+(k+1)/2),k/4);put(5,4,[number('base','Common base-case value',1),cp('gap','Extra non-negative term in k',k/4),field('equality','All non-negative integer equality cases','0,1','integers')],r'Subtract the target $1+\frac{k+1}{2}$ from the bound $\frac32(1+\frac k2)$ to obtain the extra term. State the equality cases separately.')
# 7.6: matrix powers are verified symbolically even where entry checking factors out an exponential.
matrixproof('7.6-Y1',[[1,0],[2,1]],[[1,0],[2*n,1]],1);put(6,'yt1',[mat('base','Base matrix',[[1,0],[2,1]]),mat('next','Complete next matrix, in k',[[1,0],[2*k+2,1]],'k')])
matrixproof('7.6-Y2',[[3,2],[0,3]],[[3**n,2*3**(n-1)*n],[0,3**n]],1);put(6,'yt2',[mat('base','Base matrix',[[3,2],[0,3]]),mat('next','Matrix remaining after factoring out the stated power',[[3,2*(k+1)],[0,3]],'k')],'In the second grid enter $3^{-k}A^{k+1}$, so every entry is a polynomial in $k$.')
matrixproof('7.6-P1',[[1,2],[0,2]],[[1,2*2**n-2],[0,2**n]],0);put(6,1,[mat('base','Matrix at n = 0',S.eye(2)),mat('next','Next matrix in q',[[1,4*q-2],[0,2*q]],'q')],'Let $q=2^k$ and express $A^{k+1}$ using $q$ in the second grid.')
matrixproof('7.6-P2',[[2,0],[1,1]],[[2**n,0],[2**n-1,1]],1);put(6,2,[mat('base','Base matrix',[[2,0],[1,1]]),mat('next','Next matrix in q',[[2*q,0],[2*q-1,1]],'q')],'Let $q=2^k$ and enter the complete matrix $A^{k+1}$.')
matrixproof('7.6-P3',[[0,1],[1,0]],[[(1+(-1)**n)/2,(1-(-1)**n)/2],[(1-(-1)**n)/2,(1+(-1)**n)/2]],0);put(6,3,[mat('square','A squared',S.eye(2)),mat('general','The general matrix in q',[[(1+q)/2,(1-q)/2],[(1-q)/2,(1+q)/2]],'q')],'Let $q=(-1)^n$ and enter the matrix $A^n$. Prove the formula, including the case $n=0$, on paper.')
A=S.Matrix([[1,1,0],[0,1,1],[0,0,1]]);F=S.Matrix([[1,n,n*(n-1)/2],[0,1,n],[0,0,1]]);matrixproof('7.6-P4',A,F,1);put(6,4,[mat('base','Base matrix',A),mat('next','The complete next matrix, in k',F.subs(n,k+1),'k')])
A=S.Matrix([[3,1],[1,3]]);F=S.Matrix([[(2**n+4**n)/2,(4**n-2**n)/2],[(4**n-2**n)/2,(2**n+4**n)/2]]);matrixproof('7.6-P5',A,F,1);put(6,5,[mat('base','Base matrix',A),cp('diagonal','Next diagonal entry in q, after factoring out 2^k',(2+4*q)/2,'q'),cp('off','Next off-diagonal entry in q, after factoring out 2^k',(4*q-2)/2,'q')],'For the last two fields put $q=2^k$ and factor $2^k$ out of $A^{k+1}$.')
A=S.Matrix([[2,1],[0,2]]);F=S.Matrix([[2**n,n*2**(n-1)],[0,2**n]]);matrixproof('7.6-P6',A,F,1);put(6,6,[mat('cube','B cubed',A**3),mat('next','Next matrix after factoring out 2^k',[[2,k+1],[0,2]],'k')],'Enter $2^{-k}B^{k+1}$ in the second grid, and give the full conjecture and proof in writing.')
# 7.7: the full n-th derivative is proved; algebraic checkpoints test its real bridge.
derivativeproof('7.7-Y1',S.exp(4*x),4**n*S.exp(4*x),1);put(7,'yt1',[number('first','Coefficient in the first derivative',4),number('factor','New factor introduced by one differentiation',4)])
derivativeproof('7.7-Y2',x*S.exp(2*x),2**(n-1)*(n+2*x)*S.exp(2*x),1);put(7,'yt2',[cp('first','Polynomial multiplying the exponential in the first derivative',2*x+1,'x'),field('next','Polynomial after extracting the stated factors',k+2*x+1,'polynomial',variables=['k','x'])],'For the last field factor $2^k e^{2x}$ out of $f^{(k+1)}(x)$, using the product rule.')
derivativeproof('7.7-P1',1/(x+3),(-1)**n*S.factorial(n)/(x+3)**(n+1),0);put(7,1,[number('excluded','Excluded x-value',-3),cp('factor','Extra factor after differentiation, in k',-(k+1))],'Factor $(-1)^k k!$ out of the differentiated expression. Enter the remaining coefficient multiplying $(x+3)^{-k-2}$.')
derivativeproof('7.7-P2',S.cos(2*x),(-4)**n*S.cos(2*x),0,2);put(7,2,[number('steps','Number of differentiations in one inductive step',2),number('factor','Factor introduced by those differentiations',-4)])
derivativeproof('7.7-P3',S.sin(x),S.sin(x+S.pi*n/2),0);put(7,3,[formula('Choose the exact phase after the next differentiation',r'x+\frac{(k+1)\pi}{2}',[r'x+\frac{k\pi}{2}',r'x+(k+1)\pi'],1),number('steps','Number of differentiations per step',1)])
derivativeproof('7.7-P4',(2*x-1)*S.exp(-x),(-1)**n*(2*x-1-2*n)*S.exp(-x),0);put(7,4,[field('next','Polynomial multiplying the next sign and exponential',2*x-2*k-3,'polynomial',variables=['k','x'])],'Factor $(-1)^{k+1}e^{-x}$ out of the next derivative and enter its polynomial factor.')
derivativeproof('7.7-P5',S.log(x),(-1)**(n-1)*S.factorial(n-1)/x**n,1);put(7,5,[expr('first','First derivative',1/x,'x'),expr('second','Second derivative',-1/x**2,'x'),expr('third','Third derivative',2/x**3,'x'),cp('factor','Extra coefficient after differentiating the kth form',-k)],'For the final field retain the known factor $(-1)^{k-1}(k-1)!$ and enter the remaining coefficient of $x^{-k-1}$.')
derivativeproof('7.7-P6',x*x*S.exp(x),(x*x+2*n*x+n*(n-1))*S.exp(x),0);put(7,6,[field('next','Polynomial after factoring out the exponential',x*x+2*(k+1)*x+k*(k+1),'polynomial',variables=['k','x'])],'Factor $e^x$ out of the differentiated kth expression. Include both product-rule contributions.')
# 7.8: retain every part of the owner mixed questions, including the deductions.
B=divproof('7.8-Y1',13**n-1,12,13);verify('7.8-Y1 bridge',B,12);put(8,'yt1',[number('base','Base-case value',0),number('multiplier','Multiplier of the kth expression',13),number('addition','Constant added in the bridge',12)])
derivativeproof('7.8-Y2',(x-1)*S.exp(x),(x+n-1)*S.exp(x),0);put(8,'yt2',[cp('first','First derivative after factoring out the exponential',x,'x'),cp('second','Second derivative polynomial',x+1,'x'),cp('third','Third derivative polynomial',x+2,'x'),field('next','Next-case polynomial, in k and x',x+k,'polynomial',variables=['k','x'])],'For every field remove the common factor $e^x$. The last field comes from differentiating the kth conjecture.')
sumcheck(8,1,r*(2*r+1),n*(n+1)*(4*n+5)/6)
B=divproof('7.8-P2',5**(2*n)-1,24,25);verify('7.8-P2 bridge',B,24);put(8,2,[number('base','Starting expression value',0),number('multiplier','Multiplier of the kth expression',25),number('addition','Constant added in the bridge',24)])
F=4-3*2**(1-n);recproof('7.8-P3',F,(u+4)/2,1,1);put(8,3,[number('u2','u two',S.Rational(5,2)),number('u3','u three',S.Rational(13,4)),number('u4','u four',S.Rational(29,8)),formula('Choose the complete conjecture',r'u_n=4-3\cdot2^{1-n}',[r'u_n=4-3\cdot2^{-n}',r'u_n=1+3\cdot2^{n-1}'],1),cp('next','Next term in q',4-3*q,'q')],'Use $q=2^{-k}$ in the last field, and prove your conjecture using the initial value and recurrence.')
G=5*u/(u+1);put(8,4,[expr('gap','Next term minus 4, in u',S.cancel(G-4),'u'),expr('difference','Next term minus current term, in u',S.cancel(G-u),'u'),reason('The hypothesis u > 4 makes the denominator positive and the monotonicity difference negative.',['An upper bound alone establishes strict monotonicity.','A negative denominator can be ignored in a sign argument.'],2)],'Use $u$ for the assumed current term. Explain both signs and include a valid base case.')
A=S.Matrix([[4,3],[0,1]]);F=S.Matrix([[4**n,4**n-1],[0,1]]);matrixproof('7.8-P5',A,F,1);put(8,5,[mat('square','A squared',A**2),mat('cube','A cubed',A**3),mat('next','Next matrix in q',[[4*q,4*q-1],[0,1]],'q')],'Let $q=4^k$ in the last grid and write the full conjecture and proof on paper.')
derivativeproof('7.8-P6',(x+2)*S.exp(3*x),3**(n-1)*(n+3*x+6)*S.exp(3*x),1);put(8,6,[cp('first','First derivative polynomial after removing the exponential',3*x+7,'x'),cp('second','Second derivative polynomial',9*x+24,'x'),cp('third','Third derivative polynomial',27*x+81,'x'),field('next','Next polynomial after extracting the stated factors',k+3*x+7,'polynomial',variables=['k','x'])],'For the first three fields remove $e^{3x}$. For the final field remove $3^k e^{3x}$ from the next derivative.')
sumproof('7.8-P7',(r+1)*S.factorial(r+1),S.factorial(n+2)-2);verify('7.8-P7 range deduction',S.factorial(10)-S.factorial(6),3628080);put(8,7,[number('t1','First partial sum',4),number('t2','Second partial sum',22),number('t3','Third partial sum',118),number('shift','Shift A in the conjecture T_n = (n + A)! minus 2',2),number('deduction','Requested sum from r = 5 to r = 8',3628080)])
B=divproof('7.8-P8',n**3+2*n,3,1,1);verify('7.8-P8 increment',B/3,k*k+k+1);put(8,8,[reason('The proof assumes the next case instead of the kth case.',['There is no logical error because all algebraic steps are reversible.','Divisibility can never be proved by induction.'],1),number('base','Base expression value',3),cp('increment','Increment divided by 3, in k',k*k+k+1)])
A=S.Matrix([[1,2],[0,1]]);F=S.Matrix([[1,2*n],[0,1]]);matrixproof('7.8-P9',A,F);put(8,9,[mat('base','Matrix at n = 0',S.eye(2)),mat('next','Next complete matrix in k',F.subs(n,k+1),'k'),number('p','Required non-negative integer p',7)])
F=4*3**(n-1)-2;recproof('7.8-P10',F,3*u+4,1,2);sumproof('7.8-P10 shifted sum',4*3**(r-1),2*(3**n-1));put(8,10,[number('a2','a two',10),number('a3','a three',34),number('a4','a four',106),cp('next','Next recurrence value in q',4*q-2,'q'),cp('sum','Requested partial sum in z',2*z-2,'z')],'Use $q=3^k$ for the next term and $z=3^n$ for the requested sum. Give the conjecture and complete induction proof as well.')
STOPS={
1:[reason('Only indices at least 3 are justified; the forward step cannot prove the preceding case.',['The implication also proves every smaller index.','The base case alone proves every integer.'],1)],
2:[cp('next','Correct new summand in k',2*k+3)],
3:[field('quotient','Next quotient after dividing by 8',3*S.Symbol('m')+2*k,'polynomial',variables=['k','m'])],
4:[reason('The recurrence can have different solutions; the formula must also satisfy its given initial value.',['Checking the recurrence alone picks the unique initial value.','A conjecture needs no initial-condition check.'],2)],
5:[reason('The hypothesis gives a positive denominator; then the numerator has a justified positive sign.',['A denominator sign never affects an inequality.','The sequence decreases just because it has a bound.'],1)],
6:[reason('Even powers give I; odd powers give A, which need not be I.',['All positive powers must be I.','Odd powers are always the zero matrix.'],0)],
7:[number('differentiations','Number of differentiations required',2)],
8:[reason('It is a plausible conjecture awaiting a valid base case and general forward step.',['Three successful cases constitute an induction proof.','A conjecture is necessarily false until proved.'],1)]}
HINTS=[
'Use the actual starting index. Assume only the arbitrary kth case and carry it forwards; trial values alone are not a proof.',
'Write the target with n replaced by k + 1. Add the summand with index k + 1 exactly once, then factor to match that target.',
'Write the assumed expression as an integer multiple. Subtract a suitable multiple of the kth expression and show the remainder is divisible.',
'Substitute the assumed closed form into the recurrence. Check the original initial condition and any denominator before concluding.',
'Use the hypothesis to establish denominator signs. Write a gap from the bound; a separate signed difference determines monotonicity.',
'Multiply the assumed matrix in the stated order. Check n = 0 with the identity matrix when it is included.',
'Treat k as a constant during differentiation. Use every chain and product contribution; a step in 2n requires two differentiations.',
'Calculate enough initial cases to form a precise conjecture, then prove it. Keep all deductions separate from the proof itself.']
def hint(l,key):
 if key=='stop':return HINTS[l-1]
 if l==1 and key=='practice-5':return 'Evaluate each candidate index. A factorisation with two factors larger than one supplies a counterexample.'
 if l==5 and key=='practice-4':return r'Multiply the assumed bound by the positive factor $\frac32$, then subtract the next target. Analyse when the extra term is zero.'
 if l==6:return HINTS[l-1]+' If a power is factored out or renamed q, apply that same normalisation to every entry.'
 if l==7 and key=='practice-5':return 'Differentiate the first three times, retaining the alternating signs. In the induction step the factorial index also increases by one.'
 if l==8 and key=='practice-7':return 'Use consecutive factorials for the conjecture. A sum beginning at 5 is the larger partial sum minus the one ending at 4.'
 return HINTS[l-1]
assert len(CELLS)==66 and sum(len(l['practice'])for l in PARSED)==50

# Fresh primary and spaced-review pairs: independently written data and complete proofs.
def fresh(l,j,v,prompt,fields,solution,hint0=None):
 VARIANTS[l,j,v]=dict(prompt=prompt+'\n\nWrite the complete induction proof on paper. These named checkpoints test its components; compare all four proof stages with the worked solution.',fields=fields,solution=solution,hint=hint0 or HINTS[l-1])
def finish(start):return '\n\n**Conclusion.** The starting case and the implication for every integer $k\\geq '+str(start)+'$ establish the result for all integers $n\\geq '+str(start)+'$, by mathematical induction.'
def summation_work(term,F,start):
 return '**Base case.** Both sides equal '+P(F.subs(n,start))+' at $n='+str(start)+'$.\n\n**Inductive hypothesis.** Assume $S_k='+tex(F.subs(n,k))+'$ for an arbitrary allowed integer $k$.\n\n**Inductive step.** Add only the new summand:\n\n$$S_{k+1}='+tex(F.subs(n,k))+'+('+tex(term.subs(r,k+1))+')='+tex(S.factor(F.subs(n,k+1)))+'.$$\n\nThis is precisely the conjecture at the next index.'+finish(start)
def recurrence_work(F,G,start,initial):
 return '**Base case.** The proposed expression gives '+P(initial)+' at $n='+str(start)+'$, matching the initial value.\n\n**Inductive hypothesis.** Assume $u_k='+tex(F.subs(n,k))+'$ for one arbitrary allowed integer.\n\n**Inductive step.** Substitute that assumption into the given recurrence, rather than assuming its conclusion:\n\n$$u_{k+1}='+tex(G.subs(u,F.subs(n,k)))+'='+tex(F.subs(n,k+1))+'.$$\n\nThe final expression is the formula with its index increased by one.'+finish(start)
def matrix_work(A,F,start=0):
 A=S.Matrix(A);F=S.Matrix(F)
 return '**Base case.** At $n='+str(start)+'$, the proposed expression equals '+P(A**start)+'.\n\n**Inductive hypothesis.** Assume $A^k='+tex(F.subs(n,k))+'$ for an arbitrary allowed integer.\n\n**Inductive step.** Multiply by the stated matrix on the right:\n\n$$A^{k+1}=A^k A.$$\n\nSubstitution and row-by-column multiplication give\n\n$$A^{k+1}='+tex(S.simplify(F.subs(n,k)*A))+'.$$\n\nRewrite the powers and factors to obtain\n\n$$A^{k+1}='+tex(F.subs(n,k+1))+'.$$'+finish(start)
for l in range(1,9):
 for j in range(1,4):
  for v in [0,1]:
   tag=f'fresh-{l}-{j}-{v}';seed=l+j+v
   if l==1:
    if j==1:
     start=v*2;initial=3+v;increment=2+v;F=initial+increment*(n-start);recproof(tag,F,u+increment,start,initial);fresh(l,j,v,'A sequence has $u_'+str(start)+'='+str(initial)+'$ and $u_{n+1}=u_n+'+str(increment)+'$ for integers $n\\geq '+str(start)+'$. Conjecture a formula and prove it.',[number('start','Starting index',start),cp('formula','Proposed formula in n',F,'n'),cp('next','Next-case value in k',F.subs(n,k+1))],recurrence_work(F,u+increment,start,initial))
    elif j==2:
     c=3+2*v;F=n*n+n+c;verify(tag+' even increment',F.subs(n,k+1)-F.subs(n,k),2*k+2);fresh(l,j,v,'A student claims $n^2+n+'+str(c)+'$ is even for every positive integer. They calculate an even difference between consecutive values. Identify the flaw and prove the correct parity statement.',[number('base','Value at n = 1',c+2),cp('increment','Difference of consecutive expressions, in k',2*k+2),reason('The base is odd; adding an even increment keeps every later value odd.',['An even increment makes every value even regardless of the base.','Checking n = 1 alone establishes every later case.'],seed)],'**Base case.** At $n=1$ the expression equals '+str(c+2)+', which is odd; the original claim fails.\n\n**Inductive hypothesis.** Assume the kth value is odd.\n\n**Inductive step.** The next value differs by $2(k+1)$, an even integer, so it is also odd. This proves the corrected parity claim.'+finish(1))
    else:
     start=2+v;term=2*r+v;F=n*(n+1)+v*n-((start-1)*start+v*(start-1));sumproof(tag,term,F,start);fresh(l,j,v,'For $S_n=\\sum_{r='+str(start)+'}^n('+tex(term)+')$, prove $S_n='+tex(F)+'$ for every integer $n\\geq '+str(start)+'$.',[number('start','First allowed index',start),number('base','Starting sum',term.subs(r,start)),cp('next','New summand, in k',term.subs(r,k+1)),cp('target','Next complete sum, in k',F.subs(n,k+1))],summation_work(term,F,start))
   elif l==2:
    if j==1:
     c=1+3*v;term=r*(2*r+c);F=n*(n+1)*(4*n+2+3*c)/6;sumproof(tag,term,F);fresh(l,j,v,'Prove by induction that $\\sum_{r=1}^n '+tex(term)+'='+tex(F)+'$ for every positive integer $n$.',[number('base','Starting value',term.subs(r,1)),cp('next','New summand, in k',term.subs(r,k+1)),cp('target','Complete next-case expression, in k',F.subs(n,k+1))],summation_work(term,F,1))
    elif j==2:
     start=2+v;term=r*r-r;F=n*(n*n-1)/3-S.summation(term,(r,1,start-1));sumproof(tag,term,F,start);fresh(l,j,v,'Conjecture and prove a formula for $S_n=\\sum_{r='+str(start)+'}^n(r^2-r)$, where $n\\geq '+str(start)+'$.',[number('base','Starting sum',term.subs(r,start)),cp('formula','Conjectured complete sum, in n',F,'n'),cp('next','New summand, in k',term.subs(r,k+1))],summation_work(term,F,start))
    else:
     b=3+v;F=b*(b**n-1)/(b-1);term=b**r;sumproof(tag,term,F);fresh(l,j,v,'Calculate the first three sums of $'+str(b)+'+'+str(b*b)+'+'+str(b**3)+r'+\cdots+'+str(b)+r'^n$. Conjecture the complete sum and prove it. For the last field set $q='+str(b)+'^k$ and give $S_{k+1}$ as a function of $q$.',[number('s1','First partial sum',b),number('s2','Second partial sum',b+b*b),number('s3','Third partial sum',b+b*b+b**3),cp('next','Next partial sum in q',b*(b*q-1)/(b-1),'q')],summation_work(term,F,1))
   elif l==3:
    if j==1:
     b=4+2*v;d=b-1;F=b**n-1;B=divproof(tag,F,d,b);verify(tag+' exact addition',B,d);fresh(l,j,v,'Prove that $'+str(b)+'^n-1$ is divisible by '+str(d)+' for every non-negative integer $n$. Use $f(k+1)=A f(k)+C$ for the checkpoint.',[number('base','Starting expression value',0),number('a','Multiplier A',b),number('c','Addition C',d)],'**Base case.** The expression is zero at $n=0$.\n\n**Inductive hypothesis.** Assume $'+str(b)+'^k-1='+str(d)+'m$ for an integer $m$.\n\n**Inductive step.**\n\n$$f(k+1)='+str(b)+'(f(k)+1)-1='+str(d)+'('+str(b)+'m+1).$$\n\nThe bracket is an integer.'+finish(0))
    elif j==2:
     c=11+6*v;F=n**3+c*n;B=divproof(tag,F,6,1,1);quotient=S.factor(B/6);fresh(l,j,v,'Prove $n^3+'+str(c)+'n$ is divisible by 6 for all positive integers $n$. Give the increment divided by 6 as a polynomial in $k$, and justify why it is an integer.',[number('base','Starting expression value',1+c),cp('quotient','Increment divided by 6, in k',quotient),reason('Consecutive integers k and k+1 have even product.',['Both consecutive integers are even.','Dividing any integer by six gives an integer.'],seed)],'**Base case.** The value at one is '+str(c+1)+', divisible by six.\n\n**Inductive hypothesis.** Write the kth expression as $6m$.\n\n**Inductive step.** The increment is\n\n$$'+tex(B)+'=6\\left('+tex(quotient)+r'\right).$$\n\nIts quotient equals $\frac{k(k+1)}2+'+str((c+1)//6)+'$, an integer because one of two consecutive integers is even. Add this integer to $m$.'+finish(1))
    else:
     a,b=7+2*v,2+2*v;d=a-b;F=a**n-b**n;B=divproof(tag,F,d,a,1);verify(tag+' scaled exponential bridge',B,d*b**k);fresh(l,j,v,'Prove that $'+str(a)+'^n-'+str(b)+'^n$ is divisible by '+str(d)+' for every positive integer $n$. Use $f(k+1)=A f(k)+C\\,'+str(b)+'^k$.',[number('base','Starting expression value',d),number('a','Multiplier A',a),number('c','Coefficient C',d)],'**Base case.** The value at one is '+str(d)+'.\n\n**Inductive hypothesis.** Assume $f(k)='+str(d)+'m$ with integer $m$.\n\n**Inductive step.** Subtract '+str(a)+' times the kth expression:\n\n$$f(k+1)-'+str(a)+'f(k)='+str(d)+r'\cdot '+str(b)+'^k.$$\n\nHence $f(k+1)='+str(d)+'('+str(a)+'m+'+str(b)+'^k)$, an integer multiple.'+finish(1))
   elif l==4:
    if j==1:
     b=2+v;L=3+v;delta=2+v;initial=L+delta;G=b*u+(1-b)*L;F=L+delta*b**n;recproof(tag,F,G,0,initial);fresh(l,j,v,'A sequence has $u_0='+str(initial)+'$ and $u_{n+1}='+tex(G)+'$. Calculate two more terms, conjecture $u_n$ and prove it. For the final field use $q='+str(b)+'^k$.',[number('u1','u one',F.subs(n,1)),number('u2','u two',F.subs(n,2)),cp('next','Next recurrence value in q',L+delta*b*q,'q')],recurrence_work(F,G,0,initial))
    elif j==2:
     c=3+v;F=1/(c*n+1);G=u/(c*u+1);recproof(tag,F,G,0,1);fresh(l,j,v,'Let $u_0=1$ and $u_{n+1}='+tex(G)+'$. Prove $u_n='+tex(F)+'$ for non-negative integers. Justify every denominator.',[expr('formula','Closed form in n',F,'n'),cp('denominator','Denominator of next term, in k',c*(k+1)+1),reason('The assumed term is positive, so the recurrence denominator is positive.',['A quotient is defined even when its denominator is zero.','The first denominator being non-zero proves every later denominator without the step.'],seed)],recurrence_work(F,G,0,1)+'\n\nThe induction hypothesis also gives $u_k>0$, so the denominator $'+str(c)+'u_k+1$ is positive at every step.')
    else:
     L=3+v;d=1+v;G=2*L-u;F=L+d*(-1)**n;recproof(tag,F,G,0,L+d);fresh(l,j,v,'Let $u_0='+str(L+d)+'$ and $u_{n+1}='+tex(G)+'$. Conjecture and prove the formula. In the final field set $q=(-1)^k$.',[number('u1','u one',L-d),number('u2','u two',L+d),cp('next','Next recurrence value in q',L-d*q,'q')],recurrence_work(F,G,0,L+d)+'\n\nUse $-(-1)^k=(-1)^{k+1}$. The alternating values do not imply strict monotonicity.')
   elif l==5:
    if j==1:
     L=3+v;initial=L-1-v;G=(2*u+L)/3;gap=S.cancel(L-G);difference=S.cancel(G-u);verify(tag+' positive gap',gap,2*(L-u)/3);fresh(l,j,v,'A sequence satisfies $u_1='+str(initial)+'$ and $u_{n+1}='+tex(G)+'$. Prove it stays below '+str(L)+' and hence show it is strictly increasing. Use $u$ for the current term in the expression fields.',[expr('gap','Upper bound minus next term, in u',gap,'u'),expr('difference','Next term minus current term, in u',difference,'u'),pick('trend','Monotonic behaviour','Increasing',['Decreasing','Constant'],seed)],'**Base case.** '+str(initial)+' is below '+str(L)+'.\n\n**Inductive hypothesis.** Assume $u_k<'+str(L)+'$.\n\n**Inductive step.** The next gap is $\\frac{2('+str(L)+'-u_k)}3>0$, so the upper bound holds at the next index.'+finish(1)+'\n\nFor monotonicity, $u_{n+1}-u_n=\\frac{'+str(L)+'-u_n}3>0$. The bound supplies the sign; boundedness alone would not imply an increase.')
    elif j==2:
     L=2+v;initial=L+2;G=(L+1)*u/(u+1);gap=S.cancel(G-L);difference=S.cancel(G-u);verify(tag+' gap',(G-L),(u-L)/(u+1));fresh(l,j,v,'Let $u_1='+str(initial)+'$ and $u_{n+1}='+tex(G)+'$. Prove $u_n>'+str(L)+'$ for every positive integer and then show the sequence decreases. Use $u$ for the current term.',[expr('gap','Next term minus lower bound, in u',gap,'u'),expr('difference','Next term minus current term, in u',difference,'u'),reason('The lower bound makes the denominator positive and the monotonicity numerator negative.',['Any positive sequence must be decreasing.','The denominator sign is irrelevant.'],seed)],'**Base case.** '+str(initial)+' exceeds '+str(L)+'.\n\n**Inductive hypothesis.** Assume $u_k>'+str(L)+'$, so $u_k+1>0$.\n\n**Inductive step.**\n\n$$u_{k+1}-'+str(L)+'=\\frac{u_k-'+str(L)+'}{u_k+1}>0.$$'+finish(1)+'\n\nThe separate difference is $\\frac{u_n('+str(L)+'-u_n)}{u_n+1}<0$, which proves strict decrease.')
    else:
     upper=4+v;initial=3+v;G=(2*u+5)/(u+2);lo=S.cancel(G-2);hi=S.cancel(upper-G);verify(tag+' lower positive gap',lo,1/(u+2));fresh(l,j,v,'Let $u_1='+str(initial)+'$ and $u_{n+1}='+tex(G)+'$. Prove $2<u_n\\leq '+str(upper)+'$ for all positive integers, and justify that the recurrence is always defined.',[expr('lower','Next term minus 2, in u',lo,'u'),expr('upper','Upper bound minus next term, in u',hi,'u'),reason('The assumed lower bound makes the denominator positive at the next step.',['A finite set of computed terms proves all denominators are non-zero.','A two-sided bound implies an increase without a difference calculation.'],seed)],'**Base case.** The initial value lies in the requested interval.\n\n**Inductive hypothesis.** Assume $2<u_k\\leq '+str(upper)+'$, giving $u_k+2>0$.\n\n**Inductive step.**\n\n$$u_{k+1}-2=\\frac1{u_k+2}>0,$$\n\n$$'+str(upper)+'-u_{k+1}='+tex(hi.subs(u,S.Symbol('u_k')))+ '>0.$$\n\nThe numerator and denominator are positive under the hypothesis. This establishes both bounds and definedness.'+finish(1))
   elif l==6:
    if j==1:
     c=3+v;A=S.Matrix([[1,0],[c,1]]);F=S.Matrix([[1,0],[c*n,1]]);matrixproof(tag,A,F,1);fresh(l,j,v,'For $A='+tex(A)+'$, calculate $A^2,A^3$, conjecture $A^n$ and prove it for positive integers.',[mat('square','A squared',A**2),mat('cube','A cubed',A**3),mat('next','Complete next matrix in k',F.subs(n,k+1),'k')],matrix_work(A,F,1))
    elif j==2:
     a,c=2+v,3+v;A=S.Matrix([[a,c],[0,a]]);F=S.Matrix([[a**n,c*n*a**(n-1)],[0,a**n]]);matrixproof(tag,A,F,1);fresh(l,j,v,'For $A='+tex(A)+'$, conjecture and prove its positive integer powers. In the final grid remove the common factor $'+str(a)+'^k$ from $A^{k+1}$.',[mat('square','A squared',A**2),mat('next','Normalised next matrix in k',[[a,c*(k+1)],[0,a]],'k')],matrix_work(A,F,1))
    else:
     a,b=4-v,1+v;A=S.Matrix([[a,b],[b,a]]);high,low=a+b,a-b;F=S.Matrix([[(high**n+low**n)/2,(high**n-low**n)/2],[(high**n-low**n)/2,(high**n+low**n)/2]]);matrixproof(tag,A,F);fresh(l,j,v,'For $A='+tex(A)+'$, calculate two more powers, then conjecture and prove $A^n$ for non-negative integers. Write the conjectured diagonal as $C\\,'+str(high)+'^n+D\\,'+str(low)+'^n$.',[mat('square','A squared',A**2),mat('cube','A cubed',A**3),number('c','Coefficient C',S.Rational(1,2)),number('d','Coefficient D',S.Rational(1,2))],matrix_work(A,F))
   elif l==7:
    if j==1:
     a,b,c=2+v,1-3*v,3-v;f=(a*x+b)*S.exp(c*x);F=c**n*(a*x+b+n*S.Rational(a,c))*S.exp(c*x);derivativeproof(tag,f,F);first=S.expand(S.diff(f,x)/S.exp(c*x));next0=a*x+b+(k+1)*S.Rational(a,c);fresh(l,j,v,'Calculate initial derivatives of $f(x)='+tex(f)+'$, conjecture $f^{(n)}(x)$ and prove it for $n\\geq0$. In the first field remove $e^{'+str(c)+'x}$; in the last remove $'+str(c)+'^{k+1}e^{'+str(c)+'x}$ from $f^{(k+1)}(x)$.',[cp('first','First derivative polynomial',first,'x'),field('next','Next normalised polynomial in k and x',next0,'polynomial',variables=['k','x'])],'**Base case.** The conjecture\n\n$$f^{(n)}(x)='+tex(F)+'$$\n\nreduces to the original function at $n=0$.\n\n**Inductive hypothesis.** Assume this expression at $n=k$.\n\n**Inductive step.** Differentiate both factors, treating $k$ as constant. The exponential contributes a factor '+str(c)+' and differentiating the polynomial contributes '+str(a)+'. After extracting the stated factors, the remaining polynomial is '+P(next0)+'. This is exactly the conjecture at $k+1$.'+finish(0))
    elif j==2:
     a,b=3-v,2+3*v;f=1/(a*x+b);F=(-a)**n*S.factorial(n)/(a*x+b)**(n+1);derivativeproof(tag,f,F);fresh(l,j,v,'For $f(x)='+tex(f)+'$, conjecture and prove its nth derivative for non-negative integers. State the excluded x-value. For the last field retain $(-'+str(a)+')^k k!$ and extract $( '+str(a)+'x+'+str(b)+')^{-k-2}$ from the next derivative.',[expr('first','First derivative',S.diff(f,x),'x'),number('excluded','Excluded x-value',-S.Rational(b,a)),cp('factor','Remaining next coefficient in k',-a*(k+1))],'**Base case.** At $n=0$ the conjecture '+P(F)+' equals the given reciprocal.\n\n**Inductive hypothesis.** Assume it at $n=k$ on the stated domain.\n\n**Inductive step.** Differentiating the power introduces the factor $-'+str(a)+'(k+1)$. Combining it with $(-'+str(a)+')^k k!$ gives $(-'+str(a)+')^{k+1}(k+1)!$. The denominator power increases by one. The denominator is non-zero throughout the stated domain.'+finish(0))
    else:
     c=3-v;f=S.cos(c*x)if v==0 else S.sin(c*x);F=(-c*c)**n*f;derivativeproof(tag,f,F,0,2);fresh(l,j,v,'For $f(x)='+tex(f)+'$, conjecture a formula for $f^{(2n)}(x)$ and prove it for non-negative integers. State the number of differentiations in one inductive step and the factor they introduce.',[number('steps','Differentiations per inductive step',2),number('factor','Factor introduced',-c*c),formula('Choose the index reached after the step',r'2(k+1)',[r'2k+1',r'k+1'],seed)],'**Base case.** At $n=0$, $f^{(0)}=f$.\n\n**Inductive hypothesis.** Assume $f^{(2k)}(x)=(-'+str(c*c)+')^k '+tex(f)+'$.\n\n**Inductive step.** Differentiate twice, introducing the factor $-'+str(c*c)+'$. The result is $(-'+str(c*c)+')^{k+1}'+tex(f)+'$ and the order is $2k+2=2(k+1)$. One differentiation would reach the wrong derivative order.'+finish(0))
   else:
    if j==1:
     shift=2+v;term=(r+shift)*S.factorial(r+shift);F=S.factorial(n+shift+1)-S.factorial(shift+1);sumproof(tag,term,F);end=3;deduction=S.summation(term,(r,2,end));fresh(l,j,v,'For $T_n=\\sum_{r=1}^n(r+'+str(shift)+')(r+'+str(shift)+')!$, calculate $T_1,T_2,T_3$, conjecture $T_n$ and prove it. Hence find the sum of terms with indices 2 and 3.',[number('t1','First partial sum',F.subs(n,1)),number('t2','Second partial sum',F.subs(n,2)),number('t3','Third partial sum',F.subs(n,3)),number('deduction','Sum of terms with indices 2 and 3',deduction)],summation_work(term,F,1)+'\n\nThe required range is $T_3-T_1$, not $T_3$. Its value is '+P(deduction)+'.')
    elif j==2:
     b=2+v;L=-3+2*v;delta=4-v;initial=L+delta;G=b*u+(1-b)*L;F=L+delta*b**(n-1);recproof(tag,F,G,1,initial);sumF=delta*(b**n-1)/(b-1);sumproof(tag+' shifted sum',delta*b**(r-1),sumF);fresh(l,j,v,'Let $a_1='+str(initial)+'$ and $a_{n+1}='+tex(G).replace('u','a_n')+'$. Calculate the next three terms, conjecture and prove $a_n$, then find $\\sum_{r=1}^n('+tex(S.Symbol('a_r')-L)+')$. Use $q='+str(b)+'^k$ for the next value and $z='+str(b)+'^n$ for the sum.',[number('a2','a two',F.subs(n,2)),number('a3','a three',F.subs(n,3)),number('a4','a four',F.subs(n,4)),cp('next','Next recurrence value in q',L+delta*q,'q'),cp('sum','Requested sum in z',delta*(z-1)/(b-1),'z')],recurrence_work(F,G,1,initial).replace('u_','a_')+'\n\nAfter subtracting the fixed point '+P(L)+', the terms form a geometric sequence with first term '+P(delta)+' and ratio '+P(b)+'. Therefore the sum is '+P(sumF)+'.')
    else:
     c=3+v;A=S.Matrix([[1,c],[0,1]]);F=S.Matrix([[1,c*n],[0,1]]);matrixproof(tag,A,F);value=2+v;p0=5+v;startx=1+v;target=startx+c*p0*value;fresh(l,j,v,'Let $A='+tex(A)+'$. Calculate $A^2$, conjecture and prove $A^n$ for non-negative integers. If $A^p\\begin{pmatrix}'+str(startx)+r'\\'+str(value)+r'\end{pmatrix}=\begin{pmatrix}'+str(target)+r'\\'+str(value)+r'\end{pmatrix}$, find the non-negative integer $p$.',[mat('square','A squared',A**2),mat('next','Next complete matrix in k',F.subs(n,k+1),'k'),number('p','Required integer p',p0)],matrix_work(A,F)+'\n\nThe first coordinate gives $'+str(startx)+'+'+str(c*value)+'p='+str(target)+'$, so $p='+str(p0)+'$. Substitution checks the second coordinate as well.')
assert len(VARIANTS)==48

# All 24 worked-example pathways, separately verified from their checked exercises.
recproof('WE7.1.1',3*2**n,2*u,0,3);recproof('WE7.1.2',3*2**(n-1)-1,2*u+1,2,5);verify('WE7.1.3 parity increment',(k+1)**2+(k+1)+1-(k*k+k+1),2*(k+1));assert (1+1+1)%2==1
sumproof('WE7.2.1',r*(r+2),n*(n+1)*(2*n+7)/6);sumproof('WE7.2.2',2*r-1,(n-2)*(n+2),3);sumproof('WE7.2.3',r*S.factorial(r),S.factorial(n+1)-1)
B=divproof('WE7.3.1',n**3-n,6,1,1);verify('WE7.3.1 quotient',B/6,k*(k+1)/2)
B=divproof('WE7.3.2',7**n-1,6,7);verify('WE7.3.2 addition',B,6)
verify('WE7.3.3 counterexample',4+5**2,29);g=4**(2*n)+5**(2*n+1);verify('WE7.3.3 corrected even-index base',g.subs(n,0),6);verify('WE7.3.3 even-index bridge',g.subs(n,k+1)-16*g.subs(n,k),9*5**(2*k+1))
recproof('WE7.4.1',3**(n-1)+2,3*u-4,1,3);recproof('WE7.4.2',4*2**n-3,2*u+3,0,1);recproof('WE7.4.3',1/(n+1),u/(u+1),0,1)
verify('WE7.5.1 upper gap',2-(u+4)/3,(2-u)/3);verify('WE7.5.1 increase',(u+4)/3-u,2*(2-u)/3)
verify('WE7.5.2 lower gap',(u+3)/(u+1)-1,2/(u+1));verify('WE7.5.2 upper gap',2-(u+3)/(u+1),(u-1)/(u+1))
verify('WE7.5.3 positive gap',5*(1+4*k)-(1+4*(k+1)),16*k)
matrixproof('WE7.6.1',[[1,3],[0,1]],[[1,3*n],[0,1]],1)
matrixproof('WE7.6.2',[[2,1],[0,3]],[[2**n,3**n-2**n],[0,3**n]],1)
matrixproof('WE7.6.3',[[2,1],[1,2]],[[(3**n+1)/2,(3**n-1)/2],[(3**n-1)/2,(3**n+1)/2]])
derivativeproof('WE7.7.1',(3*x+2)*S.exp(x),(3*x+3*n+2)*S.exp(x),1)
derivativeproof('WE7.7.2',1/(2*x+1),(-2)**n*S.factorial(n)/(2*x+1)**(n+1))
derivativeproof('WE7.7.3',S.sin(3*x),(-9)**n*S.sin(3*x),1,2)
sumproof('WE7.8.1',r*(r+1),n*(n+1)*(n+2)/3);verify('WE7.8.1 range deduction',S.summation(r*(r+1),(r,11,20)),2640)
recproof('WE7.8.2',5+(S.Rational(3,4))**(n-1),(3*u+5)/4,1,6);verify('WE7.8.2 lower gap',(3*u+5)/4-5,3*(u-5)/4);verify('WE7.8.2 decrease',(3*u+5)/4-u,(5-u)/4)
matrixproof('WE7.8.3',[[1,2],[2,1]],[[(3**n+(-1)**n)/2,(3**n-(-1)**n)/2],[(3**n-(-1)**n)/2,(3**n+(-1)**n)/2]],1)
# The source raster formula diagrams become semantic HTML and KaTeX, never SVG formula images.
IMAGES={
'diagrams/01_chain.svg':md(r'''| Stage | What establishes it? |
| --- | --- |
| $P_{n_0}$ | Check the starting case directly. |
| $P_k\Rightarrow P_{k+1}$ | Use the same implication for every allowed integer. |
| All $n\geq n_0$ | The established first case starts the whole chain. |'''),
'diagrams/02_bridge.svg':md(r'''| Part of the bridge | Expression |
| --- | --- |
| Assumed sum | $S_k=F(k)$ |
| The one new term | $t_{k+1}$ |
| Required target | $S_{k+1}=F(k)+t_{k+1}=F(k+1)$ |''')}
# Reconstruct the actual bounded sequence with native vectors and readable tick labels.
ASSET=ROOT/'public/assets/study/9231/fp1-induction-v2/bounded-sequence.svg';ASSET.parent.mkdir(exist_ok=True,parents=True)
values=[S.Rational(1)]
for i in range(7):values.append(S.simplify((values[-1]+4)/3))
assert all(values[i]<values[i+1]<2 for i in range(7))
svg=['<svg xmlns="http://www.w3.org/2000/svg" width="480" height="300" viewBox="0 0 480 300" role="img"><title>A bounded increasing sequence</title><desc>The eight plotted terms begin at one and increase towards two from below. The plot suggests the claim; induction establishes it for every positive index.</desc><rect width="480" height="300" fill="white"/>']
px=lambda i:55+(i-1)*52;py=lambda y:245-(float(y)-1)*175
for value,label in [(1,'1'),(S.Rational(3,2),'1.5'),(2,'2')]:
 yy=py(value);svg.append(f'<path d="M55 {yy:.2f}H430" fill="none" stroke="#e5eaf3"/><text x="40" y="{yy+5:.2f}" text-anchor="end" font-family="Arial,sans-serif" font-size="16" fill="#192c4a">{label}</text>')
svg.append('<path d="M55 50V245H440" fill="none" stroke="#8899b2" stroke-width="1.4"/>')
for i in range(1,9):svg.append(f'<text x="{px(i)}" y="267" text-anchor="middle" font-family="Arial,sans-serif" font-size="16" fill="#192c4a">{i}</text>')
svg.append(f'<path d="M55 {py(2)}H430" stroke="#bf6d15" stroke-width="2" stroke-dasharray="7 5" fill="none"/>')
svg.append('<polyline points="'+' '.join(f'{px(i+1)},{py(v):.3f}'for i,v in enumerate(values))+'" fill="none" stroke="#2855e8" stroke-width="2.5"/>')
for i,v in enumerate(values):svg.append(f'<circle cx="{px(i+1)}" cy="{py(v):.3f}" r="4" fill="#2855e8"/>')
svg.append('<text x="440" y="244" font-family="Arial,sans-serif" font-size="17" fill="#192c4a">n</text><text x="27" y="37" font-family="Arial,sans-serif" font-size="17" fill="#192c4a">uₙ</text><text x="325" y="51" font-family="Arial,sans-serif" font-size="15" fill="#99520c">Upper bound</text><text x="240" y="291" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" fill="#192c4a">The graph suggests the result; induction proves every index.</text></svg>')
ASSET.write_text(''.join(svg),encoding='utf8');IMAGES['diagrams/05_bounded.svg']=para('<img src="/assets/study/9231/fp1-induction-v2/bounded-sequence.svg" alt="Eight terms increase from one towards the upper bound two; induction proves the full claim." width="480" height="300">')
DIAGRAMS=dict(sourcePdf='Maths4U_9231_FP1_Chapter07_Proof_by_Induction_v2_Review.pdf',pdfSha256='dc0ccdc5ab24a0fac8bc54225c3a7e46b96c4d225d45796583cfa84cd4637c1e',sourceReferences=3,formulaDiagramsAsHtml=2,svgAssets=1,assets=[dict(src='/assets/study/9231/fp1-induction-v2/bounded-sequence.svg',width=480,height=300,sha256=hashlib.sha256(ASSET.read_bytes()).hexdigest(),values=[val(v)for v in values])])
DESCRIPTIONS=[
'Build a complete induction proof using its actual starting index, an arbitrary hypothesis, a forward implication and a precise conclusion.',
'Prove finite-sum identities, preserve their lower limits, and add exactly the new summand before matching the next target.',
'Prove divisibility by forming an integer-multiple bridge, including polynomial increments and scaled exponential expressions.',
'Conjecture and prove recurrence formulae using the initial condition, the original recurrence and justified non-zero denominators.',
'Prove recurrence bounds with denominator signs, distinguish boundedness from monotonicity, and check an elementary exponential inequality.',
'Conjecture and prove matrix powers with ordered multiplication, the identity at index zero and complete row-by-column working.',
'Prove general derivative formulae, including factorial and chain factors, product rules and two differentiations per even-index step.',
'Form conjectures from initial cases, select the induction bridge, and connect proofs to sums, recurrence deductions and matrix applications.']
HEADINGS=[('Why does a starting case need a forward implication?','What makes the complete argument valid?'),('Which new summand must I add?','How do I reach exactly the next-case target?'),('How do I express divisibility as an integer multiple?','Which subtraction exposes the inductive bridge?'),('Does my conjecture satisfy the given initial value?','How does the recurrence establish the next case?'),('Which signed gap proves the bound?','How can the bound justify monotonicity?'),('Which matrix multiplication carries the hypothesis forwards?','How do initial powers suggest a formula?'),('What remains constant when I differentiate the hypothesis?','How many differentiations reach the next index?'),('What conjecture do the initial cases suggest?','How do I prove it and make the required deductions?')]
TERMS=[
[('Proposition','A mathematical statement indexed by an integer.'),('Base case','The actual first case permitted by the question.'),('Inductive hypothesis','A temporary assumption for one arbitrary allowed index.'),('Inductive step',r'The implication $P_k\Rightarrow P_{k+1}$.'),('Conclusion','Combine the base and implication for the entire stated integer domain.'),('Counterexample','One admissible case that disproves a universal claim.')],
[('Partial sum','The sum up to the current upper index.'),('New summand',r'The term with index $r=k+1$, added exactly once.'),('Lower limit','The first index included in the sum.'),('Next-case target',r'The claimed formula with $n$ replaced by $k+1$.'),('Conjecture','A proposed formula suggested by trial cases, still requiring proof.'),('Range deduction','Subtract partial sums to retain exactly the requested indices.')],
[('Divisibility',r'$d\mid f(n)$ means $f(n)=dm$ for an integer $m$.'),('Integer multiple','A divisor multiplied by a proved integer.'),('Scaled bridge',r'Compare $f(k+1)$ with a suitable multiple of $f(k)$.'),('Polynomial increment','The difference of two consecutive polynomial expressions.'),('Parity','Whether an integer is even or odd.'),('Remainder','The part left after extracting an integer multiple of the divisor.')],
[('Recurrence','A rule defining a new term from earlier information.'),('Initial condition','The given term that chooses the required sequence.'),('Closed form','An expression for a term using its index directly.'),('Conjecture','A candidate formula inferred from computed initial terms.'),('Definedness','The recurrence has no zero denominator or forbidden operation.'),('Alternating term',r'A factor $(-1)^n$ switches sign between consecutive indices.')],
[('Upper bound','A value the terms never exceed.'),('Lower bound','A value the terms never fall below.'),('Strictly increasing',r'$u_{n+1}-u_n>0$ at every allowed step.'),('Strictly decreasing',r'$u_{n+1}-u_n<0$ at every allowed step.'),('Signed gap','A difference from the bound whose sign establishes it.'),('Equality cases','All permitted indices where an inequality becomes equality.')],
[('Matrix power','Repeated ordered multiplication of a square matrix.'),('Zero power',r'$A^0=I$, the matching identity matrix.'),('Inductive product',r'$A^{k+1}=A^kA$; retain the chosen order.'),('Normalised matrix','A known scalar factor is removed from every entry consistently.'),('Parity pattern','Even and odd powers can follow different expressions.'),('Entry check','Use all rows and columns; one matching entry does not prove the formula.')],
[('Higher derivative','A derivative obtained by repeating differentiation.'),('Zero derivative order',r'$f^{(0)}=f$.'),('Product rule','Both varying factors contribute to the next derivative.'),('Chain factor','Differentiating the inner function supplies a further factor.'),('Factorial pattern',r'Use $(k+1)k!=(k+1)!$ when the order increases.'),('Even-order step',r'To pass from $2k$ to $2k+2$, differentiate twice.')],
[('Limited trial','A small number of calculations used to suggest a conjecture.'),('Proof structure','Base case, arbitrary hypothesis, forward step and full conclusion.'),('Bridge selection','Choose addition, substitution, multiplication or differentiation for the actual claim.'),('Linked deduction','Apply a proved result to a new requested quantity.'),('Complete domain','Every integer index covered by the conclusion.'),('Independent review','Compare the entire written proof; checked components alone do not establish it.')]]
REVISION=[r'''### Four required stages
1. Check $P_{n_0}$ at the actual starting index.
2. Assume $P_k$ for one arbitrary integer $k\geq n_0$.
3. Use that hypothesis to prove $P_{k+1}$.
4. Conclude for every integer $n\geq n_0$.
A few successful tests suggest a conjecture; they do not prove every case. A counterexample is enough to disprove a universal claim. A forward step without a true starting case cannot start the chain.
''',r'''### Add exactly one new term
For $S_n=\sum_{r=a}^n t_r$, first evaluate the sum at $n=a$.
$$S_k=F(k)\quad\Longrightarrow\quad S_{k+1}=F(k)+t_{k+1}.$$
Simplify to $F(k+1)$, which you may identify as the target but may not assume. Retain the original lower limit. For a required sum from $p$ to $q$, use $F(q)-F(p-1)$. Conjecture a factorial or geometric pattern from trial cases, then give the full induction proof.
''',r'''### Prove an integer multiple
Assume $f(k)=dm$ with $m$ an integer. Find an expression such as
$$f(k+1)=a f(k)+d\,g(k)=d\big(am+g(k)\big).$$
Explain why the bracket is an integer. A polynomial increment may need the fact that $k(k+1)$ is even. For exponential terms, subtract a suitable scaled kth expression. State the correct initial index and conclude over the whole integer domain.
''',r'''### Verify a closed recurrence formula
First check $F(n_0)=u_{n_0}$, using the given initial value. Assume $u_k=F(k)$, then substitute in the original recurrence:
$$u_{k+1}=g(u_k)=g(F(k))=F(k+1).$$
The recurrence alone can have many solutions with different initial values. For rational recurrences prove the next denominator is non-zero under the hypothesis. If you rename a known power as $q$, use that substitution consistently and state the full original formula in your written proof.
''',r'''### Bounds first; monotonicity separately
For an upper bound $L$, examine $L-u_{k+1}$. For a lower bound examine $u_{k+1}-L$. Establish denominator signs from the hypothesis before manipulating an inequality.
$$u_{n+1}-u_n>0\ \Rightarrow\ \text{strict increase},$$
$$u_{n+1}-u_n<0\ \Rightarrow\ \text{strict decrease}.$$
A bound alone does not establish either behaviour. For the elementary exponential inequality, multiply by a positive factor, compare with the next target and check all equality cases.
''',r'''### Ordered matrix multiplication
Use $A^0=I$ if zero is included. Check the full matrix at the starting index, then assume its complete formula at $k$.
$$A^{k+1}=A^kA.$$
Substitute the assumed matrix and multiply row by column. Rewrite every entry in the required $k+1$ form. Factor out a common scalar from every entry, never only one. If $A^2=I$, even powers equal $I$ and odd powers equal $A$. Initial numerical powers suggest a conjecture; multiplication proves it.
''',r'''### Differentiate the hypothesis
Treat the integer $k$ as constant. Include both product-rule terms and every chain factor. Retain the stated domain of $x$.
$$\frac{\mathrm d}{\mathrm dx}\big(k!(ax+b)^{-k-1}\big)=-a(k+1)!(ax+b)^{-k-2}.$$
For claims involving $f^{(2n)}$, the next case is $f^{(2k+2)}$, requiring two differentiations. Check the correct base derivative and finish by matching the exact next formula and the complete integer range.
''',r'''### Conjecture, prove, then deduce
Compute the requested initial cases, identify an exact formula and state it precisely. Verify its first allowed case; assume it at an arbitrary allowed index and choose the appropriate bridge.
| Claim | Typical bridge |
| --- | --- |
| Finite sum | Add the new summand. |
| Recurrence | Substitute into its given rule. |
| Matrix power | Multiply in order. |
| Higher derivative | Differentiate the correct number of times. |
Keep deductions such as a range sum or a matrix parameter separate. A correct checked value does not replace the complete argument.
''']
REVISION[0]+='\n\n![Proof chain.](diagrams/01_chain.svg)';REVISION[1]+='\n\n![Inductive sum bridge.](diagrams/02_bridge.svg)'
IMAGES['revision/bounded.svg']=para('<img src="/assets/study/9231/fp1-induction-v2/bounded-sequence.svg" alt="Bounded increasing sequence" width="240" height="150">');REVISION[4]+='\n\n![Bounded sequence.](revision/bounded.svg)'
CONFIG=dict(name='induction',edition='v2',prefix='induction-v2',code='IND-V2',title='Proof by induction',source=SOURCE,base=BASE,parsed=PARSED,cells=CELLS,stops=STOPS,variants=VARIANTS,checks=CHECKS,hints=HINTS,hint=hint,images=IMAGES,workedParser=worked_review,
 ids=['fp1_induction_principle','fp1_induction_sums','fp1_induction_divisibility','fp1_induction_recurrences','fp1_induction_bounds','fp1_induction_matrices','fp1_induction_derivatives','fp1_induction_mixed'],keys=['principle','sums','divisibility','recurrences','bounds','matrices','derivatives','mixed'],descriptions=DESCRIPTIONS,headings=HEADINGS,terms=TERMS,revision=REVISION,
 revisionChecks=['State the actual base, arbitrary hypothesis, forward implication and full domain.','Identify the new summand and match the complete next-case target.','Show why the extracted quotient is an integer.','Check both the initial condition and the forward recurrence.','Justify every sign and distinguish a bound from monotonicity.','Check every matrix entry and preserve multiplication order.','Include all product, chain, factorial and index changes.','Prove the conjecture before using it for a linked deduction.'],mistakes=[[HINTS[i],'Checking several cases does not prove a statement for every integer.','The next claim is the target, never an extra assumption.']for i in range(8)],prerequisites=['Use integer indices, exact algebra and the distinction between a conjecture and a proof.','Use sums, factorials and polynomial factorisation.','Use integer multiples, powers and simple parity arguments.','Use recurrence notation, initial conditions and exact fractions.','Use inequalities and justified signs of rational expressions.','Use complete matrix multiplication and the identity matrix.','Use the chain and product rules, factorials and exact trigonometry.','Use the earlier induction bridges and keep each requested deduction separate.'],methods=['1. Read the proposition and its exact integer domain.\n2. Verify the true starting case.\n3. Assume only the arbitrary kth statement and establish its successor.\n4. Match the next target and conclude for the full stated range.']*8)
# Clean source-generator prose without altering any mathematical statement.
def clean(raw):
 return raw.replace(r'\n\n','\n\n').replace('Differentiating 0 time(s)','Using the original function').replace('Differentiating 1 time(s)','Differentiating once').replace('Differentiating 2 time(s)','Differentiating twice').replace('Differentiate the assumed identity 1 more time(s).','Differentiate the assumed identity once more.').replace('Differentiate the assumed identity 2 more time(s).','Differentiate the assumed identity twice more.')
for l in PARSED:
 l['main']=clean(l['main']);l['stopSolution']=clean(l['stopSolution'])
 for group in ['yt','practice']:
  for item in l[group].values():item['prompt']=clean(item['prompt']);item['solution']=clean(item['solution'])
for item in VARIANTS.values():
 for key in ['prompt','solution','hint']:item[key]=clean(item[key])

SOURCE_HINTS={
(1,'your-turn-1'):'Start at zero. Multiply the assumed kth expression by three; rewrite the exponential with its next index.',
(1,'your-turn-2'):'Identify the missing general implication. Checking another finite case does not supply it.',
(1,'practice-1'):'Substitute the assumed linear formula in the given addition rule, then collect the constant term.',
(1,'practice-2'):'Compare the direction of the written implication with the direction needed to carry truth from the base.',
(1,'practice-3'):r'The sum begins at two. Add the new odd term with index $k+1$, rather than adding the last term again.',
(1,'practice-4'):'The initial value is supplied at index two, so both your base and conclusion must respect that starting index.',
(1,'practice-5'):'Evaluate the displayed candidates. Factor the resulting composite value into integers larger than one.',
(1,'practice-6'):'Combine the verified base at zero and the forward implication; state the complete integer range.',
(2,'your-turn-1'):r'Substitute $k+1$ into the whole linear summand. Put both terms over a common denominator before factoring.',
(2,'your-turn-2'):r'Use $(k+1)^2-(k+1)$ for the new term. Factor it before adding it to the assumed sum.',
(2,'practice-1'):r'Both factors in the new summand change: use $(k+1)(k+4)$. Then factor the complete next sum.',
(2,'practice-2'):'Square the complete next odd number, including its constant term. The first case has only one summand.',
(2,'practice-3'):'Add the next cube to the assumed squared triangular-number expression, then factor common squares.',
(2,'practice-4'):'Keep the three consecutive factors in the new term together when combining it with the assumed sum.',
(2,'practice-5'):'The lower limit is three. Check that actual first case and retain the missing first two summands.',
(2,'practice-6'):'Compute the first three sums separately. The next power is added to the whole previous partial sum.',
(3,'your-turn-1'):'Multiply the kth expression by five before subtracting it from the next expression.',
(3,'your-turn-2'):r'Write the exponential as $9^n$ and compare the next expression with nine times the kth one.',
(3,'practice-1'):'Subtract the consecutive quadratic expressions and divide the increment by the proposed divisor.',
(3,'practice-2'):'Scale the kth expression by eleven; the remaining power of four still has the proposed divisor as a factor.',
(3,'practice-3'):r'Use $2^{3(k+1)}=8\cdot2^{3k}$ before applying the divisibility hypothesis.',
(3,'practice-4'):'Factor the increment and explain why the half-product of consecutive integers is an integer.',
(3,'practice-5'):'Scale by three so the first exponential cancels. Check both the remaining power and constant.',
(3,'practice-6'):'Write the kth power as an integer multiple of eight plus its remainder, then multiply the complete expression by nine.',
(4,'your-turn-1'):'Substitute the complete assumed expression, including the added constant, before applying the subtraction in the recurrence.',
(4,'your-turn-2'):'Divide every term of the assumed expression by three before adding the constant. Use the stated power normalisation.',
(4,'practice-1'):'Multiply the constant term as well as the exponential term. Then combine the added constant.',
(4,'practice-2'):'Calculate from the supplied zero-index term. Shift by the recurrence fixed point before conjecturing the exponential.',
(4,'practice-3'):'Insert the assumed reciprocal and simplify the denominator. Positivity also proves the next step is defined.',
(4,'practice-4'):'Subtract the entire assumed term. Negating the alternating factor changes its parity index.',
(4,'practice-5'):'Add the given expression in the current index to the assumed square, then complete the next square.',
(4,'practice-6'):'Check the conjecture at the very first given index before using any recurrence algebra.',
(5,'your-turn-1'):'First show that the next term stays above five; use that proven bound in the separate consecutive-term difference.',
(5,'your-turn-2'):'Subtract the lower bound from the next term, and subtract the next term from the upper bound. Justify the common denominator sign.',
(5,'practice-1'):'Prove both sides of the interval. An upper-bound gap and a separate monotonicity difference perform different jobs.',
(5,'practice-2'):'The lower bound makes both the current term and denominator positive. Use it again to sign the decrease.',
(5,'practice-3'):'Form gaps from two and four. Positivity of the denominator proves the recurrence continues to be defined.',
(5,'practice-4'):r'Multiply the assumed bound by positive $\frac32$, subtract the next target and identify all zero-gap cases.',
(6,'your-turn-1'):'The lower-left entry receives the new contribution during row-by-column multiplication.',
(6,'your-turn-2'):'Remove the same power of three from every entry. The off-diagonal entry receives two contributions.',
(6,'practice-1'):'At index zero the matrix must be the identity. Express each exponential entry using the same renamed power.',
(6,'practice-2'):'The lower-left entry combines the old diagonal power with the old lower-left value.',
(6,'practice-3'):'Separate even and odd indices, then express their two values using the sign-changing power.',
(6,'practice-4'):'Check all nine entries. The top-right entry receives a contribution from the existing top-middle entry.',
(6,'practice-5'):'Factor the smaller exponential out of both independent entries, retaining the different signs.',
(6,'practice-6'):'Multiply the stated matrix B, not a differently named matrix. Remove the same power of two from the full result.',
(7,'your-turn-1'):'Treat the integer index as constant. Differentiating the exponential introduces its chain factor.',
(7,'your-turn-2'):'Differentiate both the linear factor and the exponential. Only then remove their common factors.',
(7,'practice-1'):'The exponent decreases by one and supplies an extra negative factor. Convert it into the next factorial.',
(7,'practice-2'):'A step in the even derivative index needs two differentiations and their combined chain factors.',
(7,'practice-3'):'Write cosine as a sine with a phase shift, then compare the shift with the next-index conjecture.',
(7,'practice-4'):'Use the product rule before extracting the next alternating sign; that extraction changes every polynomial sign.',
(7,'practice-5'):'Write the first three derivatives, retaining alternating signs. The next coefficient includes the current integer index.',
(7,'practice-6'):'Differentiate the quadratic factor as well as the exponential, then collect the new coefficients.',
(8,'your-turn-1'):'Multiply the assumed kth expression by thirteen before comparing with the next expression.',
(8,'your-turn-2'):'The exponential factor stays the same. Track the linear polynomial through three derivatives and the general step.',
(8,'practice-1'):'Replace the index in both factors of the new summand, then match the complete factorised target.',
(8,'practice-2'):r'View the exponential as $25^n$ and subtract twenty-five times the kth expression.',
(8,'practice-3'):'Calculate from the given first term, then shift by the recurrence fixed point before conjecturing the formula.',
(8,'practice-4'):'The bound must establish a positive denominator before you use it in the monotonicity difference.',
(8,'practice-5'):'Retain the upper-right entry when multiplying. The conjecture must match all entries in each initial power.',
(8,'practice-6'):'Every differentiation has a product contribution and an exponential chain factor. Retain the same normalisation in the final checkpoint.',
(8,'practice-7'):'The factorial shift is visible in the first three sums. A range beginning at five requires subtracting the sum ending at four.',
(8,'practice-8'):'The algebra may be correct while its logical direction is wrong. Start with the arbitrary kth divisibility statement.',
(8,'practice-9'):'Keep the name B throughout. After proving the matrix formula, use the first coordinate to find the integer parameter.',
(8,'practice-10'):'Add two to each computed term to reveal the geometric pattern. Prove the conjecture before summing the shifted terms.'}
base_hint=hint
def hint(l,key):return SOURCE_HINTS.get((l,key),base_hint(l,key))
CONFIG['hint']=hint
FRESH_HINTS={
1:['Check the actual initial index before substituting the linear conjecture.','A consecutive difference cannot rescue a false starting case.','Respect the lower limit and add the next indexed summand once.'],
2:['Expand or factor the complete new product after substituting the next index.','Account for every omitted term below the lower limit.','The next power is added to the whole previous partial sum.'],
3:['Compare with the stated base times the kth exponential expression.','An integer half-product needs a parity justification.','Cancel one exponential with a scaled bridge, leaving an explicit divisor.'],
4:['Shift by the fixed point to identify the exponential contribution.','Positivity of the conjectured reciprocal also proves the next denominator is non-zero.','Subtract the complete alternating term and reverse its sign.'],
5:['An upper-bound gap proves the bound; a separate difference proves increase.','The lower bound supplies every sign needed for strict decrease.','Check both gaps and the denominator under the same hypothesis.'],
6:['Use every row and column of the assumed power.','A common exponential factor must be removed from every entry.','Compare the two independent entries in the initial powers, then prove the resulting pattern.'],
7:['Keep both product-rule contributions before normalising.','Retain both the inner chain factor and the new factorial factor.','Increase the even derivative index by two, not by one.'],
8:['Subtract partial sums to isolate the requested factorial range.','Prove the shifted geometric formula before using its sum.','First establish the matrix power, then solve the coordinate equation.']}
for (l,j,v),item in VARIANTS.items():item['hint']=FRESH_HINTS[l][j-1]

if __name__=='__main__':
 report=build(CONFIG);report.update(sourceOriginalSha256='2568cb3ad0390e352ea58ec959162ec0b0b1a658c0f9c2d14f85f1763ed50a1f',sourceErrata=ERRATA,diagrams=DIAGRAMS,scope='Owner v2 only: no removed strong-induction, factorial-inequality or advanced inequality extension.');writejson('induction-learning-v2-verification.json',report)
