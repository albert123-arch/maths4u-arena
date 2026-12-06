"""Full owner Hyperbolic v2: eight lessons, all source checks and immutable bank history."""
import fp1_owner_learning as H
from fp1_owner_learning import *
H.OUT=ROOT/'content/original/9231-fp2';OUT=H.OUT
SOURCE=OUT/'hyperbolic-source-v2.md';BASE=json.loads((OUT/'hyperbolic-v1.json').read_text(encoding='utf8'))
raw=SOURCE.read_text(encoding='utf-8-sig')
text=re.sub(r'\{width=\d+%\}','',raw)
text=text.replace('# Teacher solutions\n','## Teacher solutions and self-assessment\n').replace('# Revision sheet\n','## Revision Sheet\n')
a,b=text.split('## Teacher solutions and self-assessment',1)
b=re.sub(r'^## Lesson 1\.(\d+) [^\n]*\n',lambda m:'### Lesson 1.'+m[1]+': Source solutions\n',b,flags=re.M)
text=a+'## Teacher solutions and self-assessment'+b
text=text.replace('### Mixed examination practice','### Examination practice')
PARSED=parse_review_source(text,1)
CELLS={};STOPS={};VARIANTS={};CHECKS=[];ERRATA=[]
x,t,s,c,u,v,A,B=S.symbols('x t s c u v A B',real=True)
def verify(tag,lhs,rhs):
 assert S.simplify(S.expand_trig(S.expand_func(lhs-rhs)))==0,(tag,lhs,rhs)
 CHECKS.append(tag)
def N(key,label,value):
 value=S.sympify(value);f=number(key,label,str(value).replace('**','^').replace('log(','ln(').replace('E','e'))
 if value.has(S.log):f['constant']={'kind':'log'}
 return f
def P(key,label,value,var='t'):return poly(key,label,value,var)
def R(key,label,value,var='t'):return expr(key,label,value,var)
def I(key,label,expected,var=None):
 if expected.startswith('{')and expected.endswith('}'):expected=expected[1:-1]
 return field(key,label,expected,'set',**({'variables':[var]}if var else{}))
def C(key,label,correct,others):
 # Rotate the correct position deterministically; option patterns do not reveal answers.
 options=[correct,*others];shift=(sum(map(ord,key+label)))%len(options);options=options[shift:]+options[:shift]
 return choice(key,label,chr(65+options.index(correct)),{chr(65+i):o for i,o in enumerate(options)})
def reason(correct,others):return C('reason','Reason for the conclusion',correct,others)
def put(n,k,fields):assert(n,k)not in CELLS;CELLS[n,k]=fields
def logpair(arg):
 z=S.log(arg);return [N('smaller','Value of x (smaller real solution)',-z),N('larger','Value of x (larger real solution)',z)]
