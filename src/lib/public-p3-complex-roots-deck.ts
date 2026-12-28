import {advancedLessons} from "./public-advanced-lessons";
import type {P3ComplexRootsModel} from "./public-p3-complex-roots-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3ComplexRootsModel>();
const solve="p3CXSolveQuadratic",pair="p3CXPairFactor",cubic="p3CXCubic",opposite="p3CXOpposite",signs="p3CXSignTest";
const start=(...v:number[])=>[...v,0];

section("Solve a quadratic over the complex numbers",undefined,9,[1,3,5],
  "When ~d>0~, the two solutions of ~w^2=-d~ are ~\\mathrm i\\sqrt d~ and ~-\\mathrm i\\sqrt d~. Complete the square or use the quadratic formula. In an Argand diagram the solutions of ~(z-a)^2=-b^2~ for real a and non-zero real b have the same real coordinate and opposite imaginary coordinates. If ~b=0~, only one distinct root remains.",
  ["Complete the square","Solve ~z^2+6z+13=0~. Rewrite it as ~(z+3)^2=-4~. Hence ~z+3=\\pm2\\mathrm i~ and the roots are ~-3+2\\mathrm i~ and ~-3-2\\mathrm i~. The two points are reflections in the real axis."]);
ask("Above the axis","Solve ~(z-2)^2=-1~. Give the real and imaginary parts of the root above the real axis.",
  solve,start(5,0,0),[2,1],"Take both signs first.",
  "The equation gives ~z-2=\\pm\\mathrm i~, hence ~z=2\\pm\\mathrm i~.",
  "The required root has positive imaginary part, so its components are ~2,1~.","ordered");
ask("A purely imaginary pair","For ~z^2+36=0~, give both imaginary parts of the roots.",
  solve,start(3,1,0),[-6,6],"The square of the imaginary unit is −1.",
  "Rearrange to ~z^2=-36~. The roots are ~6\\mathrm i~ and ~-6\\mathrm i~.",
  "Their imaginary parts are 6 and −6. Both real parts are zero.");
ask("Complete a shifted square","Solve ~z^2-6z+25=0~. Give the components of the root with negative imaginary part.",
  solve,start(6,1,0),[3,-4],"Add and subtract the square of half the linear coefficient.",
  "The equation becomes ~(z-3)^2=-16~, so ~z=3\\pm4\\mathrm i~.",
  "The lower point is ~3-4\\mathrm i~, with components ~3,-4~.","ordered");
ask("Divide the whole numerator","Solve ~2z^2+4z+10=0~ and give the components of the root with positive imaginary part.",
  solve,start(2,1,0),[-1,2],"Divide the equation by 2 first.",
  "We get ~z^2+2z+5=0~, so ~(z+1)^2=-4~.",
  "Thus ~z=-1\\pm2\\mathrm i~ and the upper root gives ~-1,2~.","ordered");
ask("Count distinct points","How many distinct points represent the roots of ~z^2-8z+16=0~?",
  solve,start(5,0,1),1,"What happens when the square on the left equals zero?",
  "The polynomial factors as ~(z-4)^2~.",
  "The value 4 has multiplicity two. Both copies represent one point.");

section("Build a real factor",undefined,10,[6,7,9,10],
  "When every coefficient of P is real, conjugating the equation gives ~P(z^*)=P(z)^*~. Thus a non-real root has a distinct conjugate root. The pair ~a\\pm b\\mathrm i~ gives the monic factor ~(z-a)^2+b^2~. The guarantee about conjugates requires real coefficients. Move just one point in the lab and inspect the coefficients.",
  ["A quadratic with integer coefficients","Given the pair ~-2\\pm3\\mathrm i~, multiply ~(z+2-3\\mathrm i)(z+2+3\\mathrm i)=(z+2)^2-9\\mathrm i^2~. This gives ~z^2+4z+13~. The sum and product of the roots are both real."]);
