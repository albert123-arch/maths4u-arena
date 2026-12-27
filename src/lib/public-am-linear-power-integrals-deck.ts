import {additionalLessons} from "./public-additional-lessons";
import type {AmLinearPowerIntegralsModel} from "./public-am-linear-power-integrals-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmLinearPowerIntegralsModel>();
const match="amBracketMatch",inner="amSubstituteSlope",inverse="amInverseBracket",roots="amRootBracket",fit="amFitBracket";
const start=(...v:number[])=>[...v,0];

section("Recover the outside coefficient",undefined,10,[1,2,3],
  "A bracket can stay intact. Write ~u=ax+b~. Differentiating ~Au^{n+1}~ gives ~A(n+1)a u^n~. To integrate ~w(ax+b)^n~, raise the power by 1 and use ~A=\\frac{w}{a(n+1)}~. This works for rational ~n\\ne-1~ and ~a\\ne0~ on an interval where the powers are defined. Include ~+C~ for the full family.",
  ["Two factors to undo","To integrate ~7(2x-5)^6~, try ~A(2x-5)^7~. Its derivative has multiplier ~7\\times2\\times A~. Solve ~14A=7~ to obtain ~\\tfrac12(2x-5)^7+C~."]);
ask("Undo both factors","Write ~\\int(2x+1)^3\\,\\mathrm dx~ as ~A(2x+1)^m+C~. Give A then m.",match,start(4,1),["1/8",4],
  "The new exponent and the derivative of the bracket both contribute.","Raise 3 to 4. Differentiating the trial gives ~4\\times2\\times A~ times the original cube.",
  "The target multiplier is 1, so ~8A=1~. The integral is ~\\tfrac18(2x+1)^4+C~.","ordered");
ask("Repair a proposed coefficient","A student proposes ~\\tfrac13(3x-2)^5+C~ for the integral of ~10(3x-2)^4~. Give the multiplier of ~(3x-2)^4~ in the derivative of the proposal, then the corrected coefficient of the fifth power.",match,start(5,2),[5,"2/3"],
  "Check the proposal first, then solve for the replacement coefficient.","The proposed derivative is ~\\tfrac13\\times5\\times3(3x-2)^4=5(3x-2)^4~.",
  "Solve ~15A=10~. The coefficient should be ~2/3~, giving ~\\tfrac23(3x-2)^5+C~.","ordered");
ask("Check a negative target","Select the full family of antiderivatives of ~-9(4x+3)^2~.",match,start(9,3),"~-\\tfrac34(4x+3)^3+C~",
  "Retain the sign when dividing by the new power and the inner slope.","The new exponent is 3. The derivative multiplier is ~3\\times4\\times A~.",
  "Solving ~12A=-9~ gives ~A=-3/4~. A full family also needs an arbitrary constant.",
  ["~-3(4x+3)^3+C~","~-\\tfrac34(4x+3)^3+C~","~-\\tfrac34(4x+3)^3~"]);
ask("Compare two expansions","One integral of ~6(5x-1)~ is ~\\tfrac35(5x-1)^2~. Another is ~15x^2-6x~. Subtract the second from the first. What constant remains?",match,start(6,4),"3/5",
  "Expand the square, including its last term.","The first expression expands to ~\\tfrac35(25x^2-10x+1)=15x^2-6x+\\tfrac35~.",
  "Both variable terms cancel. The difference ~3/5~ has derivative zero, as required.");
ask("Read a gradient from a trial","Suppose ~F(x)=A(3x+5)^6+C~ and ~F'(x)=(3x+5)^5~. Find A.",match,start(6,5),"1/18",
  "Match the derivative to a fifth power with coefficient 1.","Differentiating brings down 6 and multiplies by 3.",
  "We need ~18A=1~, so ~A=1/18~. Changing C cannot change that gradient.");

section("Change the sign inside",undefined,10,[6,7,9],
  "Read the coefficient of x with its sign. In ~u=4-3x~, increasing x by one decreases u by three. This sign carries through to the integral. Try changing the slope of the inner line while keeping its intercept fixed. When the line is horizontal, evaluate the constant integrand first.",
  ["A falling bracket","Integrate ~8(6-2x)^3~. The fourth power brings a factor of 4 and the bracket brings −2. As ~8/(4\\times(-2))=-1~, the answer is ~-(6-2x)^4+C~. Its derivative has positive multiplier 8."]);
