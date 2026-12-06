"""Reproducible owner FP2 differentiation edition; historical banks stay immutable."""
import fp1_owner_learning as H
from fp1_owner_learning import *
H.OUT=ROOT/'content/original/9231-fp2'; OUT=H.OUT
SOURCE=OUT/'differentiation-source-v1.md'; BASE=json.loads((OUT/'differentiation-v1.json').read_text(encoding='utf8'))
raw=SOURCE.read_text(encoding='utf-8-sig')
text=re.sub(r'\{width=\d+%\}','',raw).replace('## Teacher solutions\n','## Teacher solutions and self-assessment\n').replace('### Mixed Examination Practice','### Examination practice').replace('title="Think before revealing"','title="Stop and Think"')
ORIGINAL_MD=H.md

def md(raw,images=None):
 result=ORIGINAL_MD(raw,images)
 # Fractional powers are mathematical fractions too; leave the owner's source untouched.
 return re.sub(r'\^\{(-?\d+)/(\d+)\}',lambda m:r'^{\frac{'+m[1]+'}{'+m[2]+'}}',result)
H.md=md
PARSED=parse_review_source(text,3); CELLS={}; STOPS={}; VARIANTS={}; CHECKS=[]; HINTS={}; FRESH_LEDGER=[]
x,y,t,z=S.symbols('x y t z',real=True); Q=S.Rational

def N(k,l,value):
 value=S.sympify(value).rewrite(S.exp) if S.sympify(value).has(S.sinh,S.cosh,S.tanh) else S.sympify(value)
 f=number(k,l,val(value).replace('log(','ln(').replace('E','e'))
 if value.has(S.log):f['constant']={'kind':'log'}
 elif value.has(S.exp)or value.has(S.E):
  exps=[a.args[0]for a in value.atoms(S.exp)];assert all(a.is_Rational for a in exps),value
  f['constant']={'kind':'exp','argument':val(Q(1,S.ilcm(*([1,1]+[a.q for a in exps]))))}
 elif value.has(S.pi):f['constant']={'kind':'pi'}
 return f

def P(k,l,value,var='x'):return poly(k,l,S.expand(value),var)
def R(k,l,value,var='x'):return expr(k,l,value,var)
def XY(k,l,value):return field(k,l,val(value),'equation',variables=['x','y'])
def Ratio(k,l,value):return field(k,l,val(value),'ratio',variables=['x','y'])
def Domain(k,l,value,var='x'):return field(k,l,value,'set',variables=[var])
def Approx(k,l,value):
 f=field(k,l,format(float(S.N(value,17)),'.16g'),'approximate');exponent=int(S.floor(S.log(abs(S.sympify(value)),10))) if value else 0
 f['absolute_tolerance']=float(S.Rational(1,2)*S.Integer(10)**(exponent-2));return f

def MC(k,l,correct,*wrong):
 opts=list(wrong)+[correct];offset=hashlib.sha256((l+correct).encode()).digest()[0]%len(opts);opts=opts[offset:]+opts[:offset]
 return choice(k,l,str(opts.index(correct)),{str(i):v for i,v in enumerate(opts)})

def add(n,key,fs,instruction,hint):
 group=PARSED[n-1]['yt']if isinstance(key,str)else PARSED[n-1]['practice'];j=int(key[2:])if isinstance(key,str)else key
 group[j]['prompt']+='\n\n**Check after completing the written solution.** '+instruction
 CELLS[n,key]=fs;HINTS[n,key]=hint

def hint(n,key):
 if key=='stop':return STOP_HINTS[n-1]
 return HINTS[n,'yt'+key.removeprefix('your-turn-')if key.startswith('your-turn-')else int(key.removeprefix('practice-'))]
def stop(n,fs):STOPS[n]=fs

def verify(tag,left,right):
 result=S.simplify(S.trigsimp(S.expand_func(S.sympify(left)-S.sympify(right))))
 if result!=0:result=S.simplify(result.rewrite(S.exp))
 assert result==0,(tag,left,right,result);CHECKS.append(tag)

def series(f,order,var=x):return S.series(f,var,0,order+1).removeO().expand()
MANIFEST=json.loads((OUT/'differentiation-owner-verification-v1.json').read_text(encoding='utf8')); IMAGES={}
for row in MANIFEST['illustrations']:
 alt=re.search(r'!\[([^\n]*?)\]\('+re.escape(row['source'])+r'\)',raw)[1]
 plain=re.sub(r'\$([^$]+)\$',lambda m:re.sub(r'\\[a-z]+|[{}]','',m[1]),alt)
 IMAGES[row['source']]=''.join('<figure><img src="'+f['src']+'" width="'+str(round(f['width']))+'" height="'+str(round(f['height']))+'" alt="'+html.escape(plain,quote=True)+((' - panel '+str(j+1))if len(row['files'])>1 else'')+'"><figcaption>'+md(alt)+'</figcaption></figure>'for j,f in enumerate(row['files']))
