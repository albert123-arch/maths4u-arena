"""Owner FP2 Complex Numbers: full manuscript, exact checks and fresh practice."""
import fp1_owner_learning as H
from fp1_owner_learning import *
H.OUT=ROOT/'content/original/9231-fp2';OUT=H.OUT
ORIGINAL_MD=H.md;ORIGINAL_ANSWER=H.answer_html;MATH_DISPLAY={}
def polish_formula(f):
 old=f
 f=f.replace('--','+').replace('+-','-')
 for a,b in [(r'\theta/2',r'\frac{\theta}{2}'),(r'\pi/2',r'\frac{\pi}{2}'),(r'\pi/4',r'\frac{\pi}{4}'),(r'\pi/6',r'\frac{\pi}{6}')]:f=f.replace(a,b)
 assert '/'not in f,('Unreviewed slash',old)
 if f!=old:MATH_DISPLAY[old]=f
 return f

def md(raw,images=None):
 result=ORIGINAL_MD(raw,images)
 return re.sub(r'\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]',lambda m:r'\('+polish_formula(m[1])+r'\)'if m[1]is not None else r'\['+polish_formula(m[2])+r'\]',result)
H.md=md

def answer_html(fs):
 return ''.join(para(html.escape(f['label'])+': '+math(tex(S.sympify(f['expected'].replace('^','**'),locals={'i':S.I}))))if f.get('complex')else ORIGINAL_ANSWER([f])for f in fs)
H.answer_html=answer_html
SOURCE=OUT/'complex-source-v1.md';BASE=json.loads((OUT/'complex-v1.json').read_text(encoding='utf8'))
raw=SOURCE.read_text(encoding='utf-8-sig');text=re.sub(r'\{width=\d+%\}','',raw)
text=text.replace('$[0,\\pi]$',r'$\lbrack0,\pi\rbrack$')
text=text.replace('## Teacher solutions\n','## Teacher solutions and self-assessment\n').replace('### Mixed Examination Practice','### Examination practice').replace('title="Think before revealing"','title="Stop and Think"')
PARSED=parse_review_source(text,5);CELLS={};STOPS={};VARIANTS={};CHECKS=[];HINTS={}
x,n,t,c,s,u,z=S.symbols('x n t c s u z',real=True)

def N(k,l,value):
 value=S.sympify(value);f=number(k,l,val(value))
 if value.has(S.pi):f['constant']={'kind':'pi'}
 return f

def P(k,l,value,var='x'):return poly(k,l,value,var)
def R(k,l,value,var='t'):return expr(k,l,value,var)
def C(k,l,value):return field(k,l,val(S.expand_complex(value)).replace('I','i'),'pairs',dimension=2,complex=True)
def MC(k,l,correct,*wrong):
 choices=list(wrong)+[correct];offset=hashlib.sha256((l+correct).encode()).digest()[0]%len(choices);choices=choices[offset:]+choices[:offset]
 return choice(k,l,str(choices.index(correct)),{str(i):v for i,v in enumerate(choices)})
def add(lesson,key,fields,instruction,hint):
 group=PARSED[lesson-1]['yt']if isinstance(key,str)else PARSED[lesson-1]['practice'];num=int(key[2:])if isinstance(key,str)else key
 group[num]['prompt']+='\n\n**Check these results after writing the full solution.** '+instruction
 CELLS[lesson,key]=fields;HINTS[lesson,key]=hint

def hint(lesson,key):
 if key=='stop':return STOP_HINTS[lesson-1]
 return HINTS[lesson,'yt'+key.removeprefix('your-turn-')if key.startswith('your-turn-')else int(key.removeprefix('practice-'))]
def stop(lesson,fields):STOPS[lesson]=fields

def verify(tag,left,right):
 delta=S.simplify(S.trigsimp(S.expand_trig(S.expand_func(left-right))))
 if delta!=0:delta=S.simplify(S.expand_complex(delta.rewrite(S.exp)))
 assert delta==0,(tag,left,right,delta)
 CHECKS.append(tag)

MANIFEST=json.loads((OUT/'complex-owner-verification-v1.json').read_text(encoding='utf8'));IMAGES={}
for row in MANIFEST['illustrations']:
 stem=Path(row['source']).stem
 if stem=='binomial4':IMAGES[row['source']]=md(r'''| Binomial term | Contribution |
|---|---|
| $c^4$ | real: $c^4$ |
| $4c^3is$ | imaginary coefficient: $4c^3s$ |
| $6c^2i^2s^2$ | real: $-6c^2s^2$ |
| $4ci^3s^3$ | imaginary coefficient: $-4cs^3$ |
| $i^4s^4$ | real: $s^4$ |
Thus $\cos4\theta=c^4-6c^2s^2+s^4$ and $\sin4\theta=4c^3s-4cs^3$.''')
 elif stem=='pairing6':IMAGES[row['source']]=md(r'''| Terms to pair | Live algebra |
|---|---|
| sixth powers | $z^6+z^{-6}=2\cos6\theta$ |
| fourth powers | $-6(z^4+z^{-4})=-12\cos4\theta$ |
| second powers | $15(z^2+z^{-2})=30\cos2\theta$ |
| middle term | $-20$ |
Since $(2i)^6=-64$, divide the paired expression by $-64$ to obtain $\sin^6\theta$.''')
 else:
  alt=re.search(r'!\[([^\n]*?)\]\('+re.escape(row['source'])+r'\)',raw)[1]
  plain=re.sub(r'\$([^$]+)\$',lambda m:re.sub(r'\\[a-z]+|[{}]','',m[1]),alt)
  IMAGES[row['source']]=''.join('<figure><img src="'+f['src']+'" width="'+str(round(f['width']))+'" height="'+str(round(f['height']))+'" alt="'+html.escape(plain,quote=True)+((' - panel '+str(j+1))if len(row['files'])>1 else'')+'"><figcaption>'+md(alt)+'</figcaption></figure>'for j,f in enumerate(row['files']))
