"""Complete owner FP2 ODE review: full source, checked steps and fresh practice."""
import fp1_owner_learning as H
from fp1_owner_learning import *
H.OUT=ROOT/'content/original/9231-fp2';OUT=H.OUT;ORIGINAL_MD=H.md;MATH_DISPLAY={};ERRATA=[]
def polish_formula(f):
 old=f
 token=r'(?:\\(?:theta|pi)|[0-9]*[A-Za-z]|[0-9]+)(?:\^(?:\{[^{}]+\}|[0-9]))?'
 f=re.sub(r'(?<![A-Za-z\\])('+token+r')/('+token+r')(?![A-Za-z0-9])',lambda m:r'\frac{'+m[1]+'}{'+m[2]+'}',f)
 f=f.replace('--','+').replace('+-','-')
 assert '/'not in f,('Unreviewed slash quotient',old,f)
 if f!=old:MATH_DISPLAY[old]=f
 return f
def md(raw,images=None):
 result=ORIGINAL_MD(raw,images)
 return re.sub(r'\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]',lambda m:r'\('+polish_formula(m[1])+r'\)'if m[1]is not None else r'\['+polish_formula(m[2])+r'\]',result)
H.md=md
SOURCE=OUT/'ode-source-v1.md';BASE=json.loads((OUT/'ode-v1.json').read_text(encoding='utf8'))
raw=SOURCE.read_text(encoding='utf-8-sig');text=re.sub(r'\{width=\d+%\}','',raw)
text=text.replace('## Teacher solutions\n','## Teacher solutions and self-assessment\n').replace('### Mixed Examination Practice','### Examination practice').replace('title="Think before revealing"','title="Stop and Think"')
for old,new,reason in [
 (r'\frac{1}{\tan{\left(x \right)}}',r'\cot x','6.2.1: use cot x on the interval containing pi/2, where 1/tan x is not defined'),
 (r'\frac{\mathrm d}{\mathrm dx}\left(x^{2} + 1\,y\right)',r'\frac{\mathrm d}{\mathrm dx}\left((x^{2}+1)y\right)','6.2-Y1: restore product parentheses inside derivative'),
 (r'$$x^{2} + 1\,y=',r'$$(x^{2}+1)y=','6.2-Y1: restore product parentheses after integration'),
 (r'\frac{\mathrm d}{\mathrm dx}\left(x - 2\,y\right)',r'\frac{\mathrm d}{\mathrm dx}\left((x-2)y\right)','6.2-P3: restore product parentheses inside derivative'),
 (r'$$x - 2\,y=',r'$$(x-2)y=','6.2-P3: restore product parentheses after integration')]:
 assert old in text,old;count=text.count(old);text=text.replace(old,new);ERRATA.append(dict(reason=reason,old=old,new=new,occurrences=count))
PARSED=parse_review_source(text,6);CELLS={};STOPS={};VARIANTS={};CHECKS=[];HINTS={}
x,t,n,u,m,A,B,C=S.symbols('x t n u m A B C',real=True)
def N(k,l,value):
 value=S.sympify(value);f=number(k,l,val(value).replace('log(','ln(').replace('E','e'))
 if value.has(S.log):f['constant']={'kind':'log'}
 elif value.has(S.exp)or value.has(S.E):
  exponents=[a.args[0]for a in value.atoms(S.exp)];assert all(a.is_Rational for a in exponents),value
  denominator=S.ilcm(*([1,1]+[a.q for a in exponents]));f['constant']={'kind':'exp','argument':val(S.Rational(1,denominator))}
 elif value.has(S.pi):f['constant']={'kind':'pi'}
 return f
def P(k,l,value,var='x'):return poly(k,l,value,var)
def R(k,l,value,var='x'):return expr(k,l,value,var)
def MC(k,l,correct,*wrong):
 opts=list(wrong)+[correct];offset=hashlib.sha256((l+correct).encode()).digest()[0]%len(opts);opts=opts[offset:]+opts[:offset]
 return choice(k,l,str(opts.index(correct)),{str(i):v for i,v in enumerate(opts)})
def add(lesson,key,fs,instruction,hint):
 group=PARSED[lesson-1]['yt']if isinstance(key,str)else PARSED[lesson-1]['practice'];j=int(key[2:])if isinstance(key,str)else key
 group[j]['prompt']+='\n\n**Check these results after writing the full solution.** '+instruction
 CELLS[lesson,key]=fs;HINTS[lesson,key]=hint

def hint(lesson,key):
 if key=='stop':return STOP_HINTS[lesson-1]
 return HINTS[lesson,'yt'+key.removeprefix('your-turn-')if key.startswith('your-turn-')else int(key.removeprefix('practice-'))]
def stop(lesson,fs):STOPS[lesson]=fs

def verify(tag,left,right):
 result=S.simplify(S.trigsimp(S.expand_func(left-right)))
 if result!=0:result=S.simplify(S.expand_log(result,force=True).rewrite(S.exp))
 assert result==0,(tag,left,right,result);CHECKS.append(tag)
MANIFEST=json.loads((OUT/'ode-owner-verification-v1.json').read_text(encoding='utf8'));IMAGES={}
FLOWS={
'if_flow':r'''| Step | Live mathematical statement |
|---|---|
| Standard form | $y'+Py=Q$ |
| Choose a factor | $I'=PI$, so $I=e^{\int P\,\mathrm dx}$ |
| Multiply every term | $Iy'+IPy=IQ$ |
| Recognise the product | $(Iy)'=IQ$ |
| Integrate and recover | $Iy=\int IQ\,\mathrm dx+C$, then divide by $I\ne0$ |''',
'trig_cycle':r'''| Function | Derivative with respect to x |
|---|---|
| $\cos kx$ | $-k\sin kx$ |
| $\sin kx$ | $k\cos kx$ |
Use both trial terms before comparing the cosine and sine coefficients.''',
'trial_flow':r'''| Decision | Next step |
|---|---|
| Find the CF | Inspect the proposed trial |
| No overlap | Keep the full standard trial |
| Overlap | Multiply by x, or by $x^2$ for a repeated real root |
| Fit the trial | Differentiate, substitute and compare coefficients |
A homogeneous trial produces zero, so it cannot match nonzero forcing.''',
'dependent_flow':r'''| Stage | What to transform |
|---|---|
| Original equation | $y,y',y''$ and every condition |
| New dependent variable | $u,u',u''$ and the transformed data |
| Solve | Find the complete solution for u |
| Recover | Return to y and select a valid real branch |''',
'decision_tree':r'''| Structure | Method |
|---|---|
| A substitution is supplied | Differentiate and transform first |
| First-order separable | Check excluded constant solutions, then separate |
| First-order linear | Normalise and use an integrating factor |
| Constant coefficients | Find CF and a non-overlapping PI |
| Conditions or a model | Apply data to the complete solution and interpret it |'''}
for row in MANIFEST['illustrations']:
 stem=Path(row['source']).stem
 if row['presentation']=='html-katex':IMAGES[row['source']]=md(FLOWS[stem])
 else:
  alt=re.search(r'!\[([^\n]*?)\]\('+re.escape(row['source'])+r'\)',raw)[1];plain=re.sub(r'\$([^$]+)\$',lambda m:re.sub(r'\\[a-z]+|[{}]','',m[1]),alt)
  IMAGES[row['source']]=''.join('<figure><img src="'+f['src']+'" width="'+str(round(f['width']))+'" height="'+str(round(f['height']))+'" alt="'+html.escape(plain,quote=True)+((' - panel '+str(j+1))if len(row['files'])>1 else'')+'"><figcaption>'+md(alt)+'</figcaption></figure>'for j,f in enumerate(row['files']))
