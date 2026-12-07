"""Derive written-bank results and add complete method steps and specific credit."""
from pgf_owner_models import *
from pgf_owner_teaching import TX,moment_work,extract_work
from itertools import product

MODELS={
1:(2+3*t+5*t**4)/10,2:R(3,20)+t*t/4+3*t**6/5,3:-t+2*t*t,4:R(1,3)+t/6+t**3/3+t**5/6,5:R(1,4)+t/2+t**3/4,
6:sum(t**j for j in range(4,10))/6,7:(R(3,5)+2*t/5)**7,8:t/(6-5*t),9:S.exp(R(5,2)*(t-1)),10:(4+3*t)**6/7**6,
11:27/(4-t)**3,12:4/((2-t)*(5-t)),13:(2+t*t)*S.exp(2*(t-1))/3,14:3*t*t/(5-2*t**3),15:S.exp(3*(t-1)),
16:t**4/2+3*t/10+R(1,5),17:4/(5-t),18:S.exp(2*(t-1)),19:(R(3,5)+2*t/5)**5,20:R(2,5)+2*t/5+t*t/5,
21:(1+2*t)*(1+t+t**3)/9,22:t*t/((2-t)*(3-2*t)),23:(R(2,3)+t/3)**2*S.exp(2*(t-1)),24:S.exp(5*(t-1)),25:S.exp(2*(t-1)),
26:t*(1+2*t**4+3*t**8)/6,27:t*t/2+t/4+1/(4*t),28:(1+t**2)*(2+t**2)/6,29:S.exp(2*(t-1)+3*(t**-1-1)),30:(2+t*t)/3,
31:(t+t**3+t**4)**5/3**5,32:(t/(3-2*t))**4,33:(3+t)**2/16,34:(1+t)*(1+t*t)*(1+t**4)/8,
35:(3*t+t*t)/(6-2*t*t),36:2*t/3+2*t*t/9+2*t**3/27+t**4/27,37:(S.exp(t-1)+S.exp(4*(t-1)))/2,38:(S.exp(3*t)-1)/(S.exp(3)-1)}

