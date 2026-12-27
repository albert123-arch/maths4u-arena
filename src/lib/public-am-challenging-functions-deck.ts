import {additionalLessons} from "./public-additional-lessons";
import type {AmChallengingFunctionsModel} from "./public-am-challenging-functions-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmChallengingFunctionsModel>();
const curve="amRadicalInputs",log="amShiftLogReturn",power="amPowerBranch",wave="amSineBranch",cycle="amFractionCycle";
const start=(...v:number[])=>[...v,0];

section("A square root with two branches",undefined,11,[1,3,5],
  "Decide which inputs survive both stages of a nonlinear composition. Draw the complete domain before choosing a branch for an inverse. An isolated test point can miss an entire interval.",
  ["Separate the two intervals","Let ~F(x)=\\sqrt{(x-3)^2-16}~. The root requires ~|x-3|\\geq4~, so ~x\\leq-1~ or ~x\\geq7~. To invert only the left branch solve ~(x-3)^2=y^2+16~. Thus ~F^{-1}(y)=3-\\sqrt{y^2+16}~ for ~y\\geq0~."]);
ask("Find a disconnected domain","Take ~f(x)=(x-1)^2~ and ~g(x)=\\sqrt{x-4}~. Choose the full real domain of ~gf~.",curve,start(1,2,0,0),"~x\\leq-1~ or ~x\\geq3~",
  "The first output must reach at least 4.","The condition is ~(x-1)^2\\geq4~, equivalent to a distance of at least 2 from 1.",
  "This gives ~x\\leq-1~ or ~x\\geq3~. The boundary inputs produce zero and remain included.",
  ["~-1\\leq x\\leq3~","~x\\geq3~","~x\\leq-1~ or ~x\\geq3~"]);
ask("Use both branches","For ~F(x)=\\sqrt{x^2-9}~, solve ~F(x)=4~ on its full domain.",curve,start(0,3,0,5),[-5,5],
  "The requested height is non-negative. Square and recover both distances.","We obtain ~x^2=16+9=25~. Thus ~x=\\pm5~.",
  "The two inputs −5 and 5 both give ~\\sqrt{25-9}=4~.");
ask("Invert the left-hand piece","Restrict ~F(x)=\\sqrt{(x-1)^2-4}~ to ~x\\leq-1~. Which expression equals ~F^{-1}(y)~ for ~y\\geq0~?",curve,start(1,2,0,-3),"~1-\\sqrt{y^2+4}~",
  "The branch controls the sign of the displacement from 1.","Squaring gives ~(x-1)^2=y^2+4~. The given domain requires ~x-1\\leq-2~.",
  "Take the negative displacement. Then ~x=1-\\sqrt{y^2+4}~. This always satisfies the restriction.",
  ["~1+\\sqrt{y^2+4}~","~1-\\sqrt{y^2+4}~","~1-\\sqrt{y^2-4}~"]);
ask("Reverse the subtraction","Find the least and greatest real inputs of ~H(x)=\\sqrt{9-(x+1)^2}~ in order.",curve,start(-1,3,1,0),[-4,2],
  "The square must now be at most 9.","We need ~-3\\leq x+1\\leq3~.",
  "Subtract 1 throughout to obtain ~-4\\leq x\\leq2~. Both endpoints are permitted.","ordered");
ask("A circular arc as its own inverse","Let ~H(x)=\\sqrt{9-x^2}~ on ~[0,3]~. Select every true statement.",curve,start(0,3,1,2),"The range is ~[0,3]~.|~H(H(x))=x~ on ~[0,3]~.|~H^{-1}(2)=\\sqrt5~",
  "Evaluate the composition and simplify the square root using the given interval.","The decreasing arc runs from height 3 to 0. Applying H twice gives ~\\sqrt{x^2}=x~ because ~x\\geq0~.",
  "The inverse is the same rule, so ~H^{-1}(2)=\\sqrt5~. The full arc on ~[-3,3]~ would repeat heights.",
  ["The range is ~[0,3]~.","~H(H(x))=x~ on ~[0,3]~.","~H^{-1}(2)=\\sqrt5~","The full arc on ~[-3,3]~ is also one-one."]);