ask("Supply a companion","A polynomial with real coefficients has root ~2+\\mathrm i~. Give the real and imaginary parts of its distinct conjugate root.",
  pair,start(5,0,0),[2,-1],"Conjugation keeps the horizontal coordinate.",
  "Since the coefficients are real, the conjugate must be a root.",
  "It is ~2-\\mathrm i~, giving components ~2,-1~.","ordered");
ask("Form a monic quadratic","A real monic quadratic ~z^2+Bz+C~ has root ~-2+2\\mathrm i~. Find ~B,C~.",
  pair,start(1,1,0),[4,8],"Use the root and its reflection.",
  "The factors are ~z+2-2\\mathrm i~ and ~z+2+2\\mathrm i~.",
  "Their product is ~(z+2)^2-4\\mathrm i^2=z^2+4z+8~. Thus ~B=4~, ~C=8~.","ordered");
ask("One point moved","A monic quadratic has roots ~1+2\\mathrm i~ and ~1-3\\mathrm i~. Find the imaginary part of its coefficient of z.",
  pair,start(4,1,1),1,"The coefficient of z is the negative of the sum of the two roots.",
  "The sum is ~1+2\\mathrm i+1-3\\mathrm i=2-\\mathrm i~.",
  "Its negative is ~-2+\\mathrm i~. The imaginary part is 1, so the coefficients are not all real.");
ask("Test the hypothesis","Which fact alone guarantees that the conjugate of a non-real root is also a root of the same polynomial?",
  pair,start(4,0,1),"All coefficients are real","Consider the effect of conjugating the coefficients too.",
  "Real coefficients stay fixed under conjugation. Thus a root z gives ~P(z^*)=P(z)^*=0~.",
  "A monic polynomial can still have non-real coefficients. For instance ~P(z)=z-\\mathrm i~ has only the root ~\\mathrm i~.",["The polynomial is monic","All coefficients are real","The degree is positive"]);
ask("Recover a root from its factor","A monic quadratic has the form ~z^2+10z+29~. Give the components of the root in the upper half-plane.",
  pair,start(0,1,0),[-5,2],"Complete the square to recover the centre and the height.",
  "Write ~z^2+10z+29=(z+5)^2+4~.",
  "Thus the roots are ~-5\\pm2\\mathrm i~. The upper point has coordinates ~(-5,2)~.","ordered");

section("Account for every root",undefined,11,[11,14,15],
  "After obtaining the real quadratic factor, divide the given polynomial by it or compare coefficients. A cubic then has one linear factor left. A quartic has another quadratic, which may have real or non-real roots. Count roots with multiplicity and check that all factors multiply back to the polynomial.",
  ["Check a claimed root","A student claims the real cubic ~z^3-5z^2+10z-8~ has root ~2+2\\mathrm i~. The pair gives ~(z-2)^2+4=z^2-4z+8~. The remaining factor would have to be ~z-1~ from the constant term. Its product gives ~z^3-5z^2+12z-8~, so the claimed root is inconsistent with the coefficient 10."]);
ask("Use the real factor","The cubic ~z^3-4z^2+6z-4=0~ has root ~1+\\mathrm i~. Find the real root.",
  cubic,start(5,0,0),2,"Use the conjugate pair to form a quadratic.",
  "The pair gives ~(z-1)^2+1=z^2-2z+2~.",
  "Dividing gives ~z-2~ because ~(z^2-2z+2)(z-2)=z^3-4z^2+6z-4~. The real root is 2.");
ask("A negative remaining root","A root of ~z^3+4z^2+6z+4=0~ is ~-1+\\mathrm i~. Find the real root after accounting for the conjugate pair.",
  cubic,start(1,1,0),-2,"Compare the constant terms after building the quadratic factor.",
  "The pair gives ~(z+1)^2+1=z^2+2z+2~.",
  "The quotient is ~z+2~. Multiplication gives the stated cubic, hence the remaining root is −2.");
ask("A root at the origin","A real monic cubic has roots 0 and ~1+2\\mathrm i~. Find the coefficient of z.",
  cubic,start(3,0,1),5,"Include the conjugate before multiplying by z.",
  "The non-real roots give ~(z-1)^2+4=z^2-2z+5~.",
  "Multiplying by z gives ~z^3-2z^2+5z~. The coefficient of z is 5.");