def logroots(a,b):return [N('smaller','Value of x (smaller real solution)',a),N('larger','Value of x (larger real solution)',b)]
# Source 1.1: values, reciprocal domains and an algebraic bound.
put(1,'yt1',[N('sinh','Hyperbolic sine',S.Rational(12,5)),N('cosh','Hyperbolic cosine',S.Rational(13,5)),N('cosech','Hyperbolic cosecant',S.Rational(5,12))])
put(1,'yt2',[N('q','Value of q',-S.log(2)),N('tanh','Hyperbolic tangent',-S.Rational(3,5))])
put(1,1,[N(k,l,z)for k,l,z in [('sinh','Hyperbolic sine',S.Rational(5,12)),('cosh','Hyperbolic cosine',S.Rational(13,12)),('tanh','Hyperbolic tangent',S.Rational(5,13)),('sech','Hyperbolic secant',S.Rational(12,13)),('cosech','Hyperbolic cosecant',S.Rational(12,5)),('coth','Hyperbolic cotangent',S.Rational(13,5))]])
put(1,2,[N('coefficient','Coefficient of e to the power minus x',5),N('x','Real solution x',S.log(S.Rational(5,2)))])
put(1,3,[C('cosh','Symmetry of hyperbolic cosine','Even',['Odd','Neither']),C('sinh','Symmetry of hyperbolic sine','Odd',['Even','Neither'])])
put(1,4,[N('excluded','Excluded real argument x',0),reason('The denominator vanishes only when the argument is zero.',['Every exponential can vanish.','The numerator vanishes at zero.'])])
put(1,5,[N('cosh','Hyperbolic cosine',S.Rational(5,3)),N('a','Argument a',S.log(3))])
put(1,6,[R('formula','Exponential quotient, using u for e to the power x',2*u/(u*u+1),'u'),I('range','Range of sech','(0,1]','y'),N('equality','Argument where equality holds',0)])
STOPS[1]=[C('negative','Complete list of negative functions when x is negative',r'$\sinh,\tanh,\operatorname{cosech},\coth$',[r'$\sinh,\cosh,\tanh$',r'$\operatorname{sech},\cosh$']),reason('Cosh is half a sum of two strictly positive numbers.',['Both exponential terms can be zero.','The difference of two positive numbers is always positive.'])]
# Source 1.2: a sketch is assessed by named features and a separate model.
put(2,'yt1',logpair(2+S.sqrt(3))+[N('maximumX','Central maximum x-coordinate',0),N('maximumY','Central maximum y-coordinate',1),I('range','Complete range of y','[0,inf)','y')])
put(2,'yt2',[N('vertical','Vertical asymptote x-coordinate',1),N('lower','Lower horizontal asymptote height',1),N('upper','Upper horizontal asymptote height',5),I('range','Complete range of y','(-inf,1)U(5,inf)','y')])
put(2,1,[N('xIntercept','x-intercept x-coordinate',-1),N('yIntercept','y-intercept, as a coefficient of sinh one',3),I('range','Complete range of y','(-inf,inf)','y')])
put(2,2,[N('maximumX','Maximum x-coordinate',0),N('maximumY','Maximum y-coordinate',-1),N('asymptote','Horizontal asymptote height',-3),I('range','Complete range of y','(-3,-1]','y')])
put(2,3,[N('a','Value of a',4),N('b','Value of b',3),N('c','Value of c',2)])
put(2,4,[N('zero','Zero x-coordinate',-S.log(3)/2),I('range','Complete range of y','[0,3/2)','y'),N('left','Left horizontal asymptote height',S.Rational(1,2)),N('right','Right horizontal asymptote height',S.Rational(3,2))])
put(2,5,[I('two','k-values giving two distinct roots','(0,1)','k'),I('one','k-values giving one distinct root','{1}','k'),I('none','k-values giving no roots','(-inf,0]U(1,inf)','k')])
put(2,6,[N('vertical','Vertical asymptote x-coordinate',0),N('horizontal','Horizontal asymptote height',1),N('root','x-intercept x-coordinate',S.log(1+S.sqrt(2))/2),C('side','Position of the left-hand branch','Above the horizontal asymptote.',['Below the horizontal asymptote.','On the horizontal asymptote.'])])
STOPS[2]=[N('lower','Lower horizontal asymptote height',1),N('upper','Upper horizontal asymptote height',7),I('range','Complete range of y','(1,7)','y')]
# Source 1.3: exact signs and the logical choices in full identity proofs.
put(3,'yt1',[N('sinh','Hyperbolic sine',-S.Rational(4,3)),N('tanh','Hyperbolic tangent',-S.Rational(4,5)),N('coth','Hyperbolic cotangent',-S.Rational(5,4))])
put(3,'yt2',[P('numerator','Numerator after replacing coth squared, using c for cosh x',c*c,'c'),P('denominator','Denominator after multiplying, using s for sinh x and c for cosh x',s*s*c*c,'s')])
# A two-variable polynomial descriptor retains the whole cancellation step.
CELLS[3,'yt2'][1]['variables']=['s','c']
put(3,1,[N(k,l,z)for k,l,z in [('cosh','Hyperbolic cosine',S.Rational(25,24)),('tanh','Hyperbolic tangent',-S.Rational(7,25)),('sech','Hyperbolic secant',S.Rational(24,25)),('cosech','Hyperbolic cosecant',-S.Rational(24,7)),('coth','Hyperbolic cotangent',-S.Rational(25,7))]])
put(3,2,[N('product','Product of the two factors',1),reason('A product equal to one cannot have a zero factor.',['Each factor equals zero separately.','Every difference of positive exponentials is positive.'])])
put(3,3,[P('numerator','Numerator after using the fundamental identity, with t for tanh x',t*t),reason('Tanh is non-zero on the specified domain.',['Any common factor may be cancelled, including zero.','The numerator is always one.'])])
put(3,4,[C('identity','Corresponding hyperbolic identity',r'$\coth^2x-1=\operatorname{cosech}^2x$',[r'$\coth^2x+1=\operatorname{cosech}^2x$',r'$\operatorname{cosech}^2x+\coth^2x=1$']),N('excluded','Excluded real argument for division by sinh squared',0)])
put(3,5,[N('quotient','Simplified quotient',1),reason('The denominator equals coth squared and is non-zero.',['The denominator can be zero.','Coth and cosech are identical.'])])
put(3,6,[N('counterexample','Use x = ln two: sum of the two squares',S.Rational(17,8)),C('identity','Correct fundamental identity',r'$\cosh^2x-\sinh^2x=1$',[r'$\sinh^2x-\cosh^2x=1$',r'$\sinh^2x+\cosh^2x=1$'])])
STOPS[3]=[C('sign','When is the proposed negative root valid?',r'Only for $x\leq0$; choose the positive root for $x>0$.',[r'For every real $x$.',r'Only for $x>0$.'])]
# Source 1.4: proof decisions plus complete numerical applications.
put(4,'yt1',[R('fraction','Final quotient, using t for tanh A and u for tanh B',(t-u)/(1-t*u),'t'),reason('Both hyperbolic tangents have absolute value below one.',['The denominator is zero.','The formula only holds when both arguments are positive.'])])
# Rational-function checks are univariate: check numerator and denominator as two-variable polynomials.
CELLS[4,'yt1']=[P('numerator','Numerator, using t for tanh A and u for tanh B',t-u),P('denominator','Denominator, in t and u',1-t*u),reason('Both hyperbolic tangents have absolute value below one.',['The denominator is zero.','The formula only holds for positive arguments.'])]
for f in CELLS[4,'yt1'][:2]:f['variables']=['t','u']
put(4,'yt2',[P('polynomial','Result in c, where c is cosh x',4*c**3-3*c,'c')])
put(4,1,[N('factor','Multiplier of sinh x cosh x',2),reason('Expand the product using the exponential definitions.',['Quote the result without a derivation.','Assume the identity being proved.'])])
put(4,2,[N('factor','Multiplier of sinh A cosh B',2),N('value','Exact value of the sum',S.Rational(51,16))])
put(4,3,logpair(2+S.sqrt(3)))
put(4,4,[N('sum','Hyperbolic tangent of a plus b',S.Rational(11,17)),N('difference','Hyperbolic tangent of a minus b',-S.Rational(1,13))])
put(4,5,[I('tRoots','Complete set of admissible t-values','{0,1/2}','t'),N('zero','Zero real solution x',0),N('positive','Positive real solution x',S.log(3))])
put(4,6,[C('operation','How do the mixed terms cancel?','Add the addition and subtraction formulae.',['Subtract the two formulae.','Multiply both sides by zero.']),N('factor','Multiplier of cosh two x cosh x',2)])
STOPS[4]=[C('identity','Most useful form of cosh two x',r'$1+2\sinh^2x$',[r'$2\cosh^2x-1$',r'$2\sinh x\cosh x$']),P('quadratic','Quadratic left-hand side, using u for sinh x',6*u*u+2*u-2,'u')]
# Source 1.5: full logarithmic answers, restrictions and no-solution cases.
put(5,'yt1',logroots(S.log((5-S.sqrt(17))/4),S.log((5+S.sqrt(17))/4)))
put(5,'yt2',[I('admissible','All admissible tanh values','{1/2}'),N('x','Real solution x',S.log(3)/2)])
put(5,1,logroots(S.log(3-S.sqrt(6)),S.log(3+S.sqrt(6))))
put(5,2,[N('x','Real solution x',S.log((3+S.sqrt(13))/2)),reason('Cosh is strictly positive for every real argument.',['Cosh can vanish.','Dividing by sinh preserves the zero solution.'])])
put(5,3,[I('roots','Complete real solution set','none','x'),N('minimum','Lower bound for the left-hand side',8)])
put(5,4,[N('x','Real solution x',0),N('u','Positive exponential root u',1)])
put(5,5,[I('roots','Complete real solution set','none','x'),reason('Twice cosh minus sinh is strictly positive.',['The inverse sinh function is not real.','Cosh is negative for negative arguments.'])])
put(5,6,[N('k','Only admissible parameter k',2*S.sqrt(2)),N('x','Corresponding real solution x',-S.log(2)/2)])
STOPS[5]=[N('count','Number of distinct real x-solutions',1),N('x','Real solution x',0)]
# Source 1.6: principal branches and the exact meaning of inverse notation.
put(6,'yt1',[N('value','Exact value of the composition',3/S.sqrt(10))])
put(6,'yt2',[N('argument','Argument of inverse tanh in the derived value',S.Rational(2,3)),I('domain','Real domain of inverse coth','(-inf,-1)U(1,inf)','x')])
put(6,1,[I('domain','Real domain of g','(0,1)','x'),I('range','Range of g','(-inf,inf)','y'),N('zero','Zero x-coordinate',S.Rational(1,2))])
put(6,2,[N('endpointX','Endpoint x-coordinate',3),N('endpointY','Endpoint y-coordinate',0),I('domain','Real domain of the inverse curve','[3,inf)','x'),I('range','Range of the inverse curve','[0,inf)','y')])
put(6,3,[N('cosh','Hyperbolic cosine of the inverse value',S.Rational(5,4)),N('sinh','Hyperbolic sine of the inverse value',S.Rational(3,4))])
put(6,4,[C('cosh','Is inverse cosh of minus two real?','No.',['Yes.']),C('tanh','Is inverse tanh of one real?','No.',['Yes.']),C('sinh','Is inverse sinh of minus two real?','Yes.',['No.'])])
put(6,5,[N('argument','Argument of inverse sinh in the derived expression',-S.Rational(1,2)),C('sign','Sign of the inverse value','Negative.',['Positive.','Zero.'])])
put(6,6,[I('range','Range of h','[-3,inf)','y'),R('argument','Argument of cosh in the inverse, as an expression in x',(x+3)/2,'x'),I('domain','Domain of the inverse function','[-3,inf)','x')])
STOPS[6]=[N('sinh','Inverse sinh composition',-2),N('cosh','Principal inverse cosh composition',2)]
# Source 1.7: typed exact logarithms, complete branch choices and real domains.
put(7,'yt1',[N('first','Inverse sinh of minus three quarters',-S.log(2)),N('second','Inverse tanh of four fifths',S.log(3))])
put(7,'yt2',[R('quotient','Logarithm argument in the one-half-log formula',(x+1)/(x-1),'x'),I('domain','Real domain','(-inf,-1)U(1,inf)','x')])
put(7,1,[P('quadratic','Quadratic left-hand side, using u for exp y',u*u-2*x*u-1,'u'),C('root','Which root can equal a positive exponential?',r'$x+\sqrt{x^2+1}$',[r'$x-\sqrt{x^2+1}$','Both roots.']),I('domain','Real domain of inverse sinh','(-inf,inf)','x')])
CELLS[7,1][0]['variables']=['u','x']
put(7,2,[C('logarithm','Logarithmic form valid for both signs of x',r'$\ln(1/x+\sqrt{1+1/x^2})$',[r'$\ln((1+\sqrt{1+x^2})/x)$ for every non-zero real x.',r'$\ln(1/x-\sqrt{1+1/x^2})$']),I('domain','Real domain of inverse cosech','(-inf,0)U(0,inf)','x')])
put(7,3,logpair(2+S.sqrt(3)))
put(7,4,[N('x','Real solution x',S.log(S.Rational(7,3))/2)])
put(7,5,[N('product','Product of the two positive conjugate factors',1),C('logRule','Logarithm step completing odd symmetry',r'$\ln(1/a)=-\ln a$ for $a>0$.',[r'$\ln(-a)=-\ln a$ for $a>0$.',r'$\ln(a+1)=\ln a+1$.'])])
put(7,6,[N('value','Exact sum as a single logarithm',S.log(2))])
STOPS[7]=[C('rootSign','Sign of the smaller quadratic root','Positive and strictly less than one.',['Negative.','Zero.']),reason('Its logarithm is negative and violates the principal inverse-cosh branch.',['A positive number cannot be an exponential.','Inverse cosh uses both signs as one function value.'])]
# Source 1.8: every part of ten complete mixed questions remains visible.
put(8,'yt1',[P('numerator','Numerator of the inverse-tanh argument, using a and b',A+B,'a'),P('denominator','Denominator of that argument, using a and b',1+A*B,'a'),reason('Tanh is one-to-one on the whole real line.',['Cosh is one-to-one on the whole real line.','All inverse functions have the whole real line as their domain.'])])
for f in CELLS[8,'yt1'][:2]:f['expected']=f['expected'].replace('A','a').replace('B','b');f['variables']=['a','b']
put(8,'yt2',[N('minimum','Minimum function value',S.sqrt(3)),N('x','Argument at the minimum',-S.log(3)/2)])
put(8,1,logpair(3+2*S.sqrt(2))+[N('maxX','Central maximum x-coordinate',0),N('maxY','Central maximum y-coordinate',2),I('kRange','k-values giving four distinct real roots','(0,2)','k')])
put(8,2,[P('identity','Cosh two x in s, where s is sinh x',1+2*s*s,'s'),N('sSmall','Smaller admissible sinh value',(5-S.sqrt(73))/12),N('sLarge','Larger admissible sinh value',(5+S.sqrt(73))/12)]+logroots(S.log((5-S.sqrt(73))/12+S.sqrt(1+((5-S.sqrt(73))/12)**2)),S.log((5+S.sqrt(73))/12+S.sqrt(1+((5+S.sqrt(73))/12)**2))))
# Check nested logarithmic radicals through their complete substituted roots and inverse rule.
CELLS[8,2]=CELLS[8,2][:3]+[C('inverseRule','Rule giving each complete x-answer from its sinh value u',r'$x=\ln(u+\sqrt{u^2+1})$',[r'$x=\ln u$',r'$x=\pm\ln(u+\sqrt{u^2-1})$'])]
put(8,3,[P('quadratic','Quadratic left-hand side, using u for exp x and k for the parameter',6*u*u-S.Symbol('k')*u+1,'u'),N('k','Parameter for exactly one real solution',2*S.sqrt(6)),N('x','Corresponding real solution x',-S.log(6)/2)])
CELLS[8,3][0]['variables']=['u','k']
put(8,4,[R('quotient','Argument of the logarithm in the inverse-tanh formula',(1+x)/(1-x),'x'),I('domain','Common real domain of t','(-1/2,1/2)','t'),N('t','Only admissible real solution t',(15-S.sqrt(97))/16)])
put(8,5,[N('minimumX','Minimum x-coordinate of the cosh curve',0),N('minimumY','Minimum y-coordinate of the cosh curve',2),N('sinhIntercept','y-intercept of the shifted sinh curve',1),N('count','Number of intersections',1),N('x','Exact x-coordinate of the intersection',S.log(S.sqrt(6)-1))])
put(8,6,[P('identity','Triple-angle expression in c, where c is cosh x',4*c**3-3*c,'c')]+logpair((3+S.sqrt(5))/2))
put(8,7,[N('denominator','Denominator in the argument x divided by this integer',2),N('x','Real solution x',-S.log(5))])
put(8,8,[I('range','Range of g','[0,inf)','y'),C('inverse','Inverse function on its non-negative domain',r'$\cosh x-1$',[r'$\cosh(x-1)$',r'$\operatorname{sech}x-1$']),P('radicand','Expression under the square root in the logarithmic form',x*x+2*x,'x'),N('x','Exact x-value for g of x equals ln five',S.Rational(8,5))])
put(8,9,[N('p','Value of p',S.Rational(3,4)),N('q','Value of q',S.Rational(4,3)),N('value','Value of the inverse-sinh expression',S.log(6))])
put(8,10,[C('formula','Principal inverse-sech logarithmic expression',r'$\ln((1+\sqrt{1-x^2})/x)$',[r'$\ln((1-\sqrt{1-x^2})/x)$',r'$\ln(x+\sqrt{x^2-1})$']),I('admissible','Complete admissible set of sech values','{1/2}')]+logpair(2+S.sqrt(3)))
STOPS[8]=[C('conclusion','Can equal cosh values immediately give equal arguments?','Only when the arguments are restricted to a common one-to-one branch.',['Yes, for all real arguments.','No, even if both arguments are non-negative.'])]
# Source image forms are graph-only SVGs; all formula derivations remain HTML/KaTeX.
DIAGRAMS=json.loads((OUT/'hyperbolic-owner-verification-v2.json').read_text(encoding='utf8'))
IMAGES={}
for row in DIAGRAMS['illustrations']:
 figs=[]
 for f in row['files']:
  figs.append('<img src="'+f['src']+'" alt="'+html.escape(row['source'].split('/')[-1].replace('_',' ').replace('.svg','')+'; panel '+str(len(figs)+1),quote=True)+'" width="'+str(round(f['width']))+'" height="'+str(round(f['height']))+'">')
 IMAGES[row['source']]=''.join(para(f) for f in figs)

