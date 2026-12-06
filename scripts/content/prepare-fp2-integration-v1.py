"""Complete owner FP2 Integration edition: all source examples, checks and immutable bank."""
import fp1_owner_learning as H
from fp1_owner_learning import *
H.OUT=ROOT/'content/original/9231-fp2';OUT=H.OUT

ORIGINAL_MD=H.md;MATH_DISPLAY={}
def polish_formula(f):
 old=f
 for a,b in [
  (r'\sinh x/\cosh x',r'\frac{\sinh x}{\cosh x}'),
  (r'(1+\cosh2x)/2',r'\frac{1+\cosh2x}{2}'),
  (r'((\frac43)/(\frac34))',r'\left(\frac{\frac43}{\frac34}\right)'),
  (r'x^n/(a+x)',r'\frac{x^n}{a+x}'),
  (r'f\prime/f',r'\frac{f\prime}{f}'),
  (r'(n-1)/n',r'\frac{n-1}{n}'),
  (r'(n-2)/2',r'\frac{n-2}{2}'),
  (r'(b-a)/n',r'\frac{b-a}{n}')]:f=f.replace(a,b)
 for symbol in ['pi','theta']:
  f=re.sub(r'\\'+symbol+r'/(\d+)',lambda m:r'\frac{'+chr(92)+symbol+'}{'+m[1]+'}',f)
 f=re.sub(r'e\^\{1x\}',r'e^{x}',f)
 f=re.sub(r'\+\((-\d+)\)',r'\1',f)
 f=re.sub(r'(?<=[(+=])1x\b','x',f)
 f=re.sub(r'(?<=[=+])1(?=\\int)','',f)
 f=re.sub(r'(?P<num>\([^()]+\)\^\{\d+\}|e\^\{[^{}]+\})/(?P<den>\d+)',lambda m:r'\frac{'+m['num']+'}{'+m['den']+'}',f)
 token=r'(?:\\(?:theta|pi)|[0-9]*[A-Za-z]|[0-9]+)(?:\^(?:\{[^{}]+\}|[0-9]))?'
 f=re.sub(r'(?<![A-Za-z\\])('+token+r')/('+token+r')(?![A-Za-z0-9])',lambda m:m[1]if m[2]=='1'else r'\frac{'+m[1]+'}{'+m[2]+'}',f)
 f=f.replace(r'\tan^{-1}(1)',r'\tan^{-1}1')
 assert '/'not in f,('Unreviewed inline division',old,f)
 if f!=old:MATH_DISPLAY[old]=f
 return f

def md(raw,images=None):
 result=ORIGINAL_MD(raw,images)
 def polish(m):return (r'\('+polish_formula(m[1])+r'\)')if m[1]is not None else r'\['+polish_formula(m[2])+r'\]'
 return re.sub(r'\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]',polish,result)
H.md=md

SOURCE=OUT/'integration-source-v1.md';BASE=json.loads((OUT/'integration-v1.json').read_text(encoding='utf8'))
raw=SOURCE.read_text(encoding='utf-8-sig');text=re.sub(r'\{width=\d+%\}','',raw)
text=text.replace('## Teacher solutions\n','## Teacher solutions and self-assessment\n').replace('### Mixed Examination Practice','### Examination practice').replace('title="Think before revealing"','title="Stop and Think"')
PARSED=parse_review_source(text,4)
CELLS={};STOPS={};VARIANTS={};CHECKS=[];ERRATA=[];HINTS={}
x,t,n,a,b,c=S.symbols('x t n a b c',real=True)

def verify(tag,left,right):
 result=S.simplify(S.trigsimp(S.expand_func(left-right)))
 if result!=0:result=S.simplify(S.expand_log(result,force=True).rewrite(S.exp))
 assert result==0,(tag,left,right,result)
 CHECKS.append(tag)

def N(k,l,value):
 value=S.sympify(value);f=number(k,l,val(value).replace('log(','ln(').replace('E','e'))
 if value.has(S.log):f['constant']={'kind':'log'}
 elif value.has(S.exp)or value.has(S.E):f['constant']={'kind':'exp','argument':'1'}
 elif value.has(S.pi):f['constant']={'kind':'pi'}
 return f

def P(k,l,value,var='n'):return poly(k,l,value,var)
def R(k,l,value,var='n'):return expr(k,l,value,var)
def MC(k,l,correct,*wrong):
 choices=list(wrong)+[correct];offset=hashlib.sha256((l+correct).encode()).digest()[0]%len(choices);choices=choices[offset:]+choices[:offset]
 return choice(k,l,str(choices.index(correct)),{str(i):v for i,v in enumerate(choices)})
def add(lesson,key,fields,instruction,hint):
 group=PARSED[lesson-1]['yt']if isinstance(key,str)else PARSED[lesson-1]['practice'];num=int(key[2:])if isinstance(key,str)else key
 group[num]['prompt']+='\n\n**Check these results after writing the full solution.** '+instruction
 CELLS[lesson,key]=fields;HINTS[lesson,key]=hint

def hint(lesson,key):
 if key=='stop':return STOP_HINTS[lesson-1]
 token='yt'+key.removeprefix('your-turn-')if key.startswith('your-turn-')else int(key.removeprefix('practice-'))
 return HINTS[lesson,token]

def stop(lesson,fields):STOPS[lesson]=fields

MANIFEST=json.loads((OUT/'integration-owner-verification-v1.json').read_text(encoding='utf8'));IMAGES={}
for row in MANIFEST['illustrations']:
 name=Path(row['source']).stem
 if row['presentation']=='html-katex':
  IMAGES[row['source']]=md(r'''| Index step | Where the recurrence ends |
|---|---|
| 1 | $I_4\to I_3\to I_2\to I_1\to I_0$ |
| 2, odd | $I_5\to I_3\to I_1$ |
| 2, even | $I_6\to I_4\to I_2\to I_0$ |
Choose a base integral that belongs to the same family and has the same limits.''')
 else:
  source_alt=re.search(r'!\[([^\]]*)\]\('+re.escape(row['source'])+r'\)',raw)[1]
  IMAGES[row['source']]=''.join('<figure><img src="'+f['src']+'" width="'+str(round(f['width']))+'" height="'+str(round(f['height']))+'" alt="'+html.escape(source_alt,quote=True)+((' — panel '+str(j+1))if len(row['files'])>1 else'')+'"><figcaption>'+html.escape(source_alt)+'</figcaption></figure>'for j,f in enumerate(row['files']))
