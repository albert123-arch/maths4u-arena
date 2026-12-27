import {advancedLessons} from "./public-advanced-lessons";
import type {P1TrigQuadraticsModel} from "./public-p1-trig-quadratics-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1TrigQuadraticsModel>();
const roots="p1RatioRoots",squares="p1BothSigns",mix="p1MixedSquares",scaled="p1ScaledAngle",audit="p1OriginalCheck";
const start=(...v:number[])=>[...v,0];


section("Separate the roots from the angles",undefined,9,[1,3,5],
  "Replace the repeated ratio with a single letter u. Solve the polynomial for u, then ask whether the chosen ratio can take each value. Sine and cosine are restricted to ~[-1,1]~. Tangent accepts every real level, although it has gaps in its domain. Finally, find the angles in the stated interval for each admissible level.",
  ["A root outside the range","Solve ~2\\sin^2 x-5\\sin x+2=0~ on ~0^\\circ\\le x<360^\\circ~. With ~u=\\sin x~ the equation is ~(2u-1)(u-2)=0~. Reject ~u=2~ because no sine is that large. The remaining value ~u=1/2~ gives 30° and 150°."]);
ask("Tag the admissible root","Let ~u=\\cos x~. The equation is ~2u^2-3u-2=0~. Find the only possible value of u.",
  roots,start(-1,4,1),"-1/2","Factor the quadratic, then inspect where its roots sit relative to the permitted strip.",
  "The factors are ~(2u+1)(u-2)~. Their zeros are ~-1/2~ and 2.",
  "Cosine cannot equal 2. The only admissible value is ~-1/2~. This is a ratio, so no angle unit is needed.");
ask("Two levels, three directions","Solve ~2\\sin^2 x+\\sin x-1=0~ for ~0^\\circ\\le x<360^\\circ~. Give all angles in degrees.",
  roots,start(-2,1,0),[30,150,270],"Factor in u. A level at the bottom of a sine curve gives one point in a complete turn.",
  "The polynomial is ~(2u-1)(u+1)~. Both roots ~1/2~ and ~-1~ lie in the sine range.",
  "The level ~1/2~ gives 30° and 150°. The level ~-1~ gives 270°. The complete set is 30°, 150° and 270°.");
ask("A repeated algebraic root","How many distinct angles satisfy ~4\\cos^2 x+4\\cos x+1=0~ on ~0\\le x<2\\pi~?",
  roots,start(-1,-1,1),2,"The polynomial is a perfect square. Count the corresponding points on the cosine graph.",
  "Write ~(2\\cos x+1)^2=0~. The repeated root gives just one level, ~\\cos x=-1/2~.",
  "Cosine reaches that value at ~2\\pi/3~ and ~4\\pi/3~. The number of distinct angles is two.");
ask("Change the trigonometric ratio","The polynomial ~(u-2)(u+1/2)=0~ is used on ~0^\\circ\\le x<360^\\circ~. Give the number of angles first for ~u=\\sin x~ and then for ~u=\\tan x~.",
  roots,start(4,-1,0),[2,4],"Change the function in the model. Does 2 have to be rejected for both functions?",
  "For sine only ~-1/2~ is available. It gives two angles. The other root 2 is impossible.",
  "Tangent can take both values. Each occurs once per half turn and the two sets are disjoint. This gives four angles.","ordered");
ask("Two real roots can both fail","Find the number of solutions of ~4\\cos^2 x+2\\cos x-12=0~ on ~0^\\circ\\le x<360^\\circ~.",
  roots,start(-4,3,1),0,"Divide by 2 and factor. Check both the upper and lower ends of the cosine range.",
  "The resulting polynomial is ~2u^2+u-6=(2u-3)(u+2)~ for ~u=\\cos x~.",
  "The roots are ~3/2~ and ~-2~. Both fall outside ~[-1,1]~, so the number of angles is zero.");

section("Recover both signs",undefined,10,[6,7,9,10],
  "If ~u^2=m~ with ~m>0~, consider ~u=\\sqrt m~ and ~u=-\\sqrt m~. When m is zero there is only one root, and a negative m gives no real roots. Test the range of the ratio and use the full interval. Keep exact values until a decimal is requested.",
  ["Four intersections in radians","For ~\\cos^2 x=1/2~ on ~0\\le x<2\\pi~, the levels are ~\\pm\\sqrt2/2~. Positive cosine gives ~\\pi/4~ and ~7\\pi/4~. Negative cosine adds ~3\\pi/4~ and ~5\\pi/4~. Both signs are necessary."]);
