"""Verified checkpoints and full workings for the owner's eight PGF lessons."""
import sympy as S
from pgf_owner_models import t,R,coefficient,moments,normal,read
from fs_owner_learning import Exact
from pgf_owner_presentation import md,stacked
import hashlib,json

def TX(v):return stacked(S.latex(S.sympify(v)))
def M(v):return '$'+TX(v)+'$'
def E(k,label,v):return Exact(k,label,S.sympify(v))
def G(k,label,v):return dict(key=k,label=label,type='expression',expected=str(S.sympify(v)).replace('**','^').replace('exp(','exp(').replace('E','e'),variables=['t'],pgf=True)
def C(k,label,correct,*wrong):
 opts=list(wrong)+[correct];shift=hashlib.sha256((k+label+correct).encode()).digest()[0]%len(opts);opts=opts[shift:]+opts[:shift]
 return dict(key=k,label=label,type='choice',expected=str(opts.index(correct)),options={str(i):md(v).removeprefix('<p>').removesuffix('</p>')for i,v in enumerate(opts)})
def moment_work(g):
 mu,var,sec=moments(g)
 return 'Differentiate before substituting:\n\n$$G\'(t)='+TX(S.diff(g,t))+r',\qquad G\!\,{}^{\prime\prime}(t)='+TX(S.diff(g,t,2))+'.$$\n\nAt $t=1$,\n\n$$E(X)='+TX(mu)+r',\qquad G^{\prime\prime}(1)='+TX(sec)+'$$\n\n$$'+r'\operatorname{Var}(X)='+TX(sec)+'+'+TX(mu)+'-('+TX(mu)+')^2='+TX(var)+'.$$'
def extract_work(g,r):
 expanded=S.series(g,t,0,r+1).removeO().expand()
 return 'Expand only as far as the requested degree:\n\n$$G(t)='+TX(expanded)+r'+O(t^{'+str(r+1)+'}).$$\n\nThe probability is the coefficient, not the value at the outcome:\n\n$$P(X='+str(r)+')='+TX(coefficient(g,r))+'.$$'
def inverse(mu,var):
 c=S.simplify((var+mu**2-mu)/2);b=mu-2*c;a=1-b-c
 return a,b,c

