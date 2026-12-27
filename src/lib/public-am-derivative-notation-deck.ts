import {additionalLessons} from "./public-additional-lessons";
import type {AmDerivativeNotationModel} from "./public-am-derivative-notation-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmDerivativeNotationModel>();
const move="amDeltaTriangle",shrink="amLimitReadings",dial="amPrimeDial",again="amSlopeOfSlope",compare="amSquareTrap";
const start=(...v:number[])=>[...v,0];

section("Name the two changes",undefined,10,[1,2,4,5],
  "Start on ~y=f(x)~. A signed horizontal step ~\\delta x~ takes you to ~x+\\delta x~. The corresponding vertical change is ~\\delta y=f(x+\\delta x)-f(x)~. Read the Greek letter ~\\delta~ as delta. Always subtract the starting reading from the final one.",
  ["Which reading is the change?","Take ~f(x)=x^2+x~ and move from 1 to 1.5. Then ~\\delta x=0.5~. The two heights are 2 and 3.75, so ~\\delta y=3.75-2=1.75~. The final height and the change have different meanings."]);
ask("Recover the second point","On ~y=x^2+x~ start at ~x=2~ and take ~\\delta x=-0.5~. Give the new input and the new height, in that order.",move,start(2,1,3),["3/2","15/4"],
  "Add the signed step before evaluating the function.","The new input is ~2-0.5=1.5~.",
  "At that input ~y=1.5^2+1.5=3.75~.","ordered");
ask("A step towards the right","On ~y=x^2-2x+3~, x increases from ~-1~ to 0. Give ~\\delta x~ followed by ~\\delta y~.",move,start(-1,2,11),[1,-3],
  "Check the heights at both ends. A positive step can give a negative rise.","The heights are ~1+2+3=6~ and 3.",
  "The changes are ~0-(-1)=1~ and ~3-6=-3~.","ordered");
ask("Distinguish a height from a rise","On ~y=3x-4~ the input goes from 1 to 3. Which number is ~\\delta y~?",move,start(1,3,12),6,
  "Use the two heights, including the negative one.","At the start ~y=-1~ and at the end ~y=5~.",
  "The change is ~5-(-1)=6~.");
ask("Read the symbol correctly","A curve has height 5 at ~x=3~ and height 4.25 at ~x=2.75~. Which pair gives the two changes for this move?",move,start(3,3,4),"Horizontal −0.25, vertical −0.75",
  "Follow the horizontal step, then the vertical change.","The input moves left, so ~\\delta x=2.75-3=-0.25~.",
  "The height falls, so ~\\delta y=4.25-5=-0.75~.",
  ["Horizontal 0.25, vertical 0.75","Horizontal −0.25, vertical 4.25","Horizontal −0.25, vertical −0.75"]);
ask("A left step with a rise","On ~y=4-x^2~, start at ~x=2~ and use ~\\delta x=-1~. Give the vertical change and then the chord gradient.",move,start(2,4,2),[3,-3],
  "A rise is positive even if you travelled left.","The heights are 0 and 3. Thus ~\\delta y=3~.",
  "The ratio ~\\frac{\\delta y}{\\delta x}=\\frac{3}{-1}=-3~.","ordered");

section("Separate a finite ratio from its limit",undefined,11,[6,8,9],
  "For ~\\delta x\\ne0~, the chord gradient is ~\\frac{\\delta y}{\\delta x}~. The arrow in ~\\delta x\\to0~ means that the step approaches zero. When the ratios approach one finite value from both sides, we write that value as ~\\frac{\\mathrm dy}{\\mathrm dx}~ at this input.",
  ["Read down the columns","For ~y=x^2+x~ at ~x=1~, a step of 0.1 gives ratio 3.1 and a step of −0.1 gives 2.9. Steps of 0.01 and −0.01 give 3.01 and 2.99. These readings suggest the tangent gradient 3."]);
ask("Estimate before checking","For ~y=x^2-2x+3~ at ~x=3~, the chord ratios are 3.9, 3.99 from the left and 4.1, 4.01 from the right. Estimate ~\\frac{\\mathrm dy}{\\mathrm dx}~ as a whole number.",shrink,start(3,2,3),4,
  "Find the value approached by both columns.","The short left chords approach 4 from below. The short right chords approach 4 from above.",
  "The estimate is 4, agreeing with ~2x-2~ at 3.");
ask("Compute the finite ratio","On ~y=x^3~, take ~x=1~ and ~\\delta x=0.1~. Find ~\\frac{\\delta y}{\\delta x}~ exactly.",shrink,start(1,5,3),"331/100",
  "Keep all the digits of the new height.","The vertical change is ~1.1^3-1=0.331~.",
  "Divide by 0.1 to obtain 3.31. This is the chord reading.");