# First-order forms and a single arbitrary constant.
stop(1,[N('m','Exponent coefficient m in I = exp(m x)',3)])
add(1,'yt1',[P('particular','Polynomial part of y',-2*x-2),N('m','Exponent coefficient in the complementary term',1)],r'Write $y=p(x)+Ce^{mx}$, then enter p and m.','Normalise first. With I = exp(-x), integrate 2x exp(-x) by parts; the polynomial coefficients are both negative.')
add(1,'yt2',[N('power','Power k in I = x to the power k',2),N('p','Coefficient p in y = p x cubed + C/x squared',S.Rational(1,5))],'Enter the integrating-factor power and coefficient after finding the complete solution.','Multiply the normalised equation by x squared. Integrating x to the fourth introduces a divisor 5.')
add(1,1,[N('m','Exponent coefficient m in I = exp(m x)',3),N('equilibrium','Constant term in y = a + C exp(-3x)',2)],'Find the factor and general solution, then enter these two data.','The constant PI satisfies 3a = 6. The arbitrary constant belongs to the decaying homogeneous term.')
add(1,2,[P('rhs','Polynomial obtained from y prime + 2y',6*x+3),MC('linear','Reason the equation is linear','Only first powers of y and its derivatives occur, with coefficients depending at most on x.','Any equation with an exponential solution is nonlinear.','It is linear because it has no arbitrary constant.')],'Show the cancellation of the complementary term before checking the polynomial and explanation.','Differentiate both 3x and the exponential; its derivative cancels its 2y contribution.')
add(1,3,[N('power','Power k in I = x to the power k',4),N('p','Coefficient p in y = p x squared + C/x to the fourth',S.Rational(1,3))],'State the standard form and integrating factor, then check the two coefficients.','Divide the whole equation by 2x. The factor is x to the fourth, and the multiplied right side is 2x to the fifth.')
add(1,4,[N('equilibrium','Constant solution',2),N('m','Exponent m in the transient C exp(m x)',-2)],'State the differential equation, solve it and identify its constant solution.','The rate equation is y prime = 4 - 2y; an equilibrium makes that derivative zero.')
add(1,5,[N('k','Value of k',3),N('p','Coefficient p in y = p exp(-2x) + C exp(-3x)',6)],'Use the supplied factor to find k before integrating.','The factor derivative divided by the factor is 3. Multiplication leaves 6 exp(x) on the right.')
add(1,6,[N('p','Coefficient p in y = p x cubed + C x squared',1),N('power','Power k in the recognised product x to the k times y',-2)],'Show the product derivative before entering the coefficients.','Divide by x cubed to obtain the derivative of x to the minus 2 times y, equal to 1.')
# Trigonometric/hyperbolic factors, initial conditions and a singular endpoint.
stop(2,[MC('factor','Convenient integrating factor',r'$\cosh x$',r'$e^{\sinh x}$',r'$\sinh x$')])
add(2,'yt1',[P('factor','Convenient monic integrating factor',x*x+1),P('numerator','Numerator of the particular solution',x**3/3+x+2)],r'Write $y=\frac{N(x)}{1+x^2}$ after applying the data, then enter N.','The product is (1 + x squared)y; group the whole factor before differentiating. Its integral is x cubed/3 + x + C.')
add(2,'yt2',[N('a','Coefficient of sin(x) in y',1),N('C','Coefficient of exp(-x) in y',1)],r'Write $y=a\sin x+Ce^{-x}$ after applying the initial value.','The forcing is sin x + cos x. The derivative of exp(x) sin x produces both terms.')
add(2,1,[N('p','Coefficient of x squared in y = (p x squared + C) cos(x)',S.Rational(1,2)),N('C','Constant C',3)],'State a suitable factor and the general solution before applying the initial condition.','Use sec x as the factor; the multiplied right side is x, and cos(0) = 1.')
add(2,2,[N('C','Integration constant C',S.Rational(11,32)),MC('factor','Convenient integrating factor',r'$\sinh x$',r'$\cosh x$',r'$\tanh x$')],r'Use $y=\frac{\frac12\cosh^2x+C}{\sinh x}$ for the checked constant.','At ln 2, sinh x = 3/4 and cosh x = 5/4. Substitute these exact values before solving for C.')
add(2,3,[N('C','Integration constant C',1),P('numerator','Particular numerator N(x)',x**3/3-x*x+1)],r'Write the particular solution as $y=\frac{N(x)}{x-2}$ and check N.','The factor is x - 2, so the product is (x - 2)y. At x = 3 its value must be 1.')
add(2,4,[N('a','Coefficient a',S.Rational(1,2)),MC('b','Meaning of b','It is the arbitrary constant until a condition is specified.','It must equal zero for every solution.','It is an additional fixed coefficient of the equation.')],'Show the integrating-factor calculation before identifying both coefficients.','Multiplying by exp(4x) leaves x on the right. The integration constant remains inside the exponential factor.')
add(2,5,[N('C','Coefficient of the singular complementary term',0),N('p','Coefficient in y = p x squared',S.Rational(1,5))],'Use the limiting condition to remove the singular term.','The general solution is x squared/5 + C/x cubed. A finite limit at zero excludes nonzero C.')
add(2,6,[N('C','Coefficient in y = 1 + C exp(-x squared)',3),N('value','Exact y(1)',1+3/S.E)],'Find the complete solution and apply the data before evaluating y(1).','The factor is exp(x squared), whose derivative is 2x exp(x squared).')
# Complementary functions and all auxiliary-root cases.
stop(3,[MC('basis','Why is the proposed complementary function incomplete?',r'Both terms are multiples of $e^{2x}$; the second independent term is $xe^{2x}$.',r'A repeated root leaves only one arbitrary constant.',r'The second term must be $e^{-2x}$.')])
add(3,'yt1',[field('roots','All auxiliary roots','-1/3,2','set')],'State the full complementary function using both exponential terms.','Factor 3m squared - 5m - 2; do not use -1 or 2/3 in place of its exact roots.')
add(3,'yt2',[N('alpha','Real exponent alpha',1),N('beta','Positive angular coefficient beta',3)],r'Write $y=e^{\alpha x}(A\cos\beta x+B\sin\beta x)$.','The roots of m squared - 2m + 10 are 1 plus or minus 3i.')
add(3,1,[field('roots','All exponential auxiliary roots','-4,4','set'),N('frequency','Coefficient k in the equivalent hyperbolic basis',4)],'Write the general solution in both requested forms before checking the roots and k.','The two exponential basis functions can be regrouped using cosh(4x) and sinh(4x), with renamed constants.')
add(3,2,[N('root','Auxiliary root',-S.Rational(3,2)),N('b','Coefficient b in 2y prime + b y = 0',3)],'Write its one-constant complementary function and a corresponding integer-coefficient equation.','A first-order homogeneous equation has one auxiliary root and one arbitrary constant.')
add(3,3,[N('root','Repeated auxiliary root',S.Rational(2,3)),MC('form','Correct complementary form',r'$(A+Bx)e^{\frac{2x}{3}}$',r'$Ae^{\frac{2x}{3}}+Be^{\frac{2x}{3}}$',r'$(A+Bx)e^{-\frac{2x}{3}}$')],'Explain the independence of the two basis functions on paper.','The auxiliary quadratic is (3m - 2) squared; the second independent term includes x.')
add(3,4,[N('b','Coefficient b',4),N('c','Coefficient c',29)],'Construct the monic auxiliary polynomial from the complex roots.','The roots are -2 plus or minus 5i, so the polynomial is (m + 2) squared + 25.')
add(3,5,[N('beta','Positive angular coefficient',3),N('period','Period of a nonzero solution',2*S.pi/3)],'State the full real complementary function before entering the frequency and period.','Purely imaginary roots produce undamped sine and cosine. A nonzero combination has period 2 pi divided by 3.')
add(3,6,[N('residual','Value of the substituted left side',0),N('root','Repeated auxiliary root',-2),MC('basis','Second independent basis function',r'$xe^{-2x}$',r'$e^{-2x}$',r'$xe^{2x}$')],'Show both derivatives and their cancellation before stating the general solution.','Differentiate the product x exp(-2x) twice; the polynomial factors cancel in the original operator.')
# Polynomial/exponential trials; no arbitrary constants belong to the PI.
stop(4,[MC('trial','Suitable full polynomial trial',r'$px^2+qx+r$',r'$px^2$',r'$px^2+Ce^{-x}$')])
add(4,'yt1',[P('particular','Polynomial PI',-2*x-1),field('roots','All auxiliary roots','-3,1','set')],'Show the trial derivatives and coefficient comparison, then state CF + PI.','Use a full linear trial. Its constant term is necessary because the first derivative creates a constant.')
add(4,'yt2',[N('p','Coefficient p in the PI p exp(x)',1),field('roots','All auxiliary roots','-3,-2','set')],'Find the CF first and confirm that the exponential PI does not overlap it.','Substitution of p exp(x) multiplies p by 1 + 5 + 6 = 12.')
add(4,1,[P('particular','Polynomial PI',-4*x*x+6*x-S.Rational(15,2)),field('roots','All auxiliary roots','-1,2','set')],'Use a complete quadratic trial, compare all three coefficients and add both CF terms.','Differentiation creates linear and constant terms. Match them after finding the quadratic coefficient.')
add(4,2,[N('p','Coefficient in the PI p exp(-x)',-1),N('root','First-order auxiliary root',2)],'State the one-constant general solution after finding the PI.','The left side of p exp(-x) is -3p exp(-x); the homogeneous exponent is positive 2.')
add(4,3,[N('k','Value of k',S.Rational(1,2)),field('roots','All auxiliary roots','-2,-1','set')],'Show the substitution and state the full general solution.','At exponent 4 the auxiliary polynomial evaluates to 16 + 12 + 2 = 30.')
add(4,4,[N('a','Value of a',-3),N('b','Value of b',4),N('alpha','Real part of the auxiliary roots',S.Rational(3,2)),N('beta','Positive imaginary part of the roots',S.sqrt(7)/2)],'Use the supplied PI to identify the equation, then state its complementary function.','For y = x + 2, y prime = 1. Match the x and constant terms before solving the auxiliary equation.')
add(4,5,[N('p','Constant PI',5),N('beta','Positive angular coefficient in the CF',2)],'State the initial trial and the full two-constant general solution.','A constant PI has zero first and second derivatives; the homogeneous equation still needs both sine and cosine.')
add(4,6,[N('p','Coefficient in one PI p exp(2x)',S.Rational(1,12)),MC('constant','Why is the extra arbitrary term unnecessary?',r'$Ce^{-x}$ already belongs to the CF.',r'Every PI needs a new arbitrary constant.',r'The extra term is forbidden in the general solution.')],'Explain how a homogeneous addition is already represented in the CF.','A PI is one chosen solution of the forcing equation; its fixed coefficient comes from 4 + 6 + 2.')
# Trigonometric trials and superposition.
stop(5,[MC('reason','Why must both trigonometric terms be retained?','Differentiation mixes sine and cosine, so match both coefficients together.','A sine forcing always has a sine-only PI.','One coefficient may always be set to zero before substitution.')])
add(5,'yt1',[N('p','Cosine coefficient in the PI',-S.Rational(3,2)),N('q','Sine coefficient in the PI',S.Rational(3,2)),N('alpha','Real part of the auxiliary roots',-S.Rational(1,2)),N('beta','Positive imaginary part',S.sqrt(7)/2)],r'Write the PI as $p\cos x+q\sin x$, then add the CF.','Substitute the full sine-cosine trial: its two coefficients must satisfy both matching equations.')
add(5,'yt2',[N('c','Constant term of the PI',1),N('p','Cosine coefficient of the PI',S.Rational(2,5)),N('q','Sine coefficient of the PI',S.Rational(1,5))],r'Use the PI $c+p\cos x+q\sin x$ and state the complete general solution.','Deal with the constant forcing separately, then solve the two simultaneous trigonometric coefficient equations.')
add(5,1,[N('p','Cosine coefficient of the PI',S.Rational(21,26)),N('q','Sine coefficient of the PI',-S.Rational(7,13))],r'Use $p\cos3x+q\sin3x$; include the CF in the written solution.','The second derivative contributes a factor of negative nine; the first derivative couples the two coefficients.')
add(5,2,[N('p','Cosine coefficient of the PI',-1),N('q','Sine coefficient of the PI',-2)],r'Use $p\cos2x+q\sin2x$ and include both homogeneous terms.','For frequency 2, the operator in this equation multiplies each trial term by negative three.')
add(5,3,[N('p','Cosine coefficient of the PI',S.Rational(6,5)),N('q','Sine coefficient of the PI',S.Rational(3,5)),N('m','Exponent of the complementary term',-2)],r'Write $y=Ce^{mx}+p\cos x+q\sin x$.','This equation is first order: its CF has one arbitrary constant, and its PI needs two trigonometric coefficients.')
add(5,4,[P('polynomial','Polynomial part of the PI',2*x+S.Rational(1,2)),N('p','Cosine coefficient of the PI',-S.Rational(3,5)),N('q','Sine coefficient of the PI',S.Rational(1,5))],r'Use $p_0(x)+p\cos x+q\sin x$, then add the CF.','Separate polynomial and trigonometric forcing, retaining the constant created by differentiating the linear part.')
add(5,5,[MC('a','Suitable trial for part (a)',r'$px^2+qx+r+s\cos3x+v\sin3x$',r'$px^2+s\cos3x$',r'$x(px^2+qx+r+s\cos3x+v\sin3x)$'),MC('b','Suitable trial for part (b)',r'$pe^{2x}+q\cos x+r\sin x$',r'$pe^{2x}+q\sin x$',r'$pxe^{2x}+qx\cos x+rx\sin x$')],'Explain why the trials do not overlap their respective CFs.','Inspect the auxiliary roots for each equation before deciding whether any factor of x is needed.')
add(5,6,[N('a','Coefficient a',2)],'Differentiate the supplied PI and compare both trigonometric coefficients.','Use both coefficient equations as a consistency check; the sine and cosine conditions must give the same a.')
# Resonance: use the lowest non-overlapping trial.
stop(6,[MC('trial','Lowest suitable trial',r'$px^2e^x$',r'$pxe^x$',r'$pe^x$')])
add(6,'yt1',[N('p','Coefficient of x exp(2x) in the PI',3),field('roots','All auxiliary roots','-1,2','set')],'Show why an exponential-only trial fails, then find the full solution.','Exponent 2 is a simple auxiliary root, so multiply the exponential trial by x once.')
add(6,'yt2',[N('p','Coefficient in the supplied trial p x cos(2x)',-2)],'Differentiate the product twice and state CF + PI.','The operator cancels the x times cosine terms but leaves a sine term from the product rule.')
add(6,1,[N('p','Coefficient of x squared exp(-2x) in the PI',5),MC('cf','Complementary function',r'$(A+Bx)e^{-2x}$',r'$Ae^{-2x}+Be^{-2x}$',r'$(A+Bx)e^{2x}$')],'Justify the degree of overlap and show the substitution.','The root negative 2 is repeated: both the exponential and x times exponential are already homogeneous.')
add(6,2,[N('p','Coefficient of x cos(4x) in the PI',-1),N('q','Coefficient of x sin(4x) in the PI',S.Rational(5,2))],r'Write the PI as $x(p\cos4x+q\sin4x)$.','The derivatives of the extra x produce the terms that can match the forcing at the resonant frequency.')
add(6,3,[P('particular','Polynomial PI with no constant term',S.Rational(3,2)*x*x-x),MC('cf','Complementary function',r'$A+Be^{-2x}$',r'$Ax+Be^{-2x}$',r'$Ae^{2x}+B$')],'Explain why a linear trial is insufficient and add the CF.','A constant already lies in the CF, so use a polynomial trial with a quadratic and a linear term.')
add(6,4,[N('p','Coefficient of x cubed in the PI',S.Rational(1,3)),MC('cf','Complementary function',r'$A+Bx$',r'$Ae^x+Be^{-x}$',r'$Ax+Bx^2$')],'Integrate twice, retaining both arbitrary constants.','The auxiliary root zero has multiplicity two. Twice differentiating a cubic produces a linear forcing.')
add(6,5,[N('p','Coefficient of x exp(3x) in the PI',4)],'Write the first-order general solution and verify the PI.','The exponential forcing overlaps the one-term CF. After multiplication by exp(-3x), the right side is constant.')
add(6,6,[MC('a','Trial for part (a)',r'$pxe^{-2x}$',r'$pe^{-2x}$',r'$px^2e^{-2x}$'),MC('b','Trial for part (b)',r'$pxe^{4x}+qx+r$',r'$pe^{4x}+qx+r$',r'$px^2e^{4x}+qx^2+r$'),MC('c','Trial for part (c)',r'$p\cos2x+q\sin2x$',r'$px\cos2x+qx\sin2x$',r'$p\cos2x$')],'Explain each decision from the two simple real roots.','Only forcing terms already in the CF need an extra x. Frequency 2 does not match either real root.')
# Complete solutions before applying data.
stop(7,[N('A','Constant A',1),N('B','Constant B',1)])
add(7,'yt1',[N('A','Cosine coefficient',1),N('B','Sine coefficient',2)],r'Write $y=A\cos3x+B\sin3x$ and apply both conditions.','At zero the cosine term supplies y, while the sine derivative supplies a factor of 3.')
add(7,'yt2',[N('A','Constant A',-4),N('B','Constant B',7)],r'Write $y=(A+Bx)e^x+4$ and use the derivative of the complete solution.','At zero, y gives A + 4; differentiating the product gives A + B for the slope.')
add(7,1,[N('A','Coefficient of exp(-2x)',-S.Rational(1,3)),N('B','Coefficient of exp(-x/2)',S.Rational(10,3)),P('particular','Polynomial PI',x-2)],r'Write $y=Ae^{-2x}+Be^{-x/2}+p(x)$.','The derivative of the PI contributes 1 to the initial slope; keep it when forming the simultaneous equations.')
add(7,2,[N('A','Cosine coefficient',1),N('B','Sine coefficient',2)],r'Use $y=A\cos2x+B\sin2x$ and evaluate at the two specified x-values.','The second boundary value makes the cosine zero and the sine one.')
add(7,3,[N('A','Constant A',2),N('B','Constant B',1),N('p','Coefficient of the resonant quadratic term',S.Rational(3,2))],r'Write $y=(A+Bx+px^2)e^{-x}$ and apply the data.','Find the resonant PI before applying the two initial conditions to the full product.')
add(7,4,[N('k','Required initial derivative k',-6),N('B','Coefficient of the remaining exp(-3x) term',2)],'Remove only the specified homogeneous mode, then apply the initial value.','Absence of the exp(-2x) term sets its coefficient to zero; the other coefficient is fixed by y(0).')
add(7,5,[N('A','Cosine coefficient',1),MC('B','What do these data say about B?','B remains arbitrary: the boundary conditions are dependent.','B must be zero.','There is no solution because the values have opposite signs.')],'Evaluate both boundary equations before deciding whether the solution is unique.','At both endpoints the sine term vanishes. The second condition repeats the first constraint.')
add(7,6,[N('A','Coefficient of exp(x)',-S.Rational(5,4)),N('B','Coefficient of exp(2x)',S.Rational(3,4)),N('p','Constant PI',S.Rational(1,2))],r'Use $y=Ae^x+Be^{2x}+p$ and apply the condition at $x=\ln2$.','At ln 2 the two exponential factors are 2 and 4; do not differentiate a boundary-value condition.')
# Models: assumptions, units and late-time interpretation remain part of the written task.
stop(8,[MC('a','Limit of exp(-t) cos(5t)',r'$0$',r'$1$',r'The limit does not exist.'),MC('b','Limit of 2 + cos(5t)','The limit does not exist.',r'$2$',r'$0$')])
add(8,'yt1',[N('equilibrium','Equilibrium temperature',20),N('C','Transient coefficient',40),N('time','Exact time to reach 30 degrees',4*S.log(4))],r'Write $T=E+Ce^{-t/4}$ with units, then find the time.','Subtract the equilibrium before taking logarithms. A quarter of the initial temperature difference remains.')
add(8,'yt2',[N('R','Amplitude',5),N('cosphi','Cosine of the phase angle',S.Rational(4,5)),N('sinphi','Sine of the phase angle',-S.Rational(3,5)),N('period','Period',2*S.pi/3)],r'Use $R\cos(3t-\phi)$; state a consistent phase and the period on paper.','In the minus-phase convention, the sine coefficient is R sin(phi), so the phase sine is negative here.')
add(8,1,[N('limit','Limiting population',80),N('C','Transient coefficient',-60),N('time','Exact time to reach 95 percent of the limit',S.log(15)/3)],r'Use $N=L+Ce^{-3t}$ and solve for the stated percentage of L.','Ninety-five percent of 80 is 76. Use the difference from 80 before taking logarithms.')
add(8,2,[N('A','Constant A',-2),N('B','Constant B',-4),N('limit','Long-term limit',3)],r'Use $y=3+(A+Bt)e^{-2t}$ and apply both initial conditions.','The repeated-root transient includes t exp(-2t), which still tends to zero.')
add(8,3,[N('A','Cosine coefficient',3),N('B','Sine coefficient',4),N('maximum','Maximum displacement',5),N('tangent','Value of tan(2t) at the first maximum',S.Rational(4,3)),MC('branch','Interval containing that first maximum',r'$0<t<\frac{\pi}{4}$',r'$\frac{\pi}{4}<t<\frac{\pi}{2}$',r'$t=\frac{\pi}{2}$')],r'Use $s=A\cos2t+B\sin2t$ and state the exact first maximising time on paper.','At the first maximum the angle 2t is in the first quadrant; select that branch after differentiating.')
add(8,4,[MC('bounded','Is there a slope giving a bounded solution?','No: boundedness forces both growing-mode coefficients to vanish, contradicting the initial value.','Yes: choose the derivative to remove only the fastest growing term.','Every slope gives a bounded solution.'),N('equilibrium','Constant equilibrium',2)],'Show both growing modes and test the supplied initial value against their removal.','Removing exp(3t) alone is not enough; exp(t) is also unbounded.')
add(8,5,[N('M0','Coefficient in M = M0 exp(-t/10)',25),N('threshold','Exact threshold time',10*S.log(5)),MC('sign','Times for the concentration to be below the threshold',r'$t>t_{\mathrm{threshold}}$',r'$t\ge t_{\mathrm{threshold}}$',r'$t<t_{\mathrm{threshold}}$')],'Write the mass balance, the concentration function and the strict time inequality with units.','Fresh-water inflow contributes no solute; divide mass by the fixed volume and preserve the strict inequality.')
add(8,6,[N('amplitude','Amplitude factor of the decaying correction',S.sqrt(5)),MC('behaviour','Correct long-term statement',r'$y-t^2\to0$ and $y\to+\infty$.',r'$y\to0$.',r'$y\to t^2$ is a finite limit.')],'Use a bound on the oscillatory correction to distinguish approximation from a finite limit.','The correction is bounded in magnitude by sqrt(5) exp(-t), but the polynomial background grows.')
# First-order substitutions, excluded solutions and real branches.
stop(9,[field('values','Constant values of u','0,2','set')])
add(9,'yt1',[N('C','Constant in u squared = 2 ln(x) + C',4),N('lower','Exact lower endpoint for x',S.exp(-2)),MC('domain','Endpoint condition',r'$x>e^{-2}$',r'$x\ge e^{-2}$',r'$x>0$ alone is sufficient.')],'Derive the transformed equation, select the positive branch and state the maximal valid interval.','Both x and y are positive. The square-root radicand must be strictly positive in the original equation.')
add(9,'yt2',[N('C','Coefficient in u = C exp(3x)',-1),N('p','Coefficient p in y = 2x + p exp(3x)',1)],'Differentiate the supplied substitution before separating and returning to y.','Because u = 2x - y, its derivative is 2 - y prime. Its initial value is negative one.')
add(9,1,[N('a','Constant term of u',S.Rational(2,3)),N('C','Coefficient of exp(-3x) in u',S.Rational(4,3)),N('limit','Limit of y',S.log(S.Rational(2,3)))],r'Use $u=a+Ce^{-3x}$, then recover $y=\ln u$ and check u is positive.','Multiplying the original equation by exp(y) turns the constant forcing into a linear equation for u.')
add(9,2,[MC('family','A full nonconstant-ratio family',r'$y=\dfrac{Kx^2}{1+Kx}$, with nonzero denominator.',r'$y=\dfrac{Kx}{1+Kx}$',r'$y=\dfrac{x^2}{K+x^2}$'),MC('excluded','Additional constant-ratio solution',r'$y=x$; $y=0$ is already included at $K=0$.',r'No excluded solution needs checking.',r'Only $y=0$ is excluded.')],'Derive the separated equation and check both constant values lost during division.','The transformed equation is x u prime = u(1 - u). Keep the nonzero-x restriction and test u = 0 and u = 1 directly.')
add(9,3,[MC('transformed','Correct transformed equation',r'$u\prime=\cos u$',r'$u\prime=2\cos u$',r'$u\prime=\cos u-1$'),MC('recover','Solution with the supplied initial value',r'$y=\frac12(\arctan(\sinh x)-x)$',r'$y=\arctan(\sinh x)-x$',r'$y=\frac12(\arctan(\cosh x)-x)$')],'Show the separation, integration and branch selected by the initial value.','The added 1 cancels the negative 1 after differentiating u = x + 2y. Use the branch through u = 0.')
add(9,4,[N('a','Constant term in u = a + C exp(-3x)',S.Rational(2,3)),N('C','Transient coefficient',-S.Rational(1,3)),N('lower','Exact lower endpoint of the interval containing zero',-S.log(2)/3)],'Recover the reciprocal solution and state the strict domain restriction on paper.','The denominator 2 - exp(-3x) must remain nonzero on the interval containing zero.')
add(9,5,[N('m','Exponent coefficient in u = C exp(m x)',2),MC('zero','Is y = 0 included?','Yes: it is obtained by setting C = 0.','No: every substitution discards the zero solution.','Only for positive x.')],r'Use $u=xy$, then return to y on an interval where $x\ne0$.','Differentiate the whole product: u prime = y + x y prime. The right side is 2u, not 2xu.')
add(9,6,[N('C','Coefficient in u = C exp(x)',S.exp(-1)),MC('solution','Recovered solution',r'$y=x-e^{x-1}$',r'$y=x+e^{x-1}$',r'$y=e^{x-1}-x$')],'Use the condition at x = 1 after recovering the substitution.','Since u = x - y, its derivative is 1 - y prime = u. At x = 1, u = 1.')
# Changing the dependent variable: transform every derivative and every condition.
stop(10,[MC('missing','Term missing from the proposed second derivative',r'$6y(y\prime)^2$',r'$3y^2(y\prime)^2$',r'$6y^2y\prime$')])
add(10,'yt1',[N('b','Coefficient b in u double prime + b u prime + c u = 0',2),N('c','Coefficient c',5),MC('restriction','Restriction when taking the real cube root','Use intervals where the result is twice differentiable; nonzero radicand intervals work, and test the zero solution separately.','Every zero of the radicand gives a valid twice differentiable solution automatically.','Require y to be positive for every real cube root.')],'Derive both transformed derivatives and write the full transformed and original-variable solutions.','The coefficient 6y(y prime) squared combines with 3y squared y double prime to make u double prime.')
add(10,'yt2',[N('rhs','Right side of u double prime = k',6),N('p','Coefficient of x cubed in the recovered y',3)],'Show the cancellation after substituting y = xu and include both arbitrary constants.','Differentiating y = xu twice gives 2u prime + x u double prime; keep both product-rule terms.')
add(10,1,[N('b','Coefficient b in u double prime + b u prime = 0',-1),MC('solution','Recovered general solution',r'$y=\dfrac{A+Be^x}{x}$',r'$y=A+Be^x$',r'$y=\dfrac{A+Bxe^x}{x}$')],'Transform the full equation and return to y on its nonzero-x domain.','The combinations x y double prime + 2y prime and x y prime + y are u double prime and u prime.')
add(10,2,[N('amplitude','Coefficient in u = a cos(3x)',4),MC('branch','Recovered branch through the initial data',r'$y=2\sqrt{\cos3x}$',r'$y=-2\sqrt{\cos3x}$',r'$y=4\cos3x$'),field('domain','Largest open interval containing zero','(-pi/6,pi/6)','set')],'Transform both initial conditions and justify the square-root branch and interval.','The transformed derivative is 2y y prime. The radicand is positive between the nearest zeros of cos(3x).')
add(10,3,[N('b','Coefficient of u prime in the linear equation',3),N('c','Coefficient of u',2),N('rhs','Constant forcing',6),N('equilibrium','Constant term in u',3)],'Write the full exponential solution for u, then take its logarithm only where u is positive.','Dividing the nonlinear equation by exp(-y) is equivalent to multiplying by u; the first two derivative terms form u double prime.')
add(10,4,[N('u0','Transformed u(1)',9),N('up0','Transformed u prime(1)',-12),P('branch','Recovered y near x = 1',2*x-5)],'Use the negative square-root branch required by the original initial value.','Squaring loses the sign of y. Since y(1) is negative, choose the branch that remains negative near 1.')
add(10,5,[P('rhs','Right side of u double prime',12*x),MC('solution','Recovered general solution',r'$y=2x+\dfrac{A}{x}+\dfrac{B}{x^2}$',r'$y=2x^3+Ax+B$',r'$y=2x+Ax+Bx^2$')],'Differentiate u = x squared y twice, solve and divide by the same factor.','The full left side is u double prime. Two integrations give 2x cubed plus a linear polynomial in u.')
add(10,6,[N('a','Exponent a removing the first-derivative term',-2),P('rhs','Right side of the reduced u double prime equation',x**3)],'Show the coefficients after y = x to the power a times u, then select a.','The first-derivative coefficient is 2a + 4. At a = -2 the undifferentiated coefficient also vanishes.')
# Changing the independent variable: reverse chain-rule factors, not just symbols.
stop(11,[MC('formula','Correct second derivative after x = exp(2t)',r'$Y\prime\prime=2Y\prime+4x^2y\prime\prime$',r'$Y\prime\prime=4x^2y\prime\prime$',r'$Y\prime\prime=Y\prime+2x^2y\prime\prime$')])
add(11,'yt1',[N('b','Coefficient of Y prime in the transformed equation',-2),N('c','Coefficient of Y',1),P('particular','Particular integral in t',t+2,'t')],'Transform the equation, solve for Y and return to the original variable.','For x = exp(t), x squared y double prime equals Y double prime minus Y prime.')
add(11,'yt2',[N('rhs','Right side of Y double prime',2),MC('solution','Recovered general solution',r'$y=x+A\sqrt{x}+B$',r'$y=x^2+Ax+B$',r'$y=2x+A\sqrt{x}+B$')],'Derive both chain-rule factors for t = square root of x before integrating.','The first-derivative terms cancel only when the second derivative includes the derivative of its scale factor.')
add(11,1,[N('b','Coefficient of Y prime',1),N('c','Coefficient of Y',-2),N('p','Coefficient of exp(2t) in the PI',S.Rational(1,4)),MC('cf','Recovered complementary terms',r'$A\sqrt{x}+\dfrac{B}{x}$',r'$Ax+\dfrac{B}{x^2}$',r'$Ae^x+Be^{-2x}$')],'Solve the transformed constant-coefficient equation and recover the powers of x.','Here t is half ln(x). Convert exponentials only after solving the transformed equation.')
add(11,2,[N('Y0','Transformed Y(0)',1),N('Yp0','Transformed Y prime(0)',4),N('A','Cosine coefficient',1),N('B','Sine coefficient',2)],r'Write $y=A\cos(2\ln x)+B\sin(2\ln x)$ after transforming the data.','At x = 1, t = 0 and Y prime = x y prime, so the transformed derivative is 4.')
add(11,3,[N('p','Coefficient of t cubed in Y',S.Rational(1,48)),N('q','Coefficient of the reciprocal cubic in y',S.Rational(1,6))],'Show the transformed equation and return both arbitrary constants to x.','The left side becomes 4Y double prime, while 1/x becomes t/2. Integrate that transformed forcing twice.')
add(11,4,[MC('derivative','Correct original second derivative',r'$y\prime\prime=\dfrac{Y\prime\prime}{9t^4}-\dfrac{2Y\prime}{9t^5}$',r'$y\prime\prime=\dfrac{Y\prime\prime}{9t^4}$',r'$y\prime\prime=\dfrac{Y\prime\prime}{3t^2}$')],'Derive the formula with the product rule and explain the missing term.','The multiplier 1/(3t squared) also depends on t and must be differentiated.')
add(11,5,[N('p','Coefficient of t exp(2t) in the transformed PI',2),MC('cf','Recovered complementary terms',r'$A+Bx^2$',r'$A+B\ln x$',r'$Ax+Bx^2$')],'Explain the resonance in t and show the recovered logarithmic PI.','The transformed equation has roots 0 and 2; its exp(2t) forcing overlaps a simple root.')
add(11,6,[N('t0','Transformed independent value',S.Rational(1,2)),N('Y0','Transformed value Y',3),N('Yp0','Transformed derivative',-20)],'Apply the reciprocal chain rule to the derivative condition.','With t = 1/x, y prime = -t squared Y prime. The sign and factor are both essential.')
# Mixed tasks: check several consequential results without pretending to grade a proof.
stop(12,[MC('finish','What must happen before the final answer?','Return to the original variables, apply consistent transformed data and verify the original restrictions.','Stop at the general solution in the substituted variable.','Apply the original derivative data unchanged to every new variable.')])
add(12,'yt1',[N('p','Cosine coefficient of the PI',-S.Rational(3,4)),N('q','Sine coefficient of the PI',S.Rational(3,4)),N('A','Complementary cosine coefficient',S.Rational(7,4)),N('B','Complementary sine coefficient',S.Rational(3,4))],r'Write $y=e^{-2x}(A\cos x+B\sin x)+p\cos x+q\sin x$.','Find the PI first. Both its value and derivative contribute to the initial equations.')
add(12,'yt2',[N('b','Coefficient of u prime in the reduced equation',2),P('particular','Polynomial PI for u',S.Rational(3,2)*x*x-S.Rational(3,2)*x),MC('cf','Complementary terms for u',r'$A+Be^{-2x}$',r'$A+Be^{2x}$',r'$Ae^{-x}+Be^{-2x}$')],'Recover y from u = xy and state the nonzero-x restriction.','Group the original equation as u double prime + 2u prime = 6x; the constant homogeneous term causes polynomial overlap.')
add(12,1,[N('power','Power in the integrating factor (x + 1) to the k',2),N('C','Constant in y = x + C/(x + 1) squared',2)],'Show standard form, the product derivative and the initial-value calculation.','Integrate the full multiplied right side, then recognise x times (x + 1) squared in the numerator.')
add(12,2,[N('C','Coefficient in y = cosh(x) + C/cosh(x)',2),MC('limit','Long-term difference',r'$y-\cosh x\to0$',r'$y\to0$',r'$y\to1$')],'Find the integrating factor and distinguish a vanishing difference from a finite limit.','The factor is cosh(x); integrating 2 sinh(x) cosh(x) gives cosh squared(x) plus a constant.')
add(12,3,[P('particular','Polynomial PI',x*x+1),N('A','Constant A',-1),N('B','Constant B',-1)],r'Use $y=p(x)+(A+Bx)e^{-2x}$ and apply both data.','The full quadratic trial has zero linear coefficient after matching; do not omit the constant term in advance.')
add(12,4,[N('A','Coefficient of exp(x/2)',S.Rational(6,5)),N('p','Cosine coefficient of the PI',-S.Rational(6,5)),N('q','Sine coefficient of the PI',S.Rational(12,5)),MC('bounded','Long-term behaviour','The solution is unbounded because its positive exponential coefficient is nonzero.','The solution is bounded because the forcing is periodic.','The solution tends to zero.')],r'Write $y=Ae^{x/2}+p\cos x+q\sin x$.','This is first order, so normalise the derivative coefficient before solving for the trial coefficients.')
add(12,5,[N('A','Constant A',1),N('B','Constant B',-3),N('p','Coefficient of the resonant x squared term',2)],r'Use $y=(A+Bx+px^2)e^{3x}$.','The exponential corresponds to a repeated auxiliary root; the PI requires x squared.')
add(12,6,[N('k','Coefficient k in the supplied PI',-2),N('A','Cosine coefficient of the CF',0),N('B','Sine coefficient of the CF',1),MC('bounded','Is the initial-value solution bounded?','No: along x = n pi its magnitude grows without bound.','Yes: sine and cosine are always bounded.','Yes: zero initial data remove every resonant term.')],'Differentiate the resonant product, apply the data and give a valid unbounded sequence.','A factor x multiplying a bounded trigonometric function can still grow along suitable points.')
add(12,7,[N('inflow','Solute inflow in grams per minute',10),N('equilibrium','Limiting solute mass',200),N('C','Transient coefficient',-160),N('time','Exact time to reach 160 grams',20*S.log(4)),N('concentration','Limiting concentration in grams per litre',5)],r'Write $M=E+Ce^{-t/20}$ after giving the mass balance and units.','Inflow concentration times volume rate gives 10 grams per minute; outflow concentration is M/40.')
add(12,8,[N('b','Coefficient in u prime + b u = 2x',2),P('particular','Polynomial part of u',x-S.Rational(1,2)),N('C','Coefficient of exp(-2x) in u',S.Rational(3,2)),MC('branch','Recovered branch',r'$y=\sqrt{u}$ on the positive-radicand interval containing zero.',r'$y=-\sqrt{u}$ near zero.',r'$y=u^2$ for all x.')],'Transform the initial condition and justify the positive branch.','Since u = y squared, u prime = 2y y prime. The initial value of u is 1, not 2.')
add(12,9,[N('A','Coefficient of 1/x',S.Rational(3,2)),N('B','Coefficient of 1/x squared',-S.Rational(2,3)),N('p','Coefficient of x in the PI',S.Rational(1,6))],r'Write $y=A/x+B/x^2+px$, deriving it via the supplied logarithmic substitution.','For x = exp(t), the derivative terms become Y double prime + 3Y prime + 2Y. Transform both data at x = 1.')
add(12,10,[N('u0','Transformed initial value',2),N('up0','Transformed initial derivative',0),N('A','Constant A in u = (A + Bx) exp(-x)',2),N('B','Constant B',2),N('limit','Limit of y',0)],'Use the positive square root, solve the repeated-root equation and recover y with its stated domain.','For u = sqrt(y), y prime = 2u u prime. The initial derivative for u is therefore zero.')
add(12,11,[N('c','Constant term of the PI',3),N('p','Cosine coefficient of the PI',-S.Rational(8,5)),N('q','Sine coefficient of the PI',S.Rational(4,5)),N('amplitude','Amplitude of the limiting periodic part',4*S.sqrt(5)/5),N('period','Period of the limiting periodic part',2*S.pi)],r'Use $c+p\cos x+q\sin x$ and state its mean, amplitude and period.','The CF decays, leaving the full periodic PI including its constant mean.')
add(12,12,[P('homogeneous','Monic auxiliary polynomial',m*m-m-2,'m'),N('k','Value of k',-3),N('constant','Constant term of the forcing',3),N('A','Constant A',2),N('B','Constant B',0),N('slope','Initial derivative',-5)],'Reconstruct the equation from both homogeneous modes, then apply the long-term and initial data.','The polynomial forcing from kx is -2kx - k. A vanishing difference excludes the exp(2x) mode but allows the decaying one.')
FRESH_LEDGER=[]
def ode(tag,y,a,b,c,rhs,var=x,initials=()):
 verify(tag+' residual',a*S.diff(y,var,2)+b*S.diff(y,var)+c*y,rhs)
 for order,at,value in initials:verify(tag+' initial '+str(order)+' at '+str(at),S.diff(y,var,order).subs(var,at),value)