# 5.1: signed arguments, negative powers and proof structure.
stop(1,[C('value','Exact z to the power minus 2',S.I/4)])
add(1,'yt1',[C('power','Exact Cartesian value',16*S.sqrt(3)+16*S.I)],'Enter the complete complex value.','The original argument is 5 pi/6. Raise the modulus 2 to the fifth power before reducing the argument.')
add(1,'yt2',[N('product','Value of z times its conjugate',13),C('inverse','Reciprocal of 2 minus 3i',(2+3*S.I)/13)],'Enter both the real product and the complete reciprocal.','Conjugation reverses the argument; the modulus is squared in the product, and the reciprocal divides the conjugate by that product.')
add(1,1,[C('value','Exact seventh power',-8+8*S.I)],'Enter the Cartesian power.','Use argument -3 pi/4 and modulus sqrt(2). Reduce the final angle modulo 2 pi, retaining the negative real component.')
add(1,2,[MC('reciprocal','Which unit-circle reciprocal starts the proof?',r'$w^{-1}=\overline w=\cos\alpha-i\sin\alpha$',r'$w^{-1}=\cos\alpha+i\sin\alpha$',r'$w^{-1}=-\cos\alpha-i\sin\alpha$')],'Write the full argument on paper, then select the reciprocal step.','On the unit circle the reciprocal is the conjugate. Apply the positive power theorem to angle minus alpha.')
add(1,3,[N('m','Least positive integer m',6)],'Enter the least positive integer.','A negative real result has argument an odd multiple of pi; the first such multiple of m pi/6 is pi.')
add(1,4,[N('modulus','Modulus',32),N('argument','Principal argument',-2*S.pi/5)],'Enter the modulus and principal argument.','Division by q squared subtracts twice its argument, which is negative. Reduce 8 pi/5 to the principal interval.')
add(1,5,[C('value','Corrected Cartesian value',-S.I/4)],'Enter the corrected result.','The negative exponent acts on the modulus as well as the angle. The new modulus is one quarter.')
add(1,6,[MC('step','Inductive step for the power theorem',r'Multiply the assumed $k$th-power identity by $z$ and use the angle-addition identities.',r'Replace $k$ by $k+1$ in the assumption without further work.',r'Check one additional numerical angle.'),N('coefficient','Coefficient of cos(n theta) in the sum',2)],'Write the induction and conjugate identity before selecting the step and coefficient.','The induction proves the complex power; adding its conjugate cancels the imaginary components.')
# 5.2: all roots, rational powers in lowest terms and translated geometry.
stop(2,[N('number','Number of distinct values',3)])
add(2,'yt1',[N('radius','Common modulus',3),N('spacing','Angular spacing',2*S.pi/3),MC('roots','Complete root arguments',r'$\frac\pi6,\ \frac{5\pi}6,\ -\frac\pi2$',r'$\frac\pi6,\ \frac{7\pi}6,\ -\frac\pi2$',r'$\frac\pi2,\ \frac{5\pi}6,\ -\frac\pi2$')],'Write all three exponential values and sketch them; then check radius, spacing and arguments.','Add 2k pi before dividing the argument of 27i by three.')
add(2,'yt2',[N('radius','Common modulus',S.Rational(1,4)),N('count','Number of values',5),N('spacing','Angular spacing',2*S.pi/5)],'Write the five exponential values before checking these data.','Solve w to the fifth = 1/1024. Its first argument may be zero and its other arguments differ by 2 pi/5.')
add(2,1,[N('radius','Common modulus',2),N('first','First argument in the displayed root rule',-S.pi/12),N('spacing','Spacing',S.pi/3),N('count','Number of distinct roots',6)],'List all principal arguments on paper; check the rule starting at -pi/12.','Use (-pi/2 + 2k pi)/6, then reduce each argument individually into the principal interval.')
add(2,2,[C('positive','Positive real value',27),C('negative','Negative real value',-27)],'Enter both values separately.','The square of a requested value is 729. A rational power here means all roots, not only the positive one.')
add(2,3,[C('value','Value with positive imaginary part',(1+S.sqrt(3)*S.I)/8)],'Enter the requested Cartesian value.','The cube equation is w cubed = -1/64. The positive-imaginary root has modulus 1/4 and argument pi/3.')
add(2,4,[C('W','Exact W',64*S.I)],'Enter the common sixth power.','Raise the radius 2 to the sixth power and multiply the first argument pi/12 by six.')
add(2,5,[C('centre','Centre of the square',-1+2*S.I),N('perimeter','Perimeter',8*S.sqrt(2)),N('area','Area',8)],'Sketch all four vertices and check these geometric quantities.','Translate the four roots of 16 by -1 + 2i. Adjacent radii meet at a right angle.')
add(2,6,[N('R','Value of R',243),N('alpha','Principal value of alpha',-S.pi/2),C('sum','Sum of all roots',0)],'Prove the zero sum with a geometric progression, then enter all three results.','The fifth power raises modulus 3 to 243. Equally spaced root vectors cancel because their ratio is not 1.')
# 5.3: polynomial and rational identity checkpoints, not a substitute for derivation.
stop(3,[MC('identity','Real component of the sixth complex power',r'$\cos6\theta$',r'$\cos^6\theta$',r'$\sin6\theta$')])
add(3,'yt1',[P('polynomial','Polynomial in c, where c = cos(theta)',4*c**3-3*c,'c')],'Derive the identity and enter its polynomial in c.','Keep the real terms c cubed - 3c s squared, then replace s squared by 1 - c squared.')
add(3,'yt2',[R('ratio','Rational expression in u = cot(theta)',(u**3-3*u)/(3*u*u-1),'u')],'Derive the ratio and state its restrictions on paper.','Divide the real component by the imaginary coefficient, then divide both by sin cubed theta.')
add(3,1,[P('polynomial','Polynomial in c = cos(theta)',16*c**5-20*c**3+5*c,'c')],'Enter the polynomial after showing its binomial derivation.','The real fifth-power coefficients are 1, -10, 5. Replace both occurrences of sine squared before collecting.')
add(3,2,[P('polynomial','Polynomial in s = sin(theta)',3*s-4*s**3,'s'),N('value','Requested exact value',S.Rational(1,2))],'Enter the polynomial and the exact consequence.','The imaginary coefficient is 3c squared s - s cubed. At theta = pi/18 the triple angle is pi/6.')
add(3,3,[R('ratio','Expression in t = tan(theta)',(4*t-4*t**3)/(1-6*t*t+t**4),'t')],'Show the expansion, enter the fraction and state both denominator restrictions on paper.','Divide fourth-power imaginary and real components by cos to the fourth. Neither tangent denominator may vanish.')
add(3,4,[R('ratio','Expression in v = cosec(theta)',S.Symbol('v')**3/(3*S.Symbol('v')**2-4),'v')],'Enter the rational expression in v and state the original restrictions on paper.','Replace sin(theta) by 1/v in the triple-angle sine polynomial before taking the reciprocal.')
add(3,5,[P('polynomial','Polynomial in c = cos(theta)',32*c**6-48*c**4+18*c*c-1,'c')],'Enter the polynomial after collecting all four real terms.','The last term i to the sixth s to the sixth is negative. Expand every power of 1 - c squared.')
add(3,6,[N('theta','Counterexample angle in (0, pi/2)',S.pi/4),MC('correct','Correct final factor in sin(4 theta)',r'$1-2\sin^2\theta$',r'$1-\sin^2\theta$',r'$1+2\sin^2\theta$')],'Use theta = pi/4 for the check, then select the corrected factor.','At pi/4, sin(4 theta) = 0. The real difference c squared - s squared is 1 - 2s squared.')
# 5.4: count roots, preserve domains and excluded denominators.
stop(4,[N('value','Value of the quartic at x = 0',5),MC('reason','Does theta = pi/2 give a quartic root?','No. It zeros the extra cosine factor, not the quartic.','Yes. Every zero of cos(5 theta) gives a quartic root.','Yes. A root is lost if it is not included.')])
add(4,'yt1',[field('roots','All real roots','-sqrt(3)/2,0,sqrt(3)/2','set')],'Use the sine substitution, list every root and verify by factorisation.','Use the one-to-one sine branch and retain the zero root from x(4x squared - 3).')
add(4,'yt2',[N('sum','Sum of all roots',3)],'Enter the sum after identifying all three roots.','The coefficient of x squared is -3 in a monic cubic, so the root sum is 3.')
add(4,1,[MC('angles','Complete principal tangent angles',r'$-\frac{5\pi}{12},-\frac\pi{12},\frac\pi4$',r'$-\frac\pi{12},\frac\pi4,\frac{7\pi}{12}$',r'$-\frac\pi4,\frac\pi{12},\frac{5\pi}{12}$')],'Write the corresponding tangent roots and check excluded denominators before selecting.','The rearranged equation is tan(3 theta) = -1; restrict theta to (-pi/2, pi/2).')
add(4,2,[MC('angles','Complete angles in [0, pi]',r'$\frac\pi8,\frac{3\pi}8,\frac{5\pi}8,\frac{7\pi}8$',r'$0,\frac\pi4,\frac\pi2,\frac{3\pi}4$',r'$\frac\pi8,\frac{3\pi}8$'),N('number','Number of distinct real roots',4)],'Write all four cosine roots and explain completeness.','Cosine is one-to-one on [0,pi]. Solve cos(4 theta) = 0 on that interval.')
add(4,3,[MC('roots','All nonzero roots',r'$\pm\sin\frac\pi5,\ \pm\sin\frac{2\pi}5$',r'$0,\ \pm\sin\frac\pi5$',r'$\pm\cos\frac\pi5,\ \pm\cos\frac{2\pi}5$'),N('number','Number of nonzero roots',4)],'Write the sine substitution and distinguish the zero root from the requested list.','On the one-to-one sine branch there are five zeros of sin(5 theta), one of which is zero.')
add(4,4,[field('roots','All values of u','-sqrt(3),0,sqrt(3)','set')],'State the three cotangent angles and check that the denominator is nonzero.','Set cot(3 theta)=0 and keep theta in (0,pi); none of the resulting u values makes 3u squared - 1 zero.')
add(4,5,[P('equation','Polynomial in x with leading coefficient 8',8*x**3-6*x-1),N('product','Product of its three roots',S.Rational(1,8))],'Enter the polynomial and exact product after the triple-angle argument.','At each source angle cos(3 theta)=1/2. For a cubic, the product is minus the constant divided by the leading coefficient.')
add(4,6,[N('first','First angle in the rule theta = a + k pi/4',-S.pi/16),N('lowest','Lowest allowed integer k',-1),N('highest','Highest allowed integer k',2)],'Write all four tangent roots on the principal branch and check denominator-zero candidates.','The rearranged equation is tan(4 theta)=-1. Choose exactly four angles in (-pi/2,pi/2).')
# 5.5: coefficients explicitly identify the target harmonic, with exact integrals.
stop(5,[MC('constant','Is there a constant in the seventh-power pairing?','No. All powers and resulting harmonics are odd.','Yes. Every binomial expansion has a constant.','Yes. The middle term is 35.')])
add(5,'yt1',[N('a','Coefficient of cos(3 theta)',S.Rational(1,4)),N('b','Coefficient of cos(theta)',S.Rational(3,4))],'Enter the two coefficients after pairing reciprocal powers.','Pair z cubed with its reciprocal, then pair 3z with 3/z; divide by 8.')
add(5,'yt2',[N('constant','Constant coefficient',S.Rational(3,8)),N('two','Coefficient of cos(2 theta)',-S.Rational(1,2)),N('four','Coefficient of cos(4 theta)',S.Rational(1,8))],'Enter the constant and both harmonic coefficients.','Here (2i) to the fourth is positive 16; the middle term is positive 6.')
add(5,1,[N('constant','Constant coefficient',S.Rational(5,16)),N('two','Coefficient of cos(2 theta)',S.Rational(15,32)),N('four','Coefficient of cos(4 theta)',S.Rational(3,16)),N('six','Coefficient of cos(6 theta)',S.Rational(1,32))],'Write the paired expansion and enter all four coefficients.','For a cosine power the binomial coefficients all contribute positively; divide the paired expression by 64.')
add(5,2,[N('one','Coefficient of sin(theta)',S.Rational(5,8)),N('three','Coefficient of sin(3 theta)',-S.Rational(5,16)),N('five','Coefficient of sin(5 theta)',S.Rational(1,16)),N('integral','Exact integral',S.Rational(8,15))],'Derive the full identity and integrate its three terms.','The fifth power of 2i is 32i. Pair differences, retaining the alternating signs, then evaluate every endpoint.')
add(5,3,[MC('method','Which calculation follows the specified complex-number method?',r'Expand both $(z+z^{-1})^4$ and $(z-z^{-1})^4$, pair terms and subtract.',r'Only state $\cos^2\theta+\sin^2\theta=1$ without complex expansions.',r'Subtract the fourth powers of $z$ and $z^{-1}$.'),N('coefficient','Coefficient of cos(2 theta) in the final difference',1)],'Write both expansions and their cancellation before checking the method and coefficient.','The constant and fourth-harmonic terms cancel; the second harmonics reinforce.')
add(5,4,[N('constant','Constant coefficient',S.Rational(9,8)),N('two','Coefficient of cos(2 theta)',-S.Rational(1,2)),N('four','Coefficient of cos(4 theta)',S.Rational(3,8)),N('integral','Exact integral over [0, pi]',9*S.pi/8)],'Enter the three coefficients and the integral.','Combine one cosine-fourth expansion with twice the sine-fourth expansion. Only the constant integrates to a nonzero value.')
add(5,5,[N('two','Coefficient of sin(2 theta)',S.Rational(1,4)),N('four','Coefficient of sin(4 theta)',S.Rational(1,8))],'Enter both harmonic coefficients after showing the z-product.','Use (z - 1/z)(z + 1/z) cubed; the divisor is 16i and each paired difference supplies 2i.')
add(5,6,[N('integral','Exact integral',5*S.pi/32),MC('reason','Why do the other terms contribute zero?','Their sine antiderivatives vanish at both endpoints.','Every even cosine is always zero.','The positive and negative endpoints are equal in length.')],'Use the sixth-power identity and explain the endpoint cancellation.','The constant is 10/32, multiplied by the interval length pi/2.')
# 5.6: root-of-unity exceptions, real factors and geometric data.
stop(6,[N('sum','Exact sum',6),MC('ratio','Why is the zero-sum formula inapplicable?',r'The actual ratio is $\omega^6=1$.',r'$\omega$ is not a root of unity.',r'The summation has too few terms.')])
add(6,'yt1',[P('quadratic1','Quadratic factor with negative linear coefficient',z*z-z+1,'z'),P('quadratic2','Quadratic factor with positive linear coefficient',z*z+z+1,'z')],'Write the complete factorisation including z - 1 and z + 1, then check its two quadratic factors.','Pair roots with opposite arguments. The real roots 1 and -1 each supply a linear factor.')
add(6,'yt2',[N('value','Value of the displayed cosine expression',0),MC('reason','Complex identity used before grouping conjugates',r'$1+\omega+\cdots+\omega^6=0$',r'$1+\omega+\cdots+\omega^6=7$',r'$\omega+\omega^{-1}=0$')],'Show all three conjugate pairs before checking the final value and starting identity.','Use the seven-root geometric sum, then pair equal real parts.')
add(6,1,[N('coefficient','Coefficient of omega to the power 7',2),N('sum','Exact sum',0)],'Write the modular simplification and justify the geometric sum.','Both powers reduce to exponent 7 modulo 9. The ratio omega cubed is not 1, even though it has period three.')
add(6,2,[N('value','Exact cosine sum',-S.Rational(1,2))],'Write the five-root relation and pair its two conjugate pairs before entering the value.','The real root 1 remains in the zero sum; the two cosine values each occur twice.')
add(6,3,[MC('factor','Requested monic quadratic factor',r'$z^2-2z\cos\frac\pi5+1$',r'$z^2+2z\cos\frac\pi5+1$',r'$z^2-2z\cos\frac\pi5-1$'),N('constant','Constant term',1)],'Derive the conjugate factor before selecting it.','The conjugate root has argument minus pi/5; their product is 1 and their sum is 2 cos(pi/5).')
add(6,4,[N('diagonal','Diagonal length',4),C('product','Product of all roots',-16)],'Sketch the square and enter both results.','The square has circumradius 2. The product of roots of a monic quartic is its constant, here -16.')
add(6,5,[C('sum','Sum of all roots',15*S.I),N('distance','Distance from 3i',2)],'Prove the sum using the translated root form before checking it.','Each of the five roots contributes the same centre 3i; their centred radius-2 vectors sum to zero.')
add(6,6,[P('polynomial','Monic polynomial in u',u**3+u*u-2*u-1,'u'),MC('roots','Complete real root list',r'$2\cos\frac{2\pi}7,\ 2\cos\frac{4\pi}7,\ 2\cos\frac{6\pi}7$',r'$\cos\frac{2\pi}7,\ \cos\frac{4\pi}7,\ \cos\frac{6\pi}7$',r'$2\cos\frac\pi7,\ 2\cos\frac{3\pi}7,\ 2\cos\frac{5\pi}7$')],'Show the conjugate groupings and explain why the three roots exhaust the cubic.','Use omega squared plus its reciprocal = u squared - 2, and the corresponding cubic pair = u cubed - 3u.')
# 5.7: symbolic phases and first indices; numerical checks alone cannot prove identities.
stop(7,[N('coefficient','Coefficient of exp(2 i theta) in the first term',9),N('ratio','Coefficient of exp(i theta) in the ratio',3),P('count','Number of terms as a polynomial in n',n-1,'n')])
add(7,'yt1',[MC('formula','Derived cosine sum',r'$\frac{\sin\frac{n\theta}2\cos\frac{(n-1)\theta}2}{\sin\frac\theta2}$',r'$\frac{\sin\frac{n\theta}2\cos\frac{(n+1)\theta}2}{\sin\frac\theta2}$',r'$\frac{\sin\frac{n\theta}2\sin\frac{(n-1)\theta}2}{\sin\frac\theta2}$')],'Derive the complex GP first and then select the matching real part.','The sum starts at r = 0, so there is no leading factor z in the geometric numerator.')
add(7,'yt2',[MC('formula','Derived odd-index cosine sum',r'$\frac{\sin n\theta\cos n\theta}{\sin\theta}$',r'$\frac{\sin^2n\theta}{\sin\theta}$',r'$\frac{\sin n\theta\cos(n+1)\theta}{\sin\theta}$')],'Write the same complex sum as in the worked example, then extract its real part.','The complex odd-index sum has phase n theta, not (n + 1) theta.')
add(7,1,[MC('sum','Correct complex GP',r'$\frac{z^2(1-z^{2n})}{1-z^2}$',r'$\frac{z(1-z^{2n})}{1-z}$',r'$\frac{1-z^n}{1-z}$'),P('phase','Phase multiplier as a polynomial in n',n+1,'n')],'Show the mean-exponential factors and final real part before checking the GP and phase.','The first term is z squared, the ratio is z squared and there are n terms.')
add(7,2,[N('constant','Constant in the real denominator',10),N('cosine','Coefficient of cos(theta) in the denominator',-6),MC('numerator','Imaginary numerator after conjugation',r'$3\sin\theta-3^{n+1}\sin(n+1)\theta+3^{n+2}\sin n\theta$',r'$3\sin\theta+3^{n+1}\sin(n+1)\theta-3^{n+2}\sin n\theta$',r'$-3\sin\theta-3^n\sin n\theta$')],'Write the full quotient and take its imaginary part only after multiplying by the conjugate.','The conjugate product is 1 - 6 cos(theta) + 9. Include the leading 3z because r starts at 1.')
add(7,3,[N('full','Complete 12-term sine sum',0),N('shifted','Sine sum starting at r = 3',-(1+S.sqrt(3))/2)],'Explain which first three terms are removed before entering the two sums.','Remove the terms at r = 0, 1 and 2 from one complete root cycle.')
add(7,4,[MC('formula','Correct phase-shifted cosine sum',r'$\frac{\sin\frac{n\theta}2\cos(\alpha+\frac{(n-1)\theta}2)}{\sin\frac\theta2}$',r'$\frac{\sin\frac{n\theta}2\cos(\alpha+\frac{(n+1)\theta}2)}{\sin\frac\theta2}$',r'$\frac{\sin\frac{n\theta}2\sin(\alpha+\frac{(n-1)\theta}2)}{\sin\frac\theta2}$')],'Derive the expression by including the factor exp(i alpha), then select the real part.','The external rotation adds alpha to the phase; it does not change the modulus factor of the GP.')
add(7,5,[P('sum','Original sum as a polynomial in n',n,'n'),MC('reason','Why is the quotient unusable directly?','Its geometric denominator is zero while each original term is 1.','The original sum diverges for every finite n.','The answer is zero because the angles are whole revolutions.')],'Evaluate the original terms rather than substituting into a zero denominator.','At theta = 4 pi the geometric ratio is 1 and all n cosine terms equal 1.')
add(7,6,[MC('complex','Correct alternating complex GP',r'$\frac{1-(-z)^n}{1+z}$',r'$\frac{1-z^n}{1-z}$',r'$\frac{1-(-z)^n}{1-z}$'),N('constant','Constant in the conjugate denominator',2),N('cosine','Cosine coefficient in the denominator',2)],'Derive the numerator and real part on paper before checking these intermediate results.','The ratio is -z, so the conjugate denominator is (1 + z)(1 + 1/z).')
# 5.8: convergence first, later starting indices and exact parameters.
stop(8,[MC('convergence','Does the proposed infinite sum converge?','No. Its nonzero complex terms have modulus 1 and do not tend to zero.','Yes. Its denominator is nonzero.','Yes. Any geometric ratio with a nonzero argument converges.')])
add(8,'yt1',[N('sum','Exact sum',S.Rational(2,5))],'Show the ratio modulus and take the imaginary part of the GP.','The ratio is i/2. Removing the real zero-index term does not change the sine sum.')
add(8,'yt2',[N('sum','Exact sum',S.Rational(5,7))],'Retain the negative value of a when rationalising.','For a = -1/2, the real numerator is 5/4 and denominator 7/4.')
add(8,1,[N('numerator','Coefficient of sin(theta) in the integer-coefficient form',4),N('constant','Constant in the denominator',17),N('cosine','Coefficient of cos(theta) in the denominator',-8)],'Show convergence and the full complex quotient; write the result as A sin(theta)/(B + C cos(theta)).','The ratio modulus is 1/4. Multiply the real denominator by 16 before reading its coefficients.')
add(8,2,[N('sum','Exact sum starting at r = 1',S.Rational(1,14))],'Write the convergent complex GP and remove the zero-index term.','The real sum from r = 0 is 15/14; the omitted first term is 1.')
add(8,3,[MC('bound','Correct positivity argument',r'$1-a\cos\theta\ge1-|a|>0$, and the denominator is $|1-ae^{i\theta}|^2>0$.',r'$1-a\cos\theta<0$ because $a$ can be negative.',r'The denominator is positive, so the numerator need not be checked.')],'Write both strict inequalities and explain convergence before selecting.','Use the bound on the absolute value of a; positivity of a denominator alone does not establish positivity of the quotient.')
add(8,4,[N('sum','Exact odd-angle sine sum',10*S.sqrt(3)/21)],'Identify the first complex term and ratio before evaluating.','The first term is exp(i pi/3), and the ratio is exp(2i pi/3)/4; the weight starts at r = 0.')
add(8,5,[N('a','Value of a',S.Rational(1,3))],'Write the actual ratio and verify the convergence condition.','Here exp(i pi) = -1, so the ratio is -a and the sum is 1/(1 + a).')
add(8,6,[N('a','Value of a',S.Rational(1,2)),N('C','Exact cosine sum',S.Rational(4,5)),N('S','Exact sine sum',S.Rational(2,5))],'Enter the parameter and both sums after using the given equality.','The real and imaginary sums have the same denominator 1 + a squared, so the equality gives 1 = 2a.')
# 5.9: binomial, not geometric; weighted identities are proved using finite polynomials.
stop(9,[MC('expression','Complex expression whose imaginary part is required',r'$(1-2e^{i\theta})^n$',r'$\frac1{1+2e^{i\theta}}$',r'$(1+2e^{i\theta})^n$')])
add(9,'yt1',[MC('formula','Binomial cosine sum starting at r = 1',r'$2^n\cos^n\frac\theta2\cos\frac{n\theta}2-1$',r'$2^n\cos^n\frac\theta2\cos\frac{n\theta}2$',r'$2^n\cos^n\frac\theta2\sin\frac{n\theta}2-1$')],'Show the half-angle factorisation and the removed zero-index term.','The r = 0 cosine term is 1, and the final phase is n theta/2.')
add(9,'yt2',[N('sum','Exact sine sum',0)],'Write the complex binomial power before extracting its imaginary part.','The full complex sum is (1 + i) to the fourth, a real number.')
add(9,1,[MC('complex','Complete complex binomial sum',r'$(1+e^{2i\theta})^n=(2\cos\theta)^ne^{in\theta}$',r'$\frac{1-e^{2in\theta}}{1-e^{2i\theta}}$',r'$(1+e^{i\theta})^n=(2\cos\theta)^ne^{in\theta}$')],'Establish the full identity for every real theta, including cos(theta)=0, then select it.','The binomial coefficients call for the binomial theorem. A negative cosine is allowed in the integer power.')
add(9,2,[N('sum','Exact cosine sum',16)],'Show the eighth complex power before entering the real part.','The modulus of 1 + i is sqrt(2); its eighth power is 16, not 8.')
add(9,3,[MC('formula','Alternating 4m-binomial cosine sum',r'$2^{4m}\sin^{4m}\frac\theta2\cos2m\theta$',r'$-2^{4m}\sin^{4m}\frac\theta2\cos2m\theta$',r'$2^{4m}\cos^{4m}\frac\theta2\cos2m\theta$')],'Show the power of minus i and then extract the real component.','The factor (-i) to the power 4m equals 1; the binomial base contains sine of the half-angle.')
add(9,4,[N('sum','Exact weighted sine sum',0),C('complex','Complete weighted complex sum',-45)],'Derive n z (1 + z) to the power n - 1 before substituting the angle.','The total phase is pi, so the weighted sum is real and negative even though many terms are nonzero.')
add(9,5,[N('sum','Exact sum starting at r = 2',-31)],'Evaluate the full binomial power, then remove both missing terms.','The complete real sum is -27. Remove the r = 0 contribution 1 and the r = 1 contribution 3.')
add(9,6,[MC('method','How is the weighted sine sum obtained?','Differentiate the finite cosine sum and negate the derivative.','Differentiate the finite cosine sum without changing the sign.','Differentiate the finite sine sum and negate the derivative.'),N('value','Exact value for n = 4 and theta = pi/2',-2)],'Show the differentiation before substituting, then enter the value.','The derivative of cos(r theta) is -r sin(r theta). A zero numerator can have a nonzero derivative.')
# 5.10: every original question part remains visible, including full proof requirements.
stop(10,[MC('power','Method for cos(theta) to the seventh',r'Expand $(z+z^{-1})^7$ and pair reciprocal powers.',r'Take the real part of $(c+is)^7$.'),MC('angle','Method for cos(7 theta)',r'Take the real part of $(c+is)^7$.',r'Expand $(z+z^{-1})^7$ and pair reciprocal powers.'),MC('binomial','Method for the binomial cosine sum',r'Simplify $(1+e^{i\theta})^n$ before taking its real part.',r'Use a geometric progression for the cosine terms.')])
add(10,'yt1',[N('radius','Common modulus',2),N('spacing','Angular spacing',2*S.pi/5),N('count','Number of additional roots',4)],'Write all four remaining exponential roots and explain their angular spacing before checking.','Keep the first argument pi/10 and add 2k pi/5 for k = 1, 2, 3, 4.')
add(10,'yt2',[C('complex','Complete binomial complex sum',32*S.I),N('sum','Exact sine sum',32)],'Write the binomial power and its exact imaginary component.','The full power is (1 + i) to the tenth; the phase reduces to pi/2.')
add(10,1,[MC('induction','What establishes the inductive step?','Multiply the assumed kth power by cos(theta) + i sin(theta) and use both addition formulae.','Check the theorem numerically at n = k + 1.','Assume it holds at k + 1.'),C('value','Exact negative fifth power',(-S.sqrt(3)+S.I)/64)],'Write the complete induction including its base and conclusion; then enter the exact power.','The initial modulus is 2 and argument -pi/6. Raising to -5 gives modulus 1/32 and argument 5 pi/6.')
add(10,2,[N('radius','Common modulus of the three values',S.Rational(1,16)),N('first','First argument in the root rule',-S.pi/6),N('spacing','Angular spacing',2*S.pi/3),N('area','Exact triangle area',3*S.sqrt(3)/1024)],'Write all three exponential values and prove the triangle geometry before checking.','Solve w cubed = 64 to the power -2 times exp(-i pi/2). The triangle circumradius is 1/16.')
add(10,3,[P('polynomial','Polynomial in c = cos(theta)',32*c**6-48*c**4+18*c*c-1,'c'),N('count','Number of distinct real roots',6),N('product','Product of the squares of the positive roots',S.Rational(1,32))],'Show the expansion, list all six cosine roots and use the cubic in x squared for the final product.','On [0,pi] cosine is one-to-one. The three squared positive roots solve 32u cubed - 48u squared + 18u - 1 = 0.')
add(10,4,[R('ratio','Expression in u = cot(theta)',(u**4-6*u*u+1)/(4*u**3-4*u),'u'),N('cotangent','Value of cot(4 theta) in part (b)',2),N('count','Number of distinct cotangent roots',4)],'Derive the identity and write the four cotangent values using alpha = arctan(1/2). Check excluded denominators.','Rearrange the quartic into numerator = 2 times denominator. Use theta = (alpha + k pi)/4, k = 0,1,2,3.')
add(10,5,[N('constant','Constant coefficient',S.Rational(1,16)),N('two','Coefficient of cos(2 theta)',S.Rational(1,32)),N('four','Coefficient of cos(4 theta)',-S.Rational(1,16)),N('six','Coefficient of cos(6 theta)',-S.Rational(1,32)),N('integral','Exact integral',S.pi/32)],'Show the complex expansions for the two powers and then integrate the resulting harmonics.','Use cos to the fourth minus cos to the sixth. Only the constant remains after integration over the half-period.')
add(10,6,[N('count','Number of roots of the degree-six factor',6),N('sum','Sum of the three cosine values',0),N('product','Product of the three cosine values',-S.Rational(1,8))],'Prove all three parts, including why cube roots are excluded, before checking these final data.','Factor z to the ninth - 1. The three cosine values satisfy 8u cubed - 6u + 1 = 0, whose constant is positive.')
add(10,7,[MC('formula','Phase-shifted sine sum',r'$\frac{\sin n\theta\sin(\alpha+(n-1)\theta)}{\sin\theta}$',r'$\frac{\sin n\theta\sin(\alpha+(n+1)\theta)}{\sin\theta}$',r'$\frac{\sin n\theta\cos(\alpha+(n-1)\theta)}{\sin\theta}$'),N('value','Exact six-term sine sum',S.sqrt(6)+S.sqrt(2))],'Derive the complex GP and use it in the exact numerical part.','The first angle alpha and half the step theta are both pi/12. The complex ratio is exp(2i theta).')
add(10,8,[R('C','Expression for C in a',-S.Symbol('a')**2/(1+S.Symbol('a')**2),'a'),R('S','Expression for S in a',S.Symbol('a')/(1+S.Symbol('a')**2),'a'),N('a','Permitted value of a',S.sqrt(2)/4),N('value','Exact S at that a',2*S.sqrt(2)/9)],'Enter the two rational expressions in a. Show the original domain when rejecting the negative parameter.','The sum begins at r = 1, so subtract 1 from the real part of 1/(1 - ai).')
add(10,9,[MC('formula','Complete alternating sine sum',r'$(-4)^m\sin^{2m}\frac\theta2\sin m\theta$',r'$4^m\sin^{2m}\frac\theta2\sin m\theta$',r'$(-4)^m\cos^{2m}\frac\theta2\sin m\theta$'),N('value','Exact sum for m = 3 and theta = pi/6',-(2-S.sqrt(3))**3)],'Establish the squared binomial base and its mth power before checking the formula and value.','Keep the sign (-4) to the mth power. At m = 3, the final sine factor equals 1.')
add(10,10,[MC('derivative','How is the requested weighted sine sum obtained?','Negate the derivative of the established cosine sum, then substitute the angle.','Substitute first and differentiate the resulting zero.','Take the derivative without its minus sign.'),MC('sum','Derived exact weighted sum',r'$\frac{2n+1}{4\sin\frac\pi{2n+1}}$',r'$-\frac{2n+1}{4\sin\frac\pi{2n+1}}$',r'$\frac{2n+1}{2\sin\frac\pi{2n+1}}$')],'Show the finite differentiation and evaluate its numerator derivative explicitly.','At the angle, the sine numerator is zero but its derivative is -(n + 1/2). The requested sum is the negative derivative.')
add(10,11,[P('polynomial','Monic polynomial in u',u*u+u-1,'u'),N('cosine','Exact cos(2 pi/5)',(S.sqrt(5)-1)/4),N('sum','Exact infinite sum',(49+3*S.sqrt(5))/62)],'Justify the positive root and use it to rationalise the infinite GP.','The convergence ratio is w/2. Insert the exact cosine into (1 - c/2)/(5/4 - c) before simplifying.')
add(10,12,[N('constant','Constant in the 128 sin-to-the-eighth expansion',35),N('two','Coefficient of cos(2 theta)',-56),N('four','Coefficient of cos(4 theta)',28),N('six','Coefficient of cos(6 theta)',-8),N('eight','Coefficient of cos(8 theta)',1),N('mean','Mean value of both functions',S.Rational(35,128)),MC('reason','Why does cosine-to-the-eighth have the same mean?','It is a quarter-period translate, and integration over a full period is unchanged.','Cosine and sine are equal at every angle.','Their eighth powers have no nonconstant terms.')],'Show all reciprocal-power pairings and explain the mean-value argument for both functions.','The divisor (2i) to the eighth is 256. After pairing, divide by two to obtain the displayed 128 multiplier.')
# Thirty independently authored practice families, each with a new review variant.
def fresh(lesson,j,v,prompt,fields,solution,hint):
 assert(lesson,j,v)not in VARIANTS
 VARIANTS[lesson,j,v]=dict(prompt=prompt,fields=fields,solution=solution,hint=hint)
