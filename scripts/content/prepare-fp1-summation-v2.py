"""Owner Summation of series v2, complete source coverage and exact checks."""
from fp1_owner_learning import *
r,n,m=S.symbols('r n m',integer=True,positive=True)
SOURCE=OUT/'summation-source-v2.md';BASE=json.loads((OUT/'summation-v1.json').read_text(encoding='utf8'));PARSED=parse_source(SOURCE.read_text(encoding='utf8'),3)
CELLS={};CHECKS=[];VARIANTS={}
def verify(tag,a,b):
 assert S.simplify(a-b)==0,(tag,a,b);CHECKS.append(tag)
from functools import lru_cache
@lru_cache(None)
def finite_formula(f,start=1):
 f=S.cancel(f)
 if S.denom(f).free_symbols==set():
  p=S.Poly(f,r);powers={0:n,1:n*(n+1)/2,2:n*(n+1)*(2*n+1)/6,3:n*n*(n+1)**2/4}
  assert p.degree()<=3,f
  return S.factor(sum(c*powers[k[0]]for k,c in p.terms()))
 apart=S.apart(f,r);parts=[]
 for t in S.Add.make_args(apart):
  num,den=S.fraction(t);pd=S.Poly(den,r);assert pd.degree()==1,(f,t)
  lead,offset=pd.all_coeffs();parts.append((S.cancel(num/lead),S.cancel(offset/lead)))
 groups={}
 for coefficient,offset in parts:groups.setdefault(offset-S.floor(offset),[]).append((coefficient,offset))
 F=0
 for group in groups.values():
  assert S.simplify(sum(c for c,d in group))==0,(f,group)
  base=min(d for c,d in group)
  for c,d in group:
   shift=int(d-base);assert shift>=0
   F+=c*sum(1/(n+base+j)-1/(start-1+base+j)for j in range(1,shift+1))
 return S.factor(F)
@lru_cache(None)
def ps(f,lo=1,hi=n):
 f=S.sympify(f);lo=S.sympify(lo);hi=S.sympify(hi)
 if lo.is_number and hi.is_number:return S.factor(sum(f.subs(r,k)for k in range(int(lo),int(hi)+1)))
 if S.denom(S.cancel(f)).free_symbols and lo.is_number:
  F=finite_formula(f,int(lo));result=S.factor(F.subs(n,hi))
 else:
  F=finite_formula(f);result=S.factor(F.subs(n,hi)-F.subs(n,lo-1))
 if lo==1 and hi==n:verify('finite difference '+str(f),result.subs(n,n+1)-result,f.subs(r,n+1))
 if hi==n and lo.is_number:
  for z in range(max(1,int(lo)),9):verify(str(f)+' sum at '+str(z),result.subs(n,z),sum(f.subs(r,k)for k in range(int(lo),z+1)))
 return result
# Difference identity plus first value certifies every finite partial sum.
def tel(f,F,lo=1):
 verify('telescoping difference '+str(f),F-F.subs(n,n-1),f.subs(r,n));verify('telescoping first '+str(f),F.subs(n,lo),f.subs(r,lo))
 for k in range(lo,lo+7):verify('telescoping direct '+str(f)+' n='+str(k),F.subs(n,k),sum(f.subs(r,j)for j in range(lo,k+1)))
 return F
@lru_cache(None)
def total(f,lo=1):return tel(S.sympify(f),ps(S.sympify(f),lo,n),lo)
def put(l,k,fs):assert (l,k)not in CELLS;CELLS[l,k]=fs
def sumfield(v,label='Partial sum S_n',key='sn'):return poly(key,label,S.factor(v))if S.denom(S.cancel(v)).free_symbols==set()else expr(key,label,S.factor(v))
def putsum(l,k,f,lo=1,hi=n):put(l,k,[sumfield(ps(f,lo,hi))])
def least(tail,limit,start=1):
 k=start
 while not abs(tail.subs(n,k))<limit:k+=1;assert k<10001
 assert k==start or not abs(tail.subs(n,k-1))<limit
 CHECKS.append('least n '+str(k)+' for '+str(tail)+' < '+str(limit));return k