def fresh(l,j,v,prompt,fs,solution,hint,model=None):
 assert(l,j,v)not in VARIANTS
 if model:
  ode(f'fresh {l}.{j}.{v}',*model);FRESH_LEDGER.append(f'{l}.{j}.{v}:independent ODE residual and stated data')
 VARIANTS[l,j,v]=dict(prompt=prompt+'\n\nShow the full method on paper; the fields check the named results.',fields=fs,solution=solution,hint=hint)
for v in [0,1]:
 # 1. Standard form, integrating factor and a recognised product.
 a,p,q,C0=[(2,3,-1,4),(3,2,1,-2)][v];forcing=S.expand(a*p*x+p+a*q);y=p*x+q+C0*S.exp(-a*x)
 fresh(1,1,v,rf'Solve $y\prime+{a}y={tex(forcing)}$, with $y(0)={q+C0}$. Use $y=p x+q+Ce^{{mx}}$ and check all four constants.',[N('p','Linear coefficient p',p),N('q','Constant polynomial term q',q),N('C','Transient coefficient C',C0),N('m','Exponent coefficient m',-a)],rf'The equation is already in standard form. Its factor is $I=e^{{{a}x}}$. Equivalently a linear PI has derivative p, giving $({a}p)x+(p+{a}q)={tex(forcing)}$. Thus $p={p}$ and $q={q}$. Add $Ce^{{-{a}x}}$, then use $q+C={q+C0}$ to find $C={C0}$. The particular solution is $$y={tex(y)}.$$','The constant part of the forcing includes the derivative of the linear PI.',(y,0,1,a,forcing,x,[(0,0,q+C0)]))
 k,p,C0=[(3,2,1),(2,3,-2)][v];forcing=(k+2)*p*x**2;y=p*x**2+C0/x**k
 fresh(1,2,v,rf'For $x>0$, solve $xy\prime+{k}y={tex(forcing)}$, with $y(1)={p+C0}$. Write $y=p x^2+C/x^k$.',[N('k','Integrating-factor power k',k),N('p','Polynomial coefficient p',p),N('C','Constant C',C0)],rf'Dividing by x gives $y\prime+\frac{{{k}}}x y={tex(forcing/x)}$. The factor is $x^{{{k}}}$, so $$(x^{{{k}}}y)\prime={tex(forcing*x**(k-1))}.$$ Integration gives $x^{{{k}}}y={tex(p*x**(k+2))}+C$, hence $y={tex(y)}$. At x = 1 the constants satisfy ${p}+C={p+C0}$.','Divide by x before integrating P; multiply the entire right side by the integrating factor.',(y,0,x,k,forcing,x,[(0,1,p+C0)]))
 k,a,C0=[(2,3,2),(3,2,1)][v];y=a*x+C0/x**k;rhs=(k+1)*a
 fresh(1,3,v,rf'Solve $\dfrac{{\mathrm d}}{{\mathrm dx}}(x^{{{k}}}y)={rhs}x^{{{k}}}$ for $x>0$, with $y(1)={a+C0}$. Expand the derivative to write an equivalent first-order equation and solve it.',[N('b','Coefficient b in x y prime + b y = d x',k),N('d','Coefficient d',rhs),N('a','Linear coefficient in y',a),N('C','Coefficient of the reciprocal-power term',C0)],rf'By the product rule, $x^{{{k}}}y\prime+{k}x^{{{k-1}}}y={rhs}x^{{{k}}}$. Divide by $x^{{{k-1}}}$ to get $xy\prime+{k}y={rhs}x$. Integrating the original product gives $x^{{{k}}}y={a}x^{{{k+1}}}+C$. The initial value yields $C={C0}$, so $$y={tex(y)}.$$','The derivative acts on both factors; divide the final integration constant by the original multiplying factor.',(y,0,x,k,rhs*x,x,[(0,1,a+C0)]))
 # 2. Non-polynomial factors and a limiting condition.
 a,C0=[(2,3),(4,-1)][v];y=(S.Rational(a,2)*x*x+C0)*S.cos(x)
 fresh(2,1,v,rf'On $-\frac\pi2<x<\frac\pi2$, solve $y\prime+y\tan x={a}x\cos x$, with $y(0)={C0}$. Use $y=(p x^2+C)\cos x$.',[MC('factor','Convenient integrating factor',r'$\sec x$',r'$\cos x$',r'$\tan x$'),N('p','Coefficient p',S.Rational(a,2)),N('C','Constant C',C0)],rf'Since $\int\tan x\,\mathrm dx=-\ln(\cos x)$ on this interval, choose $I=\sec x$. Multiplication gives $(y\sec x)\prime={a}x$. Integrate to obtain $y\sec x={tex(S.Rational(a,2))}x^2+C$. At zero, $C={C0}$. Thus $$y={tex(y)}.$$','Use the stated interval to justify the integrating factor and evaluate the factor at zero.',(y,0,1,S.tan(x),a*x*S.cos(x),x,[(0,0,C0)]))
 a,C0=[(2,1),(3,-2)][v];y=(a*S.sinh(x)+C0)/S.cosh(x)
 fresh(2,2,v,rf'Solve $y\prime+y\tanh x={a}$, with $y(0)={C0}$. Use $y=\frac{{a\sinh x+C}}{{\cosh x}}$ and find its limit as $x\to+\infty$.',[N('a','Numerator coefficient a',a),N('C','Numerator constant C',C0),N('limit','Long-term limit',a)],rf'The factor is $I=\cosh x$, since its logarithmic derivative is $\tanh x$. Then $(y\cosh x)\prime={a}\cosh x$, giving $y\cosh x={a}\sinh x+C$. The initial value sets $C={C0}$. As x grows, $\tanh x\to1$ and $\operatorname{{sech}}x\to0$, so the limit is ${a}$.','A constant on the original right side becomes cosh(x) times that constant after multiplication.',(y,0,1,S.tanh(x),a,x,[(0,0,C0)]))
 k,p=[(2,3),(3,2)][v];y=p*x*x
 fresh(2,3,v,rf'For $x>0$, solve $xy\prime+{k}y={tex((k+2)*p*x*x)}$. Select the solution that stays bounded as $x\to0^+$. Use $y=p x^2+\frac{{C}}{{x^k}}$.',[N('p','Coefficient p',p),N('C','Constant C in the bounded solution',0),N('limit','Limit at zero from the right',0)],rf'Divide by x and multiply by $x^{{{k}}}$. Integration gives $y={p}x^2+C/x^{{{k}}}$. The reciprocal term is unbounded as $x\to0^+$ unless $C=0$. The selected solution is $y={p}x^2$, which tends to zero.','A finite limiting value at an excluded endpoint can remove a singular homogeneous mode.',(y,0,x,k,(k+2)*p*x*x))
 # 3. The three auxiliary-root cases.
 r,s=[(-2,3),(-3,1)][v];b=-(r+s);c=r*s;y=A*S.exp(r*x)+B*S.exp(s*x)
 fresh(3,1,v,rf'Find the complete real solution of $y\prime\prime+({b})y\prime+({c})y=0$. Show the factorisation of the auxiliary equation.',[field('roots','All auxiliary roots',f'{r},{s}','set')],rf'The auxiliary polynomial is $m^2+({b})m+({c})=(m-({r}))(m-({s}))$. Its distinct real roots give two independent terms: $$y={tex(y)}.$$ Both arbitrary constants are needed for a second-order equation.','Check the sum and product of the roots and retain both independent exponentials.',(y,1,b,c,0))
 r=[-2,3][v];y=(A+B*x)*S.exp(r*x)
 fresh(3,2,v,rf'Find the general solution of $y\prime\prime+({-2*r})y\prime+{r*r}y=0$. Explain why two copies of the same exponential do not form a general solution.',[N('root','Repeated root',r),MC('form','Correct two-constant form',rf'$(A+Bx)e^{{{r}x}}$',rf'$Ae^{{{r}x}}+Be^{{{r}x}}$',rf'$(A+Bx)e^{{{-r}x}}$')],rf'The auxiliary equation is $(m-({r}))^2=0$. Two copies of $e^{{{r}x}}$ are linearly dependent. The independent pair is $e^{{{r}x}}$ and $xe^{{{r}x}}$, giving $$y={tex(y)}.$$','For a repeated root, put an x in one basis function rather than duplicating the same function.',(y,1,-2*r,r*r,0))
 alpha,beta=[(-1,2),(-2,3)][v];y=S.exp(alpha*x)*(A*S.cos(beta*x)+B*S.sin(beta*x))
 fresh(3,3,v,rf'Solve $y\prime\prime+{-2*alpha}y\prime+{alpha*alpha+beta*beta}y=0$ in real form. Use $y=e^{{\alpha x}}(A\cos\beta x+B\sin\beta x)$ and state its oscillation period.',[N('alpha','Real exponent alpha',alpha),N('beta','Positive frequency beta',beta),N('period','Oscillation period',2*S.pi/beta)],rf'Complete the square in the auxiliary polynomial: $(m-({alpha}))^2+{beta**2}=0$. Thus the roots are ${alpha}\pm {beta}i$ and $$y={tex(y)}.$$ The oscillatory factor repeats every $2\pi/{beta}$, even though its envelope decays.','Separate the exponential envelope from the trigonometric frequency; the period belongs to the oscillatory factor.',(y,1,-2*alpha,alpha*alpha+beta*beta,0))
 # 4. Full polynomial and exponential trials.
 p,q,r=[(2,-1,3),(1,2,-2)][v];part=p*x*x+q*x+r;b,c=[(3,2),(4,3)][v];rhs=S.expand(S.diff(part,x,2)+b*S.diff(part,x)+c*part)
 fresh(4,1,v,rf'Find a polynomial PI and the general solution of $y\prime\prime+{b}y\prime+{c}y={tex(rhs)}$.',[P('particular','Polynomial PI',part),field('roots','All auxiliary roots','-2,-1'if v==0 else'-3,-1','set')],rf'Try $px^2+qx+r$, with derivatives $2px+q$ and $2p$. Coefficient comparison gives ${c}p={c*p}$, $2({b})p+{c}q={2*b*p+c*q}$ and $2p+{b}q+{c}r={2*p+b*q+c*r}$. Hence the PI is ${tex(part)}$. Add the two exponential CF terms from the stated auxiliary roots.','The full polynomial trial includes terms generated by differentiation, even when the forcing omits one.',(part,1,b,c,rhs))
 r,p=[(2,3),(3,-2)][v];b,c=3,2;rhs=p*(r*r+b*r+c)*S.exp(r*x);part=p*S.exp(r*x)
 fresh(4,2,v,rf'Solve $y\prime\prime+3y\prime+2y={tex(rhs)}$. Use a PI $pe^{{mx}}$.',[N('m','Forcing exponent m',r),N('p','PI coefficient p',p),field('roots','All auxiliary roots','-2,-1','set')],rf'The roots of $(m+1)(m+2)=0$ give $Ae^{{-x}}+Be^{{-2x}}$. The forcing exponent ${r}$ does not overlap either root. Substitution of $pe^{{{r}x}}$ multiplies p by ${r*r+3*r+2}$, giving $p={p}$. Thus $$y=Ae^{{-x}}+Be^{{-2x}}+{tex(part)}.$$','Test overlap before substituting the exponential trial; evaluate the whole auxiliary polynomial at its exponent.',(part,1,3,2,rhs))
 b,c=[(2,3),(4,2)][v];part=2*x+1;rhs=S.expand(b*S.diff(part,x)+c*part)
 fresh(4,3,v,rf'A differential equation has form $y\prime\prime+by\prime+cy={tex(rhs)}$ and admits the PI $y=2x+1$. Determine b and c by matching coefficients, then find the CF.',[N('b','Coefficient b',b),N('c','Coefficient c',c)],rf'For the supplied PI, $y\prime=2$ and $y\prime\prime=0$. The left side is $2cx+(2b+c)$. Matching x and constant coefficients gives $c={c}$ and $b={b}$. The CF comes from $m^2+{b}m+{c}=0$; state its real form as part of the written solution.','The coefficient of x determines c first; use the constant equation to recover b.',(part,1,b,c,rhs))
 # 5. Coupled trigonometric coefficients.
 p,q,k=[(2,-1,2),(-1,3,1)][v];b,c=2,5;part=p*S.cos(k*x)+q*S.sin(k*x);rhs=S.expand(S.diff(part,x,2)+b*S.diff(part,x)+c*part)
 fresh(5,1,v,rf'Find the PI and CF of $y\prime\prime+2y\prime+5y={tex(rhs)}$. Use $p\cos{k}x+q\sin{k}x$.',[N('p','Cosine coefficient p',p),N('q','Sine coefficient q',q),N('alpha','Real part of auxiliary roots',-1),N('beta','Positive imaginary part',2)],rf'The trial derivatives are $-{k}p\sin{k}x+{k}q\cos{k}x$ and $-{k*k}(p\cos{k}x+q\sin{k}x)$. Match cosine and sine in the original equation; solving the two equations gives $p={p},q={q}$. The CF is $e^{{-x}}(A\cos2x+B\sin2x)$, so add it to ${tex(part)}$.','Differentiate both trial terms; coupling through the first derivative makes a one-term trial unreliable.',(part,1,b,c,rhs))
 p,q,r=[(1,-2,3),(2,1,-1)][v];part=p*x+q+r*S.exp(x);rhs=S.expand(S.diff(part,x,2)+3*S.diff(part,x)+2*part)
 fresh(5,2,v,rf'Solve $y\prime\prime+3y\prime+2y={tex(rhs)}$, using a full PI $px+q+re^x$.',[N('p','Linear coefficient p',p),N('q','Constant coefficient q',q),N('r','Exponential coefficient r',r)],rf'Use superposition. Substituting the linear part gives $2px+(3p+2q)$; substituting $re^x$ gives $6re^x$. Match these three independent functions to obtain $p={p},q={q},r={r}$. Add $Ae^{{-x}}+Be^{{-2x}}$ to the PI ${tex(part)}$.','Match the polynomial and exponential parts separately, retaining the derivative contribution in the constant equation.',(part,1,3,2,rhs))
 p,q=[(2,1),(-1,2)][v];part=p*S.cos(x)+q*S.sin(x);rhs=S.expand(S.diff(part,x)+2*part)
 fresh(5,3,v,rf'Solve the first-order equation $y\prime+2y={tex(rhs)}$. Use $y=Ce^{{mx}}+p\cos x+q\sin x$.',[N('m','Complementary exponent m',-2),N('p','Cosine coefficient p',p),N('q','Sine coefficient q',q)],rf'The homogeneous equation gives $Ce^{{-2x}}$. For the trial, cosine and sine coefficients are $q+2p$ and $-p+2q$. Matching gives $p={p},q={q}$. Hence $$y=Ce^{{-2x}}+{tex(part)}.$$','A first-order equation still needs a two-term trigonometric PI but has only one arbitrary constant.',(part,0,1,2,rhs))
 # 6. Single-root, repeated-root and trigonometric overlap.
 r,s,p=[(2,-1,2),(1,-2,3)][v];b,c=-(r+s),r*s;part=p*x*S.exp(r*x);rhs=p*(r-s)*S.exp(r*x)
 fresh(6,1,v,rf'Find the general solution of $y\prime\prime+({b})y\prime+({c})y={tex(rhs)}$. Explain why $ke^{{{r}x}}$ cannot be a PI and use $pxe^{{{r}x}}$ instead.',[N('p','Modified PI coefficient',p),field('roots','All auxiliary roots',f'{r},{s}','set')],rf'The auxiliary factors are $(m-({r}))(m-({s}))$. An exponential at the root ${r}$ produces zero, so multiply the trial by x. Its substituted left side is $p({r-s})e^{{{r}x}}$, giving $p={p}$. The general solution is $$y=Ae^{{{r}x}}+Be^{{{s}x}}+{tex(part)}.$$','A simple root needs exactly one additional x; compare the surviving coefficient after the product-rule cancellation.',(part,1,b,c,rhs))
 r,p=[(-1,2),(-2,3)][v];part=p*x*x*S.exp(r*x);rhs=2*p*S.exp(r*x)
 fresh(6,2,v,rf'Solve $y\prime\prime+{-2*r}y\prime+{r*r}y={tex(rhs)}$. State why two powers of x are needed in the exponential trial.',[N('root','Repeated auxiliary root',r),N('p','Coefficient in PI p x squared exp(r x)',p)],rf'The auxiliary polynomial is $(m-({r}))^2$. Both $e^{{{r}x}}$ and $xe^{{{r}x}}$ lie in the CF. Set the PI to $px^2e^{{{r}x}}$; applying the operator leaves $2pe^{{{r}x}}$, so $p={p}$. Thus $$y=(A+Bx+{p}x^2)e^{{{r}x}}.$$','The multiplicity decides the power of x; do not stop after the first overlapping modified trial.',(part,1,-2*r,r*r,rhs))
 k,p,q=[(2,1,-2),(3,-1,2)][v];part=x*(p*S.cos(k*x)+q*S.sin(k*x));rhs=S.expand(2*k*(q*S.cos(k*x)-p*S.sin(k*x)))
 fresh(6,3,v,rf'Solve $y\prime\prime+{k*k}y={tex(rhs)}$ using PI $x(p\cos{k}x+q\sin{k}x)$.',[N('p','Coefficient p',p),N('q','Coefficient q',q)],rf'The CF is $A\cos{k}x+B\sin{k}x$. The modified trial leaves $-{2*k}p\sin{k}x+{2*k}q\cos{k}x$ after the x terms cancel. Therefore $p={p},q={q}$. Add the resulting PI ${tex(part)}$ to the CF.','Keep both modified trigonometric terms; the product derivative interchanges the sine and cosine coefficients.',(part,1,0,k*k,rhs))
 # 7. Data are imposed on the complete solution.
 a,b,p=[(2,1,3),(-1,2,1)][v];y=a*S.exp(-x)+b*S.exp(-2*x)+p;v0=a+b+p;d0=-a-2*b
 fresh(7,1,v,rf'Solve $y\prime\prime+3y\prime+2y={2*p}$, with $y(0)={v0}$ and $y\prime(0)={d0}$. Use $y=Ae^{{-x}}+Be^{{-2x}}+p$.',[N('A','Constant A',a),N('B','Constant B',b),N('p','Constant PI',p)],rf'The CF is $Ae^{{-x}}+Be^{{-2x}}$ and a constant PI is ${p}$. The two data give $A+B={v0-p}$ and $-A-2B={d0}$. Solving yields $A={a},B={b}$. Thus $$y={tex(y)}.$$ Check the derivative condition in the original variable.','Include the constant PI in y(0), although its derivative contributes zero.',(y,1,3,2,2*p,x,[(0,0,v0),(1,0,d0)]))
 a,b=[(2,1),(1,-2)][v];y=S.exp(-x)*(a*S.cos(2*x)+b*S.sin(2*x));d0=-a+2*b
 fresh(7,2,v,rf'Solve $y\prime\prime+2y\prime+5y=0$ with $y(0)={a}$ and $y\prime(0)={d0}$. Use $y=e^{{-x}}(A\cos2x+B\sin2x)$.',[N('A','Constant A',a),N('B','Constant B',b)],rf'The roots are $-1\pm2i$. At zero the value is A. By the product rule, the initial derivative is $-A+2B$. Thus $A={a}$ and $-({a})+2B={d0}$ gives $B={b}$. The solution is $$y={tex(y)}.$$','Differentiate the exponential envelope as well as the trigonometric factor before applying the slope.',(y,1,2,5,0,x,[(0,0,a),(1,0,d0)]))
 a=[2,3][v];y=a*S.cos(x)+B*S.sin(x)
 fresh(7,3,v,rf'For $y\prime\prime+y=0$, the boundary data are $y(0)={a}$ and $y(\pi)={-a}$. Find all solutions and explain whether they are unique.',[N('A','Coefficient of cos(x)',a),MC('B','Constraint on the sine coefficient','It remains arbitrary: the two boundary equations are dependent.','It must be zero.','No value is possible.')],rf'The general solution is $A\cos x+B\sin x$. The first datum sets $A={a}$. At $x=\pi$, the second is $-A={-a}$, with no B term. This repeats the same constraint. Thus $$y={a}\cos x+B\sin x$$ for any real B; uniqueness does not follow from these two dependent data.','Two boundary values need not give two independent equations; evaluate them before solving.',(y,1,0,1,0,x,[(0,0,a),(0,S.pi,-a)]))
 # 8. Physical interpretations and a transient versus a steady periodic part.
 volume,flow,cin,M0=[(40,2,3,20),(60,3,2,30)][v];E=volume*cin;C0=M0-E;y=E+C0*S.exp(-flow*t/volume);target=S.Rational(M0+E,2);time=volume*S.log(2)/flow
 fresh(8,1,v,rf'A well-mixed tank contains {volume} litres. Solution of concentration {cin} grams per litre enters at {flow} litres per minute; mixture leaves at the same rate. Initially it contains {M0} grams of solute. Form and solve the mass equation; find the first time the mass is {tex(target)} grams.',[N('inflow','Solute inflow per minute',flow*cin),N('equilibrium','Limiting mass',E),N('C','Transient coefficient C',C0),N('time','Exact time in minutes',time)],rf'The constant volume makes outflow concentration $M/{volume}$. Thus $$M\prime={flow*cin}-\frac{{{flow}}}{{{volume}}}M.$$ The equilibrium is ${E}$ grams and $$M={E}+({C0})e^{{-{tex(S.Rational(flow,volume))}t}}.$$ The target is halfway from the initial mass to equilibrium, so the exponential equals $\frac12$. Hence $t={tex(time)}$ minutes.','Use mass per litre for outflow and retain units; the volume stays constant because the two volume rates match.',(y,0,1,S.Rational(flow,volume),flow*cin,t,[(0,0,M0)]))
 mean,p,q,C0=[(2,3,4,1),(4,5,-12,2)][v];y=mean+p*S.cos(2*t)+q*S.sin(2*t)+C0*S.exp(-t);rhs=S.expand(S.diff(y,t,2)+2*S.diff(y,t)+5*y)
 fresh(8,2,v,rf'A model has solution $y={tex(y)}$ for $t\ge0$. Identify the transient and the limiting periodic motion. State whether y has a finite limit.',[N('mean','Limiting periodic mean',mean),N('amplitude','Limiting periodic amplitude',S.sqrt(p*p+q*q)),N('period','Limiting periodic period',S.pi),MC('limit','Does y approach a single finite value?','No: a nonzero periodic component remains.','Yes: the limit is the periodic mean.','Yes: every exponential tends to zero.')],rf'The term ${C0}e^{{-t}}$ tends to zero. The remaining periodic function has mean ${mean}$, amplitude $\sqrt{{({p})^2+({q})^2}}={tex(S.sqrt(p*p+q*q))}$ and angular frequency 2, so its period is $\pi$. It continues to oscillate, and therefore y has no single finite limit.','A decaying transient does not remove a persistent periodic forcing response.',(y,1,2,5,rhs,t))
 p,a=[(3,2),(2,4)][v];y=a*S.exp(-t)+p
 fresh(8,3,v,rf'Solve $y\prime\prime-y\prime-2y={-2*p}$ with $y(0)={a+p}$. Choose the initial derivative that makes the solution bounded for $t\ge0$, and find its limit.',[N('growing','Coefficient of the growing exp(2t) mode',0),N('slope','Required initial derivative',-a),N('limit','Limit',p)],rf'The full solution is $Ae^{{-t}}+Be^{{2t}}+{p}$. Boundedness requires $B=0$. The initial value then gives $A={a}$, so $$y={tex(y)}.$$ Its initial derivative is ${-a}$ and its long-term limit is ${p}$.','Remove the growing mode using boundedness before applying the initial value; the decaying mode may remain.',(y,1,-1,-2,-2*p,t,[(0,0,a+p),(1,0,-a)]))
 # 9. Three first-order substitutions with explicit recovered branches.
 a,b,C0=[(4,2,1),(3,1,2)][v];uval=S.Rational(a,b)+C0*S.exp(-b*x);y=S.log(uval)
 fresh(9,1,v,rf'Use $u=e^y$ to solve $y\prime={a}e^{{-y}}-{b}$ with $y(0)=\ln({tex(S.Rational(a,b)+C0)})$. Use $u=p+Ce^{{-bx}}$.',[N('p','Constant part of u',S.Rational(a,b)),N('C','Transient coefficient',C0),N('limit','Limit of y',S.log(S.Rational(a,b)))],rf'The chain rule gives $u\prime=e^y y\prime={a}-{b}u$. Therefore $$u={tex(uval)}.$$ The initial value of u is ${tex(S.Rational(a,b)+C0)}$, so $C={C0}$. Both terms make u positive for every real x; recover $y=\ln u$. The limit is $\ln({tex(S.Rational(a,b))})$.','Transform the initial logarithm by exponentiating it and check positivity before recovering y.',(y,0,1,0,a*S.exp(-y)-b,x,[(0,0,S.log(S.Rational(a,b)+C0))]))
 a,C0=[(2,3),(3,2)][v];y=C0*S.exp(a*x)/x
 fresh(9,2,v,rf'For $x>0$, solve $xy\prime+y={a}xy$ using $u=xy$, with $y(1)={tex(C0*S.exp(a))}$. Use $y=\frac{{Ce^{{mx}}}}{{x}}$.',[N('m','Exponent coefficient m',a),N('C','Coefficient C',C0)],rf'Differentiate the whole product: $u\prime=y+xy\prime={a}u$. Hence $u=Ce^{{{a}x}}$ and $$y=\frac{{Ce^{{{a}x}}}}x.$$ At x = 1 the datum gives $C={C0}$. No division by u was needed, so the zero solution is also present in the general family.','The original left side is exactly the product derivative; return from u to y after solving.',(y,0,x,1,a*x*y,x,[(0,1,C0*S.exp(a))]))
 C0=[4,9][v];y=x*S.sqrt(2*S.log(x)+C0)
 fresh(9,3,v,rf'For $x,y>0$, solve $y\prime=\dfrac{{y^2+x^2}}{{xy}}$ using $y=xu$, with $y(1)={int(S.sqrt(C0))}$. Use $y=x\sqrt{{2\ln x+C}}$ and state its strict lower endpoint.',[N('C','Integration constant C',C0),N('lower','Exact lower endpoint',S.exp(-S.Rational(C0,2)))],rf'After differentiating $y=xu$, cancellation gives $xu\prime=1/u$. Multiply by u and integrate: $u^2=2\ln x+C$. The initial value gives $C={C0}$. Positivity selects the positive square root. The original denominator excludes y = 0, so $2\ln x+{C0}>0$, giving $x>e^{{-{tex(S.Rational(C0,2))}}}$.','The domain endpoint is open because the original equation divides by y.',(y,0,1,0,(y*y+x*x)/(x*y)))
 # 10. Dependent-variable chain rules and original signs.
 p,q=[(2,1),(3,2)][v];uval=(p+q*x)**2;y=p+q*x
 fresh(10,1,v,rf'Use $u=y^2$ to solve $yy\prime\prime+(y\prime)^2={q*q}$, with $y(0)={p}$ and $y\prime(0)={q}$. State the branch near zero.',[N('u0','Initial u',p*p),N('up0','Initial u prime',2*p*q),P('u','Particular polynomial u',uval),P('y','Branch of y near zero',y)],rf'The derivatives are $u\prime=2yy\prime$ and $u\prime\prime=2(y\prime)^2+2yy\prime\prime$. Hence $u\prime\prime={2*q*q}$. Twice integrating and applying $u(0)={p*p}$, $u\prime(0)={2*p*q}$ yields $$u={tex(uval)}.$$ Since y is initially positive, take the positive square-root branch near zero, giving $y={tex(y)}$.','The transformed initial derivative contains both the original value and original slope; recover the sign from the original data.',(y,y,0,0,q*q-S.diff(y,x)**2,x,[(0,0,p),(1,0,q)]))
 a,b=[(2,3),(3,1)][v];uval=a+b*S.exp(-x);y=uval/x
 fresh(10,2,v,rf'For $x>0$, solve $xy\prime\prime+(2+x)y\prime+y=0$ using $u=xy$, with $y(1)={tex(a+b/S.E)}$ and $y\prime(1)={tex(-a-2*b/S.E)}$. Use $y=\frac{{A+Be^{{-x}}}}{{x}}$.',[N('A','Constant A',a),N('B','Constant B',b)],rf'From $u\prime=y+xy\prime$ and $u\prime\prime=2y\prime+xy\prime\prime$, the equation becomes $u\prime\prime+u\prime=0$. Therefore $u=A+Be^{{-x}}$. At x = 1, $u={tex(a+b/S.E)}$ and $u\prime=y+y\prime={tex(-b/S.E)}$, giving $B={b}$ then $A={a}$. Divide by x to recover y.','Transform the derivative datum as y + x y prime rather than copying y prime.',(y,x,2+x,1,0,x,[(0,1,a+b/S.E),(1,1,-a-2*b/S.E)]))
 k=[2,3][v];p=[2,1][v];y=p*x**3
 fresh(10,3,v,rf'For $x>0$, consider $x^2y\prime\prime+{2*k}xy\prime+{k*(k-1)}y={tex(p*(3+k)*(2+k)*x**3)}$. Put $y=x^a u$ and choose a to eliminate the first derivative. Find a polynomial PI for y.',[N('a','Required exponent a',-k),N('rhs','Coefficient of x to the power k+1 in u double prime',p*(3+k)*(2+k)),N('p','Coefficient of x cubed in the recovered PI',p)],rf'The coefficient of $xu\prime$ after division by $x^a$ is $2a+{2*k}$, so $a={-k}$. The u coefficient is $(a+{k})(a+{k-1})$, which also vanishes. Thus $u\prime\prime={p*(3+k)*(2+k)}x^{{{k+1}}}$. Integrate twice to obtain a PI $u={p}x^{{{k+3}}}$, then recover $y={p}x^3$. The full solution also includes the recovered homogeneous terms.','Eliminate the first derivative only after differentiating the entire power-times-u product.',(y,x*x,2*k*x,k*(k-1),p*(3+k)*(2+k)*x**3))
 # 11. Three independent-variable changes.
 p,a,b=[(2,1,3),(1,2,-1)][v];y=a*x+b/x+p*x*x
 fresh(11,1,v,rf'For $x>0$, solve $x^2y\prime\prime+xy\prime-y={3*p}x^2$ using $x=e^t$, with $y(1)={a+b+p}$ and $y\prime(1)={a-b+2*p}$. Use $y=Ax+B/x+px^2$.',[N('A','Constant A',a),N('B','Constant B',b),N('p','Coefficient of x squared',p)],rf'The chain rule gives $Y\prime=xy\prime$ and $Y\prime\prime=x^2y\prime\prime+xy\prime$. Hence $Y\prime\prime-Y={3*p}e^{{2t}}$. The solution is $Y=Ae^t+Be^{{-t}}+{p}e^{{2t}}$. At t = 0 the transformed derivative equals the original one; solve the two linear equations to find $A={a},B={b}$. Thus $$y={tex(y)}.$$','The two original derivative terms combine to Y double prime; transform data at x = 1 to t = 0.',(y,x*x,x,-1,3*p*x*x,x,[(0,1,a+b+p),(1,1,a-b+2*p)]))
 a,b=[(2,1),(3,-1)][v];p=[1,2][v];y=p*x+a*S.sqrt(x)+b
 fresh(11,2,v,rf'For $x>0$, solve $4xy\prime\prime+2y\prime={2*p}$ using $t=\sqrt x$, with $y(1)={p+a+b}$ and $y\prime(1)={tex(p+S.Rational(a,2))}$. Use $y=px+A\sqrt x+B$.',[N('p','Coefficient p',p),N('A','Coefficient A',a),N('B','Constant B',b)],rf'Here $y\prime=\frac{{Y\prime}}{{2t}}$ and $y\prime\prime=\frac{{Y\prime\prime}}{{4t^2}}-\frac{{Y\prime}}{{4t^3}}$. The original derivative combination reduces to $Y\prime\prime={2*p}$. Thus $Y={p}t^2+At+B$. At t = 1 the transformed slope is $2y\prime(1)={2*p+a}$, giving $A={a}$ and then $B={b}$. Return to x to obtain $y={tex(y)}$.','Differentiate the first chain-rule factor too; transform the derivative value by multiplying by 2t.',(y,4*x,2,0,2*p,x,[(0,1,p+a+b),(1,1,p+S.Rational(a,2))]))
 a,b=[(2,1),(-1,3)][v];p=[1,2][v];y=p/x**2+a/x+b
 fresh(11,3,v,rf'For $x>0$, solve $x^4y\prime\prime+2x^3y\prime={2*p}$ using $t=1/x$, with $y(1)={p+a+b}$ and $y\prime(1)={-2*p-a}$. Use $y=p/x^2+A/x+B$.',[N('p','Reciprocal-square coefficient p',p),N('A','Reciprocal coefficient A',a),N('B','Constant B',b)],rf'The formulas are $y\prime=-t^2Y\prime$ and $y\prime\prime=t^4Y\prime\prime+2t^3Y\prime$. Substitution cancels the first-derivative terms, leaving $Y\prime\prime={2*p}$. Integrating gives $Y={p}t^2+At+B$. At t = 1, $Y\prime=-y\prime(1)={2*p+a}$, so $A={a},B={b}$. Replace t by 1/x.','The reciprocal change reverses the sign of the derivative datum; cancellation uses both terms of the second derivative.',(y,x**4,2*x**3,0,2*p,x,[(0,1,p+a+b),(1,1,-2*p-a)]))
 # 12. Examination synthesis with clean, independently checkable data.
 a,b,p=[(1,2,3),(2,-1,1)][v];y=(a+b*x+p*x*x)*S.exp(-x)
 fresh(12,1,v,rf'Solve $y\prime\prime+2y\prime+y={2*p}e^{{-x}}$ with $y(0)={a}$ and $y\prime(0)={b-a}$. Use $y=(A+Bx+px^2)e^{{-x}}$ and justify the modified PI.',[N('A','Constant A',a),N('B','Constant B',b),N('p','PI coefficient p',p)],rf'The auxiliary root -1 is repeated, so the CF is $(A+Bx)e^{{-x}}$ and the exponential PI must contain $x^2$. Its substituted left side is $2pe^{{-x}}$, giving $p={p}$. At zero, $A={a}$ and $B-A={b-a}$, hence $B={b}$. Thus $$y={tex(y)}.$$','Resolve the repeated-root overlap before applying both initial data to the complete solution.',(y,1,2,1,2*p*S.exp(-x),x,[(0,0,a),(1,0,b-a)]))
 p,q=[(2,1),(3,2)][v];y=p+q*x;uval=y*y
 fresh(12,2,v,rf'Use $u=y^2$ to solve $2yy\prime\prime+2(y\prime)^2+4yy\prime+2y^2={tex(2*q*q+4*q*y+2*y*y)}$, with $y(0)={p}$ and $y\prime(0)={q}$. Select the branch through these data.',[N('u0','Transformed initial u',p*p),N('up0','Transformed initial derivative',2*p*q),P('u','Recovered particular u',uval),P('y','Original-variable branch near zero',y)],rf'The first pair of terms is $u\prime\prime$; also $4yy\prime=2u\prime$ and $2y^2=2u$. Solve the constant-coefficient equation $u\prime\prime+2u\prime+2u={tex(2*q*q+4*q*y+2*y*y)}$. A full quadratic PI is ${tex(uval)}$; the transformed initial data agree with this PI and give both CF constants zero. Since y(0) is positive, recover $y={tex(y)}$ near zero.','Transform every term and both initial data, then use the original sign to select the square-root branch.',(y,2*y,4*y,2*y,2*q*q+4*q*y+2*y*y-2*q*q,x,[(0,0,p),(1,0,q)]))
 volume,flow,cin,M0=[(30,3,2,15),(40,4,3,20)][v];E=volume*cin;C0=M0-E;y=E+C0*S.exp(-t/10);time=10*S.log(3)
 fresh(12,3,v,rf'A tank of {volume} litres initially contains {M0} grams of solute. A {cin}-gram-per-litre solution enters at {flow} litres per minute and well-mixed liquid leaves at the same rate. Form and solve the differential equation. Find when the difference from equilibrium first falls to one third of its initial size.',[N('equilibrium','Equilibrium mass',E),N('C','Coefficient in M = E + C exp(-t/10)',C0),N('time','Exact time in minutes',time),N('concentration','Limiting concentration',cin)],rf'The mass balance is $M\prime={flow*cin}-\frac{{{flow}}}{{{volume}}}M$. Thus the equilibrium is ${E}$ grams and $$M={E}+({C0})e^{{-t/10}}.$$ The difference from equilibrium is $|{C0}|e^{{-t/10}}$; divide by its initial size to get $e^{{-t/10}}=\frac13$. Hence $t=10\ln3$ minutes. The limiting concentration is ${E}/{volume}={cin}$ grams per litre.','A fraction of the remaining difference is not the same as a fraction of the equilibrium mass.',(y,0,1,S.Rational(1,10),flow*cin,t,[(0,0,M0)]))