ask("Keep the limit distinct","For ~y=x^3~ at ~x=1~, a chord ratio is 3.31 for a step of 0.1. The ratios approach 3 as ~\\delta x\\to0~. Which number gives the tangent gradient?",shrink,start(1,5,5),3,
  "Which value describes what happens as the step shrinks?","The value 3.31 belongs to one pair of distinct points.",
  "The limiting value is 3, so ~\\frac{\\mathrm dy}{\\mathrm dx}=3~ there.");
ask("Explain the arrow","Which statements correctly describe ~\\delta x\\to0~ in a chord calculation? Select all that apply.",shrink,start(-1,1,4),"Steps can approach from either side.|Each quotient uses a non-zero step.",
  "Compare the limit with an individual measurement.","A step can be positive or negative. In a quotient it cannot be zero.",
  "The arrow describes the process of getting arbitrarily close to zero.",
  ["Steps can approach from either side.","The original input must approach zero.","Each quotient uses a non-zero step.","The limiting gradient must be zero."]);
ask("Identify an exact reading","For ~y=3x-4~, which non-zero steps give a chord gradient equal to the tangent gradient?",shrink,start(-2,3,0),"Every non-zero step",
  "How does the height change when the input increases by an arbitrary amount?","The change is ~\\delta y=3\\delta x~. Division by any non-zero step gives 3.",
  "The ratio is constant and its limiting value is also 3.",
  ["Only positive steps","Only steps smaller than one","Every non-zero step"]);

section("Translate between two notations",undefined,10,[11,12,14],
  "If ~y=f(x)~, write ~f'(x)~ or ~\\frac{\\mathrm dy}{\\mathrm dx}~ for the same gradient function. The instruction ~\\frac{\\mathrm d}{\\mathrm dx}~ means differentiate with respect to x. Find the function first. Then put in the requested input.",
  ["Keep the input visible","For ~y=f(x)=x^2-2x+3~, the gradient function is ~f'(x)=2x-2~. At ~x=-1~, the height is ~f(-1)=6~ and the value of ~\\frac{\\mathrm dy}{\\mathrm dx}~ is ~f'(-1)=-4~."]);
ask("Switch labels","For ~y=f(x)~ you are given ~f'(x)=2x+1~. Find ~\\frac{\\mathrm dy}{\\mathrm dx}~ at ~x=-2~.",dial,start(-2,1,1,0),-3,
  "The change of notation does not change the function.","Both labels mean the tangent gradient.",
  "Substitution gives ~2(-2)+1=-3~.");
ask("Keep two outputs separate","Let ~y=f(x)=4-x^2~ with ~f'(x)=-2x~. Give ~f(-1)~ followed by ~f'(-1)~.",dial,start(-1,4,0,0),[3,2],
  "Use the original rule for the first output and the derivative for the second.","The height is ~4-(-1)^2=3~.",
  "The gradient is ~-2(-1)=2~.","ordered");
ask("Evaluate after differentiating","For ~y=x^3-3x~, the derivative is ~3x^2-3~. Find the value of ~\\frac{\\mathrm d}{\\mathrm dx}(x^3-3x)~ at ~x=-2~.",dial,start(-2,6,1,1),9,
  "The operator asks for the derivative before evaluation.","The gradient function is ~3x^2-3~.",
  "Its value at ~-2~ is ~3(-2)^2-3=9~.");
ask("Diagnose a zero answer","A learner needs ~f'(2)~ for ~f(x)=x^2+x~. They replace x by 2, get 6 and differentiate 6 to get zero. What should they do?",dial,start(2,1,0,1),"Differentiate the rule, then substitute 2.",
  "Which expression still shows how the height changes?","Evaluating first gives a constant and removes all variation with x.",
  "Use ~f'(x)=2x+1~ before substituting. The result is ~f'(2)=5~.",
  ["Differentiate the rule, then substitute 2.","Square the height at 2.","Use 6 as the gradient."]);
ask("Find an input from a derivative","For ~f(x)=2x^2+3x-2~, the derivative is ~4x+3~. Solve ~f'(a)=-5~ for a.",dial,start(-2,7,1,0),-2,
  "The prime specifies which equation to solve.","Use ~4a+3=-5~. Subtract 3 from each side.",
  "Then ~4a=-8~ and ~a=-2~.");