# Lesson 3.1: every result independently reconstructed from its summand.
putsum(1,'yt1',3*r*r+2*r-4);putsum(1,'yt2',r*(r+3))
for j,f in [(1,5*r-2),(2,2*r*r-5*r+4),(3,r*r*(r+2)),(5,r*(r+1)*(r+2))]:putsum(1,j,f)
put(1,4,[poly('expanded','Correct expanded summand',2*r*r-r-3,'r'),sumfield(ps((r+1)*(2*r-3)))])
put(1,6,[number('a','Value of a',6)]);verify('constant a identity',ps(6*r+4),3*n*n+7*n)
put(1,7,[sumfield(ps(r*(r-1))),number('n','Least positive integer n',7)]);assert ps(r*(r-1)).subs(n,6)<=100<ps(r*(r-1)).subs(n,7)
# Lesson 3.2: patterns, groups, and terms not indices.
putsum(2,'yt1',(2*r+1)**2);putsum(2,'yt2',(3*r-2)**2+(3*r-1)**2-(3*r)**2)
putsum(2,1,(2*r)**3);putsum(2,2,(4*r-1)**2)
put(2,3,[number('sum','Alternating sum',ps((2*r-1)**2-(2*r)**2,1,50))])
putsum(2,4,(3*r-2)+(3*r-1)-3*r)
f=ps(r**3,1,3*n)-ps((3*r)**3);put(2,5,[sumfield(f)]);verify('remove multiples of 3',f,9*n*n*(3*n*n-1)/2)
put(2,6,[number('N','Number of terms N',10),number('sum','Sum',ps((3*r+1)**2,1,10))]);putsum(2,7,(2*r)**2-(2*r-1)**2)
# Lesson 3.3: the lower omitted index is a-1.
put(3,'yt1',[number('sum','Sum',ps(r*(r+1),6,15))]);putsum(3,'yt2',r*r,n+1,2*n)
put(3,1,[number('sum','Sum',ps(4*r*r-r,5,12))]);put(3,2,[poly('terms','Number of terms',2*n+1),sumfield(ps(2*r-3,n,3*n))])
put(3,3,[sumfield(ps(r*r+r)),sumfield(ps(r*r+r,2*n+1,4*n),'Part (b): requested sum','interval')])
put(3,4,[number('sum','Sum',ps(r**3,2,10))]);putsum(3,5,2*r+5,0,n)
put(3,6,[number('left','Left-hand side when n = 2',25),number('right','Right-hand side when n = 2',20),sumfield(ps(r*r,n+1,2*n))]);put(3,7,[number('m','Positive integer m',10)])
# Lesson 3.4: finite sums, including small-n overlapping boundaries.
put(4,'yt1',[sumfield(total(3/((r+3)*(r+4))))]);put(4,'yt2',[sumfield(total(6/(r*(r+2))))])
for j,f,lo in [(1,5/(r*(r+1)),1),(2,8/((r-1)*(r+1)),3),(3,3/((2*r+1)*(2*r+3)),1)]:put(4,j,[sumfield(total(f,lo))])
put(4,4,[number('sum','Finite sum',ps(6/((r+1)*(r+3)),4,10))]);put(4,5,[number('k','Value of k',4)]);verify('k=4 target',total(4/(r*(r+2))),3-2/(n+1)-2/(n+2))
put(4,6,[choice('boundary','Correct boundary expression','B',{'A':r'$h(1)-h(n+2)$','B':r'$h(1)+h(2)-h(n+1)-h(n+2)$','C':r'$h(1)+h(2)-h(n)-h(n+1)$'})]);put(4,7,[sumfield(ps(2/(r*(r+1)),n+1,2*n))])
# Lesson 3.5: grouped partial fractions and a radical telescoping example.
put(5,'yt1',[number('K','Multiplier of the adjacent difference',2),sumfield(total(4/((r+1)*(r+2)*(r+3))))])
f=(2*r+5)/((r+1)*(r+2)*(r+3));put(5,'yt2',[number('A','Coefficient A',S.Rational(3,2)),number('B','Coefficient B',-1),number('C','Coefficient C',-S.Rational(1,2)),sumfield(total(f))])
put(5,1,[sumfield(total(6/((r+3)*(r+4)*(r+5))))])
f=1/(r*(r+1));verify('shift 2 numerator',f-f.subs(r,r+2),(4*r+6)/(r*(r+1)*(r+2)*(r+3)));put(5,2,[poly('numerator','Numerator after combining the difference',4*r+6,'r'),sumfield(total(f-f.subs(r,r+2)))])
for j,u in [(3,(2*r+7)/((r+1)*(r+2)*(r+3))),(4,(3*r+8)/((r+2)*(r+3)*(r+4)))]:put(5,j,[sumfield(total(u))])
# An arbitrary square root of n is not falsely presented as a polynomial field.
# Check the two boundary radicands in the result sqrt(U) - sqrt(V).
put(5,5,[poly('upper','Upper boundary radicand U in sqrt(U) - sqrt(V)',n+1),number('lower','Lower boundary radicand V',2)])
for k in range(2,10):verify('radical cancellation '+str(k),sum((S.sqrt(j+1)-S.sqrt(j))for j in range(2,k+1)),S.sqrt(k+1)-S.sqrt(2))
put(5,6,[sumfield(total(1/((2*r+1)*(2*r+5))))]);put(5,7,[poly('difference','Expanded value of g(r) - g(r-1)',3*r*(r+1),'r'),sumfield(ps(r*(r+1)))])
# Lesson 3.6: finite result before its limit and exact strict-error thresholds.
F=total(8/(r*(r+2)));L=S.limit(F,n,S.oo);R=S.factor(L-F);put(6,'yt1',[sumfield(F),number('limit','Sum to infinity',L),expr('rn','Remainder R_n',R)])
put(6,'yt2',[number('n','Least positive integer n',least(2/((n+2)*(n+3)),S.Rational(1,500)))])
F=total(7/((r+3)*(r+4)));put(6,1,[sumfield(F),number('limit','Sum to infinity',S.limit(F,n,S.oo))]);put(6,2,[number('A','Value of A',9)]);verify('unknown coefficient infinity',S.limit(total(9/((r+4)*(r+5))),n,S.oo),S.Rational(9,5))
put(6,3,[expr('rn','Infinite tail starting at r = n + 1',6/(n+2))]);put(6,4,[number('limit','Sum to infinity',S.Rational(5,4)),expr('rn','Remainder R_n',5/(n+4)),number('n','Least positive integer n',least(5/(n+4),S.Rational(1,200)))])
put(6,5,[number('limit','Sum to infinity',-4),expr('rn','Signed remainder R_n',-4/(n+1)),number('n','Least positive integer n',least(4/(n+1),S.Rational(1,50)))])
f=2*r/(r+2);F=total(f-f.subs(r,r+1));put(6,6,[sumfield(F),number('limit','Sum to infinity',S.limit(F,n,S.oo))]);F=total(6/((r+1)*(r+2)*(r+3)));put(6,7,[sumfield(F),number('limit','Sum to infinity',S.Rational(1,2)),expr('rn','Exact remainder R_n',3/((n+2)*(n+3))),poly('gap','Denominator minus n squared',5*n+6)])
# Lesson 3.7: each part gets its own named result, not a single answer for a whole problem.
F=ps((3*r-2)**3);put(7,'yt1',[sumfield(F),sumfield(S.factor(F.subs(n,2*n)-F),'Part (b): terms n+1 to 2n','interval')])
F=total(12/((r+2)*(r+3)*(r+4)));L=S.limit(F,n,S.oo);put(7,'yt2',[sumfield(F),number('limit','Sum to infinity',L),number('n','Least positive integer n',least(L-F,S.Rational(1,100)))])
F=ps((3*r-1)*(3*r+1));put(7,1,[sumfield(F),sumfield(S.factor(F.subs(n,2*n)-F),'Part (b): requested sum','interval')])
F=ps((3*r-2)**3+(3*r-1)**3-(3*r)**3);put(7,2,[sumfield(F,'Grouped sum T_n'),number('n','Least n for which T_n is positive',3)]);assert F.subs(n,2)<0<F.subs(n,3)
f=(4*r+9)/((r+1)*(r+2)*(r+3));F=total(f);put(7,3,[number('A','Coefficient A',S.Rational(5,2)),number('B','Coefficient B',-1),number('C','Coefficient C',-S.Rational(3,2)),sumfield(F),number('limit','Sum to infinity',S.limit(F,n,S.oo)),expr('rn','Exact remainder R_n',S.limit(F,n,S.oo)-F)])
F=ps(15/((r+1)*(r+4)),2,n+1);verify('shifted range first',F.subs(n,1),15/(S.Integer(3)*6));verify('shifted range difference',F-F.subs(n,n-1),15/((n+2)*(n+5)));put(7,4,[sumfield(F,'Finite sum U_n'),number('limit','Sum to infinity',S.Rational(47,12)),expr('rn','Exact remainder',S.Rational(47,12)-F)])
f=(2*r+1)*(2*r+3);F=ps(f);G=total(1/f);put(7,5,[sumfield(F),sumfield(G,'Part (b): reciprocal sum','reciprocal'),number('limit','Sum of reciprocal series to infinity',S.Rational(1,6))])
f=10/((r+1)*(r+2)*(r+3));F=total(f);verify('given S_n generates u_r',F,S.Rational(5,6)-5/((n+2)*(n+3)));put(7,6,[expr('ur','General term u_r',f,'r'),number('limit','Sum to infinity',S.Rational(5,6)),number('n','Least positive integer n',least(S.Rational(5,6)-F,S.Rational(1,100)))])
f=r/(r+3);verify('forward shift 2',f.subs(r,r+2)-f,6/((r+3)*(r+5)));F=total(f.subs(r,r+2)-f);put(7,7,[number('numerator','Constant numerator of the difference',6),sumfield(F),number('limit','Sum to infinity',S.Rational(27,20))])
put(7,8,[number('A','Value of A',6),number('m','Positive integer m',5)]);verify('unknown sum 95/56',total(6/((r+1)*(r+3))).subs(n,5),S.Rational(95,56))
assert len(CELLS)==64
# Verify the printed final formulae against independent summation algebra.
for title,computed,printed in [
 ('WE1.1',ps(4*r*r-3*r+5),n*(8*n*n+3*n+25)/6),('WE1.2',ps(r*(2*r-1)),n*(n+1)*(4*n-1)/6),('WE1.3',ps(r*(r+2)*(r-1)),n*(n-1)*(n+1)*(3*n+10)/12),
 ('YT3.2.2',ps((3*r-2)**2+(3*r-1)**2-(3*r)**2),n*(6*n*n-9*n-5)/2),('Q3.3.3b',ps(r*r+r,2*n+1,4*n),4*n*(2*n+1)*(7*n+1)/3),
 ('YT3.7.1b',ps((3*r-2)**3,n+1,2*n),n*(9*n-1)*(45*n*n-9*n-4)/4),('Q3.7.2',ps((3*r-2)**3+(3*r-1)**3-(3*r)**3),9*n*n*(3*n*n-6*n-5)/4)]:verify(title,computed,printed)
