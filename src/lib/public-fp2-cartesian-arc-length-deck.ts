import {advancedLessons} from "./public-advanced-lessons";
import type {FP2CartesianArcLengthModel} from "./public-fp2-cartesian-arc-length-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2CartesianArcLengthModel>();
const a="fp2CartesianArcLengthLine",b="fp2CartesianArcLengthPower",c="fp2CartesianArcLengthChain",d="fp2CartesianArcLengthParabola",e="fp2CartesianArcLengthCircle";
const start=(...v:number[])=>[...v,0];

section("From chords to length",undefined,10,[1,2,4],
  "Over a short horizontal step ~\\Delta x>0~, the chord length is ~\\sqrt{(\\Delta x)^2+(\\Delta y)^2}=\\sqrt{1+(\\Delta y/\\Delta x)^2}\\,\\Delta x~. For a smooth curve, refine the partition. The chord sums approach ~L=\\int_a^b\\sqrt{1+(dy/dx)^2}\\,dx~. Length is always at least the distance between endpoints.",
  ["A straight-line check","On ~y=3x/4~ from ~x=-4~ to ~x=4~, the length factor is ~\\sqrt{1+9/16}=5/4~. Therefore ~L=8(5/4)=10~. The endpoints differ by 8 horizontally and 6 vertically, so a single chord already gives 10."]);
ask("Measure a single chord","The coordinates of a chord change by ~12~ horizontally and ~-5~ vertically. Find the length.",
  a,start(1,0),13,"Use the displacement in each coordinate.",
  "The square of the length is ~12^2+(-5)^2=169~.",
  "The positive square root gives 13 units.");
ask("Convert a gradient to a length factor","At a point with ~dy/dx=-3/4~, determine ~ds/dx~ for increasing x.",
  a,start(3,0),"5/4","A negative slope still gives a positive distance.",
  "The length factor is ~\\sqrt{1+(-3/4)^2}~.",
  "This simplifies to ~\\sqrt{25/16}=5/4~.");
ask("Reflect a graph","How does replacing ~y=f(x)~ by ~y=-f(x)~ affect length over the same interval?",
  a,start(4,1),"It leaves the length unchanged","Compare the squared gradients.",
  "The new derivative is ~-f'(x)~.",
  "Squaring gives the same integrand ~\\sqrt{1+(f'(x))^2}~ throughout.",["It negates the length","It leaves the length unchanged","It doubles the length","It changes the length only on decreasing sections"]);
ask("An offset line","Find the length of ~y=7-5x/12~ between ~x=-2~ and ~x=4~.",
  a,start(2,1),"13/2","The intercept does not enter the gradient.",
  "Here ~ds/dx=\\sqrt{1+25/144}=13/12~.",
  "Multiply by the width 6 to obtain ~13/2~.");
ask("Question a proposed value","A smooth graph joins ~(1,2)~ to ~(7,10)~. Which proposed arc length is impossible?",
  a,start(6,0),"9","Compare with the direct distance.",
  "The chord length is ~\\sqrt{6^2+8^2}=10~.",
  "An arc cannot be shorter than its chord. A length of 9 is impossible.",["9","10","11","14"]);

section("Choose x or y",undefined,10,[6,7,9,10],
  "When ~x=g(y)~ is simpler, use ~L=\\int_c^d\\sqrt{1+(dx/dy)^2}\\,dy~ with increasing y bounds. Do not combine the derivative from one form with bounds from the other. Look for powers whose derivatives square neatly.",
  ["A linear expression inside the root","On ~y=\\frac23x^{3/2}~ for ~0\\le x\\le3~, ~y'=\\sqrt{x}~. Thus ~L=\\int_0^3\\sqrt{1+x}\\,dx=[\\frac23(1+x)^{3/2}]_0^3=14/3~. Exchanging x and y gives the same calculation in y."]);
ask("Square after differentiating","For ~y=\\frac43x^{3/2}~ with ~x\\ge0~, write ~1+(y')^2=1+kx~. Determine k.",
  b,start(1,0),4,"Apply the power rule before squaring.",
  "The derivative is ~2\\sqrt{x}~.",
  "Its square is ~4x~, giving ~k=4~.");
ask("A direct substitution","Find the length of ~y=\\frac43x^{3/2}~ on ~0\\le x\\le2~.",
  b,start(3,0),"13/3","The squared slope is ~4x~.",
  "With ~u=1+4x~, the length is ~\\frac14\\int_1^9\\sqrt u\\,du~.",
  "Hence ~L=(27-1)/6=13/3~.");
