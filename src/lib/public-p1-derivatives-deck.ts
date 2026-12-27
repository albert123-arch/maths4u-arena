import {advancedLessons} from "./public-advanced-lessons";
import type {P1DerivativesModel} from "./public-p1-derivatives-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1DerivativesModel>();
const chord="p1ChordLimit",trace="p1DerivativeTrace",rational="p1RationalSlope",chain="p1ChainFactors",domain="p1FiniteSlope";
const start=(...v:number[])=>[...v,0];


section("Move a chord towards a tangent",undefined,10,[1,2,4],
  "Fix ~P=(a,f(a))~ and put ~Q=(a+h,f(a+h))~ with ~h\\ne0~. Their chord has gradient ~\\dfrac{f(a+h)-f(a)}{h}~. Slide Q towards P. When the gradients approach the same finite number from both sides, that number is the derivative ~f'(a)~, the gradient of the tangent at P.",
  ["Approach from either side","For ~f(x)=x^2-2x~ at ~a=3~, the fixed point is ~(3,3)~. At 3.1 the height is 3.41, so the chord gradient is ~0.41/0.1=4.1~. At 2.9 it is ~(-0.39)/(-0.1)=3.9~. Steps of ~\\pm0.01~ give 4.01 and 3.99, suggesting a limiting gradient of 4."]);
ask("Read a chord from two points","On ~y=x^2+x~, find the gradient of the chord from ~x=2~ to ~x=3~.",
  chord,start(1,1,0),6,"Use both heights and divide their difference by the horizontal change.",
  "The two points are ~(2,6)~ and ~(3,12)~.",
  "The gradient is ~(12-6)/(3-2)=6~. This is an average over the interval.");
ask("Move in from the left","For ~f(x)=x^2+x~, a chord joins the points with inputs 2 and 1.9. Give the signed step h and the chord gradient, in that order.",
  chord,start(4,1,1),[-0.1,4.9],"Measure both changes from the point at 2.",
  "The step is ~1.9-2=-0.1~. The heights are 6 and ~1.9^2+1.9=5.51~.",
  "The gradient is ~(-0.49)/(-0.1)=4.9~. The two negative changes give a positive quotient.","ordered");
ask("Two gradients close to a cubic","For ~f(x)=x^3-2x+1~, use ~a=1~. Give the chord gradients for ~h=-0.1~ and then ~h=0.1~.",
  chord,start(4,2,0),[0.71,1.31],"The fixed point has height zero. Use the sign of each step.",
  "At 0.9 the height is ~0.729-1.8+1=-0.071~. At 1.1 it is ~1.331-2.2+1=0.131~.",
  "Divide by the respective steps to obtain ~(-0.071)/(-0.1)=0.71~ and ~0.131/0.1=1.31~.","ordered");
ask("Interpret the shrinking step","At ~x=-1~ on ~y=1+4x-x^2~, the chord gradient with step h is ~6-h~. What is the tangent gradient?",
  chord,start(5,3,0),6,"Consider non-zero values of h approaching zero from either side.",
  "For ~h=0.05~ and ~h=-0.05~, the gradients are 5.95 and 6.05.",
  "As h approaches zero, ~6-h~ approaches 6. The limiting gradient is 6 even though the original difference quotient cannot use ~h=0~.");
ask("A chord on a straight graph","Select all true statements about chords of ~f(x)=5-3x~ with one endpoint at ~x=2~.",
  chord,start(3,5,0),"Every non-zero step gives gradient ~-3~.|The derivative at 2 is ~-3~.","Compare the signed rise with the step. Check whether zero is a valid divisor.",
  "The change is ~5-3(2+h)-(5-6)=-3h~. For every ~h\\ne0~ the quotient is ~-3~.",
  "The limiting gradient is also ~-3~. A zero step would produce ~0/0~, which has no value.",
  ["Every non-zero step gives gradient ~-3~.","Left steps give gradient 3.","The derivative at 2 is ~-3~.","Setting h to zero gives a chord."]);