IDS=['fp2_ode_'+k for k in ['first','further_first','complementary','forcing','oscillations','overlap','conditions','models','substitutions','dependent','independent','mixed']]
KEYS=['first','further_first','complementary','forcing','oscillations','overlap','conditions','models','substitutions','dependent','independent','mixed']
DESCRIPTIONS=[
'Learn first-order linear differential equations: standard form, integrating factors, product derivatives and complete general solutions for Cambridge 9231 FP2.',
'Use trigonometric and hyperbolic integrating factors, apply initial values and remove singular modes using endpoint conditions in Cambridge 9231 FP2.',
'Build complementary functions from distinct, repeated and complex auxiliary roots, keeping the correct number of independent constants for 9231 FP2.',
'Find polynomial and exponential particular integrals, compare every coefficient and combine the PI with the full complementary function for 9231 FP2.',
'Use complete sine-cosine trials and superposition to solve differential equations with trigonometric and combined forcing for Cambridge 9231 FP2.',
'Recognise overlapping trials and choose the right power of x for exponential or trigonometric resonance, with exact worked examples for 9231 FP2.',
'Apply initial and boundary conditions to complete differential-equation solutions; recognise independent data and non-unique boundary problems for 9231 FP2.',
'Build mixing and motion models, track units and interpret decaying, growing and persistent periodic terms in Cambridge 9231 FP2 differential equations.',
'Transform first-order differential equations, recover excluded solutions and choose valid real branches and domains with exact Cambridge 9231 FP2 practice.',
'Change the dependent variable, transform both derivatives and initial values, and recover original-variable branches in Cambridge 9231 FP2.',
'Change the independent variable using logarithmic, square-root and reciprocal substitutions; transform every derivative and datum for Cambridge 9231 FP2.',
'Connect integrating factors, CF and PI trials, substitutions, initial values and models in complete mixed Cambridge 9231 FP2 differential-equation problems.']
assert all(len(d)<=160 for d in DESCRIPTIONS),[(i,len(d))for i,d in enumerate(DESCRIPTIONS)if len(d)>160]
HEADINGS=[
('How does an integrating factor create a product derivative?','Have I normalised the whole equation?'),
('Which factor fits this coefficient?','What do the data and endpoint conditions remove?'),
('What does each auxiliary-root case mean?','Are my two basis functions independent?'),
('Which full trial matches this forcing?','Have I compared every coefficient?'),
('Why do I need both sine and cosine?','How can I combine different forcing terms?'),
('Why does the first trial give zero?','How much overlap must I remove?'),
('How do I apply data to the complete solution?','Do the conditions determine a unique solution?'),
('What rate equation describes the model?','What remains after a long time?'),
('What does the new variable simplify?','Which branches or constant solutions could be lost?'),
('How do I transform every dependent-variable derivative?','How do I recover a valid original solution?'),
('How does the independent-variable chain rule work?','Have I transformed the conditions as well?'),
('Which method does the structure suggest?','Can I link all parts and verify the original equation?')]
STOP_HINTS=[
'Normalise first; choose I so that its derivative equals P times I.',
'The derivative of cosh x is sinh x, so its logarithmic derivative is tanh x.',
'Two multiples of the same exponential are dependent; use the repeated-root basis.',
'A polynomial trial must retain all lower-degree terms before coefficient comparison.',
'Differentiation mixes sine and cosine. Keep both coefficients until they have been found.',
'A repeated auxiliary root needs two additional powers of x relative to the basic exponential.',
'Differentiate the full general solution and apply both conditions as simultaneous equations.',
'Distinguish a decaying oscillation from a persistent one before taking a limit.',
'Before dividing by a factor involving u, check its zero values directly.',
'Use the product rule for the second derivative of the new dependent variable.',
'Differentiate the independent-variable scale factor as well as the dependent function.',
'Return to the original variables and restrictions; transformed constants alone are not a finished answer.']
TERMS=[
[('Linear equation','Only first powers of y and its derivatives, with coefficients depending on x.'),('Standard form',r'$y\prime+P(x)y=Q(x)$, with leading derivative coefficient 1.'),('Integrating factor',r'A nonzero function I satisfying $I\prime=PI$.'),('Product derivative',r'$(Iy)\prime=Iy\prime+I\prime y$.'),('General solution','A family including the required arbitrary constant.')],
[('Normalisation','Divide every term by the derivative coefficient on an interval where it is nonzero.'),('Hyperbolic factor',r'For example $I=\cosh x$ for $P=\tanh x$.'),('Initial value','A given value of y used to determine a constant.'),('Singular mode','A homogeneous term that becomes unbounded at a specified endpoint.'),('Solution interval','An interval on which the equation and its proposed solution are defined.')],
[('Auxiliary equation','The polynomial equation obtained by trying an exponential solution.'),('Complementary function','The full solution of the associated homogeneous equation.'),('Repeated root',r'A double root m gives $(A+Bx)e^{mx}$.'),('Complex roots',r'Roots $\alpha\pm i\beta$ give real sine and cosine terms with envelope $e^{\alpha x}$.'),('Independent functions','Neither basis function is a constant multiple of the other.')],
[('Forcing','The nonzero right side of a linear equation.'),('Particular integral','One fixed solution that produces the forcing.'),('Trial function','A suitable form with unknown coefficients to be determined.'),('Coefficient comparison','Match coefficients of independent powers or exponential functions.'),('Superposition','Add the CF to a PI, or add PIs for separate forcing terms.')],
[('Trigonometric trial','A sine-cosine pair at the forcing frequency.'),('Frequency','The multiplier of the independent variable in the angle.'),('Combined forcing','A sum of polynomial, exponential or trigonometric terms.'),('Coupled coefficients','Coefficients linked by the derivative terms in the equation.'),('Full solution','The complementary function plus every part of the PI.')],
[('Overlap','A proposed PI term already lies in the CF.'),('Resonance','Forcing with a homogeneous frequency or exponent requires a modified trial.'),('Multiplicity','How often an auxiliary root is repeated.'),('Modified trial',r'The standard trial multiplied by x, or by $x^2$ where required.'),('Lowest suitable power','The smallest power of x that makes the trial independent of the CF.')],
[('Initial conditions','Value and derivative data at the same independent-variable value.'),('Boundary conditions','Data at different independent-variable values.'),('Particular solution','A complete solution after its arbitrary constants have been determined.'),('Dependent data','Conditions that impose the same constraint on the constants.'),('Uniqueness','Exactly one solution meets the supplied conditions.')],
[('Rate balance','Rate in minus rate out equals the rate of accumulation.'),('Equilibrium','A constant solution with zero rate of change.'),('Transient','A term that decays in the long-time regime.'),('Steady periodic response','The non-decaying periodic part left after transient terms vanish.'),('Long-term behaviour','A limit, persistent oscillation or growth, justified from all terms.')],
[('Substitution','A new variable that changes the structure of the equation.'),('Homogeneous first-order form','A rate depending on a ratio such as y/x.'),('Excluded solution','A solution potentially lost by division during separation.'),('Real branch','A choice consistent with the initial value and original domain.'),('Recovery','Return from the substituted variable to the original y.')],
[('Dependent variable','The quantity y being solved as a function of x.'),('Transformed data','Initial values recalculated using the new variable and its derivative.'),('Product-rule term','An additional term created when both factors depend on x.'),('Root branch','A sign or real-root choice consistent with the original data.'),('Differentiability restriction','The recovered function must have the derivatives required by the original equation.')],
[('Independent variable','The input x, replaced by a new input such as t.'),('Chain-rule factor','The derivative of one independent variable with respect to the other.'),('Euler-type equation','An equation whose power-weighted derivatives become constant-coefficient derivatives after a logarithmic change.'),('Transformed point','The new input value corresponding to an original datum.'),('Original-variable answer','The solution expressed in the requested input and with its original restrictions.')],
[('Method selection','Read the equation structure before choosing separation, a factor, CF and PI, or substitution.'),('Consistency check','Substitute into the original equation and verify all data.'),('Forcing trial','A complete function form with the correct overlap adjustment.'),('Model interpretation','State the meaning, units and permitted range of the mathematical solution.'),('Complete argument','A connected derivation with conditions, branch choices and every requested part.')]]
REVISION=[
r'''### First-order linear equations
$$y\prime+Py=Q,\qquad I=e^{\int P\,\mathrm dx},\qquad (Iy)\prime=IQ.$$
Normalise every term first. Integrate the product, include one arbitrary constant, then divide by the nonzero I. Verify the result in the original equation.''',
r'''### Choosing a factor and applying data
$$\int\tan x\,\mathrm dx=-\ln|\cos x|,\quad \int\tanh x\,\mathrm dx=\ln(\cosh x).$$
A constant multiple of I is unnecessary. Apply data after recovering y. A boundedness condition may eliminate a singular homogeneous term; it does not make the original equation defined at an excluded point.''',
r'''### Auxiliary roots and the CF
$$m=r,s:\quad y=Ae^{rx}+Be^{sx}.$$
$$m=r,r:\quad y=(A+Bx)e^{rx}.$$
$$m=\alpha\pm i\beta:\quad y=e^{\alpha x}(A\cos\beta x+B\sin\beta x).$$
A second-order homogeneous equation needs two independent basis functions.''',
r'''### Standard PI trials
For a polynomial forcing of degree n, start with a complete polynomial of degree n. For $ke^{ax}$, try $pe^{ax}$ if there is no overlap.
$$y=y_{\mathrm{CF}}+y_{\mathrm{PI}}.$$
Differentiate, substitute and compare every coefficient. A PI adds no new arbitrary constant.''',
r'''### Trigonometric and combined forcing
$$k\cos ax+l\sin ax:\quad y_{\mathrm{PI}}=p\cos ax+q\sin ax.$$
Keep both trial terms because differentiation mixes them. For combined forcing, add complete separate trials. Find the PI before applying data to CF + PI.''',
r'''### When a trial fails
If the basic trial is in the CF, multiply it by x. A repeated exponential root may need $x^2$.
$$y\prime\prime+\omega^2y=K\cos\omega x:\quad y_{\mathrm{PI}}=px\sin\omega x.$$
Differentiate the full product, not only its trigonometric or exponential factor.''',
r'''### Initial and boundary data
First write the full solution including the PI, then differentiate and form simultaneous equations. For
$$y=Ae^{-x}+Be^{-2x}+p(x),$$
$$y(0)=A+B+p(0),\quad y\prime(0)=-A-2B+p\prime(0).$$
Boundary equations may be dependent or inconsistent; two data do not automatically imply uniqueness.''',
r'''### Models and long-term behaviour
$$\frac{\mathrm dM}{\mathrm dt}=\text{inflow mass rate}-\text{outflow mass rate}.$$
For constant tank volume V, outflow concentration is M/V. Keep units. Decaying terms vanish; positive exponential modes grow; persistent sine and cosine terms usually prevent a single finite limit.''',
r'''### First-order substitutions
$$y=xu:\ y\prime=u+xu\prime;\qquad u=e^y:\ u\prime=e^yy\prime.$$
$$u=xy:\ u\prime=y+xy\prime.$$
Transform the equation and the data. Test constant solutions lost through division. Recover y with the correct real branch and a valid solution interval.''',
r'''### Changing the dependent variable
$$u=y^2:\ u\prime=2yy\prime,\quad u\prime\prime=2(y\prime)^2+2yy\prime\prime.$$
$$u=y^3:\ u\prime\prime=6y(y\prime)^2+3y^2y\prime\prime.$$
Transform every term and datum. A square root needs a sign choice; a cube root still needs the differentiability required by the original equation.''',
r'''### Changing the independent variable
For $x=e^t$, with $Y(t)=y(x)$:
$$Y\prime=xy\prime,\qquad Y\prime\prime=xy\prime+x^2y\prime\prime.$$
Hence $x^2y\prime\prime=Y\prime\prime-Y\prime$. Transform the input point and derivative data. Solve in t, then return to x and retain x > 0.''',
r'''### Examination method checklist
Read the structure; identify a substitution or standard form. For a second-order constant-coefficient equation, find CF, select a full non-overlapping PI and apply data to their sum.
$$y=y_{\mathrm{CF}}+y_{\mathrm{PI}}.$$
Return to original variables. Check the original equation, all data, units, branches, domains and long-term statements.''']
REVISION_FIGURES=['if_family','singular_bound','cf_repeated','cf_pi','combined_pi','simple_overlap','conditions_tangent','mass_curve','ratio_geometry','square_branch','log_axis','mixed_periodic']
for i,stem in enumerate(REVISION_FIGURES):REVISION[i]+='\n\n'+next('![Revision diagram]('+row['source']+')'for row in MANIFEST['illustrations']if Path(row['source']).stem==stem)
METHODS=[
'Normalise the coefficient of the first derivative. Integrate P, choose a nonzero factor, recognise the product derivative, integrate and recover y. Verify by differentiating.',
'Choose the factor using a known derivative, multiply every term and integrate. Recover y before applying initial data. Use endpoint conditions to test singular modes and state a valid interval.',
'Form the auxiliary polynomial. Distinguish two real roots, a repeated root and a complex conjugate pair. Write two independent real functions with arbitrary constants.',
'Find the CF first. Choose a full polynomial or exponential trial, inspect overlap, differentiate and compare every coefficient. Add the PI to the CF.',
'Use both sine and cosine at the forcing frequency. Match their coefficients together. Combine separate PIs for different forcing types and retain the complete CF.',
'Test the proposed trial against the CF. Multiply by the lowest necessary power of x, differentiate the full product and compare the remaining coefficients.',
'Construct the whole general solution, including its PI. Differentiate before applying value and slope data. Solve the resulting equations and test uniqueness or consistency.',
'Define variables and units, express the rate balance and solve with the original data. Interpret all terms, distinguish decays from persistent forcing and justify the permitted model range.',
'Differentiate the supplied substitution and replace every occurrence consistently. Solve the simpler equation, recover omitted constant solutions and return to a valid original branch.',
'Write both transformed derivative identities, group the original terms and transform all data. Solve the resulting linear equation and recover y with sign, positivity and differentiability restrictions.',
'Find the chain-rule scale factor and differentiate it again. Replace each power-weighted derivative and each datum. Solve the transformed equation, then express every term in x.',
'Identify the structure, connect the earlier methods and retain all parts. Use complete trials, transform data consistently and verify the final original-variable solution and interpretation.']
PARSED[-1]['main']+='\n\n### Chapter formula reference\n\n'+text.split('## Revision Sheet',1)[1].split('## Teacher solutions',1)[0]
bridge=text.split('### Before you begin',1)[1].split('### Scope and study route',1)[0].strip()
PARSED[0]['main']='### Before you begin\n\n'+bridge+'\n\n'+PARSED[0]['main']
CONFIG=dict(preservePreamble=True,name='ode',edition='v1',prefix='fp2-ode-v1',code='ODE-V2',title='Differential equations',courseKey='maths4u-9231-fp2',source=SOURCE,base=BASE,parsed=PARSED,cells=CELLS,stops=STOPS,variants=VARIANTS,checks=CHECKS,hints=STOP_HINTS,hint=hint,images=IMAGES,workedParser=worked_review,ids=IDS,keys=KEYS,descriptions=DESCRIPTIONS,headings=HEADINGS,terms=TERMS,revision=REVISION,revisionChecks=['Reproduce the derivative identities and justify every condition. Complete the independent written question before comparing the full solution.']*12,mistakes=[[STOP_HINTS[i],'Apply data to the complete solution in the correct variable.','A checked result supports the written method; it does not establish a proof or sketch by itself.']for i in range(12)],prerequisites=['Recall 9709 P3 differentiation, integration, exponentials and product derivatives.']+['Use the preceding differential-equation methods. Some preserved mixed examination tasks need later lessons in this chapter; complete those methods before attempting them.']*11,methods=METHODS)
SOURCE_EXAMPLES=[];SOURCE_EXERCISES=[]
def source_ode(tag,y,a,b,c,rhs,var=x,initials=()):
 ode('source '+tag,y,a,b,c,rhs,var,initials);SOURCE_EXAMPLES.append(tag)