def teaching():
 specs={};ledger=[]
 def put(n,j,fields,solution,hint='Read the support first, then decide whether the question asks for a coefficient, a PGF or a moment.'):
  specs[n,j]=dict(fields=fields,solution=solution,hint=hint);ledger.append(dict(source=f'L{n}-Y{j}',fields=[dict(key=f['key'],expected=f['expected'])for f in fields]))
 put(1,1,[G('g','PGF in t',(1+2*t*t+t**5)/4)],'The outcomes are 0, 2 and 5. Attach each probability to its own power: $$G_X(t)=\\frac14+\\frac12t^2+\\frac14t^5.$$ At 1 the three probabilities add to 1.')
 put(1,2,[E('k','Normalising constant k',R(1,7)),E('prob','Probability of at least 2',R(4,7))],'At $t=1$, $k(1+2+4)=1$, so $k=\\frac17$. The only supported outcome at least 2 is 4: $P(Y\\geq2)=4k=\\frac47$.')
 put(1,3,[E('one','Probability Z = 1',0),E('below','Probability Z < 6',R(7,10))],'There is no $t$ term, so $P(Z=1)=0$. Below 6 the possible outcomes are 0 and 2. Add their masses: $P(Z<6)=0.2+0.5=0.7$.')
 put(2,1,[G('g','Closed-form PGF in t',(1-t**5)/(5*(1-t)))],'Each of the five integers has probability $\\frac15$. $$G_X(t)=\\frac15(1+t+t^2+t^3+t^4)=\\frac{1-t^5}{5(1-t)}.$$ The fraction is used for $t\\ne1$; the original polynomial gives $G_X(1)=1$.')
 put(2,2,[G('g','PGF in t',(R(1,5)+R(4,5)*t)**4)],'One item contributes $0.2+0.8t$: failure adds 0, success adds 1. The four independent factors multiply: $$G_X(t)=(0.2+0.8t)^4.$$ This is the binomial PGF with $n=4$, $p=0.8$.')
 put(2,3,[G('g','PGF in t',S.exp(3*(t-1)))],'Start from the mass function, not the final named PGF:\n\n$$G_X(t)=\\sum_{r=0}^{\\infty}t^re^{-3}\\frac{3^r}{r!}=e^{-3}\\sum_{r=0}^{\\infty}\\frac{(3t)^r}{r!}=e^{-3}e^{3t}=e^{3(t-1)}.$$ Explain the exponential-series step in your working.')
 put(2,4,[C('law','Distribution','Geometric: trials including the first success.','Geometric: failures before the first success.','Binomial.'),E('p','Success probability p',R(2,5))],'Rewrite $$\\frac{2t}{5-3t}=\\frac{\\frac25t}{1-\\frac35t}.$$ The numerator contains $t$, so the support starts at 1. This is $\\mathrm{Geo}(\\frac25)$, counting trials including success.')
 gs=[2/(5-3*t),(1+t*t)*S.exp(t-1)/2,3/(4-t*t),2/(3-t)]
 for j,(g,r)in enumerate(zip(gs,[2,3,4,2]),1):
  if j<3:put(3,j,[E('prob','Exact probability',coefficient(g,r))],extract_work(g,r))
  elif j==3:put(3,j,[E('four','Probability X = 4',coefficient(g,4)),E('three','Probability X = 3',0)],extract_work(g,4)+'\nOnly even powers occur; therefore $P(X=3)=0$.')
  else:put(3,j,[E('prob','Probability X >= 3',R(1,27))],'$$G_X(t)=\\frac23\\sum_{r=0}^{\\infty}\\left(\\frac t3\\right)^r.$$ Add the tail from 3, or subtract the coefficients at 0, 1 and 2: $$P(X\\geq3)=1-\\frac23\\left(1+\\frac13+\\frac19\\right)=\\frac1{27}.$$')
 for j,g in [(1,(1+2*t+t*t)/4),(2,4/(5-t))]:
  mu,var,_=moments(g);put(4,j,[E('mean','Mean',mu),E('variance','Variance',var)],moment_work(g))
 a,b,c=inverse(R(6,5),R(14,25));put(4,3,[E('a','Coefficient a',a),E('b','Coefficient b',b),E('c','Coefficient c',c)],'Normalisation and the mean give $a+b+c=1$, $b+2c=1.2$. Rearrange the variance formula: $$2c=G\!\,{}^{\\prime\\prime}(1)=0.56+1.2^2-1.2=0.8.$$ Thus $c=0.4$, $b=1.2-0.8=0.4$, $a=1-0.4-0.4=0.2$. All probabilities are non-negative.')
 g=(R(3,4)+t/4)**8;put(4,4,[G('first','First derivative in t',S.diff(g,t)),G('second','Second derivative in t',S.diff(g,t,2)),E('variance','Variance',R(3,2))],moment_work(g))
 gx=(1+t)/2;gy=(1+2*t*t)/3;put(5,1,[E('prob','Probability of total 3',R(1,3))],'Independence gives $$G_{X+Y}(t)=\\frac{(1+t)(1+2t^2)}6=\\frac{1+t+2t^2+2t^3}6.$$ The coefficient of $t^3$ is $\\frac26=\\frac13$.')
 put(5,2,[G('g','PGF of the sum in t',S.exp(5*(t-1))),E('prob','Probability of total 1',5*S.exp(-5))],'Multiply the independent Poisson PGFs: $$G_{X+Y}(t)=e^{2(t-1)}e^{3(t-1)}=e^{5(t-1)}.$$ This identifies $\\mathrm{Po}(5)$. The coefficient of $t$ is $5e^{-5}$.')
 g=(1+t)**2*S.exp(t-1)/4;put(5,3,[E('prob','Exact probability of total 1',3/(4*S.E))],extract_work(g,1)+'\nEquivalently add the pairs $(X,Y)=(0,1),(1,0)$, whose probabilities are $\\frac1{4e}$ and $\\frac1{2e}$.')
 put(5,4,[G('g','PGF of Y in t',(1+t)**2/4)],'For independent summands, divide by the known factor: $$G_Y(t)=\\frac{(1+t)^3}{8}\\div\\frac{1+t}2=\\frac{(1+t)^2}4.$$ Its coefficients are non-negative and sum to 1; it is a valid binomial PGF.')
 put(6,1,[G('g','PGF in t',(t**3+3*t**5)/4)],'Use $G_{aX+b}(t)=t^bG_X(t^a)$: $$G_{2X+3}(t)=t^3\\frac{1+3t^2}4=\\frac{t^3+3t^5}4.$$ The two outcomes become 3 and 5 with their original probabilities.')
 put(6,2,[G('g','PGF in t',(1+2*t+t*t)/4)],'Reflect the support, preserving probabilities: $$G_{2-X}(t)=t^2\\frac{1+2t^{-1}+t^{-2}}4=\\frac{t^2+2t+1}4.$$ This particular distribution is symmetric about 1, so its PGF is unchanged.')
 put(6,3,[G('g','Generating function in t',(1+t)*(1+t**-2)/4),E('prob','Probability of difference -1',R(1,4))],'By independence, $$G_{X-Y}(t)=G_X(t)G_Y(t^{-1})=\\frac{1+t+t^{-2}+t^{-1}}4.$$ Read the coefficient of $t^{-1}$ to get $\\frac14$. The negative powers prevent substitution at zero.')
 put(6,4,[G('scaled','Generating function of 3X in t',(2+t**3)/3),G('copies','PGF of three independent copies in t',(2+t)**3/27)],'Reusing one observation multiplies its exponent: $G_{3X}(t)=G_X(t^3)=\\frac{2+t^3}3$. Independent observations multiply PGFs: $G_{X_1+X_2+X_3}(t)=G_X(t)^3=\\frac{(2+t)^3}{27}$. Their supports and intermediate probabilities differ.')
 put(7,1,[G('g','PGF in t',(1+2*t)**5/243)],'Independence of the five copies allows multiplication: $$G_S(t)=\\left(\\frac{1+2t}3\\right)^5=\\frac{(1+2t)^5}{243}.$$ Raising the PGF is different from replacing its input by $t^5$.')
 put(7,2,[E('prob','Probability of total 5',R(1,8))],'The minimum total is 4. After factoring $t^4$, only degree 1 is needed: $$G_S(t)=\\frac{t^4}{16}(1-\\frac t2)^{-4}.$$ $$P(S=5)=\\frac1{16}\\binom41\\frac12=\\frac18.$$ One count is 2 and the other three are 1; there are four choices for that count.')
 put(7,3,[E('n','Binomial number of trials n',4),E('p','Binomial success probability p',R(7,10))],'On $0\\leq t\\leq1$ take the non-negative square root: $$G_X(t)=(0.3+0.7t)^4.$$ Its coefficients form a valid PGF, identifying $X\\sim\\mathrm{Bin}(4,0.7)$.')
 put(7,4,[E('copies','Variance of the independent sum',12),E('scaled','Variance of 4X',48)],'For independent copies the variances add: $4(3)=12$. Reusing the same variable scales variance by the square: $\\operatorname{Var}(4X)=4^2(3)=48$. Independence applies only in the first construction.')
 g=(4*t+t*t)/(8-3*t*t);put(8,1,[G('g','PGF in t',g)],'One failed pair has probability $\\frac12\\frac34=\\frac38$ and adds two trials. The first-cycle stops contribute $\\frac12t+\\frac18t^2$. Hence $$G_X(t)=\\frac{\\frac12t+\\frac18t^2}{1-\\frac38t^2}=\\frac{4t+t^2}{8-3t^2}.$$ Check $G_X(1)=1$.')
 put(8,2,[G('g','PGF in t',t/2+t*t/4+t**3/8+t**4/8)],'The probabilities at 1, 2 and 3 are $\\frac12,\\frac14,\\frac18$. Four attempts occur whenever the first three fail, whether the fourth succeeds or fails: $P(N=4)=\\frac18$. Thus $$G_N(t)=\\frac t2+\\frac{t^2}4+\\frac{t^3}8+\\frac{t^4}8.$$')
 put(8,3,[G('g','PGF in t',(5+7*t)/12)],'Condition on which model is chosen: $$G_X(t)=\\frac13(\\frac34+\\frac14t)+\\frac23(\\frac14+\\frac34t)=\\frac5{12}+\\frac7{12}t.$$ Only one model is selected, so take a weighted sum rather than a product.')
 put(8,4,[C('valid','Is it valid?','Yes: non-negative coefficients and total probability 1.','No: a missing constant term is forbidden.','No: the denominator cannot contain a square.'),E('prob','Probability X = 5',R(1,8))],'$$G(t)=\\frac{t^2+t^3}4\\sum_{j=0}^{\\infty}\\left(\\frac{t^2}2\\right)^j.$$ Every coefficient is non-negative and $G(1)=1$. The term of degree 5 comes from $t^3$ times $\\frac{t^2}2$, with coefficient $\\frac14\\frac12=\\frac18$.')
 return specs,ledger