for v in [0,1]:
 base,power=[(1+S.I,6),(S.sqrt(3)-S.I,-4)][v];value=S.simplify(S.expand_complex(base**power))
 fresh(1,1,v,rf'Use de Moivre’s theorem to evaluate $({tex(base)})^{{{power}}}$ exactly in Cartesian form.',[C('value','Exact Cartesian value',value)],rf'The modulus is ${tex(S.Abs(base))}$ and a suitable argument is ${tex(S.arg(base))}$. Raise the modulus to ${power}$ and multiply the argument by ${power}$. Reduce the resulting argument modulo $2\pi$, then convert back: $$({tex(base)})^{{{power}}}={tex(value)}.$$ A negative exponent also takes the reciprocal of the modulus.','Convert to modulus-argument form before taking the power; the exponent acts on both modulus and argument.')
 base=[3+2*S.I,4-3*S.I][v];value=S.simplify(1/base)
 fresh(1,2,v,rf'Let $z={tex(base)}$. Explain geometrically why the reciprocal reverses the argument, then find $z^{{-1}}$ in exact Cartesian form.',[C('inverse','Exact reciprocal',value)],rf'Writing $z=Re^{{i\alpha}}$ gives $z^{{-1}}=R^{{-1}}e^{{-i\alpha}}$. Equivalently $$z^{{-1}}=\frac{{\overline z}}{{z\overline z}}=\frac{{{tex(S.conjugate(base))}}}{{{tex(S.expand_complex(base*S.conjugate(base)))}}}={tex(value)}.$$ The reflection and reciprocal scaling have both been included.','The denominator is the squared modulus, a positive real number; preserve the conjugate sign in the numerator.')
 angle,modulus=[(S.pi/8,3),(S.pi/10,2)][v];m=int(S.pi/angle)
 fresh(1,3,v,rf'For $z={modulus}e^{{i{tex(angle)}}}$, find the least positive integer $m$ for which $z^m$ is negative real, and give its modulus.',[N('m','Least positive m',m),N('modulus','Modulus of that power',modulus**m)],rf'A negative real value has argument $(2k+1)\pi$. The first positive solution of $m({tex(angle)})=\pi$ is $m={m}$. Its modulus is raised to the same power, so $|z^m|={modulus}^{{{m}}}={modulus**m}$.','Negative real means an odd multiple of pi, not zero; the modulus remains positive.')
 q,r,alpha=[(3,2,S.pi/2),(4,3,S.pi)][v]
 fresh(2,1,v,rf'Find every root of $z^{{{q}}}={tex(r**q*S.exp(S.I*alpha))}$ in exponential form and sketch their polygon. Enter the common modulus, first angle in the rule and angular spacing.',[N('radius','Common modulus',r),N('first','Angle a in z = R exp(i(a + k d))',alpha/q),N('spacing','Spacing d',2*S.pi/q),N('count','Number of roots',q)],rf'Write the right side with all arguments ${tex(alpha)}+2k\pi$. Taking the ${q}$th root gives $$z_k={r}e^{{i({tex(alpha/q)}+{tex(2*S.pi/q)}k)}},\quad k=0,\ldots,{q-1}.$$ The angles are equally spaced and the degree guarantees this list is complete.','Divide all arguments by the root degree and take the same root of the modulus.')
 r,q=[(S.Rational(1,2),3),(S.Rational(1,3),4)][v]
 fresh(2,2,v,rf'Find all values of $({tex(r**(-q)*S.I)})^{{-{tex(S.Rational(1,q))}}}$ by solving the corresponding polynomial equation. State the common modulus and number of values.',[N('radius','Common modulus',r),N('first','First angle a in the root rule',-S.pi/(2*q)),N('count','Number of values',q)],rf'The rational power means all solutions of $$w^{{{q}}}=\frac1{{{tex(r**(-q)*S.I)}}}={tex(-r**q*S.I)}.$$ Thus $$w_k={tex(r)}e^{{i(-\frac{{\pi}}{{{2*q}}}+\frac{{2k\pi}}{{{q}}})}},\quad k=0,\ldots,{q-1}.$$ The negative exponent makes the modulus smaller, not larger.','First turn the rational power into an equation for w; invert the complex base before taking all roots.')
 centre,r=[(1-2*S.I,3),(-2+S.I,4)][v]
 fresh(2,3,v,rf'The roots of $(z-({tex(centre)}))^4={r**4}$ form a square. Find its centre, perimeter and area, showing how the fourth roots locate its vertices.',[C('centre','Complex centre',centre),N('perimeter','Perimeter',4*r*S.sqrt(2)),N('area','Area',2*r*r)],rf'The centred vertices are ${r}, {r}i,-{r},-{r}i$. Translate each by ${tex(centre)}$. Adjacent vertices are ${r}\sqrt2$ apart, giving perimeter ${4*r}\sqrt2$ and area $({r}\sqrt2)^2={2*r*r}$.','The equation gives the circumradius, not the side length; translate the roots only after finding the centred square.')
 a=[S.Rational(1,4),S.Rational(2,3)][v];value=4*a**3-3*a
 fresh(3,1,v,rf'Derive the triple-angle cosine identity from $(c+is)^3$. Hence find $\cos3\alpha$ if $\cos\alpha={tex(a)}$.',[P('polynomial','Polynomial in c = cos(alpha)',4*c**3-3*c,'c'),N('value','Exact cos(3 alpha)',value)],rf'The real component is $c^3-3cs^2$. Replace $s^2$ by $1-c^2$: $$\cos3\alpha=4c^3-3c.$$ Substituting $c={tex(a)}$ gives ${tex(value)}$.','The real component contains the negative binomial term; eliminate sine squared before substituting.')
 a=[S.Rational(1,2),S.Rational(2,3)][v];value=S.cancel((3*a-a**3)/(1-3*a*a))
 fresh(3,2,v,rf'Use de Moivre’s theorem to derive $\tan3\alpha$ in terms of $t=\tan\alpha$. Hence find it when $t={tex(a)}$, checking that the denominator is nonzero.',[R('ratio','Derived expression in t',(3*t-t**3)/(1-3*t*t)),N('value','Exact tan(3 alpha)',value)],rf'The imaginary coefficient is $3c^2s-s^3$ and the real component is $c^3-3cs^2$. Dividing both by $c^3$ gives $$\tan3\alpha=\frac{{3t-t^3}}{{1-3t^2}}.$$ At $t={tex(a)}$, the denominator is ${tex(1-3*a*a)}\ne0$ and the value is ${tex(value)}$.','Take imaginary divided by real, not the reverse; substitute only after checking both tangent ratios exist.')
 a=[3,5][v];value=S.Rational(a**3,3*a*a-4)
 fresh(3,3,v,rf'Derive the triple-angle sine identity using complex numbers. If $\operatorname{{cosec}}\alpha={a}$, calculate $\operatorname{{cosec}}3\alpha$ exactly.',[P('polynomial','Polynomial in s = sin(alpha)',3*s-4*s**3,'s'),N('value','Exact cosec(3 alpha)',value)],rf'Imaginary components give $\sin3\alpha=3s-4s^3$. Put $s=\frac1{{{a}}}$ and take the reciprocal: $$\operatorname{{cosec}}3\alpha=\frac{{{a**3}}}{{{3*a*a-4}}}={tex(value)}.$$ Neither the original sine nor its triple-angle value is zero.','Cosecant is the reciprocal of sine; take the reciprocal after the complete triple-angle expression has been evaluated.')
 B=[1,-1][v];alpha=[S.pi/9,2*S.pi/9][v]
 fresh(4,1,v,rf'Use $\cos3\theta$ to find all three real roots of $8x^3-6x-{B}=0$ in trigonometric form. State their sum and product and justify completeness.',[N('count','Number of distinct roots',3),N('sum','Sum of roots',0),N('product','Product of roots',S.Rational(B,8))],rf'The equation is $\cos3\theta={tex(S.Rational(B,2))}$ with $x=\cos\theta$. Three distinct angles in $[0,\pi]$ give all three roots; for example use $\cos3\theta={tex(S.Rational(B,2))}$ and list its solutions before taking cosines. The polynomial has degree three, zero quadratic coefficient and constant ${-B}$, so sum $0$ and product ${tex(S.Rational(B,8))}$.','Choose a one-to-one cosine interval and count three distinct values; the cubic product has the opposite sign from its constant.')
 B=[S.Rational(1,2),-S.Rational(1,2)][v]
 fresh(4,2,v,rf'Using a fourth-angle identity, show that $8x^4-8x^2+{tex(1-B)}=0$ has four distinct real roots. List them as cosines and deduce their product.',[N('count','Number of distinct roots',4),N('product','Product of roots',(1-B)/8)],rf'Set $x=\cos\theta$ on $[0,\pi]$. The equation becomes $\cos4\theta={tex(B)}$. The four angles in that interval give distinct cosines, exhausting the quartic. Its product is the constant divided by 8, $$\prod x_j={tex((1-B)/8)}.$$ No division by an extra cosine factor is needed.','Solve the multiple-angle equation across the entire one-to-one cosine branch, not only the first quadrant.')
 A=[2,3][v]
 fresh(4,3,v,rf'Use the tangent triple-angle identity to solve $x^3-{3*A}x^2-3x+{A}=0$ in exact trigonometric form. Let $\alpha=\tan^{{-1}}{A}$. State all root angles, their sum and product.',[N('target','Value of tan(3 theta)',A),N('sum','Sum of roots',3*A),N('product','Product of roots',-A)],rf'Rearrangement gives $3x-x^3={A}(1-3x^2)$, so $x=\tan\theta$ gives $\tan3\theta={A}$. With $0<\alpha<\pi/2$, use $$\theta=\frac{{\alpha+k\pi}}3,\quad k=-1,0,1.$$ These angles lie in the principal tangent branch. Candidates with $1-3x^2=0$ cannot zero the numerator. Vieta gives sum ${3*A}$ and product ${-A}$.','Rearrange into imaginary numerator over real denominator and check the excluded denominator before using the cubic degree.')
 b=[S.pi/3,S.pi/6][v];value=S.simplify(3*b/8+S.sin(2*b)/4+S.sin(4*b)/32)
 fresh(5,1,v,rf'Using complex reciprocal-power pairings, express $\cos^4\theta$ in multiple angles and hence evaluate $\int_0^{{{tex(b)}}}\cos^4\theta\,\mathrm d\theta$.',[N('constant','Constant coefficient',S.Rational(3,8)),N('two','Coefficient of cos(2 theta)',S.Rational(1,2)),N('four','Coefficient of cos(4 theta)',S.Rational(1,8)),N('integral','Exact integral',value)],rf'Expand $(z+z^{{-1}})^4=16\cos^4\theta$ and pair. This gives $\cos^4\theta=\frac38+\frac12\cos2\theta+\frac18\cos4\theta$. Integrate each harmonic: $$I=\left[\frac{{3\theta}}8+\frac{{\sin2\theta}}4+\frac{{\sin4\theta}}{{32}}\right]_0^{{{tex(b)}}}={tex(value)}.$$ The nonconstant terms do not both vanish at this endpoint.','Retain both sine boundary terms; the special half-period cancellation does not apply at a general angle.')
 b=[S.pi/4,S.pi/3][v];value=S.simplify(3*b/8-S.sin(2*b)/4+S.sin(4*b)/32)
 fresh(5,2,v,rf'Derive $\sin^4\theta$ using $(z-z^{{-1}})^4$, then evaluate $\int_0^{{{tex(b)}}}\sin^4\theta\,\mathrm d\theta$ exactly.',[N('two','Coefficient of cos(2 theta)',-S.Rational(1,2)),N('integral','Exact integral',value)],rf'The divisor $(2i)^4=16$. Pair the expansion to obtain $$\sin^4\theta=\frac38-\frac12\cos2\theta+\frac18\cos4\theta.$$ Thus $$I=\left[\frac{{3\theta}}8-\frac{{\sin2\theta}}4+\frac{{\sin4\theta}}{{32}}\right]_0^{{{tex(b)}}}={tex(value)}.$$','The cosine-second-harmonic term has a negative coefficient; integrate its angle factor as well.')
 A,B=[(2,1),(3,2)][v];mean=S.Rational(A,8)+S.Rational(B,2)
 fresh(5,3,v,rf'Use complex-number identities to find the mean value of $f(\theta)={A}\sin^2\theta\cos^2\theta+{B}\sin^2\theta$ on $[0,2\pi]$. Give the coefficients of its nonconstant harmonics as well.',[N('two','Coefficient of cos(2 theta)',-S.Rational(B,2)),N('four','Coefficient of cos(4 theta)',-S.Rational(A,8)),N('mean','Mean value',mean)],rf'Use $\sin^2\theta\cos^2\theta=\frac18(1-\cos4\theta)$ and $\sin^2\theta=\frac12(1-\cos2\theta)$. Therefore $$f(\theta)={tex(mean)}-{tex(S.Rational(B,2))}\cos2\theta-{tex(S.Rational(A,8))}\cos4\theta.$$ Nonconstant harmonics integrate to zero over the full period, leaving mean ${tex(mean)}$.','A mean divides the integral by the interval length; here it equals the constant harmonic coefficient.')
 q,m=[(8,3),(10,2)][v];sumvalue=q if m%q==0 else 0;distinct=q//S.gcd(q,m)
 fresh(6,1,v,rf'Let $\omega=e^{{\frac{{2\pi i}}{{{q}}}}}$. Simplify $\omega^{{{2*q+1}}}+\omega^{{{1-q}}}$, and evaluate $\sum_{{r=0}}^{{{q-1}}}\omega^{{{m}r}}$. Explain how many distinct vertices the second sequence visits.',[N('coefficient','Coefficient of omega in the first result',2),N('sum','Exact power sum',sumvalue),N('vertices','Number of distinct vertices',distinct)],rf'Both exponents are congruent to 1 modulo ${q}$, so the first result is $2\omega$. For the second sequence the ratio is $\omega^{{{m}}}\ne1$ and its ${q}$th power is 1, giving sum zero. Its order is $\frac{{{q}}}{{\gcd({q},{m})}}={distinct}$, so those vertices may be visited more than once.','A power step need not visit every vertex, although summing a whole number of its cycles still gives zero.')
 centre,r,q=[(2*S.I,3,5),(1-S.I,2,7)][v]
 fresh(6,2,v,rf'For $(z-({tex(centre)}))^{{{q}}}={r**q}$, show that the roots form a regular polygon. Find the sum of all roots and their common distance from the centre.',[C('sum','Sum of all roots',q*centre),N('distance','Common distance',r)],rf'Each root is $z_k={tex(centre)}+{r}\omega^k$, where $\omega=e^{{\frac{{2\pi i}}{{{q}}}}}$. The root-of-unity vectors sum to zero; hence $$\sum z_k={q}({tex(centre)})={tex(q*centre)}.$$ Every centred modulus is ${r}$.','Sum the common translation once for each root; the centred vectors cancel.')
 r,a=[(3,S.pi/3),(2,S.pi/4)][v];quadratic=z*z-2*r*S.cos(a)*z+r*r
 fresh(6,3,v,rf'Two conjugate roots have modulus ${r}$ and arguments $\pm{tex(a)}$. Obtain their monic real quadratic factor and give the product of the two roots.',[P('factor','Monic quadratic in z',quadratic,'z'),N('product','Root product',r*r)],rf'The root sum is $2({r})\cos({tex(a)})={tex(2*r*S.cos(a))}$ and their product is ${r*r}$. By the factor theorem $$\bigl(z-{r}e^{{i{tex(a)}}}\bigr)\bigl(z-{r}e^{{-i{tex(a)}}}\bigr)={tex(quadratic)}.$$','The linear coefficient is minus the root sum; the constant is the positive modulus squared.')
 Nterms,angle=[(5,S.pi/3),(4,S.pi/4)][v];value=S.simplify(sum(S.exp(S.I*r*angle)for r in range(1,Nterms+1))).expand(complex=True)
 fresh(7,1,v,rf'Use one complex geometric progression to evaluate both $C=\sum_{{r=1}}^{{{Nterms}}}\cos({tex(angle)}r)$ and $S=\sum_{{r=1}}^{{{Nterms}}}\sin({tex(angle)}r)$.',[C('sum','Complete value C + iS',value)],rf'Put $q=e^{{i{tex(angle)}}}$. The complex sum begins with $q$ and contains ${Nterms}$ terms: $$C+iS=\frac{{q(1-q^{{{Nterms}}})}}{{1-q}}={tex(value)}.$$ Simplify the entire quotient before extracting its two components.','The first index is 1, so the numerator includes q; do not take the real part of numerator and denominator separately.')
 a=[2,3][v];value=sum((a*S.I)**r for r in range(4))
 fresh(7,2,v,rf'Using a weighted complex GP, find $\sum_{{r=0}}^3 {a}^r\cos\frac{{r\pi}}2$ and the corresponding sine sum.',[C('sum','Complete value C + iS',value)],rf'The ratio is $q={a}i$ and there are four terms. The finite formula has no convergence restriction: $$C+iS=\frac{{1-({a}i)^4}}{{1-{a}i}}={tex(value)}.$$ Check against $1+{a}i-{a*a}-{a**3}i$.','A finite GP may have ratio modulus greater than one. Keep the constant r = 0 term.')
 lo,hi,angle=[(2,5,S.pi/4),(3,7,S.pi/3)][v];value=S.simplify(sum(S.exp(S.I*r*angle)for r in range(lo,hi+1))).expand(complex=True)
 fresh(7,3,v,rf'Evaluate the shifted cosine and sine sums represented by $T=\sum_{{r={lo}}}^{{{hi}}}e^{{{tex(angle)}ri}}$ using a GP. State the number of terms.',[N('terms','Number of terms',hi-lo+1),C('sum','Exact T',value)],rf'Write $q=e^{{i{tex(angle)}}}$. The first term is $q^{{{lo}}}$ and there are ${hi-lo+1}$ terms, so $$T=\frac{{q^{{{lo}}}(1-q^{{{hi-lo+1}}})}}{{1-q}}={tex(value)}.$$ Take real and imaginary parts only after simplifying.','From the first index to the last inclusive there is one more term than their difference.')
 a=[S.Rational(1,3),-S.Rational(1,2)][v];value=S.simplify(1/(1-a*S.I))
 fresh(8,1,v,rf'Find the exact complex sum $\sum_{{r=0}}^\infty ({tex(a)})^r e^{{\frac{{ir\pi}}2}}$, giving the convergence condition before evaluating.',[N('modulus','Modulus of the ratio',abs(a)),C('sum','Exact infinite sum',value)],rf'The ratio is $q={tex(a)}i$ with $|q|={tex(abs(a))}<1$. Thus $$T=\frac1{{1-{tex(a)}i}}={tex(value)}.$$ The real part includes the zero-index term 1; the sine sum has zero at that index.','Conjugate the full denominator and keep the sign of a in the imaginary component.')
 a,angle=[(S.Rational(1,2),S.pi/3),(S.Rational(1,3),S.pi/4)][v];q=S.expand_complex(a*S.exp(S.I*angle));value=S.simplify(S.expand_complex(q*q/(1-q)))
 fresh(8,2,v,rf'Evaluate $\sum_{{r=2}}^\infty {tex(a)}^r e^{{i({tex(angle)})r}}$ exactly, including both Cartesian components.',[C('sum','Exact complex sum',value)],rf'Here $q={tex(q)}$ and $|q|={tex(a)}<1$. The first term is $q^2$, so $$T=\frac{{q^2}}{{1-q}}={tex(value)}.$$ The sum from zero would instead have numerator 1; the changed index must be applied before taking components.','Use q squared in the numerator because the sum begins at r = 2; the denominator still uses the same ratio.')
 a=[S.Rational(1,3),S.Rational(2,3)][v];Cval=1/(1+a*a);Sval=a/(1+a*a)
 fresh(8,3,v,rf'For $0<a<1$, the real part of $\sum_{{r=0}}^\infty a^r e^{{\frac{{ir\pi}}2}}$ is ${tex(Cval)}$. Determine a and the imaginary part, justifying the chosen sign.',[N('a','Permitted value of a',a),N('imaginary','Imaginary part',Sval)],rf'The geometric ratio has modulus $a<1$. Rationalising gives $T=\frac{{1+ai}}{{1+a^2}}$. From $\frac1{{1+a^2}}={tex(Cval)}$, obtain $a^2={tex(a*a)}$. The stated domain selects $a={tex(a)}$, then $\operatorname{{Im}}T={tex(Sval)}$.','Use the original positive-parameter domain to choose the algebraic square-root branch.')
 degree=[6,12][v];value=S.expand((1+S.I)**degree)
 fresh(9,1,v,rf'Evaluate both binomial sums represented by $C+iS=\sum_{{r=0}}^{{{degree}}}\binom{{{degree}}}r e^{{\frac{{ir\pi}}2}}$ using one complex power.',[C('sum','Exact C + iS',value)],rf'The binomial theorem gives $C+iS=(1+i)^{{{degree}}}$. Its modulus is $(\sqrt2)^{{{degree}}}$ and argument ${degree}\frac\pi4$. De Moivre gives $$C+iS={tex(value)}.$$ The weights are binomial coefficients, so the GP formula does not apply.','Convert the binomial base 1 + i to exponential form and raise its modulus as well as its argument.')
 degree=[4,3][v];value=S.expand(degree*S.I*(1+S.I)**(degree-1))
 fresh(9,2,v,rf'Evaluate $\sum_{{r=1}}^{{{degree}}}r\binom{{{degree}}}r e^{{\frac{{ir\pi}}2}}$ by differentiating the finite binomial polynomial. Give both components.',[C('sum','Exact weighted complex sum',value)],rf'For a formal variable z, differentiate $(1+z)^{{{degree}}}$ and multiply by z: $$\sum r\binom{{{degree}}}r z^r={degree}z(1+z)^{{{degree-1}}}.$$ Substitute $z=i$ to obtain ${tex(value)}$. This is a finite polynomial calculation; no theory of complex differentiation is assumed.','Differentiating alone lowers every exponent by one, so multiplication by z restores the required index.')
 degree=[4,5][v];q=(1+S.sqrt(3)*S.I)/2;value=S.simplify(S.expand((1+q)**degree-1-degree*q))
 fresh(9,3,v,rf'Use a complex binomial power to evaluate $T=\sum_{{r=2}}^{{{degree}}}\binom{{{degree}}}r e^{{\frac{{ir\pi}}3}}$ exactly. Give C + iS for the two corresponding trigonometric sums.',[C('sum','Exact T',value)],rf'Put $z=e^{{\frac{{i\pi}}3}}=\frac12+\frac{{\sqrt3}}2i$. The complete power is $(1+z)^{{{degree}}}$; subtract the r = 0 and r = 1 terms: $$T=(1+z)^{{{degree}}}-1-{degree}z={tex(value)}.$$ Both real and imaginary contributions of the omitted terms must be removed.','A later first index changes the sum: remove the constant and the full linear complex term.')
 a,eps=[(S.Rational(1,3),S.Rational(1,100)),(S.Rational(1,4),S.Rational(1,1000))][v];value=S.simplify(1/(1-a*S.I));least=1
 while float(a**least/S.sqrt(1+a*a))>=float(eps):least+=1
 fresh(10,1,v,rf'For $q={tex(a)}i$, find the infinite sum, derive the complex remainder after n terms from r = 0, and find the least n making its modulus less than ${tex(eps)}$.',[C('sum','Exact infinite sum',value),N('n','Least positive n',least)],rf'Since $|q|={tex(a)}<1$, the infinite sum is $\frac1{{1-q}}={tex(value)}$. Subtract the finite GP to obtain $$R_n=\frac{{q^n}}{{1-q}},\qquad |R_n|=\frac{{({tex(a)})^n}}{{\sqrt{{{tex(1+a*a)}}}}}.$$ Direct comparison gives $|R_{{{least-1}}}|\ge {tex(eps)}$ and $|R_{{{least}}}|<{tex(eps)}$, so the least positive integer is ${least}$.','The error is the modulus of the complex remainder, not just its real or imaginary part.')
 degree=[5,7][v];polynomial=[u*u+u-1,u**3+u*u-2*u-1][v];product=[-S.Rational(1,4),S.Rational(1,8)][v]
 fresh(10,2,v,rf'Let $\omega=e^{{\frac{{2\pi i}}{{{degree}}}}}$ and $u=\omega+\omega^{{-1}}$. Group conjugate pairs in the root sum to derive a monic polynomial in u. Hence find the sum and product of $\cos\frac{{2r\pi}}{{{degree}}}$ for $r=1,\ldots,{(degree-1)//2}$.',[P('polynomial','Monic polynomial in u',polynomial,'u'),N('sum','Sum of the requested cosine values',-S.Rational(1,2)),N('product','Product of the requested cosine values',product)],rf'The root sum is zero and its real part is $1+2\sum\cos\frac{{2r\pi}}{{{degree}}}=0$, giving sum $-\frac12$. Use $\omega^2+\omega^{{-2}}=u^2-2$'+(r' and $\omega^3+\omega^{-3}=u^3-3u$'if degree==7 else'')+rf' to obtain ${tex(polynomial)}=0$. Its {(degree-1)//2} roots are twice the requested cosines. Vieta gives their product, then divide by $2^{{{(degree-1)//2}}}$ to get ${tex(product)}$.','Keep the factor 2 relating u to a cosine; it affects products once for every root.')
 A=[2,3][v];mean=3*S.Rational(1+A,8)
 fresh(10,3,v,rf'Use complex reciprocal-power expansions to express $f(\theta)=\sin^4\theta+{A}\cos^4\theta$ in multiple angles. Hence give its mean on $[0,2\pi]$ and justify why a translated function $f(\theta+\frac\pi3)$ has the same mean.',[N('two','Coefficient of cos(2 theta)',S.Rational(A-1,2)),N('four','Coefficient of cos(4 theta)',S.Rational(A+1,8)),N('mean','Mean value',mean),MC('reason','Reason the translated mean is unchanged','Integration over any complete period has the same value.','Translation leaves every individual function value unchanged.','All cosine terms are zero everywhere.')],rf'Expand both fourth powers using $z\pm z^{{-1}}$. Combine the constant and harmonic terms: $$f(\theta)={tex(mean)}+{tex(S.Rational(A-1,2))}\cos2\theta+{tex(S.Rational(A+1,8))}\cos4\theta.$$ Integrating over a complete period cancels both cosine terms. Dividing by $2\pi$ gives mean ${tex(mean)}$. Translation changes the starting point of a complete-period integral but not its value.','Derive the harmonic form first; a mean is the integral divided by the interval length, and a full-period translate preserves it.')

