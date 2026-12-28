import {advancedLessons} from "./public-advanced-lessons";
import type {P1PowerIntegralsModel} from "./public-p1-power-integrals-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1PowerIntegralsModel>();
const family="p1SlopeFamily",power="p1RaisePower",inner="p1InnerMultiplier",bounds="p1DirectedIntegral",limit="p1LimitWindow";
const start=(...v:number[])=>[...v,0];


section("Recover a family of curves",undefined,9,[1,2,4],
  "An antiderivative F has ~F'(x)=f(x)~. The indefinite integral ~\\int f(x)\\,dx=F(x)+C~ describes a family on an interval. All the curves have the same gradient at a given x. Check a proposed answer by differentiating every term.",
  ["Recover a missing graph","The gradient function is ~6x-4~. Try ~3x^2-4x~ and differentiate to recover ~6x-4~. Any vertical shift has the same derivative. The complete family is ~3x^2-4x+C~. For example, the shifts 5 and 8 give heights differing by 3 at every input."]);
ask("A family with a fixed slope rule","Which expression gives every antiderivative of ~3x^2-3~ on the real line?",
  family,start(2,2,1),"~x^3-3x+C~","Differentiate each option, then check for a free constant.",
  "The derivative of ~x^3-3x~ is ~3x^2-3~. A constant has derivative zero.",
  "Any two antiderivatives on this interval differ by a constant. The complete family is ~x^3-3x+C~.",
  ["~x^3-3x~","~x^3-3x+C~","~x^3-3+C~","~6x+C~"]);
ask("Shift without tilting","The curve ~F(x)=x^2+C~ passes through ~(2,7)~. Give the constant and the slope at that point, in that order.",
  family,start(4,1,0),[3,4],"Use the point in F and the input in its derivative.",
  "The height condition is ~4+C=7~, so ~C=3~.",
  "The gradient function is ~F'(x)=2x~ for every C. At ~x=2~ it gives 4.","ordered");
ask("Two coefficients","Suppose ~\\int(12x^2-7)\\,dx=ax^3+bx+C~. Find a and b, in that order.",
  family,start(-2,4,2),[4,-7],"Differentiate the candidate and match the powers.",
  "Differentiation gives ~3ax^2+b=12x^2-7~ for every x.",
  "Match coefficients to get ~3a=12~ and ~b=-7~, so ~a=4~ and ~b=-7~.","ordered");
ask("Identify the checks that pass","Select every antiderivative of ~2-2x~.",
  family,start(2,3,0),"~2x-x^2~|~5-(x-1)^2~|~2x-x^2-9~","Expand the squared bracket or differentiate it directly.",
  "The derivative of ~2x-x^2~ is ~2-2x~. Adding or subtracting a constant keeps this derivative.",
  "Expanding ~5-(x-1)^2~ gives ~2x-x^2+4~. The expression ~x^2-2x~ instead differentiates to ~2x-2~.",
  ["~2x-x^2~","~5-(x-1)^2~","~x^2-2x~","~2x-x^2-9~"]);
ask("Recover a height difference","A function F satisfies ~F'(x)=4-x^2~. Find ~F(3)-F(0)~ without choosing a value of the constant.",
  family,start(6,5,-2),3,"Write a general antiderivative and subtract the two heights.",
  "Integration gives ~F(x)=4x-x^3/3+C~.",
  "The difference is ~(12-9+C)-C=3~. The constant cancels.");

section("Raise the power before dividing",undefined,10,[6,7,9],
  "For ~n\\ne-1~, integrate ~kx^n~ to get ~kx^{n+1}/(n+1)+C~. Write roots and reciprocals as powers first. Work on an interval where the expressions are defined. For ~n=-1~ the proposed new exponent is zero, so this power rule cannot be used.",
  ["A quotient becomes two powers","On ~x>0~, divide each term to write ~(6x^2+4)/\\sqrt{x}=6x^{3/2}+4x^{-1/2}~. Raising each index gives the integral ~\\frac{12}{5}x^{5/2}+8x^{1/2}+C~. Differentiating restores both terms."]);