ask("A quartic with two real roots","Given the root ~2\\mathrm i~ of ~z^4-z^3-2z^2-4z-24=0~, find both real roots.",
  cubic,start(6,0,1),[-2,3],"The conjugate of twice the imaginary unit supplies the second non-real root.",
  "The pair gives ~(z-2\\mathrm i)(z+2\\mathrm i)=z^2+4~. Dividing the quartic gives ~z^2-z-6~.",
  "The remaining factor is ~(z-3)(z+2)~. Thus the real roots are 3 and −2.");
ask("Two conjugate pairs","A monic quartic with real coefficients has roots ~1+\\mathrm i~ and ~-2+\\mathrm i~. Find its constant term.",
  cubic,start(1,0,0),10,"There are four distinct roots once both reflections are included.",
  "Their real factors are ~(z-1)^2+1=z^2-2z+2~ and ~(z+2)^2+1=z^2+4z+5~.",
  "The constant term of the product is ~2(5)=10~.");

section("Find the square roots in Cartesian form",undefined,12,[16,17,19,20],
  "To solve ~w^2=A+B\\mathrm i~, put ~w=u+v\\mathrm i~ with u and v real. Expanding gives ~u^2-v^2=A~ and ~2uv=B~. Square both equations and add to obtain ~(u^2+v^2)^2=A^2+B^2~. Hence ~u^2+v^2=\\sqrt{A^2+B^2}~. Find both squares, then use the product to choose the signs. For a non-zero target the two roots are opposites.",
  ["A negative real component","Solve ~w^2=-3+4\\mathrm i~. Expanding gives ~u^2-v^2=-3~ and ~2uv=4~. Also ~u^2+v^2=\\sqrt{9+16}=5~. Adding and subtracting gives ~u^2=1~, ~v^2=4~. Since ~uv=2~, the signs agree. Both roots are ~1+2\\mathrm i~ and ~-1-2\\mathrm i~."]);
ask("Square two opposite points","Find the real and imaginary parts of the common square of ~2+\\mathrm i~ and ~-2-\\mathrm i~.",
  opposite,start(5,0,0),[3,4],"Squaring removes an overall minus sign.",
  "Expand ~(2+\\mathrm i)^2=4+4\\mathrm i+\\mathrm i^2=3+4\\mathrm i~.",
  "The other point is its negative before squaring. Thus both squares have components ~3,4~.","ordered");
ask("Find the sum of the squares","Let ~(u+v\\mathrm i)^2=8-6\\mathrm i~, with u and v real. Find ~u^2+v^2~.",
  opposite,start(6,0,1),10,"The sum of the squares is non-negative.",
  "Matching components gives ~u^2-v^2=8~ and ~2uv=-6~.",
  "Square and add to obtain ~(u^2+v^2)^2=64+36=100~. Thus ~u^2+v^2=10~.");
ask("Find both squared components","For ~(u+v\\mathrm i)^2=-7+24\\mathrm i~, give ~u^2,v^2~ in order for real u and v.",
  opposite,start(6,1,0),[9,16],"Combine the sum and the difference of the squares.",
  "We have ~u^2-v^2=-7~ and ~2uv=24~, so ~u^2+v^2=\\sqrt{49+576}=25~.",
  "Adding yields ~2u^2=18~ and subtracting yields ~2v^2=32~. Hence the squares are 9 and 16.","ordered");
ask("Give both roots","Find both roots of ~w^2=8-6\\mathrm i~. Give the two components of the root with positive real part, then the two components of the other root.",
  opposite,start(6,0,1),[3,-1,-3,1],"Match the signs to the negative imaginary part of the target.",
  "Writing ~w=u+v\\mathrm i~ gives ~u^2-v^2=8~, ~2uv=-6~ and ~u^2+v^2=\\sqrt{64+36}=10~.",
  "Thus ~u^2=9~, ~v^2=1~ and ~uv=-3~. The roots are ~3-\\mathrm i~ and ~-3+\\mathrm i~.","ordered");