# 4.1: retain complete manuscript questions; the input contract names checked results.
stop(1,[MC('primitive','Choose the antiderivative on x > 0',r'$\frac12\ln\sinh(2x)+C$',r'$\ln\sinh(2x)+C$',r'$-\frac12\ln\cosh(2x)+C$')])
add(1,'yt1',[N('A','Coefficient A',S.Rational(4,3)),N('B','Coefficient B',2)],r'Write the result as $A\cosh3x+B\coth x+C$; enter $A,B$.','Reverse each derivative separately. The inner factor 3 divides the first coefficient; integrating minus cosech squared reverses its sign.')
add(1,'yt2',[N('value','Exact definite integral',S.Rational(15,32)+S.log(2)/2)],'Enter the exact integral after showing the double-angle steps.','Use cosh squared = (cosh 2x + 1)/2 and evaluate both terms at ln 2 and zero.')
add(1,1,[N('A','Coefficient A',-6),N('B','Coefficient B',S.Rational(1,2)),N('C','Constant C',7)],r'Write $F(x)=A\operatorname{sech}x+B\sinh4x+C$.','Sech differentiates to minus sech times tanh. Apply the initial value only after finding both primitive terms.')
add(1,2,[MC('sub','Choose a direct substitution',r'$u=\cosh x$',r'$u=\sinh x$',r'$u=\cosh^3x$'),N('A','Coefficient of u to the fourth power',S.Rational(1,4))],r'Name a direct substitution, then integrate in $u$ before returning to $x$.','A cosh derivative supplies exactly the remaining sinh factor; the new integrand is u cubed.')
add(1,3,[N('value','Exact logarithmic value',S.log(S.Rational(16,9)))],'Enter the exact integral.','Use ln(sinh x); compute sinh at each logarithmic endpoint using exponentials, then take their ratio.')
add(1,4,[R('integrand','Transformed integrand in t',2/(1+t*t),'t'),MC('primitive','Choose an antiderivative',r'$2\tan^{-1}(e^x)+C$',r'$\tan^{-1}(e^x)+C$',r'$2\tan^{-1}x+C$')],r'With $t=e^x$, enter the new integrand and select the complete primitive.','Account for dx = dt/t as well as rewriting the hyperbolic function.')
add(1,5,[N('area','Exact area',S.Rational(7,24))],'Enter the exact area.','The difference cosh 3x minus sinh 3x is exp(-3x), which stays positive.')
add(1,6,[N('value','Exact value of V divided by pi',S.Rational(15,64)-S.log(2)/4)],r'Enter $V/\pi$; keep the factor $\pi$ in your written volume.','Square the radius for volume, use sinh squared 2x = (cosh 4x - 1)/2, and retain the scaled upper limit.')
# 4.2: branches, shifts and the transformed limits are assessed explicitly.
stop(2,[MC('sub','Which substitution removes this root?',r'$2x=5\sin u$',r'$2x=5\sinh u$',r'$2x=5\cosh u$')])
add(2,'yt1',[N('A','Coefficient A',S.Rational(1,2)),P('argument','Inverse-sinh argument in x',(2*x+3)/2,'x')],r'Write the antiderivative as $A\sinh^{-1}(g(x))+C$ and enter $A$ and $g(x)$.','Complete the square as (2x + 3) squared + 4. The substitution v = 2x + 3 contributes an extra factor one half.')
add(2,'yt2',[N('lo','Lower u limit',S.log(2)),N('hi','Upper u limit',S.log(3)),N('value','Exact integral',S.log(S.Rational(3,2)))],'Enter both transformed limits and the final logarithm.','Use the exponential definition of cosh at ln 2 and ln 3; dx and the root then cancel exactly.')
add(2,1,[N('A','Constant A',16),N('B','Coefficient B',4),N('value','Exact integral',S.pi/12)],r'Use $A-B(x+1)^2$ for the completed square, then enter the integral.','Complete the square before choosing a circular substitution. Change the limits after the shift.')
add(2,2,[MC('value','Choose the exact integral',r'$\frac12\tan^{-1}\frac{\sqrt3}{2}$',r'$\tan^{-1}\frac{\sqrt3}{2}$',r'$\frac\pi6$')],'Select the exact inverse-trigonometric result.','The standard arctangent result includes a reciprocal scale factor; sqrt(3)/2 is not tan(pi/3).')
add(2,3,[N('hi','Upper u limit',S.log(3)),N('A','Coefficient A',10),N('B','Coefficient B',S.Rational(9,2))],r'After carrying out the substitution, write the value as $A+B\ln3$ and enter $A,B$.','The transformed integrand is 9 cosh squared u. Compute sinh 2u at the exact upper limit.')
add(2,4,[MC('primitive','Choose an antiderivative',r'$\sqrt{25+x^2}+C$',r'$2\sqrt{25+x^2}+C$',r'$\frac12\ln(25+x^2)+C$')],'Select the primitive and explain your direct substitution on paper.','The numerator is one half of the derivative of 25 + x squared; a hyperbolic substitution adds unnecessary work.')
add(2,5,[N('A','Coefficient A',S.Rational(3,2)),N('B','Coefficient B',S.Rational(9,4))],r'Write the exact area as $A\pi+B\sqrt3$.','Use symmetry, then x = 3 sin u. The transformed upper angle is pi/6, not pi/3.')
add(2,6,[N('A','Correct multiplier A',S.Rational(1,3))],r'Correct the result to $A\cosh^{-1}(3x)+C$ and explain the missing factor.','Differentiate the proposed answer: the inner factor 3 must be compensated.')
# 4.3: inverse parts and a rational half-angle substitution.
stop(3,[MC('reason','Why does the proposed primitive fail?',r'$\dfrac{\mathrm d}{\mathrm dx}\sinh^{-1}x=\dfrac1{\sqrt{1+x^2}}$',r'$\dfrac{\mathrm d}{\mathrm dx}\sinh^{-1}x=\cosh^{-1}x$',r'$\sinh^{-1}x=\dfrac1{\sinh x}$')])
add(3,'yt1',[N('A','Coefficient A',S.Rational(1,6))],r'After showing parts, write the result as $x\tanh^{-1}(3x)+A\ln(1-9x^2)+C$.','Parts leaves minus the integral of 3x/(1 - 9x squared). The logarithmic term therefore has a positive coefficient.')
add(3,'yt2',[N('A','Multiplier A',S.Rational(1,2)),P('g','Arctangent argument g(x)',x+2,'x')],r'Write the result as $A\tan^{-1}(g(x))+C$.','Factor out 2 and complete the remaining square before reading the standard arctangent integral.')
add(3,1,[N('A','Coefficient A',S.Rational(1,2))],r'Write the result as $x\sin^{-1}(2x)+A\sqrt{1-4x^2}+C$, showing the integration-by-parts steps.','The derivative of arcsin(2x) is 2/sqrt(1 - 4x squared). Integrating the remainder introduces a second minus sign.')
add(3,2,[N('lo','Lower-endpoint primitive value',-1),N('L','Logarithmic part L',S.log(1+S.sqrt(2)))],r'For the primitive $x\sinh^{-1}x-\sqrt{1+x^2}$, enter its value at 0. Write the final integral as $L+1-\sqrt2$ and enter $L$.','The primitive is minus one at zero; do not drop that lower-end contribution.')
add(3,3,[N('A','Multiplier A',S.Rational(1,6)),P('g','Inverse-tanh argument g(x)',(2*x+1)/3,'x')],r'Write the answer as $A\tanh^{-1}(g(x))+C$.','Both the factor 2 in 2x + 1 and the scale 3 in the denominator affect the multiplier.')
add(3,4,[R('g','Transformed integrand in t',1/(t*t+t+1),'t'),N('value','Exact definite integral',S.pi/(3*S.sqrt(3)))],'Enter the rational integrand after the half-angle substitution, then the exact integral.','After replacing sin x and dx, complete the square t squared + t + 1 = (t + 1/2) squared + 3/4.')
add(3,5,[N('A','Sine coefficient A',S.Rational(1,5)),N('B','Cosine coefficient B',S.Rational(-2,5))],r'Write the answer as $e^x(A\sin2x+B\cos2x)+C$ after applying parts twice.','Name both integrals. Substitution returns the original integral; collect it before dividing by 5.')
add(3,6,[N('A','Coefficient of pi',S.Rational(1,4)),N('B','Coefficient of ln 2',S.Rational(-1,2))],r'After verifying the derivative, write the exact integral as $A\pi+B\ln2$.','The two rational terms in the derivative cancel. Evaluate F at 1 and 0 only after that verification.')
# 4.4: recurrence coefficients, nonzero boundaries and base cases.
stop(4,[N('base','Correct I0',S.E-1),MC('valid','Can the recurrence be used at n = 0?','No. Its derivation requires n at least 1.','Yes. Substitute zero in every occurrence of n.','Yes. Every boundary term vanishes.')])
add(4,'yt1',[N('a','Left coefficient a',3),P('b','Coefficient b(n)',-n),N('value','Exact I1',(2*S.E**3+1)/9)],r'Write $aI_n=e^3+b(n)I_{n-1}$ and enter $I_1$.','Take v = exp(3x)/3. The base integral is (exp(3) - 1)/3, not exp(3)/3.')
add(4,'yt2',[N('base','Exact J0',S.log(S.Rational(3,2))),N('value','Exact J2',4*S.log(S.Rational(3,2))-S.Rational(3,2))],'Show the algebraic rewrite, then enter the base case and J2.','First J1 = 1 - 2J0. Apply the recurrence again with n = 2, retaining both copies of the base logarithm.')
add(4,1,[N('lower','Lower boundary contribution',-S.E),P('b','Coefficient b(n)',-n),N('value','Exact I1',S.E**2)],r'Write $I_n=2^ne^2+L+b(n)I_{n-1}$, with lower-boundary contribution $L$. Enter $L,b(n),I_1$.','The lower endpoint is 1, so its x power is one and the lower e term does not vanish.')
add(4,2,[MC('sign','Choose the recurrence',r'$J_n=nJ_{n-1}-e^{-1}$',r'$J_n=-nJ_{n-1}-e^{-1}$',r'$J_n=nJ_{n-1}+e^{-1}$'),N('value','Exact J2',2-5/S.E)],'Select the relation after showing the parts calculation, then enter J2.','The primitive of exp(-x) is negative. The remaining integral has a positive coefficient n.')
add(4,3,[N('base','Exact L0',S.E-1),N('value','Exact L3',6-2*S.E)],'Enter the base integral and L3 after deriving the recurrence.','For positive n the lower term ln(1) to the nth power vanishes; start the chain from L0 = e - 1.')
add(4,4,[N('b','Multiplier of M(n-1)',-3),N('value','Exact M2',9*S.log(S.Rational(4,3))-S.Rational(5,2))],r'Write $M_n=\frac1n+bM_{n-1}$; enter $b$ and $M_2$.','Rewrite x as (x + 3) - 3. Use the same denominator and limits in every family member.')
add(4,5,[MC('restriction','Smallest allowed integer n',r'$n=1$',r'$n=0$',r'$n=-1$'),N('base','Correct I0',S.E**2-1)],'Enter the restriction on the claimed formula and the separately evaluated base integral.','The lower endpoint vanishes for positive powers only. The constant integrand factor at n = 0 must be integrated directly.')
add(4,6,[R('value','K(n) as a function of n',1/((n+1)*(n+2))),R('ratio','K(n) divided by K(n-1)',n/(n+2))],'Enter the exact general value and recurrence ratio.','Expand x to the n times (1 - x), integrate both powers, then divide by the corresponding formula at n - 1.')
# 4.5: parity, circular/hyperbolic sign differences and surviving endpoints.
stop(5,[N('even','Base value for I8',S.pi/2),N('odd','Base value for I7',1)])
add(5,'yt1',[P('b','Coefficient b(n)',n-1),N('value','Exact C4',3*S.pi/16)],r'After deriving $nC_n=b(n)C_{n-2}$, enter $b(n)$ and $C_4$.','The quarter-period boundary terms vanish for n at least 2. An even power chain ends at C0 = pi/2.')
add(5,'yt2',[N('a','Boundary multiplier a',S.Rational(4,3)),N('b','Boundary base b',S.Rational(5,3)),P('p','Previous-integral coefficient p(n)',n-1),N('value','Exact U2',S.Rational(10,9)+S.log(3)/2)],r'Write $nU_n=ab^{n-1}+p(n)U_{n-2}$. Enter the boundary data and $U_2$.','At ln 3, sinh is 4/3 and cosh is 5/3. In the cosh recurrence the previous-integral term has a plus sign.')
add(5,1,[N('sign','Multiplier of the boundary power',-1),N('value','Exact I2',S.pi/8-S.Rational(1,4))],r'Write the boundary term as $c\,2^{-n/2}$ and enter $c$ and $I_2$.','At pi/4 both sine and cosine are positive. The minus sign comes from the primitive of sine.')
add(5,2,[N('endpoint','Upper tangent value',1/S.sqrt(3)),N('value','Exact T2',1/S.sqrt(3)-S.pi/6)],'Enter tan(pi/6) and T2 after deriving the relation.','Use tan squared = sec squared - 1. The upper tangent is 1/sqrt(3), not sqrt(3).')
add(5,3,[MC('relation','Choose the complete recurrence',r'$(n-1)I_n=2^{(n-2)/2}+(n-2)I_{n-2}$',r'$nI_n=2^{n/2}-(n-2)I_{n-2}$',r'$(n-1)I_n=(n-2)I_{n-2}$'),N('base','Exact I2',1),N('value','Exact I4',S.Rational(4,3))],'Select the relation after deriving it and enter the base and requested integral.','The secant endpoint term at pi/4 is nonzero. Collect I_n terms after replacing tan squared by sec squared - 1.')
add(5,4,[MC('identity','Which identity gives the reduction?',r'$\tanh^2x=1-\operatorname{sech}^2x$',r'$\tanh^2x=1+\operatorname{sech}^2x$',r'$\tanh^2x=\operatorname{sech}^2x-1$'),N('b','Value of tanh at the upper endpoint',S.Rational(3,5))],'Choose the identity and enter the exact endpoint value used in the boundary term.','Isolate one tanh squared and integrate tanh to the n-2 times sech squared by the inner derivative.')
add(5,5,[N('value','Exact integral',5*S.pi/32)],'Enter the exact sixth-power integral.','Reduce by two from I6 to I4, I2 and I0. Keep the final factor pi/2.')
add(5,6,[MC('sign','Sign of the previous-integral term','Plus (n - 1) times C(n - 2).','Minus (n - 1) times C(n - 2).','There is no previous-integral term.')],'Explain the sign using the hyperbolic identity before selecting it.','Replace sinh squared by cosh squared - 1 inside the negative remaining integral.')
# 4.6: supplied derivatives, two applications of parts, negative indices.
stop(6,[MC('valid','Can n = -1 be used in this proved relation?','No. The established index domain excludes it.','Yes. Negative indices are always valid.','Yes. A zero coefficient makes the calculation valid.')])
add(6,'yt1',[P('a','Coefficient a(n)',n+1),P('b','Coefficient b(n)',2*n)],r'Write $a(n)K_n=3^n+b(n)K_{n-1}$ after differentiating and integrating.','Replace x by (2 + x) - 2 in the differentiated product; the endpoint at x = 1 gives 3 to the nth power.')
add(6,'yt2',[R('ratio','B(n) divided by B(n-1)',n/(n+3)),N('base','Base integral B0',S.Rational(1,3))],'Enter the recurrence ratio and its base integral.','Choose v = -(1 - x) cubed / 3. The remaining integrand is the difference of the preceding and current family members.')
add(6,1,[P('b','Coefficient b(n)',4*n),N('value','Exact I2',S.Rational(83,15))],r'Write $(2n+1)I_n=3^n+b(n)I_{n-1}$ and enter $I_2$.','In the derivative, x squared = (2 + x squared) - 2. This changes the coefficient of the preceding integral.')
add(6,2,[MC('relation','Choose the relation for n at least 2',r'$I_n=\frac1\pi-\frac{n(n-1)}{\pi^2}I_{n-2}$',r'$I_n=\frac1\pi+\frac{n(n-1)}{\pi^2}I_{n-2}$',r'$I_n=\frac1\pi-\frac n\pi I_{n-1}$')],'Show both parts calculations before choosing the complete relation.','The first boundary is 1/pi; the second integration by parts contributes a minus sign and a second factor 1/pi.')
add(6,3,[R('ratio','C(n) divided by C(n-1)',n/(n+4)),N('value','Exact C2',S.Rational(1,60))],'Enter the derived ratio and C2.','Integrate (1 - x) cubed to minus (1 - x) to the fourth / 4. Use C0 = 1/4.')
add(6,4,[N('a','Rational constant a',S.Rational(1,40)),N('b','Inverse-tangent coefficient b',S.Rational(1,16))],r'Use $n=-1$ in your relation and write $J_{-2}=a+b\tan^{-1}(1/2)$.','The base 4 + x squared stays positive, so integer negative powers are valid. Rearrange the relation at n = -1, not -2.')
add(6,5,[R('general','K(n) as a function of n',1/(n+1)+2/(n+2)+1/(n+3)),N('zero','Exact K0',S.Rational(7,3)),N('one','Exact K1',S.Rational(17,12)),MC('claim','Does the proposed recurrence survive n = 1?','No. Its proposed value is 7/12, but the integral is 17/12.','Yes. Both sides equal 17/12.','Yes. Both sides equal 7/12.')],'Enter the direct integral formula, the two base checks and your conclusion.','Expand the square and integrate all three powers; a nonzero boundary cannot simply be omitted.')
add(6,6,[P('b','Coefficient of L(n-1)',n),N('boundary','Boundary contribution',-1),N('value','Exact L3',6*S.E-16)],'Enter the previous-integral coefficient, boundary contribution and L3.','Use v = -exp(1 - x). Start at L0 = e - 1 and apply the positive-index relation three times.')
# 4.7: arc length is checked through the derivative, positive arc factor and endpoints.
stop(7,[N('chord','Straight-line lower bound on length',5),MC('valid','Can an arc length of 4.8 be correct?','No. It is shorter than the chord.','Yes. The curve can be shorter than its chord.','Yes. A negative gradient reduces the length.')])
add(7,'yt1',[N('value','Exact arc length',S.Rational(13,3))],'Enter the length after showing the derivative and arc integral.','The derivative is 2 sqrt(x), so the square root in the length formula contains 1 + 4x.')
add(7,'yt2',[MC('integral','Choose the required definite integral',r'$\int_0^1\sqrt{1+\tanh^2x}\,\mathrm dx$',r'$\int_0^1\operatorname{sech}x\,\mathrm dx$',r'$\int_0^1\sqrt{1+\cosh^2x}\,\mathrm dx$')],'Select the length integral, leaving it unevaluated as requested.','The derivative of ln(cosh x) is tanh x. The identity with sech squared has a minus sign, not the required plus sign.')
add(7,1,[N('length','Exact length',S.Rational(2,3)*(8-2*S.sqrt(2)))],'Enter the exact length.','Differentiate first: y prime is sqrt(x + 1). The extra one in the arc formula makes the integrand sqrt(x + 2).')
add(7,2,[MC('factor','Choose the simplified arc factor',r'$\sec x$',r'$\tan x$',r'$-\sec x$'),N('length','Exact logarithmic length',S.log(2+S.sqrt(3)))],'Choose the positive arc factor and enter the exact logarithm after proving the simplification.','Cos x stays positive on the stated interval. Use the MF19 secant integral and evaluate sec x + tan x at both ends.')
add(7,3,[N('a','Positive endpoint a',S.log((3+S.sqrt(13))/2))],'Enter the exact positive endpoint.','The arc factor is cosh x, so the length is sinh a. Invert that value and use the principal logarithmic form.')
add(7,4,[N('length','Length from the integral',3*S.sqrt(5)),N('chord','Distance between endpoints',3*S.sqrt(5))],'Calculate the integral and the endpoint distance independently.','The gradient is -2, but its square is positive 4. The interval width is 3.')
add(7,5,[N('length','Exact length',S.Rational(3,4))],'Enter the exact length without finding y.','The given derivative is sinh x. The arc factor is the positive cosh x, whose integral is sinh x.')
add(7,6,[MC('integral','Choose the transformed length integral',r'$2\int_0^{\sinh^{-1}1}\cosh^2u\,\mathrm du$',r'$\int_0^{\sinh^{-1}1}\cosh^2u\,\mathrm du$',r'$2\int_0^1\sinh^2u\,\mathrm du$'),N('L','Logarithmic term L',S.log(1+S.sqrt(2)))],r'Write the final length as $\sqrt2+L$ after showing the substitution; enter $L$.','Use y prime = x/2. Substituting x = 2 sinh u changes both the arc factor and dx.')
# 4.8: parametrisation, orientation and repeated traversal.
stop(8,[N('traced','Length traced by the integral',4*S.pi),N('once','Circumference traced once',2*S.pi)])
add(8,'yt1',[N('speed','Parametric speed',3),N('length','Exact length',S.pi)],'Enter the constant speed and arc length.','Square and add both parameter derivatives; multiply the resulting speed by the difference of the two parameter limits.')
add(8,'yt2',[N('speed','Polar arc factor',3),N('length','Exact length',S.pi)],'Enter the polar arc factor and length.','The sine and cosine squares add to one after differentiating the radius.')
add(8,1,[MC('integral','Choose the arc integral',r'$\int_0^{\sqrt3}\sqrt{1+t^2}\,\mathrm dt$',r'$\int_0^{\sqrt3}(1+t)\,\mathrm dt$',r'$\int_0^{\sqrt3}\sqrt{1+t^4}\,\mathrm dt$'),N('b','Logarithmic coefficient b',S.Rational(1,2))],r'Write the final length as $\sqrt3+b\ln(2+\sqrt3)$ and enter $b$.','Here dx/dt = 1 and dy/dt = t. Substitution t = sinh u yields cosh squared u, not cosh u.')
add(8,2,[N('length','Exact length',2*S.sqrt(2)),MC('geometry','Which geometric check applies?','The curve traces the straight segment x + y = 2.','The curve traces a quarter-circle of radius 2.','The curve traces a full circle of radius 2.')],'Enter the length and the matching geometric explanation.','The common positive factor is 4 sin t cos t; also add x and y before interpreting the curve.')
add(8,3,[N('length','Exact length',16)],'Enter the exact length.','Use 1 - cos theta = 2 sin squared(theta/2). The half-angle sine is non-negative on the requested interval.')
add(8,4,[N('b','Positive angular endpoint b',S.log(4))],'Enter the exact endpoint.','The arc factor is sqrt(2) exp(theta). Cancel the common sqrt(2) after integrating; do not cancel the minus-one endpoint term.')
add(8,5,[MC('integral','Choose the complete parametric integral',r'$\int_0^{\pi/2}\sqrt{\sin^2t+4\cos^2(2t)}\,\mathrm dt$',r'$\int_0^{\pi/2}\sqrt{\sin^2t+\cos^2(2t)}\,\mathrm dt$',r'$\int_0^{\pi/2}\sqrt{\cos^2t+4\sin^2(2t)}\,\mathrm dt$')],'Leave the selected integral unevaluated.','Differentiate sin(2t) with its inner factor 2, then square the entire derivative.')
add(8,6,[N('L','Logarithmic term L',S.log(1+S.sqrt(2))),N('a','Coefficient of sqrt 2',1)],r'Write the length as $a\sqrt2+L$ and enter both terms.','The polar arc factor is 2 sqrt(1 + theta squared). The upper angle is 1, not the endpoint radius 2.')
# 4.9: the perpendicular radius and curved surface are kept distinct from volume.
stop(9,[P('radius','Perpendicular radius in t',2+t,'t')])
add(9,'yt1',[N('area','Curved area',12*S.pi),MC('geometry','Choose the geometric surface','Lateral surface of a cylinder of radius 3 and length 2.','Two circular end faces of radius 3.','Surface of a sphere of radius 3.')],'Enter the curved area and identify its geometric check.','The arc factor is 1 and radius is the constant 3. End faces are not included in curved area.')
add(9,'yt2',[N('area','Curved area',8*S.pi),MC('geometry','Choose the geometric interpretation','A hemisphere of radius 2, without its base.','A complete sphere of radius 2.','A disc of radius 2.')],'Enter the curved area and its geometric interpretation.','The parameter speed is 2 and the radius about the x-axis is 2 sin t.')
add(9,1,[N('a','Multiplier a',S.Rational(1,2)),P('g','Linear radicand g(x)',4*x+9,'x'),N('area','Curved area',S.pi*(17*S.sqrt(17)-27)/6)],r'First simplify $y\sqrt{1+(y\prime)^2}=a\sqrt{g(x)}$, then enter the area.','Square the complete derivative 1/(2 sqrt(x + 2)). Combining the two roots produces a factor one half.')
add(9,2,[P('radius','Radius as a function of x',x,'x'),N('area','Curved area',2*S.pi*(5*S.sqrt(5)-2*S.sqrt(2))/3)],'Enter the radius and exact area.','Rotation about the y-axis uses the horizontal distance x, even though the equation is given as y in terms of x.')
add(9,3,[N('speed','Parametric speed',3),N('area','Curved area',18*S.pi),MC('geometry','Choose the geometric surface','A hemisphere of radius 3, without its base.','A full sphere of radius 3.','A cylinder of radius 3 and height 3.')],'Enter the speed, surface area and geometric meaning.','The radius about the y-axis is 3 sin t. Do not use the vertical coordinate as the radius.')
add(9,4,[P('radius','Non-negative radius in x',2*x,'x'),N('area','Correct curved area',18*S.pi*S.sqrt(5))],'Enter the distance to the axis and corrected positive area.','For non-negative x, the distance is the absolute value of y, namely 2x. The squared derivative still gives arc factor sqrt(5).')
add(9,5,[N('area','Exact curved area',S.pi*(17*S.sqrt(17)-5*S.sqrt(5))/6)],'Enter the exact curved area.','Use radius y = t, not x = t squared. The parameter arc factor is sqrt(4t squared + 1).')
add(9,6,[N('value','Exact area divided by pi',S.Rational(15,16)+S.log(2))],r'Enter $S/\pi$ after simplifying the hyperbolic integrand.','For y = cosh x the arc factor is also cosh x, so integrate cosh squared x and retain the factor 2 pi.')
# 4.10: compare the same rectangle heights on correctly matched intervals.
stop(10,[MC('height','Which rectangle is above the decreasing curve?',r'The left-endpoint rectangle of height $e^{-2}$.',r'The right-endpoint rectangle of height $e^{-3}$.','Neither rectangle has a positive height.')])
add(10,'yt1',[MC('comparison','Where do the r = 2 through n terms lie?','Below the curve on the intervals making up [1,n].','Above the curve on [1,n].','Below the curve on [0,n+1].'),N('missing','First term to restore',S.Rational(1,3))],'Identify the rectangle comparison and missing first term before evaluating the integral.','For a decreasing function the right-endpoint terms from 2 through n omit f(1); add that term after the comparison.')
add(10,'yt2',[N('A','Numerator A',2*(S.E**2-1))],r'Write the difference as $A/n$, then enter the exact numerator $A$.','The width is 2/n and the two unmatched endpoint heights are exp(2) and 1.')
add(10,1,[R('lower','Strict lower bound in n',S.Rational(1,2)-1/(n+2)),R('upper','Strict upper bound in n',S.Rational(3,4)-1/(n+1))],'Enter your two exact bounds after showing the rectangle placements.','For the lower bound integrate from 1 to n + 1. For the upper bound integrate from 1 to n and restore f(1) = 1/4.')
add(10,2,[MC('comparison','Choose a correct strict comparison for n > 1',r'$\ln n<\sum_{r=1}^n\frac1r<1+\ln n$',r'$\sum_{r=1}^n\frac1r<\ln n$',r'$1+\ln n<\sum_{r=1}^n\frac1r$')],'Explain the endpoint mismatch, then select the corrected comparison.','Right rectangles over [1,n] begin with the term r = 2, not r = 1. The missing term equals 1.')
add(10,3,[N('lower','Lower rectangle estimate',S.Rational(39,32)),N('upper','Upper rectangle estimate',S.Rational(47,32))],'Enter both exact estimates.','The function increases, so left endpoints give the lower estimate. Multiply the sum of four heights by width 1/4.')
add(10,4,[N('number','Least number of rectangles',320)],'Enter the least permitted positive integer.','Use width 4/n and endpoint-height difference 1 - 1/5. The required inequality is non-strict.')
add(10,5,[MC('comparison','Position of the height sqrt(r) rectangle on [r-1,r]','Above the increasing curve.','Below the increasing curve.','It crosses below then above the increasing curve.'),N('A','Coefficient of n to the power 3/2',S.Rational(2,3))],'State the comparison on each interval and enter the coefficient in the integrated lower bound.','The maximum of sqrt(x) on [r - 1,r] is sqrt(r); compare each unit-width area before summing.')
add(10,6,[R('lower','Strict lower bound in n',S.Rational(1,3)-1/(n+1))],'Enter the lower bound after drawing the matching unit rectangles.','Left rectangles for the decreasing function run from 3 to n + 1. Evaluate minus 1/x at those endpoints.')
# 4.11: distinguish a limiting finite sum from an infinite-series conclusion.
stop(11,[MC('conclusion','What follows from the given upper bound?','It does not decide convergence or divergence.','The series must diverge.','The series must converge to 1.')])
add(11,'yt1',[N('limit','Exact limit',S.log(2))],'Enter the exact limit after identifying the width and limiting integral.','Rewrite 1/(n + r) as (1/n)/(1 + r/n). The interval is [0,1].')
add(11,'yt2',[N('A','Upper-bound coefficient A',1)],r'Write your integral upper bound as $A/N$, with $N>0$, and enter $A$.','Right-endpoint rectangles for the decreasing tail lie below the integral from N to infinity, not from N + 1.')
add(11,1,[N('limit','Exact limit',S.Rational(1,3))],'Enter the area limit and show the independent summation-formula check on paper.','The width is 1/n, the sampled height is (r/n) squared and the full interval is [0,1].')
add(11,2,[MC('value','Choose the exact limiting integral value',r'$\frac12\tan^{-1}\frac32$',r'$\tan^{-1}\frac32$',r'$\frac13\tan^{-1}\frac23$')],'Identify a width and interval on paper before selecting the exact result.','Take width 3/n on [0,3], with height 1/(4 + x squared). The standard arctangent scale is 2.')
add(11,3,[N('limit','Limit written using e',(S.E-1/S.E)/2),N('A','Numerator of the upper-minus-lower gap',(S.E+1/S.E)/2-1)],r'Write the limiting value using exponentials and the estimate gap as $A/n$.','The right rectangles lie above cosh on [0,1]; the unmatched endpoint heights are cosh 1 and cosh 0.')
add(11,4,[MC('comparison','Choose the lower comparison',r'$\sum_{r=1}^n\frac1{\sqrt{r+2}}>2(\sqrt{n+3}-\sqrt3)$',r'$\sum_{r=1}^n\frac1{\sqrt{r+2}}<2(\sqrt{n+3}-\sqrt3)$',r'$\sum_{r=1}^n\frac1{\sqrt{r+2}}>2(\sqrt{n+2}-\sqrt2)$'),MC('conclusion','Consequence as n tends to infinity','The partial sums diverge to positive infinity.','The series converges to a finite sum.','A diverging lower bound gives no conclusion.')],'Select the comparison and its consequence after deriving the integral bound.','For the decreasing shifted-root function, compare the sum to the integral from 1 to n + 1.')
add(11,5,[N('upper','Integral upper bound',S.log(2)),MC('reason','Why does a finite upper bound suffice?','The partial sums are increasing and bounded above.','The terms are positive, which alone proves convergence.','The upper bound grows without limit.')],'Give an integral upper bound and the reason it proves convergence.','The question asks for an integral comparison. Use the positive decreasing function 1/(x(x + 1)) from 1 to infinity.')
add(11,6,[N('lower','Lower coefficient of exp(-N)',1/S.E),N('upper','Upper coefficient of exp(-N)',1)],r'Write the strict bounds as $a e^{-N}$ and $b e^{-N}$; enter $a,b$.','Integrate from N + 1 for the lower bound and from N for the upper bound. Do not replace the argument with the geometric-series formula.')
# 4.12: every part remains visible in the original multi-part question.
stop(12,[MC('method','What should be done first?','Name the common integral and substitute the relation from part (a).','Evaluate both integrals numerically before relating them.','Replace the surface formula by the volume formula.')])
add(12,'yt1',[P('a','Coefficient a(n)',n+1),P('b','Coefficient b(n)',n),N('value','Exact I2',S.Rational(7,3))],r'Write $a(n)I_n=2^n+b(n)I_{n-1}$ and enter $I_2$.','Differentiate the supplied product, then replace x by (1 + x) - 1 before integrating.')
add(12,'yt2',[N('length','Arc length',2*S.sqrt(2)),N('area','Polar area',1+3*S.pi/8)],'Enter both exact values, using the appropriate separate formulas.','Length uses the square root of r squared plus r prime squared; area uses one half of r squared.')
add(12,1,[N('a','Positive a',4),N('b','Shift b',2),N('lo','Lower transformed u limit',-2),N('hi','Upper transformed u limit',1),MC('integral','Choose the exact integral',r'$\frac13\left(\sin^{-1}\frac14+\frac\pi6\right)$',r'$\sin^{-1}\frac14+\frac\pi6$',r'$\frac13\left(\sin^{-1}\frac14-\frac\pi6\right)$')],r'In part (b) use $u=3x-2$; check both new limits and the final value.','Complete the square first. The differential contributes 1/3, and arcsin(-1/2) contributes a negative lower value.')
add(12,2,[N('derivative','Numerator of the derivative over sqrt(1+4x^2)',2),N('primitive','Coefficient of sqrt(1+4x^2) in the primitive',S.Rational(-1,2)),N('A','Algebraic part A',(1-S.sqrt(2))/2),N('L','Logarithmic part L',S.log(1+S.sqrt(2))/2)],r'For part (c), write the definite integral as $A+L$, with $A$ algebraic and $L$ logarithmic. Check the derivative and primitive coefficients as well.','Differentiate the scaled inverse, use parts, and keep the lower primitive value -1/2.')
add(12,3,[N('base','Exact I0',(1-S.exp(-2))/2),N('value','Exact I3',(3-19*S.exp(-2))/8)],'Enter I0 and I3 after proving the reduction formula.','The primitive of exp(-2x) is -exp(-2x)/2. Apply the recurrence at indices 1, 2 and 3 from the separately integrated base.')
add(12,4,[P('b','Coefficient b(n)',2*n),N('base','Exact K(-1)',S.pi/(3*S.sqrt(3))),N('value','Exact K(-2)',S.Rational(1,8)+S.pi/(6*S.sqrt(3)))],r'Write $(2n+1)K_n=4^n+b(n)K_{n-1}$, then check both negative-index integrals.','The base 1 + 3x squared is positive. Use the standard arctangent form for K(-1) and substitute n = -1 in the recurrence.')
add(12,5,[N('a','Boundary multiplier a',S.Rational(3,4)),N('b','Boundary base b',S.Rational(5,4)),N('value','Exact J3',S.Rational(57,64))],r'Write $nJ_n=ab^{n-1}+(n-1)J_{n-2}$ and enter $J_3$.','At ln 2, sinh is 3/4 and cosh is 5/4. For the odd chain begin with J1 = 3/4.')
add(12,6,[N('length','Exact arc length',S.Rational(2,3)*(5*S.sqrt(5)-3*S.sqrt(3))),P('radius','Radius in x',x,'x'),N('surface','Exact curved area',24*S.pi*S.sqrt(3)/5)],'Check the length, rotation radius and exact curved area for the three parts.','The arc factor is sqrt(x + 3). After substituting u = x + 3, keep x = u - 3 in the surface integrand.')
add(12,7,[N('a','Multiplier of sin(t) cos(t) in ds/dt',6),N('surface','Exact curved area',24*S.pi/5),MC('symmetry','Why is the area the same about the other axis?','The generating arc is symmetric about y = x.','The radius is constant on the arc.','Surface area is always independent of the rotation axis.')],'Check the arc factor, area and symmetry explanation.','About the y-axis the radius is 2 cos cubed t. The generating arc interchanges x and y under reflection in y = x.')
add(12,8,[N('a','Multiplier of (1-sin theta) in the squared arc factor',8),N('length','Exact arc length',8)],'Check the squared arc factor and final length after showing the half-angle sign choice.','The half-angle difference cos(theta/2) - sin(theta/2) is non-negative throughout the stated angular interval.')
add(12,9,[N('a','Coefficient a',S.Rational(31,8)),N('b','Coefficient b',5*S.sqrt(5)/8)],r'Write the requested relation as $S=\pi(as+b)$ without evaluating either original integral.','Name J as the integral of x squared times the arc factor. The differentiated product gives s + 16J = 5 sqrt(5).')
add(12,10,[R('upper','Strict upper bound in n',S.Rational(4,9)-1/(n+2)),R('lower','Strict lower bound in n',S.Rational(1,3)-1/(n+3))],'Enter both bounds after the unit-rectangle proof.','The upper comparison must restore the missing term 1/9; the lower comparison extends the endpoint to n + 1.')
add(12,11,[MC('curve','Which function has the sampled heights?',r'$f(x)=(1+x)^{-2}$',r'$f(x)=(1+x)^{-1}$',r'$f(x)=(1+2x)^{-2}$'),N('lo','Lower interval endpoint',0),N('hi','Upper interval endpoint',2),N('gap','Numerator A in gap A/n',S.Rational(16,9)),N('limit','Exact limit',S.Rational(2,3))],'Identify the curve, interval, rectangle gap and limit in order.','Factor out width 2/n, not 1/n. The last sampling point is x = 2; endpoint heights are 1 and 1/9.')
add(12,12,[R('g','Transformed integrand in t',1/(4+t*t),'t'),MC('value','Choose the exact value',r'$\frac12\tan^{-1}\frac12$',r'$\tan^{-1}\frac12$',r'$\frac14\tan^{-1}\frac12$'),R('derivative','Derivative of the returned primitive, written in t',(1+t*t)/(2*(4+t*t)),'t')],'Check the transformed integrand, exact value and derivative verification.','Use dt/dx = (1 + t squared)/2 when differentiating the returned inverse-tangent expression.')
# Fresh Practice and Review: three distinct method families per lesson, each with a new-data partner.
def fresh(lesson,j,v,prompt,fields,solution,hint):
 assert(lesson,j,v)not in VARIANTS
 VARIANTS[lesson,j,v]=dict(prompt=prompt,fields=fields,solution=solution,hint=hint)