# Distinct hints identify the actual decision in every source task.
HINT_ROWS=[
['Use the exponential pair before taking a difference or sum.','The given sum is exp q. Keep the logarithm sign.','Find sinh and cosh first; take their quotient and the three reciprocals.','Subtract the definitions before solving the exponential.','Exchange the two exponentials when negating x.','Solve the denominator equation.','Subtract the known sinh from the given sum.','Compare u squared plus one with twice u, where u = exp x > 0.'],
['Find both zeros before reflecting the negative part.','Transform both horizontal asymptotes and the excluded argument.','Move the origin left, then stretch vertically.','Use the open lower endpoint and attained maximum of sech.','The asymptote average and half-difference give c and a.','Reflect the negative part without including a limiting height.','Compare each horizontal level with the unique sech maximum.','Solve sinh two x equals one; keep only a positive exponential root.'],
['Choose the negative sinh sign from the argument.','Replace coth by cosh over sinh and sech by reciprocal cosh.','Cosh stays positive even if sinh is negative.','A product equal to one has no zero factor.','Replace the numerator by tanh squared before cancelling.','Convert cot and cosec to sine and cosine first.','The denominator equals coth squared.','Evaluate at the specified exact argument ln two.'],
['Divide the sinh subtraction formula by the cosh subtraction formula.','Write three x as two x plus x.','Expand the exponential sum times difference.','Add the sinh identities to cancel mixed terms.','Keep only cosh values at least one, then recover both arguments.','Addition and subtraction have different denominator signs.','Keep the zero t-root when factoring.','Use two x as the central argument in both identities.'],
['Use u = exp x > 0, solve the quadratic and take both logarithms.','Tanh never attains minus one.','Both positive exponential roots give x-values.','Cosh is never zero, so division by that factor is valid.','Use the minimum cosh values.','Use exponentials before cancelling and test zero.','Twice cosh minus sinh is strictly positive.','Exactly one exponential root requires a positive double root.'],
['Set u to the inverse argument and recover cosh.','Take the reciprocal input before using inverse tanh.','Put the linear argument strictly between minus one and one.','Transform the endpoint of principal inverse cosh.','Use sech squared equals one minus tanh squared.','Compare each inverse input with the original range.','Inverse sinh preserves the sign of the reciprocal input.','Reverse the translation, divide, and exchange domain and range.'],
['Use exact square roots and combine rational logarithms.','Apply the inverse tanh formula to the reciprocal input.','Complete the square in the positive exponential.','Keep the square root of one plus one over x squared for either sign.','Reject the cosh value below one.','Reject the unattained tanh root minus one.','The positive conjugate factors multiply to one.','Find each exact inverse value before combining logs.'],
['Apply tanh addition to the two real inverse arguments.','A non-negative square identifies the minimum and equality argument.','Test both endpoints of the interval of four intersections.','Every real sinh root gives one logarithmic x-value.','Require a double positive exponential root.','Impose the common inverse domain before combining.','Count positive quadratic roots.','Divide by positive cosh and retain both original arguments.','Use the half-angle identity, retaining the exclusion x = 0.','Exchange domain and range before evaluating the last input.','Use exact exponential pairs and sinh addition.','Keep only sech values in its range, then recover both signs.']
]
STOP_HINTS=['Compare signs of the sum and difference of the two positive exponentials.','Transform the limiting heights, which a horizontal shift does not change.','The square-root sign must agree with the argument.','Match the other sinh term with the double-angle identity.','Apply the cosh range before counting original arguments.','Principal inverse cosh uses only a non-negative branch.','The smaller exponential root is positive but has a negative logarithm.','Equal cosh values permit opposite arguments unless the branch is fixed.']
def hint(n,key):
 if key=='stop':return STOP_HINTS[n-1]
 i=int(key.rsplit('-',1)[1]);return HINT_ROWS[n-1][i-1 if key.startswith('your-turn-')else i+1]