ask("Read the falling slope","For ~\\int9(4-3x)^2\\,\\mathrm dx~, give the derivative of the bracket followed by the coefficient of the cube.",inner,start(-3,1),[-3,-1],
  "Follow the line from x = 0 to x = 1.","The bracket falls from 4 to 1, so its derivative is −3.",
  "The cube needs multiplier ~9/[3(-3)]=-1~. The family is ~-(4-3x)^3+C~.","ordered");
ask("Cancel two minus signs","Which family differentiates to ~-8(1-2x)^3~?",inner,start(-2,2),"~(1-2x)^4+C~",
  "Look at the sign of the inner derivative as well as the sign of the target.","Differentiating the fourth power gives ~4(-2)(1-2x)^3~.",
  "This already has coefficient −8, so the fourth power needs coefficient 1.",
  ["~-(1-2x)^4+C~","~2(1-2x)^4+C~","~(1-2x)^4+C~"]);
ask("Set the inner slope from a coefficient","The integral of ~(ax+2)^4~ is ~-\\tfrac1{25}(ax+2)^5+C~ for every x. Find a.",inner,start(1,3),-5,
  "Differentiate the given answer with the unknown a in place.","The coefficient after differentiation is ~-5a/25~.",
  "Set ~-a/5=1~. This gives ~a=-5~, so the bracket is ~2-5x~.");
ask("Handle a horizontal inner line","Let ~F'(x)=6(ax+2)^2~ with ~a=0~. Give the coefficient of x in F, followed by the change ~F(2)-F(0)~.",inner,start(0,4),[24,48],
  "Evaluate the bracket without dividing by a.","With ~a=0~ the bracket is always 2. Thus ~F'(x)=6\\times4=24~.",
  "The family is ~24x+C~. The change over two units is ~48~ because C cancels.","ordered");
ask("Compare opposite slopes","For each of ~a=3~ and ~a=-3~, integrate ~12(ax+3)~ in the form ~A(ax+3)^2+C~. Give the two values of A in that order.",inner,start(3,5),[2,-2],
  "Keep the intercept fixed and flip the slope.","Matching coefficients gives ~2aA=12~, so ~A=6/a~.",
  "The first multiplier is ~6/3=2~. The second is ~6/(-3)=-2~.","ordered");

section("Identify the reciprocal exception",undefined,11,[11,12,13,14],
  "Move a denominator power into the numerator as a negative exponent. Add one before deciding which rule to use. For ~n=-1~ the new exponent would be zero, so use ~\\frac{w}{a}\\ln\\lvert ax+b\\rvert+C~. Any negative power excludes the zero of the bracket. The two sides may have separate constants.",
  ["A reciprocal cube","Integrate ~4/(2x-3)^3~. Raising −3 to −2 gives coefficient ~4/[2(-2)]=-1~. The result is ~-(2x-3)^{-2}+C~ for ~x\\ne3/2~, on either permitted interval."]);
ask("Lower a denominator power","Find A and the excluded input, in order, if ~\\int6/(2x+1)^2\\,\\mathrm dx=A/(2x+1)+C~.",inverse,start(2,1,0),[-3,"-1/2"],
  "The exponent changes from −2 to −1.","Division by ~2(-1)~ gives ~A=6/(-2)=-3~.",
  "The denominator vanishes at ~x=-1/2~. On either interval the answer is ~-3/(2x+1)+C~.","ordered");
ask("Combine a negative index with a falling line","For ~\\int12/(4-3x)^3\\,\\mathrm dx~, give the coefficient and exponent of the resulting power of ~4-3x~.",inverse,start(-2,2,0),[2,-2],
  "Use the signed derivative of the bracket.","The exponent is ~-3+1=-2~. Its product with −3 is 6.",
  "Divide 12 by 6 for coefficient 2. We get ~2(4-3x)^{-2}+C~ away from ~x=4/3~.","ordered");