section("Match exponential and logarithmic shifts",undefined,10,[6,8,10],
  "Subtract the vertical shift before taking a logarithm. The shifted input of a logarithm must be positive. Verify each composition on its own domain. In the model, the crossed numbers are forbidden inputs to g.",
  ["Check the domains in both orders","Let ~f(x)=5^{x+2}-3~ and ~g(y)=\\log_5(y+3)-2~. Then ~g(f(x))=x+2-2=x~ for every real x. In reverse, ~f(g(y))=5^{\\log_5(y+3)}-3=y~ only for ~y>-3~."]);
ask("Match the inner and outer shifts","Let ~f(x)=2^{x-1}+2~. Write ~f^{-1}(x)=\\log_2(x-a)+b~. Enter a and b.",log,start(2,1,2,0,3,1),[2,1],
  "Undo the outside addition first.","From ~y-2=2^{x-1}~ obtain ~\\log_2(y-2)=x-1~. The logarithm requires ~y>2~.",
  "Hence ~f^{-1}(x)=\\log_2(x-2)+1~. Both parameters are positive.","ordered");
ask("Find the common testing interval","Let ~f(x)=3^{x+1}-2~ and ~g(x)=\\log_3(x+2)-1~. Choose the largest set of inputs on which both ~gf(x)~ and ~fg(x)~ exist.",log,start(3,-1,-2,-1,-2,1),"~x>-2~",
  "Find the two domains separately.","For gf the logarithm receives ~3^{x+1}~, always positive. For fg the first step needs ~x+2>0~.",
  "Both orders are therefore defined together exactly for ~x>-2~.",["~x\\geq-2~","~x>-2~","All real numbers"]);
ask("Expose the wrong shift","Take ~f(x)=2^{x-1}+1~ and ~g(x)=\\log_2(x-1)-1~. Enter ~gf(3)~ then ~fg(3)~.",log,start(2,1,1,-1,3,0),[1,"3/2"],
  "The two shifts of −1 reinforce each other in one order.","First ~f(3)=5~, so ~g(5)=\\log_2 4-1=1~.",
  "For the other order ~g(3)=0~, then ~f(0)=2^{-1}+1=3/2~. Neither return is 3.","ordered");
ask("An exact inverse below zero","Let ~f(x)=3^{x+1}-1~. Find ~f^{-1}(-2/3)~.",log,start(3,-1,-1,-1,-2,0),-2,
  "The original outputs may be negative as long as they exceed −1.","Adding 1 to the output gives ~3^{x+1}=1/3=3^{-1}~.",
  "Equate exponents to obtain ~x+1=-1~, so ~x=-2~.");
ask("Determine an unknown shift","For ~f(x)=3^{x-1}-2~ and ~g(x)=\\log_3(x+2)+c~, suppose ~fg(1)=1~. Find c and the value of ~gf(-2)~, in order.",log,start(3,1,-2,0,1,1),[1,-2],
  "Use the specified return value to fix the constant before testing the other order.","We have ~g(1)=1+c~, so ~3^c-2=1~ gives ~c=1~.",
  "Now ~gf(x)=\\log_3(3^{x-1})+1=x~ for all real x. The return at −2 is −2.","ordered");

section("Reverse a power of a square",undefined,11,[11,13],
  "First take a logarithm, then undo a square. Check when the logarithm is non-negative. The side of the original vertex decides the sign. A trial can have a sensible formula but send values outside the allowed domain.",
  ["The boundary is 1","For ~f(x)=3^{(x-2)^2}~ with ~x\\leq2~, write ~\\log_3 y=(x-2)^2~. We need ~y\\geq1~. Choose ~x=2-\\sqrt{\\log_3 y}~. At ~y=81~ the return is 0. The opposite sign gives 4, which is excluded."]);
ask("Choose the complete inverse","Let ~f(x)=2^{(x-1)^2}~ on ~x\\leq1~. Which inverse formula and domain are both correct?",power,start(1,1,0,1,4,0),"~1-\\sqrt{\\log_2 x},\\ x\\geq1~",
  "The power is at least 1 even though an ordinary exponential can be smaller.","We have ~\\log_2 y=(t-1)^2~. The right side is non-negative, so ~y\\geq1~.",
  "Since ~t-1\\leq0~, take ~t=1-\\sqrt{\\log_2 y}~. The vertex is included.",
  ["~1-\\sqrt{\\log_2 x},\\ x>0~","~1-\\sqrt{\\log_2 x},\\ x\\geq1~","~1+\\sqrt{\\log_2 x},\\ x\\geq1~"]);