# Spell out every root in the new polynomial worked solutions.
for v in [0,1]:
 angles=([S.pi/9,5*S.pi/9,7*S.pi/9]if v==0 else[2*S.pi/9,4*S.pi/9,8*S.pi/9])
 roots=',\\ '.join(r'\cos('+tex(a)+')'for a in angles)
 VARIANTS[4,1,v]['solution']=rf'Put $x=\cos\theta$ on $[0,\pi]$. Using $\cos3\theta=4x^3-3x$, the equation gives $\cos3\theta={tex(S.Rational(1 if v==0 else -1,2))}$. The angles are $'+',\\ '.join(tex(a)for a in angles)+rf'$. Thus the roots are ${roots}$. Cosine is one-to-one on this interval, so they are distinct and exhaust the cubic. Vieta gives sum 0 and product ${tex(S.Rational(1 if v==0 else -1,8))}$.'
 angles=([S.pi/12,5*S.pi/12,7*S.pi/12,11*S.pi/12]if v==0 else[S.pi/6,S.pi/3,2*S.pi/3,5*S.pi/6])
 roots=',\\ '.join(r'\cos('+tex(a)+')'for a in angles)
 VARIANTS[4,2,v]['solution']=rf'Put $x=\cos\theta$ on $[0,\pi]$ and use $\cos4\theta=8x^4-8x^2+1$. The equation becomes $\cos4\theta={tex(S.Rational(1 if v==0 else -1,2))}$. Its four angles are $'+',\\ '.join(tex(a)for a in angles)+rf'$, giving roots ${roots}$. They are distinct because cosine is one-to-one on the branch, so they exhaust the degree-four polynomial. Their product is its constant divided by 8: ${tex(S.Rational(1 if v==0 else 3,16))}$.'