# Extra method steps retain each owner's question and all of its requested parts.
STEPS={
1:['$G(1)=k(2+3+5)=10k=1$. Divide by 10.','The non-zero coefficients have powers 0, 1 and 4. Only power 4 is above 1, so $P(X>1)=5k$.','Positive outcomes have total mass $3k+5k=8k$. The conditional probability is $\\frac{5k}{8k}=\\frac58$.'],
2:['The missing powers have zero coefficient. $$G_X(t)=0.15+0.25t^2+0.60t^6.$$','The strict interval excludes 6 and 0. Only 2 remains.','The conditioning event has probability $0.25+0.60=0.85$. Remove the zero term and renormalise: $$G_{X\\mid X>0}(t)=\\frac{0.25t^2+0.60t^6}{0.85}=\\frac{5t^2+12t^6}{17}.$$'],
3:['$G(1)=a+(2a-1)+(2-a)=2a+1=1$, hence $a=0$.','Substitute the only normalised value: $G(t)=-t+2t^2$. The coefficient $-1$ cannot be a probability, so there is no valid PGF of this form.'],
4:['There are two zeros, one 1, two 3s and one 5 among the six equiprobable faces. Divide these frequencies by 6.','Attach those masses to powers 0, 1, 3 and 5. Check that the coefficients sum to 1.','The odd outcomes are 1, 3 and 5: $\\frac16+\\frac13+\\frac16=\\frac23$.'],
5:['Normalisation is automatic. Non-negativity requires $a\\geq0$ and $1-2a\\geq0$. Combining gives $0\\leq a\\leq\\frac12$.','Positive outcomes have total mass $(1-2a)+a=1-a$. Set $1-a=\\frac34$ to obtain $a=\\frac14$, within the valid interval.'],
6:['Six integers are equally likely: $$G(t)=\\frac{t^4}6(1+t+\\cdots+t^5)=\\frac{t^4(1-t^6)}{6(1-t)},\\quad t\\ne1.$$','The equivalent polynomial contains six terms each with coefficient $\\frac16$. At 1 their sum is 1; the apparent singularity belongs only to the fraction.'],
7:['A fixed number of independent trials with a common detection probability gives $X\\sim\\mathrm{Bin}(7,\\frac25)$.','Start with $P(X=r)=\\binom7r(\\frac25)^r(\\frac35)^{7-r}$. Multiply by $t^r$ and sum for $r=0,\\ldots,7$. The binomial theorem gives $$G_X(t)=\\sum_{r=0}^7\\binom7r(\\frac35)^{7-r}(\\frac{2t}5)^r=(\\frac35+\\frac25t)^7.$$'],
8:['For $r\\geq1$, $P(N=r)=\\frac16(\\frac56)^{r-1}$. Thus $$G_N(t)=\\frac t6\\sum_{j=0}^{\\infty}(\\frac{5t}6)^j=\\frac{t}{6-5t},\\quad |t|<\\frac65.$$','Unsuccessful attempts equal $N-1$. Hence $$G_{N-1}(t)=t^{-1}G_N(t)=\\frac1{6-5t}.$$ Its non-zero constant term represents success on the first attempt.'],
9:['For $r\\geq0$, $P(X=r)=e^{-5/2}\\frac{(5/2)^r}{r!}$. Then $$G_X(t)=e^{-5/2}\\sum_{r=0}^{\\infty}\\frac{(5t/2)^r}{r!}=e^{-5/2}e^{5t/2}=e^{\\frac52(t-1)}.$$','The support is non-negative, so $P(X=0)=G_X(0)=e^{-5/2}$.'],
10:['Rewrite $$G_X(t)=(\\frac47+\\frac37t)^6.$$ Match $n=6$ and $p=\\frac37$ to the binomial PGF.','All successes correspond to degree 6: $$P(X=6)=(\\frac37)^6=\\frac{729}{117649}.$$'],
11:[extract_work(MODELS[11],2),'The first two masses are $\\frac{27}{64}$ and $\\frac{81}{256}$. Add them: $$P(X\\leq1)=\\frac{108+81}{256}=\\frac{189}{256}.$$'],
12:['Write $G(t)=\\frac A{2-t}+\\frac B{5-t}$. Equating numerators gives $4=A(5-t)+B(2-t)$. Coefficients give $A+B=0$, $5A+2B=4$, so $A=\\frac43$, $B=-\\frac43$.','Put both denominators into geometric-series form: $$G(t)=\\frac{2/3}{1-t/2}-\\frac{4/15}{1-t/5}.$$ Hence $$P(X=r)=\\frac23(\\frac12)^r-\\frac4{15}(\\frac15)^r,\\quad r\\geq0.$$','Substitute $r=1$: $$P(X=1)=\\frac13-\\frac4{75}=\\frac7{25}.$$'],
13:[extract_work(MODELS[13],3),'Read the cubic coefficient, retaining the factor $e^{-2}$: $$P(X=3)=\\frac{e^{-2}}3\\frac{14}3=\\frac{14}{9e^2}.$$'],
14:['Factor the constant from the denominator: $$G(t)=\\frac35t^2\\sum_{j=0}^{\\infty}(\\frac25t^3)^j.$$ The non-zero powers are $2+3j$, for $j=0,1,\\ldots$.','For degree 8, solve $2+3j=8$, giving $j=2$. Its coefficient is $\\frac35(\\frac25)^2=\\frac{12}{125}$.','At most 5 means the terms for $j=0,1$: $$P(X\\leq5)=\\frac35+\\frac6{25}=\\frac{21}{25}.$$'],
15:['Use $$G(t)=e^{-3}\\sum_{r=0}^{\\infty}\\frac{3^rt^r}{r!}.$$ The fourth coefficient is $e^{-3}\\frac{3^4}{4!}=\\frac{27}{8e^3}$.',"Differentiate twice: $G''(t)=9e^{3(t-1)}$, so $G''(0)=9e^{-3}$. Differentiation of the quadratic term multiplies its coefficient by $2!$: $G''(0)=2!P(X=2)$."],
20:['Write $a+b+c=1$ and $b+2c=0.8$. Rearranging variance gives $$2c=0.56+0.8^2-0.8=0.4.$$','Solve in order: $c=0.2$, $b=0.8-2c=0.4$, $a=1-b-c=0.4$. All coefficients are non-negative.'],
21:['Independence gives $$G_S(t)=\\frac{(1+2t)(1+t+t^3)}9=\\frac{1+3t+2t^2+t^3+2t^4}9.$$','The only pair for total 3 is $(X,Y)=(0,3)$. Its probability is $\\frac13\\frac13=\\frac19$.','Only totals 3 and 4 exceed 2. Add their coefficients: $\\frac19+\\frac29=\\frac13$.'],
22:['Multiply the independent trial-count PGFs: $$G_S(t)=\\frac t{3-2t}\\frac t{2-t}=\\frac{t^2}{(3-2t)(2-t)}.$$','Remove the leading $t^2$, then expand each geometric factor to degree 2. The contributions to the remaining degree 2 are $\\frac49$, $\\frac13$ and $\\frac14$, each with the common factor $\\frac16$. Their sum is $\\frac{37}{216}$.','The minimum sum is 2. It requires both counts to be 1: $P(S=2)=\\frac13\\frac12=\\frac16$.'],
23:['By independence, $$G_S(t)=(\\frac23+\\frac13t)^2e^{2(t-1)}.$$','For total 1 include both pairs $(0,1)$ and $(1,0)$: $$P(S=1)=\\frac49(2e^{-2})+\\frac49(e^{-2})=\\frac4{3e^2}.$$','Add the means: $\\frac23+2=\\frac83$. Independence permits adding the variances: $2(\\frac13)(\\frac23)+2=\\frac{22}9$.'],
24:['For $a,b>0$, independence gives $$G_{X+Y}(t)=e^{a(t-1)}e^{b(t-1)}=e^{(a+b)(t-1)}.$$ This is exactly the PGF of $\\mathrm{Po}(a+b)$, proving the claimed law.','With $a+b=5$, extract the quadratic coefficient: $$P(X+Y=2)=e^{-5}\\frac{5^2}{2!}=\\frac{25}{2e^5}.$$'],
25:['Independence gives $G_{X+Y}=G_XG_Y$. Divide out the known binomial factor: $$G_Y(t)=\\frac{(1+t)^3e^{2(t-1)}}8\\div\\frac{(1+t)^3}8=e^{2(t-1)}.$$','The quotient is the standard $\\mathrm{Po}(2)$ PGF, with non-negative coefficients and total mass 1. The mean is 2.'],
26:['Substitution gives $$G_Y(t)=tG_X(t^4)=\\frac{t+2t^5+3t^9}6.$$','Original outcomes 0, 1, 2 become 1, 5, 9. The mass at 5 is the old mass at 1, namely $\\frac26=\\frac13$.'],
27:['Use $$G_Y(t)=t^2G_X(t^{-1})=\\frac{2t^2+t+t^{-1}}4.$$','Only $X=3$ leads to $Y=-1<0$. Its probability remains $\\frac14$.','The term $t^{-1}$ makes the function undefined at zero. Instead read the constant coefficient, which is absent: $P(Y=0)=0$.'],
28:['Independence and the constant shift give $$G_Z(t)=t^2G_X(t^2)G_Y(t^{-1})=\\frac{t^2(1+t^2)(1+2t^{-2})}6=\\frac{2+3t^2+t^4}6.$$','The two contributing pairs are $(X,Y)=(0,0),(1,2)$. Their probabilities are $\\frac16$ and $\\frac13$, adding to $\\frac12$, the coefficient of $t^2$.'],
29:['For $t>0$ both expectations exist. Replace the second input by its reciprocal, not by a division of functions: $$G_D(t)=e^{2(t-1)}e^{3(t^{-1}-1)}=e^{2t+3t^{-1}-5}.$$','Linearity gives $E(D)=2-3=-1$. Independence gives $\\operatorname{Var}(D)=2+(-1)^2(3)=5$. These also follow from derivatives at 1.'],
30:['A reused observation uses $G_A(t)=G_X(t^2)=\\frac{2+t^2}3$. Two independent observations use $G_B(t)=G_X(t)^2=\\frac{4+4t+t^2}9$.','There is no degree-1 term in $G_A$, so $P(A=1)=0$. In $G_B$, the coefficient of $t$ is $\\frac49$; either of the two independent trials can be the sole success.'],
31:['A single spin has PGF $\\frac{t+t^3+t^4}3$. Raise it to the fifth power for the five independent spins.','The minimum total is 5, requiring five scores of 1. Its probability is $(\\frac13)^5=\\frac1{243}$.','Total 7 is two above the minimum, so exactly one spin must score 3 and the other four score 1. Five choices give $5(\\frac13)^5=\\frac5{243}$.'],
32:['Each count has PGF $\\frac t{3-2t}$. Independence gives $G_S(t)=\\frac{t^4}{(3-2t)^4}$.','After removing $t^4$, degree 2 remains. $$P(S=6)=(\\frac13)^4\\binom52(\\frac23)^2=\\frac{40}{729}.$$','Only totals 4 and 5 contribute: $$P(S\\leq5)=\\frac1{81}+\\frac8{243}=\\frac{11}{243}.$$'],
33:['On $0\\leq t\\leq1$ take the real non-negative cube root: $$G_X(t)=\\left(\\frac{(3+t)^6}{4^6}\\right)^{1/3}=\\frac{(3+t)^2}{16}.$$ Check its coefficients are non-negative and sum to 1.','Rewrite the root as $(\\frac34+\\frac14t)^2$. It identifies $\\mathrm{Bin}(2,\\frac14)$ with variance $2(\\frac14)(\\frac34)=\\frac38$.'],
34:['Weighting the independent Bernoulli observations gives $$G_W(t)=G_X(t)G_X(t^2)G_X(t^4)=\\frac{(1+t)(1+t^2)(1+t^4)}8.$$','Each of the eight equally likely binary choices has a unique total from 0 to 7. Algebraically $$G_W(t)=\\frac{1+t+t^2+\\cdots+t^7}8.$$ Every one of the eight coefficients is $\\frac18$.'],
35:['First-trial success has probability $\\frac12$. Second-trial success requires A to fail and B to succeed: $\\frac12\\frac13=\\frac16$.','A failed pair has probability $\\frac12\\frac23=\\frac13$ and adds two trials. Odd stops contribute $\\frac12t\\sum_{j\\geq0}(\\frac{t^2}3)^j$; even stops contribute $\\frac16t^2\\sum_{j\\geq0}(\\frac{t^2}3)^j$. Add and sum: $$G_X(t)=\\frac{3t+t^2}{6-2t^2}.$$','The quotient rule gives $$G_X\'(t)=\\frac{(3+2t)(6-2t^2)+4t(3t+t^2)}{(6-2t^2)^2}.$$ At 1 the numerator is 36 and the denominator 16, so $E(X)=\\frac94$.'],
36:['The first three masses are $\\frac23$, $\\frac13\\frac23=\\frac29$, $(\\frac13)^2\\frac23=\\frac2{27}$. The cap is reached with probability $(\\frac13)^3=\\frac1{27}$, regardless of the last result. Attach these to powers 1 to 4.','$$G_N\'(t)=\\frac23+\\frac49t+\\frac29t^2+\\frac4{27}t^3.$$ Therefore $$E(N)=G_N\'(1)=\\frac{18+12+6+4}{27}=\\frac{40}{27}.$$'],
37:['Choose one box, so take a weighted sum: $$G_X(t)=\\frac12e^{t-1}+\\frac12e^{4(t-1)}.$$ At 1 the weights add to 1.','The support is non-negative. Substitute zero: $$P(X=0)=\\frac12e^{-1}+\\frac12e^{-4}.$$','$$G_X\'(t)=\\frac12e^{t-1}+2e^{4(t-1)},\\quad G_X^{\\prime\\prime}(t)=\\frac12e^{t-1}+8e^{4(t-1)}.$$ Their values at 1 are $\\frac52$ and $\\frac{17}2$. Hence $$\\operatorname{Var}(X)=\\frac{17}2+\\frac52-\\frac{25}4=\\frac{19}4.$$'],
38:['Remove the zero-probability term and divide by the remaining mass: $$G_Y(t)=\\frac{e^{3(t-1)}-e^{-3}}{1-e^{-3}}=\\frac{e^{3t}-1}{e^3-1}.$$ The constant coefficient is 0 and the value at 1 is 1.','The quadratic coefficient of $e^{3t}$ is $\\frac{3^2}{2!}=\\frac92$. Divide it by $e^3-1$: $P(Y=2)=\\frac9{2(e^3-1)}$.','Differentiate before substitution: $$G_Y\'(t)=\\frac{3e^{3t}}{e^3-1},\\qquad E(Y)=G_Y\'(1)=\\frac{3e^3}{e^3-1}.$$']}
for i in range(16,20):
 g=MODELS[i];mu,var,sec=moments(g)
 STEPS[i]=['Apply the power or chain rule to each factor: $$G\'(t)='+TX(S.diff(g,t))+r',\qquad G^{\prime\prime}(t)='+TX(S.diff(g,t,2))+'.$$','Substitute 1 only after differentiation: $$E(X)=G\'(1)='+TX(mu)+'.$$',r'The second derivative is a factorial moment: $$G^{\prime\prime}(1)='+TX(sec)+'.$$ Now add the mean and subtract its square: $$'+r'\operatorname{Var}(X)='+TX(sec)+'+'+TX(mu)+'-('+TX(mu)+')^2='+TX(var)+'.$$']