for v in [0,1]:
 A,k,B,m=[(6,2,-4,2),(10,5,9,3)][v]
 primitive=A*S.cosh(k*x)/k+B*S.tanh(m*x)/m
 verify(f'fresh 1.1.{v} differentiated primitive',S.diff(primitive,x),A*S.sinh(k*x)+B/S.cosh(m*x)**2)
 fresh(1,1,v,rf'Find $\int({tex(A*S.sinh(k*x)+B*S.sech(m*x)**2)})\,\mathrm dx$. Write your full primitive, then enter its coefficients $a,b$ in $a\cosh({k}x)+b\tanh({m}x)+C$.',[N('a','Coefficient a',S.Rational(A,k)),N('b','Coefficient b',S.Rational(B,m))],rf'Use reverse differentiation, compensating for both inner derivatives. $$\int {A}\sinh({k}x)\,\mathrm dx={tex(S.Rational(A,k))}\cosh({k}x),$$ $$\int {B}\operatorname{{sech}}^2({m}x)\,\mathrm dx={tex(S.Rational(B,m))}\tanh({m}x).$$ Add the two terms and the arbitrary constant. Differentiation restores the factors {k} and {m}.','Divide each coefficient by its own inner derivative, and retain its sign.')
 lo,hi=[(2,5),(3,4)][v];ratio=S.Rational(hi*hi+1,2*hi)/S.Rational(lo*lo+1,2*lo)
 verify(f'fresh 1.2.{v} endpoint ratio',S.cosh(S.log(hi))/S.cosh(S.log(lo)),ratio)
 fresh(1,2,v,rf'Evaluate $\int_{{\ln{lo}}}^{{\ln{hi}}}\tanh x\,\mathrm dx$ as one exact logarithm.',[N('value','Exact logarithmic value',S.log(ratio))],rf'Write $\tanh x=\sinh x/\cosh x$. The primitive is $\ln(\cosh x)$ because cosh is positive. Evaluate both endpoints from the exponential definition: $$\cosh(\ln{hi})={tex(S.Rational(hi*hi+1,2*hi))},\quad\cosh(\ln{lo})={tex(S.Rational(lo*lo+1,2*lo))}.$$ Subtract the logarithms to obtain $\ln({tex(ratio)})$.','Integrate to ln(cosh x), not ln(sinh x); subtract endpoint logarithms by taking a ratio.')
 A,k,q=[(2,2,3),(3,1,2)][v];value=S.Rational(A,k)*(1-S.Rational(1,q**k))
 verify(f'fresh 1.3.{v} exact area',S.integrate(A*S.exp(-k*x),(x,0,S.log(q))),value)
 fresh(1,3,v,rf'Find the area bounded by $y={A}(\cosh({k}x)-\sinh({k}x))$, the horizontal axis and $x=0$, $x=\ln{q}$.',[N('area','Exact area',value)],rf'The exponential definitions give $y={A}e^{{-{k}x}}>0$, so the integral is the area. $$A=\left[-{tex(S.Rational(A,k))}e^{{-{k}x}}\right]_0^{{\ln{q}}}={tex(S.Rational(A,k))}\left(1-{tex(S.Rational(1,q**k))}\right)={tex(value)}.$$ The lower endpoint contributes the positive first term.','Replace cosh minus sinh by a decaying exponential, check positivity, then integrate both endpoints.')
 a,k,q=[(2,3,3),(3,2,2)][v];upper=S.Rational(a,k)*S.Rational(q*q-1,2*q);value=S.log(q)/k
 fresh(2,1,v,rf'Using ${k}x={a}\sinh u$, evaluate $\int_0^{{{tex(upper)}}}\frac{{\mathrm dx}}{{\sqrt{{{a*a}+{k*k}x^2}}}}$ exactly.',[N('limit','Upper u limit',S.log(q)),N('value','Exact integral',value)],rf'On the positive interval the root is ${a}\cosh u$ and $\mathrm dx={tex(S.Rational(a,k))}\cosh u\,\mathrm du$. Thus the transformed integrand is ${tex(S.Rational(1,k))}$. The upper value satisfies $\sinh u={tex(S.Rational(q*q-1,2*q))}$, giving $u=\ln{q}$. Hence $$I={tex(S.Rational(1,k))}\int_0^{{\ln{q}}}1\,\mathrm du={tex(value)}.$$','Change dx and the root, then determine the upper hyperbolic argument from its exponential definition.')
 verify(f'fresh 2.1.{v} transformed root cancellation',S.diff(a*S.sinh(t)/k,t)/(a*S.cosh(t)),S.Rational(1,k))
 a,b=[(3,4),(5,12)][v];value=S.sqrt(a*a+b*b)-a
 verify(f'fresh 2.2.{v} direct root integral',S.integrate(x/S.sqrt(x*x+a*a),(x,0,b)),value)
 fresh(2,2,v,rf'Find $\int_0^{b}\frac{{x}}{{\sqrt{{x^2+{a*a}}}}}\,\mathrm dx$ by a direct substitution.',[N('value','Exact integral',value)],rf'Put $u=x^2+{a*a}$, so $\mathrm du=2x\,\mathrm dx$. The limits become ${a*a}$ and ${a*a+b*b}$. $$I=\frac12\int_{{{a*a}}}^{{{a*a+b*b}}}u^{{-1/2}}\,\mathrm du=[\sqrt u]_{{{a*a}}}^{{{a*a+b*b}}}={tex(S.sqrt(a*a+b*b))}-{a}={tex(value)}.$$','The numerator is proportional to the derivative of the radicand, so use that radicand directly.')
 a,k=[(2,1),(4,2)][v];value=S.pi/(6*k)
 verify(f'fresh 2.3.{v} circular-root integral',S.integrate(1/S.sqrt(1-t*t),(t,0,S.Rational(k,a)))/k,value)
 fresh(2,3,v,rf'Evaluate $\int_0^1\frac{{\mathrm dx}}{{\sqrt{{{a*a}-{k*k}x^2}}}}$ using a circular substitution.',[N('value','Exact integral',value)],rf'Put ${k}x={a}\sin u$, choosing $0\le u\le\pi/6$ so cos u is non-negative. Then $\mathrm dx=({a}/{k})\cos u\,\mathrm du$ and the root is ${a}\cos u$. The integral becomes $$I={tex(S.Rational(1,k))}\int_0^{{\pi/6}}1\,\mathrm du={tex(value)}.$$','Use sine for a difference of squares; compensate for the coefficient of x and transform both endpoints.')
 k=[3,4][v];primitive=x*S.asinh(k*x)-S.sqrt(1+k*k*x*x)/k
 verify(f'fresh 3.1.{v} inverse-function parts',S.diff(primitive,x),S.asinh(k*x))
 fresh(3,1,v,rf'Use integration by parts to find $\int\sinh^{{-1}}({k}x)\,\mathrm dx$. Write it as $x\sinh^{{-1}}({k}x)+a\sqrt{{1+{k*k}x^2}}+C$ and enter $a$.',[N('a','Coefficient a',-S.Rational(1,k))],rf'Take $u=\sinh^{{-1}}({k}x)$ and $\mathrm dv=\mathrm dx$. Then $$I=x\sinh^{{-1}}({k}x)-\int\frac{{{k}x}}{{\sqrt{{1+{k*k}x^2}}}}\,\mathrm dx.$$ In the remaining integral put $w=1+{k*k}x^2$, so $\mathrm dw={2*k*k}x\,\mathrm dx$. This gives $$I=x\sinh^{{-1}}({k}x)-{tex(S.Rational(1,k))}\sqrt{{1+{k*k}x^2}}+C.$$','For an inverse function, integrate the implicit factor 1 and differentiate the inverse.')
 a=[3,5][v];value=S.pi/(4*a)
 verify(f'fresh 3.2.{v} rational standard form',S.integrate(1/(a*a+x*x),(x,0,a)),value)
 fresh(3,2,v,rf'Choose a suitable standard form or substitution to evaluate $\int_0^{a}\frac{{\mathrm dx}}{{{a*a}+x^2}}$.',[N('value','Exact integral',value)],rf'Use $x={a}\tan u$ with limits $0$ and $\pi/4$. The factors $\sec^2u$ cancel: $$I={tex(S.Rational(1,a))}\int_0^{{\pi/4}}1\,\mathrm du={tex(value)}.$$ Equivalently use the primitive $({tex(S.Rational(1,a))})\tan^{{-1}}(x/{a})$.','Recognise a squared scale in the denominator; the reciprocal scale remains outside the inverse tangent.')
 k,m=[(2,3),(3,2)][v];aa=S.Rational(k,k*k+m*m);bb=-S.Rational(m,k*k+m*m);primitive=S.exp(k*x)*(aa*S.sin(m*x)+bb*S.cos(m*x))
 verify(f'fresh 3.3.{v} parts-twice primitive',S.diff(primitive,x),S.exp(k*x)*S.sin(m*x))
 fresh(3,3,v,rf'Find $\int e^{{{k}x}}\sin({m}x)\,\mathrm dx$ by parts twice. Write the result as $e^{{{k}x}}(a\sin({m}x)+b\cos({m}x))+C$.',[N('a','Sine coefficient a',aa),N('b','Cosine coefficient b',bb)],rf'Let $I$ be the given integral and $J=\int e^{{{k}x}}\cos({m}x)\,\mathrm dx$. Integrating the exponential in each parts step gives $$I=\frac1{{{k}}}e^{{{k}x}}\sin({m}x)-\frac{{{m}}}{{{k}}}J,$$ $$J=\frac1{{{k}}}e^{{{k}x}}\cos({m}x)+\frac{{{m}}}{{{k}}}I.$$ Substitute the second into the first and collect $I$. Hence $$I={tex(primitive)}+C.$$','Introduce the companion cosine integral, substitute it back and collect the original integral before dividing.')
 k=[1,2][v];value=S.simplify(S.integrate(x*S.exp(k*x),(x,0,1)))
 fresh(4,1,v,rf'For $I_n=\int_0^1x^ne^{{{k}x}}\,\mathrm dx$, derive a reduction formula for $n\ge1$. Use it to find $I_1$.',[N('value','Exact I1',value)],rf'Use $u=x^n$, $\mathrm dv=e^{{{k}x}}\mathrm dx$. With $v=e^{{{k}x}}/{k}$ the positive-index lower boundary vanishes, so $${k}I_n=e^{{{k}}}-nI_{{n-1}}.$$ Integrate the base directly: $$I_0=\frac{{e^{{{k}}}-1}}{{{k}}}.$$ Substituting $n=1$ gives $$I_1=\frac{{({k}-1)e^{{{k}}}+1}}{{{k*k}}}={tex(value)}.$$','Derive the endpoint term and compute I0 separately before substituting n = 1.')
 a=[4,5][v];value=a*a*S.log(S.Rational(a+1,a))-a+S.Rational(1,2)
 verify(f'fresh 4.2.{v} rational division',S.integrate(x*x/(a+x),(x,0,1)),value)
 fresh(4,2,v,rf'Define $J_n=\int_0^1\frac{{x^n}}{{{a}+x}}\,\mathrm dx$. Derive a relation with $J_{{n-1}}$ and evaluate $J_2$.',[N('base','Exact J0',S.log(S.Rational(a+1,a))),N('value','Exact J2',value)],rf'Use $x^n=x^{{n-1}}(x+{a})-{a}x^{{n-1}}$. Thus $$J_n=\frac1n-{a}J_{{n-1}},\qquad J_0=\ln\frac{{{a+1}}}{{{a}}}.$$ Successive substitution gives $J_1=1-{a}J_0$ and $$J_2=\frac12-{a}(1-{a}J_0)={tex(value)}.$$','Use algebraic division before attempting parts, and retain the logarithmic base value in both reductions.')
 p=[2,1][v];upper=S.exp(p);value=S.exp(p)*(p*p-2*p+2)-2
 primitive=x*(S.log(x)**2-2*S.log(x)+2)
 verify(f'fresh 4.3.{v} log-square primitive',S.diff(primitive,x),S.log(x)**2)
 fresh(4,3,v,rf'Obtain a recurrence for $L_n=\int_1^{{e^{p}}}(\ln x)^n\,\mathrm dx$ and use it to evaluate $L_2$.',[N('value','Exact L2',value)],rf'Integrating the factor 1 by parts gives $$L_n=[x(\ln x)^n]_1^{{e^{p}}}-nL_{{n-1}}={p}^ne^{p}-nL_{{n-1}}\quad(n\ge1).$$ The base is $L_0=e^{p}-1$. Apply the relation twice, or verify the primitive $x((\ln x)^2-2\ln x+2)$. At the limits, $$L_2=e^{p}({p*p}-{2*p}+2)-2={tex(value)}.$$','At x = 1 the positive log powers vanish, but the base integral still subtracts 1.')
 power=[3,7][v];value=S.integrate(S.sin(x)**power,(x,0,S.pi/2))
 fresh(5,1,v,rf'For $I_n=\int_0^{{\pi/2}}\sin^n x\,\mathrm dx$, derive the reduction formula and evaluate $I_{power}$.',[N('value','Exact integral',value)],rf'Write $\sin^nx=\sin^{{n-1}}x\sin x$ and integrate by parts. The boundary is zero for $n\ge2$; use $\cos^2x=1-\sin^2x$ to obtain $$nI_n=(n-1)I_{{n-2}}.$$ For the odd index chain, start from $I_1=1$. Repeated multiplication by $(n-1)/n$ gives $$I_{power}={tex(value)}.$$','This is an odd-power chain, so the base is I1 rather than I0.')
 q=[4,5][v];value=S.Rational(q**4-1,8*q*q)+S.log(q)/2
 verify(f'fresh 5.2.{v} cosh-square endpoint',S.sinh(2*S.log(q))/4+S.log(q)/2,value)
 fresh(5,2,v,rf'Evaluate $\int_0^{{\ln{q}}}\cosh^2x\,\mathrm dx$ exactly, using an identity or the power reduction.',[N('value','Exact integral',value)],rf'Use $\cosh^2x=(1+\cosh2x)/2$. Then $$I=\left[\frac x2+\frac14\sinh2x\right]_0^{{\ln{q}}}.$$ The exponential definition gives $\sinh(2\ln{q})={tex(S.Rational(q**4-1,2*q*q))}$. Therefore $$I={tex(value)}.$$','The cosh-square identity has a plus one; the primitive includes both a linear and a hyperbolic term.')
 angle=[S.pi/6,S.pi/3][v];T=S.tan(angle);value=S.simplify(T**3/3-T+angle)
 verify(f'fresh 5.3.{v} tangent-fourth integral',S.integrate(S.tan(x)**4,(x,0,angle)),value)
 fresh(5,3,v,rf'Derive a reduction formula for $T_n=\int_0^{{{tex(angle)}}}\tan^nx\,\mathrm dx$ and hence evaluate $T_4$.',[N('value','Exact T4',value)],rf'Use $\tan^2x=\sec^2x-1$ to obtain $$T_n=\frac{{\tan^{{n-1}}({tex(angle)})}}{{n-1}}-T_{{n-2}}.$$ Since $T_0={tex(angle)}$ and $\tan({tex(angle)})={tex(T)}$, $$T_4=\frac{{({tex(T)})^3}}3-{tex(T)}+{tex(angle)}={tex(value)}.$$','Retain the actual upper tangent value. The recurrence is not the pi/4 special case unless that is the supplied endpoint.')
 a=[3,4][v];value=a*a+S.Rational(2*a,3)+S.Rational(1,5)
 verify(f'fresh 6.1.{v} quadratic square integral',S.integrate((a+x*x)**2,(x,0,1)),value)
 fresh(6,1,v,rf'Let $I_n=\int_0^1({a}+x^2)^n\,\mathrm dx$. Differentiate $x({a}+x^2)^n$ to obtain a recurrence, then find $I_2$.',[P('b','Coefficient b(n)',2*a*n),N('value','Exact I2',value)],rf'The product derivative is $$(2n+1)({a}+x^2)^n-{2*a}n({a}+x^2)^{{n-1}}.$$ Integrate it to obtain $$(2n+1)I_n={a+1}^n+{2*a}nI_{{n-1}}.$$ With $I_0=1$ this yields $I_2={tex(value)}$. Check by expanding $({a}+x^2)^2$ and integrating each power.','Rewrite x squared as (a + x squared) - a inside the differentiated expression.')
 m=[4,5][v];value=S.Rational(2,S.prod(range(m+1,m+4)))
 verify(f'fresh 6.2.{v} polynomial product integral',S.integrate(x*x*(1-x)**m,(x,0,1)),value)
 fresh(6,2,v,rf'For $B_n=\int_0^1x^n(1-x)^{m}\,\mathrm dx$, derive a relation with $B_{{n-1}}$ for $n\ge1$, then find $B_2$.',[R('ratio','B(n) divided by B(n-1)',n/(n+m+1)),N('value','Exact B2',value)],rf'Take $u=x^n$ and $v=-(1-x)^{{{m+1}}}/{m+1}$. Both boundary terms vanish, and the remaining integral is $$B_n=\frac n{{{m+1}}}(B_{{n-1}}-B_n).$$ Thus $$(n+{m+1})B_n=nB_{{n-1}}.$$ Starting from $B_0=1/{m+1}$ gives $$B_2=\frac2{{{m+3}}}\frac1{{{m+2}}}\frac1{{{m+1}}}={tex(value)}.$$','After parts, retain the extra factor (1 - x): it is the difference between two members of the same family.')
 a=[3,1][v];aa=S.Rational(1,2*a*a*(a*a+1));bb=S.Rational(1,2*a**3)
 primitive=x/(2*a*a*(a*a+x*x))+S.atan(x/a)/(2*a**3)
 verify(f'fresh 6.3.{v} negative-power primitive',S.diff(primitive,x),1/(a*a+x*x)**2)
 fresh(6,3,v,rf'Let $J_n=\int_0^1({a*a}+x^2)^n\,\mathrm dx$ for integer $n$. Derive a recurrence using $x({a*a}+x^2)^n$ and express $J_{{-2}}$ as $A+B\tan^{{-1}}(1/{a})$.',[N('A','Rational part A',aa),N('B','Inverse-tangent coefficient B',bb)],rf'The positive base makes the product differentiation valid for negative integer indices. Integration gives $$(2n+1)J_n=({a*a+1})^n+{2*a*a}nJ_{{n-1}}.$$ Put $n=-1$ and use $J_{{-1}}=\frac1{{{a}}}\tan^{{-1}}(1/{a})$. Solving for $J_{{-2}}$ gives $$J_{{-2}}={tex(aa)}+{tex(bb)}\tan^{{-1}}(1/{a}).$$','Use the recurrence at n = -1 to reach J(-2); divide only after checking the coefficient is nonzero.')
 # Geometric practice uses fresh equations, non-negative arc elements and exact checks.
 k,b=[(1,8),(2,6)][v];value=S.Rational(2,3*k*k)*((1+k*k*b)**S.Rational(3,2)-1)
 verify(f'fresh 7.1.{v} power-curve length',S.integrate(S.sqrt(1+k*k*x),(x,0,b)),value)
 fresh(7,1,v,rf'Find the length of $y={tex(S.Rational(2*k,3))}x^{{3/2}}$ from $x=0$ to $x={b}$.',[N('length','Exact length',value)],rf'Differentiate: $y\prime={k}\sqrt x$. Therefore $$s=\int_0^{b}\sqrt{{1+{k*k}x}}\,\mathrm dx.$$ Set $u=1+{k*k}x$ and change the limits to 1 and {1+k*k*b}. Then $$s=\left[{tex(S.Rational(2,3*k*k))}(1+{k*k}x)^{{3/2}}\right]_0^{b}={tex(value)}.$$','Differentiate before selecting a substitution; the one inside the arc-length root must not be omitted.')
 a,q=[(3,2),(2,5)][v];value=S.Rational(a*(q*q-1),2*q)
 verify(f'fresh 7.2.{v} catenary length',a*S.sinh(S.log(q)),value)
 fresh(7,2,v,rf'Find the arc length of $y={a}\cosh(x/{a})$ on $0\le x\le {a}\ln{q}$.',[N('length','Exact length',value)],rf'The derivative is $\sinh(x/{a})$, so the positive arc factor is $\cosh(x/{a})$. $$s=\left[{a}\sinh(x/{a})\right]_0^{{{a}\ln{q}}}={a}\sinh(\ln{q})={tex(value)}.$$ The inner derivative in y cancels the outside factor, while integration restores it.','Use cosh squared minus sinh squared = 1 and keep the inner scale when integrating the arc factor.')
 m,c,lo,hi=[(3,1,0,2),(-4,2,-1,2)][v];value=(hi-lo)*S.sqrt(1+m*m)
 verify(f'fresh 7.3.{v} line chord',S.sqrt((hi-lo)**2+(m*(hi-lo))**2),value)
 fresh(7,3,v,rf'Use the arc-length integral to find the length of the line $y={tex(m*x+c)}$ between $x={lo}$ and $x={hi}$. Check using its endpoints.',[N('length','Integral length',value),N('chord','Endpoint distance',value)],rf'The derivative is the constant {m}, so $$s=\int_{{{lo}}}^{{{hi}}}\sqrt{{1+({m})^2}}\,\mathrm dx={hi-lo}\sqrt{{{1+m*m}}}={tex(value)}.$$ The coordinate differences are $\Delta x={hi-lo}$ and $\Delta y={m*(hi-lo)}$. Their Pythagorean distance gives the same value.','Square the signed gradient before taking the root; use the difference of the x-limits as the interval width.')
 a,lo,hi=[(2,S.pi/4,S.pi),(4,0,S.pi/3)][v];value=a*(hi-lo)
 verify(f'fresh 8.1.{v} circle speed',a*a*S.sin(t)**2+a*a*S.cos(t)**2,a*a)
 fresh(8,1,v,rf'Find the length of $x={a}\cos t$, $y={a}\sin t$ for ${tex(lo)}\le t\le{tex(hi)}$.',[N('speed','Constant speed',a),N('length','Exact length',value)],rf'The derivatives are $-{a}\sin t$ and ${a}\cos t$. Their squared sum is ${a*a}$, so speed is {a}. $$s={a}\left({tex(hi)}-({tex(lo)})\right)={tex(value)}.$$ This counts only the requested parameter interval.','Square both parameter derivatives and add them before integrating; use the stated interval rather than a full turn.')
 a=[3,5][v];value=4*a
 verify(f'fresh 8.2.{v} cardioid squared arc factor',(a*(1+S.cos(t)))**2+(-a*S.sin(t))**2,4*a*a*S.cos(t/2)**2)
 fresh(8,2,v,rf'Find the length of the polar arc $r={a}(1+\cos\theta)$, $0\le\theta\le\pi$.',[N('length','Exact length',value)],rf'Differentiate $r\prime=-{a}\sin\theta$. The squared arc factor is $${2*a*a}(1+\cos\theta)={4*a*a}\cos^2(\theta/2).$$ Because the half-angle cosine is non-negative on this interval, $$s=\int_0^\pi {2*a}\cos(\theta/2)\,\mathrm d\theta=\left[{4*a}\sin(\theta/2)\right]_0^\pi={value}.$$','Use the half-angle identity before taking a root, and justify the sign on the permitted angle interval.')
 a,k,q=[(2,1,3),(3,2,2)][v];value=S.Rational(a*(q-1),k)*S.sqrt(1+k*k)
 verify(f'fresh 8.3.{v} spiral length',S.integrate(a*S.sqrt(1+k*k)*S.exp(k*t),(t,0,S.log(q)/k)),value)
 fresh(8,3,v,rf'Calculate the length of $r={a}e^{{{k}\theta}}$ for $0\le\theta\le{tex(S.log(q)/k)}$.',[N('length','Exact length',value)],rf'The derivative of the radius is ${a*k}e^{{{k}\theta}}$. Thus the arc factor is ${a}\sqrt{{{1+k*k}}}e^{{{k}\theta}}$. Integrating between the angular limits gives $$s={tex(S.Rational(a,k))}\sqrt{{{1+k*k}}}\left(e^{{{k}({tex(S.log(q)/k)})}}-1\right)={tex(value)}.$$','The upper bound is an angle; it makes the exponential equal to the stated integer, while the lower bound still contributes one.')
 m,b=[(1,3),(2,2)][v];value=S.pi*m*b*b*S.sqrt(1+m*m)
 verify(f'fresh 9.1.{v} conical surface',2*S.pi*S.integrate(m*x*S.sqrt(1+m*m),(x,0,b)),value)
 fresh(9,1,v,rf'The segment $y={tex(m*x)}$, $0\le x\le{b}$, is revolved about the $x$-axis. Find the curved area, excluding the base.',[N('area','Exact curved area',value)],rf'The radius is $y={tex(m*x)}\ge0$ and the arc factor is $\sqrt{{{1+m*m}}}$. Hence $$S=2\pi\int_0^{b}{tex(m*x)}\sqrt{{{1+m*m}}}\,\mathrm dx={tex(value)}.$$ For a geometric check the cone has radius {m*b} and slant length ${b}\sqrt{{{1+m*m}}}$, so $\pi r l$ agrees.','Use circumference times arc element for surface area; a base disc is excluded by the question.')
 a,b=[(1,2),(2,3)][v];value=S.Rational(2,3)*S.pi*a*a*((1+S.Rational(b*b,a*a))**S.Rational(3,2)-1)
 verify(f'fresh 9.2.{v} parabolic y-axis surface',2*S.pi*S.integrate(x*S.sqrt(1+x*x/(a*a)),(x,0,b)),value)
 fresh(9,2,v,rf'Find the curved area when $y=\frac{{x^2}}{{{2*a}}}$, $0\le x\le{b}$, is revolved about the $y$-axis.',[N('area','Exact curved area',value)],rf'The perpendicular radius is $x$ and $y\prime=x/{a}$. Thus $$S=2\pi\int_0^{b}x\sqrt{{1+\frac{{x^2}}{{{a*a}}}}}\,\mathrm dx.$$ Put $u=1+x^2/{a*a}$, so $x\,\mathrm dx={tex(S.Rational(a*a,2))}\,\mathrm du$. The transformed limits are 1 and ${tex(1+S.Rational(b*b,a*a))}$. $$S=\left[{tex(S.Rational(2*a*a,3))}\pi u^{{3/2}}\right]_1^{{{tex(1+S.Rational(b*b,a*a))}}}={tex(value)}.$$','The rotation axis fixes radius x. Change the limits consistently when replacing x squared by the new variable.')
 a=[4,5][v];curved=2*S.pi*a*a;total=3*S.pi*a*a
 verify(f'fresh 9.3.{v} hemispherical curved area',2*S.pi*S.integrate(a*a*S.sin(t),(t,0,S.pi/2)),curved)
 fresh(9,3,v,rf'The arc $x={a}\cos t$, $y={a}\sin t$, $0\le t\le\pi/2$, is revolved about the $x$-axis. Find (a) the curved area and (b) the total area including its single flat base.',[N('curved','Curved area',curved),N('total','Total area including the base',total)],rf'The parameter speed is {a}; the radius is ${a}\sin t$. $$S_{{\mathrm{{curved}}}}=2\pi\int_0^{{\pi/2}}{a*a}\sin t\,\mathrm dt={tex(curved)}.$$ The single base has area $\pi({a})^2={a*a}\pi$. Therefore $$S_{{\mathrm{{total}}}}={tex(total)}.$$ These are different answers because part (b) explicitly includes the end face.','Use the surface formula for the curved area first; add one disc only when the requested total includes it.')
 a,b=[(2,2),(1,3)][v];gap=S.Rational(b)*(S.Rational(1,a)-S.Rational(1,a+b));minimum=S.ceiling(100*gap)
 fresh(10,1,v,rf'The integral of $f(x)=\frac1{{{a}+x}}$ over $[0,{b}]$ is estimated by $n$ equal rectangles. Write $U-L=A/n$ and find the least $n$ ensuring $U-L\le0.01$.',[N('gap','Numerator A',gap),N('n','Least integer n',minimum)],rf'The width is ${b}/n$. Since the function decreases, the unmatched heights give $$U-L=\frac{{{b}}}n\left(\frac1{{{a}}}-\frac1{{{a+b}}}\right)=\frac{{{tex(gap)}}}n.$$ Require this to be at most $1/100$. Thus $n\ge{tex(100*gap)}$ and the least integer is {minimum}.','For a decreasing curve the height difference is left value minus right value; multiply it by the width.')
 count,B=[(4,2),(3,1)][v];h=S.Rational(B,count);lower=sum(h*(1+(j*h)**2)for j in range(count));upper=lower+h*B*B
 verify(f'fresh 10.2.{v} endpoint cancellation',sum(h*(1+(j*h)**2)for j in range(1,count+1))-lower,h*B*B)
 fresh(10,2,v,rf'Use {count} equal rectangles to bound $\int_0^{B}(1+x^2)\,\mathrm dx$. Give the exact lower and upper estimates.',[N('lower','Lower estimate',lower),N('upper','Upper estimate',upper)],rf'The function increases on this interval. Use left endpoints for $L$ and right endpoints for $U$, with width ${tex(h)}$. $$L={tex(h)}\sum_{{j=0}}^{{{count-1}}}\left(1+({tex(h)}j)^2\right)={tex(lower)}.$$ All inner heights cancel in the difference, leaving $$U-L={tex(h)}(({1+B*B})-1)={tex(h*B*B)}.$$ Hence $U={tex(upper)}$.','List the left sample points first; there are exactly n heights, and the upper sum replaces the first endpoint by the last.')
 a=[3,4][v];lo=S.Rational(1,a+1)-1/(n+a+1);hi=S.Rational(1,(a+1)**2)+S.Rational(1,a+1)-1/(n+a)
 fresh(10,3,v,rf'For $n\ge2$, use unit-width rectangles to bound $\sum_{{r=1}}^n\frac1{{(r+{a})^2}}$ strictly above and below.',[R('lower','Strict lower bound in n',lo),R('upper','Strict upper bound in n',hi)],rf'Take the positive decreasing function $f(x)=(x+{a})^{{-2}}$. Left rectangles over $[1,n+1]$ lie above the integral, so $$\int_1^{{n+1}}f(x)\,\mathrm dx={tex(lo)}<\sum_{{r=1}}^nf(r).$$ Right rectangles over $[1,n]$ omit $f(1)=1/{(a+1)**2}$. Restoring it gives $$\sum_{{r=1}}^nf(r)<\frac1{{{(a+1)**2}}}+\int_1^nf(x)\,\mathrm dx={tex(hi)}.$$','Use different final endpoints for the lower and upper comparisons, and restore the missing first term only on the upper side.')
 a=[2,3][v];value=S.Rational(1,a)-S.Rational(1,a+1)
 verify(f'fresh 11.1.{v} limiting rational integral',S.integrate(1/(a+x)**2,(x,0,1)),value)
 fresh(11,1,v,rf'Evaluate $\lim_{{n\to\infty}}\sum_{{r=1}}^n\frac{{n}}{{({a}n+r)^2}}$ by identifying an area.',[N('limit','Exact limit',value)],rf'Rewrite each term as $\frac1n({a}+r/n)^{{-2}}$. These are right rectangles of width $1/n$ for a continuous function on $[0,1]$. Therefore $$\lim\sum_{{r=1}}^n\frac{{n}}{{({a}n+r)^2}}=\int_0^1\frac{{\mathrm dx}}{{({a}+x)^2}}=\left[-\frac1{{{a}+x}}\right]_0^1={tex(value)}.$$','Factor out 1/n before reading the sampled function; the shift is part of the function, not the rectangle width.')
 c,d=[(3,1),(8,1)][v];value=2*(S.sqrt(d+c)-S.sqrt(d))
 verify(f'fresh 11.2.{v} shifted-root limiting area',S.integrate(1/S.sqrt(x),(x,d,d+c)),value)
 fresh(11,2,v,rf'Identify a rectangle width and interval, then find $\lim_{{n\to\infty}}\sum_{{r=1}}^n\frac{{{c}}}{{n\sqrt{{{d}+{c}r/n}}}}$.',[N('width','Numerator of the rectangle width',c),N('lo','Lower endpoint',d),N('hi','Upper endpoint',d+c),N('limit','Exact limit',value)],rf'Take width ${c}/n$ and $f(x)=x^{{-1/2}}$ on $[{d},{d+c}]$. The sampled arguments are ${d}+{c}r/n$, so the limiting integral is $$\int_{{{d}}}^{{{d+c}}}x^{{-1/2}}\,\mathrm dx=[2\sqrt x]_{{{d}}}^{{{d+c}}}={tex(value)}.$$','The total interval length is n times the width. Read the first and last limiting arguments before integrating.')
 p,den=[(2,100),(4,3000)][v];minimum=1
 while (p-1)*minimum**(p-1)<den:minimum+=1
 fresh(11,3,v,rf'For the positive tail $R_N=\sum_{{r=N+1}}^\infty r^{{-{p}}}$, obtain an integral upper bound and find the least integer $N$ for which that bound guarantees $R_N<1/{den}$.',[R('bound','Upper bound as a function of n',1/((p-1)*n**(p-1))),N('N','Least N',minimum)],rf'The decreasing tail rectangles lie strictly below the integral from $N$ to infinity. Thus $$0<R_N<\int_N^\infty x^{{-{p}}}\,\mathrm dx=\frac1{{{p-1}N^{{{p-1}}}}}.$$ It suffices to make this upper bound at most $1/{den}$. Therefore $N^{{{p-1}}}\ge{tex(S.Rational(den,p-1))}$ and the least guaranteed integer is {minimum}. The actual tail need not first meet the target at that integer.','Use the integral from N, not N + 1, for the upper tail bound. A strict tail bound allows the computed integral bound to equal the tolerance.')
 m=[4,5][v];power=2*m;integral=S.integrate(S.cos(x)**power,(x,0,S.pi/2));volume=S.pi*integral
 fresh(12,1,v,rf'Derive the recurrence for $I_n=\int_0^{{\pi/2}}\cos^n x\,\mathrm dx$. Hence find the volume when $y=\cos^{m}x$, $0\le x\le\pi/2$, is revolved about the $x$-axis.',[N('I','Required cosine-power integral',integral),N('volume','Exact volume',volume)],rf'Parts gives $nI_n=(n-1)I_{{n-2}}$ for $n\ge2$, with $I_0=\pi/2$. For volume the radius must be squared, so the required power is {power}: $$I_{power}={tex(integral)},\qquad V=\pi I_{power}={tex(volume)}.$$ Surface area would use a different formula and is not required.','The recurrence must be applied to twice the power in y because volume uses the squared radius.')
 a,q=[(2,2),(3,3)][v];length=S.Rational(a*(q*q-1),2*q);area_over_pi=a*a*(S.Rational(q**4-1,4*q*q)+S.log(q))
 verify(f'fresh 12.2.{v} catenary surface',2*a*a*S.integrate(S.cosh(t)**2,(t,0,S.log(q))),area_over_pi)
 fresh(12,2,v,rf'For $y={a}\cosh(x/{a})$ on $0\le x\le{a}\ln{q}$, find its length and the curved area when it is revolved about the $x$-axis. Give the area as $\pi A$.',[N('length','Exact length',length),N('A','Area multiplier A',area_over_pi)],rf'The derivative is $\sinh(x/{a})$ and the positive arc factor is $\cosh(x/{a})$. Thus $$s={a}\sinh(\ln{q})={tex(length)}.$$ The rotation radius is ${a}\cosh(x/{a})$. With $u=x/{a}$, $$\frac S\pi={2*a*a}\int_0^{{\ln{q}}}\cosh^2u\,\mathrm du={a*a}\left(\frac12\sinh(2\ln{q})+\ln{q}\right)={tex(area_over_pi)}.$$','The arc factor and radius share the same hyperbolic function, but the radius also contains an outside scale.')
 a=[3,4][v];gap=a*(1-S.Rational(1,(1+a)**2));value=S.Rational(a,a+1)
 verify(f'fresh 12.3.{v} bounded limiting integral',S.integrate(1/(1+x)**2,(x,0,a)),value)
 fresh(12,3,v,rf'Let $B_n=\sum_{{r=1}}^n\frac{{{a}n}}{{(n+{a}r)^2}}$. Use rectangles to identify its interval, find $U-L$, and deduce $\lim B_n$. Write the difference as $A/n$.',[N('hi','Upper interval endpoint',a),N('A','Gap numerator A',gap),N('limit','Exact limit',value)],rf'Each term is $({a}/n)(1+{a}r/n)^{{-2}}$. The decreasing curve is $f(x)=(1+x)^{{-2}}$ on $[0,{a}]$, with width ${a}/n$. Its unmatched endpoint heights give $$U-L=\frac{{{a}}}n\left(1-\frac1{{{(1+a)**2}}}\right)=\frac{{{tex(gap)}}}n\longrightarrow0.$$ Hence the bounding rectangle sums have the same limit, $$\lim B_n=\int_0^{a}(1+x)^{{-2}}\,\mathrm dx={tex(value)}.$$','Factor out the rectangle width and identify the full interval before evaluating the endpoint-height gap.')