STOP_ANSWERS=[
 ('No: a negative coefficient cannot be a probability.','Yes: its value at 1 is 1.'),
 ('The expression without the leading t.','The expression with a leading t.'),
 ('Read the binomial coefficient directly.','Differentiate four times.'),
 ('No: the variance is 3.','Yes: the second derivative at 1 is the variance.'),
 ('No: the success probabilities differ.','Yes: averaging their success probabilities is sufficient.'),
 ('No: replace t by its reciprocal in the second factor.','Yes: divide the two PGFs.'),
 ('No: every total is at least 6.','Yes: independence allows the total to drop below 6.'),
 ('Weighted sum for a choice; product for an independent sum.','Product for a choice; weighted sum for an independent sum.')]

def diagnostics():
 specs=[];g=(1+2*t+t**3)/4;mu,var,_=moments(g)
 vals=[([E('mean','Mean',mu)],moment_work(g)),([E('variance','Variance',var)],moment_work(g)),([E('prob','Probability',S.binomial(5,2)*R(3,10)**2*R(7,10)**3)],'Use $\\binom52(0.3)^2(0.7)^3=0.3087$.'),([E('prob','Probability',R(2,5)*R(3,5)**2)],'Two failures precede the first success: $P(X=3)=0.6^2(0.4)=0.144$.'),([E('prob','Exact probability',4*S.exp(-2)/3)],'Use the Poisson mass function: $$P(X=3)=e^{-2}\\frac{2^3}{3!}=\\frac{4e^{-2}}3.$$'),([G('sum','Closed-form finite sum in t',(1-t**4)/(1-t)),E('one','Value of the original sum at t = 1',4)],'Multiply the finite sum by $1-t$: all middle terms cancel, leaving $1-t^4$. At $t=1$ the original sum is $4$.'),([G('sum','Closed-form infinite sum in t',1/(1-R(2,5)*t)),E('bound','Convergence bound: |t| <',R(5,2))],'The common ratio is $0.4t$. The sum is $\\frac1{1-0.4t}$ when $|0.4t|<1$, equivalently $|t|<\\frac52$.'),([E('coefficient','Coefficient of t squared',80)],'Choose two factors contributing $t$ and three contributing 2: $\\binom52 2^3=80$.'),([G('poly','Polynomial through degree 3',1+2*t+3*t*t+4*t**3)],'For the expansion $(1-t)^{-2}$, the coefficient of $t^r$ is $r+1$. Through degree 3 this gives $1+2t+3t^2+4t^3$.'),([G('poly','Polynomial through degree 3',1+2*t+2*t*t+R(4,3)*t**3)],'Use $e^u=1+u+\\frac{u^2}{2!}+\\frac{u^3}{3!}+\\cdots$, with $u=2t$. The cubic coefficient is $\\frac8{6}=\\frac43$.'),([G('first','First derivative in t',3/(3-2*t)**2),G('second','Second derivative in t',12/(3-2*t)**3)],'The quotient rule gives $$\\frac{d}{dt}\\frac t{3-2t}=\\frac{3-2t+2t}{(3-2t)^2}=\\frac3{(3-2t)^2}.$$ Differentiate this using the chain rule to obtain $\\frac{12}{(3-2t)^3}$.'),([E('mean','Mean',1),E('variance','Variance',21)],'Linearity of expectation gives $2(2)-3=1$. Independence gives variance $2^2(4)+(-1)^2(5)=21$.')]
 return [dict(fields=fs,solution=sol,hint='Use the probability or series rule named in the question before calculating.')for fs,sol in vals]

