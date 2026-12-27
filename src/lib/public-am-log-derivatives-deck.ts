import {additionalLessons} from "./public-additional-lessons";
import type {AmLogDerivativesModel} from "./public-am-log-derivatives-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmLogDerivativesModel>();
const basic="amReciprocalRate",scale="amLogStretch",line="amLogLine",curve="amLogRateIntervals",sum="amLogSum";
const start=(...v:number[])=>[...v,0];

section("Follow a reciprocal gradient",undefined,10,[1,2,4,5],
  "The natural logarithm ~\\ln x~ undoes the exponential ~e^x~. It is defined for ~x>0~. Its gradient is ~\\frac{\\mathrm d}{\\mathrm dx}(\\ln x)=\\frac1x~. At a small positive input the graph climbs steeply. Doubling a positive input halves the gradient.",
  ["Read two inverse graphs","The point ~(0,1)~ on ~y=e^x~ corresponds to ~(1,0)~ on ~y=\\ln x~. At the first point the slope is 1. Swapping the axes swaps rise and run. The reciprocal slope is also 1 at the second point."]);
ask("Compare two readings at one","Give the height and then the gradient at ~x=1~ on ~y=\\ln x~.",basic,start(2,2,0),[0,1],
  "Use the input for the reciprocal and remember which power of e equals 1.","Since ~e^0=1~, the height is ~\\ln1=0~.",
  "The gradient is ~1/1=1~. The tangent rises through the axis.","ordered");
ask("Move nearer the boundary","What is the gradient of ~y=\\ln x~ at ~x=\\frac12~?",basic,start(1,3,0),2,
  "The height is negative. Use the input when calculating the slope.","The derivative is ~1/x~ for positive x.",
  "At one half its value is ~1\\div\\frac12=2~.");
ask("Move to the right","Find the gradient of ~y=\\ln x~ at ~x=4~.",basic,start(8,3,1),"1/4",
  "Compare this input with 1.","The gradient at a positive input is the reciprocal of that input.",
  "This gives ~\\frac14~. The tangent is less steep than at 1.");
ask("Where is a tangent possible?","Which of the following inputs give points on the real curve ~y=\\ln x~? Select all that apply.",basic,start(0,2,0),"One half|Two",
  "The argument is the number inside the logarithm. It must be strictly positive.","Neither −1 nor 0 can be written as ~e^t~ for a real t.",
  "One half and two are both positive, so the logarithm and its gradient exist at both.",
  ["−1","Zero","One half","Two"]);
ask("Read the short chords","For ~y=\\ln x~ start at ~x=1~. Take a chord to 0.9 and a chord to 1.1. Which has the larger gradient?",basic,start(2,2,1),"The chord to 0.9",
  "Use signed horizontal changes. Compare the two estimates with 1.","On the left, ~\\frac{\\ln(0.9)-\\ln1}{-0.1}\\approx1.05361~.",
  "On the right, ~\\frac{\\ln(1.1)-\\ln1}{0.1}\\approx0.95310~. The chord to 0.9 is steeper.",
  ["The chord to 1.1","The chord to 0.9","The gradients are equal."]);

section("Compare factors inside and outside",undefined,9,[6,7,8],
  "A multiplier outside the logarithm scales the gradient. A positive factor inside behaves differently. For ~x>0~ and ~k>0~, ~\\ln(kx)=\\ln k+\\ln x~. The first term is constant, so the gradient is still ~1/x~. Keep parentheses visible when writing your answer.",
  ["Two very similar expressions","At ~x=2~, the gradient of ~y=2\\ln x~ is ~2/2=1~. The gradient of ~y=\\ln(2x)~ is ~1/2~. A factor written outside the logarithm doubles the slope here."]);
ask("Use an outside multiplier","Find the gradient of ~y=3\\ln x~ at ~x=2~.",scale,start(4,3,1,0),"3/2",
  "Keep the constant factor when you differentiate.","The derivative is ~3/x~.",
  "At 2 the gradient is ~\\frac32~.");