section("Differentiate the gradient function",undefined,11,[16,17,19,21],
  "The first derivative tells you how y changes with x. The second tells you how that gradient changes with x. Write ~f''(x)~ or ~\\frac{\\mathrm d^2 y}{\\mathrm dx^2}~. The latter means ~\\frac{\\mathrm d}{\\mathrm dx}\\left(\\frac{\\mathrm dy}{\\mathrm dx}\\right)~. Measure a slope on the graph of the first derivative.",
  ["When a gradient decreases","For ~y=4-x^2~, the gradient graph is the straight line ~y=-2x~. When x increases by 1, its height falls by 2. Its slope is −2, so the original curve has second derivative −2 at every input."]);
ask("Read a gradient graph","A function has ~f'(x)=4x+3~. Find ~f''(2)~.",again,start(2,7,11),4,
  "What is the gradient of the line giving the first derivative?","On this line the heights at 2 and 3 are 11 and 15.",
  "The rise per unit is 4. Therefore ~f''(2)=4~.");
ask("Follow a negative step","The gradient function of a curve is ~-4x+4~. Move from ~x=1~ to ~x=0~. Give the change in gradient and then the second derivative.",again,start(1,8,2),[4,-4],
  "Subtract the two gradient readings in the order of travel.","The first derivative changes from 0 to 4, a change of 4.",
  "Dividing by ~-1~ gives ~-4~. The gradient graph is straight, so this is its exact slope.","ordered");
ask("A constant gradient","For ~y=3x-4~, what is ~\\frac{\\mathrm d^2 y}{\\mathrm dx^2}~?",again,start(-2,3,11),0,
  "Sketch the graph of the first derivative.","The first derivative is 3 for every input.",
  "Its graph is horizontal. The second derivative is 0.");
ask("A curve as the gradient graph","At ~x=2~, the first derivative ~3x^2~ has a chord gradient of 12.3 for a step of 0.1. Its tangent gradient is ~6x~. Find the second derivative of the original function at 2.",again,start(2,5,8),12,
  "Read the tangent to the first derivative graph.","The chord uses two inputs. The second derivative is the local gradient of this graph.",
  "The required value is ~6(2)=12~.");
ask("Keep track of the operator","If ~f'(x)=3x^2-3~ and ~f''(x)=6x~, evaluate ~\\frac{\\mathrm d}{\\mathrm dx}\\big(f'(x)\\big)~ at ~x=-1~.",again,start(-1,6,7),-6,
  "One differentiation has already been applied.","Applying the operator to ~f'(x)~ gives ~f''(x)~.",
  "At ~x=-1~ this is ~6(-1)=-6~.");
ask("Use a small interval","A gradient graph has values −1 and 0 at ~x=-1~ and ~x=-0.5~. It is a straight line. Find the second derivative.",again,start(-1,1,10),2,
  "Use the step between the inputs rather than assuming a unit step.","The increase in gradient is ~0-(-1)=1~ in a horizontal step of 0.5.",
  "The slope is ~\\frac{1}{0.5}=2~ at every point on the line.");

section("Distinguish the second derivative from a square",undefined,12,[22,23,25,26],
  "In ~\\frac{\\mathrm d^2y}{\\mathrm dx^2}~, the two small 2s record two differentiations. Brackets in ~\\left(\\frac{\\mathrm dy}{\\mathrm dx}\\right)^2~ tell you to square the first derivative. Compare the results at several inputs before accepting a proposed identity.",
  ["One input, two operations","For ~y=x^2+x~ the first derivative is ~2x+1~. At 1, its square is ~3^2=9~. The slope of the line ~y=2x+1~ is 2, giving second derivative 2."]);
ask("Do both calculations","For ~y=4-x^2~, use ~y'=-2x~ and ~y''=-2~. At ~x=2~ give the second derivative followed by the square of the first derivative.",compare,start(2,4),[-2,16],
  "Use the second derivative directly. Square the first derivative only for the second entry.","The second derivative stays at ~-2~.",
  "The first derivative is ~-4~, so its square is 16.","ordered");
ask("Use a sign check","At a certain point, ~f''(x)=-4~. Could the square of the real number ~f'(x)~ equal this value?",compare,start(1,8),"No, a real square is non-negative.",
  "Can a real number multiplied by itself be negative?","The square of a real derivative is at least zero.",
  "The second derivative can be negative because it measures the change of the gradient.",
  ["Yes, when the first derivative is negative.","Yes, whenever the curve is falling.","No, a real square is non-negative."]);
ask("Match by chance","For ~f(x)=x^3~, use ~f'(x)=3x^2~ and ~f''(x)=6x~. At zero the two graphs of ~f''(x)~ and ~[f'(x)]^2~ meet. Give their heights at ~x=1~ in that order.",compare,start(1,5),[6,9],
  "An identity must hold for every input in its domain.","The second derivative gives ~6(1)=6~.",
  "The square gives ~[3(1)^2]^2=9~. Agreement at zero alone was insufficient.","ordered");