STOP_HINTS=[
'Use the inner derivative of the logarithm and compensate for the factor 2.',
'Choose the identity whose subtraction matches the radicand; keep the root non-negative.',
'Differentiate the proposed primitive instead of matching function names.',
'Integrate the base directly and check the index domain used to derive the relation.',
'A step-two recurrence preserves parity, so even and odd chains have different bases.',
'The stated proof domain is part of the recurrence; a negative index needs a new validity argument.',
'Compare the proposed arc length with the straight chord between its endpoints.',
'Count how many times the parameter traces the curve over the given interval.',
'The radius is the perpendicular distance to the chosen axis, not automatically y.',
'On a decreasing curve the left height is the larger height on the interval.',
'A growing upper bound does not force a growing sequence; look at which inequality is known.',
'Follow the command to relate the integrals, using the result already established.']
KEYS=['hyperbolic','techniques','inverse','reduction','trigonometric','further_reductions','arcs','parametric_polar','surfaces','rectangles','limits','mixed']
IDS=['fp2_integration_'+key for key in KEYS]
DESCRIPTIONS=[
'Integrate hyperbolic functions through reverse differentiation, logarithmic forms and identities, with exact independent checks and A4 revision.',
'Choose circular or hyperbolic substitutions, complete the square and justify branches and changed limits in exact FP2 integrals.',
'Integrate inverse functions by parts and combine rational substitutions, half-angle identities and repeated parts in exact problems.',
'Derive and use reduction formulae with valid indices, complete boundary terms and independently evaluated base integrals.',
'Reduce trigonometric and hyperbolic powers, account for signs and surviving boundaries, and select the right parity base.',
'Build further integral recurrences from supplied derivatives, repeated parts and algebra; check negative-index validity.',
'Derive the Cartesian arc-length formula, simplify the positive arc factor and check exact lengths against their chords.',
'Find parametric and polar arc lengths with correct limits, half-angle signs, tracing intervals and exact evaluation.',
'Find curved surfaces of revolution using the perpendicular radius and arc element; distinguish surface area, end faces and volume.',
'Use upper and lower rectangles to prove bounds for integrals and finite sums, match endpoints and control approximation errors.',
'Read scaled finite sums as limiting integrals and use rectangle comparisons correctly for positive tails and convergence arguments.',
'Connect FP2 integration methods, recurrences, geometry and rectangle bounds in complete multi-part examination-style problems.']
HEADINGS=[
('How do I reverse a hyperbolic derivative?','When should I rewrite before integrating?'),
('Which substitution turns this root into a square?','How do the branch and limits control the answer?'),
('Why integrate an inverse function by parts?','Which method makes the remaining integral simpler?'),
('How does a smaller index simplify an integral?','Which boundary and base values survive?'),
('Which identity lowers the power?','Why do the sign, endpoint and parity matter?'),
('How can a supplied derivative build a recurrence?','Can the recurrence be used backwards?'),
('How does a short chord produce an arc integral?','Can I simplify the positive arc factor?'),
('Which parameter describes the requested arc?','How do signs and repeated tracing affect length?'),
('Which distance is the rotation radius?','How can surface area be related to length?'),
('Which rectangles lie above the curve?','How do matching endpoints give useful bounds?'),
('Where are the width and sampling points hidden?','What can an integral bound actually prove?'),
('Which method does the command word require?','How do I connect results without unnecessary calculation?')]
TERMS=[
[('Antiderivative','A function whose derivative is the given integrand.'),('Reverse chain rule','Compensate for the non-zero inner derivative.'),('Arbitrary constant',r'Indefinite integrals include $+C$.'),('Logarithmic primitive',r'$\int f\prime/f=\ln|f|+C$ on a valid interval.'),('Hyperbolic identity',r'$\cosh^2x-\sinh^2x=1$.'),('Exact answer','Keep rational numbers, radicals and logarithms unrounded.')],
[('Radicand','The expression inside a square root.'),('Branch','An interval that fixes a root sign and gives a valid substitution.'),('Circular substitution',r'Use $x=a\sin u$ for $a^2-x^2$.'),('Hyperbolic substitution',r'Use $x=a\sinh u$ for $a^2+x^2$.'),('Changed limits','Express both original endpoints in the new variable.'),('Completed square','A shift that reveals the standard root or denominator.')],
[('Integration by parts',r'$\int u\,\mathrm dv=uv-\int v\,\mathrm du$.'),('Inverse function','Use its derivative and branch, not a reciprocal.'),('Half-angle substitution',r'$t=\tan(x/2)$ turns rational trigonometric expressions into rational functions.'),('Companion integral','A second integral introduced when applying parts twice.'),('Standard form','A familiar integral after scaling or completing the square.'),('Verification','Differentiate a proposed primitive to recover the integrand.')],
[('Reduction formula','A relation between integrals in the same indexed family.'),('Boundary term','The integrated product evaluated at both limits.'),('Base integral','A separately evaluated starting member of the family.'),('Index domain','Values of the index for which the derivation holds.'),('Algebraic division','Rewrite the numerator to lower its degree.'),('Recurrence step','The amount by which each application changes the index.')],
[('Parity','Whether an integer index is even or odd.'),('Step-two recurrence','A relation to the member two indices earlier.'),('Surviving boundary','An endpoint product that must not be discarded.'),('Circular identity',r'$\sin^2x+\cos^2x=1$.'),('Hyperbolic sign',r'$\cosh^2x-\sinh^2x=1$ has a different sign.'),('Two base values','Even and odd power chains can require different starting integrals.')],
[('Supplied derivative','A product whose derivative can be regrouped into family members.'),('Reverse recurrence','Rearrange the relation to find a lower-index member.'),('Negative index','A reciprocal power whose validity must be checked.'),('Positive base','A nonzero positive expression permits all integer powers.'),('Repeated parts','Two parts operations can reduce the index by two.'),('Counterexample','A single valid index that disproves a claimed universal recurrence.')],
[('Arc element',r'$\mathrm ds=\sqrt{1+(y\prime)^2}\,\mathrm dx$ for increasing $x$.'),('Chord','The straight segment joining two endpoints.'),('Arc length','Distance along the curve, rather than area below it.'),('Positive square root','A squared function under a root gives its absolute value.'),('Catenary','A scaled cosh curve whose arc factor can simplify.'),('Endpoint check','An arc cannot be shorter than its chord.')],
[('Parametric speed',r'$\sqrt{(x\prime)^2+(y\prime)^2}$ with derivatives in the same parameter.'),('Polar arc factor',r'$\sqrt{r^2+(r\prime)^2}$.'),('Tracing interval','Parameter values that cover exactly the requested arc.'),('Repeated traversal','The integral counts the distance on every circuit.'),('Half-angle sign','Choose the square-root sign on the whole angular interval.'),('Angular limits','Polar integration limits are angles, not endpoint Cartesian coordinates.')],
[('Rotation radius','The non-negative perpendicular distance from the curve to the axis.'),('Curved surface',r'Integrate narrow bands using $2\pi\rho\,\mathrm ds$.'),('Surface versus volume','Volume uses disc area; surface uses circumference times slant length.'),('End face','A flat disc included only when explicitly requested.'),('Generating arc','The curve revolved to sweep out the surface.'),('Related integrals','Use a differentiated expression to link surface area and arc length.')],
[('Lower estimate','A sum of rectangle areas below the curve.'),('Upper estimate','A sum of rectangle areas above the curve.'),('Endpoint height','The sample controlling each monotone rectangle.'),('Unit rectangle','Width one makes a sampled height equal its area.'),('Unmatched endpoints','Interior heights cancel in the upper-minus-lower difference.'),('Guaranteed error','The estimate gap bounds the error of either endpoint estimate.')],
[('Riemann sum','A sum of sampled heights multiplied by shrinking widths.'),('Sampling point','The function input corresponding to each rectangle.'),('Squeezing','A quantity trapped between two expressions with the same limit has that limit.'),('Positive tail','The remaining positive terms after a partial sum.'),('Finite upper bound','Together with increasing partial sums, it proves convergence.'),('Divergence comparison','A lower bound tending to infinity forces the positive partial sums to diverge.')],
[('Hence','Use the preceding established result.'),('Do not evaluate','Give the requested integral or relationship and stop there.'),('Exact value','Keep the complete symbolic value rather than a rounded decimal.'),('Method selection','Use structure, domain and the command word to choose a technique.'),('Linked geometry','Use the same arc factor while changing the rotation radius.'),('Complete argument','A final value supports but does not replace the proof or derivation.')]]
REVISION=[
r'''### Reverse derivatives and simplify first
$$\int\sinh(ax+b)\,\mathrm dx=\frac1a\cosh(ax+b)+C,$$
$$\int\cosh(ax+b)\,\mathrm dx=\frac1a\sinh(ax+b)+C,\qquad a\ne0.$$
$$\int\operatorname{sech}^2x\,\mathrm dx=\tanh x+C.$$
$$\int\tanh x\,\mathrm dx=\ln(\cosh x)+C,$$
$$\int\coth x\,\mathrm dx=\ln|\sinh x|+C\quad(x\ne0).$$
| Structure | Useful first action |
|---|---|
| linear inner argument | compensate for its derivative |
| squared sinh or cosh | use the double-angle identity |
| reciprocal function | try exponential definitions |
For area check the sign; for volume square the radius and retain the factor $\pi$.''',
r'''### Choose the root substitution
| Root | Substitution | Required sign |
|---|---|---|
| $\sqrt{a^2-x^2}$ | $x=a\sin u$ | $\cos u\ge0$ |
| $\sqrt{a^2+x^2}$ | $x=a\sinh u$ | $\cosh u>0$ |
| $\sqrt{x^2-a^2}$, $x>a$ | $x=a\cosh u$ | $u>0$ |
| $\sqrt{x^2-a^2}$, $x<-a$ | $x=-a\cosh u$ | $u>0$ |
Complete the square first. Change the differential and both limits, or return completely to the original variable before evaluating. The scale of the argument contributes a reciprocal multiplier.
MF19 also supplies the standard secant and cosecant primitives:
$$\int\sec x\,\mathrm dx=\ln|\sec x+\tan x|+C,$$
$$\int\operatorname{cosec}x\,\mathrm dx=\ln|\tan(x/2)|+C.$$
Use an interval on which the original integrand is defined.''',
r'''### Choose a method before calculating
$$\int u\,\mathrm dv=uv-\int v\,\mathrm du.$$
For an inverse function choose $u=f(x)$ and $\mathrm dv=\mathrm dx$.
$$\int\sinh^{-1}x\,\mathrm dx=x\sinh^{-1}x-\sqrt{1+x^2}+C.$$
For a rational sine-cosine expression, $t=\tan(x/2)$ gives
$$\sin x=\frac{2t}{1+t^2},\quad\cos x=\frac{1-t^2}{1+t^2},$$
$$\mathrm dx=\frac{2}{1+t^2}\,\mathrm dt.$$
Complete a quadratic square if it reveals an inverse-function integral. For an exponential times a sine or cosine, applying parts twice returns the original integral: collect it and solve. Check a primitive by differentiation.''',
r'''### Derive the relation and evaluate a base
For $k\ne0$ and a valid positive integer $n$,
$$I_n=\int_a^b x^ne^{kx}\,\mathrm dx
=\left[\frac{x^ne^{kx}}k\right]_a^b-\frac nk I_{n-1}.$$
Both endpoints belong in the boundary. An index-zero base must be calculated directly.
For $J_n=\int_0^1x^n/(a+x)\,\mathrm dx$,
$$J_n=\frac1n-aJ_{n-1},\qquad J_0=\ln\frac{a+1}{a}\quad(a>0).$$
Use the same limits for every family member. Apply the recurrence only for the indices covered by its derivation; keep exact endpoint exponentials or logarithms until the final result.''',
r'''### Power recurrences: signs, boundaries and parity
For sine or cosine powers on $[0,\pi/2]$,
$$nI_n=(n-1)I_{n-2},\quad n\ge2.$$
| Power chain | Base for sine | Base for cosine |
|---|---|---|
| even | $I_0=\pi/2$ | $I_0=\pi/2$ |
| odd | $I_1=1$ | $I_1=1$ |
For tangent powers on $[0,b]$,
$$T_n=\frac{\tan^{n-1}b}{n-1}-T_{n-2}.$$
A general endpoint need not make the boundary vanish. Hyperbolic sine uses $\cosh^2x=1+\sinh^2x$; hyperbolic cosine uses $\sinh^2x=\cosh^2x-1$. Derive the sign rather than importing the circular result.''',
r'''### Build a recurrence from a derivative
$$\frac{\mathrm d}{\mathrm dx}\{x(a+x^2)^n\}
=(2n+1)(a+x^2)^n-2an(a+x^2)^{n-1}.$$
For $a>0$, integrate over $[0,1]$:
$$(2n+1)I_n=(a+1)^n+2anI_{n-1}.$$
The positive base permits negative integer powers. To find $I_{-2}$ from $I_{-1}$, use the relation at $n=-1$ and rearrange.
| Check | Reason |
|---|---|
| original index domain | a proved positive-index relation cannot automatically be extended |
| boundary values | a zero-looking endpoint may survive |
| coefficient before division | it must be nonzero |
A supplied product derivative is a method hint, not an extra formula to memorise.''',
r'''### Cartesian arc length
$$\mathrm ds=\sqrt{1+(y\prime)^2}\,\mathrm dx,\qquad
s=\int_a^b\sqrt{1+(y\prime)^2}\,\mathrm dx.$$
1. Differentiate the original equation.
2. Square the whole derivative and add one.
3. Simplify the root, retaining the correct sign.
4. Integrate over the stated increasing $x$-limits.
$$\sqrt{g(x)^2}=|g(x)|,\qquad\sqrt{1+\sinh^2u}=\cosh u.$$
| Check | Meaning |
|---|---|
| $s\ge0$ | length cannot be negative |
| $s\ge$ chord length | the straight segment is shortest |
| length versus area | the integrands are different |
The arc-length formula is not provided in MF19.''',
r'''### Parameter and polar arc elements
$$s=\int_{t_1}^{t_2}\sqrt{(x\prime)^2+(y\prime)^2}\,\mathrm dt,$$
$$s=\int_\alpha^\beta\sqrt{r^2+(r\prime)^2}\,\mathrm d\theta.$$
Use derivatives in the same parameter. No division by $x\prime$ is needed in the parametric form. Identify exactly one traversal of the requested arc: repeated circuits are counted again.
| Situation | Decision |
|---|---|
| squared trigonometric factor | choose the absolute-value sign on the whole interval |
| polar limits | use angles, not Cartesian coordinates |
| half-angle root | check the sine or cosine sign |
Polar length is not polar area $\frac12\int r^2\,\mathrm d\theta$.''',
r'''### Curved surface, radius and axis
$$S=2\pi\int\rho\,\mathrm ds.$$
| Rotation | Perpendicular radius |
|---|---|
| about the $x$-axis | $\rho=|y|$ |
| about the $y$-axis | $\rho=|x|$ |
For a Cartesian curve use $\mathrm ds=\sqrt{1+(y\prime)^2}\,\mathrm dx$; for a parametric curve use $\sqrt{(x\prime)^2+(y\prime)^2}\,\mathrm dt$.
Only include flat end faces when explicitly requested. Volume uses disc area $\pi\rho^2$, a different formula. To relate surface to length, name the common arc integral and use a suitable product derivative to eliminate another integral. Polar surface area is outside this chapter’s Cambridge scope.''',
r'''### Rectangle direction and error control
Let $h=(b-a)/n$. For positive decreasing $f$,
$$h\sum_{r=1}^nf(a+rh)\le\int_a^bf(x)\,\mathrm dx
\le h\sum_{r=0}^{n-1}f(a+rh).$$
For an increasing function, reverse the endpoint roles.
$$U-L=h|f(a)-f(b)|.$$
For decreasing $f$ and integers $m\le n$,
$$\int_m^{n+1}f(x)\,\mathrm dx\le\sum_{r=m}^nf(r)
\le f(m)+\int_m^nf(x)\,\mathrm dx.$$
Draw the rectangles; check the first term, last term and interval before integrating. The estimate gap bounds the error of either endpoint estimate.''',
r'''### Read the width before taking a limit
For continuous $f$ and $h=(b-a)/n$,
$$\lim_{n\to\infty}h\sum_{r=1}^nf(a+rh)=\int_a^bf(x)\,\mathrm dx.$$
For a monotone function, the endpoint estimate gap tends to zero. Identify the function, width and sampling interval explicitly.
| Bound on positive partial sums | Valid conclusion |
|---|---|
| finite fixed upper bound | convergence |
| lower bound tending to infinity | divergence |
| upper bound tending to infinity | no conclusion |
For a decreasing positive tail, compare to the integrals starting at $N+1$ and $N$. Prove finite bounds first, then take limits.''',
r'''### Connect the methods
| Command | Required action |
|---|---|
| using a substitution | show the choice, differential and endpoints |
| show that | supply the complete reasoning |
| hence | use the preceding result |
| do not evaluate | establish the relation and stop |
| exact value | keep radicals, logarithms and inverse values |
Before calculating, check identities, completed squares, integration by parts, a supplied product derivative or a rectangle comparison.
For geometry write the radius and arc factor first. For a recurrence show the valid index and base integral. For a limiting sum name the width and interval. An exact final value supports the written argument; it does not replace it.''']
METHODS=[
'Recognise the reverse derivative. Compensate for the inner derivative. Use identities or exponential definitions before integrating. Check the complete primitive and any endpoint conditions.',
'Complete the square. Choose a substitution matching the radicand and original branch. Change dx and both endpoints. Simplify and evaluate exactly.',
'Choose the method from the structure. For an inverse use parts with dv = dx. For a rational trigonometric expression try a half-angle substitution. Differentiate the returned primitive to check.',
'Define every integral with the same limits. Derive the index-lowering relation. Evaluate both boundary terms and the base directly. Apply only at valid indices.',
'Choose one factor for parts or use an identity. Evaluate the real boundary terms. Collect the current-index integral. Follow the parity chain to its correct base.',
'Differentiate the supplied product. Rewrite its terms as family members. Integrate over the original limits. Check the index domain before rearranging forwards or backwards.',
'Differentiate the curve. Form the positive arc factor. Simplify and integrate over the correct limits. Compare with the endpoint chord.',
'Differentiate both parameter coordinates or the polar radius. Form the appropriate positive arc factor. Check signs and the tracing interval. Evaluate the requested arc exactly.',
'Identify the rotation axis and perpendicular radius. Choose a Cartesian or parametric arc element. Form the curved-band integral. Add end faces only if asked.',
'Draw a few rectangles. Match their heights and endpoints to the sum. State the inequality direction before integrating. Use unmatched heights to bound the error.',
'Factor out the rectangle width. Identify the sampled function and full interval. Use a common limiting integral. For infinite tails justify the correct bound direction and limiting conclusion.',
'Read the command word and original domain. Select and connect the needed methods. Keep complete intermediate steps. Check the final result without ignoring a requested relation or proof.']
# Retain the owner's complete global formula reference in the mixed lesson as live text.
reference=raw.split('## Revision Sheet',1)[1].split('## Teacher solutions',1)[0]
PARSED[-1]['main']+='\n\n### Chapter formula reference\n\n'+reference
CONFIG=dict(preservePreamble=True,name='integration',edition='v1',prefix='fp2-integration-v1',code='INT-V2',title='Integration',courseKey='maths4u-9231-fp2',source=SOURCE,base=BASE,parsed=PARSED,cells=CELLS,stops=STOPS,variants=VARIANTS,checks=CHECKS,hints=STOP_HINTS,hint=hint,images=IMAGES,workedParser=worked_review,ids=IDS,keys=KEYS,descriptions=DESCRIPTIONS,headings=HEADINGS,terms=TERMS,revision=REVISION,revisionChecks=['Reproduce the method, show its restrictions and complete a fresh exact example.']*12,mistakes=[[STOP_HINTS[i],'Retain every original domain, sign and endpoint condition.','A checked result supports the complete written method; compare it with the full solution.']for i in range(12)],prerequisites=['Use 9709 substitution, parts, partial fractions and exact notation; review FP2 hyperbolic identities and differentiation.']+['Use the preceding FP2 integration methods and their conditions; write full derivations on paper.']*11,methods=METHODS)
SOURCE_EXAMPLES=[]
def source(tag,left,right):
 verify('source '+tag,left,right);SOURCE_EXAMPLES.append(tag)