ask("Use an inside multiplier","At ~x=2~ find the gradient of ~y=\\ln(5x)~.",scale,start(4,1,5,0),"1/2",
  "Separate the logarithm of a positive product.","For positive x, ~\\ln(5x)=\\ln5+\\ln x~. The constant contributes zero.",
  "The derivative is ~1/x~, giving gradient ~\\frac12~.");
ask("Reflect and rescale","Find the gradient of ~y=-4\\ln(3x)~ at ~x=\\frac12~.",scale,start(1,4,3,1),-8,
  "Separate the roles of −4 and 3.","The derivative is ~-4/x~ because ~\\ln3~ is constant.",
  "At one half we obtain ~-4\\div\\frac12=-8~.");
ask("Change one control","At a fixed positive input, replace ~y=\\ln(2x)~ with ~y=\\ln(3x)~. Which reading changes?",scale,start(2,1,2,0),"Only the height",
  "Use the difference of two logarithms.","The new curve is higher by ~\\ln(3/2)~ at every positive x.",
  "This difference is constant. Both gradient readings are ~1/x~.",
  ["Only the gradient","Both readings","Only the height","Neither reading"]);
ask("Recover a multiplier","The gradient of ~f(x)=a\\ln(4x)~ at ~x=2~ is ~-\\frac32~. Find a.",scale,start(4,1,4,0),-3,
  "Write the gradient at 2 in terms of a.","Differentiation gives ~f'(x)=a/x~, so ~f'(2)=a/2~.",
  "Set ~a/2=-3/2~ and multiply by 2 to get ~a=-3~.");

section("Check the argument before dividing",undefined,13,[11,13,14,16],
  "If ~y=\\ln u~ and ~u>0~, then ~y'=\\frac{u'}{u}~. The numerator is the derivative of the argument. Keep the argument itself in the denominator. Solve ~u>0~ first. A fraction can give a number even where the original logarithm is undefined.",
  ["Follow a decreasing argument","For ~y=\\ln(3-2x)~, the condition ~3-2x>0~ gives ~x<\\frac32~. The gradient is ~\\frac{-2}{3-2x}~. It equals −2 at 1. At 2 there is no real point to test."]);
ask("Keep the numerator","Find the gradient of ~y=\\ln(2x+2)~ at ~x=0~.",line,start(2,2,-1,0),1,
  "The argument and the rate of change of the argument are both 2 here.","At zero the argument is positive. The derivative is ~\\frac{2}{2x+2}~.",
  "This gives ~2/2=1~. Using only the reciprocal would miss a factor of 2.");
ask("Step beyond a boundary","Find ~f'(\\frac52)~ for ~f(x)=\\ln(3x-6)~.",line,start(1,3,2,0),2,
  "The allowed inputs are strictly greater than 2.","The argument is ~3(\\frac52)-6=\\frac32~ and its derivative is 3.",
  "Their ratio is ~3\\div\\frac32=2~.");
ask("Reverse the direction","For ~y=\\ln(4-2x)~, find the gradient at ~x=1~.",line,start(-2,2,2,1),-1,
  "Read the sign of the inner rate.","The argument is 2 and the inner rate is −2.",
  "Thus the gradient is ~-2/2=-1~.");
ask("Challenge a numerical answer","A learner substitutes 2 into ~\\frac{-1}{1-x}~ and reports a gradient of 1 for ~y=\\ln(1-x)~ at ~x=2~. What is wrong?",line,start(2,1,1,1),"The argument is negative there.",
  "Test the input in the original function.","The logarithm requires ~1-x>0~, so ~x<1~.",
  "At 2 the argument is −1. The fraction can be evaluated there, but no real tangent exists.",
  ["The argument is negative there.","The gradient must be zero there.","The fraction has a zero denominator there."]);
ask("Select a complete interval","On which interval does ~y=\\ln(6-3x)~ have a real gradient?",line,start(0,3,2,1),"x < 2",
  "Dividing an inequality by a negative number reverses it.","The argument must satisfy ~6-3x>0~. Rearranging gives ~3x<6~.",
  "The interval is ~x<2~. At 2 the argument vanishes, so the endpoint is excluded.",
  ["x > 2","x ≤ 2","x < 2","All real x except 2"]);