section("Distinguish height, gradient and change of gradient",undefined,10,[6,7,9],
  "If ~y=f(x)~, write ~f'(x)=\\dfrac{dy}{dx}~ for the gradient function. Differentiate it again to get ~f''(x)=\\dfrac{d^2y}{dx^2}~. For a power term ~ax^n~ the derivative is ~anx^{n-1}~ where the rule applies. Differentiate sums and differences term by term. A constant contributes zero.",
  ["Three readings at one input","For ~f(x)=x^3+2x^2-5~, get ~f'(x)=3x^2+4x~ and ~f''(x)=6x+4~. At ~x=1~ the readings are ~-2,7,10~ respectively. On the graph of ~f'~, the height is 7 and the tangent gradient is 10."]);
ask("Differentiate all four terms","For ~f(x)=2x^3-3x^2+4x+7~, choose the expression for ~f'(x)~.",
  trace,start(1,1,0),"~6x^2-6x+4~","Use the original exponent as a multiplier, then reduce it by one.",
  "The derivatives of the first two terms are ~6x^2~ and ~-6x~. The linear term contributes 4.",
  "The constant 7 disappears. Adding the contributions gives ~6x^2-6x+4~.",
  ["~6x^2-3x+4~","~6x^2-6x+4~","~6x^2-6x+11~","~12x-6~"]);
ask("Three numbers at one point","For ~f(x)=2x^3-3x^2+4x+7~, give ~f(2),f'(2),f''(2)~ in that order.",
  trace,start(2,1,1),[19,16,18],"Differentiate before substituting. The second derivative measures how the slope changes.",
  "The rules are ~f'(x)=6x^2-6x+4~ and ~f''(x)=12x-6~.",
  "At 2, the height is ~16-12+8+7=19~, the slope is ~24-12+4=16~ and the second derivative is ~24-6=18~.","ordered");
ask("A derivative graph","For ~y=x^3-2x^2-5x+4~, find the gradient of the graph of ~dy/dx~ at ~x=-1~.",
  trace,start(-1,2,1),-10,"The slope of the derivative graph is the second derivative.",
  "The first derivative is ~3x^2-4x-5~. Its derivative is ~6x-4~.",
  "At ~x=-1~ the required slope is ~6(-1)-4=-10~. The height on the derivative graph would be 2.");
ask("Read a quadratic derivative","For ~y=4x^2-3x+6~, find the input at which ~dy/dx=13~ and give ~d^2y/dx^2~ there. Enter the input first.",
  trace,start(2,3,0),[2,8],"The first derivative is linear, so its gradient is constant.",
  "Solve ~8x-3=13~ to get ~8x=16~ and ~x=2~.",
  "Differentiate ~8x-3~ to get 8 for every input. The required pair is ~2,8~.","ordered");
ask("Test a mistaken square","For ~f(x)=-x^3+6x-2~, give ~f''(1)~ and then ~[f'(1)]^2~.",
  trace,start(1,4,1),[-6,9],"The double prime asks for two differentiations. The square asks for multiplication.",
  "The derivatives are ~f'(x)=-3x^2+6~ and ~f''(x)=-6x~, so ~f''(1)=-6~.",
  "The first derivative at 1 is 3. Squaring gives 9. The two operations have different results.","ordered");

section("Rewrite roots and reciprocals as powers",undefined,11,[11,13,14,15],
  "Use ~\\dfrac{d}{dx}(ax^r)=arx^{r-1}~ for rational r at inputs where this derivative exists. Rewrite ~\\sqrt{x}=x^{1/2}~ and ~1/x^m=x^{-m}~ first. For a negative base and a reduced fraction with odd denominator, take the real odd root. Check zero separately. Preserve all restrictions from the original expression.",
  ["Two different exponent changes","For ~y=8\\sqrt{x}-6/x^2~ with ~x>0~, write ~8x^{1/2}-6x^{-2}~. Then ~y'=4x^{-1/2}+12x^{-3}~. At 4 this gives ~4/2+12/64=35/16~. The sign of the reciprocal term changes because the old exponent is negative."]);
ask("A square root at a positive input","Find ~dy/dx~ at ~x=4~ for ~y=6\\sqrt{x}~.",
  rational,start(4,1,0),"3/2","Write the root as a half power. Subtracting one makes the new power negative.",
  "The derivative is ~6(1/2)x^{-1/2}=3/\\sqrt{x}~ for ~x>0~.",
  "Substitute 4 to obtain ~3/2~. The function height there is 12.");
