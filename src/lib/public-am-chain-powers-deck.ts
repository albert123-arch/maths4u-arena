import {additionalLessons} from "./public-additional-lessons";
import type {AmChainPowersModel} from "./public-am-chain-powers-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmChainPowersModel>();
const flow="amCascadeRates",bend="amInnerBend",root="amInsideRoot",inv="amInverseChain",check="amOmittedFactor";
const start=(...v:number[])=>[...v,0];

section("Follow the change through two functions",undefined,10,[1,2,3,5],
  "In ~y=[u(x)]^n~, the inner function produces u and the outer function raises it to a power. Find both rates at the same input and multiply. The chain rule is ~\\frac{\\mathrm dy}{\\mathrm dx}=\\frac{\\mathrm dy}{\\mathrm du}\\frac{\\mathrm du}{\\mathrm dx}~. For a power this gives ~nu^{n-1}u'(x)~ wherever both derivatives exist.",
  ["Match the two rates","For ~y=(3x+2)^2~, put ~u=3x+2~. Then ~\\frac{\\mathrm du}{\\mathrm dx}=3~ and ~\\frac{\\mathrm dy}{\\mathrm du}=2u~. At 1, u is 5. The rates are 3 and 10, so the gradient is 30. Expanding first gives the same result from ~18x+12~."]);
ask("Stop at the intermediate value","For ~y=(2x+3)^3~, set ~u=2x+3~. At ~x=1~ give u followed by ~\\frac{\\mathrm dy}{\\mathrm du}~.",flow,start(1,2,3,3),[5,75],
  "The second entry concerns the outer power alone.","At 1, ~u=2(1)+3=5~. The outer rule is ~y=u^3~.",
  "Its rate at this u is ~3u^2=3(25)=75~.","ordered");
ask("Combine the two rates","Find the gradient of ~y=(3x-1)^2~ at ~x=1~.",flow,start(1,3,-1,2),12,
  "The inner slope is 3. What is the slope of the square at the current inner value?","At 1 the inner value is 2. The outer slope is ~2(2)=4~.",
  "Multiplying gives ~4\\times3=12~.");
ask("Reverse the inner direction","The curve is ~y=(4-2x)^3~. What is the gradient at ~x=1~?",flow,start(1,-2,4,3),-24,
  "Find the sign of the inner rate before doing any arithmetic.","At 1, ~u=2~ and ~\\frac{\\mathrm dy}{\\mathrm du}=3(2)^2=12~.",
  "The input to the cube decreases at rate −2. The gradient is ~12(-2)=-24~.");
ask("Keep the sign of the cube","For ~f(x)=(3x-2)^4~, evaluate ~f'(0)~.",flow,start(0,3,-2,4),-96,
  "After differentiation the remaining power is odd.","Use ~f'(x)=4(3x-2)^3\\times3~.",
  "The result at zero is ~12(-2)^3=-96~.");
ask("Decide which quantity to multiply by","For ~y=(5-4x)^3~, a learner has found the outer derivative ~3(5-4x)^2~. Which factor must still be applied?",flow,start(1,-4,5,3),-4,
  "Differentiate the expression inside the brackets.","The derivative of the constant 5 is zero. The derivative of ~-4x~ is ~-4~.",
  "The final expression is ~-12(5-4x)^2~, so the missing factor is −4.");

section("Read the slope of a curved input",undefined,10,[6,8,10],
  "If u is quadratic, its height and its gradient both depend on x. Read the height to evaluate the outer derivative. Read the slope to get the second factor. In the graph, the dashed line is tangent to the inner curve.",
  ["Equal heights, different slopes","For ~y=(x^2+3)^2~, the derivative is ~2(x^2+3)(2x)~. The inner height is 4 at both 1 and −1. Its slopes are 2 and −2, so the final gradients are 16 and −16."]);
ask("Separate height and slope","For ~u=x^2-2x+2~, give the values of u and ~\\frac{\\mathrm du}{\\mathrm dx}~ at ~x=3~ in this order. The outer operation will be squaring.",bend,start(3,10,2),[5,4],
  "Use the rule itself for the height and its derivative for the slope.","The height is ~9-6+2=5~.",
  "The slope is ~2x-2=4~ at 3. These readings do different jobs.","ordered");