ask("Choose every valid logarithm","On ~x<2/5~, select all full families that integrate ~10/(5x-2)~.",inverse,start(-2,3,0),"~2\\ln(2-5x)+C~|~2\\ln\\lvert5x-2\\rvert+C~",
  "On the given interval the bracket is negative.","The reciprocal has exponent −1. The coefficient is ~10/5=2~ and ~\\lvert5x-2\\rvert=2-5x~.",
  "Both real logarithms with multiplier 2 work. The argument ~5x-2~ alone is negative here.",
  ["~2\\ln(2-5x)+C~","~2\\ln(5x-2)+C~","~2\\ln\\lvert5x-2\\rvert+C~","~-2\\ln(2-5x)+C~"]);
ask("Estimate before substituting","For ~x>3/2~, let ~F'(x)=-9/(2x-3)^4~. The gradient is negative. Find the exact change ~F(5/2)-F(2)~.",inverse,start(2,4,0),"-21/16",
  "The bracket rises from 1 to 2. Expect a negative change.","Integration gives ~F(x)=\\tfrac32(2x-3)^{-3}+C~ since ~-9/[2(-3)]=3/2~.",
  "Subtract the heights. The change is ~\\tfrac32(1/8-1)=-21/16~, in agreement with the gradient.");
ask("Respect a break in the domain","If ~F'(x)=1/(1-2x)^2~ wherever that expression is defined and ~F(0)=0~, what follows about ~F(1)~?",inverse,start(-2,5,0),"The value is not determined.",
  "Locate the excluded input between the points.","Integration gives ~F(x)=1/[2(1-2x)]+C~ on each side of ~x=1/2~.",
  "The condition fixes the left constant at ~-1/2~. A different right constant may be chosen, so the height at 1 is not fixed.",
  ["The value must be −1.","The value is not determined.","The value must be 1."]);

section("Use rational indices",undefined,12,[16,17,19,20],
  "Write a root as a rational power. For example, ~1/\\sqrt{u}=u^{-1/2}~. Use fractions in lowest terms. For an even root keep the bracket non-negative, and strictly positive if the root is in a denominator. An odd root can take a negative input. Test these claims in the two graphs. A missing reading means the expression is undefined there.",
  ["An inverse square root","On ~x<3~, integrate ~6/\\sqrt{9-3x}~. Raising ~-1/2~ to ~1/2~ gives multiplier ~6/[(-3)(1/2)]=-4~. Differentiating ~-4\\sqrt{9-3x}+C~ recovers ~6/\\sqrt{9-3x}~."]);
ask("Integrate a rising square root","On ~x>-1/3~, write the integral of ~\\sqrt{3x+1}~ as ~A(3x+1)^m+C~. Give A then m.",roots,start(2,1,0),["2/9","3/2"],
  "Write the square root as a half power.","The new exponent is ~1/2+1=3/2~. The product of this and the inner derivative is ~9/2~.",
  "The coefficient is ~1/(9/2)=2/9~, giving ~\\tfrac29(3x+1)^{3/2}+C~.","ordered");
ask("Check a root in a denominator","Which formula and interval describe the full integral of ~5/\\sqrt{2x-1}~ on its real domain?",roots,start(2,2,0),"~5\\sqrt{2x-1}+C,\\ x>1/2~",
  "The root in the denominator must be strictly positive.","The exponent −1/2 becomes 1/2. Its product with the inner slope 2 is 1, so the multiplier stays 5.",
  "The inequality ~2x-1>0~ gives ~x>1/2~. The proposed root has a value at the endpoint, but the integrand does not.",
  ["~5\\sqrt{2x-1}+C,\\ x\\ge1/2~","~5\\sqrt{2x-1}+C,\\ x>1/2~","~10\\sqrt{2x-1}+C,\\ x>1/2~"]);
ask("Recover a five-halves power","Integrate ~10(9-4x)^{3/2}~ for ~x<9/4~. Give the coefficient then the exponent of the new power.",roots,start(-2,3,0),[-1,"5/2"],
  "Adding 1 means adding two halves.","The exponent is ~5/2~ and the inner derivative is −4.",
  "The coefficient is ~10/[(-4)(5/2)]=-1~. Hence the family is ~-(9-4x)^{5/2}+C~.","ordered");