ask("Two derivatives of a three-halves power","For ~y=4x^{3/2}~ with ~x>0~, find ~y'(4)~ and ~y''(4)~ in that order.",
  rational,start(4,2,0),[12,"3/2"],"Lower the exponent by one on each differentiation.",
  "First ~y'=6x^{1/2}~. Then ~y''=3x^{-1/2}~.",
  "Using ~\\sqrt4=2~ gives ~6(2)=12~ and ~3/2~ respectively.","ordered");
ask("A reciprocal square","Find the gradient of ~y=3/x^2~ at ~x=-2~.",
  rational,start(-2,3,0),"3/4","The old exponent is negative. The new exponent is one less.",
  "Write ~y=3x^{-2}~ for ~x\\ne0~. Then ~y'=-6x^{-3}~.",
  "At ~-2~, the cube is ~-8~, so the gradient is ~-6/(-8)=3/4~.");
ask("Use the real cube root","Let ~f(x)=3x^{2/3}~. Give ~f(-8)~ followed by ~f'(-8)~.",
  rational,start(-8,5,0),[12,-1],"Take the real cube root before squaring or taking its reciprocal.",
  "The cube root of ~-8~ is ~-2~. Hence the height is ~3(-2)^2=12~.",
  "The derivative at a non-zero input is ~2x^{-1/3}~. This gives ~2/(-2)=-1~.","ordered");
ask("Combine two rational powers","For ~y=2x^{5/2}+6/\\sqrt{x}~, find ~dy/dx~ at ~x=4~.",
  rational,start(4,7,0),"317/8","Use the lab for each term separately. The reciprocal root has exponent minus one half.",
  "For ~x>0~, ~y'=5x^{3/2}-3x^{-3/2}~.",
  "At 4, ~x^{3/2}=8~. The gradient is ~5(8)-3/8=(320-3)/8=317/8~.");

section("Multiply the two rates",undefined,12,[16,17,19,20],
  "For ~y=u^r~ with ~u=g(x)~, the chain rule gives ~\\dfrac{dy}{dx}=r u^{r-1}\\dfrac{du}{dx}~ where the derivatives exist. The outer rate is measured per unit of u. Multiplying by the inner rate converts it to a rate per unit of x. Differentiate the whole inner expression.",
  ["A changing inner rate","For ~y=(x^2-3x+7)^2~, set ~u=x^2-3x+7~. Then ~du/dx=2x-3~ and ~dy/du=2u~. At 1 the two rates are ~-1~ and 10. The gradient is ~-10~, even though the outer rate is positive."]);
ask("Retain the inner constant","For ~y=(3x-1)^4~, find the gradient at ~x=1~.",
  chain,start(1,1,1),96,"One rate is 3. The other must be evaluated at the inner value 2.",
  "Let ~u=3x-1~. Then ~dy/dx=4u^3(3)=12(3x-1)^3~.",
  "At 1 this gives ~12(2^3)=96~. Omitting the inner factor would give 32.");
ask("Two inputs, opposite inner rates","For ~y=(x^2+2)^3~, find the gradients at ~x=-1~ and ~x=1~ in that order.",
  chain,start(-1,2,0),[-54,54],"The inside value is the same at both points. Its derivative changes sign.",
  "With ~u=x^2+2~, the gradient is ~3u^2(2x)=6x(x^2+2)^2~.",
  "At ~-1~ this is ~-6(9)=-54~. At 1 it is ~6(9)=54~.","ordered");
ask("A negative exponent and a negative inner rate","Determine ~dy/dx~ at ~x=1~ for ~y=1/(5-2x)^2~.",
  chain,start(1,3,0),"4/27","Write the expression as one power of a bracket. Preserve both minus signs.",
  "For ~x\\ne5/2~, ~y'=-2(5-2x)^{-3}(-2)=4(5-2x)^{-3}~.",
  "At ~x=1~ the base is 3, giving ~4/3^3=4/27~.");