def mixed():
 return [
 dict(fields=[E('k','Normalising k',R(1,6)),E('mean','Mean',R(7,6)),E('variance','Variance',R(29,36))],solution='Normalise: $6k=1$, so $k=\\frac16$ (B1).\n\n'+moment_work((2+t+3*t*t)/6)+'\n\n**Mark allocation:** (a) B1 for $k$; (b) M1 for derivatives, A1 for mean, M1 for variance substitution, A1 for variance. **5 marks**.'),
 dict(fields=[G('g','PGF of the sum in t',t*S.exp(2*(t-1))/(2-t)),E('prob','Exact probability of total 2',5*S.exp(-2)/4)],solution='Independence gives $$G_S(t)=\\frac t{2-t}e^{2(t-1)}.$$ (M1 A1). The possible pairs are $(1,1)$ and $(2,0)$ (M1). Their probabilities are $\\frac12(2e^{-2})$ and $\\frac14e^{-2}$ (M1), so $$P(S=2)=\\frac{5e^{-2}}4.$$ (A1). **5 marks**.'),
 dict(fields=[G('g','PGF of the independent sum in t',(2+t*t)**3/27),E('sum','Probability S = 4',R(2,9)),E('scaled','Probability 3X = 4',0)],solution='Multiply the three independent PGFs: $G_S(t)=\\frac{(2+t^2)^3}{27}$ (M1 A1). Total 4 requires two scores of 2 and one of 0: $$P(S=4)=\\binom32\\left(\\frac13\\right)^2\\frac23=\\frac29.$$ (M1 A1). A single reused observation $3X$ can only be 0 or 6, so its probability of 4 is 0 (B1). **5 marks**.'),
 dict(fields=[G('g','PGF in t',t/4+3*t*t/16+9*t**3/16),E('mean','Mean',R(37,16)),E('variance','Variance',R(183,256))],solution='The masses are $\\frac14$, $\\frac34\\frac14=\\frac3{16}$, and $\\left(\\frac34\\right)^2=\\frac9{16}$ (M1 A1). Thus $G_N(t)=\\frac t4+\\frac{3t^2}{16}+\\frac{9t^3}{16}$ (A1).\n\n'+moment_work(t/4+3*t*t/16+9*t**3/16)+'\n\n**Moment allocation:** M1 for derivatives, A1 for their values at 1, M1 for variance substitution, A1 for variance. **7 marks**.')]