ask("A four-stage return","For ~f(x)=2^{(x+1)^2}~ on ~x\\geq-1~, find ~f^{-1}(16)~.",power,start(-1,0,0,1,5,1),1,
  "Write 16 as a power of 2.","Taking logarithms gives ~(x+1)^2=4~. The allowed side requires ~x+1\\geq0~.",
  "We obtain ~x+1=2~, so the return is 1.");
ask("Check the two directions separately","Let ~f(x)=2^{x^2}~ on ~x\\geq0~ and ~g(y)=-\\sqrt{\\log_2 y}~ for ~y\\geq1~. Select all true statements.",power,start(0,0,1,1,3,1),"~gf(1)=-1~|~fg(2)~ is undefined.|~fg(1)=1~",
  "Before using f, check the sign of the value returned by g.","We have ~f(1)=2~ and ~g(2)=-1~. Thus ~gf(1)=-1~, but ~fg(2)~ cannot be evaluated because −1 is outside the domain of f.",
  "At 1 the inner value is ~g(1)=0~, so ~fg(1)=1~. One successful input does not repair the wrong branch.",
  ["~gf(1)=-1~","~fg(2)~ is undefined.","~fg(1)=1~","~fg(y)=y~ for every ~y\\geq1~"]);
ask("A logarithm exists but the root fails","For ~f(x)=2^{(x-1)^2}~ on ~x\\geq1~, which positive number is outside the inverse domain?",power,start(1,0,0,0,1,1),"~1/2~",
  "A real logarithm can still be negative.","At ~1/2~, the logarithm to base 2 is −1. A real square cannot equal −1.",
  "Both 1 and 4 have non-negative logarithms and give valid returns.",["~1~","~4~","~1/2~"]);
ask("Exact return on a left branch","For ~f(x)=2^{(x+1)^2}~ with ~x\\leq-1~, choose the exact value of ~f^{-1}(4)~.",power,start(-1,1,1,1,4,1),"~-1-\\sqrt2~",
  "Keep the root exact.","We need ~(x+1)^2=\\log_2 4=2~.",
  "The original domain forces ~x+1=-\\sqrt2~, giving ~x=-1-\\sqrt2~.",
  ["~-1+\\sqrt2~","~-1-\\sqrt2~","~-3~"]);

section("Choose a trigonometric return interval",undefined,10,[16,18],
  "A shifted sine wave can use different one-one half-turns. To invert it, isolate the sine value, then choose the angle in the original interval. The scale in the model steps from the lowest height to the highest.",
  ["The same height on different branches","For ~f(x)=2+4\\sin x~, output 0 requires ~\\sin x=-1/2~. The rising interval from −90° to 90° returns −30°. The falling interval from 90° to 270° returns 210°. Both angles have the same sine but each inverse can return only one."]);
ask("One output, two possible restrictions","For ~f(x)=1+2\\sin x~, enter the inverse image of 2 on ~[-90^\\circ,90^\\circ]~, then on ~[90^\\circ,270^\\circ]~, in degrees.",wave,start(2,0,1,4,0,0),[30,150],
  "Remove the shift and scale before choosing the angles.","The equation becomes ~\\sin x=1/2~. On the rising half-turn this gives 30°.",
  "On the falling half-turn the corresponding angle is ~180^\\circ-30^\\circ=150^\\circ~.","ordered");
ask("Locate the inverse domain","For ~f(x)=1+2\\sin x~ restricted to ~[\\pi/2,3\\pi/2]~, give the lower and upper bounds of the inverse domain.",wave,start(2,1,1,0,1,1),[-1,3],
  "Check the outputs at the two ends of this decreasing interval.","At ~\\pi/2~ the height is 3 and at ~3\\pi/2~ it is −1.",
  "Every intermediate height occurs once, giving the closed interval ~[-1,3]~.","ordered");
ask("A valid angle can still be illegal","Let ~f(x)=1+2\\sin x~ on ~[90^\\circ,270^\\circ]~. A candidate g selects the rising angle in ~[-90^\\circ,90^\\circ]~ for each allowed height. Which statement is correct?",wave,start(2,1,0,4,0,1),"~gf(150^\\circ)=30^\\circ~ and ~fg(2)~ is undefined.",
  "Check whether the angle returned by g can enter f.","We have ~f(150^\\circ)=2~. The rising return gives ~g(2)=30^\\circ~.",
  "The composition gf returns 30° instead of 150°. The other order fails at 2 since f cannot accept 30°.",
  ["Both orders recover their original input.","~gf(150^\\circ)=30^\\circ~ and ~fg(2)~ is undefined.","~gf(150^\\circ)=150^\\circ~ and ~fg(2)=2~."]);