ask("Find the four sine angles","Solve ~4\\sin^2 x=3~ in degrees for ~0^\\circ\\le x<360^\\circ~.",
  squares,start(3,0,0),[60,120,240,300],"Divide by 4 before taking the two square roots.",
  "The possible levels are ~\\pm\\sqrt3/2~. The positive value gives 60° and 120°.",
  "The negative value gives 240° and 300°. All four values satisfy the squared equation.");
ask("Opposite tangent levels","Solve ~\\tan^2 x=1~ on ~0\\le x<2\\pi~. Give every coefficient k for ~x=k\\pi~.",
  squares,start(4,2,1),["1/4","3/4","5/4","7/4"],"Use the reference angle for a tangent of magnitude 1 and include both slopes.",
  "Tangent equals 1 at ~\\pi/4~ and ~5\\pi/4~. It equals ~-1~ at ~3\\pi/4~ and ~7\\pi/4~.",
  "The coefficients in increasing order are ~1/4,3/4,5/4,7/4~. None is a vertical asymptote.");
ask("Only one sign at zero","For ~0^\\circ\\le x<360^\\circ~, solve ~\\cos^2 x=0~ in degrees.",
  squares,start(0,1,0),[90,270],"Taking a square root of zero produces a single level.",
  "Cosine itself must equal 0. This happens when the radius is vertical.",
  "The two directions are 90° and 270°. There is no second level to add.");
ask("Beyond the unit strip","For ~0^\\circ\\le x<360^\\circ~, select every equation with exactly four solutions.",
  squares,start(5,0,0),"~\\tan^2 x=5/4~|~\\cos^2 x=1/4~","Predict the number of distinct levels and how many times each occurs.",
  "Sine squared cannot exceed 1. Cosine squared equal to 1 occurs only at 0° and 180°.",
  "Tangent can take both signs of ~\\sqrt5/2~, twice each. Cosine takes both signs of ~1/2~, also twice each. These two equations have four solutions.",
  ["~\\sin^2 x=5/4~","~\\tan^2 x=5/4~","~\\cos^2 x=1~","~\\cos^2 x=1/4~"]);
ask("Check an irrational level","Find the smallest positive solution in degrees of ~2\\tan^2 x=3~. Round to 2 decimal places.",
  squares,start(6,2,0),"50.77","Use the positive root on the first increasing tangent branch. Retain the square root in the calculator.",
  "The two levels are ~\\pm\\sqrt{3/2}~. The first positive intersection lies in quadrant I.",
  "The principal angle is ~\\tan^{-1}(\\sqrt{3/2})=50.76847\\ldots^\\circ~. This gives 50.77°. The negative level first occurs in quadrant II.","precision");

section("Replace the other square",undefined,10,[11,13,15],
  "When one term is a squared ratio and another is a different unsquared ratio, keep the unsquared one as u. Replace the other square by ~1-u^2~. Expand before collecting coefficients. Multiplying every term by −1 often makes the resulting quadratic easier to factor.",
  ["Choose the substitution first","Solve ~2\\cos^2 x+\\sin x-1=0~ on ~0^\\circ\\le x<360^\\circ~. With ~u=\\sin x~ we obtain ~2(1-u^2)+u-1=0~, hence ~(2u+1)(u-1)=0~. The roots ~-1/2~ and 1 give 210°, 330° and 90°."]);
ask("Keep the cosine term","For ~2\\sin^2 x-\\cos x-1=0~, put ~u=\\cos x~. Write the equation as ~2u^2+bu+c=0~. Give b, then c.",
  mix,start(1,1,0),[1,-1],"Replace sine squared, expand and make the leading coefficient positive.",
  "Substitution gives ~2(1-u^2)-u-1=0~. Collecting terms gives ~-2u^2-u+1=0~.",
  "Multiply by −1 to obtain ~2u^2+u-1=0~. Therefore ~b=1~ and ~c=-1~.","ordered");
ask("One valid cosine level","Solve ~2\\sin^2 x=3\\cos x~ for ~0^\\circ\\le x<360^\\circ~. Give the angles in degrees.",
  mix,start(4,1,0),[60,300],"Use a quadratic in cosine. One root fails the range test.",
  "With ~u=\\cos x~, rearrange ~2(1-u^2)=3u~ to get ~(2u-1)(u+2)=0~.",
  "Reject ~u=-2~. The root ~u=1/2~ gives 60° and 300°. Substitution gives ~3/2~ on each side.");