# Every manuscript question is retained. These fields check named results, not a whole proof.
stop(1,[MC('chain','Correct derivative',r'$-\sin(x+y)(1+y\prime)$',r'$-\sin(x+y)y\prime$',r'$-\sin(x+y)$')])
add(1,'yt1',[N('gradient','Tangent gradient',-1),XY('tangent','Equation of tangent',x+y-4)],'Enter the slope and tangent equation.',r'Differentiate first: $2x+6yy\prime=0$. Substitute the point before writing the line through it.')
add(1,'yt2',[Ratio('factor','Factor A multiplying ln(y) in the first derivative',-y/(2*y*y+x)),N('lhs','Original left side at the stated point',4)],r'Write $y\prime=A\ln y$, and enter the rational factor A and the original left side at $(0,2)$.',r'The logarithm contributes two product-rule terms. Collect the derivative as $(2y^2+x)y\prime=-y\ln y$.')
add(1,1,[N('gradient','Tangent gradient',-S.exp(2))],'Enter an exact gradient, using e^(...) or exp(...).',r'At the point, the differentiated relation is $e+\frac{y\prime}{e}=0$.')
add(1,2,[XY('normal','Equation of normal',4*x-3*y+2)],'Enter a normal equation.',r'The tangent gradient is $-\frac34$; take its negative reciprocal and use the given point.')
add(1,3,[Ratio('derivative','First derivative',-y/(3*y*y+x)),N('gradient','Gradient at the point',Q(-1,4))],'Enter the general rational derivative and the slope at the given point.','Both $y^3$ and $xy$ produce derivative terms. Collect them before substituting.')
add(1,4,[N('x','Common x-coordinate of the horizontal tangencies',0),N('upper','Upper y-coordinate',1),N('lower','Lower y-coordinate',-1),MC('vertical','Tangents at the two remaining intercepts','They are vertical; y is not a differentiable function of x there.','They are horizontal because the slope formula has a zero denominator.','The intercepts are not on the ellipse.')],'Give both horizontal tangencies, then explain the other intercepts.','A horizontal tangent requires a zero numerator and a nonzero denominator. At the other intercepts, inspect the ellipse itself.')
add(1,5,[N('gradient','Tangent gradient at the origin',1),MC('chain','Chain factor from sin(x+y)',r'$1+y\prime$',r'$y\prime$',r'$1$')],'Show the chain-rule equation on paper before checking the gradient and chain factor.',r'Differentiate both sides. At the origin the equation is $1+y\prime=2y\prime$.')
add(1,6,[N('a','Parameter a',2),N('gradient','Tangent gradient',-1)],'Use the point to find a before finding its gradient.','The point condition is $a+3+9=14$; retain a when differentiating the whole relation.')
stop(2,[MC('missing','Term missing from the second differentiation',r'$(y\prime)^2$',r'$y^2$',r'$y\prime$')])
add(2,'yt1',[N('first','First derivative at the point',Q(2,3)),N('second','Second derivative at the point',Q(-2,9))],'Check both derivative values.',r'Keep $3y^2y\prime+2xy+x^2y\prime=2e^{2x}$ as the starting point for the second differentiation.')
add(2,'yt2',[N('first','First derivative at the point',0),N('second','Second derivative at the point',3),MC('nature','Nature of the stationary point','Local minimum.','Local maximum.','The zero first derivative alone proves a maximum.')],'Establish stationarity before using the second derivative.',r'Differentiate $2yy\prime=6x$ before substituting; the product contributes $2(y\prime)^2$.')
add(2,1,[N('first','First derivative at the point',Q(-3,4)),N('second','Second derivative at the point',Q(-25,64))],'Enter both exact values.',r'Differentiate $x+yy\prime=0$ to get $1+(y\prime)^2+yy\prime\prime=0$.')
add(2,2,[N('first','First derivative at the origin',1),N('second','Second derivative at the origin',-3)],'Keep the first relation until it has been differentiated again.',r'The second relation contains $e^y(y\prime)^2+2y\prime+(e^y+x)y\prime\prime=0$.')
add(2,3,[N('first','First derivative at the point',-1),N('second','Second derivative at the point',4)],'Check the numerical first and second derivatives.',r'Differentiate $y^2+(2xy+1)y\prime=0$ and retain the derivative of its entire coefficient.')
add(2,4,[N('first','First derivative at the point',Q(-4,13)),N('second','Second derivative at the point',Q(-660,2197))],'Show the differentiated product relation before checking the exact values.',r'The second relation is $(x^2+3y^2)y\prime\prime+4xy\prime+6y(y\prime)^2+2y=0$.')
add(2,5,[N('upper_x','x-coordinate of the upper stationary point',-2),N('upper_y','y-coordinate of the upper stationary point',2),N('upper_q','Second derivative at the upper point',Q(-1,8)),N('lower_x','x-coordinate of the lower stationary point',2),N('lower_y','y-coordinate of the lower stationary point',-2),N('lower_q','Second derivative at the lower point',Q(1,8))],'Find both points and use the signs of their second derivatives to classify them.','Set $x+y=0$ in the first derivative relation. Then the curve equation fixes $y^2=4$.')
add(2,6,[R('first','First derivative as a function of y',y/(1+y),'y'),R('second','Second derivative as a function of y',y/(1+y)**3,'y')],'Enter each expression in y only.',r'Differentiating an expression in y introduces another factor $y\prime$.')
stop(3,[MC('point','Conclusion at the zero parameter','Both component derivatives vanish; investigate the cusp separately, which has a vertical tangent direction.','The point is stationary because the derivative of y with respect to t is zero.','The slope is zero because zero divided by zero is zero.')])
add(3,'yt1',[N('first','First derivative at t = 1',2/S.E),N('second','Second derivative at t = 1',0)],'Derive both general expressions first, then evaluate.','The first slope is $2te^{-t}$. Differentiate it with respect to t, then divide by $e^t$ once more.')
add(3,'yt2',[N('max_x','x-coordinate of maximum',-1),N('max_y','y-coordinate of maximum',2),N('min_x','x-coordinate of minimum',3),N('min_y','y-coordinate of minimum',-2)],'Classify using the second derivative, and enter Cartesian coordinates.',r'The permitted stationary parameters are $t=-1,1$. The sign of $\frac32t$ distinguishes the two points.')
add(3,1,[R('first','First derivative in t',1/(3*t**3),'t'),R('second','Second derivative in t',-1/(3*t**6),'t')],'Use the parameter t, with t positive.','The second conversion divides by $3t^2$ as well as differentiating the first slope.')
add(3,2,[P('first','First derivative in t',-2*t**3,'t'),P('second','Second derivative in t',6*t**4,'t')],'Enter both expressions in t.','The derivative of x is negative. Divide by it on both occasions.')
add(3,3,[R('first','First derivative in t',2/(t+1),'t'),R('second','Second derivative in t',-2*t/(t+1)**3,'t'),MC('shape','Behaviour on the stated domain','Increasing, concave down, with no stationary point.','Decreasing and concave up.','There is a stationary point at t = -1.')],'Explain the signs on the given domain after calculating both derivatives.',r'Here $x_t=\frac{t+1}{t}>0$. Check which of the algebraic boundary values are actually allowed.')
add(3,4,[MC('first','Correct first derivative',r'$\dfrac1{2\cos(t/2)}$',r'$2\cos(t/2)$',r'$\dfrac1{\cos t}$'),N('excluded','Excluded parameter inside the interval',S.pi),N('second','Second derivative at t = pi/3',Q(1,9))],'Derive the expressions and state where division by the component derivative is invalid.',r'Use $1+\cos t=2\cos^2\frac t2$, then divide the t derivative of the slope by $1+\cos t$.')
add(3,5,[N('x','Stationary x-coordinate',2),N('y','Stationary y-coordinate',-2),N('second','Second derivative there',Q(3,2)),MC('nature','Nature','Local minimum.','Local maximum.','Not stationary.')],'Give Cartesian coordinates, a second derivative and the classification.','The positive parameter restriction leaves only $t=1$.')
add(3,6,[XY('tangent','Tangent equation at t = 0',x),N('second','Second derivative at t = -1',Q(1,4))],'Investigate the zero component derivative directly before using the formula at the other parameter.',r'At zero, $x_t=0$ but $y_t=1$. Elsewhere the second derivative is $-\frac1{4t^3}$.')
stop(4,[MC('sign','Correct hyperbolic cosine derivative',r'$\sinh x$',r'$-\sinh x$',r'$\cosh x$')])
add(4,'yt1',[MC('first','Factorised first derivative',r'$x(2\coth x-x\operatorname{cosech}^2x)$',r'$2x\coth x+x^2\operatorname{cosech}^2x$',r'$-x^2\operatorname{cosech}^2x$'),Domain('domain','Real domain','(-inf,0) U (0,inf)')],'Write the product rule out before selecting the factorisation and domain.','The derivative of coth is negative, and coth itself is undefined at zero.')
add(4,'yt2',[N('second','Second derivative at zero',0),MC('reason','Symmetry reason','The function is odd, so its second derivative is odd and vanishes at zero.','Every second derivative is zero at zero.','The function is even.')],'Explain the symmetry or show both differentiations.',r'Differentiate $2\operatorname{sech}^2(2x)$, retaining the inner factor 2.')
add(4,1,[MC('first','Correct derivative',r'$-3\operatorname{cosech}(3x)\coth(3x)$',r'$-\operatorname{cosech}(3x)\coth(3x)$',r'$3\operatorname{cosech}(3x)\coth(3x)$')],'Include the inner chain factor.','Differentiate the reciprocal of sinh(3x), including its minus sign and factor 3.')
add(4,2,[MC('first','Correct derivative',r'$2\coth(2x)$',r'$\coth(2x)$',r'$2\tanh(2x)$')],'State why the logarithm is real on its stated domain.','The logarithmic derivative is the derivative of the inside divided by the inside.')
add(4,3,[MC('first','First derivative written using y',r'$y(1-\tanh^2x)$',r'$y\tanh x$',r'$y(1+\tanh^2x)$'),N('second','Second derivative at zero',1)],'Show the second differentiation on paper too.','Differentiate both y and the hyperbolic factor in the expression for the first derivative.')
add(4,4,[MC('first','Simplified first derivative',r'$\cosh(2x)$',r'$\sinh(2x)$',r'$1$'),MC('monotonic','Reason it is strictly increasing',r'$y\prime=\cosh(2x)\ge1>0$ for every real x.','Its value is positive everywhere.','Its second derivative is always positive.')],'Use a double-angle identity and justify the sign of the derivative.','The product rule produces the sum of the squares of sinh and cosh.')
add(4,5,[N('gradient','Tangent gradient at the point',-S.sinh(2)),N('intercept','Tangent y-intercept',2)],'Write the full tangent equation on paper. Exact exponential forms are accepted.',r'The differentiated equation is $\sinh y+(x\cosh y+1)y\prime=0$.')
add(4,6,[MC('stationary','Conclusion','No stationary points: the derivative is strictly negative everywhere.','Exactly one stationary point, at tanh(x) = 2.','Exactly one minimum at zero.')],'Show a sign argument using a positive factor.',r'Factor the derivative as $\cosh x(\tanh x-2)$ and recall the range of tanh.')
stop(5,[MC('branch','Reason the arccosine derivative is negative','On the interior principal branch, sin(y) is positive and -sin(y) times the derivative is 1.','Cosine is negative for every principal angle.','An inverse always has a negative derivative.')])
add(5,'yt1',[R('first','First derivative in x',3/(1+9*x*x)),R('second','Second derivative in x',-54*x/(1+9*x*x)**2)],'Enter both exact rational expressions.','Differentiate the reciprocal denominator, including the factor $18x$.')
add(5,'yt2',[R('first','First derivative in x',1/(2*x*(1-x))),Domain('domain','Domain of the derivative','(0,1)')],'Apply the chain rule and solve the strict restriction for x.','The denominator is $1-(2x-1)^2=4x(1-x)$, while the numerator is 2.')
add(5,1,[MC('first','Correct derivative',r'$\dfrac3{\sqrt{1+9x^2}}$',r'$\dfrac1{\sqrt{1+9x^2}}$',r'$\dfrac3{\sqrt{1-9x^2}}$')],'Derive the rule from the inverse relation if needed.','The inner function is 3x; its derivative supplies the numerator.')
add(5,2,[MC('first','First derivative',r'$\cos^{-1}x-\dfrac{x}{\sqrt{1-x^2}}$',r'$\cos^{-1}x+\dfrac{x}{\sqrt{1-x^2}}$',r'$-\dfrac{x}{\sqrt{1-x^2}}$'),N('at_zero','First derivative at zero',S.pi/2)],'Show both product-rule terms.','Differentiate x and arccos(x) separately; the inverse derivative carries a minus sign.')
add(5,3,[MC('first','Simplified derivative',r'$\dfrac1{\sqrt{x(x+1)}}$',r'$\dfrac2{\sqrt{x(x+1)}}$',r'$\dfrac1{\sqrt{1-(1+2x)^2}}$')],'Use the given positive domain when simplifying the square root.','Expand $(1+2x)^2-1=4x(x+1)$, so a factor 2 cancels the chain factor.')
add(5,4,[N('x','Stationary x-coordinate',0),N('y','Stationary y-coordinate',0),N('second','Second derivative there',2),MC('nature','Nature','Local minimum.','Local maximum.','The test is inconclusive.')],'Establish the stationary point before classifying it.',r'The first derivative is $\frac{2x}{\sqrt{1-x^4}}$, whose denominator is positive in the interior.')
add(5,5,[R('second','Second derivative',2*x/(1-x*x)**2),Domain('positive','Interval where the second derivative is positive','(0,1)'),Domain('negative','Interval where the second derivative is negative','(-1,0)')],'Use the domain of the original inverse function.','The squared denominator is positive, so the sign comes from x, within the strict domain.')
add(5,6,[MC('first','First derivative',r'$\dfrac1{\sqrt{x^2+4}}$',r'$\dfrac1{x+\sqrt{x^2+4}}$',r'$\dfrac2{\sqrt{x^2+4}}$'),N('constant','Constant C in C + asinh(x/2)',S.log(2))],'Show the inner differentiation and the logarithmic factorisation.','Factor 2 from the logarithm argument; the remaining expression is the standard asinh form.')
stop(6,[MC('powers','First three non-zero powers of sin(x)','1, 3, 5.','0, 1, 2.','1, 2, 3.')])
add(6,'yt1',[P('polynomial','Maclaurin polynomial',1-3*x+Q(9,2)*x*x)],'Include the constant term as one of the three non-zero terms.','The derivative values are 1, -3 and 9; divide the last by 2 factorial.')
add(6,'yt2',[P('polynomial','Maclaurin polynomial',1-Q(9,2)*x*x+Q(27,8)*x**4)],'Continue until there are three non-zero terms.','Cosine is even, so the three terms have degrees 0, 2 and 4.')
add(6,1,[P('polynomial','Cubic Maclaurin polynomial',3*x-Q(9,2)*x*x+9*x**3)],'Show the derivatives at zero before checking the polynomial.','The third derivative at zero is 54; its coefficient is 54 divided by 6.')
add(6,2,[P('factor','Factor multiplying exp(x) in the fourth derivative',x+4),P('polynomial','Maclaurin polynomial through degree four',x+x*x+x**3/2+x**4/6)],'Keep a derivative table and enter the requested factor and polynomial.','Each product differentiation increases the constant in the linear factor by 1.')
add(6,3,[P('polynomial','Maclaurin polynomial through degree four',2-x+2*x**3-x**4)],'Include the effect of the zero second derivative.','Divide each derivative value by the factorial of its order, including 12 by 6 and -24 by 24.')
add(6,4,[N('a','Coefficient a',3),N('b','Coefficient b',2),N('c','Coefficient c',-3),N('d','Coefficient d',Q(3,2))],'Match coefficients to the derivative data.','The quadratic and cubic coefficients require division by 2 and 6 respectively.')
add(6,5,[P('polynomial','First three non-zero terms',3*x+Q(9,2)*x**3+Q(81,40)*x**5),Approx('estimate','Estimate of sinh(0.3)',Q(1218081,4000000))],'For the estimate, enter the polynomial value or round to 3 significant figures.','To estimate sinh(0.3), use x = 0.1 in the expansion of sinh(3x).')
add(6,6,[N('second','Second derivative at zero',0),N('third','Third derivative at zero',1),P('polynomial','Maclaurin polynomial through degree three',x+x**3/6)],'Show how the inverse derivative leads to the higher derivatives.','Arcsine is odd; its second derivative at zero vanishes, but its third does not.')
stop(7,[P('product','Polynomial for exp(x) sin(x) through degree three',x+x*x+x**3/3)])
add(7,'yt1',[N('four','Coefficient of x to the fourth',Q(9,2)),N('eight','Coefficient of x to the eighth',Q(27,8))],'Write the whole eighth-degree expansion on paper, then enter its two nonconstant coefficients.','Substituting 3x squared into an even series produces powers 0, 4 and 8.')
add(7,'yt2',[P('polynomial','First three non-zero terms',1-x*x/2+Q(5,24)*x**4)],'Show the multiplication and coefficient equations.','The product with cosh(x) must equal 1 through the requested degree.')
add(7,1,[P('polynomial','First three non-zero terms',2*x-Q(8,3)*x**3+Q(32,5)*x**5),Approx('estimate','Estimate in radians',Q(74024,375000))],'Enter the polynomial estimate exactly or to 3 significant figures.','The argument is 2x, so use x = 0.1, not 0.2.')
add(7,2,[N('quadratic','Coefficient of x squared',Q(1,2)),N('quartic','Coefficient of x to the fourth',Q(1,24))],'Show each contribution to the fourth-degree coefficient.','At degree four include both pure fourth-degree terms and the product of the two quadratic terms.')
add(7,3,[P('polynomial','First three non-zero terms',x-x**3/6+Q(3,40)*x**5)],'Show a derivative expansion and use the value at zero.','Expand $(1+x^2)^{-1/2}$, then integrate each term and use asinh(0) = 0.')
add(7,4,[P('polynomial','Maclaurin polynomial through degree four',1-x*x/6+x**4/120),Approx('estimate','Estimate of sin(0.2)/0.2',Q(372505,375000))],'Use the continuous value at zero; the estimate may be exact or 3 significant figures.','Obtain sine through degree five before dividing by x.')
add(7,5,[P('polynomial','Maclaurin polynomial through degree six',-x*x-x**4/2-x**6/3),MC('symmetry','Why odd powers vanish','The function is even near zero.','The function is odd.','Every logarithmic series contains only even powers.')],'State the local symmetry and write the expansion.','Replace the entire argument in ln(1+u) by -x squared.')
add(7,6,[P('polynomial','First three non-zero terms',x+x**3/3-x**5/30),MC('symmetry','Symmetry of the product','Odd: an odd function multiplied by an even function.','Even: both functions are even.','Neither even nor odd.')],'Explain the missing fourth-degree term as well as finding the polynomial.','At degree five there are three contributions; symmetry rules out every even power.')
stop(8,[N('second','Second derivative at zero',0),N('third','Third derivative at zero',-2)])
add(8,'yt1',[P('rhs','First derivative as a polynomial in y',2-2*y*y,'y'),P('polynomial','Maclaurin polynomial through degree three',2*x-Q(8,3)*x**3)],'Establish the differential relation before using its derivatives at zero.','Use sech squared = 1 - tanh squared, then differentiate the relation without prematurely setting y to zero.')
add(8,'yt2',[N('first','First derivative at zero',-1),N('second','Second derivative at zero',Q(1,2)),P('polynomial','Maclaurin polynomial through degree two',2-x+x*x/4)],'Use the branch with y(0) = 2.',r'Differentiate $(y+x)y\prime+y=0$ and keep both product-rule contributions.')
add(8,1,[P('polynomial','First three non-zero terms',x-x**3/3+Q(2,15)*x**5)],'Show the derivative relation through the fifth derivative before checking the result.','Odd symmetry makes the even derivative values zero, but the fifth derivative is needed.')
add(8,2,[N('first','First derivative at zero',Q(-1,2)),N('second','Second derivative at zero',Q(-1,8)),P('polynomial','Maclaurin polynomial through degree two',-x/2-x*x/16)],'State the derivative equations before evaluating at the origin.','The coefficient of the first derivative is exp(y) + 1, equal to 2 at the origin.')
add(8,3,[P('rhs','First derivative as a polynomial in y',2+2*y*y,'y'),N('fifth','Fifth derivative at zero',512),N('coefficient','Coefficient of x to the fifth',Q(64,15))],'Use successive differentiation, including the factorial in the final coefficient.',r'At zero the third derivative is 16, and the fifth derivative is $16y\prime y\prime\prime\prime=512$.')
add(8,4,[N('third','Third derivative at zero',1),P('polynomial','Maclaurin polynomial through degree three',x+x**3/6)],'Establish the supplied relation and differentiate it before substituting zero.','At zero the differentiated relation gives the third derivative equal to the first derivative.')
add(8,5,[P('polynomial','First four non-zero terms',-x-x*x/2-x**3/3-x**4/4)],'Show the successive derivatives from the relation in y.','From exp(y) = 1 - x, the first derivative is -exp(-y); apply the chain rule each time.')
add(8,6,[N('second','Second derivative at zero',0),N('third','Third derivative at zero',Q(2,27)),P('polynomial','First three non-zero terms',1-x/3+x**3/81)],'Continue beyond the vanishing quadratic term.',r'Differentiate $(3y^2+x)y\prime+y=0$ twice more. The cubic coefficient is the third derivative divided by 6.')
stop(9,[MC('enough','Is degree three sufficient for arccosine?','Yes: the constant, linear and cubic terms are all non-zero.','No: all first three terms must have consecutive powers.','No: arccosine has zero constant term.')])
add(9,'yt1',[MC('first','First derivative',r'$\coth t$',r'$\tanh t$',r'$\operatorname{cosech}t$'),MC('second','Second derivative',r'$-\operatorname{cosech}^3t$',r'$-\operatorname{cosech}^2t$',r'$\operatorname{cosech}^3t$')],'Give the sign proof for t positive on paper.','Differentiate the slope with respect to t, then divide by sinh(t), which is positive on this branch.')
add(9,'yt2',[N('cubic','Coefficient of x cubed',1),N('seventh','Coefficient of x to the seventh',Q(1,3))],'Write the whole polynomial through degree seven on paper.','Substitute x squared into the atanh expansion, then multiply every term by x.')
add(9,1,[Ratio('first','First derivative',-(2*x+y)/(x+2*y)),N('second','Second derivative at the point',Q(-2,3))],'Use the general first derivative relation for part (b).','At the point the first derivative is -1; substitute only after the second differentiation.')
add(9,2,[N('first','First derivative at the origin',-1),N('second','Second derivative at the origin',2)],'Show the chain rule for exp(x+y) in both differentiations.',r'The second relation contains $(1+y\prime)^2+y\prime\prime$, not just the second derivative.')
add(9,3,[MC('second','General second derivative',r'$3(-t^2+2t+1)e^{-2t}$',r'$3(-t^2+2t+1)e^{-t}$',r'$6te^{-2t}$'),N('max_x','x-coordinate of maximum',S.exp(-1)),N('max_y','y-coordinate of maximum',2),N('min_x','x-coordinate of minimum',S.E),N('min_y','y-coordinate of minimum',-2)],'Show both general derivatives, stationary parameters and classification.','Divide by exp(t) on each differentiation; the stationary parameters are -1 and 1.')
add(9,4,[MC('second','General second derivative',r'$\dfrac{2\cos t-1}{(2-\cos t)^3}$',r'$\dfrac{2\cos t-1}{(2-\cos t)^2}$',r'$\dfrac{2\cos t+1}{(2-\cos t)^3}$'),N('x','Stationary x-coordinate',2*S.pi),N('y','Stationary y-coordinate',2),N('at_point','Second derivative at that point',Q(-1,9))],'Check the permitted parameter interval before classifying the stationary point.','Only t = pi is internal; the endpoints are excluded, and the component x derivative is always positive.')
add(9,5,[MC('first','First derivative',r'$\coth x$',r'$\tanh x$',r'$\operatorname{cosech}x$'),P('relation','Second derivative as a polynomial in the first derivative p',1-z*z,'z'),MC('stationary','Conclusion on x positive','No stationary point, since the first derivative is greater than 1.','A stationary point occurs at zero.','Every logarithm has a minimum.')],r'Use z for $y\prime$ in the middle field and prove the sign statement.','The identity coth squared - cosech squared = 1 links the two derivatives.')
add(9,6,[N('third','Third derivative at zero',-1),P('polynomial','Maclaurin polynomial through degree three',x-x**3/6),Approx('estimate','Estimate of asinh(0.1)',Q(599,6000))],'Include the implicit inverse derivation; the estimate accepts the polynomial value or 3 significant figures.','Use the positive cosh branch, then differentiate the reciprocal square root twice more.')
add(9,7,[N('quartic','Coefficient of x to the fourth',Q(-1,6)),N('eighth','Coefficient of x to the eighth',Q(1,2520)),MC('symmetry','Parity','Even: both factors are even.','Odd: the factors have opposite parity.','Neither even nor odd.')],'Show the degree-two and degree-six cancellations too.','To find three non-zero terms, continue to degree eight, including all pairs of factors with degrees adding to eight.')
add(9,8,[N('third','Third derivative at zero',8),N('fifth','Fifth derivative at zero',288),P('polynomial','First three non-zero terms',2*x+Q(4,3)*x**3+Q(12,5)*x**5)],'Establish the relation in part (a), then show the next differentiated relations.','The coefficient is not the derivative value: divide 288 by 5 factorial.')
add(9,9,[P('tan','First two non-zero terms of tan(x)',x+x**3/3),P('log','First two non-zero terms of ln(cos(x))',-x*x/2-x**4/12),Approx('estimate','Estimate of ln(cos(0.1))',Q(-601,120000))],'Derive the tangent terms as requested before integrating; use exact estimate or 3 significant figures.','Integrate the negative tangent expansion and use ln(cos(0)) = 0 to determine the constant.')
add(9,10,[N('first','First derivative at zero',2),N('second','Second derivative at zero',2),N('third','Third derivative at zero',0),P('polynomial','Polynomial satisfying the relation and initial condition',1+2*x+x*x)],'Verify the final polynomial in the original relation as well as finding its expansion.',r'After one differentiation, $(1+x)f\prime\prime=f\prime$; after another, the two second derivatives cancel.')