def verify_source():
 source('4.1.1 reverse chain',S.diff(S.Rational(5,2)*S.sinh(2*x-1)-S.tanh(3*x),x),5*S.cosh(2*x-1)-3/S.cosh(3*x)**2)
 source('4.1.2 endpoint ratio',S.cosh(S.log(4))/S.cosh(S.log(2)),S.Rational(17,10))
 source('4.1.3 squared-sinh area',S.integrate(S.sinh(x)**2,(x,0,S.log(3))),S.Rational(10,9)-S.log(3)/2)
 source('4.1.4 reciprocal primitive',S.diff(S.log((S.exp(x)-1)/(S.exp(x)+1)),x),2/(S.exp(x)-S.exp(-x)))
 source('4.2.1 completed-square integral',S.integrate(1/(2*S.sqrt(9-t*t)),(t,-1,1)),S.asin(S.Rational(1,3)))
 source('4.2.2 circular-root integral',S.integrate(S.sqrt(16-x*x),(x,0,2)),4*S.pi/3+2*S.sqrt(3))
 source('4.2.3 positive-root integral',S.integrate(1/S.sqrt(x*x+9),(x,0,3)).rewrite(S.log),S.log(1+S.sqrt(2)))
 branch=S.diff(-S.acosh(-x/4),x)
 source('4.2.4 negative-branch derivative squared',branch**2,1/(x*x-16));assert branch.subs(x,-5)>0
 h=S.Function('h')(x)
 source('4.3.1 inverse-parts remainder',S.diff(x*h-S.sqrt(4*x*x-1)/2,x).subs(S.diff(h,x),2/S.sqrt(4*x*x-1)),h)
 source('4.3.2 logarithmic rational primitive',S.diff(S.log((x+1)/(3-x))/4,x),1/(4-(x-1)**2))
 source('4.3.3 half-angle rational integral',S.integrate(1/(2+t*t),(t,0,1)),S.atan(1/S.sqrt(2))/S.sqrt(2))
 source('4.3.4 repeated-parts primitive',S.diff(S.exp(2*x)*(2*S.cos(x)+S.sin(x))/5,x),S.exp(2*x)*S.cos(x))
 source('4.4.1 exponential I2',S.integrate(x*x*S.exp(2*x),(x,0,1)),(S.exp(2)-1)/4)
 source('4.4.2 nonzero lower log endpoint',S.integrate(S.log(x)**2,(x,S.E,S.exp(2))),2*S.exp(2)-S.E)
 source('4.4.3 algebraic K3',S.integrate(x**3/(1+x),(x,0,1)),S.Rational(5,6)-S.log(2))
 source('4.5.1 sine fifth power',S.integrate(S.sin(x)**5,(x,0,S.pi/2)),S.Rational(8,15))
 source('4.5.2 nonzero cosine boundary',S.integrate(S.cos(x)**2,(x,0,S.pi/3)),S.sqrt(3)/8+S.pi/6)
 source('4.5.3 tangent fourth power',S.integrate(S.tan(x)**4,(x,0,S.pi/4)),S.pi/4-S.Rational(2,3))
 for j in [2,3,4,5,6]:verify('source sinh recurrence at '+str(j),S.diff(S.sinh(x)**(j-1)*S.cosh(x),x),j*S.sinh(x)**j+(j-1)*S.sinh(x)**(j-2))
 source('4.5.4 endpoint sinh-cosh product',S.sinh(S.log(2))**3*S.cosh(S.log(2)),S.Rational(5,4)*S.Rational(3,4)**3)
 source('4.6.1 quadratic-power I2',S.integrate((1+2*x*x)**2,(x,0,1)),S.Rational(47,15))
 source('4.6.2 repeated-parts J3',S.integrate(x**3*S.cos(x),(x,0,S.pi/2)),S.pi**3/8-3*S.pi+6)
 source('4.6.3 negative-index A(-2)',S.integrate(1/(1+x*x)**2,(x,0,1)),S.pi/8+S.Rational(1,4))
 source('4.7.1 power curve',S.integrate(S.sqrt(1+x),(x,0,3)),S.Rational(14,3))
 source('4.7.2 catenary',S.integrate(S.cosh(x/2),(x,0,2*S.log(3))),S.Rational(8,3))
 source('4.7.3 parabolic length',S.integrate(S.sqrt(1+x*x),(x,0,1)).rewrite(S.log),(S.sqrt(2)+S.log(1+S.sqrt(2)))/2)
 source('4.8.1 parametric length',S.integrate(2*t*S.sqrt(1+4*t*t),(t,1,2)),(17*S.sqrt(17)-5*S.sqrt(5))/6)
 source('4.8.2 absolute astroid speed',2*S.integrate(3*S.sin(t)*S.cos(t),(t,0,S.pi/2)),3)
 source('4.8.3 cardioid half arc',S.integrate(4*S.cos(t/2),(t,0,S.pi)),8)
 source('4.8.4 spiral',S.integrate(S.sqrt(5)*S.exp(2*t),(t,0,S.log(2)/2)),S.sqrt(5)/2)
 source('4.9.1 x-axis surface',2*S.pi*S.integrate(S.sqrt(2+2*x),(x,0,4)),2*S.pi*(10*S.sqrt(10)-2*S.sqrt(2))/3)
 source('4.9.2 y-axis surface',2*S.pi*S.integrate(x*S.sqrt(1+4*x*x),(x,0,1)),S.pi*(5*S.sqrt(5)-1)/6)
 source('4.9.3 astroid surface',6*S.pi*a*a*S.integrate(S.sin(t)**4*S.cos(t),(t,0,S.pi/2)),6*S.pi*a*a/5)
 source('4.9.4 differentiated link',S.diff(x*(1+4*x*x)**S.Rational(3,2),x),(1+16*x*x)*S.sqrt(1+4*x*x))
 for count in range(2,12):
  total=sum(S.Rational(1,r+1)for r in range(1,count+1));assert S.log(S.Rational(count+2,2))<total<S.Rational(1,2)+S.log(S.Rational(count+1,2))
 source('4.10.1 monotonicity derivative',S.diff(1/(x+1),x),-1/(x+1)**2)
 source('4.10.2 rectangle gap',S.Rational(2)*(1-S.Rational(1,3)),S.Rational(4,3));assert S.Rational(4,3*66)>=S.Rational(1,50)>S.Rational(4,3*67)
 source('4.10.3 power lower-area primitive',S.diff(x**3/3,x),x*x)
 source('4.11.1 rational limiting area',S.integrate(1/(1+x*x),(x,0,1)),S.pi/4)
 source('4.11.2 shifted limiting area',S.integrate(1/S.sqrt(x),(x,5,7)),2*(S.sqrt(7)-S.sqrt(5)))
 source('4.11.3 lower bound primitive',S.diff(S.log(S.log(x)),x),1/(x*S.log(x)));assert S.limit(S.log(S.log(x)),x,S.oo)==S.oo
 source('4.11.4 tail integral',S.integrate(x**-3,(x,S.Symbol('N',positive=True),S.oo)).subs(S.Symbol('N',positive=True),n),1/(2*n*n));assert S.Rational(1,2*22**2)>S.Rational(1,1000)>=S.Rational(1,2*23**2)
 source('4.12.1 mixed surface',4*S.integrate(S.sqrt(1+4*t*t),(t,0,S.Rational(3,4))).rewrite(S.log),3*S.sqrt(13)/4+S.log((3+S.sqrt(13))/2))
 source('4.12.2 cosine volume',S.pi*S.integrate(S.cos(x)**6,(x,0,S.pi/2)),5*S.pi*S.pi/32)
 source('4.12.3 rectangle squeeze area',S.integrate((1+x)**-2,(x,0,1)),S.Rational(1,2))
 # Additional teacher results verified independently of the checkpoint descriptors.
 for power,answer in [(2,S.Rational(1,60)),(3,S.Rational(1,140))]:verify('teacher polynomial beta '+str(power),S.integrate(x**power*(1-x)**3,(x,0,1)),answer)
 verify('teacher 4.6 P5 counterexample K1',S.integrate(x*(1+x)**2,(x,0,1)),S.Rational(17,12))
 verify('teacher 4.12 P6 y-axis area',2*S.integrate(x*S.sqrt(x+3),(x,0,2)),24*S.sqrt(3)/5)
 assert len(SOURCE_EXAMPLES)==43