# Every supplied worked example is checked independently of its printed answer.
for label,f,printed in [
 ('2.1',(3*r-1)**2,n*(6*n*n+3*n-1)/2),('2.2',(2*r)**3-(2*r-1)**3,n*n*(4*n+3)),
 ('3.2a',r*(r+2),n*(n+1)*(2*n+7)/6),('4.1',6/((r+1)*(r+2)),3-6/(n+2)),
 ('4.2',4/((r+2)*(r+4)),S.Rational(7,6)-2/(n+3)-2/(n+4)),
 ('5.1',3/((r+2)*(r+3)*(r+4)),S.Rational(1,8)-S.Rational(3,2)/((n+3)*(n+4))),
 ('5.2',(3*r+5)/((r+1)*(r+2)*(r+3)),S.Rational(7,6)-1/(n+2)-2/(n+3)),
 ('7.1a',(2*r-1)*(2*r+3),n*(4*n*n+12*n-1)/3),
 ('7.3',(4*r+6)/((r+1)*(r+2)*(r+3)),S.Rational(3,2)-1/(n+2)-3/(n+3))]:verify('WE'+label,ps(f),printed)
verify('WE2.3',ps(r*r,1,4*n)-ps((4*r)**2),2*n*(8*n*n-1))
verify('WE3.1',ps(2*r*r-r+1,13,36),30548)
verify('WE3.2b',ps(r*(r+2),n+1,3*n),n*(26*n*n+36*n+7)/3)
verify('WE3.3',ps(3*r+2,n,2*n),(n+1)*(9*n+4)/2)
verify('WE4.3',ps(9/((r-1)*(r+2)),2,n),S.Rational(11,2)-3/n-3/(n+1)-3/(n+2))
for z in range(1,9):verify('WE5.3 radical '+str(z),sum(S.sqrt(j+3)-S.sqrt(j+2)for j in range(1,z+1)),S.sqrt(z+3)-S.sqrt(3))
verify('WE6.1 limit',S.limit(ps(10/((r+2)*(r+3))),n,S.oo),S.Rational(10,3))
assert least(3/(n+2),S.Rational(1,100))==299
assert S.limit(S.sqrt(n+1)-1,n,S.oo)==S.oo;CHECKS.append('WE6.3 divergent partial sums despite vanishing terms')
verify('WE7.1b',ps((2*r-1)*(2*r+3),n+1,2*n),n*(28*n*n+36*n-1)/3)
f=1/((2*r+1)*(2*r+3));verify('WE7.2 identity',f-f.subs(r,r+1),4/((2*r+1)*(2*r+3)*(2*r+5)))
verify('WE7.2 finite and limit',ps(5/((2*r+1)*(2*r+3)*(2*r+5))),S.Rational(1,12)-5/(4*(2*n+3)*(2*n+5)))
STOPS={
 1:[choice('decision','Choose the correct expansion','B',{'A':r'$\sum r^2+4n$','B':r'$\sum r^2+4\sum r+4n$','C':r'$(\sum r+2n)^2$','D':r'$\sum r^2+2\sum r+4n$'})],
 2:[poly('groups','Number of groups',n),poly('group','Expanded rth group',9*r*r-18*r+5,'r')],
 3:[choice('decision','Correct difference of prefix sums','B',{'A':r'$F(4n)-F(2n)$','B':r'$F(4n)-F(2n-1)$','C':r'$F(4n+1)-F(2n)$'}),poly('terms','Number of included terms',2*n+1)],
 4:[number('positive','Number of positive boundary terms',3),number('negative','Number of negative boundary terms',3),poly('first','Index of the first negative boundary term',n+1),poly('last','Index of the last negative boundary term',n+3)],
 5:[number('K','Value of K',2)],
 6:[choice('decision','Does this sequence of partial sums converge?','A',{'A':'Yes: the partial sums have a finite limit.','B':'No: a numerator containing n always diverges.'}),number('limit','Sum to infinity',4)],
 7:[choice('decision','Choose a valid complete route','C',{'A':'Take the limit of the general term and call that the sum.','B':'Substitute infinity into the summand.','C':'Verify the identity, show cancellation in a finite sum, then take its finite limit.'})]
}
HINTS=[
 'Expand the general term first. Separate powers of the index; the constant occurs once for every included index. Keep a common factor when simplifying.',
 'Write the rth term or repeating group explicitly. Check its first and last members before substituting the standard formulae.',
 'Define F(k) as the sum from 1 to k. Subtract F(a-1), not F(a), when the first required index is a.',
 'Decompose the fraction, identify the index shift and write the first and last pairs. Keep every surviving boundary term, including overlap in a short sum.',
 'Look for adjacent differences of two-factor denominators. If the numerator is linear, group the partial fractions into differences before summing.',
 'Find the finite partial sum first. The signed remainder is the limiting sum minus the partial sum. For a strict error bound, check the adjacent integers.',
 'Decide whether the general term is a polynomial or a difference. Use earlier parts, show cancellation where required, and take the limit only after finding the finite expression.'
]
TAILORED={(1,'practice-4'):'Expand both brackets carefully: include the linear cross term. Then sum the quadratic, linear and constant terms separately.',(2,'practice-5'):'Start with every cube up to 3n, then remove (3r)^3 for r = 1 to n.',(3,'practice-6'):'A single counterexample disproves the proposed identity. Try n = 2, then express the intended interval using prefix sums.',(4,'practice-6'):'A shift of two leaves two boundary terms at each end, rather than just one.',(5,'practice-5'):'Multiply numerator and denominator by the conjugate. The denominator becomes 1, leaving a difference of square roots.',(6,'practice-5'):'For negative terms the signed tail is negative. Use its absolute value when testing the requested accuracy.',(7,'practice-8'):'First use the limiting value to find A. Substitute that value into the finite sum before solving for the positive integer m.'}
def hint(l,k):return TAILORED.get((l,k),HINTS[l-1])
# Fresh paired practice families. Source questions are not duplicated in this bank.
for l in range(1,8):
 for j in range(1,4):
  for v in [0,1]:
   a=S.Integer(2+j+2*v);b=S.Integer(j+v+1)
   if l==1:
    f=a*r*r-b*r+j;F=ps(f);prompt=r'Find a simplified formula for $S_n=\sum_{r=1}^{n}('+tex(f)+r')$. Show the formula substitution.';fs=[sumfield(F)];solution='Expand and separate the powers of the index. $$S_n='+tex(a)+r'\frac{n(n+1)(2n+1)}6-'+tex(b)+r'\frac{n(n+1)}2+'+str(j)+r'n='+tex(F)+'.$$ Check the first term by substituting $n=1$.'
   elif l==2:
    f=(a*r-b)**2;F=ps(f);prompt=r'The rth term of a series is $('+tex(a*r-b)+r')^2$. Find its sum to $n$ terms.';fs=[poly('expanded','Expanded rth term',S.expand(f),'r'),sumfield(F)];solution=r'Expand before summing: $('+tex(a*r-b)+r')^2='+tex(S.expand(f))+r'$. Substitute the standard sums of $r^2,r,1$: $$S_n='+tex(F)+r'.$$'
   elif l==3:
    f=a*r*r+b*r;F=ps(f);G=S.factor(F.subs(n,3*n)-F.subs(n,n-1));prompt=r'Find $\sum_{r=n}^{3n}('+tex(f)+r')$ for positive integers $n$.';fs=[poly('terms','Number of terms',2*n+1),sumfield(G)];solution=r'Let $F(k)=\sum_{r=1}^{k}('+tex(f)+r')$. Standard sums give $F(n)='+tex(F)+r'$. The required sum includes $r=n$, so subtract the prefix ending at $n-1$: $$F(3n)-F(n-1)='+tex(G)+r'.$$'
   elif l==4:
    f=a/((r+b)*(r+b+j));F=total(f);prompt=r'Use the method of differences to find $\sum_{r=1}^{n}'+tex(f)+r'$. Show which boundary terms survive.';fs=[sumfield(F)];solution=r'Use $$'+tex(f)+'='+tex(a/j)+r'\left(\frac1{r+'+tex(b)+r'}-\frac1{r+'+tex(b+j)+r'}\right).$$ The index shift is '+str(j)+r', so retain '+str(j)+r' terms at each end. Cancel the common interior terms and restore the factor: $$S_n='+tex(F)+r'.$$ This also holds for short sums because overlapping boundary terms cancel.'
   elif l==5:
    f=2*a/((r+b)*(r+b+1)*(r+b+2));F=total(f);prompt=r'Find $S_n=\sum_{r=1}^{n}'+tex(f)+r'$ using adjacent differences.';fs=[sumfield(F)];solution=r'Write the general term as $$'+tex(a)+r'\left(\frac1{(r+'+tex(b)+r')(r+'+tex(b+1)+r')}-\frac1{(r+'+tex(b+1)+r')(r+'+tex(b+2)+r')}\right).$$ The middle fractions cancel. Retain the first positive and last negative fraction: $$S_n='+tex(F)+r'.$$'
   elif l==6:
    f=a/((r+b)*(r+b+1));F=total(f);L=S.limit(F,n,S.oo);R=S.factor(L-F);tol=S.Rational(1,20+10*j);N=least(R,tol)
    prompt=r'For $u_r='+tex(f)+r'$, find $S_n$, $S_\infty$ and the least positive integer $n$ for which $|S_\infty-S_n|<'+tex(tol)+r'$.';fs=[sumfield(F),number('limit','Sum to infinity',L),number('n','Least positive integer n',N)];solution=r'Adjacent differences give $$S_n='+tex(F)+r'.$$ The variable tail tends to zero, giving $S_\infty='+tex(L)+r'$. The exact tail is $R_n='+tex(R)+r'$. Solve $R_n<'+tex(tol)+r'$ without rounding; test the two neighbouring integers. At $n='+str(N-1)+r'$, the tail is $'+tex(R.subs(n,N-1))+r'$; at $n='+str(N)+r'$ it is $'+tex(R.subs(n,N))+r'$. Only the latter is below the required bound.'
   else:
    f=(a*r+b)/((r+1)*(r+2)*(r+3));F=total(f);L=S.limit(F,n,S.oo);R=S.factor(L-F)
    prompt=r'For $u_r='+tex(f)+r'$, find the partial fractions, show cancellation to obtain $S_n$, and deduce $S_\infty$ and the exact remainder.';partials=S.apart(f,r);fs=[sumfield(F),number('limit','Sum to infinity',L),expr('rn','Exact remainder R_n',R)];solution=r'Clearing denominators and substituting the three roots gives $$u_r='+tex(partials)+r'.$$ The coefficients sum to zero. Group them into adjacent differences, write the first and last pairs and cancel. This gives $$S_n='+tex(F)+r'.$$ Take the finite limit, $S_\infty='+tex(L)+r'$, then subtract: $$R_n='+tex(R)+r'.$$'
   VARIANTS[l,j,v]=dict(prompt=prompt,fields=fs,solution=solution,hint=HINTS[l-1])