CELLS[1,'yt2'][1]['retry']=[dict(answer='3/5',feedback=md('The argument q is negative, so sinh q and tanh q must be negative.'))]
CELLS[5,'yt2'][0]['retry']=[dict(answer='-1,1/2',feedback=md('Tanh never reaches -1. Reject that quadratic root before recovering x.'))]
STOPS[6][1]['retry']=[dict(answer='-2',feedback=md('Principal inverse cosh returns a non-negative argument.'))]
STOPS[2][2]['retry']=[dict(answer='[1,7]',feedback=md('The asymptotes are limiting heights, not attained endpoints.'))]
def fresh(n,j,v,prompt,fields,solution,hintText):
 VARIANTS[n,j,v]=dict(prompt=prompt,fields=fields,solution=solution,hint=hintText)
def sh(r):
 r=S.sympify(r);return (r-1/r)/2
def ch(r):
 r=S.sympify(r);return (r+1/r)/2
for v in [0,1]:
 r=S.Integer(3+3*v);a=sh(r);b=ch(r)
 fresh(1,1,v,'At $x=\\ln '+str(r)+'$, find sinh, cosh, tanh and coth exactly.',
  [N('s','Hyperbolic sine',a),N('c','Hyperbolic cosine',b),N('t','Hyperbolic tangent',a/b),N('q','Hyperbolic cotangent',b/a)],
  '$e^x='+str(r)+'$ and $e^{-x}=1/'+str(r)+'$. Therefore $\\sinh x='+tex(a)+'$, $\\cosh x='+tex(b)+'$, $\\tanh x='+tex(a/b)+'$, and $\\coth x='+tex(b/a)+'$.','Use the exponential pair and the two different quotients.')
 r=S.Integer(4+2*v);a=sh(1/r);b=ch(1/r)
 fresh(1,2,v,'Given $\\cosh z-\\sinh z='+str(r)+'$, determine z, sech z and coth z.',
  [N('z','Value of z',-S.log(r)),N('sech','Hyperbolic secant',1/b),N('coth','Hyperbolic cotangent',b/a)],
  'The difference equals $e^{-z}$, so $z=-\\ln '+str(r)+'$. Use $e^z=1/'+str(r)+'$ to get $\\cosh z='+tex(b)+'$ and $\\sinh z='+tex(a)+'$. The reciprocal and quotient are $'+tex(1/b)+'$ and $'+tex(b/a)+'$.','Recognise exp minus z before finding the other ratios.')
 num,den,gap=[(7,25,24),(-8,17,15)][v];a=S.Rational(num,gap);b=S.Rational(den,gap)
 verify('fresh 1 ratios '+str(v),b*b-a*a,1)
 fresh(1,3,v,'Given $\\tanh a='+tex(S.Rational(num,den))+'$, find cosh a, sinh a and cosech a exactly. Explain the signs.',
  [N('cosh','Hyperbolic cosine',b),N('sinh','Hyperbolic sine',a),N('cosech','Hyperbolic cosecant',1/a)],
  '$\\operatorname{sech}^2a=1-\\tanh^2a='+tex(1-S.Rational(num,den)**2)+'$. Take the positive root for sech, giving $\\cosh a='+tex(b)+'$. Multiply by tanh for $\\sinh a='+tex(a)+'$; invert for $\\operatorname{cosech}a='+tex(1/a)+'$.','Cosh is positive; tanh supplies the sign of sinh.')
 a,b,h,d=[(2,2,2,1),(3,1,-1,-2)][v]
 fresh(2,1,v,'Sketch $y='+str(a)+r'\cosh('+str(b)+'(x-('+str(h)+')))+'+str(d)+'$. State its minimum and complete range.',
  [N('x','Minimum x-coordinate',h),N('y','Minimum y-coordinate',a+d),I('range','Complete range of y','['+str(a+d)+',inf)','y')],
  'The argument vanishes at $x='+str(h)+'$. The cosh minimum 1 becomes '+str(a+d)+'. Both tails rise without bound; the curve is symmetric about $x='+str(h)+'$. Thus the minimum is $('+str(h)+','+str(a+d)+')$ and $y\\geq'+str(a+d)+'$.','Transform the parent minimum and line of symmetry.')
 a,b,h,d=[(3,2,-2,1),(2,3,1,-2)][v]
 fresh(2,2,v,'Sketch $y='+str(a)+r'\tanh('+str(b)+'(x-('+str(h)+')))+'+str(d)+'$. Give its centre, asymptotes and range.',
  [N('centreX','Centre x-coordinate',h),N('centreY','Centre y-coordinate',d),N('lower','Lower horizontal asymptote height',d-a),N('upper','Upper horizontal asymptote height',d+a),I('range','Complete range of y','('+str(d-a)+','+str(d+a)+')','y')],
  'The centre moves to $('+str(h)+','+str(d)+')$. The limiting heights '+str(d-a)+' and '+str(d+a)+' are never attained. The positive scale factors preserve the increase. Draw the curve through the centre between the two asymptotes.','Only output scaling and translation change the limiting heights.')
 a,b=[(1,4),(2,5)][v];z=S.log(S.Rational(b,a)+S.sqrt(S.Rational(b,a)**2-1));peak=b-a
 fresh(2,3,v,'Sketch $y=|'+str(a)+r'\cosh x-'+str(b)+'|$. Determine the k-values for which $y=k$ meets it four times.',
  [N('negative','Value of x (negative zero)',-z),N('positive','Value of x (positive zero)',z),N('peak','Central maximum height',peak),I('levels','k-values giving four intersections','(0,'+str(peak)+')','k')],
  'Before reflection the minimum is $-'+str(peak)+'$. The zeros are $x=\\pm '+tex(z)+'$. Reflection gives a central maximum at height '+str(peak)+'. Precisely $0<k<'+str(peak)+'$ gives four crossings.','Locate both zeros and the central maximum before counting crossings.')
 a=S.Rational(-(5+2*v),24 if v==0 else 12);b=S.sqrt(1+a*a)
 fresh(3,1,v,'Given $\\sinh a='+tex(a)+'$, use the fundamental identity to find cosh a, tanh a and sech a, justifying the sign.',
  [N('cosh','Hyperbolic cosine',b),N('tanh','Hyperbolic tangent',a/b),N('sech','Hyperbolic secant',1/b)],
  '$\\cosh^2a=1+\\sinh^2a='+tex(1+a*a)+'$. Cosh is positive, so $\\cosh a='+tex(b)+'$. Dividing gives $\\tanh a='+tex(a/b)+'$; the reciprocal is $\\operatorname{sech}a='+tex(1/b)+'$.','A negative sinh does not make cosh negative.')
 k=2+v
 fresh(3,2,v,'Prove $\\cosh^2('+str(k)+'x)-\\sinh^2('+str(k)+'x)=1$ from exponentials. Put $u=e^{'+str(k)+'x}>0$ and give the expanded numerator over $4u^2$.',
  [P('numerator','Expanded numerator in u',4*u*u,'u'),N('difference','Final difference',1)],
  'The numerator is $(u^2+1)^2-(u^2-1)^2=4u^2$. Dividing by the non-zero $4u^2$ gives 1. This derives the result without assuming it.','Expand the difference of squares over the common denominator.')
 k=2+v
 fresh(3,3,v,'For $x\\ne0$, prove $\\coth^2x-'+str(k)+r'\operatorname{cosech}^2x=1-'+str(k-1)+r'\operatorname{cosech}^2x$. Give the numerator on the left over $\\sinh^2x$, writing $s=\\sinh x$.',
  [P('numerator','Numerator in s after using the fundamental identity',s*s+1-k,'s'),N('excluded','Excluded argument',0)],
  '$\\coth^2x=(1+\\sinh^2x)/\\sinh^2x$. Subtracting '+str(k)+' over that denominator gives the numerator $s^2-'+str(k-1)+'$. Split the quotient to finish the identity, retaining the exclusion.','Replace cosh squared before splitting the quotient.')

 r,sr=[(S.Integer(2),S.Integer(5)),(S.Integer(3),S.Integer(4))][v];sv=sh(r*sr);dv=sh(r/sr)/ch(r/sr)
 fresh(4,1,v,'Given $a=\\ln '+str(r)+'$ and $b=\\ln '+str(sr)+'$, use addition identities to find sinh(a+b) and tanh(a-b), exactly.',
  [N('sum','Hyperbolic sine of a plus b',sv),N('difference','Hyperbolic tangent of a minus b',dv)],
  'Evaluate the exact sinh and cosh pairs from the definitions. Addition gives $\\sinh(a+b)=\\sinh a\\cosh b+\\cosh a\\sinh b='+tex(sv)+'$. The subtraction quotient gives $\\tanh(a-b)='+tex(dv)+'$. Check independently with $e^{a+b}='+str(r*sr)+'$ and $e^{a-b}='+tex(r/sr)+'$.','Subtraction uses one minus the product in its denominator.')
 q=S.Integer(2+v);z=S.log(q+S.sqrt(q*q+1));coefficient=3+4*q*q
 fresh(4,2,v,'Prove $\\sinh3x=3\\sinh x+4\\sinh^3x$ and hence solve $\\sinh3x='+str(coefficient)+r'\sinh x$. Give all three real solutions.',
  [N('negative','Value of x (negative solution)',-z),N('zero','Zero real solution x',0),N('positive','Value of x (positive solution)',z)],
  'Apply addition to $2x+x$ and replace cosh squared by one plus sinh squared. The resulting equation is $4\\sinh x(\\sinh^2x-'+str(q*q)+')=0$. Thus sinh x is $0,\\pm '+str(q)+'$. Odd symmetry and one-to-one sinh give $x=0,\\pm '+tex(z)+'$.','Keep the zero factor before dividing by sinh x.')
 q=S.Integer(2+v);z=S.log((q+1)/(q-1))
 fresh(4,3,v,'Use $t=\\tanh(x/2)$ to solve $\\sinh x='+str(q)+'(\\cosh x-1)$. Give all admissible t-values and all real x-values.',
  [I('t','All admissible t-values','0,'+val(1/q),'t'),N('zero','Zero real solution x',0),N('positive','Positive real solution x',z)],
  '$\\sinh x=2t/(1-t^2)$ and $\\cosh x-1=2t^2/(1-t^2)$. Since $|t|<1$, clear the non-zero denominator to get $2t(1-'+str(q)+'t)=0$. The roots $0,1/'+str(q)+'$ give $x=0$ and $x=\\ln((1+t)/(1-t))='+tex(z)+'$.','Cancel the non-zero denominator, retaining the zero t-root.')
 aa,bb,cc,roots=[(7,-5,5,[S.Integer(2),S.Integer(3)]),(6,-2,9,[S.Rational(1,2),S.Integer(4)])][v]
 eq=(aa+bb)*u*u-2*cc*u+aa-bb
 for rt in roots:verify('fresh 5 exp root '+str(v)+' '+str(rt),eq.subs(u,rt),0);assert rt>0
 fresh(5,1,v,'Solve $'+str(aa)+r'\cosh x'+('+'if bb>=0 else'')+str(bb)+r'\sinh x='+str(cc)+'$, giving every real solution as a logarithm.',
  logroots(S.log(roots[0]),S.log(roots[1])),
  'Let $u=e^x>0$. Multiplication by $2u$ gives $'+tex(eq)+'=0$. Its roots are $'+tex(roots[0])+'$ and $'+tex(roots[1])+'$, both positive. The complete x-values are the logarithms of these two roots.','Take the logarithm of every positive exponential root.')
 num,den=[(1,3),(3,5)][v];q=S.Rational(num,den);z=S.log((1+q)/(1-q))/2;polynomial=S.expand((den*t-num)*(t+1))
 # Use a structured displayed polynomial so powers apply to tanh, not to its argument.
 prompt='$'+str(den)+r'\tanh^2x+'+str(den-num)+r'\tanh x-'+str(num)+'=0$'
 fresh(5,2,v,'Solve '+prompt+'. State the admissible tanh value and exact x-value.',
  [N('t','Admissible tanh value',q),N('x','Real solution x',z)],
  'For $t=\\tanh x\\in(-1,1)$ the quadratic factors as $('+str(den)+'t-'+str(num)+')(t+1)=0$. Reject $t=-1$. The remaining root gives $e^{2x}=(1+t)/(1-t)$ and $x='+tex(z)+'$.','Reject the unattained endpoint minus one before taking logarithms.')
 aa,bb=[(3,5),(4,7)][v];z=S.log(S.Rational(aa,bb))
 fresh(5,3,v,'Solve $'+str(aa)+r'\coth x-'+str(bb)+r'\operatorname{cosech}x='+str(aa)+'$. State the original real domain.',
  [I('domain','Original real domain','(-inf,0)U(0,inf)','x'),N('x','Real solution x',z)],
  'The original denominator excludes zero. Multiplication by sinh gives $'+str(aa)+r'(\cosh x-\sinh x)='+str(bb)+'$. Thus $e^{-x}='+tex(S.Rational(bb,aa))+'$ and $x='+tex(z)+'$, which is not zero.','Clear the denominator only after recording the exclusion.')
 aa,bb=[(2,-4),(3,3)][v];h=S.Rational(-bb,aa)
 fresh(6,1,v,'Restrict $f(x)=\\cosh('+str(aa)+'x'+('+'if bb>=0 else'')+str(bb)+')$ to its increasing branch. State the inverse domain and range, and write the inverse as $\\alpha\\cosh^{-1}x+\\beta$.',
  [N('alpha','Inverse coefficient alpha',S.Rational(1,aa)),N('beta','Inverse constant beta',h),I('domain','Inverse domain','[1,inf)','x'),I('range','Inverse range','['+val(h)+',inf)','y')],
  'The original argument must be non-negative, so $x\\geq'+tex(h)+'$. The original range is $[1,\\infty)$. Solve $'+str(aa)+'y'+('+'if bb>=0 else'')+str(bb)+'=\\cosh^{-1}x$. The inverse has coefficient '+tex(S.Rational(1,aa))+' and constant '+tex(h)+', and its domain and range exchange the originals.','Select the increasing branch before applying the principal inverse.')
 q=[S.Rational(5,13),-S.Rational(7,25)][v];b=1/S.sqrt(1-q*q);a=q*b
 fresh(6,2,v,'Find $\\cosh(\\tanh^{-1}('+tex(q)+'))$ and $\\sinh(\\tanh^{-1}('+tex(q)+'))$ exactly. Justify both signs.',
  [N('cosh','Hyperbolic cosine of the inverse',b),N('sinh','Hyperbolic sine of the inverse',a)],
  'Let z be the real inverse value. Then $\\operatorname{sech}^2z=1-'+tex(q*q)+'$. Cosh is positive, so $\\cosh z='+tex(b)+'$. Multiplying by tanh gives $\\sinh z='+tex(a)+'$.','Cosh is positive; tanh supplies the sign of sinh.')
 aa,cc=[(3,2),(4,-1)][v]
 fresh(6,3,v,'For $h(x)='+str(aa)+r'\cosh^{-1}x'+('+'if cc>=0 else'')+str(cc)+'$ on its real domain, find the range and inverse. Enter the expression inside cosh in the inverse, as a function of x.',
  [I('range','Range of h','['+str(cc)+',inf)','y'),R('argument','Argument of cosh in the inverse',(x-cc)/aa,'x'),I('domain','Domain of the inverse','['+str(cc)+',inf)','x')],
  'The principal inverse cosh is non-negative, so the range is $y\\geq'+str(cc)+'$. Reverse the translation before the scale to obtain $h^{-1}(x)=\\cosh('+tex((x-cc)/aa)+')$, valid for $x\\geq'+str(cc)+'$.','Reverse the output translation first, and keep the inverse domain.')
 args=[(S.Rational(8,15),S.Rational(13,5),S.Rational(5,13)),(S.Rational(7,24),S.Rational(17,8),S.Rational(8,17))][v]
 values=[S.log(args[0]+S.sqrt(args[0]**2+1)),S.log(args[1]+S.sqrt(args[1]**2-1)),S.log((1+args[2])/(1-args[2]))/2]
 fresh(7,1,v,'Evaluate $\\sinh^{-1}('+tex(args[0])+')$, $\\cosh^{-1}('+tex(args[1])+')$ and $\\tanh^{-1}('+tex(args[2])+')$ as exact logarithms.',
  [N('sinh','Inverse sinh value',values[0]),N('cosh','Principal inverse cosh value',values[1]),N('tanh','Inverse tanh value',values[2])],
  'Use the three logarithmic forms with their different radicals and factor one half. Exact simplification gives $'+tex(values[0])+'$, $'+tex(values[1])+'$ and $'+tex(values[2])+'$. Each original input satisfies the relevant real domain.','Use plus inside the inverse-sinh radical and minus inside the inverse-cosh radical.')
 den,num=[(3,5),(5,13)][v];a=S.Rational(num,den);z=S.log(a+S.sqrt(a*a-1));pp=S.expand((den*c-num)*(2*c-1))
 coeff=[pp.coeff(c,2),pp.coeff(c),pp.subs(c,0)]
 prompt='$'+str(coeff[0])+r'\cosh^2x'+str(coeff[1])+r'\cosh x+'+str(coeff[2])+'=0$'
 fresh(7,2,v,'Solve '+prompt+' for every real x. Give exact logarithms.',
  logpair(a+S.sqrt(a*a-1)),
  'With $c=\\cosh x\\geq1$, factor $('+str(den)+'c-'+str(num)+')(2c-1)=0$. Reject $c=1/2$, keep $c='+tex(a)+'$. Even symmetry and the exponential definition give $x=\\pm '+tex(z)+'$.','A positive quadratic root below one is still impossible for cosh.')
 a,b=[(S.Rational(3,4),S.Rational(12,5)),(S.Rational(4,3),S.Rational(7,24))][v];r1=a+S.sqrt(1+a*a);r2=b+S.sqrt(1+b*b);z=S.log(r1*r2)
 fresh(7,3,v,'Prove the inverse-sinh addition identity and hence express $\\sinh^{-1}('+tex(a)+')+\\sinh^{-1}('+tex(b)+')$ as a single logarithm.',
  [N('value','Exact sum as a single logarithm',z)],
  'Let u and v be the two real inverse arguments. Use the sinh addition identity and positive cosh square roots. Because sinh is one-to-one, apply inverse sinh. Here the separate values are $\\ln '+tex(r1)+'$ and $\\ln '+tex(r2)+'$, so their sum is $'+tex(z)+'$.','Introduce direct arguments before applying the addition identity.')
 aa,bb=[(2,5),(3,7)][v];peak=bb-aa
 fresh(8,1,v,'Sketch $y=|'+str(aa)+r'\cosh x-'+str(bb)+'|$. State k-values giving four roots and the counts at k = 0 and k = '+str(peak)+'.',
  [I('levels','k-values giving four distinct roots','(0,'+str(peak)+')','k'),N('zero','Root count at level zero',2),N('peak','Root count at the central-maximum level',3)],
  'Before reflection the minimum is $-'+str(peak)+'$. It becomes a central maximum of height '+str(peak)+' and two sharp minima at zero. Levels inside $(0,'+str(peak)+')$ give four crossings. Zero gives two; the central-maximum level gives three, counting the middle point once.','Count the central tangency only once at its critical height.')
 aa,bb=[(4,1),(5,2)][v];minimum=S.sqrt(aa*aa-bb*bb);arg=S.log(S.Rational(aa-bb,aa+bb))/2
 fresh(8,2,v,'Without differentiation, find the only k for which $'+str(aa)+r'\cosh x+'+str(bb)+r'\sinh x=k$ has exactly one real solution. Find that solution and justify uniqueness.',
  [N('k','Only admissible level k',minimum),N('x','Real solution x',arg)],
  'Put $u=e^x>0$. The expression is $Au+B/u$ with $A='+tex(S.Rational(aa+bb,2))+'$, $B='+tex(S.Rational(aa-bb,2))+'$. A non-negative square gives the unique minimum $2\\sqrt{AB}='+tex(minimum)+'$. Equality requires $u^2=B/A$, giving $x='+tex(arg)+'$. Higher levels give two positive roots, lower levels none.','Use positivity in addition to a zero discriminant.')
 aa,bb,cc,r=[(1,3,-1,S.Integer(2)),(2,4,-2,S.Integer(3))][v];pp=(aa-bb)*u*u-2*cc*u+aa+bb;yy=aa*ch(r)
 verify('fresh 8 intersection '+str(v),pp.subs(u,r),0)
 fresh(8,3,v,'The curves $y='+str(aa)+r'\cosh x$ and $y='+str(bb)+r'\sinh x'+str(cc)+'$ intersect. Show that there is exactly one intersection and find its exact coordinates.',
  [N('count','Number of intersections',1),N('x','Intersection x-coordinate',S.log(r)),N('y','Intersection y-coordinate',yy)],
  'Let $u=e^x>0$. Equality becomes $'+tex(pp)+'=0$. The product of roots is negative, so exactly one is positive. It is $u='+str(r)+'$, giving $x=\\ln '+str(r)+'$ and $y='+tex(yy)+'$. This proves uniqueness as well as locating the point.','Count positive exponential roots, not all quadratic roots.')