ask("Integrate a square root","On ~x>0~, write ~\\int 9\\sqrt{x}\\,dx=ax^b+C~. Give a and then b.",
  power,start(9,3,0),[6,"3/2"],"Use the exponent one half.",
  "The new exponent is ~1/2+1=3/2~.",
  "Divide 9 by ~3/2~ to get 6. Thus ~a=6~ and ~b=3/2~.","ordered");
ask("A negative raised index","On ~x>0~, find a and then b in ~\\int 8x^{-3}\\,dx=ax^b+C~.",
  power,start(8,6,0),[-4,-2],"Keep the sign of the raised exponent when you divide.",
  "The raised exponent is ~-3+1=-2~.",
  "The coefficient is ~8/(-2)=-4~. A check gives ~(-4)(-2)x^{-3}=8x^{-3}~.","ordered");
ask("A reciprocal square root","For ~x>0~, find k if ~\\int 5/\\sqrt{x}\\,dx=k\\sqrt{x}+C~.",
  power,start(5,4,1),10,"Use the raised exponent, which is positive in this case.",
  "The integrand is ~5x^{-1/2}~. Adding one gives ~1/2~.",
  "The coefficient becomes ~5/(1/2)=10~, so ~k=10~.");
ask("Divide before integrating","For ~x>0~, an antiderivative of ~(10x^3-6)/x^2~ is ~ax^2+b/x~. Find a and then b.",
  power,start(6,5,0),[5,6],"Apply the denominator to both terms.",
  "The integrand becomes ~10x-6x^{-2}~. The first term integrates to ~5x^2~.",
  "The second gives ~(-6)/(-1)\\,x^{-1}=6/x~. Hence ~a=5~ and ~b=6~.","ordered");
ask("Spot the exceptional power","A learner tries to integrate ~7/x~ by the power rule. Which step fails?",
  power,start(7,7,0),"The raised exponent is zero, so the division is impossible.","Work out the index of the integrand.",
  "Writing ~7/x=7x^{-1}~ gives raised index ~-1+1=0~.",
  "The proposed coefficient would be ~7/0~. Also, a constant times ~x^0~ differentiates to zero on ~x>0~.",
  ["Negative exponents are always forbidden.","The raised exponent is zero, so the division is impossible.","The coefficient must be one.","The integrand has no values for positive x."]);

section("Reverse the chain rule",undefined,11,[11,12,14,15],
  "For ~a\\ne0~ and ~n\\ne-1~, an antiderivative of ~k(ax+b)^n~ is ~\\frac{k}{a(n+1)}(ax+b)^{n+1}~. The denominator contains the slope of the inner expression. Differentiate to check that both factors cancel correctly.",
  ["Check a decreasing inner expression","For ~x<4~, integrate ~6(4-x)^{1/2}~. Raise the index to ~3/2~ and divide 6 by ~(-1)(3/2)~. This gives ~-4(4-x)^{3/2}+C~. Its derivative is ~(-4)(3/2)(-1)\\sqrt{4-x}=6\\sqrt{4-x}~."]);
ask("Two factors in the denominator","Find A in ~\\int 12(2x+1)^2\\,dx=A(2x+1)^3+C~.",
  inner,start(12,1,1),2,"The new power and the inside slope both multiply A on differentiation.",
  "The raised power is 3 and the inner slope is 2.",
  "Solving ~3\\times2\\times A=12~ gives ~A=2~.");
ask("A fractional exponent inside brackets","For ~x>2/3~, write ~\\int9\\sqrt{3x-2}\\,dx=A(3x-2)^B+C~. Give A and B, in that order.",
  inner,start(9,2,3),[2,"3/2"],"The slope of the linear expression is 3.",
  "Raise the index from ~1/2~ to ~3/2~.",
  "Divide 9 by ~3(3/2)=9/2~. Thus ~A=2~ and ~B=3/2~.","ordered");