ask("A curve given sideways","Find the length of ~x=5-\\frac23y^{3/2}~ from ~y=0~ to ~y=8~.",
  b,start(2,1),"52/3","Differentiate with respect to y.",
  "Here ~dx/dy=-\\sqrt y~, so ~L=\\int_0^8\\sqrt{1+y}\\,dy~.",
  "The primitive gives ~\\frac23(27-1)=52/3~.");
ask("A variable upper bound","For ~y=\\frac23 x^{3/2}~, the length from zero to ~x=b>0~ is ~14/3~. Find b.",
  b,start(5,1),3,"Write the length as a function of the upper bound.",
  "The equation is ~\\frac23[(1+b)^{3/2}-1]=14/3~.",
  "Thus ~(1+b)^{3/2}=8~ and ~1+b=4~, so ~b=3~.");
ask("Shift the interval","Find the length of ~y=\\frac23(x-1)^{3/2}~ from ~x=4~ to ~x=9~.",
  b,start(6,0),"38/3","Check what happens to the added one inside the length factor.",
  "The squared derivative is ~x-1~, giving ~ds/dx=\\sqrt x~.",
  "The length is ~\\frac23(27-8)=38/3~.");

section("Recognise a positive square",undefined,11,[11,12,14,15],
  "For ~y=a\\cosh(x/a)~ with ~a>0~, the derivative is ~\\sinh(x/a)~. Thus ~1+(y')^2=\\cosh^2(x/a)~. The square root equals ~\\cosh(x/a)~ because hyperbolic cosine is positive. A vertical translation leaves this calculation unchanged.",
  ["Symmetry of the profile","For ~y=2\\cosh(x/2)-2~ from ~x=-2~ to ~x=2~, integrate ~\\cosh(x/2)~. Evaluating ~2\\sinh(x/2)~ at both endpoints gives ~4\\sinh1~. The direct endpoint separation is only 4."]);
ask("Choose the length factor","For ~y=\\cosh x-1~, which is ~ds/dx~ for increasing x?",
  c,start(1,0),"~\\cosh x~","Use a hyperbolic identity before taking a root.",
  "The derivative is ~\\sinh x~. Then ~1+\\sinh^2x=\\cosh^2x~.",
  "The positive square root is ~\\cosh x~.",["~\\sinh x~","~\\lvert\\sinh x\\rvert~","~\\cosh x~","~\\cosh^2x~"]);
ask("An exact length on one side","Find the arc length of ~y=\\cosh x~ between ~x=0~ and ~x=\\ln3~.",
  c,start(2,0),"4/3","Integrate the positive length factor.",
  "We get ~[\\sinh x]_0^{\\ln3}~.",
  "The result is ~(3-1/3)/2=4/3~.");
ask("A compressed argument","Find the length of ~y=2\\cosh(x/2)+7~ from ~x=0~ to ~x=2\\ln2~.",
  c,start(3,1),"3/2","The prefactor cancels the inner rate in the derivative.",
  "We have ~y'=\\sinh(x/2)~, so ~ds/dx=\\cosh(x/2)~.",
  "The length is ~[2\\sinh(x/2)]_0^{2\\ln2}=2(3/4)=3/2~.");
ask("Use symmetry exactly once","For ~y=3\\cosh(x/3)~, find the length between ~x=-3\\ln2~ and ~x=3\\ln2~.",
  c,start(4,1),"9/2","The length factor is even.",
  "Integrating ~\\cosh(x/3)~ over the positive half gives ~3\\sinh(\\ln2)=9/4~.",
  "Double the half length to obtain ~9/2~.");
ask("Recover a scale","For ~y=a\\cosh(x/a)~ with ~a>0~, the length from zero to ~a\\ln3~ is 8. Find a.",
  c,start(6,0),6,"Use the endpoint where the inner argument simplifies.",
  "The primitive of the length factor is ~a\\sinh(x/a)~.",
  "Thus ~a\\sinh(\\ln3)=4a/3=8~, giving ~a=6~.");

section("Use a hyperbolic substitution",undefined,10,[16,17,19],
  "A quadratic graph often gives a length integral involving ~\\sqrt{1+x^2}~. Set ~x=\\sinh u~. Then the root and the differential each contribute a positive hyperbolic cosine. Integrate the square by a double-angle identity.",
  ["Exact length of a parabola","For ~y=x^2/2~ from zero to ~3/4~, use ~x=\\sinh u~ with upper limit ~\\ln2~. The length is ~\\int_0^{\\ln2}\\cosh^2u\\,du=[u/2+\\sinh(2u)/4]_0^{\\ln2}=\\frac12\\ln2+15/32~."]);