ask("An exact angle in radians","On ~[\\pi/2,3\\pi/2]~ let ~f(x)=1+2\\sin x~. Find ~f^{-1}(1-\\sqrt3)~.",wave,start(2,1,1,1,1,1),"~4\\pi/3~",
  "Locate the required negative sine on the falling half-turn.","Subtract 1 and divide by 2. The required sine is ~-\\sqrt3/2~.",
  "The angle in the permitted interval is ~\\pi+\\pi/3=4\\pi/3~.",
  ["~-\\pi/3~","~5\\pi/3~","~4\\pi/3~"]);
ask("Where a wrong branch agrees","For ~f(x)=1+\\sin x~, let one inverse use the rising half-turn from −90° to 90° and another the falling half-turn from 90° to 270°. At what input do the two inverses return the same angle?",wave,start(1,0,1,6,0,1),2,
  "The two chosen angle intervals share just one angle.","That angle is 90°. Its image under f is ~1+1=2~.",
  "Both inverses send 2 to 90°. At every other allowed height their outputs are different.");
ask("Use the inverse inside a cosine","For ~f(x)=1+2\\sin x~ on ~[90^\\circ,270^\\circ]~, find the exact value of ~\\cos(f^{-1}(2))~.",wave,start(2,1,1,4,0,1),"~-\\sqrt3/2~",
  "The cosine sign depends on the chosen half-turn.","The return angle solves ~\\sin x=1/2~ and lies in the second quadrant. It is 150°.",
  "Since ~\\cos(150^\\circ)=-\\cos(30^\\circ)~, the value is ~-\\sqrt3/2~.",
  ["~\\sqrt3/2~","~-\\sqrt3/2~","~-1/2~"]);

section("A cycle with missing inputs",undefined,10,[22,25],
  "In this section ~f^2(x)~ means ~f(f(x))~ and ~f^3(x)~ means apply f three times. Record every forbidden input while forming the composition. Two functions need the same domain as well as the same values to be equal.",
  ["Undo a fractional rule","Let ~f(x)=1/(1-x)~ on ~x\\ne1~. Solving ~y=1/(1-x)~ gives ~x=1-1/y~ with ~y\\ne0~. Applying the original rule twice gives ~1-1/x~ only for ~x\\ne0,1~. At 1 the inverse returns 0 but the iteration cannot even start."]);
ask("Explain why the domains differ","Let ~f(x)=1/(1-x)~ and ~g(x)=1-1/x~ on their natural domains. Select all true statements.",cycle,start(0,0,1),"g is the inverse of f.|~f^2(1)~ is undefined.|~g(1)=0~",
  "Find the inverse and compare its domain with the domain of two applications of f.","Rearranging the equation gives g as the inverse. It accepts 1, returning 0.",
  "The first application of f excludes 1. Thus the twofold composition and g cannot be identical as functions on their natural domains.",
  ["g is the inverse of f.","~f^2(1)~ is undefined.","~g(1)=0~","~f^2~ and g are identical functions."]);
ask("A three-step orbit","Take ~f(x)=1/(1-x)~. Starting at 3, enter the outputs after one, two and three applications of f.",cycle,start(0,1,3),["-1/2","2/3",3],
  "Feed each exact fraction into the next denominator.","First ~f(3)=-1/2~. Next ~1/(1+1/2)=2/3~.",
  "Finally ~1/(1-2/3)=3~. Every denominator was non-zero.","ordered");
ask("Which step fails first?","Let ~f(x)=1/(1-x)~. When attempting three applications starting at 0, which step first fails? Enter 1, 2 or 3.",cycle,start(0,1,0),2,
  "Track the output before cancelling any factors.","The first step is allowed and gives ~f(0)=1~.",
  "The second step tries to divide by zero. It fails before the third step can begin.");