ask("Two negatives cancel","For ~x<5/2~, find A if ~\\int 8(5-2x)^{-3}\\,dx=A(5-2x)^{-2}+C~.",
  inner,start(8,3,6),2,"Both the new power and the inside slope are negative.",
  "The denominator for the coefficient is ~(-2)(-2)=4~.",
  "The coefficient is ~8/4=2~. Differentiating gives ~2(-2)(-2)(5-2x)^{-3}~.");
ask("Audit an attempted integral","A student gives ~3(4x+3)^3+C~ for ~\\int9(4x+3)^2\\,dx~. Find the multiplier by which the proposed derivative is too large, then the correct coefficient of the cube.",
  inner,start(9,4,1),[4,"3/4"],"Differentiate the proposal and compare coefficients with 9.",
  "The proposed derivative is ~3(3)(4)(4x+3)^2=36(4x+3)^2~, four times the required integrand.",
  "Divide the proposed coefficient by 4. The corrected coefficient is ~3/4~.","ordered");
ask("Check a negative linear slope","For ~x<6~, which expression is the general integral of ~5/\\sqrt{6-x}~?",
  inner,start(5,5,4),"~-10\\sqrt{6-x}+C~","Use the derivative of the expression under the root.",
  "The raised exponent is ~1/2~. The inside slope is ~-1~.",
  "The coefficient is ~5/[(-1)(1/2)]=-10~, so the integral is ~-10\\sqrt{6-x}+C~.",
  ["~10\\sqrt{6-x}+C~","~-10\\sqrt{6-x}+C~","~-5\\sqrt{6-x}+C~","~5(6-x)^{-3/2}+C~"]);

section("Evaluate a directed integral",undefined,11,[16,17,19,20],
  "If f is continuous on the interval and ~F'=f~, then ~\\int_a^b f(x)\\,dx=F(b)-F(a)~. Subtract the whole lower value. The constant cancels. Swapping the bounds changes the sign. With increasing bounds, portions below the axis contribute negatively.",
  ["Subtract the entire lower value","For ~\\int_1^3(4x-5)\\,dx~, use ~F(x)=2x^2-5x~. The upper value is 3 and the lower value is ~-3~. The answer is ~3-(-3)=6~. Reversing the limits gives ~-6~."]);
ask("An endpoint below zero","Evaluate ~\\int_{-1}^2(2-2x)\\,dx~.",
  bounds,start(4,3,-2),3,"Use brackets around the whole value at the negative input.",
  "Take ~F(x)=2x-x^2~. Then ~F(2)=0~ and ~F(-1)=-2-1=-3~.",
  "The definite integral is ~0-(-3)=3~.");
ask("Reversed bounds","Find ~\\int_3^1 2x\\,dx~.",
  bounds,start(2,1,6),-8,"Use the number at the top of the integral sign first.",
  "The antiderivative ~x^2~ gives ~[x^2]_3^1~.",
  "Thus the answer is ~1^2-3^2=-8~. Reversal changes the sign.");
ask("Opposite contributions","For ~\\int_{-2}^2 2x\\,dx~, select every true statement.",
  bounds,start(4,1,-4),"The integral is zero.|The integral from −2 to 0 is −4.|The total geometric area is 8.",
  "Separate the two sides of the vertical axis.",
  "Using ~F(x)=x^2~, the first integral is ~0-4=-4~ and the second is ~4-0=4~.",
  "They sum to zero. The geometric area is the sum of the magnitudes, ~4+4=8~.",
  ["The integral is zero.","The integral from −2 to 0 is −4.","The total geometric area is 8.","The function is zero everywhere in the interval."]);
ask("Split at a convenient input","For ~f(x)=3x^2-3~, give ~\\int_{-2}^0 f(x)\\,dx~ and then ~\\int_{-2}^1 f(x)\\,dx~.",
  bounds,start(2,2,-4),[2,0],"Use the same antiderivative at three inputs.",
  "For ~F=x^3-3x~, the values at ~-2,0,1~ are ~-2,0,-2~.",
  "The first integral is ~0-(-2)=2~. The second is ~-2-(-2)=0~.","ordered");