# New-data sketch answers are native vector graphs, never screenshots.
def fresh_graphs():
 import math as M
 dest=ROOT/'public/assets/study/9231/fp2-hyperbolic-v2'
 for variant in [0,1]:
  for n,j in [(2,1),(2,2),(2,3),(8,1)]:
   markers=[];asymptotes=[];critical=None
   if (n,j)==(2,1):
    a,b,h,d=[(2,2,2,1),(3,1,-1,-2)][variant];lo,hi=h-2.1/b,h+2.1/b;fn=lambda x:a*M.cosh(b*(x-h))+d;markers=[(h,a+d)];ylo=min(0,a+d-1);yhi=fn(hi)+1
   elif (n,j)==(2,2):
    a,b,h,d=[(3,2,-2,1),(2,3,1,-2)][variant];lo,hi=h-3/b,h+3/b;fn=lambda x:a*M.tanh(b*(x-h))+d;markers=[(h,d)];asymptotes=[d-a,d+a];ylo=d-a-.8;yhi=d+a+.8
   else:
    a,b=([(1,4),(2,5)]if n==2 else[(2,5),(3,7)])[variant];z=float(S.acosh(S.Rational(b,a)));peak=b-a;lo,hi=-z-.55,z+.55;fn=lambda x:abs(a*M.cosh(x)-b);markers=[(-z,0),(0,peak),(z,0)];ylo=-.7;yhi=max(peak,fn(hi))+1;critical=peak*.55
   W,HH=580,380;left,right,top,bottom=64,558,22,324
   X=lambda x:left+(x-lo)/(hi-lo)*(right-left)
   Y=lambda y:bottom-(y-ylo)/(yhi-ylo)*(bottom-top)
   chunks=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 380" role="img"><title>Model hyperbolic sketch with exact features supplied in the solution</title><rect width="580" height="380" fill="white"/>']
   for axis in range(2):
    for i in range(6):
     value=(lo+(hi-lo)*i/5)if axis==0 else(ylo+(yhi-ylo)*i/5)
     if axis==0:xx=X(value);chunks+=[f'<path d="M{xx:.2f},{top}V{bottom}" stroke="#e2e8f0" fill="none"/>',f'<text x="{xx:.2f}" y="346" text-anchor="middle" font-family="Arial,sans-serif" font-size="14">{value:.2g}</text>']
     else:yy=Y(value);chunks+=[f'<path d="M{left},{yy:.2f}H{right}" stroke="#e2e8f0" fill="none"/>',f'<text x="54" y="{yy+5:.2f}" text-anchor="end" font-family="Arial,sans-serif" font-size="14">{value:.2g}</text>']
   if lo<=0<=hi:chunks.append(f'<path d="M{X(0):.2f},{top}V{bottom}" stroke="#64748b" fill="none"/>')
   if ylo<=0<=yhi:chunks.append(f'<path d="M{left},{Y(0):.2f}H{right}" stroke="#64748b" fill="none"/>')
   for level in asymptotes+([]if critical is None else[critical]):chunks.append(f'<path d="M{left},{Y(level):.2f}H{right}" stroke="#d97706" stroke-dasharray="6 5" fill="none"/>')
   points=' '.join(f'{X(xx):.2f},{Y(fn(xx)):.2f}'for xx in[lo+(hi-lo)*i/600 for i in range(601)])
   chunks.append(f'<polyline points="{points}" stroke="#2563eb" stroke-width="3" fill="none"/>')
   for xx,yy in markers:chunks.append(f'<circle cx="{X(xx):.2f}" cy="{Y(yy):.2f}" r="4.5" fill="#d97706"/>')
   chunks+=['<text x="565" y="370" font-family="Arial,sans-serif" font-size="17">x</text><text x="22" y="28" font-family="Arial,sans-serif" font-size="17">y</text></svg>']
   name=f'fresh-l{n}-p{j}-v{variant}.svg';(dest/name).write_text(''.join(chunks),encoding='utf8')
   token='fresh/'+name;IMAGES[token]=para('<img src="/assets/study/9231/fp2-hyperbolic-v2/'+name+'" alt="Model sketch with marked extrema or zeros; orange dashed lines indicate asymptotes or a comparison level." width="580" height="380">')
   VARIANTS[n,j,variant]['solution']+='\n\n![Model sketch]('+token+')'