# Fresh retrieval practice: three families per lesson, each with a genuinely checked partner.
def fresh(n,j,v,prompt,fs,solution,hint,facts):
 uid=f'3.{n}-fresh-{j}-'+('variant'if v else'practice')
 for tag,left,right in facts:verify(uid+' '+tag,left,right)
 VARIANTS[n,j,v]=dict(prompt=prompt,fields=fs,solution=solution,hint=hint)
 FRESH_LEDGER.append(dict(id=uid,verified=[a[0]for a in facts]))

def implicit(F):
 p=-S.diff(F,x)/S.diff(F,y)
 q=S.diff(p,x)+S.diff(p,y)*p
 return S.factor(p),S.factor(q)

def param(X,Y):
 p=S.diff(Y,t)/S.diff(X,t);return S.simplify(p),S.simplify(S.diff(p,t)/S.diff(X,t))

for v in [0,1]:
 # 1. A local gradient and two geometrical lines.
 a=[2,4][v];F=x*x+a*y*y-(4+a);p,q=implicit(F);m=-Q(2,a);normal=Q(a,2)
 fresh(1,1,v,rf'The ellipse ${tex(x*x+a*y*y)}={4+a}$ passes through P(2,1). Derive its first derivative, then find its tangent and normal at P.',[N('gradient','Tangent gradient',m),XY('tangent','Tangent equation',y-1-m*(x-2)),XY('normal','Normal equation',y-1-normal*(x-2))],rf'Differentiate to obtain $2x+{tex(2*a*y)}y\prime=0$, so $y\prime={tex(-x/(a*y))}$. At P the gradient is ${tex(m)}$. Use the point-gradient form for the tangent: $y-1={tex(m)}(x-2)$. The normal gradient is the negative reciprocal ${tex(normal)}$, giving $y-1={tex(normal)}(x-2)$.','Derive the slope first and use the same point for both lines.',[('point',F.subs({x:2,y:1}),0),('gradient',p.subs({x:2,y:1}),m),('perpendicular',m*normal,-1)])
 b,k=[(2,1),(3,2)][v];F=x*y*y+b*y-b*S.exp(k*x);p,q=implicit(F);m=k-Q(1,b)
 fresh(1,2,v,rf'The curve ${tex(x*y*y+b*y)}={tex(b*S.exp(k*x))}$ passes through (0,1). Find its exact tangent gradient and equation there.',[N('gradient','Tangent gradient',m),XY('tangent','Tangent equation',y-1-m*x)],rf'The derivative relation is $y^2+2xyy\prime+{b}y\prime={tex(b*k*S.exp(k*x))}$. At (0,1), $1+{b}y\prime={b*k}$, so $y\prime={tex(m)}$. Thus the tangent is $y-1={tex(m*x)}$.','Differentiate xy squared as a product; its first term remains even when x is zero.',[('point',F.subs({x:0,y:1}),0),('gradient',p.subs({x:0,y:1}),m)])
 a,c=[(2,2),(3,1)][v];total=a+1+c;F=a*x*x+x*y+c*y*y-total;p,q=implicit(F);m=-Q(2*a+1,1+2*c)
 fresh(1,3,v,rf'The curve $ax^2+xy+{tex(c*y*y)}={total}$ contains (1,1). Find a, and then the tangent gradient there.',[N('a','Parameter a',a),N('gradient','Tangent gradient',m)],rf'The point gives $a+1+{c}={total}$, hence $a={a}$. Differentiating gives $2ax+y+(x+{tex(2*c*y)})y\prime=0$. At (1,1), the gradient is $-\frac{{{2*a+1}}}{{{1+2*c}}}={tex(m)}$.','Use the point condition before replacing the parameter in the derivative equation.',[('point',F.subs({x:1,y:1}),0),('gradient',p.subs({x:1,y:1}),m)])
 # 2. Second derivatives from relations: do not differentiate a substituted number.
 a=[2,3][v];F=x*x+a*y*y-(4+a);p,q=implicit(F);pv=-Q(2,a);qv=-Q(a+4,a*a)
 fresh(2,1,v,rf'Find the exact first and second derivatives of ${tex(x*x+a*y*y)}={4+a}$ at (2,1).',[N('first','First derivative',pv),N('second','Second derivative',qv)],rf'First, $x+{tex(a*y)}y\prime=0$, giving $y\prime={tex(pv)}$ at the point. Differentiate the general relation: $1+{a}(y\prime)^2+{tex(a*y)}y\prime\prime=0$. Substitution gives $y\prime\prime=-\frac{{1+{a}({tex(pv)})^2}}{{{a}}}={tex(qv)}$.','Keep the variable relation for the second differentiation; y times its first derivative is a product.',[('first',p.subs({x:2,y:1}),pv),('second',q.subs({x:2,y:1}),qv)])
 a,b=[(2,1),(3,2)][v];F=S.exp(y)+a*x*y-1-b*x;p,q=implicit(F);qv=-b*b-2*a*b
 fresh(2,2,v,rf'The curve ${tex(S.exp(y)+a*x*y)}={tex(1+b*x)}$ passes through the origin. Determine its tangent gradient and second derivative there.',[N('first','First derivative at the origin',b),N('second','Second derivative at the origin',qv)],rf'Differentiate: $(e^y+{tex(a*x)})y\prime+{tex(a*y)}={b}$. At the origin, $y\prime={b}$. Differentiating again gives $(e^y+{tex(a*x)})y\prime\prime+e^y(y\prime)^2+{2*a}y\prime=0$. Hence $y\prime\prime=-({b})^2-{2*a}({b})={qv}$.','The second derivative includes one exponential square term and two contributions from the xy product.',[('point',F.subs({x:0,y:0}),0),('first',p.subs({x:0,y:0}),b),('second',q.subs({x:0,y:0}),qv)])
 b,s=[(2,2),(3,3)][v];C=(b-1)*s*s;F=x*x+2*x*y+b*y*y-C;p,q=implicit(F);upper=-Q(1,(b-1)*s)
 fresh(2,3,v,rf'Find and classify both stationary points on ${tex(x*x+2*x*y+b*y*y)}={C}$.',[N('max_x','x-coordinate of maximum',-s),N('max_y','y-coordinate of maximum',s),N('max_q','Second derivative at maximum',upper),N('min_x','x-coordinate of minimum',s),N('min_y','y-coordinate of minimum',-s),N('min_q','Second derivative at minimum',-upper)],rf'The first derivative relation, after division by 2, is $x+y+(x+{tex(b*y)})y\prime=0$. At a stationary point $x=-y$; substituting gives ${b-1}y^2={C}$, so $y=\pm {s}$. A further differentiation gives $1+2y\prime+{b}(y\prime)^2+(x+{tex(b*y)})y\prime\prime=0$. At the upper point the second derivative is ${tex(upper)}<0$, so $(-{s},{s})$ is a maximum. At $({s},-{s})$ it is ${tex(-upper)}>0$, a minimum.','Set the first derivative equal to zero with a nonzero denominator, then use the curve equation and the second relation.',[('upper point',F.subs({x:-s,y:s}),0),('upper slope',p.subs({x:-s,y:s}),0),('upper second',q.subs({x:-s,y:s}),upper),('lower second',q.subs({x:s,y:-s}),-upper)])
 # 3. Parameter derivatives, exponential factors and Cartesian stationary coordinates.
 a,b,c=[(2,1,3),(3,2,6)][v];X=a*t*t+b;Y=t**3-c*t;p,q=param(X,Y);pe=(3*t*t-c)/(2*a*t);qe=(3*t*t+c)/(4*a*a*t**3)
 fresh(3,1,v,rf'For $x={tex(X)}$, $y={tex(Y)}$, t positive, obtain the first and second derivatives in terms of t.',[R('first','First derivative in t',pe,'t'),R('second','Second derivative in t',qe,'t')],rf'The component derivatives are $x_t={tex(S.diff(X,t))}$ and $y_t={tex(S.diff(Y,t))}$. Divide to get $y\prime={tex(pe)}$. Differentiating this with respect to t gives ${tex(S.diff(pe,t))}$. Divide again by ${tex(S.diff(X,t))}$, giving $y\prime\prime={tex(qe)}$. The positive restriction ensures neither division uses a zero component derivative.','A second derivative with respect to x requires the second division by the derivative of x.',[('first',p,pe),('second',q,qe)])
 a,b=[(2,2),(3,1)][v];X=S.exp(a*t);Y=t*t+b*t;p,q=param(X,Y);pv=Q(b,a);qv=Q(2-a*b,a*a)
 fresh(3,2,v,rf'For $x={tex(X)}$, $y={tex(Y)}$, find both derivatives at t = 0.',[N('first','First derivative at t = 0',pv),N('second','Second derivative at t = 0',qv)],rf'First find $y\prime={tex(p)}$. Its derivative with respect to t must be divided by ${tex(S.diff(X,t))}$, giving $y\prime\prime={tex(q)}$. Only now substitute t = 0 to obtain ${tex(pv)}$ and ${tex(qv)}$.','Differentiate the whole exponential factor in the first slope before the second conversion.',[('first at zero',p.subs(t,0),pv),('second at zero',q.subs(t,0),qv)])
 a,b,s=[(3,2,1),(2,3,2)][v];X=a*t+b;Y=t**3-3*s*s*t;p,q=param(X,Y);maxx=b-a*s;minx=b+a*s;maxy=2*s**3;miny=-2*s**3
 fresh(3,3,v,rf'Locate and classify both stationary points of $x={tex(X)}$, $y={tex(Y)}$.',[N('max_x','x-coordinate of maximum',maxx),N('max_y','y-coordinate of maximum',maxy),N('min_x','x-coordinate of minimum',minx),N('min_y','y-coordinate of minimum',miny)],rf'As $x_t={a}>0$, stationary points occur where $3t^2-{3*s*s}=0$, so $t=\pm {s}$. The second derivative is ${tex(q)}$: negative at t = -{s} and positive at t = {s}. Substitute into both component equations to obtain maximum $({maxx},{maxy})$ and minimum $({minx},{miny})$.','The stationary parameter is not the Cartesian x-coordinate; substitute into both equations.',[('negative stationary',p.subs(t,-s),0),('positive stationary',p.subs(t,s),0),('maximum x',X.subs(t,-s),maxx),('maximum y',Y.subs(t,-s),maxy),('minimum y',Y.subs(t,s),miny)])
 # 4. Hyperbolic chains/products, plus an exact minimum with meaningful data.
 a,b,k=[(2,3,2),(3,2,3)][v];f=a*S.sinh(k*x)+b*S.cosh(k*x)
 fresh(4,1,v,rf'For $y={tex(f)}$, find the first and second derivatives at zero.',[N('first','First derivative at zero',a*k),N('second','Second derivative at zero',b*k*k)],rf'The chain rule gives $y\prime={tex(S.diff(f,x))}$ and $y\prime\prime={tex(S.diff(f,x,2))}$. Use sinh(0) = 0 and cosh(0) = 1, giving ${a*k}$ and ${b*k*k}$ respectively.','The factor from the inner argument appears again on the second differentiation.',[('first',S.diff(f,x).subs(x,0),a*k),('second',S.diff(f,x,2).subs(x,0),b*k*k)])
 a,k=[(2,1),(3,2)][v];f=a*x*S.sinh(k*x);good='$'+tex(S.diff(f,x))+'$';bad='$'+tex(a*k*x*S.cosh(k*x))+'$';bad2='$'+tex(a*S.sinh(k*x)+a*x*S.cosh(k*x))+'$'if k!=1 else'$'+tex(a*S.sinh(k*x)-a*k*x*S.cosh(k*x))+'$'
 fresh(4,2,v,rf'Differentiate $y={tex(f)}$ and find its second derivative at zero.',[MC('first','Complete first derivative',good,bad,bad2),N('second','Second derivative at zero',2*a*k)],rf'The product rule gives $$y\prime={tex(S.diff(f,x))}.$$ Differentiate both terms: $$y\prime\prime={tex(S.diff(f,x,2))}.$$ At zero, the term containing x vanishes and the two remaining cosh terms add to ${2*a*k}$.','Keep both product-rule terms on each differentiation.',[('second',S.diff(f,x,2).subs(x,0),2*a*k)])
 a,b,minimum,at=[(10,6,8,-S.log(2)),(25,7,24,S.log(Q(3,4)))][v];f=a*S.cosh(x)+b*S.sinh(x)
 fresh(4,3,v,rf'Find the exact global minimum of $y={tex(f)}$ and the x-coordinate where it occurs. Justify that it is a global minimum.',[N('x','Minimising x-coordinate',at),N('minimum','Minimum value',minimum)],rf'The derivative equation is ${tex(S.diff(f,x))}=0$. In exponential form this is ${tex(Q(a+b,2)*S.exp(x))}={tex(Q(a-b,2)*S.exp(-x))}$, so $x={tex(at)}$. Substitution gives $y={minimum}$. The original function is ${tex(Q(a+b,2)*S.exp(x)+Q(a-b,2)*S.exp(-x))}$, with both coefficients positive; it tends to infinity at both ends and its second derivative equals y, which is positive. Therefore the stationary value is the unique global minimum.','Use exponential definitions to solve the derivative equation, then justify the sign globally.',[('stationary',S.diff(f,x).subs(x,at),0),('value',f.subs(x,at),minimum),('second identity',S.diff(f,x,2),f)])
 # 5. Reverse inverse functions, retain branch restrictions and the chain multiplier.
 k=[2,4][v];f=S.asinh(k*x);deriv=k/S.sqrt(1+k*k*x*x)
 fresh(5,1,v,rf'Derive the first derivative of $y=\sinh^{{-1}}({tex(k*x)})$ from its inverse relation, then find its gradient at zero.',[MC('first','First derivative','$'+tex(deriv)+'$','$'+tex(1/S.sqrt(1+k*k*x*x))+'$','$'+tex(k/S.sqrt(1-k*k*x*x))+'$'),N('gradient','Gradient at zero',k)],rf'The inverse relation is $\sinh y={tex(k*x)}$, so $\cosh y\,y\prime={k}$. Since $\cosh y=\sqrt{{1+{tex(k*k*x*x)}}}>0$, $$y\prime={tex(deriv)}.$$ Its value at zero is ${k}$.','The positive hyperbolic cosine fixes the square-root sign.',[('inverse derivative',S.diff(f,x),deriv),('value',S.diff(f,x).subs(x,0),k)])
 a,k=[(3,2),(2,3)][v];f=a*S.asin(k*x);deriv=a*k/S.sqrt(1-k*k*x*x);d='('+val(-Q(1,k))+','+val(Q(1,k))+')'
 fresh(5,2,v,rf'Find the derivative of $y={a}\sin^{{-1}}({tex(k*x)})$ and the real interval on which that derivative is finite.',[N('A','Numerator A in the derivative',a*k),Domain('domain','Finite-derivative interval',d)],rf'Use the inverse sine derivative and the inner factor {k}: $$y\prime={tex(deriv)}.$$ The denominator must be positive, so $|{tex(k*x)}|<1$, giving $-{tex(Q(1,k))}<x<{tex(Q(1,k))}$. The function exists at the endpoints, but its finite derivative does not.','Use a strict inequality for the domain of a finite derivative, rather than the closed domain of the function.',[('derivative',S.diff(f,x),deriv)])
 k=[2,3][v];f=S.atanh(k*x);point=Q(1,2*k)
 fresh(5,3,v,rf'For $y=\tanh^{{-1}}({tex(k*x)})$, obtain its first and second derivatives and evaluate both at $x={tex(point)}$.',[N('first','First derivative at the given x',Q(4*k,3)),N('second','Second derivative at the given x',Q(16*k*k,9))],rf'The first derivative is ${tex(S.diff(f,x))}$. Differentiate its denominator to obtain $y\prime\prime={tex(S.diff(f,x,2))}$. The given point lies strictly inside $|{tex(k*x)}|<1$. Substitution gives ${tex(Q(4*k,3))}$ and ${tex(Q(16*k*k,9))}$.','Retain the squared denominator on the second differentiation and check the point is inside the real domain.',[('first',S.diff(f,x).subs(x,point),Q(4*k,3)),('second',S.diff(f,x,2).subs(x,point),Q(16*k*k,9))])
 # 6. Successive derivatives and factorials.
 a=[2,-2][v];f=S.exp(a*x);pol=1+a*x+Q(a*a,2)*x*x+Q(a**3,6)*x**3
 fresh(6,1,v,rf'Derive the Maclaurin polynomial of $e^{{{tex(a*x)}}}$ through degree three by differentiation. State the third derivative at zero.',[P('polynomial','Cubic Maclaurin polynomial',pol),N('third','Third derivative at zero',a**3)],rf'The successive derivative values at zero are $1,{a},{a*a},{a**3}$. Divide by $0!,1!,2!,3!$ respectively to obtain $$P_3(x)={tex(pol)}.$$ The third derivative value is ${a**3}$; its coefficient is ${tex(Q(a**3,6))}$.','The coefficient of x cubed is not the third derivative itself.',[('polynomial',series(f,3),pol),('third',S.diff(f,x,3).subs(x,0),a**3)])
 a,k=[(2,2),(3,1)][v];f=a*S.cosh(k*x);pol=a+Q(a*k*k,2)*x*x+Q(a*k**4,24)*x**4
 fresh(6,2,v,rf'Find the first three non-zero Maclaurin terms of ${tex(f)}$ by differentiation, and give the fourth derivative at zero.',[P('polynomial','First three non-zero terms',pol),N('fourth','Fourth derivative at zero',a*k**4)],rf'The function is even. Its value, second derivative and fourth derivative at zero are ${a},{a*k*k},{a*k**4}$, while the odd derivative values vanish. Hence $$P_4(x)={tex(pol)}.$$ All three non-zero terms are required.','Continue to the fourth derivative; zero odd values do not count as non-zero terms.',[('polynomial',series(f,4),pol),('fourth',S.diff(f,x,4).subs(x,0),a*k**4)])
 a=[2,-1][v];f=S.log(1+a*x);pol=a*x-Q(a*a,2)*x*x+Q(a**3,3)*x**3
 fresh(6,3,v,rf'Use derivatives at zero to expand $\ln({tex(1+a*x)})$ through degree three. State the third derivative value.',[P('polynomial','Cubic Maclaurin polynomial',pol),N('third','Third derivative at zero',2*a**3)],rf'The first three derivatives at zero are ${a},-{a*a},{2*a**3}$. The value at zero is 0. Insert these into the Maclaurin formula to obtain $$P_3(x)={tex(pol)}.$$ The expansion is used near zero on the real logarithmic branch.','Differentiate the whole inner argument at each step and divide the third derivative by 6.',[('polynomial',series(f,3),pol),('third',S.diff(f,x,3).subs(x,0),2*a**3)])
 # 7. Composite series with explicit degree accounting.
 a,b=[(1,2),(3,1)][v];f=S.exp(a*x)/(1+b*x);pol=1+(a-b)*x+(Q(a*a,2)-a*b+b*b)*x*x+(Q(a**3,6)-Q(a*a*b,2)+a*b*b-b**3)*x**3
 fresh(7,1,v,rf'Using standard expansions, find the cubic Maclaurin polynomial of $\dfrac{{e^{{{tex(a*x)}}}}}{{{tex(1+b*x)}}}$.',[P('polynomial','Cubic Maclaurin polynomial',pol)],rf'Use $e^{{{tex(a*x)}}}=1+{tex(a*x)}+{tex(Q(a*a,2)*x*x)}+{tex(Q(a**3,6)*x**3)}+\cdots$ and the geometric expansion of the reciprocal. Multiply and collect degrees at most three to obtain $$P_3(x)={tex(pol)}.$$ The reciprocal series requires $|{tex(b*x)}|<1$.','The degree-three output includes products of degrees (0,3), (1,2), (2,1) and (3,0).',[('polynomial',series(f,3),pol)])
 a,k=[(1,1),(2,2)][v];f=S.log(S.cosh(k*x))+a*x*x;pol=(a+Q(k*k,2))*x*x-Q(k**4,12)*x**4
 fresh(7,2,v,rf'Obtain the Maclaurin polynomial of $y=\ln(\cosh({tex(k*x)}))+{tex(a*x*x)}$ through degree four, by expanding and integrating its derivative.',[P('polynomial','Quartic Maclaurin polynomial',pol)],rf'The derivative is ${tex(k*S.tanh(k*x)+2*a*x)}$. Use $\tanh u=u-\frac{{u^3}}{{3}}+\cdots$ with the whole argument, then integrate: $$P_4(x)={tex(pol)}.$$ The constant is zero because the original function is zero at x = 0.','Expand the derivative through degree three, then integrate and determine the constant.',[('polynomial',series(f,4),pol),('constant',f.subs(x,0),0)])
 a,b=[(1,2),(2,1)][v];f=S.exp(a*x)*S.sin(b*x);pol=b*x+a*b*x*x+(Q(a*a*b,2)-Q(b**3,6))*x**3+(Q(a**3*b,6)-Q(a*b**3,6))*x**4+(Q(a**4*b,24)-Q(a*a*b**3,12)+Q(b**5,120))*x**5
 fresh(7,3,v,rf'Find the Maclaurin polynomial of $e^{{{tex(a*x)}}}\sin({tex(b*x)})$ through degree five. Show the degree-five contributions separately.',[P('polynomial','Maclaurin polynomial through degree five',pol)],rf'Use the exponential through degree four and sine through degree five. The coefficient of degree five is $\frac{{{a**4*b}}}{{24}}-\frac{{{a*a*b**3}}}{{12}}+\frac{{{b**5}}}{{120}}={tex(S.expand(pol).coeff(x,5))}$. Collecting the lower degrees too gives $$P_5(x)={tex(pol)}.$$','Because sine has zero constant, an exponential term of degree five first contributes at degree six.',[('polynomial',series(f,5),pol)])
 # 8. Successive implicit derivatives; no solution of an ODE is needed.
 a=[3,4][v];f=S.tan(S.sqrt(a)*x)/S.sqrt(a);pol=x+Q(a,3)*x**3+Q(2*a*a,15)*x**5
 fresh(8,1,v,rf'A function satisfies $y\prime=1+{tex(a*y*y)}$ and y(0) = 0. Use successive differentiation to obtain its first three non-zero Maclaurin terms.',[N('third','Third derivative at zero',2*a),N('fifth','Fifth derivative at zero',16*a*a),P('polynomial','First three non-zero terms',pol)],rf'Differentiate the relation: $y\prime\prime={2*a}yy\prime$. Differentiate again to obtain $y\prime\prime\prime={2*a}[(y\prime)^2+yy\prime\prime]$. At zero the values through order three are $0,1,0,{2*a}$. The next relations are $y^{{(4)}}={6*a}y\prime y\prime\prime+{2*a}yy\prime\prime\prime$ and $y^{{(5)}}={6*a}(y\prime\prime)^2+{8*a}y\prime y\prime\prime\prime+{2*a}yy^{{(4)}}$. At zero the fourth derivative vanishes and the fifth is ${16*a*a}$. Divide the third and fifth derivative values by 6 and 120 to obtain $$y={tex(pol)}+\cdots.$$','Differentiate the variable relation first, and evaluate at zero afterwards.',[('relation',S.diff(f,x),1+a*f*f),('third',S.diff(f,x,3).subs(x,0),2*a),('fifth',S.diff(f,x,5).subs(x,0),16*a*a),('polynomial',series(f,5),pol)])
 a,b=[(2,1),(1,3)][v];pol=a*x+b*x*x-a*a*x**3;F=y+x*y*y-a*x-b*x*x;p,q=implicit(F);r=S.diff(q,x)+S.diff(q,y)*p
 fresh(8,2,v,rf'The branch of $y+xy^2={tex(a*x+b*x*x)}$ through the origin is considered. Obtain its Maclaurin polynomial through degree three by implicit differentiation.',[N('first','First derivative at zero',a),N('second','Second derivative at zero',2*b),N('third','Third derivative at zero',-6*a*a),P('polynomial','Cubic Maclaurin polynomial',pol)],rf'The first relation is $(1+2xy)y\prime+y^2={tex(a+2*b*x)}$. A second differentiation gives $(1+2xy)y\prime\prime+4yy\prime+2x(y\prime)^2={2*b}$. At the origin these give $y\prime={a}$ and $y\prime\prime={2*b}$. Differentiating once more and then substituting gives $y\prime\prime\prime=-6(y\prime)^2={-6*a*a}$. Hence $$P_3(x)={tex(pol)}.$$','The coefficient of the cubic is the third derivative divided by 6; the terms containing x disappear only after differentiation.',[('first',p.subs({x:0,y:0}),a),('second',q.subs({x:0,y:0}),2*b),('third',r.subs({x:0,y:0}),-6*a*a),('residual through degree three',series(F.subs(y,pol),3),0)])
 a,b=[(1,2),(2,1)][v];f=(b+Q(1,a*a))*S.exp(a*x)-x/a-Q(1,a*a);pol=b+a*b*x+Q(1+a*a*b,2)*x*x+Q(a+a**3*b,6)*x**3
 fresh(8,3,v,rf'A function satisfies $y\prime=x+{tex(a*y)}$ and y(0) = {b}. Use the relation to obtain the cubic Maclaurin polynomial, without solving the differential equation.',[N('first','First derivative at zero',a*b),N('second','Second derivative at zero',1+a*a*b),N('third','Third derivative at zero',a+a**3*b),P('polynomial','Cubic Maclaurin polynomial',pol)],rf'At zero the first derivative is ${a*b}$. Differentiating the variable relation gives $y\prime\prime=1+{a}y\prime$ and $y\prime\prime\prime={a}y\prime\prime$. Their values at zero are ${1+a*a*b}$ and ${a+a**3*b}$. Thus $$P_3(x)={tex(pol)}.$$ No integration is needed.','Evaluate each newly differentiated relation in turn, rather than differentiating a numerical derivative value.',[('relation',S.diff(f,x),x+a*f),('polynomial',series(f,3),pol)])
 # 9. Mixed linked reasoning; exact implicit coefficients and inverse parameters.
 a,b=[(1,3),(3,1)][v];f=(-a*x+S.sqrt(4+b*4*x+a*a*x*x))/2;pol=1+Q(b-a,2)*x+Q(a*a-b*b,8)*x*x+Q(b**3-a*a*b,16)*x**3
 fresh(9,1,v,rf'The branch of $y^2+{tex(a*x*y)}={tex(1+b*x)}$ with y(0) = 1 is considered. Find its first two derivatives at zero and its cubic Maclaurin polynomial.',[N('first','First derivative at zero',Q(b-a,2)),N('second','Second derivative at zero',Q(a*a-b*b,4)),P('polynomial','Cubic Maclaurin polynomial',pol)],rf'Differentiate to obtain $(2y+{tex(a*x)})y\prime+{tex(a*y)}={b}$. The next relation is $(2y+{tex(a*x)})y\prime\prime+2(y\prime)^2+{2*a}y\prime=0$. Differentiate it to obtain $(2y+{tex(a*x)})y\prime\prime\prime+(6y\prime+{3*a})y\prime\prime=0$. The derivative values at zero are $1,{tex(Q(b-a,2))},{tex(Q(a*a-b*b,4))},{tex(Q(3*(b**3-a*a*b),8))}$. Divide by the corresponding factorials to obtain $$P_3(x)={tex(pol)}.$$ The branch condition selects the positive square root locally.','Use the branch condition before evaluating derivatives, and retain the product-rule terms on the next differentiations.',[('implicit relation',f*f+a*x*f,1+b*x),('first',S.diff(f,x).subs(x,0),Q(b-a,2)),('second',S.diff(f,x,2).subs(x,0),Q(a*a-b*b,4)),('polynomial',series(f,3),pol)])
 c=[2,3][v];f=S.sqrt(1+x*x)+c*S.asinh(x);pol=1+c*x+x*x/2-c*x**3/6
 fresh(9,2,v,rf'A curve has $x=\sinh t$, $y=\cosh t+{tex(c*t)}$. Eliminate t, then obtain its Maclaurin polynomial in x through degree three.',[MC('cartesian','Cartesian expression for y','$'+tex(f)+'$','$'+tex(S.sqrt(1-x*x)+c*S.asinh(x))+'$','$'+tex(S.sqrt(1+x*x)+c*S.acosh(x))+'$'),P('polynomial','Cubic Maclaurin polynomial in x',pol)],rf'Invert $x=\sinh t$ to obtain $t=\sinh^{{-1}}x$. Since cosh(t) is positive, $\cosh t=\sqrt{{1+x^2}}$. Therefore $y={tex(f)}$. Use the binomial and inverse hyperbolic sine expansions to obtain $$P_3(x)={tex(pol)}.$$','The identity determines cosh(t) with the positive square root on the whole real parameter range.',[('parametric elimination',S.simplify(S.sqrt(1+S.sinh(t)**2))-S.cosh(t),0),('polynomial',series(f,3),pol)])
 a,b=[(1,1),(2,1)][v];f=S.exp(a*x)*S.log(1+b*x);co= a*b-Q(b*b,2);pol=b*x+co*x*x+(Q(a*a*b,2)-Q(a*b*b,2)+Q(b**3,3))*x**3
 fresh(9,3,v,rf'Expand $f(x)=e^{{{tex(a*x)}}}\ln({tex(1+b*x)})$ through degree three. Hence find $\displaystyle\lim_{{x\to0}}\frac{{f(x)-{tex(b*x)}}}{{x^2}}$.',[P('polynomial','Cubic Maclaurin polynomial',pol),N('limit','Exact limit',co)],rf'Multiply the exponential and logarithmic expansions, retaining degrees at most three: $$f(x)={tex(pol)}+\cdots.$$ Subtract the linear term and divide by x squared. The constant remaining is the quadratic coefficient ${tex(co)}$, while the higher-degree terms tend to zero. Thus the limit is ${tex(co)}$.','After subtraction and division, identify the surviving constant; a numerical substitution at zero would give an undefined quotient.',[('polynomial',series(f,3),pol),('limit',S.limit((f-b*x)/(x*x),x,0),co)])