ask("Check by expanding","Find the gradient of ~y=(x^2-2x+2)^2~ at ~x=3~.",bend,start(3,10,2),40,
  "Use the two factors, then check by expanding the square.","At 3 the outer slope is ~2(5)=10~. The inner slope is 4, giving 40.",
  "Expansion gives derivative ~4x^3-12x^2+16x-8~. At 3 this is ~108-108+48-8=40~.");
ask("A curved input to a cube","For ~y=(3x^2+1)^3~, find ~\\frac{\\mathrm dy}{\\mathrm dx}~ at ~x=-1~.",bend,start(-1,9,3),-288,
  "The input to the cube is positive. What about its rate of change?","The derivative is ~3(3x^2+1)^2(6x)~.",
  "At ~-1~ the answer is ~3(4)^2(-6)=-288~.");
ask("A flat inner tangent","At ~x=0~ on ~y=(x^2+8)^3~, which factor makes the final gradient zero?",bend,start(0,7,3),"The derivative of the inner function",
  "Compare the value at zero with the slope at zero.","The inner value is 8, so the outer rate is ~3(8)^2=192~.",
  "The inner rate is ~2x=0~ there. Multiplying gives zero.",
  ["The value of the inner function","The derivative of the inner function","The derivative of the outer function"]);
ask("Find a different reason for zero","For ~y=(x^2-4)^2~ at ~x=2~, give the outer rate and then the inner rate.",bend,start(2,4,2),[0,4],
  "At this input the inner curve crosses the horizontal axis.","Here ~u=2^2-4=0~, so ~\\frac{\\mathrm dy}{\\mathrm du}=2u=0~.",
  "The inner derivative is ~2(2)=4~. The zero comes from the outer factor.","ordered");

section("Differentiate a power of one half",undefined,12,[11,12,14,16],
  "For ~y=\\sqrt{u}~, the chain rule gives ~\\frac{\\mathrm dy}{\\mathrm dx}=\\frac{u'}{2\\sqrt{u}}~ when ~u>0~. At a zero of u, check the original function separately. For other fractional powers, multiply by the exponent, subtract one from it and include the inner derivative.",
  ["Simplify the factor of two","Take ~y=\\sqrt{x^2+8}~. The inner slope is ~2x~, so ~y'=\\frac{2x}{2\\sqrt{x^2+8}}=\\frac{x}{\\sqrt{x^2+8}}~. At ~x=-1~ the gradient is ~-\\frac13~."]);
ask("A root with a linear input","Find the gradient of ~y=\\sqrt{3x-2}~ at ~x=2~.",root,start(2,11,1),"3/4",
  "The radicand is the expression under the root sign. Find it first.","At ~x=2~, the radicand is 4 and its derivative is 3.",
  "Hence ~y'=\\frac{3}{2\\sqrt4}=\\frac34~.");
ask("A decreasing radicand","Find the gradient of ~y=\\sqrt{5-2x}~ at ~x=2~.",root,start(2,2,1),-1,
  "Find the derivative of the radicand as well as its value.","The radicand equals 1. Its derivative is −2.",
  "The gradient is ~\\frac{-2}{2\\sqrt1}=-1~.");
ask("Combine a root and a square","At ~x=1~, give the height and gradient of ~y=\\sqrt{x^2+3}~.",root,start(1,3,1),[2,"1/2"],
  "The denominator of the derivative includes twice the original height.","The height at 1 is ~\\sqrt{4}=2~.",
  "The gradient is ~\\frac{2(1)}{2\\sqrt4}=\\frac12~.","ordered");
ask("Keep the remaining root upstairs","For ~y=(x^2+3)^{3/2}~, find the gradient at ~x=-1~.",root,start(-1,3,2),-6,
  "The outer exponent reduces to one half.","The derivative is ~\\frac32(x^2+3)^{1/2}(2x)~.",
  "At −1 this gives ~\\frac32\\times2\\times(-2)=-6~.");
ask("Read the boundary","For ~y=\\sqrt{4-x^2}~, where can the formula ~y'=-\\frac{x}{\\sqrt{4-x^2}}~ be used?",root,start(2,5,1),"Strictly between −2 and 2",
  "The denominator must be real and non-zero.","The derivative formula requires ~4-x^2>0~, so ~x^2<4~.",
  "Thus ~-2<x<2~. Both endpoints belong to the curve but fail the derivative formula.",
  ["From −2 to 2 including both endpoints","Strictly between −2 and 2","Only for positive x"]);