ask("Locate a required gradient","At which x does the graph of ~y=\\ln(2x-2)~ have gradient ~\\frac12~?",line,start(1,2,1,0),3,
  "Find the allowed interval and solve for the input.","For ~x>1~ the gradient is ~\\frac{2}{2x-2}=\\frac1{x-1}~.",
  "Set ~\\frac1{x-1}=\\frac12~. Then ~x-1=2~, so ~x=3~ is valid.");
ask("Solve for a constant inside","For ~f(x)=\\ln(3x+c)~, the gradient at ~x=\\frac12~ is ~\\frac23~. Find c.",line,start(1,3,0,0),3,
  "The constant remains in the denominator. To check, move the model boundary and reset x to one half.","The equation ~\\frac{3}{3/2+c}=\\frac23~ gives ~3/2+c=9/2~.",
  "Hence ~c=3~. The argument at the specified input is ~9/2>0~.");

section("Map the allowed parts of a curve",undefined,12,[18,19,21,22],
  "A curved argument can stay positive everywhere, vanish at one input or be positive on separate intervals. Mark the valid inputs first. On every allowed interval use the same rule ~u'/u~.",
  ["A gap between two branches","For ~y=\\ln(x^2-1)~, the argument is positive when ~x<-1~ or ~x>1~. At ~x=-2~ the derivative ~\\frac{2x}{x^2-1}~ is ~-\\frac43~. At zero the fraction alone would give zero, but the curve is absent."]);
ask("Test an always positive argument","Find the gradient of ~y=\\ln(1+x^2)~ at ~x=-2~.",curve,start(-4,1),"-4/5",
  "The square is positive here. Check the derivative of the square separately.","The derivative is ~\\frac{2x}{1+x^2}~.",
  "At −2 the numerator is −4 and the denominator is 5, giving ~-\\frac45~.");
ask("Keep the negative branch","Calculate ~f'(-2)~ for ~f(x)=\\ln(x^2)~.",curve,start(-4,2),-1,
  "The argument is the square. Check its sign before using a log law.","At −2 the argument is 4. The gradient is ~\\frac{2x}{x^2}=\\frac2x~ for ~x\\ne0~.",
  "This gives −1. Rewriting as ~2\\ln x~ would lose the negative branch.");
ask("Stay inside two endpoints","For ~y=\\ln(4-x^2)~, find the gradient at ~x=1~.",curve,start(2,3),"-2/3",
  "Here the valid inputs lie between −2 and 2.","The argument at 1 is 3 and its derivative there is −2.",
  "Divide to get ~-\\frac23~.");
ask("Select both branches","Which inputs belong to the domain of ~f(x)=\\ln(x^2-1)~? Select all that apply.",curve,start(0,4),"−3|Two",
  "Test the sign of the argument on both sides of zero.","We require ~x^2>1~, so ~x<-1~ or ~x>1~.",
  "Of the given inputs, −3 and 2 qualify. At −1 and 1 the argument is zero.",
  ["−3","−1","Zero","One","Two"]);
ask("Check either side of a hole","Find the gradients of ~y=\\ln((x-1)^2)~ at 0 and 2, respectively.",curve,start(0,5),[-2,2],
  "The argument is positive except at 1.","For ~x\\ne1~, the derivative is ~\\frac{2(x-1)}{(x-1)^2}=\\frac2{x-1}~.",
  "At 0 this gives −2. At 2 it gives 2. The heights agree even though the gradients have opposite signs.","ordered");
ask("Use an exponential argument","Find the gradient at zero of ~y=\\ln(1+e^x)~.",curve,start(0,6),"1/2",
  "Use the exponential derivative for the numerator.","The argument is positive for every x and its derivative is ~e^x~.",
  "At zero the fraction ~\\frac{e^x}{1+e^x}~ becomes ~\\frac12~.");

section("Make two rates balance",undefined,10,[24,25,26],
  "For ~y=a\\ln x+bx~ with ~x>0~, the gradient is ~a/x+b~. The logarithm contributes a changing rate. The line contributes the fixed value b. Comparing two total gradients removes the fixed contribution.",
  ["Two readings on a curve","Suppose ~f(x)=a\\ln x+bx~, ~f'(1)=5~ and ~f'(2)=4~. Then ~a+b=5~ and ~a/2+b=4~. Subtract to get ~a/2=1~, so ~a=2~ and ~b=3~."]);