IDS=['fp2_differentiation_'+k for k in ['implicit','geometry','parametric','functions','inverse_functions','maclaurin','standard_expansions','implicit_series','mixed']]
KEYS=['implicit','geometry','parametric','functions','inverse_functions','maclaurin','standard_expansions','implicit_series','mixed']
DESCRIPTIONS=[
'Differentiate implicit curves using chain and product rules. Find exact tangent gradients and normals with worked Cambridge 9231 FP2 examples.',
'Find second implicit derivatives, keep product-rule terms and classify stationary points with complete Cambridge 9231 FP2 practice.',
'Find parametric first and second derivatives, stationary coordinates and excluded parameter values for Cambridge 9231 Further Pure Mathematics 2.',
'Derive hyperbolic derivative rules from exponentials and identities. Apply product and chain rules in Cambridge 9231 FP2.',
'Derive inverse trigonometric and hyperbolic derivatives, choose principal branches and state finite-derivative domains for Cambridge 9231 FP2.',
'Build Maclaurin polynomials from derivative values and factorials. Count non-zero terms and make careful estimates in Cambridge 9231 FP2.',
'Use standard Maclaurin expansions: substitute, multiply, divide and integrate to the required degree in Cambridge 9231 FP2.',
'Use successive implicit differentiation to build local Maclaurin expansions, retaining branch conditions and factorials in Cambridge 9231 FP2.',
'Connect implicit, parametric and inverse derivatives with Maclaurin series in linked Cambridge 9231 FP2 questions, with complete worked solutions.']
assert all(len(d)<=160 for d in DESCRIPTIONS)
HEADINGS=[
('Which quantities depend on x?','Have I differentiated every variable factor?'),
('Which first-derivative relation should I keep?','Should I simplify generally or evaluate at a point?'),
('Why must I divide by the component derivative twice?','Which parameter values are actually allowed?'),
('How do the exponential definitions give the rules?','Can an identity simplify the next derivative?'),
('Which inverse branch fixes the square-root sign?','Where is the derivative finite and real?'),
('How does a polynomial match derivatives at zero?','How many non-zero terms are needed?'),
('Which standard expansion is most useful here?','Have I kept enough terms after each operation?'),
('Can a differential relation simplify repeated differentiation?','Have I differentiated before substituting zero?'),
('Which derivative or series method fits each part?','Can I link results and justify every restriction?')]
STOP_HINTS=[
r'Inside the cosine, both x and y depend on x: the inner derivative is $1+y\prime$.',
r'The derivative of $yy\prime$ is $(y\prime)^2+yy\prime\prime$.',
r'A stationary parameter is valid only after checking $x_t\ne0$; if both component derivatives vanish, investigate the curve.',
'Differentiate the two exponential terms in the definition of cosh, including the inner minus sign.',
'Reverse the inverse relation and use the principal range before choosing a square-root sign.',
'For sine the first three non-zero degrees are 1, 3 and 5, whereas degree three contains only two non-zero terms.',
'Degrees add in a product. The cubic exponential term times the linear sine term first has degree four.',
'A value at one point cannot replace a variable relation before differentiation.',
'Arccosine has a non-zero constant term at zero; count it before choosing the required degree.']
TERMS=[
[('Implicit relation','An equation linking x and y without isolating a single global function.'),('Local branch','A part of the curve that can be described as y depending on x near a point.'),('Chain factor',r'The factor $y\prime$ introduced when a function of y is differentiated with respect to x.'),('Tangent','A line with the local gradient through the stated point.'),('Normal','A line perpendicular to the tangent at that point.')],
[('Second derivative',r'$y\prime\prime=\frac{\mathrm d}{\mathrm dx}(y\prime)$.'),('Derivative relation','An equation retained after the first differentiation, useful for the next step.'),('Stationary point',r'A differentiable point where $y\prime=0$.'),('Concavity','The direction in which the tangent gradient changes.'),('Inconclusive test','When the second derivative is zero, another argument is needed for classification.')],
[('Parameter','An independent value t specifying both coordinates of a moving point.'),('Component derivative',r'$x_t$ or $y_t$, the rate of change of one coordinate with respect to t.'),('Cartesian coordinates','The x and y values of the point, rather than its parameter.'),('Vertical tangent','A vertical tangent direction, needing separate treatment if the component x derivative vanishes.'),('Permitted interval','The parameter values included in the stated curve.')],
[('Hyperbolic derivative','A derivative obtained from exponential definitions and hyperbolic identities.'),('Reciprocal function',r'For example $\operatorname{sech}x=\frac1{\cosh x}$.'),('Inner derivative','The chain multiplier from the complete argument of a function.'),('Sign argument','A proof using the signs of factors on the whole domain.'),('Global minimum','A value no other point of the stated domain goes below.')],
[('Inverse function','A function reversing a one-to-one relation on its selected branch.'),('Principal branch','The conventional restricted range that makes an inverse single-valued.'),('Finite derivative','A real derivative that does not become infinite at a boundary.'),('Logarithmic form','An alternative exact formula for an inverse hyperbolic function.'),('Domain restriction','A condition required by the original function or its derivative.')],
[('Maclaurin polynomial','A finite polynomial matching the required derivatives at zero.'),('Derivative value','A derivative evaluated at zero before division by its factorial.'),('Coefficient',r'The multiplier of a power; at degree r it is $\frac{f^{(r)}(0)}{r!}$.'),('Non-zero term','A term whose coefficient is not zero, including the constant if applicable.'),('Local estimate','An approximate function value obtained from a polynomial near zero.')],
[('Standard expansion','An established series used as a starting point for algebraic manipulation.'),('Truncation','Keeping only powers up to the requested degree.'),('Composite argument','The whole expression substituted for the variable in a known expansion.'),('Coefficient comparison','Matching equal powers after multiplying an unknown polynomial by a known one.'),('Validity interval','The range for the full series, distinct from the accuracy of a short approximation.')],
[('Successive differentiation','Differentiating a variable relation repeatedly before evaluating at zero.'),('Initial branch','The local function specified by its given value at zero.'),('Differential relation','An equation linking a function and one or more of its derivatives.'),('Derivative order',r'The index in $y^{(r)}$, distinct from the power $y^r$.'),('Missing degree','A power with zero coefficient; it does not count as a non-zero term.')],
[('Show that','Establish a supplied statement with a complete argument.'),('Hence','Use an earlier result in the next part.'),('Exact value','A result retained as an exact expression rather than a rounded decimal.'),('Linked parts','Parts whose methods and results contribute to later reasoning.'),('Verification','Checking the original relation, branch and requested degree as well as the final value.')]]
METHODS=[
'Differentiate the whole relation, treating y as a function of x. Collect the derivative terms, check the divisor, then evaluate or write the required tangent and normal.',
'Keep the first differentiated relation. Differentiate every factor again, then either eliminate the first derivative or substitute the point and its known slope. Establish stationarity before classifying.',
'Find both component derivatives. Divide to find the slope; differentiate it with respect to t and divide by the component x derivative again. Check domains and convert stationary parameters to coordinates.',
'Derive the basic hyperbolic rules from exponentials and identities. Apply every product and chain factor. Simplify identities before another differentiation or a sign argument.',
'Reverse the inverse relation. Differentiate implicitly, choose the square-root sign from the principal branch and include the inner derivative. State where the derivative is real and finite.',
'List derivative values at zero. Divide each by its order factorial, retain the requested degree or number of non-zero terms, then use approximate equality for estimates.',
'Choose a suitable standard expansion. Substitute the whole argument, count output degrees, compare coefficients when dividing and determine any integration constant from the original function.',
'Find the stated branch at zero. Differentiate the variable relation before substituting, record each new derivative value and divide by factorials. Continue past zero coefficients if more non-zero terms are needed.',
'Read every demand and restriction. Select implicit, parametric, inverse or series methods, connect earlier parts, keep exact working and verify both the original branch and the requested degree.']
REVISION=[
 r'''## Differentiate a relation
For a local branch, treat y as a function of x.
$$\frac{\mathrm d}{\mathrm dx}y^m=my^{m-1}y\prime,\qquad (xy)\prime=y+xy\prime.$$
Collect the first-derivative terms before dividing. Check the original point and every non-zero divisor.
**Example.** For $x^2+xy+2y^2=11$ at (1,2), $4+9y\prime=0$, so the tangent gradient is $-\frac49$. The normal gradient is $\frac94$.
**Check.** Derive both line equations through the point.''',
 r'''## Differentiate again before substituting
For $F(x,y)=0$, keep the first derivative equation. Every product containing y and its derivative must be differentiated fully.
$$\frac{\mathrm d}{\mathrm dx}(yy\prime)=(y\prime)^2+yy\prime\prime.$$
**Example.** For $x^2+2xy+3y^2=2$ at (-1,1), $x+y+(x+3y)y\prime=0$ gives $y\prime=0$. Differentiate the whole relation: $1+2y\prime+3(y\prime)^2+(x+3y)y\prime\prime=0$. At the point $y\prime\prime=-\frac12<0$, so this is a local maximum.
**Check.** A second-derivative sign classifies a stationary point only after its first derivative has been shown to be zero.''',
 r'''## Convert the derivative variable twice
$$y\prime=\frac{y_t}{x_t},\qquad y\prime\prime=\frac{\frac{\mathrm d}{\mathrm dt}(y\prime)}{x_t},\qquad x_t\ne0.$$
**Example.** For $x=\sin t$, $y=\cos3t$, with $-\frac\pi2<t<\frac\pi2$, $y\prime=-\frac{3\sin3t}{\cos t}$. The stationary parameters are $0,\pm\frac\pi3$. The second derivative is negative at zero and positive at the other two: (0,1) is a maximum and $(\pm\frac{\sqrt3}{2},-1)$ are minima.
**Check.** A stationary parameter must give a valid slope. Substitute it into both component equations to obtain Cartesian coordinates. Investigate zero component derivatives separately.''',
 r'''## Derive, simplify, apply the chain rule
$$ (\sinh x)\prime=\cosh x,\quad (\cosh x)\prime=\sinh x,\quad (\tanh x)\prime=\operatorname{sech}^2x.$$
$$ (\operatorname{sech}x)\prime=-\operatorname{sech}x\tanh x,\quad (\coth x)\prime=-\operatorname{cosech}^2x.$$
**Example.** For $y=\ln(\cosh3x)$, $y\prime=3\tanh3x$ and $y\prime\prime=9\operatorname{sech}^2(3x)>0$. Its only stationary point is the minimum (0,0).
**Check.** Prove the derivative of cosech from its reciprocal definition; retain all chain factors.''',
 r'''## An inverse needs its principal branch
Reverse the relation, differentiate and select a sign from the principal range.
$$ (\sin^{-1}x)\prime=\frac1{\sqrt{1-x^2}},\qquad (\cos^{-1}x)\prime=-\frac1{\sqrt{1-x^2}}.$$
$$ (\sinh^{-1}x)\prime=\frac1{\sqrt{1+x^2}},\qquad (\tanh^{-1}x)\prime=\frac1{1-x^2}.$$
**Example.** For $y=\cosh^{-1}x$ on $x>1$, $\sinh y\,y\prime=1$ and $\sinh y=\sqrt{x^2-1}>0$.
**Check.** Include the inner chain factor and distinguish a function's closed domain from its finite-derivative interval.''',
 r'''## Values, factorials and non-zero terms
$$f(x)=f(0)+xf\prime(0)+\frac{x^2}{2!}f\prime\prime(0)+\frac{x^3}{3!}f\prime\prime\prime(0)+\cdots.$$
**Example.** For $f=\cosh2x$, the values through derivative order four are $1,0,4,0,16$. The first three non-zero terms are $1+2x^2+\frac23x^4+\cdots$, matching the fourth-degree curve shown below.
An even function has only even powers; an odd function has only odd powers.
**Check.** Three non-zero terms may require degree five or higher. Use approximate equality when evaluating a finite polynomial.''',
 r'''## Count degrees after every operation
Substitute the whole argument into a known expansion. In a product, add degrees; in a quotient, multiply an unknown polynomial back by the denominator.
**Example.** Comparing coefficients in $\tanh x\cosh x=\sinh x$ gives
$$\tanh x=x-\frac{x^3}{3}+\frac{2x^5}{15}+\cdots.$$
Integrating this and using the value at zero gives
$$\ln(\cosh x)=\frac{x^2}{2}-\frac{x^4}{12}+\frac{x^6}{45}+\cdots.$$
**Check.** Keep enough terms before a later differentiation lowers their degrees.''',
 r'''## Keep the variable relation alive
For $y=\tan x$, use
$$y\prime=1+y^2,\qquad y\prime\prime=2yy\prime.$$
Differentiate before substituting y(0) = 0. The derivative values through order five are $0,1,0,2,0,16$.
$$y=x+\frac{x^3}{3}+\frac{2x^5}{15}+\cdots.$$
**Check.** Choose the branch using its initial value, continue past zero coefficients, and distinguish derivative order from a power.''',
 r'''## Read, select, link and verify
**Implicit:** retain the first relation for another differentiation.
**Parametric:** divide by the component x derivative on each conversion.
**Inverse:** use the principal branch for signs and domains.
**Series:** follow the specified method and required degree.
**Example.** On $x^2+2xy+4y^2=12$, the point P(-2,2) has $y\prime=0$. A second differentiation gives $y\prime\prime=-\frac16<0$ there, so P is a maximum. Its tangent is horizontal and its normal is $x=-2$.
**Check.** A checked final value supports your working; it does not replace a proof, sketch or restriction.''']
FIGURES=['implicit_tangent','implicit_stationary','param_trig','log_cosh','inverse_hyp','mac_cosh','mac_logcosh','mac_tan','mixed_implicit']
for i,stem in enumerate(FIGURES):REVISION[i]+='\n\n'+next('![Revision graph]('+r['source']+')'for r in MANIFEST['illustrations']if Path(r['source']).stem==stem)
PARSED[-1]['main']+='\n\n### Chapter formula reference\n\n'+text.split('## Revision Sheet',1)[1].split('## Teacher solutions',1)[0]
bridge=text.split('### Before you begin',1)[1].split('### Scope and how to study',1)[0].strip()
PARSED[0]['main']='### Before you begin\n\n'+bridge+'\n\n'+PARSED[0]['main']
CONFIG=dict(preservePreamble=True,name='differentiation',edition='v1',prefix='fp2-differentiation-v1',code='DIFF-V2',title='Differentiation',courseKey='maths4u-9231-fp2',source=SOURCE,base=BASE,parsed=PARSED,cells=CELLS,stops=STOPS,variants=VARIANTS,checks=CHECKS,hints=STOP_HINTS,hint=hint,images=IMAGES,workedParser=worked_review,ids=IDS,keys=KEYS,descriptions=DESCRIPTIONS,headings=HEADINGS,terms=TERMS,revision=REVISION,revisionChecks=['Write the complete method, include all restrictions, and compare your working with the full lesson solution.']*9,mistakes=[[STOP_HINTS[i],'Apply each chain or product rule before substituting a point.','A checked final result does not establish a complete proof or sketch.']for i in range(9)],prerequisites=[bridge]+['Use the preceding derivative methods and 9709 P3 algebra. Preserved mixed examination tasks may combine this lesson with later methods from the chapter.']*8,methods=METHODS)