ask("Test the corner","A learner says ~\\sqrt{x^2}=x~ for all real x. What happens to the derivative of ~\\sqrt{x^2}~ at zero?",root,start(0,6,1),"No derivative because the two slopes disagree",
  "Evaluate the principal square root at a negative input.","The graph is ~y=|x|~. To the left of zero the slope is −1, while to the right it is 1.",
  "These slopes do not agree, so there is no derivative at the corner.",
  ["Gradient zero","Gradient one","No derivative because the two slopes disagree"]);

section("Combine reciprocals with the chain rule",undefined,11,[17,18,20,21],
  "Write ~\\frac{1}{u^k}=u^{-k}~ only where ~u\\ne0~. The derivative is ~-ku^{-k-1}u'~. Two negative factors can make the final gradient positive. A root in a denominator also restricts the sign of the input.",
  ["Trace both minus signs","For ~y=\\frac{1}{4-x}~, use ~u=4-x~. The derivative is ~-u^{-2}(-1)=\\frac{1}{(4-x)^2}~. At ~x=2~ this gives ~\\frac14~. The original restriction ~x\\ne4~ remains."]);
ask("Read a negative power","At ~x=1~, find the gradient of ~y=\\frac{1}{2x+1}~.",inv,start(1,1,1),"-2/9",
  "The derivative of a reciprocal includes the square of its denominator.","Use ~y=(2x+1)^{-1}~. Then ~y'=-2(2x+1)^{-2}~.",
  "At 1 the result is ~-\\frac{2}{3^2}=-\\frac29~.");
ask("Square in the denominator","Find the gradient of ~y=\\frac{1}{(5-2x)^2}~ at ~x=1~.",inv,start(1,2,2),"4/27",
  "Start with an outer exponent of −2 and keep the inner factor −2.","The derivative is ~(-2)(5-2x)^{-3}(-2)~.",
  "This is ~\\frac{4}{(5-2x)^3}~, giving ~\\frac{4}{27}~ at 1.");
ask("A negative denominator base","At ~x=1~, find the derivative of ~y=(x^2-4)^{-2}~.",inv,start(1,4,2),"4/27",
  "The outer power becomes −3. Keep the sign of the inner value.","The derivative is ~-4x(x^2-4)^{-3}~.",
  "At 1 this gives ~\\frac{-4}{(-3)^3}=\\frac4{27}~.");
ask("Keep both exclusions","For ~y=\\frac{1}{(9-x^2)^3}~, find both inputs at which the original function is undefined.",inv,start(3,8,3),[-3,3],
  "Only a zero denominator is forbidden for this integer power.","The denominator is zero exactly when ~9-x^2=0~.",
  "The two excluded inputs are ~-3~ and 3. A negative denominator is allowed.");
ask("Put a root downstairs","For ~y=\\frac{1}{\\sqrt{x^2+3}}~, find the gradient at ~x=1~.",root,start(1,3,3),"-1/8",
  "Rewrite the outer exponent as negative one half.","The derivative is ~-\\frac12(x^2+3)^{-3/2}(2x)~.",
  "At 1 this reduces to ~-4^{-3/2}=-\\frac18~.");

section("Catch a missing inner factor",undefined,11,[22,24,26],
  "A calculation that uses only the outer derivative can pass a single numerical test. Try an input where the outer rate is non-zero and the inner rate is different from 1. Also check expressions with a constant multiplying the whole function.",
  ["An accidental match","For ~y=(2x-2)^2~, both ~2(2x-2)~ and the correct ~4(2x-2)~ give zero at 1. At 2 they give 4 and 8. The extra factor 2 is the rate of the inner function."]);
ask("Measure the error","For ~y=(3x+1)^2~ at ~x=1~, give the outer rate by itself and then the true gradient.",check,start(1,3,1,2),[8,24],
  "The second answer includes a factor of 3.","The outer rate at ~u=4~ is ~2u=8~.",
  "The gradient with respect to x is ~8\\times3=24~.","ordered");
ask("Set a useful test input","For ~y=(4x-4)^3~, the proposed derivative is ~3(4x-4)^2~. Which of the following inputs expose the missing factor? Select all that apply.",check,start(1,4,-4,3),"0|2",
  "At which input is the proposed derivative zero?","The true result is four times the proposed expression. They agree only when ~4x-4=0~, at 1.",
  "At both 0 and 2 the outer rate is 48 and the true gradient is 192.",
  ["0","1","2"]);