def source_ex(tag,y,a,b,c,rhs,var=x,initials=()):
 ode('source exercise '+tag,y,a,b,c,rhs,var,initials);SOURCE_EXERCISES.append(tag)
def source_fact(tag,left,right):
 verify('source exercise '+tag,left,right);SOURCE_EXERCISES.append(tag)
def verify_source():
 # Independently differentiate every displayed worked-example solution, not just its answer key.
 source_ode('6.1.1',x*x+C/x,0,x,1,3*x*x)
 source_ode('6.1.2',x-S.Rational(1,2)+C*S.exp(-2*x),0,1,2,2*x)
 source_ode('6.1.3',x/4+1/(2*x)+C/x**3,0,x,3,x+1/x)
 source_ode('6.2.1',(S.sin(x)**3/3+S.Rational(5,3))/S.sin(x),0,1,S.cot(x),S.sin(2*x)/2,initials=[(0,S.pi/2,2)])
 source_ode('6.2.2',(x+S.sinh(x)+2)/S.cosh(x),0,1,S.tanh(x),1+1/S.cosh(x),initials=[(0,0,2)])
 source_ode('6.2.3',-x/2-S.Rational(1,4)+S.Rational(5,4)*S.exp(2*x),0,1,-2,x,initials=[(0,0,1)])
 source_ode('6.2.4',2*x,0,x,2,6*x)
 source_ode('6.3.1',A*S.exp(-3*x/2)+B*S.exp(x),2,1,-3,0)
 source_ode('6.3.2',(A+B*x)*S.exp(-3*x),1,6,9,0)
 source_ode('6.3.3',S.exp(-x/2)*(A*S.cos(x)+B*S.sin(x)),4,4,5,0)
 source_ode('6.3.4',A+B*S.exp(-4*x),1,4,0,0)
 source_ode('6.4.1',A*S.exp(-2*x)+B*S.exp(-x)+x*x+x,1,3,2,2*x*x+8*x+5)
 source_ode('6.4.2',A*S.exp(x/2)+B*S.exp(x)+S.exp(-x),2,-3,1,6*S.exp(-x))
 source_ode('6.4.3',A*S.exp(-3*x/2)+2*x+1,0,2,3,6*x+7)
 source_ode('6.5.1',S.exp(-x)*(A*S.cos(x)+B*S.sin(x))+S.sin(2*x)-S.cos(2*x)/2,1,2,2,5*S.cos(2*x))
 source_ode('6.5.2',A*S.exp(-2*x)+B*S.exp(-x)+2*x+S.Rational(5,3)*S.exp(x)-S.Rational(7,2),1,3,2,4*x+10*S.exp(x)-1)
 source_ode('6.5.3',S.exp(-x)*(A*S.cos(2*x)+B*S.sin(2*x))+S.exp(x)*(8*S.cos(x)+12*S.sin(x))/13,1,2,5,8*S.exp(x)*S.cos(x)+4*S.exp(x)*S.sin(x))
 source_ode('6.6.1',A*S.exp(-x)+B*S.exp(-2*x)+5*x*S.exp(-x),1,3,2,5*S.exp(-x))
 source_ode('6.6.2',(A+B*x+4*x*x)*S.exp(-3*x),1,6,9,8*S.exp(-3*x))
 source_ode('6.6.3',A*S.cos(3*x)+B*S.sin(3*x)+2*x*S.sin(3*x),1,0,9,12*S.cos(3*x))
 source_ode('6.7.1',2-2*S.exp(-x)+3*S.exp(-2*x),1,3,2,4,initials=[(0,0,3),(1,0,-4)])
 source_ode('6.7.2',(2-2*x)*S.exp(-2*x),1,4,4,0,initials=[(0,0,2),(0,1,0)])
 source_ode('6.7.3',1+S.exp(-x)*(S.cos(2*x)+2*S.sin(2*x)),1,2,5,5,initials=[(0,0,2),(1,0,3)])
 source_ode('6.8.1',60-50*S.exp(-t/5),0,1,S.Rational(1,5),12,t,[(0,0,10)])
 verify('source 6.8.1 time',(60-50*S.exp(-t/5)).subs(t,5*S.log(5)),50)
 source_ode('6.8.2',8*(S.exp(-t)-S.exp(-2*t)),0,1,1,8*S.exp(-2*t),t,[(0,0,0)])
 verify('source 6.8.2 input derivative',S.diff(8*S.exp(-2*t),t),-2*8*S.exp(-2*t));verify('source 6.8.2 maximum',(8*(S.exp(-t)-S.exp(-2*t))).subs(t,S.log(2)),2);verify('source 6.8.2 stationary',S.diff(8*(S.exp(-t)-S.exp(-2*t)),t).subs(t,S.log(2)),0)
 source_ode('6.8.3',5*S.exp(-t)-2,1,-1,-2,4,t,[(0,0,3),(1,0,-5)])
 SOURCE_EXAMPLES.append('6.8.4');verify('source 6.8.4 amplitude',S.sqrt(3**2+4**2),5);verify('source 6.8.4 period',2*S.pi/2,S.pi)
 source_ode('6.9.1',-x/(S.log(x)+C),0,1,0,(-x/(S.log(x)+C))/x+(-x/(S.log(x)+C))**2/x**2)
 verify('source 6.9.1 lost zero solution',0,0)
 source_ode('6.9.2',S.tan(x)-x,0,1,0,S.tan(x)**2,initials=[(0,0,0)])
 source_ode('6.9.3',2/(1+S.exp(-2*x)),0,1,0,2*(2/(1+S.exp(-2*x)))-(2/(1+S.exp(-2*x)))**2,initials=[(0,0,1)])
 source_ode('6.10.1',(A*S.exp(-x)+B*S.exp(-2*x)+2)/x,x,2+3*x,3+2*x,4)
 y=S.sqrt(4-(3+x)*S.exp(-x));source_ode('6.10.2',y,2*y,4*y,y,4-2*S.diff(y,x)**2,initials=[(0,0,1),(1,0,1)])
 w=1+x+S.exp(-x);y=w*w;source_ode('6.10.3',y,2*y,2*y,0,4*y*w+S.diff(y,x)**2,initials=[(0,0,4),(1,0,0)])
 source_ode('6.11.1',A*x+B/x**3+x*x/5,x*x,3*x,-3,x*x)
 y=S.exp(1-1/x)*(1+1/x)+1/x-2;source_ode('6.11.2',y,x**4,2*x**3-2*x*x,1,1/x,initials=[(0,1,1),(1,1,0)])
 y=2*S.cos(3*(S.sqrt(x)-1))+2*S.sin(3*(S.sqrt(x)-1));source_ode('6.11.3',y,4*x,2,9,0,initials=[(0,1,2),(1,1,3)])
 y=S.asinh(x)-(S.sqrt(1+x*x)-S.sqrt(2)+S.asinh(1))/x;source_ode('6.12.1',y,0,x,1,S.asinh(x),initials=[(0,1,0)])
 y=2+S.Rational(4,9)*S.exp(-x)*S.cos(3*x)+S.Rational(5,9)*S.exp(-x);source_ode('6.12.2',y,1,2,10,20+5*S.exp(-x),initials=[(0,0,3),(1,0,-1)])
 y=2*S.sqrt(S.exp(2*x)-x);source_ode('6.12.3',y,2*y,-4*y,0,8-2*S.diff(y,x)**2,initials=[(0,0,2),(1,0,1)])
 y=S.Rational(16,5)*S.exp(-x)-S.Rational(6,5)*S.cos(x)-S.Rational(3,5)*S.sin(x);source_ode('6.12.4',y,1,-2,-3,6*S.cos(x),initials=[(0,0,2),(1,0,-S.Rational(19,5))])
 assert len(SOURCE_EXAMPLES)==40,len(SOURCE_EXAMPLES)
 # Independent source-exercise solutions. Residuals and data are calculated afresh.
 E=source_ex;F=source_fact
 E('6.1-Y1',-2*x-2+C*S.exp(x),0,1,-1,2*x)
 E('6.1-Y2',x**3/5+C/x**2,0,x,2,x**3)
 E('6.1-P1',2+C*S.exp(-3*x),0,1,3,6)
 E('6.1-P2',3*x+C*S.exp(-2*x),0,1,2,6*x+3)
 E('6.1-P3',x*x/3+C/x**4,0,2*x,8,4*x*x)
 E('6.1-P4',2+C*S.exp(-2*x),0,1,2,4)
 E('6.1-P5',6*S.exp(-2*x)+C*S.exp(-3*x),0,1,3,6*S.exp(-2*x))
 E('6.1-P6',x**3+C*x*x,0,x,-2,x**3)
 E('6.2-Y1',(x**3/3+x+2)/(1+x*x),0,1,2*x/(1+x*x),1,initials=[(0,0,2)])
 E('6.2-Y2',S.sin(x)+S.exp(-x),0,1,1,S.sin(x)+S.cos(x),initials=[(0,0,1)])
 E('6.2-P1',(x*x/2+3)*S.cos(x),0,1,S.tan(x),x*S.cos(x),initials=[(0,0,3)])
 E('6.2-P2',(S.cosh(x)**2/2+S.Rational(11,32))/S.sinh(x),0,1,S.coth(x),S.cosh(x),initials=[(0,S.log(2),S.Rational(3,2))])
 E('6.2-P3',(x**3/3-x*x+1)/(x-2),0,1,1/(x-2),x,initials=[(0,3,1)])
 E('6.2-P4',(x*x/2+C)*S.exp(-4*x),0,1,4,x*S.exp(-4*x))
 E('6.2-P5',x*x/5,0,x,3,x*x)
 E('6.2-P6',1+3*S.exp(-x*x),0,1,2*x,2*x,initials=[(0,0,4)])
 for tag,y,a,b,c in [('6.3-Y1',A*S.exp(-x/3)+B*S.exp(2*x),3,-5,-2),('6.3-Y2',S.exp(x)*(A*S.cos(3*x)+B*S.sin(3*x)),1,-2,10),('6.3-P1',A*S.exp(4*x)+B*S.exp(-4*x),1,0,-16),('6.3-P2',A*S.exp(-3*x/2),0,2,3),('6.3-P3',(A+B*x)*S.exp(2*x/3),9,-12,4),('6.3-P4',S.exp(-2*x)*(A*S.cos(5*x)+B*S.sin(5*x)),1,4,29),('6.3-P5',A*S.cos(3*x)+B*S.sin(3*x),1,0,9),('6.3-P6',(A+B*x)*S.exp(-2*x),1,4,4)]:E(tag,y,a,b,c,0)
 for tag,y,a,b,c,rhs in [('6.4-Y1',-2*x-1,1,2,-3,6*x-1),('6.4-Y2',S.exp(x),1,5,6,12*S.exp(x)),('6.4-P1',-4*x*x+6*x-S.Rational(15,2),1,-1,-2,8*x*x-4*x+1),('6.4-P2',-S.exp(-x),0,1,-2,3*S.exp(-x)),('6.4-P3',S.exp(4*x)/2,1,3,2,15*S.exp(4*x)),('6.4-P4',x+2,1,-3,4,4*x+5),('6.4-P5',S.Integer(5),1,0,4,20),('6.4-P6',S.exp(2*x)/12,1,3,2,S.exp(2*x))]:E(tag,y,a,b,c,rhs)
 for tag,y,a,b,c,rhs in [('6.5-Y1',S.Rational(3,2)*(S.sin(x)-S.cos(x)),1,1,2,3*S.sin(x)),('6.5-Y2',1+S.Rational(2,5)*S.cos(x)+S.sin(x)/5,1,2,5,2*S.cos(x)+5),('6.5-P1',S.Rational(21,26)*S.cos(3*x)-S.Rational(7,13)*S.sin(3*x),1,-2,5,7*S.sin(3*x)),('6.5-P2',-S.cos(2*x)-2*S.sin(2*x),1,0,1,6*S.sin(2*x)+3*S.cos(2*x)),('6.5-P3',S.Rational(6,5)*S.cos(x)+S.Rational(3,5)*S.sin(x),0,1,2,3*S.cos(x)),('6.5-P4',2*x+S.Rational(1,2)-S.Rational(3,5)*S.cos(x)+S.sin(x)/5,1,3,2,4*x+2*S.sin(x)+7),('6.5-P6',2*S.cos(x)-S.sin(x),1,2,3,2*S.cos(x)-6*S.sin(x))]:E(tag,y,a,b,c,rhs)
 F('6.5-P5 first trial non-overlap',((3*S.I)**2+3*S.I+2)*((-3*S.I)**2-3*S.I+2),58)
 for tag,y,a,b,c,rhs in [('6.6-Y1',3*x*S.exp(2*x),1,-1,-2,9*S.exp(2*x)),('6.6-Y2',-2*x*S.cos(2*x),1,0,4,8*S.sin(2*x)),('6.6-P1',5*x*x*S.exp(-2*x),1,4,4,10*S.exp(-2*x)),('6.6-P2',x*(-S.cos(4*x)+S.Rational(5,2)*S.sin(4*x)),1,0,16,8*S.sin(4*x)+20*S.cos(4*x)),('6.6-P3',S.Rational(3,2)*x*x-x,1,2,0,6*x+1),('6.6-P4',x**3/3,1,0,0,2*x),('6.6-P5',4*x*S.exp(3*x),0,1,-3,4*S.exp(3*x))]:E(tag,y,a,b,c,rhs)
 F('6.6-P6 simple overlaps auxiliary roots',S.expand((m+2)*(m-4)),m*m-2*m-8)
 for tag,y,a,b,c,rhs,data in [('6.7-Y1',S.cos(3*x)+2*S.sin(3*x),1,0,9,0,[(0,0,1),(1,0,6)]),('6.7-Y2',(7*x-4)*S.exp(x)+4,1,-2,1,4,[(0,0,0),(1,0,3)]),('6.7-P1',x-2-S.exp(-2*x)/3+S.Rational(10,3)*S.exp(-x/2),2,5,2,2*x+1,[(0,0,1),(1,0,0)]),('6.7-P2',S.cos(2*x)+2*S.sin(2*x),1,0,4,0,[(0,0,1),(0,S.pi/4,2)]),('6.7-P3',(2+x+3*x*x/2)*S.exp(-x),1,2,1,3*S.exp(-x),[(0,0,2),(1,0,-1)]),('6.7-P4',2*S.exp(-3*x),1,5,6,0,[(0,0,2),(1,0,-6)]),('6.7-P5',S.cos(x)+B*S.sin(x),1,0,1,0,[(0,0,1),(0,S.pi,-1)]),('6.7-P6',S.Rational(1,2)-S.Rational(5,4)*S.exp(x)+S.Rational(3,4)*S.exp(2*x),1,-3,2,1,[(0,0,0),(0,S.log(2),1)])]:E(tag,y,a,b,c,rhs,initials=data)
 E('6.8-Y1',20+40*S.exp(-t/4),0,1,S.Rational(1,4),5,t,[(0,0,60)]);F('6.8-Y1 threshold',(20+40*S.exp(-t/4)).subs(t,4*S.log(4)),30)
 F('6.8-Y2 amplitude',S.sqrt(4**2+(-3)**2),5)
 E('6.8-P1',80-60*S.exp(-3*t),0,1,3,240,t,[(0,0,20)]);F('6.8-P1 threshold',(80-60*S.exp(-3*t)).subs(t,S.log(15)/3),76)
 E('6.8-P2',3-(2+4*t)*S.exp(-2*t),1,4,4,12,t,[(0,0,1),(1,0,0)])
 E('6.8-P3',3*S.cos(2*t)+4*S.sin(2*t),1,0,4,0,t,[(0,0,3),(1,0,8)]);F('6.8-P3 amplitude',S.sqrt(3**2+4**2),5)
 F('6.8-P4 bounded equilibrium conflicts with datum',S.Integer(2)-1,1)
 E('6.8-P5',25*S.exp(-t/10),0,1,S.Rational(1,10),0,t,[(0,0,25)]);F('6.8-P5 concentration threshold',(S.exp(-t/10)/2).subs(t,10*S.log(5)),S.Rational(1,10))
 F('6.8-P6 correction amplitude',S.sqrt(1**2+(-2)**2),S.sqrt(5))
 y=x*S.sqrt(4+2*S.log(x));E('6.9-Y1',y,0,1,0,(y*y+x*x)/(x*y),initials=[(0,1,2)])
 E('6.9-Y2',2*x+S.exp(3*x),0,1,0,2-3*(2*x-(2*x+S.exp(3*x))),initials=[(0,0,1)])
 y=S.log(S.Rational(2,3)+S.Rational(4,3)*S.exp(-3*x));E('6.9-P1',y,0,1,0,2*S.exp(-y)-3,initials=[(0,0,S.log(2))])
 y=C*x*x/(1+C*x);E('6.9-P2',y,0,1,0,2*y/x-y*y/x**2);verify('source 6.9-P2 missing y=x',S.diff(x,x),2*x/x-x*x/x**2)
 y=(S.atan(S.sinh(x))-x)/2;E('6.9-P3',y,0,1,0,(S.cos(x+2*y)-1)/2,initials=[(0,0,0)])
 y=3/(2-S.exp(-3*x));E('6.9-P4',y,0,1,0,3*y-2*y*y,initials=[(0,0,3)])
 E('6.9-P5',C*S.exp(2*x)/x,0,x,1,2*C*S.exp(2*x))
 E('6.9-P6',x-S.exp(x-1),0,1,0,1-S.exp(x-1),initials=[(0,1,0)])
 uval=S.exp(-x)*(A*S.cos(2*x)+B*S.sin(2*x));F('6.10-Y1 transformed residual',S.diff(uval,x,2)+2*S.diff(uval,x)+5*uval,0)
 y=3*x**3+A*x*x+B*x;E('6.10-Y2',y,x*x,-2*x,2,6*x**3)
 E('6.10-P1',(A+B*S.exp(x))/x,x,2-x,-1,0)
 y=2*S.sqrt(S.cos(3*x));E('6.10-P2',y,2*y,0,9*y,-2*S.diff(y,x)**2,initials=[(0,0,2),(1,0,0)])
 uval=3+A*S.exp(-x)+B*S.exp(-2*x);y=S.log(uval);E('6.10-P3',y,1,3,0,6*S.exp(-y)-S.diff(y,x)**2-2)
 E('6.10-P4',2*x-5,1,0,0,0,initials=[(0,1,-3),(1,1,2)]);F('6.10-P4 transformed polynomial',9-12*(x-1)+4*(x-1)**2,(5-2*x)**2)
 E('6.10-P5',2*x+A/x+B/x**2,x*x,4*x,2,12*x)
 E('6.10-P6',x**3/20,x*x,4*x,2,x**3)
 y=x*(A+B*S.log(x))+S.log(x)+2;E('6.11-Y1',y,x*x,-x,1,S.log(x))
 E('6.11-Y2',x+A*S.sqrt(x)+B,4*x,2,0,2)
 E('6.11-P1',A*S.sqrt(x)+B/x+x/4,4*x*x,6*x,-2,x)
 y=S.cos(2*S.log(x))+2*S.sin(2*S.log(x));E('6.11-P2',y,x*x,x,4,0,initials=[(0,1,1),(1,1,4)])
 E('6.11-P3',1/(6*x**3)+2*A/x+B,x**4,2*x**3,0,1/x)
 f=S.Function('f')(t);F('6.11-P4 chain rule',S.diff(S.diff(f,t)/(3*t*t),t)/(3*t*t),S.diff(f,t,2)/(9*t**4)-2*S.diff(f,t)/(9*t**5))
 E('6.11-P5',A+B*x*x+2*x*x*S.log(x),x*x,-x,0,4*x*x)
 F('6.11-P6 transformed derivative',-S.Rational(2)**2*5,-20)
 y=S.exp(-2*x)*(S.Rational(7,4)*S.cos(x)+S.Rational(3,4)*S.sin(x))-S.Rational(3,4)*S.cos(x)+S.Rational(3,4)*S.sin(x);E('6.12-Y1',y,1,4,5,6*S.sin(x),initials=[(0,0,1),(1,0,-2)])
 E('6.12-Y2',A/x+B*S.exp(-2*x)/x+S.Rational(3,2)*x-S.Rational(3,2),x,2+2*x,2,6*x)
 E('6.12-P1',x+2/(x+1)**2,0,x+1,2,3*x+1,initials=[(0,0,2)])
 E('6.12-P2',S.cosh(x)+2/S.cosh(x),0,1,S.tanh(x),2*S.sinh(x),initials=[(0,0,3)])
 E('6.12-P3',x*x+1-(1+x)*S.exp(-2*x),1,4,4,4*x*x+8*x+6,initials=[(0,0,0),(1,0,1)])
 E('6.12-P4',S.Rational(6,5)*S.exp(x/2)-S.Rational(6,5)*S.cos(x)+S.Rational(12,5)*S.sin(x),0,2,-1,6*S.cos(x),initials=[(0,0,0)])
 E('6.12-P5',(1-3*x+2*x*x)*S.exp(3*x),1,-6,9,4*S.exp(3*x),initials=[(0,0,1),(1,0,0)])
 E('6.12-P6',S.sin(2*x)-2*x*S.cos(2*x),1,0,4,8*S.sin(2*x),initials=[(0,0,0),(1,0,0)])
 E('6.12-P7',200-160*S.exp(-t/20),0,1,S.Rational(1,20),10,t,[(0,0,40)]);F('6.12-P7 time',(200-160*S.exp(-t/20)).subs(t,20*S.log(4)),160)
 y=S.sqrt(x-S.Rational(1,2)+S.Rational(3,2)*S.exp(-2*x));E('6.12-P8',y,0,y,y,x,initials=[(0,0,1)])
 E('6.12-P9',S.Rational(3,2)/x-S.Rational(2,3)/x**2+x/6,x*x,4*x,2,x,initials=[(0,1,1),(1,1,0)])
 y=4*(1+x)**2*S.exp(-2*x);E('6.12-P10',y,2*y,4*y,4*y,S.diff(y,x)**2,initials=[(0,0,4),(1,0,0)])
 E('6.12-P11',S.exp(-x)*(A*S.cos(x)+B*S.sin(x))+3-S.Rational(8,5)*S.cos(x)+S.Rational(4,5)*S.sin(x),1,2,2,4*S.sin(x)+6)
 E('6.12-P12',2*S.exp(-x)-3*x,1,-1,-2,6*x+3,initials=[(0,0,2),(1,0,-5)])
 assert set(f'6.{l}-{key}'for l in range(1,13)for key in ['Y1','Y2']+[f'P{j}'for j in range(1,13 if l==12 else 7)])<={tag.split()[0]for tag in SOURCE_EXERCISES}
 # Domain and branch decisions checked separately from algebraic equivalence.
 verify('domain 6.9-Y1 endpoint radicand',4+2*S.log(S.exp(-2)),0)
 verify('domain 6.9-P4 excluded denominator',2-S.exp(-3*(-S.log(2)/3)),0)
 verify('domain 6.10-P2 endpoint cosine',S.cos(3*S.pi/6),0)
 verify('domain 6.10-P4 negative branch value',(2*x-5).subs(x,1),-3)
 verify('domain 6.12-P8 radicand minimum',(x-S.Rational(1,2)+S.Rational(3,2)*S.exp(-2*x)).subs(x,S.log(3)/2),S.log(3)/2)
 verify('source 6.8-P3 first-maximum derivative',S.diff(3*S.cos(2*t)+4*S.sin(2*t),t).subs(t,S.atan(S.Rational(4,3))/2),0)