ask("A purely imaginary target","Find both square roots of ~8\\mathrm i~. Give the components of the root above the real axis, followed by those of its opposite.",
  opposite,start(5,1,0),[2,2,-2,-2],"The difference of the two squares is zero.",
  "From ~u^2-v^2=0~ and ~2uv=8~ we obtain ~u^2+v^2=\\sqrt{0+64}=8~.",
  "Hence ~u^2=v^2=4~. Since ~uv=4~, the signs agree, giving ~2+2\\mathrm i~ and ~-2-2\\mathrm i~.","ordered");

section("Verify signs and exceptional cases",undefined,11,[21,22,24,27],
  "Use ~2uv=B~ to reject incompatible signs. For non-real targets the conjugate of a root generally squares to the conjugate target. The negative of the root always has the original square. Positive real targets have real roots, negative real targets have purely imaginary roots, and zero has just one distinct square root.",
  ["Test a tempting answer","If ~w=2-\\mathrm i~, then ~w^2=4-4\\mathrm i+\\mathrm i^2=3-4\\mathrm i~. Its conjugate has square ~3+4\\mathrm i~, while its opposite ~-2+\\mathrm i~ squares to ~3-4\\mathrm i~. The second root is the opposite."]);
ask("Choose the second root","One square root of ~3+4\\mathrm i~ is ~2+\\mathrm i~. Find the components of the other root.",
  signs,start(5,0,0),[-2,-1],"Negate both components and square the result.",
  "The opposite point is ~-2-\\mathrm i~.",
  "Its square is ~4+4\\mathrm i+\\mathrm i^2=3+4\\mathrm i~. Thus the components are ~-2,-1~.","ordered");
ask("Correct the sign","A student proposes ~2+\\mathrm i~ as a root of ~w^2=3-4\\mathrm i~. Keep the real part equal to 2. Find the required imaginary part.",
  signs,start(5,0,1),-1,"Use the imaginary equation first and confirm the real equation.",
  "Writing ~w=2+v\\mathrm i~ gives ~4-v^2+4v\\mathrm i~. Therefore ~4v=-4~ and ~v=-1~.",
  "The real part is then ~4-1=3~. Both components match.");
ask("A negative real target","Give both imaginary parts of the two square roots of −49.",
  solve,start(3,1,0),[-7,7],"Each root lies on the imaginary axis.",
  "Write ~w=v\\mathrm i~. Then ~w^2=-v^2=-49~.",
  "The real values of v are −7 and 7. The corresponding roots are opposites.");
ask("A square-root pair with surds","The square roots of ~4\\mathrm i~ are ~\\pm(\\sqrt a+\\mathrm i\\sqrt b)~ for positive a and b. Find ~a,b~.",
  signs,start(4,0,0),[2,2],"The real part of the square must be zero.",
  "Expand to ~a-b+2\\mathrm i\\sqrt{ab}~. Thus ~a=b~ and ~\\sqrt{ab}=2~.",
  "Since both are positive, ~a=b=2~. The roots are ~\\pm\\sqrt2(1+\\mathrm i)~.","ordered");
ask("A zero target","How many distinct complex numbers have square zero?",
  opposite,start(3,0,0),1,"Use the sum of the two component squares.",
  "If ~w=u+v\\mathrm i~ and ~w^2=0~, then ~u^2+v^2=0~.",
  "Both real components must be zero. The only distinct root is 0.");
ask("Translate the roots","Solve ~(z-1)^2=3+4\\mathrm i~. Give the components of the root with larger real part, then the components of the other root.",
  signs,start(5,0,0),[3,1,-1,-1],"Solve for the shifted number, then add one to each real part.",
  "Set ~w=z-1=u+v\\mathrm i~. Then ~u^2-v^2=3~, ~2uv=4~ and ~u^2+v^2=5~, giving ~u^2=4~, ~v^2=1~.",
  "The roots of the square equation are ~\\pm(2+\\mathrm i)~ because the signs agree. Hence ~z=3+\\mathrm i~ or ~z=-1-\\mathrm i~.","ordered");