DESCRIPTIONS=[
 'Use the standard sums of r, r squared and r cubed, keep useful factors and verify a proposed sum.',
 'Recognise a general term, group repeated signs and remove an unwanted subsequence before summing.',
 'Handle finite sums with different limits, count the terms and use differences of prefix sums accurately.',
 'Use partial fractions and boundary cancellation to sum series, including shifts of two or three indices.',
 'Group three partial fractions, use adjacent differences and telescope rational or radical expressions.',
 'Establish convergence from a finite sum, calculate signed tails and find the least integer for an error bound.',
 'Choose and combine summation methods in original multi-part problems, with limits, identities and remainder bounds.'
]
TERMS=[
 [('Index','The integer label r that changes from one term to the next.'),('General term','A formula $u_r$ for the term with index r.'),('Partial sum','$S_n$ is the sum of the first n terms.'),('Linearity','Sum each term in a linear combination separately.'),('Constant term','A constant appears once for each included index.'),('Verification','Check a claimed identity without assuming the final result.')],
 [('Pattern','A rule connecting a displayed list to its general term.'),('Group','Combine one full repeating block before summing.'),('Subsequence','Terms selected by an index rule, such as multiples of 3.'),('Alternating signs','Successive signs repeat in a fixed pattern.'),('Term number','The position of a term, not necessarily its numerical value.'),('First-term check','Substitute $r=1$ into a proposed general term.')],
 [('Prefix sum','F(k) denotes the sum from the first index to k.'),('Lower limit','The first included index.'),('Upper limit','The last included index.'),('Number of terms',r'From $r=a$ to $b$ there are $b-a+1$ terms.'),('Reindexing','Change the index while preserving every term and both limits.'),('Counterexample','One valid input on which a proposed universal identity fails.')],
 [('Telescoping','Interior terms cancel, leaving boundary terms.'),('Index shift','The gap between two arguments such as r and r+2.'),('Partial fractions','Decompose a rational term before summing.'),('Boundary terms','The first and last terms left after cancellation.'),('Overlap','In a short sum, some boundary terms themselves cancel.'),('Finite sum','A sum with a stated finite final index.')],
 [('Adjacent difference','A subtraction f(r)-f(r+1).'),('Grouped difference','A combination of differences chosen to expose cancellation.'),('Conjugate','Reverse the sign between two square roots to rationalise.'),('Identity','An equality valid for every allowed value of the index.'),('Backward difference','The expression g(r)-g(r-1).'),('Recurrence check','Verify $S_n-S_{n-1}=u_n$ and the first partial sum.')],
 [('Convergent series','Its sequence of partial sums has a finite limit.'),('Sum to infinity','The limit of the finite partial sum as n grows.'),('Remainder',r'$R_n=S_\infty-S_n$; it may be negative.'),('Absolute error','The magnitude of the signed remainder.'),('Strict bound','Equality does not satisfy a less-than condition.'),('Least integer','The first allowed integer, checked against its predecessor.')],
 [('Command word','Show that, hence and deduce require the stated reasoning.'),('Model selection','Decide whether to expand a polynomial or expose cancellation.'),('Unknown coefficient','Use a finite identity or a limiting value to determine it.'),('Tail bound','Compare exact positive denominators before taking reciprocals.'),('Recovering a term',r'Use $u_r=S_r-S_{r-1}$ with $S_0=0$.'),('Independent check','Test both the first value and a consecutive-sum difference.')]
]
REVISION=[
 r'### Standard results\nFor $n\ge1$: $$\sum r=\frac{n(n+1)}2,\quad\sum r^2=\frac{n(n+1)(2n+1)}6,\quad\sum r^3=\frac{n^2(n+1)^2}4.$$ All sums run from 1 to n. Expand the general term, separate sums, substitute, then factor. A constant $c$ contributes $cn$. $$\sum(2r^2-r+3)=\frac{n(4n^2+3n+17)}6.$$ Check $S_1=u_1$ and $S_n-S_{n-1}=u_n$.',
 r'### From pattern to sum\nWrite the rth term and test r=1. Group a complete repeating block before adding. $$\sum_{r=1}^{n}(2r-1)^2=\frac{n(4n^2-1)}3.$$ To remove every third term from cubes up to 3n, subtract $\sum_{r=1}^{n}(3r)^3$. Keep the difference between n groups and 3n individual terms clear.',
 r'### Different limits\nIf $F(k)=\sum_{r=1}^{k}u_r$, then $$\sum_{r=a}^{b}u_r=F(b)-F(a-1).$$ There are $b-a+1$ terms. For the first n positive squares, $$\sum_{r=n+1}^{2n}r^2=\frac{n(2n+1)(7n+1)}6.$$ A lower index of zero includes its constant term; do not silently discard it.',
 r'### Keep the boundaries\n$$\sum_{r=1}^{n}[f(r)-f(r+1)]=f(1)-f(n+1).$$ $$\sum_{r=1}^{n}[f(r)-f(r+2)]=f(1)+f(2)-f(n+1)-f(n+2).$$ Write first and last rows to show cancellation. A shift of k leaves k terms at each end before overlap is removed. Restore every multiplier from the decomposition.',
 r'### Group before summing\n$$\frac{2}{(r+a)(r+a+1)(r+a+2)}=\frac1{(r+a)(r+a+1)}-\frac1{(r+a+1)(r+a+2)}.$$ For three simple fractions, group into adjacent differences. For radical terms, rationalise: $$\frac1{\sqrt{r+1}+\sqrt r}=\sqrt{r+1}-\sqrt r.$$ Preserve the actual first and last indices.',
 r'### Limit, tail, accuracy\nFind $S_n$ before taking its limit. A convergent series has finite $S_\infty$. $$R_n=S_\infty-S_n,\qquad \text{absolute error}=|R_n|.$$ If $R_n=\dfrac3{n+2}$ and $R_n<\dfrac1{100}$, solve $n>298$ and choose $n=299$. Check $n=298$ fails by equality. A general term tending to zero is not sufficient to establish convergence.',
 r'### Choose the route\nPolynomial term: expand and use standard sums. Rational term: partial fractions, group, cancel. Different limits: subtract prefix sums. Infinity: obtain S_n then take its limit. Accuracy: calculate the exact signed tail, then solve a strict inequality. $$u_r=S_r-S_{r-1},\qquad S_0=0.$$ Use an earlier result when the instruction says hence. Show the cancellation, not only its answer.'
]
REVISION=[s.replace('\\n','\n')for s in REVISION]
# Verify the extra revision example separately.
verify('revision standard example',ps(2*r*r-r+3),n*(4*n*n+3*n+17)/6)
CONFIG=dict(version='1.1.0',name='summation',edition='v2',prefix='series-v2',code='SER-V2',title='Summation of series',source=SOURCE,base=BASE,parsed=PARSED,cells=CELLS,stops=STOPS,variants=VARIANTS,checks=CHECKS,hints=HINTS,hint=hint,
 ids=['fp1_series_power_sums','fp1_series_patterns','fp1_series_finite_sums','fp1_series_differences','fp1_series_advanced_differences','fp1_series_convergence','fp1_series_mixed'],keys=['power-sums','patterns','finite-sums','differences','advanced-differences','convergence','mixed'],descriptions=DESCRIPTIONS,
 headings=[('How do I turn a polynomial term into standard sums?','How do I justify and verify a formula?'),('How do I recognise the term or repeating group?','How do I combine and remove patterns?'),('Which terms do the limits actually include?','How do prefix sums prevent boundary mistakes?'),('Which terms cancel and which remain?','How do larger shifts change the boundary terms?'),('How can I create useful differences?','How do I handle three factors and radical terms?'),('What does the finite sum approach?','How many terms give the required accuracy?'),('Which summation method fits the question?','How do I connect identities, sums and error bounds?')],terms=TERMS,revision=REVISION,
 revisionChecks=['Reconstruct a sum from its expanded term. Check n=1 and one consecutive difference.','Write a general term for a displayed pattern, then group signs correctly.','Explain why the lower omitted prefix ends at a-1. Count the included terms.','Write the first and last two pairs without skipping the multiplier.','Explain why rationalisation makes the radical sum telescope.','Distinguish a signed tail from its magnitude; test the adjacent integers.','Solve a polynomial and a rational series, showing the command-word reasoning.'],
 mistakes=[[HINTS[i],'Do not omit intermediate substitution or boundary cancellation.','Check the first included index and all conditions.']for i in range(7)],prerequisites=['Expand and factorise polynomials, use arithmetic sums and keep exact fractions.']+['Use the preceding summation methods, keep the index limits visible and work with exact fractions.']*6,
 methods=[r'1. Identify the general term and its limits.\n2. Choose a standard sum or rewrite as a difference.\n3. Show substitution or cancellation.\n4. Simplify exactly and verify the boundaries.'.replace('\\n','\n')]*7)
if __name__=='__main__':build(CONFIG)