def verify_teaching():
 # Independent coefficient and direct finite-distribution checks of the source examples.
 examples=[]
 def add(label,g,results):
  assert normal(g)==1,(label,g)
  for key,v in results.items():
   got=coefficient(g,int(key[1:]))if key.startswith('p')else moments(g)[0]if key=='mean'else moments(g)[1]
   assert S.simplify(got-v)==0,(label,key,got,v)
  if g.is_polynomial(t):
   pmf=S.Poly(S.expand(g),t);assert all(c>=0 for c in pmf.all_coeffs());m=sum(deg[0]*p for deg,p in pmf.terms());v=sum(deg[0]**2*p for deg,p in pmf.terms())-m*m;assert moments(g)[:2]==(m,S.simplify(v))
  examples.append(dict(source=label,model=str(g),checks={k:str(v)for k,v in results.items()}))
 add('L1-E1',(15+35*t+30*t*t+20*t**4)/100,{'p3':0});add('L1-E2',(2+3*t+5*t**3)/10,{'p3':R(1,2)});add('L1-E3',R(3,10)+R(2,5)*t+t*t/10+t**5/5,{'p0':R(3,10)})
 add('L2-E1',sum(t**j for j in range(3,7))/4,{});add('L2-E2',R(3,10)*t/(1-R(7,10)*t),{'p0':0,'p1':R(3,10)});add('L2-E3',(R(13,20)+R(7,20)*t)**7,{'mean':R(49,20)})
 add('L3-E1',4/(3-t)**2,{'p3':R(16,243)});assert coefficient(4/(3-t)**2,0)+coefficient(4/(3-t)**2,1)==R(20,27)
 add('L3-E2',(1+t)*S.exp(2*(t-1))/2,{'p2':2*S.exp(-2)});add('L3-E3',3/((2-t)*(4-t)),{'p2':R(21,128)});add('L3-E4',(t+t*t)/(3-t*t),{'p5':R(1,27)})
 add('L4-E1',R(1,5)+3*t/10+t**3/2,{'mean':R(9,5),'variance':R(39,25)});add('L4-E2',3*t/(5-2*t),{'mean':R(5,3),'variance':R(10,9)});assert inverse(R(9,10),R(49,100))==(R(3,10),R(1,2),R(1,5));add('L4-E3',R(3,10)+t/2+t*t/5,{'mean':R(9,10),'variance':R(49,100)})
 lam=S.symbols('lambda',positive=True);assert moments(S.exp(lam*(t-1)))[:2]==(lam,lam);examples.append(dict(source='L4-E4',proof='Symbolic derivatives give mean and variance lambda for lambda > 0.'))
 add('L5-E1',(R(1,5)+3*t/10+t*t/2)*(R(3,5)+2*t/5),{'p2':R(21,50)});add('L5-E2',S.exp(4*(t-1)),{'mean':4,'variance':4});add('L5-E3',t*t/((2-t)*(4-3*t)),{'p4':R(19,128)});add('L5-E4',(R(7,10)+3*t/10)**4,{})
 add('L6-E1',(t*t+2*t**5+t**8)/4,{'p5':R(1,2),'p6':0});assert S.expand(t*(2+t**-2+3*t**-4)/6).coeff(t,-3)==R(1,2);examples.append(dict(source='L6-E2',proof='Direct outcome map {0:1/3,1:1/6,2:1/2} to {1,-1,-3}; all masses unchanged.'))
 add('L6-E3',(1+t*t)**2/(4*(3-2*t)),{'p0':R(1,12)});assert coefficient((1+t*t)/2,1)==0 and coefficient((1+t)**2/4,1)==R(1,2);examples.append(dict(source='L6-E4',proof='Reused versus independent Bernoulli coefficients checked by direct enumeration.'))
 add('L7-E1',(t*t+t**4+t**7)**4/81,{'p8':R(1,81),'p10':R(4,81)});add('L7-E2',(R(2,5)*t/(1-R(3,5)*t))**3,{'p5':R(432,3125)});assert S.expand(((R(2,5)+3*t/5)**3)**3)==S.expand((R(2,5)+3*t/5)**9);add('L7-E3',(R(2,5)+3*t/5)**3,{});add('L7-E4',(1+t)*(1+t*t)*(1+t**3)/8,{'p3':R(1,4)})
 add('L8-E1',(t+t*t)/(3-t*t),{'mean':R(5,2),'variance':R(13,4),'p4':R(1,9)});add('L8-E2',3*t/5+6*t*t/25+4*t**3/25,{'mean':R(39,25)});add('L8-E3',S.exp(t-1)/4+3*S.exp(3*(t-1))/4,{'mean':R(5,2),'variance':R(13,4)});add('L8-E4',(S.exp(2*t)-1)/(S.exp(2)-1),{'p2':2/(S.exp(2)-1)})
 assert len(examples)==30
 return examples