ask("The gradient of a composite root","Find the gradients of ~y=\\sqrt{x^2+5}~ at ~x=0~ and then at ~x=2~.",
  chain,start(0,4,1),[0,"2/3"],"The square root is positive at every real input here. The inner derivative can still vanish.",
  "The chain rule gives ~y'=(1/2)(x^2+5)^{-1/2}(2x)=x/\\sqrt{x^2+5}~.",
  "At 0 the numerator vanishes, giving 0. At 2 the result is ~2/\\sqrt9=2/3~.","ordered");
ask("Differentiate the chain twice","For ~y=(2x+1)^{3/2}~ with ~x>-1/2~, give ~y'(4)~ and ~y''(4)~ in that order.",
  chain,start(4,5,0),[9,1],"Use the linear inner derivative on each differentiation. Evaluate at 4 after obtaining the rules.",
  "First ~y'=3(2x+1)^{1/2}~. Differentiating again gives ~y''=3(2x+1)^{-1/2}~.",
  "At 4 the base is 9, so ~y'=3(3)=9~ and ~y''=3/3=1~.","ordered");

section("Check the function before the slope",undefined,11,[21,23,24,27],
  "Start with the real domain. A denominator cannot be zero and a square root needs a non-negative input. For these questions a derivative means a finite two-sided gradient. A function can have a value at a point where that derivative fails. If a rule gives a zero denominator, inspect the original expression before deciding what happens.",
  ["An endpoint with a height","For ~f(x)=\\sqrt{5-x}~, the domain is ~x\\le5~. The height at 5 is zero. For ~x<5~ the derivative is ~-1/(2\\sqrt{5-x})~. There is no finite two-sided gradient at 5."]);
ask("Include the endpoint only where it belongs","For ~f(x)=\\sqrt{2x-2}~, select all true statements.",
  domain,start(1,1,0),"~f(1)=0~.|The derivative exists for ~x>1~.","Check the inequality for the root and then check the denominator of its derivative.",
  "The domain is ~2x-2\\ge0~, so ~x\\ge1~. The function takes value 0 at 1.",
  "For ~x>1~, ~f'(x)=1/\\sqrt{2x-2}~. At the endpoint there is no finite two-sided slope.",
  ["~f(1)=0~.","~f'(1)=0~.","The derivative exists for ~x>1~.","Every real input is allowed."]);
ask("Keep both holes","At which real inputs is ~y=1/(x^2-4)~ excluded from its domain? Give all such inputs.",
  domain,start(-2,2,0),[-2,2],"Factor the denominator before differentiating.",
  "The denominator is ~(x-2)(x+2)~, which vanishes at ~x=2~ or ~x=-2~.",
  "Both are excluded. The derivative ~-2x/(x^2-4)^2~ also requires these two exclusions.");
ask("An interval for the derivative","Which is the complete interval on which ~f(x)=\\sqrt{9-x^2}~ has a finite two-sided derivative?",
  domain,start(3,3,0),"~-3<x<3~","The root allows equality at the endpoints. The derivative has a root in its denominator.",
  "The original inequality ~9-x^2\\ge0~ gives ~-3\\le x\\le3~.",
  "Inside this interval ~f'(x)=-x/\\sqrt{9-x^2}~. At both ends the denominator vanishes and only one side of the graph is available. Thus ~-3<x<3~.",
  ["~-3\\le x\\le3~","~-3<x<3~","~x<-3~ or ~x>3~","~x\\ne0~"]);
ask("A corner hidden by a square","For ~y=\\sqrt{x^2}~, give the slope immediately to the left of zero and then the slope immediately to its right.",
  domain,start(0,4,0),[-1,1],"The square root is non-negative, including for negative x.",
  "The function equals ~|x|~. When ~x<0~ it is ~-x~, with gradient ~-1~.",
  "When ~x>0~ it is x, with gradient 1. These slopes differ, so the corner has no single derivative at zero.","ordered");
ask("A reciprocal root","Find the gradient of ~y=1/\\sqrt{x+1}~ at ~x=3~.",
  domain,start(3,5,0),"-1/16","The denominator requires ~x+1>0~. Use exponent minus one half.",
  "The derivative is ~-(1/2)(x+1)^{-3/2}~ for ~x>-1~.",
  "At 3 the input to the power is 4. Since ~4^{3/2}=8~, the gradient is ~-1/(2\\cdot8)=-1/16~.");