ask("Recognise why a pair is different","Why can the two roots of ~z^2-(3+4\\mathrm i)=0~ fail to be conjugates?",
  signs,start(1,1,0),"The constant coefficient is non-real","Check the hypothesis of the conjugate-root result.",
  "The polynomial has constant coefficient ~-3-4\\mathrm i~, which is non-real.",
  "Its two roots are ~2+\\mathrm i~ and ~-2-\\mathrm i~. Their common square is ~4+4\\mathrm i-1=3+4\\mathrm i~.",["The degree is even","The leading coefficient is one","The constant coefficient is non-real"]);

section("Exit check",undefined,7,[28,29,30],
  "Decide whether you are using conjugation for a real polynomial or finding the two opposite square roots of one number. For a polynomial, count the degree of the factors. For a square root, check both components of the square.",
  ["A final count","For ~(z^2+9)(z-2)^2=0~, the roots are ~3\\mathrm i~, ~-3\\mathrm i~ and 2 twice. The degree is four and there are three distinct roots."]);
ask("Exit · real quadratic factor","A real polynomial has root ~3-2\\mathrm i~. Find the coefficients B and C of the monic quadratic ~z^2+Bz+C~ formed from this root and its conjugate.",
  pair,start(6,1,0),[-6,13],"Multiply the two monic linear factors.",
  "The product is ~(z-3+2\\mathrm i)(z-3-2\\mathrm i)=(z-3)^2+4~.",
  "Expanding gives ~z^2-6z+13~, so ~B=-6~ and ~C=13~.","ordered");
ask("Exit · a cubic","One root of ~z^3-5z^2+11z-15=0~ is ~1+2\\mathrm i~. Find the real root.",
  cubic,start(6,0,1),3,"Use the conjugate pair before performing the division.",
  "The factor is ~(z-1)^2+4=z^2-2z+5~.",
  "The cubic equals ~(z^2-2z+5)(z-3)~. Thus the real root is 3.");
ask("Exit · two exact roots","Find both square roots of ~-5-12\\mathrm i~. Give the components of the root with positive real part, then the components of the other root.",
  opposite,start(5,1,1),[2,-3,-2,3],"The product of the real and imaginary parts must be negative.",
  "For a root ~u+v\\mathrm i~, ~u^2-v^2=-5~ and ~2uv=-12~. Therefore ~u^2+v^2=\\sqrt{25+144}=13~.",
  "Hence ~u^2=4~, ~v^2=9~ and ~uv=-6~. The two roots are ~2-3\\mathrm i~ and ~-2+3\\mathrm i~.","ordered");

export const p3ComplexRootsDeck=assemble(advancedLessons.find(l=>l.id==="p3ComplexRoots")!,groups,cards,{model:signs,seed:start(5,0,1)},{
  hook:"Someone finds one square root and reflects it in the real axis to get the other. Which target does that reflection actually square to?",
  objective:"Use conjugate pairs to solve real polynomial equations and find both square roots of a complex number in exact Cartesian form.",
  success:"I can distinguish opposite points from conjugate points, count roots with multiplicity and justify the signs in a square root.",
  codes:"9709 P3 · 3.9 Complex numbers · Real polynomials and square roots",
  homework:"Find the monic real quadratic with root ~-4+\\mathrm i~. Find all roots of ~z^3-4z^2+9z-10=0~ given the root ~1+2\\mathrm i~. Show full Cartesian working for the two square roots of ~7-24\\mathrm i~.",
  examples,notes:[
    ["Quadratic","Complete the square and include both signs."],
    ["Conjugates","Check that the polynomial has real coefficients."],
    ["Degree","Include root multiplicities when checking completeness."],
    ["Square roots","Find the sum and difference of the component squares."],
    ["Signs","Use twice the product and verify both opposite roots."]
  ]
});