ask("A rational result","Evaluate ~\\int_1^2(4-x^2)\\,dx~ exactly.",
  bounds,start(4,5,2),"5/3","Keep thirds until the last subtraction.",
  "An antiderivative is ~4x-x^3/3~. At 2 it gives ~16/3~ and at 1 it gives ~11/3~.",
  "The integral is ~16/3-11/3=5/3~.");

section("Replace an improper endpoint by a limit",undefined,13,[21,22,24,27],
  "When an integrand is unbounded at an endpoint, replace that endpoint by a nearby allowed number. For an infinite interval, use a finite bound first. Integrate, evaluate and then take the relevant limit. A finite limit gives convergence. The graph or a few numerical values alone cannot establish it.",
  ["An unbounded height but finite integral","To integrate ~3/\\sqrt x~ from 0 to 4, start at ~s>0~. The result is ~[6\\sqrt{x}]_s^4=12-6\\sqrt{s}~. As ~s\\to0^+~, the subtracted term tends to zero. The improper integral is 12."]);
ask("Lower the cutoff","For ~I(s)=\\int_s^1 x^{-1/2}\\,dx~, give ~I(1/16)~ followed by its limit as s tends to zero from above.",
  limit,start(2,1,1),["3/2",2],"Evaluate at a positive cutoff first.",
  "The integral equals ~2-2\\sqrt{s}~. At ~s=1/16~ it is ~2-1/2=3/2~.",
  "As ~s\\to0^+~, the square root tends to zero. The limit is 2.","ordered");
ask("A divergent endpoint","What happens to ~\\int_s^1 x^{-2}\\,dx~ as ~s\\to0^+~?",
  limit,start(3,2,1),"It grows without bound.","Evaluate the negative power before taking a limit.",
  "An antiderivative is ~-1/x~. The integral is ~-1+1/s~.",
  "As the positive cutoff approaches zero, ~1/s~ increases without bound. There is no finite integral.",
  ["It tends to 1.","It tends to −1.","It grows without bound.","It tends to zero."]);
ask("A cube root in the integral","Evaluate the improper integral of ~2x^{-2/3}~ from 0 to 1.",
  limit,start(4,3,2),6,"Check the sign of the raised power.",
  "For ~s>0~, the integral from s to 1 is ~[6x^{1/3}]_s^1=6-6s^{1/3}~.",
  "The positive cube root tends to zero with s, so the integral converges to 6.");
ask("An infinite interval","For ~J(R)=\\int_1^R 4x^{-2}\\,dx~, give ~J(16)~ followed by its limit as ~R\\to\\infty~.",
  limit,start(2,4,4),["15/4",4],"Keep the term in R until after evaluating both endpoints.",
  "Using ~-4/x~, obtain ~J(R)=4-4/R~. Thus ~J(16)=4-1/4=15/4~.",
  "Since ~4/R\\to0~, the limit is 4.","ordered");
ask("Falling towards zero","A positive curve ~y=1/\\sqrt{x}~ gets closer to the axis as x grows. Does the area from 1 to infinity converge?",
  limit,start(5,5,1),"No, because the partial area grows without bound.","Find a formula for the area up to R.",
  "For ~R>1~, the partial area is ~2\\sqrt R-2~.",
  "The square root increases without bound. Approaching the axis does not by itself guarantee a finite area.",
  ["Yes, because the curve tends to zero.","Yes, the area is 2.","No, because the partial area grows without bound.","No, because the curve increases."]);
ask("A shrinking tail","Evaluate ~\\int_4^\\infty 3x^{-3/2}\\,dx~.",
  limit,start(3,6,3),3,"Use the experiment to examine the upper tail. Here the lower limit is 4.",
  "The integral up to ~R>4~ is ~[-6/\\sqrt x]_4^R=3-6/\\sqrt R~.",
  "The last term tends to zero as R grows, leaving 3.");