ask("Add a constant rate","Find the gradient of ~y=3\\ln x-2x~ at ~x=\\frac12~.",sum,start(1,3,-2),4,
  "Divide 3 by the input before subtracting 2.","The gradient function is ~3/x-2~.",
  "At one half this is ~6-2=4~.");
ask("Level a tangent","At which x is the tangent to ~y=2\\ln x-x~ horizontal?",sum,start(2,2,-1),2,
  "Set the gradient to zero, keeping x positive.","We need ~2/x-1=0~.",
  "Hence ~2/x=1~, so ~x=2~. Substitution confirms that the rates cancel.");
ask("Use a change in gradient","A curve ~y=a\\ln x+bx~ has gradients 3 at 1 and 1 at 2. Find a and b in order.",sum,start(2,1,1),[4,-1],
  "Write an equation for each gradient and subtract.","The equations are ~a+b=3~ and ~a/2+b=1~. Subtraction gives ~a/2=2~.",
  "Hence ~a=4~ and ~b=3-4=-1~. Check that ~4/2-1=1~.","ordered");
ask("Differentiate a second time","For ~f(x)=4\\ln x-2x~, calculate ~f''(2)~.",sum,start(4,4,-2),-1,
  "Write the first derivative using a negative power.","First ~f'(x)=4x^{-1}-2~. Then ~f''(x)=-4x^{-2}~.",
  "At 2 the second derivative is ~-4/4=-1~.");

section("Exit check",undefined,6,[28,29,30],
  "Test the argument, differentiate it and divide by the original argument. Add any other derivative terms. Confirm that any input you find lies on the original curve.",
  ["Check a missing factor","For ~y=\\ln(2x+1)~ at zero the argument is 1. The derivative of that argument is 2, so the gradient is ~2/1=2~. Using just the reciprocal would give 1."]);
ask("Exit · choose the allowed side","Find the gradient of ~y=\\ln(-3x-3)~ at ~x=-\\frac32~.",line,start(-1,3,-1,1),-2,
  "Check that the input is less than −1.","The argument is ~9/2-3=3/2~, so a real point exists.",
  "The gradient is ~-3\\div\\frac32=-2~.");
ask("Exit · a quadratic inside","Evaluate ~f'(-1)~ for ~f(x)=\\ln(x^2+x+1)~.",curve,start(-2,7),-1,
  "Find the value of the quadratic and its derivative.","At −1 the argument is ~1-1+1=1~.",
  "The numerator ~2x+1~ equals −1. Dividing by 1 gives −1.");
ask("Exit · predict another reading","For ~y=a\\ln x-3x~, the gradient at 2 is −2. Find a and the gradient at ~\\frac12~, in order.",sum,start(4,1,-3),[2,1],
  "Use the fixed contribution of −3 at both inputs.","The gradient is ~a/x-3~. The first reading gives ~a/2-3=-2~, so ~a=2~.",
  "At one half the gradient is ~2\\div\\frac12-3=1~.","ordered");

export const amLogDerivativesDeck=assemble(additionalLessons[94],groups,cards,{model:basic,seed:start(2,0,0)},{
  hook:"A calculator gives a number for a gradient, yet the graph has no point there. How can you tell when this happens?",
  objective:"Differentiate natural logarithms, their constant multiples, sums and composites on the correct real domains.",
  success:"I can test the argument, explain an excluded input and divide the inner rate by the original argument.",
  codes:"0606 · 14.3 · Logarithmic derivatives",
  homework:"Find the gradient of ~-2\\ln(5x)~ at 4. Give the domain of ~\\ln(9-x^2)~ and its gradient at −1. Choose b so that ~y=4\\ln x+bx~ has a horizontal tangent at 4.",
  examples,notes:[
    ["Domain","The argument of a real logarithm must be strictly positive."],
    ["Natural logarithm","For positive x the basic gradient is the reciprocal of x."],
    ["Chain rule","Divide the inner derivative by the inner function."],
    ["Separate intervals","Keep every allowed interval after simplifying the gradient."],
    ["Sums","Use differences of gradients to remove a fixed contribution."]
  ]
});