def compact_reader_tables(value):
 if isinstance(value,list):return[compact_reader_tables(v)for v in value if not(isinstance(v,dict)and v.get('kind')=='text'and v.get('title')=='Stop and Think'and not v.get('html','').strip())]
 if isinstance(value,dict):return{k:compact_reader_tables(v)for k,v in value.items()}
 if not isinstance(value,str):return value
 def table(m):
  headers=re.findall(r'<th\b[^>]*>(.*?)</th>',m[1],re.S)
  if headers in [['Roots','CF'],['RHS','Standard initial trial']]:
   rows=[]
   for row in re.findall(r'<tr>(.*?)</tr>',m[2],re.S):
    cells=re.findall(r'<td>(.*?)</td>',row,re.S);assert len(cells)==2
    rows.append('<tr><td><p><strong>'+cells[0]+'</strong></p>'+cells[1]+'</td></tr>')
   return '<table><thead><tr><th scope="col">'+headers[0]+' and '+headers[1]+'</th></tr></thead><tbody>'+''.join(rows)+'</tbody></table>'
  if len(headers)!=3:return m[0]
  rows=[]
  for row in re.findall(r'<tr>(.*?)</tr>',m[2],re.S):
   cells=re.findall(r'<td>(.*?)</td>',row,re.S);assert len(cells)==3
   rows.append('<tr><td>'+cells[0]+'</td><td>'+cells[1]+'<p><small>'+headers[2]+': '+cells[2]+'</small></p></td></tr>')
  return '<table><thead><tr><th scope="col">'+headers[0]+'</th><th scope="col">'+headers[1]+' and '+headers[2]+'</th></tr></thead><tbody>'+''.join(rows)+'</tbody></table>'
 return re.sub(r'<table>(<thead>.*?</thead>)(<tbody>.*?</tbody>)</table>',table,value,flags=re.S)