ask("Two routes to a sine equation","Solve ~\\cos^2 x+\\sin x=1~ on ~0^\\circ\\le x<360^\\circ~. Give all answers in degrees.",
  mix,start(3,0,0),[0,90,180],"Keep the zero root by factoring out sine without dividing.",
  "Substitute ~1-\\sin^2 x~ for cosine squared. After cancellation the equation is ~\\sin x(1-\\sin x)=0~.",
  "Sine equal to 0 gives 0° and 180°. Sine equal to 1 gives 90°. The upper endpoint 360° is excluded.");
ask("A tangent contact in the ratio graph","Find the only solution in degrees of ~\\sin^2 x-2\\cos x-2=0~ for ~0^\\circ\\le x<360^\\circ~.",
  mix,start(6,1,1),180,"The parabola touches the horizontal axis at a repeated root.",
  "Let ~u=\\cos x~. Rearrange ~1-u^2-2u-2=0~ to get ~(u+1)^2=0~.",
  "The single level is ~\\cos x=-1~. It occurs only at 180° on the given interval.");
ask("A non-standard angle","For ~0^\\circ\\le x<360^\\circ~, solve ~3\\cos^2 x-5\\sin x-1=0~. Give the larger angle in degrees to 2 decimal places.",
  mix,start(7,0,0),"160.53","Factor the quadratic in sine, then take the supplement of the first valid angle.",
  "With ~u=\\sin x~, the equation becomes ~3u^2+5u-2=(3u-1)(u+2)=0~. Reject ~-2~ and keep ~1/3~.",
  "The larger angle is ~180^\\circ-\\sin^{-1}(1/3)=160.528779\\ldots^\\circ~, giving 160.53°.","precision");

section("Solve the inside angles before undoing the input",undefined,11,[16,17,19,20],
  "With ~u=\\sin(bx+c)~ or ~u=\\cos(bx+c)~, the quadratic gives levels, not angles. Write down the interval for the inside angle. For each level collect every crossing in that interval. Then undo the change of input. Check original endpoints and remove any duplicate values.",
  ["A half turn in x","Solve ~4\\cos^2(2x)=1~ on ~0^\\circ\\le x<180^\\circ~. The input ~2x~ covers a full turn. Cosine equals ~1/2~ or ~-1/2~ at 60°, 120°, 240° and 300°. Halving gives 30°, 60°, 120° and 150°."]);
ask("Two different kinds of level","For ~u=\\sin(2x)~, solve ~2u^2+u-1=0~ on ~0^\\circ\\le x<180^\\circ~. Give all values of x in degrees.",
  scaled,start(0,2,0),[15,75,135],"Factor the polynomial. One level meets the graph twice and one touches it once.",
  "The roots of ~(2u-1)(u+1)=0~ are ~1/2~ and ~-1~. The angle ~2x~ runs from 0° up to but excluding 360°.",
  "The possible inputs are 30°, 150° and 270°. Divide each by 2 to get 15°, 75° and 135°.");
ask("Shift a squared cosine","Solve ~4\\cos^2(2x-30^\\circ)=1~ for ~0^\\circ\\le x<180^\\circ~. Give all answers in degrees.",
  scaled,start(-2,2,1),[45,75,135,165],"The inside angle runs from −30° up to but excluding 330°.",
  "Both signs of ~1/2~ are possible for the cosine. In the new interval they give 60°, 120°, 240° and 300°.",
  "Add 30° to each angle and halve. The answers are 45°, 75°, 135° and 165°.");
ask("Check which root is reached","Let ~u=\\sin(x+\\pi/6)~ for ~-\\pi/2\\le x<\\pi/2~. Which root of ~2u^2+u-1=0~ lies in the sine range but is never reached in this interval?",
  scaled,start(2,1,2),-1,"A possible sine value may occur outside the angle interval.",
  "The two levels are ~-1~ and ~1/2~. The inside angle runs from ~-\\pi/3~ up to but excluding ~2\\pi/3~.",
  "This interval contains ~\\pi/6~, where sine is ~1/2~. It contains no minimum of the sine curve, so ~-1~ is never reached.");
ask("Restore the radian coefficients","Solve ~4\\cos^2(2x)=1~ on ~-\\pi/2\\le x<\\pi/2~. Give all coefficients k in ~x=k\\pi~.",
  scaled,start(0,2,3),["-1/3","-1/6","1/6","1/3"],"Use both signs. The doubled input lies between −π and π.",
  "For ~-\\pi\\le2x<\\pi~, the angles giving cosine ~\\pm1/2~ are ~-2\\pi/3,-\\pi/3,\\pi/3,2\\pi/3~.",
  "Halve all four. The coefficients are ~-1/3,-1/6,1/6,1/3~.");