ask("Read a three-stage calculation","For ~f(x)=x^3-3x~, use ~f'(x)=3x^2-3~ and ~f''(x)=6x~. Give ~f(1)~, ~f'(1)~ and ~f''(1)~ in order.",dial,start(1,6,0,0),[-2,0,6],
  "Keep the same input in all three rules.","At 1 the height is ~1-3=-2~ and the gradient is ~3-3=0~.",
  "The change of gradient per unit of x at this point is ~6(1)=6~.","ordered");
ask("Recognise a fixed output","For ~f(x)=5~, select all the true statements.",dial,start(2,9,0,0),"Every chord has gradient zero.|The second derivative is zero.",
  "Trace the constant function through two differentiations.","A constant has no change in height. Its gradient function is identically zero.",
  "Differentiating that constant zero gives zero again.",
  ["Every chord has gradient zero.","The first derivative is 5.","The second derivative is zero.","The second derivative is 25."]);
ask("Extension · cancel safely","For ~y=x^2+x~, expanding the rise gives ~\\delta y=(2x+1)\\delta x+(\\delta x)^2~. For a non-zero step, by how much does the ratio exceed the tangent gradient at ~x=3~ when ~\\delta x=0.05~?",shrink,start(3,1,4),"1/20",
  "Divide both terms of the rise by the step before taking the limit.","The quotient is ~2x+1+\\delta x~. As ~\\delta x\\to0~ it approaches ~2x+1~.",
  "At 3 the ratio is 7.05 and the tangent gradient is 7. Their difference is 0.05.");

section("Exit check",undefined,6,[28,29,30],
  "Identify the operation before using any numbers. A finite step gives a change and a chord ratio. A prime asks for a local gradient, and a second prime asks how the gradient itself changes.",
  ["A quick translation","For ~y=-2x^2+4x+1~, ~\\frac{\\mathrm dy}{\\mathrm dx}=-4x+4~. At 1 the first derivative vanishes. The second derivative is still −4 because the gradient graph slopes downwards."]);
ask("Exit · divide in order","For ~y=x^2-2x+3~, move from ~x=2~ by ~\\delta x=-0.25~. Give ~\\delta y~ and then ~\\frac{\\delta y}{\\delta x}~.",move,start(2,2,4),["-7/16","7/4"],
  "Calculate the height at 1.75 and subtract the height at 2.","The change is ~2.5625-3=-0.4375~.",
  "The ratio is ~\\frac{-0.4375}{-0.25}=1.75~.","ordered");
ask("Exit · select the right rule","If ~f'(x)=3x^2-3~ and ~f''(x)=6x~, find ~\\frac{\\mathrm dy}{\\mathrm dx}~ for ~y=f(x)~ at ~x=3~.",dial,start(3,6,1,1),24,
  "Count how many times y has been differentiated.","Use the first derivative ~3x^2-3~.",
  "The value is ~3(3^2)-3=24~.");
ask("Exit · read a slope twice","The function ~y=f(x)~ has gradient function ~2x-2~. Find the value of ~\\frac{\\mathrm d}{\\mathrm dx}\\left(\\frac{\\mathrm dy}{\\mathrm dx}\\right)~ at ~x=3~.",again,start(3,2,2),2,
  "The expression asks for the slope of the gradient graph.","The line ~y=2x-2~ rises by 2 for each unit increase in x.",
  "The second derivative is 2 at every input, including 3.");

export const amDerivativeNotationDeck=assemble(additionalLessons[89],groups,cards,{model:dial,seed:start(1,6,0,0)},{
  hook:"A curve has height −2 and a horizontal tangent. How could another reading at the very same point be 6?",
  objective:"Read finite changes, a limiting gradient and a second derivative in both prime and differential notation.",
  success:"I can identify which graph to read, keep the input fixed and distinguish differentiating twice from squaring.",
  codes:"0606 · 14.2 · Derivative notation",
  homework:"For ~f(x)=x^2-2x+3~, start at 0 and take a step of 0.5. Find the two changes and their ratio. Give the tangent gradient at 0 using primes and d notation. Find where the square of the first derivative equals 4, and compare this with the second derivative.",
  examples,notes:[
    ["Step","Use final minus initial for each coordinate."],
    ["Ratio","Divide by the signed, non-zero step before considering a limit."],
    ["First derivative","Use the gradient of the original graph."],
    ["Second derivative","Use the gradient of the first derivative graph."],
    ["Square","Squaring a real first derivative cannot produce a negative value."]
  ]
});