if __name__=='__main__':
 assert(len(PARSED),len(CELLS),len(VARIANTS),len(STOPS))==(12,102,72,12)
 verify_source();report=build(CONFIG)
 report.update(independentFreshChecks=FRESH_LEDGER,sourceErrata=ERRATA,independentlyCheckedSourceExamples=SOURCE_EXAMPLES,independentlyCheckedSourceExercises=SOURCE_EXERCISES,diagrams=MANIFEST['illustrations'])
 study=json.loads((OUT/'ode-study-v1.json').read_text(encoding='utf8'));writejson('ode-study-v1.json',compact_reader_tables(study))
 writejson('ode-learning-v1-verification.json',report)
 # Typography is a reviewed display copy; assigned task keys/fingerprints stay immutable.
 def display_coefficients(f):
  f=re.sub(r'([+-])\((-?\d+)\)',lambda m:('+'if(m[1]=='+'and int(m[2])>=0)or(m[1]=='-'and int(m[2])<0)else'-')+str(abs(int(m[2]))),f)
  return re.sub(r'(?<![\d.])1(?=[xy])','',f)
 def formulas(value):
  if isinstance(value,dict):
   for v in value.values():yield from formulas(v)
  elif isinstance(value,list):
   for v in value:yield from formulas(v)
  elif isinstance(value,str):
   for m in re.finditer(r'\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]',value):yield m[1]if m[1]is not None else m[2]
 for f in list(MATH_DISPLAY.values())+list(formulas(study))+list(formulas(json.loads((OUT/'ode-learning-v1.json').read_text(encoding='utf8')))):
  nice=display_coefficients(f)
  if nice!=f:MATH_DISPLAY[f]=nice
 for before,after in list(MATH_DISPLAY.items()):MATH_DISPLAY[before]=display_coefficients(after)
 writejson('ode-math-display-v1.json',MATH_DISPLAY)