ask("Count before listing","How many distinct values of x solve ~4\\cos^2(3x)=1~ for ~0^\\circ\\le x<180^\\circ~?",
  scaled,start(0,3,1),6,"Count all occurrences of both cosine levels over one and a half turns.",
  "The input ~3x~ lies in ~[0^\\circ,540^\\circ)~. The values with cosine ~\\pm1/2~ are 60°, 120°, 240°, 300°, 420° and 480°.",
  "Dividing by 3 produces six different angles in the stated interval. The count is six.");

section("Check the original equation",undefined,14,[21,23,25,27],
  "Clearing a denominator can introduce a candidate that the original expression forbids. Squaring can introduce the opposite sign. Keep the original restrictions visible. Substitute every surviving ratio into the original equation before turning it into angles.",
  ["A forbidden numerator zero","For ~u=\\cos x~, solve ~\\dfrac{u^2-1}{u+1}=0~ on ~0^\\circ\\le x<360^\\circ~. The numerator vanishes at ~u=\\pm1~. The denominator excludes ~-1~. Hence ~\\cos x=1~ and the only included angle is 0°."]);
ask("One factor is forbidden","For ~u=\\sin x~, solve ~\\dfrac{u^2-1/4}{u-1/2}=0~ on ~0^\\circ\\le x<360^\\circ~. Give all angles in degrees.",
  audit,start(1,0,0),[210,330],"A zero of the denominator cannot make a valid solution, even if the numerator is zero.",
  "The numerator factors as ~(u-1/2)(u+1/2)~. Exclude ~u=1/2~ because of the denominator.",
  "The remaining level is ~\\sin x=-1/2~, giving 210° and 330°. At both points the denominator is −1.");
ask("The sign before squaring","A student squares ~\\cos x=-1/2~ and obtains four angles on ~0^\\circ\\le x<360^\\circ~. Which two must be rejected? Give the angles in degrees.",
  audit,start(-1,1,1),[60,300],"Evaluate the original unsquared cosine at each candidate.",
  "The squared equation gives cosine equal to ~\\pm1/2~ at 60°, 120°, 240° and 300°.",
  "The original equation needs a negative value. At 60° and 300° cosine is positive, so reject these two.");
ask("An apparent root at zero","For ~u=\\tan x~, how many solutions does ~u^2/u=0~ have on ~0^\\circ\\le x<360^\\circ~?",
  audit,start(0,2,0),0,"State the denominator condition before simplifying.",
  "Tangent must exist and ~u\\ne0~. Where the quotient is defined, ~u^2/u=u~.",
  "The equation then asks for ~u=0~, which contradicts the restriction. There are no solutions.");
ask("Which statement survives a check?","For ~u=\\sin x~, the equation ~\\dfrac{u^2-1}{u-1}=0~ is considered on ~0^\\circ\\le x<360^\\circ~. Select every true statement.",
  audit,start(2,0,0),"The numerator has two real roots.|The denominator excludes 90°.|The only solution is 270°.",
  "A numerator root can still fail the original equation.",
  "The roots of the numerator are ~u=1~ and ~u=-1~. The denominator vanishes at ~u=1~, reached at 90°.",
  "The only accepted value is ~u=-1~, reached at 270°. At that angle the denominator is −2.",
  ["The numerator has two real roots.","The denominator excludes 90°.","Both 90° and 270° solve the equation.","The only solution is 270°."]);
ask("Tangent with a removed level","Let ~u=\\tan x~. Solve ~\\dfrac{u^2-1}{u+1}=0~ on ~0^\\circ\\le x<360^\\circ~. Give every angle in degrees.",
  audit,start(-2,2,0),[45,225],"Record the forbidden tangent level as well as the points where tangent does not exist.",
  "The numerator needs ~u=1~ or ~u=-1~. Exclude ~-1~. The vertical angles 90° and 270° are outside the domain of tangent.",
  "Tangent equals 1 at 45° and 225°. Both keep the denominator non-zero.");
ask("A root that cannot be a ratio","For ~u=\\cos x~, solve ~\\dfrac{u^2-9/4}{u-3/2}=0~ on ~0^\\circ\\le x<360^\\circ~. How many solutions are there?",
  audit,start(3,1,0),0,"Separate the denominator test from the range test.",
  "The numerator roots are ~\\pm3/2~. The denominator would exclude ~3/2~ in any case.",
  "The remaining value ~-3/2~ is outside the cosine range. The number of solutions is zero.");