ask("Check the transformed integrand","For ~y=x^2/2~ and ~x=\\sinh u~, which expression multiplies ~du~ in the arc length integral?",
  d,start(1,0),"~\\cosh^2u~","Include both the original radical and the differential.",
  "Here ~ds=\\sqrt{1+x^2}\\,dx~.",
  "The root is ~\\cosh u~ and ~dx=\\cosh u\\,du~, giving ~\\cosh^2u\\,du~.",["~\\sinh^2u~","~\\cosh^2u~","~\\cosh u~","~1~"]);
ask("Calculate another exact length","For ~y=x^2/2~ from zero to ~4/3~, write the length as ~A+B\\ln3~. Give rational ~A,B~.",
  d,start(2,0),["10/9","1/2"],"The upper hyperbolic input is ~\\ln3~.",
  "Use ~x=\\sinh u~ to obtain ~[u/2+\\sinh(2u)/4]_0^{\\ln3}~.",
  "Since ~\\sinh(\\ln9)=40/9~, the answer is ~10/9+\\frac12\\ln3~.","ordered");
ask("Scale the substitution","For ~y=x^2/4~ use ~x=2\\sinh u~. Find k in ~ds=k\\cosh^2u\\,du~ for increasing u.",
  d,start(3,1),2,"Compute ~dy/dx~ before substituting.",
  "The gradient is ~x/2=\\sinh u~, so the length factor is ~\\cosh u~.",
  "The differential is ~2\\cosh u\\,du~, giving ~k=2~.");
ask("Evaluate the flatter arc","For ~y=x^2/4~ from zero to ~3/2~, write the length as ~A+B\\ln2~. Give rational ~A,B~.",
  d,start(4,1),["15/16",1],"Use the scaled substitution ~x=2\\sinh u~.",
  "The bounds become 0 and ~\\ln2~. The integral is ~2\\int_0^{\\ln2}\\cosh^2u\\,du~.",
  "The result is ~\\ln2+\\sinh(\\ln4)/2=\\ln2+15/16~.","ordered");
ask("Spot an incorrect shortcut","A student uses ~\\sqrt{1+x^2}=1+x~ for ~x>0~ in a length calculation. How does this affect the result?",
  d,start(6,0),"It overestimates length","Square both positive expressions.",
  "For ~x>0~, ~(1+x)^2=1+2x+x^2>1+x^2~.",
  "The proposed integrand is strictly larger. Over a positive interval of nonzero width the estimate is too large.",["It overestimates length","It underestimates length","It gives the same length","It depends on the positive endpoints"]);

section("Cross-check with geometry",undefined,12,[21,22,24,26],
  "For ~y=\\sqrt{r^2-x^2}~ inside the circle endpoints, ~y'=-x/\\sqrt{r^2-x^2}~ and ~ds/dx=r/\\sqrt{r^2-x^2}~. The primitive ~r\\sin^{-1}(x/r)~ gives radius times angle change. At a vertical tangent use a limit or a more convenient variable.",
  ["A symmetric circular arc","For radius 4 between ~x=-2~ and ~x=2~ on the upper branch, the angle changes from ~-\\pi/6~ to ~\\pi/6~ when measured from the vertical towards the right. The length is ~4\\pi/3~. Reflection across the x-axis preserves the length."]);
ask("Simplify the circular factor","For ~y=\\sqrt{25-x^2}~, write ~ds/dx=k/\\sqrt{25-x^2}~ on ~-5<x<5~. Find k.",
  e,start(1,0),5,"Combine the terms under the square root.",
  "We have ~1+(y')^2=1+x^2/(25-x^2)=25/(25-x^2)~.",
  "The positive square root supplies ~k=5~.");
ask("Use a known angle","For ~y=\\sqrt{36-x^2}~ from zero to 3, give k if the arc length is ~k\\pi~.",
  e,start(2,0),1,"Set ~r=6~ and evaluate the upper angle.",
  "The length is ~6[\\sin^{-1}(x/6)]_0^3~.",
  "This equals ~6(\\pi/6)=\\pi~, giving ~k=1~.");
ask("A lower semicircle","For ~y=-\\sqrt{16-x^2}~ from ~-2\\sqrt2~ to ~2\\sqrt2~, write the length as ~k\\pi~. Find k.",
  e,start(3,1),2,"Use the same squared slope as on the upper branch.",
  "The inverse sine inputs are ~-1/\\sqrt2~ and ~1/\\sqrt2~, so the angle change is ~\\pi/2~.",
  "Multiplying by radius 4 gives ~2\\pi~, hence ~k=2~.");
ask("A vertical endpoint","For ~y=\\sqrt{9-x^2}~ from ~x=0~ to ~x=3~, write the limiting arc length as ~k\\pi~. Find k.",
  e,start(4,0),"3/2","First integrate only to ~b<3~.",
  "The length is ~3\\sin^{-1}(b/3)~. As ~b~ approaches 3 from below the angle tends to ~\\pi/2~.",
  "The limiting length is ~3\\pi/2~, finite despite the vertical endpoint.");