for data in VARIANTS.values():
 if re.search(r'prove|show that',data['prompt'],re.I)and'justify'not in data['prompt'].lower():data['prompt']+=' Justify each step of your argument.'
DESCRIPTIONS=[
'Use exponential definitions to calculate exact hyperbolic values, establish signs and determine reciprocal domains.',
'Build hyperbolic sketches from symmetry, intercepts, ranges and asymptotes, including translations and modulus graphs.',
'Prove fundamental hyperbolic identities, use signs correctly and apply Osborne’s rule with the original restrictions.',
'Derive addition and double-angle identities, then use triple-angle and half-angle results to solve linked problems.',
'Choose an exponential or hyperbolic substitution and retain every admissible root, including parameter cases.',
'Use inverse hyperbolic domains, ranges and principal branches to simplify compositions and derive new inverses.',
'Derive the three logarithmic inverse forms and justify every root, domain and exact logarithmic answer.',
'Combine inverse identities, curve intersections and parameter root counts in complete examination-style arguments.']
HEADINGS=[('How do two exponentials build these functions?','How can exact values reveal signs and domains?'),('Which features determine a reliable sketch?','How do transformations change roots and ranges?'),('Why does the fundamental identity hold?','Which signs and restrictions survive a simplification?'),('How do I combine two arguments?','When should I derive a triple-angle or half-angle result?'),('Which substitution makes the equation algebraic?','Which algebraic roots give real original answers?'),('Which branch can I actually invert?','How do domains and ranges control a composition?'),('How can I derive the logarithmic forms?','Which exponential root belongs to the stated branch?'),('Which earlier result makes the problem simpler?','How can I justify all roots and critical parameter values?')]
TERMS=[
[('Hyperbolic sine',r'$\sinh x=\dfrac{e^x-e^{-x}}2$.'),('Hyperbolic cosine',r'$\cosh x=\dfrac{e^x+e^{-x}}2$.'),('Hyperbolic tangent',r'$\tanh x=\dfrac{\sinh x}{\cosh x}$.'),('Reciprocal function','The reciprocal of a function value; it is not an inverse function.'),('Domain','The arguments for which a real expression is defined.'),('Exact value','A fraction, radical or logarithm retained without decimal rounding.')],
[('Asymptote','A line approached by an unbounded branch or at a domain boundary.'),('Even function',r'$f(-x)=f(x)$; symmetry about the vertical axis.'),('Odd function',r'$f(-x)=-f(x)$; rotational symmetry about the origin.'),('Range','All outputs actually reached, with unattained limits excluded.'),('Modulus graph','Reflect only the negative part of the original graph in the horizontal axis.'),('Horizontal level','Intersections with a constant output count real solutions.')],
[('Identity','An equality holding throughout the common domain.'),('Fundamental identity',r'$\cosh^2x-\sinh^2x=1$.'),('Osborne’s rule','For the covered polynomial identities, change the sign of terms containing a product of two sinh factors.'),('Common domain','Arguments where both original expressions are defined.'),('Cancellation','Dividing by a factor requires it to be non-zero.'),('Counterexample','One valid input that disproves a proposed identity.')],
[('Addition identity','A relation between functions of a sum and functions of its two arguments.'),('Double angle','An identity at twice the original argument.'),('Triple angle','Derive it by adding the original argument to its double.'),('Half-angle substitution',r'Use $t=\tanh(x/2)$, with $|t|<1$.'),('Sum to product','Rewrite two function values as a product of simpler values.'),('Zero factor','A separate potential solution that must be retained before division.')],
[('Exponential substitution',r'$u=e^x>0$ turns a linear sinh-cosh combination into a quadratic.'),('Admissible root','An algebraic root satisfying the original function’s restrictions.'),('No real solution','No admissible algebraic root yields a real original argument.'),('Repeated positive root','A double positive exponential root gives exactly one real argument.'),('Range test','Cosh is at least one; tanh lies strictly between minus one and one.'),('Parameter','A fixed unspecified value whose cases must be classified.')],
[('Inverse function','Reverses a one-to-one function after any necessary restriction.'),('Principal branch','The specified one-to-one part used to define an inverse.'),('Inverse hyperbolic cosine','Returns a non-negative argument from an input at least one.'),('Inverse hyperbolic tangent','Accepts only inputs strictly between minus one and one.'),('Composition','Apply the inner function first and retain its output restrictions.'),('Reciprocal inverse','An inverse such as inverse sech, derived by relating it to inverse cosh.')],
[('Logarithmic form','An exact inverse expressed using a natural logarithm and a radical.'),('Positive exponential root','The only roots allowed by an exponential substitution.'),('Conjugate product','Multiplying conjugate radicals can establish an exact reciprocal.'),('Principal inverse','Its stated branch selects the root after taking a logarithm.'),('Logarithm domain','The argument of a real logarithm must be positive.'),('Negative input','Allowed for inverse sinh but not for the real principal inverse cosh.')],
[('Complete solution set','All real roots, with every inadmissible value rejected.'),('Critical level','An output where the number of graph intersections changes.'),('One-to-one argument','Equality of outputs implies equality of inputs only on a common injective branch.'),('Minimum without calculus','A non-negative square or positive double-root argument proves a least value.'),('Inverse identity','Establish it with direct functions, branches and one-to-one reasoning.'),('Independent check','Substitute exact values or compare limiting cases to verify the result.')]]
REVISION=[
r'''### Definitions to know
$$\sinh x=\frac{e^x-e^{-x}}2,\quad\cosh x=\frac{e^x+e^{-x}}2,\quad\tanh x=\frac{\sinh x}{\cosh x}.$$
$$\operatorname{sech}x=\frac1{\cosh x},\quad\operatorname{cosech}x=\frac1{\sinh x},\quad\coth x=\frac{\cosh x}{\sinh x}.$$
$$\cosh x+\sinh x=e^x,\qquad\cosh x-\sinh x=e^{-x}.$$
Cosh and sech are positive. Cosech and coth exclude zero. These definitions must be known; they are not supplied in the MF19 hyperbolic section.''',
r'''### Sketch from features
| Function | Range | Useful feature |
|---|---|---|
| $\sinh x$ | $\mathbb R$ | odd; through origin |
| $\cosh x$ | $[1,\infty)$ | even; minimum $(0,1)$ |
| $\tanh x$ | $(-1,1)$ | odd; limiting heights $\pm1$ |
| $\operatorname{sech}x$ | $(0,1]$ | even; maximum $(0,1)$ |
| $\operatorname{cosech}x$ | $\mathbb R\setminus\{0\}$ | odd; both axes asymptotes |
| $\coth x$ | $(-\infty,-1)\cup(1,\infty)$ | odd; vertical asymptote at zero |
For modulus, reflect negative pieces only. Count a tangency once.''',
r'''### Identities and restrictions
$$\cosh^2x-\sinh^2x=1,$$
$$1-\tanh^2x=\operatorname{sech}^2x,$$
$$\coth^2x-1=\operatorname{cosech}^2x\quad(x\ne0).$$
Start from the exponential definitions to prove the first result. Divide by a permitted non-zero square to derive the others. A square root gives a modulus; choose its sign using the argument. Apply Osborne’s rule to the covered polynomial identities, keeping the domain.''',
r'''### Addition and derived identities
$$\sinh(A\pm B)=\sinh A\cosh B\pm\cosh A\sinh B,$$
$$\cosh(A\pm B)=\cosh A\cosh B\pm\sinh A\sinh B,$$
$$\tanh(A\pm B)=\frac{\tanh A\pm\tanh B}{1\pm\tanh A\tanh B}.$$
$$\sinh2x=2\sinh x\cosh x,$$
$$\cosh2x=1+2\sinh^2x=2\cosh^2x-1.$$
For $t=\tanh(x/2)$, $|t|<1$:
$$\sinh x=\frac{2t}{1-t^2},\qquad\cosh x=\frac{1+t^2}{1-t^2}.$$
Derive linked identities when needed; do not discard zero factors.''',
r'''### Choose a substitution
| Structure | Substitution | Restriction |
|---|---|---|
| linear sinh and cosh | $u=e^x$ | $u>0$ |
| cosh quadratic | $c=\cosh x$ | $c\geq1$ |
| tanh quadratic | $t=\tanh x$ | $-1<t<1$ |
| reciprocal functions | clear denominator | exclude its zeros |
Show the transformed polynomial, find all roots, reject inadmissible ones and recover every original argument. A zero discriminant alone does not guarantee an admissible parameter case.''',
r'''### Inverse domains and ranges
| Inverse | Real domain | Principal range |
|---|---|---|
| $\sinh^{-1}x$ | $\mathbb R$ | $\mathbb R$ |
| $\cosh^{-1}x$ | $[1,\infty)$ | $[0,\infty)$ |
| $\tanh^{-1}x$ | $(-1,1)$ | $\mathbb R$ |
$$\cosh^{-1}(\cosh x)=|x|,\quad\sinh^{-1}(\sinh x)=x.$$
Inverse notation is not a reciprocal. Derive inverse sech using inverse cosh of the reciprocal, with input in $(0,1]$. A horizontal shift changes the admissible inverse domain.''',
r'''### Logarithmic forms supplied in MF19
$$\sinh^{-1}x=\ln\!\left(x+\sqrt{x^2+1}\right),\quad x\in\mathbb R,$$
$$\cosh^{-1}x=\ln\!\left(x+\sqrt{x^2-1}\right),\quad x\geq1,$$
$$\tanh^{-1}x=\frac12\ln\!\left(\frac{1+x}{1-x}\right),\quad |x|<1.$$
Derive each by setting $y$ equal to the inverse and then solving for a positive exponential. In inverse cosh, also require the principal argument $y\geq0$. Show why the other root is rejected.''',
r'''### Mixed problems: decide before calculating
For an inverse identity, introduce direct arguments, apply an addition identity and justify one-to-one use. For modulus graphs, find zeros and the central extremum before counting intersections.
For $a>|b|$,
$$a\cosh x+b\sinh x=Ae^x+Be^{-x},\quad A=\frac{a+b}2,\ B=\frac{a-b}2.$$
$$Ae^x+Be^{-x}\geq2\sqrt{AB}=\sqrt{a^2-b^2}.$$
Equality gives the unique minimum argument. Higher horizontal levels have two roots, the minimum level one, lower levels none. Retain every domain and branch condition.''']
IDS=['fp2_hyperbolic_'+k for k in ['exponential','graphs','identities','addition','equations','inverse','logarithms','mixed']]
KEYS=[i.removeprefix('fp2_hyperbolic_')for i in IDS]
HINTS=STOP_HINTS
CONFIG=dict(preservePreamble=True,name='hyperbolic',edition='v2',prefix='hyperbolic-v2',code='HYP-V2',title='Hyperbolic functions',courseKey='maths4u-9231-fp2',source=SOURCE,base=BASE,parsed=PARSED,cells=CELLS,stops=STOPS,variants=VARIANTS,checks=CHECKS,hints=HINTS,hint=hint,images=IMAGES,workedParser=worked_review,ids=IDS,keys=KEYS,descriptions=DESCRIPTIONS,headings=HEADINGS,terms=TERMS,revision=REVISION,revisionChecks=['Reproduce the definitions, explain the restrictions and complete an exact-value check.','Sketch one transformed curve and state every unattained endpoint.','Prove an identity with all division restrictions.','Derive the needed addition identity and retain all zero factors.','Solve an equation and explain why every rejected root is inadmissible.','Check a composition with a negative argument and a principal inverse.','Derive a logarithmic inverse and justify its chosen root.','Explain a critical level and prove its exact root count.'],mistakes=[[HINTS[i],'Retain original domain restrictions before cancelling a factor.','Checked results support a full written argument; they do not replace it.']for i in range(8)],prerequisites=['Use exact fractions, exponentials, logarithms and basic graph transformations.']+['Use the preceding hyperbolic definitions, identities and their domain restrictions.']*7,methods=['1. Identify the function, domain and branch.\n2. Choose an exact identity, graph feature or algebraic substitution.\n3. Show the intermediate steps and check every admissible root.\n4. State the complete result and verify it in the original setting.']*8)
def verify_mathematics():
 # Independent algebra in u=e^x, not an echo of the grading descriptors.
 z=S.symbols('z',positive=True);H=(z-1/z)/2;K=(z+1/z)/2
 verify('fundamental from exponential definitions',K*K-H*H,1)
 verify('sech-tanh identity',1-(H/K)**2,1/K**2)
 verify('coth-cosech identity',(K/H)**2-1,1/H**2)
 verify('double sinh',(z*z-z**-2)/2,2*H*K)
 verify('double cosh',(z*z+z**-2)/2,1+2*H*H)
 verify('triple sinh',(z**3-z**-3)/2,3*H+4*H**3)
 verify('triple cosh',(z**3+z**-3)/2,4*K**3-3*K)
 for value in [S.Rational(5,2),3,S.Rational(1,2),S.Rational(3,2),S.Rational(1,3)]:
  assert ch(value)>0;verify('exponential-pair identity '+str(value),ch(value)**2-sh(value)**2,1)
 # Complete transformed quadratics for the equation exercises.
 roots=[(3,1,5,[(5-S.sqrt(17))/4,(5+S.sqrt(17))/4]),(4,-2,6,[3-S.sqrt(6),3+S.sqrt(6)])]
 for a,b,d,values in roots:
  polynomial=(a+b)*z*z-2*d*z+a-b
  assert len(S.solve(polynomial,z))==len(values)
  for value in values:assert value>0;verify('linear combination root '+str((a,b,d,value)),polynomial.subs(z,value),0)
 for level in [2,3,4,S.Rational(3,2),S.Rational(5,2)]:
  upper=level+S.sqrt(level*level-1);lower=1/upper
  verify('even cosh root '+str(level),ch(upper),level);verify('negative cosh branch '+str(level),ch(lower),level);assert upper>1 and 0<lower<1
 for value in [S.Rational(-3,4),S.Rational(3,4),S.Rational(4,3),S.Rational(7,24),S.Rational(12,5)]:
  inverse=value+S.sqrt(value*value+1);assert inverse>0;verify('inverse sinh sign '+str(value),sh(inverse),value)
 for value in [S.Rational(4,5),S.Rational(2,3),S.Rational(3,5)]:
  exponential=S.sqrt((1+value)/(1-value));verify('inverse tanh '+str(value),sh(exponential)/ch(exponential),value)
 a,b=S.symbols('a b',positive=True)
 verify('positive minimum square',a*z+b/z-2*S.sqrt(a*b),(S.sqrt(a*z)-S.sqrt(b/z))**2)
if __name__=='__main__':
 assert len(CELLS)==68 and len(VARIANTS)==48 and len(PARSED)==8
 verify_mathematics()
 fresh_graphs()
 report=build(CONFIG);report.update(sourceErrata=ERRATA,diagrams=DIAGRAMS)
 edition=json.loads((OUT/'hyperbolic-learning-v2.json').read_text(encoding='utf8'))
 # Existing authored questions 46-50 retain their original calculus prerequisites.
 edition['lessons'][-1]['before']+=BASE['lessons'][-1]['before']
 writejson('hyperbolic-learning-v2.json',edition)
 writejson('hyperbolic-learning-v2-verification.json',report)