ask("Test a constant inner rule","Suppose ~u=0x+3~ and ~y=u^4~. At ~x=2~, give the outer rate and then ~\\frac{\\mathrm dy}{\\mathrm dx}~.",check,start(2,0,3,4),[108,0],
  "The inner value is fixed as x changes.","At 3, the outer rate is ~4(3)^3=108~.",
  "The inner rate is zero, so the derivative with respect to x is ~108\\times0=0~.","ordered");
ask("Keep the outside multiplier","Find the gradient of ~y=3(2x-1)^3~ at ~x=1~. The model shows the cubed expression before multiplying by 3.",flow,start(1,2,-1,3),18,
  "There is a fixed multiplier as well as an outer power.","The derivative of the bracket cubed is ~3(2x-1)^2\\times2~. At 1 it gives 6.",
  "The whole function has gradient ~3\\times6=18~.");
ask("Recover the inner rate","For ~y=(ax+2)^3~, the gradient at zero is ~-36~. Find a.",check,start(0,1,2,3),-3,
  "At zero the inner value is known without knowing a.","At this input the outer rate is ~3(2)^2=12~. The inner rate is a.",
  "The condition is ~12a=-36~, so ~a=-3~.");
ask("Extension · simplify before deciding","At zero, the chain formula using ~u=x^2~ for ~y=(x^2)^{3/2}~ needs care at the endpoint of the outer function. Use ~y=|x|^3~ to find the actual derivative at zero.",root,start(0,6,2),0,
  "Write the rule for negative and positive inputs separately.","For negative x the rule is ~-x^3~. For positive x it is ~x^3~.",
  "From the origin the chord gradients are ~-x^2~ on the left and ~x^2~ on the right. Both approach zero.");

section("Exit check",undefined,6,[28,29,30],
  "Identify the inner quantity, check its domain and evaluate both rates. Compare the sign of the product with the directions of change in the two stages.",
  ["Check by reversing direction","For ~y=(4-x)^2~, the derivative is ~-2(4-x)~. At 1 the positive inner value is decreasing. Its square is also decreasing, agreeing with the gradient −6."]);
ask("Exit · a negative inner rate","For ~y=(3-2x)^4~, find the gradient at ~x=2~.",flow,start(2,-2,3,4),8,
  "Check the sign of the inner value and the sign of its derivative separately.","At 2 the inner value is −1. The outer rate is ~4(-1)^3=-4~.",
  "The true gradient is ~(-4)(-2)=8~.");
ask("Exit · a root that stays positive","For ~y=\\sqrt{x^2+8}~, find the gradient at ~x=2~. Give the square of this gradient as your numerical answer.",root,start(2,7,1),"1/3",
  "Write the gradient exactly before squaring it.","The gradient is ~\\frac{x}{\\sqrt{x^2+8}}~, giving ~\\frac{2}{\\sqrt{12}}=\\frac{1}{\\sqrt3}~.",
  "Its square is ~\\frac{4}{12}=\\frac13~.");
ask("Exit · a reciprocal of a quadratic","For ~f(x)=\\frac{1}{x^2-2x+2}~, find ~f'(2)~.",inv,start(2,10,1),"-1/2",
  "Evaluate both the quadratic and its slope at 2.","At 2, ~u=2~ and ~u'=2~. The outer rate is ~-\\frac{1}{u^2}=-\\frac14~.",
  "The product is ~-\\frac14\\times2=-\\frac12~.");

export const amChainPowersDeck=assemble(additionalLessons[91],groups,cards,{model:flow,seed:start(1,3,2,2)},{
  hook:"Two machines are connected. A small change is multiplied by 3 in the first machine and by 10 in the second. How fast is the final output changing?",
  objective:"Connect two rates to differentiate powers, roots and reciprocals of linear and quadratic functions.",
  success:"I can identify an inner function, multiply the two derivatives and decide where the result is valid.",
  codes:"0606 · 14.3 · Chain rule for powers",
  homework:"Find the gradient of ~(3x-2)^4~ at 1. State the domain of ~\\sqrt{9-x^2}~ and find the gradient at 0. For ~y=(x^2+1)^{-2}~, find the gradient at −1 and check its sign at 1.",
  examples,notes:[
    ["Inside","Choose the quantity on which the outer power acts."],
    ["Local rates","Evaluate the inner slope at x and the outer slope at the corresponding u."],
    ["Chain","Multiply the rates and keep any constant multiplier."],
    ["Restrictions","Check roots and denominators before calculating."],
    ["Test","One matching input does not establish an identity."]
  ]
});