ask("State both identity domains","Let ~f(x)=1/(1-x)~ and ~g(x)=1-1/x~. Give the value excluded from the domain of gf, then the value excluded from the domain of fg.",cycle,start(0,2,0),[1,0],
  "A first output of zero would stop g. A first output of 1 would stop f.","In gf the first step excludes 1. The function f never returns zero, so the second step adds no restriction.",
  "In fg the first step excludes 0 and g never returns 1. Both orders give the identity on their respective domains.","ordered");
ask("Shift the cycle","Let ~p(x)=1+1/(2-x)~. List every input excluded from the domain of ~p^3~.",cycle,start(1,1,1),[1,2],
  "Follow the first forbidden input through the chain.","The first step excludes 2. The second excludes a starting value giving ~p(x)=2~, which is 1.",
  "Since ~p^2(x)=2-1/(x-1)~ on the remaining domain, it cannot equal 2. No further exclusion is needed.");
ask("Read the shifted inverse","For ~p(x)=-1+1/(0-x)~, find the value excluded from the inverse domain and then ~p^{-1}(1)~.",cycle,start(-1,3,1),[-1,"-1/2"],
  "Identify the missing output before rearranging.","The equation ~y+1=-1/x~ gives ~x=-1/(y+1)~. The value −1 cannot be an output of p.",
  "Substitute 1 into the inverse to get ~-1/2~.","ordered");

section("Exit check",undefined,8,[28,29,30],
  "Choose a legal domain first. Then reverse a nonlinear chain and decide whether a simplified identity restores every input.",
  ["Compose in reverse order","Let ~f(x)=2^x~ for real x and ~g(x)=x^2~ for ~x\\geq0~. Then ~gf(x)=4^x~. To undo gf at 16, undo g first to get 4, then undo f to get 2."]);
ask("Exit · two separated solutions","Solve ~\\sqrt{(x+1)^2-4}=\\sqrt5~ over the reals.",curve,start(-1,2,0,2),[-4,2],
  "Both sides are non-negative.","Squaring gives ~(x+1)^2=9~, so ~x+1=\\pm3~.",
  "Both −4 and 2 give radicand 5. Both satisfy the domain condition.");
ask("Exit · choose the branch after the logarithm","Let ~f(x)=2^{(x-1)^2}~ for ~x\\leq1~. Find ~f^{-1}(16)~ and the least allowed inverse input, in order.",power,start(1,1,1,2,5,1),[-1,1],
  "The exponent is a square on the chosen branch.","The exponent for 16 is 4. The left branch gives ~x=1-2=-1~.",
  "The smallest exponent is zero, so the smallest original output is 1. This is the least inverse input.","ordered");
ask("Exit · an identity with exclusions","Let ~f(x)=1/(1-x)~. Which statement about ~f^3~ is correct?",cycle,start(0,1,-2),"It returns x for all real inputs except 0 and 1.",
  "Check the domain of the second iterate before the third application.","The first step excludes 1 and the second excludes 0. The second result is ~1-1/x~.",
  "The third step gives ~1/(1-(1-1/x))=x~. No new restriction appears, and neither earlier exclusion disappears.",
  ["It returns x for every real x.","It returns x for all real inputs except 0 and 1.","It returns x for all real inputs except 1."]);

export const amChallengingFunctionsDeck=assemble(additionalLessons[80],groups,cards,{model:curve,seed:start(1,2,0,1)},{
  hook:"Two algebraic rules simplify to the same expression. Could one be an inverse while the other fails at a perfectly legal input?",
  objective:"Combine nonlinear rules and prove or disprove inverse claims using full domains, correct branches and both orders.",
  success:"I can justify each restriction and show exactly where a proposed inverse or identity succeeds or fails.",
  codes:"0606 · 1.X · Challenging functions",
  homework:"Invert ~F(x)=\\sqrt{(x+2)^2-9}~ on ~x\\leq-5~. Invert ~H(x)=3^{(x-2)^2}~ on ~x\\geq2~ and verify both compositions. For ~p(x)=1+1/(2-x)~, find the full domains of the inverse and of the third iterate. Explain the difference.",
  examples,notes:[
    ["Domain","Check every stage before simplifying a chain."],
    ["Branch","The inverse must return an input in the permitted interval."],
    ["Logarithm","A square exponent can force a stricter domain than positivity alone."],
    ["Trigonometry","An angle with the right sine can still be on the wrong branch."],
    ["Identity","An identity is valid only where the original composition exists."]
  ]
});