IDS=['fp2_complex_'+k for k in ['powers','roots','angles','polynomials','harmonics','unity','sums','infinite','binomial','mixed']]
KEYS=['powers','roots','angles','polynomials','harmonics','unity','sums','infinite','binomial','mixed']
DESCRIPTIONS=[
'Use de Moivre’s theorem for integer powers, reciprocals and geometric rotations, with proof and exact checks for Cambridge 9231 FP2.',
'Find every complex root and rational power, including negative exponents and translated root polygons, for Cambridge 9231 FP2.',
'Derive multiple-angle identities by complex binomial expansion, with exact coefficients and denominator restrictions for 9231 FP2.',
'Solve polynomial equations through one-to-one trigonometric substitutions, counting every root and checking restrictions for 9231 FP2.',
'Express powers of sine and cosine in multiple angles, pair reciprocal powers and integrate exactly for Cambridge 9231 FP2.',
'Use roots of unity for modular powers, real factors, root polygons and exact trigonometric values in Cambridge 9231 FP2.',
'Derive finite trigonometric sums with C + iS, including shifted indices, weighted ratios and exceptional cases for 9231 FP2.',
'Check convergence and evaluate infinite complex sums, with later indices and exact parameters, for Cambridge 9231 FP2.',
'Construct binomial trigonometric sums, handle alternating signs and derive finite weighted identities for Cambridge 9231 FP2.',
'Connect de Moivre, roots, harmonic expansions and complex sums in complete multipart problems with exact answers for Cambridge 9231 FP2.']
HEADINGS=[
('How does a power change modulus and argument?','How do I prove and use de Moivre?'),
('How do I find every complex root?','How do rational powers describe root polygons?'),
('How does a complex expansion give an identity?','Which component and denominator do I need?'),
('Which trigonometric substitution fits the polynomial?','How can I prove that every root is included?'),
('How do reciprocal powers produce harmonics?','How do signs and endpoints affect the result?'),
('Why do root-of-unity vectors cancel?','How do conjugates give factors and exact values?'),
('How do I build the complex geometric sum?','How do first indices and phases change the answer?'),
('When does the complex series converge?','How do I extract exact infinite sums?'),
('Why do binomial coefficients suggest a complex power?','How do alternating and weighted sums work?'),
('Which representation reveals the structure?','How do I connect all parts of an examination problem?')]
STOP_HINTS=[
'Negate and multiply the argument for the negative power; invert and square the modulus.',
'Reduce the rational exponent to lowest terms before counting roots of a nonzero complex value.',
'De Moivre identifies the real component of the whole complex power, not just its first term.',
'Trace which factor vanished before transferring an angle to the target polynomial.',
'List the exponents in the binomial expansion. Odd powers pair into odd harmonics, with no middle constant.',
'Check the actual geometric ratio. If it is 1, count the original terms directly.',
'Identify the first term, common ratio and inclusive number of terms before applying the GP formula.',
'For an infinite geometric series, the complex ratio must have modulus less than 1.',
'Binomial coefficients come from a binomial power, with the sign and exponential weight inside the base.',
'Distinguish a multiple angle from a power, and distinguish binomial coefficients from a geometric progression.']
TERMS=[
[('Cartesian form','A complex value $a+ib$ with real components $a,b$.'),('Modulus','The distance $|z|$ from the origin.'),('Argument',r'An angle of the vector; the principal argument lies in $(-\pi,\pi]$.'),('De Moivre\'s theorem','An integer power raises the modulus and multiplies the argument.'),('Conjugate',r'Reflection across the real axis: $\overline{a+ib}=a-ib$.')],
[('Root degree','The positive integer q in $w^q=Z$.'),('All values','Every distinct root of the defining equation, not only one branch.'),('Rational exponent','Use p and q in lowest terms and solve $w^q=z^p$.'),('Angular spacing',r'The constant angle $\frac{2\pi}{q}$ between successive roots.'),('Translated polygon','The root polygon shifted by the same complex centre.')],
[('Real component','The real term after collecting powers of i.'),('Imaginary coefficient','The real coefficient of i, rather than the entire imaginary term.'),('Multiple angle','An argument n theta, distinct from a trigonometric power.'),('Binomial expansion',r'An expansion with coefficients $\binom nr$.'),('Restriction','A condition needed to keep every original ratio defined.')],
[('One-to-one branch','An interval where each allowed trig value corresponds to one angle.'),('Distinct roots','Different values of x, even if angles may repeat outside a chosen branch.'),('Exhaustion','A degree argument showing that a complete root list has been found.'),('Excluded denominator','A zero denominator checked against the original polynomial.'),('Hence','Use the earlier established identity or result visibly.')],
[('Reciprocal power','A term $z^{-k}$, paired with $z^k$ on the unit circle.'),('Harmonic','A sine or cosine with an integer multiple of the fundamental angle.'),('Constant term','The zero-frequency part that can survive a full-period integral.'),('Pairing','Combine equal and opposite powers before taking real or imaginary parts.'),('Mean value','The integral over an interval divided by its length.')],
[('Root of unity','A solution of $z^n=1$.'),('Primitive root','A root whose first positive power equal to 1 is n.'),('Conjugate pair','Roots with equal moduli and opposite arguments.'),('Real factor','A polynomial factor with real coefficients obtained from a conjugate pair.'),('Root polygon','A regular polygon centred at the origin for roots of a fixed nonzero value.')],
[('Complex GP','A geometric progression whose common ratio is complex.'),('C + iS','One complex sum built from matching cosine and sine sums.'),('Starting index','The index that fixes the first term and numerator.'),('Mean exponential','The factor with phase equal to the mean of two exponent angles.'),('Exceptional ratio','The case q = 1, evaluated by counting terms.')],
[('Convergence','Finite partial sums approach a fixed value.'),('Ratio modulus','The absolute value of the complex common ratio.'),('Tail','The sum after a specified index, with its own first term.'),('Rationalising','Multiply a complex quotient by the conjugate of its denominator.'),('Parameter domain','The allowed real values used to reject an algebraic branch.')],
[('Binomial sum',r'A finite sum with coefficients $\binom nr$.'),('Half-angle factor',r'For example $1+e^{i\theta}=2\cos\frac\theta2 e^{\frac{i\theta}2}$.'),('Alternating signs','A factor $(-1)^r$ placed inside the complex binomial base.'),('Index weight','A factor r obtained from a finite polynomial identity.'),('Finite differentiation','Termwise differentiation of a finite sum, with the inner index multiplier.')],
[('Command word','The instruction that determines what reasoning must be shown.'),('Exact value','A value kept in fractions, radicals or trigonometric form as requested.'),('Complex remainder','The difference between an infinite sum and its finite partial sum.'),('Modulus error','The distance to the limiting point, rather than one component of the error.'),('Complete solution','All required parts, conditions, roots and links in a written argument.')]]
REVISION=[
r'''### Powers, reciprocals and proof
$$z=Re^{i\theta},\qquad z^m=R^me^{im\theta}.$$
For negative m require $R>0$. The reciprocal has modulus $R^{-1}$ and argument $-\theta$. Use the correct quadrant before taking a power.
**Induction:** establish n = 1; assume the kth-power statement; multiply by $\cos\theta+i\sin\theta$ and use both addition formulae; conclude for every positive integer.
**Check:** $(1+i)^4=-4$, not 4. The exponent changes the modulus as well as the angle.''',
r'''### Every root and every rational-power value
$$w^q=Re^{i\alpha}\ \Longrightarrow\ w_k=R^{\frac1q}e^{\frac{i(\alpha+2k\pi)}q},$$
$$k=0,\ldots,q-1\quad(R>0).$$
Reduce p/q to lowest terms, then solve $w^q=z^p$. If p is negative, z must be nonzero. A zero right side has only the root 0, with multiplicity q.
All nonzero roots have equal modulus and spacing $\frac{2\pi}{q}$. Translating every root moves the centre without changing distances. List all distinct values, and use the requested argument convention.''',
r'''### Expand, compare, restrict
Set $c=\cos\theta$, $s=\sin\theta$ and expand $(c+is)^n$. The real terms give $\cos n\theta$; the imaginary **coefficient** gives $\sin n\theta$.
$$i^2=-1,\quad i^3=-i,\quad i^4=1.$$
Eliminate $s^2=1-c^2$ or $c^2=1-s^2$ to reach the requested variable. Tangent is imaginary divided by real; cotangent reverses that ratio.
$$\tan3\theta=\frac{3t-t^3}{1-3t^2},\quad t=\tan\theta.$$
Require both original ratios to exist. Derive the displayed identity if the question asks for a proof.''',
r'''### Trigonometric roots without losing cases
| Choice | One-to-one angle branch |
|---|---|
| $x=\sin\theta$ | $[-\frac\pi2,\frac\pi2]$ |
| $x=\cos\theta$ | $[0,\pi]$ |
| $x=\tan\theta$ | $(-\frac\pi2,\frac\pi2)$ |
| $x=\cot\theta$ | $(0,\pi)$ |
Rearrange the polynomial into a known multiple-angle identity. List every angle on the chosen branch; map back to x and check denominator-zero candidates. A degree-d polynomial has at most d distinct roots. Justify completeness instead of finding only plausible numerical roots.''',
r'''### Convert powers to multiple angles
For $z=e^{i\theta}$,
$$z+z^{-1}=2\cos\theta,\quad z-z^{-1}=2i\sin\theta.$$
Expand the appropriate nth power and pair reciprocal terms:
$$z^k+z^{-k}=2\cos k\theta,$$
$$z^k-z^{-k}=2i\sin k\theta.$$
Keep the factor $(2i)^n$, especially its sign. Even powers have a middle constant; odd powers do not. For exact integrals, evaluate every harmonic endpoint. For a full-period mean, only the constant term remains.''',
r'''### Unity roots, sums and real factors
$$\omega=e^{\frac{2\pi i}n},\quad 1+\omega+\cdots+\omega^{n-1}=0\quad(n>1).$$
$$\sum_{r=0}^{n-1}\omega^{mr}=\begin{cases}n,&n\mid m,\\0,&n\nmid m.\end{cases}$$
Reduce powers modulo n. A conjugate pair with radius R gives
$$z^2-2Rz\cos\alpha+R^2.$$
Translate roots only after finding the centred polygon. Its sum gains n copies of the translation. Use chord lengths for distances, and remember that u = 2 cos(alpha) has twice the cosine value.''',
r'''### Finite C + iS
$$\sum_{r=0}^{n-1}q^r=\frac{1-q^n}{1-q}\quad(q\ne1).$$
For q = 1, count the original terms directly. Set $q=ae^{i\theta}$ and identify the first term and number of terms before using the GP.
$$1-e^{i\phi}=-2i\sin\frac\phi2e^{\frac{i\phi}2}.$$
Factor the mean exponential for a unit-modulus ratio; otherwise conjugate the denominator. Extract the real or imaginary part **after** simplifying the complete quotient. From r = m to r = n inclusive there are n - m + 1 terms.''',
r'''### Infinite C + iS: convergence first
$$\sum_{r=0}^{\infty}a^re^{ir\theta}=\frac{1-ae^{-i\theta}}{1-2a\cos\theta+a^2},\quad |a|<1.$$
The real numerator is $1-a\cos\theta$; the imaginary numerator is $a\sin\theta$. Keep the sign of negative a.
For a first index m, use $\frac{q^m}{1-q}$, not $\frac1{1-q}$. Subtracting the r = 0 term changes only the cosine sum. A nonzero denominator does not establish convergence when the ratio has modulus 1. Check every parameter against its original domain.''',
r'''### Binomial and weighted finite sums
$$\sum_{r=0}^n\binom nr z^r=(1+z)^n.$$
With $z=e^{i\theta}$,
$$1+z=2\cos\frac\theta2e^{\frac{i\theta}2},\quad 1-z=-2i\sin\frac\theta2e^{\frac{i\theta}2}.$$
Use the integer power with its sign intact; the half-angle real coefficient need not be positive. Later starting indices require removing missing terms.
$$\sum_{r=1}^nr\binom nr z^r=nz(1+z)^{n-1}.$$
Differentiate finite real-angle identities before substituting the chosen angle. The derivative of cos(r theta) supplies **minus** r sin(r theta).''',
r'''### Choose the structure, then connect parts
| Target | First action |
|---|---|
| high power / all roots | modulus and all arguments |
| multiple angle | expand $(c+is)^n$ |
| trigonometric power | reciprocal-power pairing |
| equal root spacing | roots of unity and conjugates |
| exponential weight | complex GP |
| binomial coefficients | complex binomial power |
For q with $|q|<1$, the complex remainder is
$$R_n=\frac{q^n}{1-q},\qquad |R_n|=\frac{|q|^n}{|1-q|}.$$
A Show that part needs reasoning. A Hence part must use the earlier result. Check the preceding integer when asked for a least n.''']
REVISION_FIGURES=['multiply','translated_triangle','sin5_poly','cos5_roots','sine_cube_area','unity_hex_chord','finite_path','param_sum','binomial_geometry','six_negative']
for i,stem in enumerate(REVISION_FIGURES):REVISION[i]+='\n\n'+next('![Revision sketch]('+row['source']+')'for row in MANIFEST['illustrations']if Path(row['source']).stem==stem)
METHODS=[
'Find modulus and an argument with the correct quadrant. Raise the modulus and multiply the argument. Reduce the angle only after the power. Convert to the requested form and show every proof step.',
'Reduce a rational exponent first. Form the polynomial equation, use all arguments and list distinct roots. Check the requested branch convention, then interpret the root polygon.',
'Expand the complex power with its binomial coefficients and i signs. Take the correct component, eliminate the unwanted squared ratio and state all denominator restrictions.',
'Recognise a multiple-angle polynomial. Choose a one-to-one trigonometric branch, solve every allowed angle and check excluded denominators. Use the degree to prove completeness.',
'Write sine or cosine using z and its reciprocal. Expand, pair equal and opposite powers and divide by the entire real or imaginary factor. Integrate every harmonic with its endpoint conditions.',
'Reduce modular powers. Check whether the actual ratio equals 1. Use the complete root sum and group conjugates for real factors, exact values or polygon geometry.',
'Combine matching cosine and sine sums. Identify the first term, ratio and count. Simplify the complex GP by mean-exponential factors or conjugation, then take components. Handle ratio 1 directly.',
'Check the complex ratio modulus first. Use the correct starting term over 1 minus the ratio. Rationalise the denominator, extract components and enforce parameter restrictions.',
'Recognise binomial coefficients. Build a complex binomial power and factor its base. Account for signs and missing terms. Use a finite polynomial or real-angle derivative for an index weight.',
'Read the command and required form. Connect the relevant root, identity, power and sum methods. State all cases, justify completeness and use earlier parts visibly. Check the complex remainder as a distance.']
# Keep the complete owner global reference as searchable, selectable maths.
PARSED[-1]['main']+='\n\n### Chapter formula reference\n\n'+raw.split('## Revision Sheet',1)[1].split('## Teacher solutions',1)[0]
# Retain the chapter's prerequisite and exact-angle convention as introductory prose.
bridge=raw.split('### Before you begin',1)[1].split('### Scope and how to study',1)[0].strip()
PARSED[0]['main']=PARSED[0]['main'].replace('### A short prerequisite bridge','### Before you begin\n\n'+bridge+'\n\n### A short prerequisite bridge',1)
CONFIG=dict(preservePreamble=True,name='complex',edition='v1',prefix='fp2-complex-v1',code='CPX-V2',title='Complex numbers',courseKey='maths4u-9231-fp2',source=SOURCE,base=BASE,parsed=PARSED,cells=CELLS,stops=STOPS,variants=VARIANTS,checks=CHECKS,hints=STOP_HINTS,hint=hint,images=IMAGES,workedParser=worked_review,ids=IDS,keys=KEYS,descriptions=DESCRIPTIONS,headings=HEADINGS,terms=TERMS,revision=REVISION,revisionChecks=['Reproduce the method and every stated restriction. Complete the independent written question before comparing the complete solution.']*10,mistakes=[[STOP_HINTS[i],'Keep all original angle, nonzero and convergence conditions.','A checked result supports the full written method; it does not establish a proof by itself.']for i in range(10)],prerequisites=['Recall 9709 P3 Cartesian and exponential forms, conjugates and modulus; review binomial expansion and geometric sums.']+['Use the preceding complex-number lessons and exact notation; show complete written derivations.']*9,methods=METHODS)
SOURCE_EXAMPLES=[]
def source(tag,left,right):verify('source '+tag,left,right);SOURCE_EXAMPLES.append(tag)
def verify_source():
 source('5.1.1 induction product real',c*c-s*s,S.expand((c+S.I*s)**2).as_real_imag()[0])
 source('5.1.2 eighth power',(1-S.sqrt(3)*S.I)**8,-128-128*S.sqrt(3)*S.I)
 source('5.1.3 quotient',((2*S.exp(S.I*S.pi/6))**-3)/(4*S.exp(-S.I*S.pi/3))**2,(S.sqrt(3)+S.I)/256)
 source('5.1.4 positive fourth power',(3*S.I)**4,81)
 source('5.2.1 four roots polynomial',S.prod(z-3*S.exp(S.I*(S.pi/4+k*S.pi/2))for k in range(4)),z**4+81)
 for value in [2+2*S.sqrt(3)*S.I,-4,2-2*S.sqrt(3)*S.I]:verify('5.2.2 rational cube '+str(value),value**3,-64)
 SOURCE_EXAMPLES.append('5.2.2 rational power complete roots')
 for k in range(4):verify('5.2.3 negative rational root '+str(k),(S.Rational(1,8)*S.exp(S.I*(-S.pi/4+k*S.pi/2)))**4,(16*S.exp(S.I*S.pi/3))**-3)
 SOURCE_EXAMPLES.append('5.2.3 negative rational roots')
 source('5.2.4 triangle area',S.sqrt(3)*(2*S.sqrt(3))**2/4,3*S.sqrt(3))
 source('5.3.1 cosine fourth',S.expand(S.re((c+S.I*s)**4)).subs(s**4,(1-c*c)**2).subs(s*s,1-c*c),8*c**4-8*c*c+1)
 source('5.3.2 sine fifth',S.expand(S.im((c+S.I*s)**5)).subs(c**4,(1-s*s)**2).subs(c*c,1-s*s),16*s**5-20*s**3+5*s)
 source('5.3.3 tangent cubic',S.im((1+S.I*t)**3)/S.re((1+S.I*t)**3),(3*t-t**3)/(1-3*t*t))
 source('5.3.4 secant cubic',1/(4/x**3-3/x),x**3/(4-3*x*x))
 source('5.4.1 three cubic roots',S.prod(x-a for a in [-1,2-S.sqrt(3),2+S.sqrt(3)]),x**3-3*x*x-3*x+1)
 source('5.4.2 quartic roots',S.prod(x-a for a in [S.cos(S.pi/10),S.cos(3*S.pi/10),-S.cos(S.pi/10),-S.cos(3*S.pi/10)]),x**4-S.Rational(5,4)*x*x+S.Rational(5,16))
 # Verify all three transcendental-root candidates at high precision, independent of field keys.
 for a in [S.pi/9,5*S.pi/9,7*S.pi/9]:assert abs(float((1/S.cos(a)**3+6/S.cos(a)**2-8).evalf(90)))<1e-70
 SOURCE_EXAMPLES.append('5.4.3 secant cubic roots')
 source('5.4.4 squared cosine roots',S.cos(S.pi/8)**2,(2+S.sqrt(2))/4)
 th=S.symbols('theta',real=True)
 source('5.5.1 fifth cosine power',S.expand_trig(S.cos(5*th)+5*S.cos(3*th)+10*S.cos(th))/16,S.cos(th)**5)
 source('5.5.2 sixth sine power',(10-15*S.cos(2*th)+6*S.cos(4*th)-S.cos(6*th))/32,S.sin(th)**6)
 source('5.5.3 sine-cube area',S.integrate(S.sin(th)**3,(th,0,S.pi/3)),S.Rational(5,24))
 source('5.5.4 sine-cosine square area',S.integrate(S.sin(th)**2*S.cos(th)**2,(th,0,S.pi)),S.pi/8)
 source('5.6.1 modular exponents',sum(S.exp(2*S.pi*S.I*k/7)for k in [16,-5,23]),3*S.exp(4*S.pi*S.I/7))
 source('5.6.2 eighth-root factors',(z-1)*(z+1)*(z*z-S.sqrt(2)*z+1)*(z*z+1)*(z*z+S.sqrt(2)*z+1),z**8-1)
 source('5.6.3 exact cosine',S.cos(2*S.pi/5),(S.sqrt(5)-1)/4)
 source('5.6.4 root chord',abs(2-2*S.exp(2*S.pi*S.I/3)),2*S.sqrt(3))
 # Symbolic finite sums: prove numerator identities by multiplying through.
 q=S.symbols('q');M=S.symbols('M',integer=True,positive=True)
 source('5.7.1 first-index GP numerator',q*(1-q**M),q-q**(M+1))
 source('5.7.2 odd-index GP numerator',q*(1-q**(2*M)),q-q**(2*M+1))
 source('5.7.3 conjugate numerator',(1-2**M*q**M)*(1-2/q),1-2/q-2**M*q**M+2**(M+1)*q**(M-1))
 source('5.7.4 shifted exact cycle',sum(S.cos(r*S.pi/3)for r in range(2,7)),-S.Rational(1,2))
 source('5.8.1 exact infinite pair',1/(1-S.exp(S.I*S.pi/3)/2),1+S.sqrt(3)*S.I/3)
 source('5.8.2 later infinite index',(S.I/3)**2/(1-S.I/3),-S.Rational(1,10)-S.I/30)
 source('5.8.3 parameter pair',1/(1-S.I/2),S.Rational(4,5)+2*S.I/5)
 source('5.9.1 binomial base',1+S.exp(2*S.I*th),2*S.cos(th)*S.exp(S.I*th))
 source('5.9.2 alternating sum',S.re((1-S.exp(S.I*S.pi/3))**6),1)
 source('5.9.3 weighted polynomial',S.diff((1+q)**M,q)*q,M*q*(1+q)**(M-1))
 source('5.9.4 differentiated identity',S.diff(S.sin(M*th)**2/S.sin(th),th).subs(th,S.pi/(2*M)),-S.cos(S.pi/(2*M))/S.sin(S.pi/(2*M))**2)
 source('5.10.1 tangent product',S.tan(S.pi/5)*S.tan(2*S.pi/5),S.sqrt(5))
 source('5.10.2 sixth-root factors',(z*z-2*S.sqrt(3)*z+4)*(z*z+4)*(z*z+2*S.sqrt(3)*z+4),z**6+64)
 source('5.10.3 remainder threshold',(S.Rational(1,2)**7)/abs(1-S.I/2),1/(64*S.sqrt(5)))
 assert S.Rational(1,2)**6/abs(1-S.I/2)>S.Rational(1,100)>S.Rational(1,2)**7/abs(1-S.I/2)
 assert len(SOURCE_EXAMPLES)==38,len(SOURCE_EXAMPLES)
 # Independent calculations for source exercises, with exact integral and root checks.
 for degree in [3,4,5,6,7,8,9,10]:verify('binomial direct '+str(degree),S.expand((1+q)**degree),sum(S.binomial(degree,r)*q**r for r in range(degree+1)))
 verify('source 5.5-P2 sine fifth integral',S.integrate(S.sin(th)**5,(th,0,S.pi/2)),S.Rational(8,15))
 verify('source 5.8-P4 odd infinite sum',S.im(S.exp(S.I*S.pi/3)/(1-S.exp(2*S.I*S.pi/3)/4)),10*S.sqrt(3)/21)
 verify('source 5.10-P5 mixed harmonic integral',S.integrate(S.sin(th)**2*S.cos(th)**4,(th,0,S.pi/2)),S.pi/32)
 verify('source 5.10-P8 parameter imaginary',S.sqrt(2)/4/(1+S.Rational(1,8)),2*S.sqrt(2)/9)
 verify('source 5.10-P11 exact irrational infinite sum',(1-S.cos(2*S.pi/5)/2)/(S.Rational(5,4)-S.cos(2*S.pi/5)),(49+3*S.sqrt(5))/62)
 verify('source 5.10-P12 full-period mean',S.integrate(S.sin(th)**8,(th,0,2*S.pi))/(2*S.pi),S.Rational(35,128))