ask("Which endpoints are safe?","Select all integrals that converge to finite values.",
  limit,start(4,4,1),"~\\int_0^1 x^{-1/2}\\,dx~|~\\int_1^\\infty x^{-2}\\,dx~","The same exponent may behave differently near zero and near infinity.",
  "An antiderivative of ~x^{-1/2}~ is ~2\\sqrt{x}~. It has a finite limit at zero and grows without bound at infinity.",
  "An antiderivative of ~x^{-2}~ is ~-1/x~. It is unbounded near zero but tends to zero at infinity. Thus the first and fourth integrals converge.",
  ["~\\int_0^1 x^{-1/2}\\,dx~","~\\int_1^\\infty x^{-1/2}\\,dx~","~\\int_0^1 x^{-2}\\,dx~","~\\int_1^\\infty x^{-2}\\,dx~"]);

section("Exit check",undefined,6,[28,29,30],
  "Decide whether a constant or bounds are required. Check the raised power and the inner slope. If a bound is improper, explain what happens to the cutoff term.",
  ["A definite chain-rule check","Evaluate ~\\int_0^1 6(2x+1)^2\\,dx~. The derivative of ~(2x+1)^3~ is the integrand. At 1 the cube is 27 and at 0 it is 1. The integral is 26."]);
ask("Recover a bracket power","On ~x>2/3~, give A and then B if ~\\int 6(3x-2)^{-3}\\,dx=A(3x-2)^B+C~.",
  inner,start(6,2,6),[-1,-2],"Raise the exponent and divide by both factors.",
  "The new exponent is ~B=-3+1=-2~.",
  "Divide by ~3(-2)~ to get ~A=-1~. Differentiation recovers the multiplier 6.","ordered");
ask("Carry the direction through","Evaluate ~\\int_2^{-1}3x^2\\,dx~.",
  bounds,start(-2,4,4),-9,"Write the antiderivative at the upper limit first.",
  "The antiderivative is ~x^3~. The endpoint values are ~(-1)^3=-1~ and ~2^3=8~.",
  "Their directed difference is ~-1-8=-9~.");
ask("Choose a distant cutoff","For ~R>1~, find R such that ~\\int_1^R 2x^{-2}\\,dx~ is exactly 0.02 less than its limiting value at infinity.",
  limit,start(4,4,2),100,"Compare the finite expression with its limit.",
  "The partial integral is ~2-2/R~ and its limiting value is 2.",
  "The shortfall is ~2/R=0.02~, giving ~R=100~.");

export const p1PowerIntegralsDeck=assemble(advancedLessons.find(l=>l.id==="p1PowerIntegrals")!,groups,cards,{model:family,seed:start(2,1,2)},{
  hook:"Two curves have exactly the same slope at every input. What can move and what must stay fixed?",
  objective:"Integrate rational powers and linear expressions, evaluate directed integrals and justify convergence at simple improper endpoints.",
  success:"I can check an antiderivative by differentiation and use a finite cutoff before taking a limit.",
  codes:"9709 P1 · 1.8 Integration · Powers and bounds",
  homework:"For positive x, integrate ~6x^{1/2}-8x^{-3}~ and check by differentiation. Evaluate ~\\int_1^2 9(3x-2)^2\\,dx~. Compare the integrals of ~2x^{-3/2}~ from 1 to infinity and from 0 to 1 using cutoffs.",
  examples,notes:[
    ["Family","An arbitrary constant gives all antiderivatives on an interval."],
    ["Powers","Raise n by 1 and divide by the new exponent. The power rule excludes ~n=-1~."],
    ["Linear input","For ~(ax+b)^n~, divide by the inner slope a as well, provided it is nonzero."],
    ["Direction","Evaluate ~F(b)-F(a)~ in the stated order."],
    ["Limits","Use a finite cutoff and test whether the evaluated expression approaches a finite number."]
  ]
});