ask("A smooth join after cubing","For ~f(x)=(x^2)^{3/2}=|x|^3~, find the gradient at zero.",
  domain,start(0,6,0),0,"Use the expressions on either side. Compare their chord gradients from the origin.",
  "At positive h the gradient of the chord from zero is ~h^3/h=h^2~. At negative h it is ~-h^3/h=-h^2~.",
  "Both approach 0 as h approaches zero. The function has gradient 0 at the join.");
ask("Repair a corner by changing the inside","For ~y=\\sqrt{x^2+1}~, give the height and then the gradient at zero.",
  domain,start(0,4,1),[1,0],"Compare this inside value at zero with the one for the absolute value graph.",
  "At zero ~y=\\sqrt1=1~. The radicand is always positive, so ~y'=x/\\sqrt{x^2+1}~.",
  "The derivative at zero is ~0/1=0~. The changed graph has a horizontal tangent there.","ordered");

section("Exit check",undefined,6,[28,29,30],
  "Read the requested quantity carefully. A chord uses two distinct points. A derivative uses the limiting gradient. For a composite power include the inner derivative and test the input against the domain.",
  ["A quick independent check","For ~y=(1-2x)^2~, the chain rule gives ~-4(1-2x)~. Expanding first gives ~1-4x+4x^2~, whose derivative is ~-4+8x~. Both give 4 at ~x=1~."]);
ask("One chord and a limit","On ~y=x^3~, the fixed input is ~-1~. For ~h=0.1~, give the chord gradient and then the tangent gradient at the fixed point.",
  chord,start(4,4,0),[2.71,3],"The moving input is minus nine tenths. Calculate the tangent using the derivative rule.",
  "The heights are ~-1~ and ~-0.729~. The chord gradient is ~0.271/0.1=2.71~.",
  "The derivative is ~3x^2~, so at ~-1~ the tangent gradient is 3.","ordered");
ask("A second derivative with a reciprocal","For ~y=4/x^3~ and ~x\\ne0~, evaluate ~d^2y/dx^2~ at ~x=-2~.",
  rational,start(-2,8,0),"-3/2","The model gives the first derivative. Apply the power rule again.",
  "From ~4x^{-3}~ obtain ~y'=-12x^{-4}~ and ~y''=48x^{-5}~.",
  "The fifth power of ~-2~ is ~-32~, so the result is ~48/(-32)=-3/2~.");
ask("A chain with a turning inner value","Find the gradients of ~y=1/(x^2-2x+3)~ at ~x=1~ and ~x=2~, in that order.",
  chain,start(1,6,0),[0,"-2/9"],"Complete the square in the denominator to check the domain, then apply the chain rule.",
  "The denominator is ~(x-1)^2+2~, always positive. Thus ~y'=-(2x-2)/(x^2-2x+3)^2~.",
  "At 1 the inner rate vanishes, so the slope is 0. At 2 the result is ~-2/3^2=-2/9~.","ordered");

export const p1DerivativesDeck=assemble(advancedLessons.find(l=>l.id==="p1Derivatives")!,groups,cards,{model:chord,seed:start(2,2,0)},{
  hook:"Two nearby points give a chord. What happens to its gradient if you approach the fixed point from the other side?",
  objective:"Interpret first and second derivatives, differentiate rational and composite powers and check the domain before evaluating.",
  success:"I can distinguish a height from a gradient, retain the inner derivative and justify when a finite slope exists.",
  codes:"9709 P1 · 1.7 Differentiation · Derivative rules",
  homework:"On ~y=x^2-3x~, find chord gradients from ~x=2~ with steps ~0.1~ and ~-0.1~ and compare with the tangent. For ~y=6x^{-1/2}~ find both derivatives at 4. Give the derivative of ~\\sqrt{7-2x}~ and its domain.",
  examples,notes:[
    ["Chord","Use the signed change in height divided by a non-zero horizontal change."],
    ["Notation","~f'(x)~ is the gradient of f and ~f''(x)~ is the gradient of the graph of ~f'~."],
    ["Power","Multiply by the old exponent and lower it by one. Differentiate sums term by term."],
    ["Chain","For ~y=g(u)~, multiply ~dy/du~ by ~du/dx~."],
    ["Domain","Check roots, denominators and the behaviour on both sides of a possible exceptional point."]
  ]
});