ask("Compare with a chord","A circle has radius 5. The smaller arc subtends ~\\pi/3~ radians at its centre. Find the length of its chord.",
  e,start(5,0),5,"Use the isosceles triangle made by two radii.",
  "The chord length is ~2r\\sin(\\theta/2)~.",
  "This gives ~10\\sin(\\pi/6)=5~, smaller than the arc length ~5\\pi/3~.");
ask("Refine the partition","If every chord of a polygonal approximation is split by adding an intermediate point on the curve, what happens to the sum of lengths?",
  e,start(6,1),"It cannot decrease","Use the triangle inequality for each chord.",
  "Two new segments together have length at least that of the segment they replace.",
  "Adding these inequalities shows that the refined sum cannot decrease. Equality is possible along a straight line.",["It must decrease","It cannot decrease","It must double","It becomes exact"]);
ask("One more perfect square","For ~y=-\\ln(\\cos x)~ on ~[0,\\pi/4]~, the length is ~\\ln(1+\\sqrt k)~. Find k.",
  e,start(8,0),2,"Differentiate the logarithm and use ~1+\\tan^2 x~.",
  "The length factor is ~\\sec x~ since cosine is positive.",
  "The primitive ~\\ln(\\sec x+\\tan x)~ gives ~\\ln(\\sqrt2+1)~, so ~k=2~.");

section("Exit check",undefined,7,[28,29,30],
  "Identify the independent variable, choose increasing bounds, simplify a positive square root and confirm the result against the chord or a second method.",
  ["An exact square by design","For ~x>0~, take ~y=x^2/4-\\frac12\\ln x~. The gradient is ~x/2-1/(2x)~. Adding 1 to its square gives ~(x/2+1/(2x))^2~, hence the length factor is ~x/2+1/(2x)~."]);
ask("Exit · use the other coordinate","Find the length of ~x=\\frac43y^{3/2}+2~ as y runs from zero to ~3/4~.",
  b,start(3,1),"7/6","Integrate with respect to y.",
  "The factor is ~\\sqrt{1+4y}~, giving primitive ~(1+4y)^{3/2}/6~.",
  "The endpoint difference is ~(8-1)/6=7/6~.");
ask("Exit · a shifted profile","Find the length of ~y=\\cosh(x-1)+3~ from ~x=1~ to ~x=1+\\ln5~.",
  c,start(4,0),"12/5","The vertical shift leaves the slope unchanged.",
  "The positive length factor is ~\\cosh(x-1)~.",
  "The result is ~\\sinh(\\ln5)=(5-1/5)/2=12/5~.");
ask("Exit · a constructed square","For ~y=x^2/4-\\frac12\\ln x~ from 1 to 2, write the arc length as ~A+B\\ln2~. Give rational ~A,B~.",
  d,start(2,0),["3/4","1/2"],"Use the positive component of the squared length factor.",
  "Integrate ~x/2+1/(2x)~ to obtain ~x^2/4+\\frac12\\ln x~.",
  "The difference is ~1-1/4+\\frac12\\ln2=3/4+\\frac12\\ln2~.","ordered");

export const fp2CartesianArcLengthDeck=assemble(advancedLessons.find(l=>l.id==="fp2CartesianArcLength")!,groups,cards,{model:a,seed:start(1,0)},{
  hook:"How can straight segments give increasingly accurate measurements of a curved path?",
  objective:"Build a Cartesian arc length from chords, choose the independent variable and integrate the positive length factor exactly.",
  success:"I can justify my length element and verify the answer by a geometric or numerical comparison.",
  codes:"9231 Further Pure Mathematics 2 · 2.4 Integration · Cartesian arc length",
  homework:"Find the length of ~y=\\frac23x^{3/2}~ from 3 to 8. Integrate the length factor for ~y=3\\cosh(x/3)~ from zero to ~3\\ln3~. Find the arc length of ~x=\\sqrt{49-y^2}~ from zero to ~7/2~.",
  examples,notes:[
    ["Chords","Refinement by adding curve points cannot shorten the chord sum."],
    ["Cartesian","~ds=\\sqrt{1+(dy/dx)^2}\\,dx~ for increasing x."],
    ["Sideways","Use ~ds=\\sqrt{1+(dx/dy)^2}\\,dy~ for increasing y."],
    ["Sign","~\\sqrt{v^2}=\\lvert v\\rvert~. Choose the sign on the given interval."],
    ["Geometry","Arc length is at least the distance between endpoints."]
  ]
});