ask("Keep a negative half power","For ~x>2/3~, integrate ~6/(3x-2)^{3/2}~. What is the coefficient of ~1/\\sqrt{3x-2}~?",roots,start(2,4,0),-4,
  "First rewrite the denominator as a negative power.","The original exponent is ~-3/2~. The new exponent is ~-1/2~.",
  "Use ~6/[3(-1/2)]=-4~. Differentiating ~-4(3x-2)^{-1/2}+C~ multiplies −4 by ~-3/2~, giving 6.");
ask("Cross a cube-root zero","Suppose ~F'(x)=8\\sqrt[3]{2x+1}~ for all real x and ~F(-1/2)=0~. Give ~F(-1)~ and ~F(0)~ in order.",roots,start(-2,5,0),[3,3],
  "An odd root is real on both sides of zero.","The new power is ~4/3~ and ~8/[2(4/3)]=3~. Thus ~F(x)=3(2x+1)^{4/3}+C~ with ~C=0~.",
  "The two bracket values are −1 and 1. Each cube root raised to power 4 gives 1, so both heights are 3.","ordered");
ask("Use a reciprocal cube root squared","On any interval with ~x\\ne3/2~, integrate ~2/(\\sqrt[3]{3-2x})^2~. Give the multiplier of the cube root, then the gradient of the resulting curve at ~x=2~.",roots,start(2,6,0),[-3,2],
  "An odd root of a negative number is allowed. The root in the denominator cannot be zero.","The exponent is ~-2/3~ and becomes ~1/3~. Dividing 2 by ~(-2)(1/3)~ gives −3, so ~F(x)=-3\\sqrt[3]{3-2x}+C~ on each interval.",
  "At 2 the original bracket is −1. Its cube root squared is 1, giving gradient 2.","ordered");

section("Find the member through a point",undefined,11,[22,23,24,26],
  "Integrate first to obtain ~F(x)=G(x)+C~. A point ~(r,s)~ then gives ~C=s-G(r)~. Fit the curve through the ring. Check the derivative and the original point separately before reading the new height. Both inputs must belong to the same interval.",
  ["One height fixes the curve","If ~F'(x)=10(5x+1)~ and ~F(0)=-2~, integration gives ~F(x)=(5x+1)^2+C~. Then ~1+C=-2~, so ~C=-3~. At ~x=1/5~ the bracket is 2 and the height is 1."]);
ask("Find the other end of a cubic","Suppose ~F'(x)=6(2x+1)^2~ and ~F(0)=4~. Give C in ~F(x)=(2x+1)^3+C~, followed by ~F(1)~.",fit,start(0,1),[3,30],
  "Use the bracket value 1 at the given point.","Differentiating the cube gives the correct factor ~3\\times2=6~. The condition gives ~1+C=4~, so ~C=3~.",
  "At 1 the bracket is 3. This gives ~F(1)=3^3+3=30~.","ordered");
ask("Work back to a smaller input","Let ~F'(x)=6(3-2x)^2~ and ~F(1)=-3~. Find ~F(0)~.",fit,start(0,2),-29,
  "The gradient is non-negative. Expect a lower height at the smaller input.","We have ~F(x)=-(3-2x)^3+C~. At 1, ~-1+C=-3~, giving ~C=-2~.",
  "At 0 the bracket is 3. The height is ~-27-2=-29~.");
ask("Fit a rational curve","On ~x>-1/2~, let ~F'(x)=4/(2x+1)^2~ and ~F(0)=2~. Find ~F(1)~ as an exact fraction.",fit,start(0,3),"10/3",
  "Check that both inputs are to the right of the excluded point.","We get ~F(x)=-2/(2x+1)+C~. The given condition gives ~-2+C=2~, so ~C=4~.",
  "Then ~F(1)=4-2/3=10/3~. Use the exact fraction instead of a rounded display.");
ask("Fit a root with zero starting height","Suppose ~F'(x)=3\\sqrt{2x+1}~ for ~x>-1/2~ and ~F(0)=0~. Find ~F(3/2)~.",fit,start(1,4),7,
  "A zero starting height does not force C to be zero.","Integrating gives ~F(x)=(2x+1)^{3/2}+C~. Hence ~1+C=0~, so ~C=-1~.",
  "At ~x=3/2~ the bracket is 4. Its square root cubed is 8 and the height is 7.");