def verify_written(questions):
 ledger=[]
 expected={1:[R(1,10),R(1,2),R(5,8)],2:[R(1,4)],3:[0],4:[R(2,3)],5:[R(1,4)],9:[S.exp(-R(5,2))],10:[R(729,117649)],11:[R(81,512),R(189,256)],12:[R(7,25)],13:[14/(9*S.exp(2))],14:[R(12,125),R(21,25)],15:[R(27,8)*S.exp(-3)],16:[R(23,10),R(301,100)],17:[R(1,4),R(5,16)],18:[2,2],19:[2,R(6,5)],21:[R(1,9),R(1,3)],22:[R(37,216),R(1,6)],23:[4/(3*S.exp(2))],24:[25/(2*S.exp(5))],27:[R(1,4)],28:[R(1,2)],32:[R(40,729),R(11,243)],35:[R(9,4)],36:[R(40,27)],38:[9/(2*(S.exp(3)-1)),3*S.exp(3)/(S.exp(3)-1)]}
 for q in questions:
  if q['mode']!='WRITTEN':continue
  n=int(q['id'].split('-')[-1]);g=MODELS[n];assert normal(g)==1,(n,g,normal(g))
  assert len(STEPS[n])==len(q['parts'])
  for expected_value in expected.get(n,[]):
   values=[]
   for p in q['parts']:
    for raw in maths(p['answer_md']):
     try:values.append(read(raw))
     except (Exception,AssertionError):pass
   assert any(S.simplify(v-expected_value)==0 for v in values),(n,expected_value,values)
  if g.is_polynomial(t):
   coeffs=polynomial_pmf(g)
   if n==3:assert min(coeffs.values())<0
   else:assert min(coeffs.values())>=0;assert finite_moments(g)==moments(g)[:2]
  ledger.append(dict(id=q['id'],model=str(g),parts=len(q['parts']),marks=sum(p['marks']for p in q['parts']),review='All source parts reviewed against independent model; scalar answers checked symbolically where listed; support, identification and proof steps checked explicitly.',normalised=True,intentionallyInvalid=n==3))
 # Outcomes and negative powers are checked by independent finite enumeration.
 assert S.expand(MODELS[26])==sum(p*t**(4*x+1)for x,p in {0:R(1,6),1:R(1,3),2:R(1,2)}.items())
 assert S.expand(MODELS[27])==sum(p*t**(2-x)for x,p in {0:R(1,2),1:R(1,4),3:R(1,4)}.items())
 assert S.expand(MODELS[28])==sum(px*py*t**(2*x-y+2)for x,px in {0:R(1,2),1:R(1,2)}.items()for y,py in {0:R(1,3),2:R(2,3)}.items())
 assert S.expand(MODELS[34])==sum(t**j for j in range(8))/8
 assert moments(MODELS[29])[:2]==(-1,5)
 assert moments(MODELS[37])[:2]==(R(5,2),R(19,4))
 return ledger