ask("A square root carries a sign","For ~0^\\circ\\le x<360^\\circ~, solve ~\\sqrt{1-\\cos^2 x}=\\sin x~. Which description is exact?",
  audit,start(1,0,1),"~0^\\circ\\le x\\le180^\\circ~","The square root returns a non-negative number. Try sine equal to −1/2 in the model. The squared equation accepts it, but a positive square root cannot equal it.",
  "The left side equals ~\\sqrt{\\sin^2 x}=|\\sin x|~. Squaring both sides gives an identity but removes the sign condition.",
  "Equality requires ~\\sin x\\ge0~. In this interval that holds from 0° through 180° inclusive.",
  ["Every angle in the given interval","~0^\\circ<x<180^\\circ~","~0^\\circ\\le x\\le180^\\circ~","~180^\\circ\\le x<360^\\circ~"]);

section("Exit check",undefined,6,[28,29,30],
  "Report angles only after solving for the ratio, checking the original restrictions and searching the entire inside-angle interval. When an algebraic root is repeated, count the distinct angle solutions.",
  ["Two rejected levels","For ~2\\sin^2 x=5~, the two algebraic values of sine would be ~\\pm\\sqrt{5/2}~. Both magnitudes exceed 1. The equation has no real angle solution, regardless of the interval."]);
ask("A final cosine quadratic","Solve ~2\\cos^2 x-\\cos x-1=0~ on ~0^\\circ\\le x<360^\\circ~. Give all angles in degrees.",
  roots,start(-1,2,1),[0,120,240],"Factor in cosine. Check the included endpoint at zero.",
  "With ~u=\\cos x~, the factors are ~(2u+1)(u-1)~. Thus cosine equals ~-1/2~ or 1.",
  "The first level gives 120° and 240°. The second gives 0° only because 360° is excluded. The set is 0°, 120° and 240°.");
ask("Return to one ratio","Find every angle in degrees satisfying ~2\\cos^2 x=3\\sin x~ on ~0^\\circ\\le x<360^\\circ~.",
  mix,start(4,0,0),[30,150],"Replace cosine squared by one minus sine squared.",
  "With ~u=\\sin x~, the equation becomes ~2u^2+3u-2=0~. The factors give ~u=1/2~ or ~u=-2~.",
  "Discard ~-2~ because it is outside the sine range. The solutions are 30° and 150°.");
ask("Check a displaced input","For ~u=\\sin(2x+60^\\circ)~, solve ~2u^2+u-1=0~ on ~0^\\circ\\le x<180^\\circ~. Give all x in degrees.",
  scaled,start(4,2,0),[45,105,165],"The inside angle can exceed a complete turn. Keep the offset until all angles are listed.",
  "The roots are ~u=1/2~ and ~u=-1~. In ~[60^\\circ,420^\\circ)~, the matching angles are 150°, 390° and 270°.",
  "Subtract 60° and divide by 2. Sorting the results gives 45°, 105° and 165°. Each satisfies the original equation.");

export const p1TrigQuadraticsDeck=assemble(advancedLessons.find(l=>l.id==="p1TrigQuadratics")!,groups,cards,{model:roots,seed:start(-1,4,1)},{
  hook:"One quadratic has two different real roots. Can it produce no angles, two angles or four angles in a single turn? Move the roots and change the ratio.",
  objective:"Reduce trigonometric equations to quadratics, filter their roots and recover every valid angle in the requested interval.",
  success:"I can explain why the counts of algebraic roots, permitted ratio values and actual angles can all be different.",
  codes:"9709 P1 · 1.5 Trigonometry · Quadratic equations",
  homework:"Solve ~2\\sin^2 x-\\sin x-1=0~ on ~[0,2\\pi)~. Solve ~4\\sin^2(2x)=1~ for ~0^\\circ\\le x<180^\\circ~. For ~u=\\cos x~, solve ~(u^2-1/4)/(u+1/2)=0~ for ~0^\\circ\\le x<360^\\circ~.",
  examples,notes:[
    ["Substitute","Choose one ratio u. Replace the square of the other ratio with ~1-u^2~."],
    ["Solve","List all real polynomial roots. Count a repeated root as one level."],
    ["Filter","Check the range of the chosen ratio, any denominator and any original sign condition."],
    ["Search","Transform both endpoints, find every allowed inside angle and undo the input change."],
    ["Verify","Substitute the final answers in the original equation and discard duplicate angles."]
  ]
});