ask("Choose the correct translated root","Let ~F'(x)=2/\\sqrt{5-2x}~ on ~x<5/2~, with ~F(2)=1~. Which formula fits both conditions?",fit,start(0,5),"~3-2\\sqrt{5-2x}~",
  "First find the sign of the coefficient. Then fit the point.","The coefficient of the square root is ~2/[(-2)(1/2)]=-2~. The derivative therefore has positive numerator 2.",
  "At 2 the bracket is 1, so ~-2+C=1~. The constant is 3, giving ~3-2\\sqrt{5-2x}~.",
  ["~2\\sqrt{5-2x}-1~","~1-2\\sqrt{5-2x}~","~3-2\\sqrt{5-2x}~"]);
ask("Explain two equal heights","Given ~F'(x)=8(2x-1)^3~ and ~F(1)=3~, give ~F(0)~ followed by the minimum height of F.",fit,start(0,6),[3,2],
  "The fourth power is always non-negative and can be zero.","We obtain ~F(x)=(2x-1)^4+C~. At 1 this gives ~1+C=3~, so ~C=2~.",
  "At 0 the bracket is −1, whose fourth power is also 1. The height is 3. At ~x=1/2~ the fourth power vanishes and the minimum is 2.","ordered");

section("Exit check",undefined,6,[28,29,30],
  "State the new exponent, divide by both factors and include C. For a negative exponent mark the excluded input. Keep a point condition on its own interval and check it after substitution.",
  ["A quick derivative check","For ~\\int5(1-4x)^4\\,\\mathrm dx~, try ~-\\tfrac14(1-4x)^5+C~. The derivative multiplier is ~(-1/4)(5)(-4)=5~, as required."]);
ask("Give the missing multiplier and power","Write ~\\int9(4x-7)^5\\,\\mathrm dx=A(4x-7)^m+C~. Give A followed by m.",match,start(3,6),["3/8",6],
  "Do not expand the fifth power.","The new exponent is 6. Differentiation multiplies A by ~6\\times4=24~.",
  "Solving ~24A=9~ gives ~A=9/24=3/8~. The answer is ~\\tfrac38(4x-7)^6+C~.","ordered");
ask("Check a sign and a gap","When integrating ~-8/(4x+3)^3~, give the multiplier of ~(4x+3)^{-2}~ and the excluded input, in order.",inverse,start(2,6,0),[1,"-3/4"],
  "Use a negative exponent for the denominator.","Raising −3 to −2 gives multiplier ~-8/[4(-2)]=1~.",
  "The family is ~(4x+3)^{-2}+C~ on each side of the zero ~x=-3/4~.","ordered");
ask("Fit a final reciprocal","For ~x>2/3~, ~F'(x)=6/(3x-2)^2~ and ~F(1)=-4~. Find the constant in ~F(x)=A/(3x-2)+C~, then ~F(2)~.",fit,start(1,7),[-2,"-5/2"],
  "First determine A from the derivative.","Since ~-3A=6~, we have ~A=-2~. The given height gives ~-2+C=-4~, so ~C=-2~.",
  "The denominator at 2 is 4. Therefore ~F(2)=-2/4-2=-5/2~.","ordered");

export const amLinearPowerIntegralsDeck=assemble(additionalLessons[106],groups,cards,{model:match,seed:start(4,1)},{
  hook:"Why does raising a bracket power and dividing by its new exponent sometimes give twice the gradient you wanted?",
  objective:"Integrate rational powers of linear expressions, handle the reciprocal exception and use an initial value to find a particular curve.",
  success:"I can explain both division factors, state where the result applies and check a recovered curve against its gradient and a point.",
  codes:"0606 · 14.12 · Powers of a linear expression",
  homework:"Integrate ~12(7-3x)^3~. On ~x>1/4~, integrate ~3/\\sqrt{4x-1}~. For ~x>-1~, find ~F(1)~ given ~F'(x)=8/(2x+2)^2~ and ~F(0)=5~.",
  examples,notes:[
    ["New power","Add 1 to the original exponent, retaining exact fractions."],
    ["Two factors","Divide by the new exponent and the signed inner derivative."],
    ["Exceptions","Use a logarithm for a reciprocal and integrate a constant directly."],
    ["Domain","Check each root and denominator before comparing values."],
    ["Constant","Include C, then fit a given point and verify the derivative."]
  ]
});