FRESH_LEDGER=[]
def verify_fresh():
 def value(l,j,v,k):return S.sympify(next(f['expected']for f in VARIANTS[l,j,v]['fields']if f['key']==k).replace('^','**'),locals={'i':S.I,'x':x,'z':z,'u':u,'t':t,'s':s,'c':c,'n':n})
 def exact(l,j,v,left,k):
  verify(f'fresh independent {l}.{j}.{v} {k}',left,value(l,j,v,k));FRESH_LEDGER.append(f'{l}.{j}.{v}:{k}:exact')
 def numeric(l,j,v,left,k):
  assert abs(complex((left-value(l,j,v,k)).evalf(90)))<1e-70,(l,j,v,k)
  FRESH_LEDGER.append(f'{l}.{j}.{v}:{k}:90-digit-comparison')
 th=S.symbols('theta',real=True)
 for v in [0,1]:
  base,power=[(1+S.I,6),(S.sqrt(3)-S.I,-4)][v]
  exact(1,1,v,S.Abs(base)**power*(S.cos(power*S.arg(base))+S.I*S.sin(power*S.arg(base))),'value')
  base=[3+2*S.I,4-3*S.I][v];verify(f'fresh independent reciprocal {v}',base*value(1,2,v,'inverse'),1);FRESH_LEDGER.append(f'1.2.{v}:inverse-product:exact')
  a,r=[(S.pi/8,3),(S.pi/10,2)][v];m=value(1,3,v,'m');verify(f'fresh first negative argument {v}',m*a,S.pi);exact(1,3,v,r**m,'modulus')
  q,r,alpha=[(3,2,S.pi/2),(4,3,S.pi)][v]
  for k in range(q):verify(f'fresh root equation {v}.{k}',(value(2,1,v,'radius')*S.exp(S.I*(value(2,1,v,'first')+k*value(2,1,v,'spacing'))))**q,r**q*S.exp(S.I*alpha))
  FRESH_LEDGER.append(f'2.1.{v}:all-root-equations:exact')
  r,q=[(S.Rational(1,2),3),(S.Rational(1,3),4)][v]
  for k in range(q):verify(f'fresh rational root equation {v}.{k}',(value(2,2,v,'radius')*S.exp(S.I*(value(2,2,v,'first')+2*k*S.pi/q)))**q,1/(r**-q*S.I))
  FRESH_LEDGER.append(f'2.2.{v}:all-root-equations:exact')
  r=[3,4][v];side=abs(r-r*S.I);exact(2,3,v,4*side,'perimeter');exact(2,3,v,side**2,'area')
  a=[S.Rational(1,4),S.Rational(2,3)][v];exact(3,1,v,S.cos(3*S.acos(a)),'value')
  a=[S.Rational(1,2),S.Rational(2,3)][v];exact(3,2,v,S.tan(3*S.atan(a)),'value')
  a=[3,5][v];exact(3,3,v,1/S.sin(3*S.asin(S.Rational(1,a))),'value')
  angles=([S.pi/9,5*S.pi/9,7*S.pi/9]if v==0 else[2*S.pi/9,4*S.pi/9,8*S.pi/9]);numeric(4,1,v,S.prod(S.cos(a)for a in angles),'product');numeric(4,1,v,sum(S.cos(a)for a in angles),'sum')
  angles=([S.pi/12,5*S.pi/12,7*S.pi/12,11*S.pi/12]if v==0 else[S.pi/6,S.pi/3,2*S.pi/3,5*S.pi/6]);exact(4,2,v,S.prod(S.cos(a)for a in angles),'product')
  a=[2,3][v];angles=[(S.atan(a)+k*S.pi)/3 for k in [-1,0,1]];numeric(4,3,v,sum(S.tan(b)for b in angles),'sum');numeric(4,3,v,S.prod(S.tan(b)for b in angles),'product')
  exact(5,1,v,S.integrate(S.cos(th)**4,(th,0,[S.pi/3,S.pi/6][v])),'integral')
  exact(5,2,v,S.integrate(S.sin(th)**4,(th,0,[S.pi/4,S.pi/3][v])),'integral')
  a,b=[(2,1),(3,2)][v];exact(5,3,v,S.integrate(a*S.sin(th)**2*S.cos(th)**2+b*S.sin(th)**2,(th,0,2*S.pi))/(2*S.pi),'mean')
  q,m=[(8,3),(10,2)][v];numeric(6,1,v,sum(S.exp(2*S.pi*S.I*m*r/q)for r in range(q)),'sum')
  centre,r,q=[(2*S.I,3,5),(1-S.I,2,7)][v];numeric(6,2,v,sum(centre+r*S.exp(2*S.pi*S.I*k/q)for k in range(q)),'sum')
  r,a=[(3,S.pi/3),(2,S.pi/4)][v];exact(6,3,v,(z-r*S.exp(S.I*a))*(z-r*S.exp(-S.I*a)),'factor')
  count,a=[(5,S.pi/3),(4,S.pi/4)][v];q=S.exp(S.I*a);exact(7,1,v,q*(1-q**count)/(1-q),'sum')
  a=[2,3][v];exact(7,2,v,(1-(a*S.I)**4)/(1-a*S.I),'sum')
  lo,hi,a=[(2,5,S.pi/4),(3,7,S.pi/3)][v];q=S.exp(S.I*a);exact(7,3,v,q**lo*(1-q**(hi-lo+1))/(1-q),'sum')
  a=[S.Rational(1,3),-S.Rational(1,2)][v];q=a*S.I
  numeric(8,1,v,sum(q**r for r in range(400)),'sum')
  a,angle=[(S.Rational(1,2),S.pi/3),(S.Rational(1,3),S.pi/4)][v];q=a*S.exp(S.I*angle);numeric(8,2,v,sum(q**r for r in range(2,400)),'sum')
  a=value(8,3,v,'a');exact(8,3,v,S.im(1/(1-a*S.I)),'imaginary')
  degree=[6,12][v];exact(9,1,v,sum(S.binomial(degree,r)*S.I**r for r in range(degree+1)),'sum')
  degree=[4,3][v];exact(9,2,v,sum(r*S.binomial(degree,r)*S.I**r for r in range(1,degree+1)),'sum')
  degree=[4,5][v];exact(9,3,v,sum(S.binomial(degree,r)*S.exp(S.I*r*S.pi/3)for r in range(2,degree+1)),'sum')
  a,eps=[(S.Rational(1,3),S.Rational(1,100)),(S.Rational(1,4),S.Rational(1,1000))][v];count=int(value(10,1,v,'n'))
  exact(10,1,v,1/(1-a*S.I),'sum');assert a**count/abs(1-a*S.I)<eps<=a**(count-1)/abs(1-a*S.I);FRESH_LEDGER.append(f'10.1.{v}:least-integer-boundaries:exact')
  degree=[5,7][v];numeric(10,2,v,sum(S.cos(2*r*S.pi/degree)for r in range(1,(degree+1)//2)),'sum');numeric(10,2,v,S.prod(S.cos(2*r*S.pi/degree)for r in range(1,(degree+1)//2)),'product')
  a=[2,3][v];exact(10,3,v,S.integrate(S.sin(th)**4+a*S.cos(th)**4,(th,0,2*S.pi))/(2*S.pi),'mean')
 assert all(any(r.startswith(f'{l}.{j}.{v}:')for r in FRESH_LEDGER)for l in range(1,11)for j in range(1,4)for v in [0,1])

def compact_reader_tables(value):
 if isinstance(value,list):return[compact_reader_tables(v)for v in value]
 if isinstance(value,dict):return{k:compact_reader_tables(v)for k,v in value.items()}
 if not isinstance(value,str):return value
 def table(m):
  headers=re.findall(r'<th\b[^>]*>(.*?)</th>',m[1],re.S)
  if len(headers)!=3:return m[0]
  rows=[]
  for row in re.findall(r'<tr>(.*?)</tr>',m[2],re.S):
   cells=re.findall(r'<td>(.*?)</td>',row,re.S);assert len(cells)==3
   rows.append('<tr><td>'+cells[0]+'</td><td>'+cells[1]+'<p><small>'+headers[2]+': '+cells[2]+'</small></p></td></tr>')
  return '<table><thead><tr><th scope="col">'+headers[0]+'</th><th scope="col">'+headers[1]+' and '+headers[2]+'</th></tr></thead><tbody>'+''.join(rows)+'</tbody></table>'
 return re.sub(r'<table>(<thead>.*?</thead>)(<tbody>.*?</tbody>)</table>',table,value,flags=re.S)

if __name__=='__main__':
 assert len(PARSED)==10 and len(CELLS)==86 and len(VARIANTS)==60 and len(STOPS)==10,(len(PARSED),len(CELLS),len(VARIANTS))
 verify_source();verify_fresh();report=build(CONFIG)
 report.update(independentFreshChecks=FRESH_LEDGER,sourceErrata=[],independentlyCheckedSourceExamples=SOURCE_EXAMPLES,diagrams=MANIFEST['illustrations'])
 study=json.loads((OUT/'complex-study-v1.json').read_text(encoding='utf8'))
 writejson('complex-study-v1.json',compact_reader_tables(study))
 writejson('complex-learning-v1-verification.json',report)
 writejson('complex-math-display-v1.json',MATH_DISPLAY)