CONFIG['prerequisites'][-1]+=' The authored differential-equation problems Q2, Q13, Q26, Q34, Q39, Q44 and Q62 need later FP2 linear differential-equation methods. Q60, Q65 and Q77 need integration and, where supplied, the arc-length formula. Attempt those after learning the stated methods.'

# Keep the source formula tables readable on narrow screens without drawing formula images.
def compact(value):
 if isinstance(value,list):return[compact(v)for v in value if not(isinstance(v,dict)and v.get('kind')=='text'and v.get('title')=='Stop and Think'and not v.get('html','').strip())]
 if isinstance(value,dict):return{k:compact(v)for k,v in value.items()}
 if not isinstance(value,str):return value
 def table(m):
  heads=re.findall(r'<th\b[^>]*>(.*?)</th>',m[1],re.S)
  if len(heads)!=3:return m[0]
  rows=[]
  for row in re.findall(r'<tr>(.*?)</tr>',m[2],re.S):
   cells=re.findall(r'<td>(.*?)</td>',row,re.S);assert len(cells)==3
   rows.append('<tr><td>'+cells[0]+'</td><td>'+cells[1]+'<p><small>'+heads[2]+': '+cells[2]+'</small></p></td></tr>')
  return '<table><thead><tr><th scope="col">'+heads[0]+'</th><th scope="col">'+heads[1]+'</th></tr></thead><tbody>'+''.join(rows)+'</tbody></table>'
 return re.sub(r'<table>(<thead>.*?</thead>)(<tbody>.*?</tbody>)</table>',table,value,flags=re.S)

if __name__=='__main__':
 assert(len(PARSED),len(CELLS),len(VARIANTS),len(STOPS))==(9,76,54,9)
 from verify_fp2_differentiation_owner import verify_source
 source_report=verify_source(S,verify,implicit,param,series,x,y,t)
 report=build(CONFIG);report.update(independentFreshChecks=FRESH_LEDGER,sourceErrata=[],diagrams=MANIFEST['illustrations'],**source_report)
 study=json.loads((OUT/'differentiation-study-v1.json').read_text(encoding='utf8'));writejson('differentiation-study-v1.json',compact(study))
 writejson('differentiation-learning-v1-verification.json',report)