def compact_reader_tables(value):
 """Keep all three source facts but stack the method/root inside column two on phones."""
 if isinstance(value,list):return[compact_reader_tables(v)for v in value]
 if isinstance(value,dict):return{k:compact_reader_tables(v)for k,v in value.items()}
 if not isinstance(value,str):return value
 def table(m):
  headers=re.findall(r'<th\b[^>]*>(.*?)</th>',m[1],re.S)
  if len(headers)!=3 or headers[2]not in ['Method','Simplified root']:return m[0]
  second=headers[1]if headers[2]=='Method'else'Substitution and simplified root'
  rows=[]
  for row in re.findall(r'<tr>(.*?)</tr>',m[2],re.S):
   cells=re.findall(r'<td>(.*?)</td>',row,re.S);assert len(cells)==3
   caption='Method: 'if headers[2]=='Method'else'Root: '
   rows.append('<tr><td>'+cells[0]+'</td><td>'+cells[1]+'<p><small>'+caption+cells[2]+'</small></p></td></tr>')
  return '<table><thead><tr><th scope="col">'+headers[0]+'</th><th scope="col">'+second+'</th></tr></thead><tbody>'+''.join(rows)+'</tbody></table>'
 value=re.sub(r'<table>(<thead>.*?</thead>)(<tbody>.*?</tbody>)</table>',table,value,flags=re.S)
 # These are two independent formulae; keep both visible without horizontal scrolling.
 return value.replace(r'+C,\qquad \int\coth',r'+C.\] \[\int\coth')

if __name__=='__main__':
 assert len(PARSED)==12 and len(CELLS)==102 and len(VARIANTS)==72 and len(STOPS)==12
 verify_source()
 report=build(CONFIG)
 report.update(sourceErrata=ERRATA,independentlyCheckedSourceExamples=SOURCE_EXAMPLES,diagrams=MANIFEST['illustrations'])
 # Historical authored tasks remain exactly as stored. Explain their wider prerequisite range.
 edition=json.loads((OUT/'integration-learning-v1.json').read_text(encoding='utf8'))
 for lesson in edition['lessons']:
  if lesson['id']in {l['id']for l in BASE['lessons']}:
   lesson['before']+=para('Some preserved examination problems combine several methods. Complete the related integration lessons before attempting mixed chapter problems.')
 study=json.loads((OUT/'integration-study-v1.json').read_text(encoding='utf8'))
 writejson('integration-study-v1.json',compact_reader_tables(study))
 writejson('integration-learning-v1.json',edition)
 writejson('integration-learning-v1-verification.json',report)
 writejson('integration-math-display-v1.json',MATH_DISPLAY)
