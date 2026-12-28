import {advancedLessons} from "./public-advanced-lessons";
import type {P3DoubleAnglesModel} from "./public-p3-double-angles-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3DoubleAnglesModel>();
const turn="p3TwiceTurn",square="p3TwiceSquares",slope="p3TwiceSlope",quad="p3TwiceQuadratic",factors="p3TwiceFactors";
const start=(...v:number[])=>[...v,0];


section("Double a direction",undefined,10,[1,3,5],
  "Put the same angle into both positions of the sine addition formula. This gives ~\\sin 2x=\\sin x\\cos x+\\cos x\\sin x=2\\sin x\\cos x~. The sign depends on both coordinates. Doubling an angle and doubling its sine are different operations.",
  ["A point below the horizontal axis","A unit vector points to ~(12/13,-5/13)~. Its direction is x. The vertical coordinate after doubling the angle is ~2(-5/13)(12/13)=-120/169~. The new point is still below the horizontal axis."]);
ask("Two equal products","Write ~\\sin(2u)=m\\sin u\\cos u~ as an identity. Find m.",
  turn,start(2,0),2,"Apply the addition formula with both angles equal to u.",
  "Expand ~\\sin(u+u)=\\sin u\\cos u+\\cos u\\sin u~.",
  "The products are identical, so the coefficient m is 2.");
ask("One factor is negative","For ~\\sin A=5/13~ with A in quadrant II, find ~\\sin2A~.",
  turn,start(10,1),"-120/169","Use the quadrant to determine the cosine.",
  "The magnitude of cosine is ~\\sqrt{1-25/169}=12/13~. In quadrant II cosine is negative.",
  "Substitute ~2(5/13)(-12/13)=-120/169~.");
ask("A third-quadrant point","A unit radius ends at ~(-7/25,-24/25)~. Find the sine of twice its direction angle.",
  turn,start(17,0),"336/625","Check the sign of the product before multiplying.",
  "Both coordinates are negative, giving a positive product.",
  "Double the product to get ~2(-7/25)(-24/25)=336/625~.");
ask("Recover the product","If ~\\sin2x=-7/10~, find ~\\sin x\\cos x~.",
  turn,start(9,0),"-7/20","Use the sine identity in reverse.",
  "Substitute the given value into ~2\\sin x\\cos x=-7/10~.",
  "Divide by 2 to find ~\\sin x\\cos x=-7/20~.");
ask("A less familiar angle","Evaluate ~8\\sin15^\\circ\\cos15^\\circ~ exactly.",
  turn,start(1,0),2,"Isolate a factor of two.",
  "The expression equals ~4\\sin30^\\circ~ by the double angle identity.",
  "Since ~\\sin30^\\circ=1/2~, the value is 2.");

section("Choose a cosine form",undefined,11,[6,7,9,10],
  "Cosine addition gives ~\\cos2x=\\cos^2x-\\sin^2x~. Replacing one square gives either ~1-2\\sin^2x~ or ~2\\cos^2x-1~. Choose the form containing the ratio you already know.",
  ["Keep just the known ratio","If ~\\sin x=-3/7~, use ~\\cos2x=1-2\\sin^2 x~. This gives ~1-18/49=31/49~ without choosing a sign for cosine."]);
ask("Read cosine from sine","Given ~\\sin x=2/5~, calculate ~\\cos2x~.",
  square,start(2,1),"17/25","Use the version containing only sine.",
  "The sine squared is ~4/25~. Double it to obtain ~8/25~.",
  "Subtract from one to get ~\\cos2x=17/25~.");
ask("A negative input cosine","Given ~\\cos u=-4/9~, find ~\\cos2u~.",
  square,start(8,2),"-49/81","Square the signed fraction before doubling it.",
  "Write ~\\cos2u=2\\cos^2u-1~.",
  "Substitution gives ~2(16/81)-1=(32-81)/81=-49/81~.");
ask("The difference of the squares","At one angle ~\\cos^2 x=7/12~. What is ~\\cos^2 x-\\sin^2 x~?",
  square,start(3,0),"1/6","The two squares add to one.",
  "The missing square is ~1-7/12=5/12~.",
  "The difference is ~7/12-5/12=2/12=1/6~.");
ask("Reverse a square reduction","If ~\\cos 2A=-3/8~, find ~\\sin^2 A~.",
  square,start(4,1),"11/16","Move the cosine term to the other side.",
  "From ~2\\sin^2 A=1-\\cos 2A~ obtain ~2\\sin^2 A=1+3/8=11/8~.",
  "Divide by two to get ~\\sin^2 A=11/16~.");
ask("Exact value at half an angle","Evaluate ~\\cos^2 15^\\circ-\\sin^2 15^\\circ~ in the form ~k\\sqrt3~. Find k.",
  square,start(1,0),"1/2","Identify a cosine at twice the angle.",
  "The difference equals ~\\cos30^\\circ~.",
  "Since ~\\cos30^\\circ=\\sqrt3/2~, the coefficient is ~1/2~.");

section("Check a tangent expansion",undefined,10,[11,12,13,14],
  "For a defined tangent t of x, ~\\tan 2x=2t/(1-t^2)~ provided ~t^2\\ne1~. If tangent of x itself is missing, evaluate the doubled angle directly. Where the quotient is valid, check its sign before simplifying.",
  ["An obtuse doubled angle","For an acute x with ~\\tan x=3/2~, the denominator is ~1-9/4=-5/4~. Thus ~\\tan2x=3/(-5/4)=-12/5~. Since ~x>45^\\circ~, the doubled angle is in quadrant II."]);
ask("Tangent of twice a shallow angle","Given ~\\tan A=1/3~, find ~\\tan2A~.",
  slope,start(1,1),"3/4","Compute the denominator exactly.",
  "The numerator is ~2/3~ and the denominator is ~1-1/9=8/9~.",
  "Their quotient is ~(2/3)(9/8)=3/4~.");
ask("Two negatives","If ~\\tan x=-5/2~, evaluate ~\\tan2x~.",
  slope,start(8,1),"20/21","The denominator involves a square.",
  "Use ~2\\tan x=-5~ and ~1-\\tan^2x=1-25/4=-21/4~.",
  "The quotient ~(-5)/(-21/4)=20/21~ is positive.");
ask("Doubled tangent poles","Which x in ~0^\\circ\\le x<180^\\circ~ make ~\\tan2x~ undefined? Give all in degrees.",
  slope,start(3,1),[45,135],"Find zeros of cosine of the doubled angle.",
  "The range is ~0^\\circ\\le2x<360^\\circ~. Cosine vanishes at 90 and 270 degrees.",
  "Halve both angles to get ~45^\\circ~ and ~135^\\circ~. At both, the double tangent denominator vanishes.");
ask("Input tangent missing","At ~x=270^\\circ~, what is the value of ~\\tan 2x~?",
  slope,start(18,1),0,"Work directly with the doubled angle.",
  "Tangent of x is undefined here, so the expansion in terms of ~\\tan x~ cannot be used.",
  "The doubled angle is ~540^\\circ~. This is three half turns, giving tangent zero.");
ask("Determine cosine using tangent","Given ~\\tan x=-3~, calculate ~\\cos2x~.",
  slope,start(5,0),"-4/5","Divide the difference of the squares by their sum.",
  "The sum of the squares is one. Divide numerator and denominator of ~(\\cos^2 x-\\sin^2 x)/(\\cos^2 x+\\sin^2 x)~ by ~\\cos^2x~.",
  "The result is ~(1-\\tan^2 x)/(1+\\tan^2 x)=(1-9)/(1+9)=-4/5~.");

section("Reduce to one ratio",undefined,10,[16,18,20],
  "If ~\\cos2x~ occurs beside ~\\sin x~, write the double angle in terms of sine squared. If it occurs beside ~\\cos x~, choose cosine squared. Solve the resulting polynomial, remove values outside ~[-1,1]~, and recover angles on the required interval.",
  ["Screen a quadratic","Solve ~\\cos2x=3\\cos x+1~ on ~0^\\circ\\le x<360^\\circ~. Set ~u=\\cos x~. Then ~2u^2-3u-2=0~, so ~(2u+1)(u-2)=0~. Reject 2 and use ~u=-1/2~, giving ~120^\\circ,240^\\circ~."]);
ask("Quadratic in sine","Solve ~\\cos2x=\\sin x~ in degrees for ~0^\\circ\\le x<360^\\circ~.",
  quad,start(5,0,1),[30,150,270],"Set u equal to sine and keep both branches.",
  "The equation ~1-2u^2=u~ gives ~2u^2+u-1=(2u-1)(u+1)=0~.",
  "Sine one half gives 30 and 150 degrees. Sine minus one gives 270 degrees. All three satisfy the original equation.");
ask("Quadratic in cosine","Solve ~\\cos2x=\\cos x~ in degrees on ~0^\\circ\\le x<360^\\circ~.",
  quad,start(-5,1,1),[0,120,240],"Write the left side using cosine squared.",
  "For ~u=\\cos x~, the equation becomes ~2u^2-u-1=(2u+1)(u-1)=0~.",
  "Cosine minus one half gives 120 and 240 degrees. Cosine one gives 0 degrees on this interval.");
ask("Do both roots survive?","For ~\\cos2x=2\\sin x~, how many distinct values of ~\\sin x~ are possible over all real x?",
  quad,start(4,0,2),1,"Test each root against the range of sine.",
  "Set ~u=\\sin x~. From ~2u^2+2u-1=0~ obtain ~u=(-1\\pm\\sqrt3)/2~.",
  "The smaller root is below ~-1~. The larger is between 0 and 1, leaving one possible sine value.");
ask("Negate the right side","Find every x in degrees on ~0^\\circ\\le x\\le180^\\circ~ satisfying ~\\cos2x=-\\cos x~.",
  quad,start(5,1,-1),[60,180],"Check the included right endpoint.",
  "Set ~u=\\cos x~ to obtain ~2u^2+u-1=(2u-1)(u+1)=0~.",
  "The values ~u=1/2,-1~ give ~60^\\circ,180^\\circ~. Both are in the closed interval.");
ask("Recover an angle in radians","On ~0\\le x\\le\\pi~, solve ~\\cos2x=-\\sin x~. Give the coefficient of ~\\pi~ in the solution.",
  quad,start(10,0,-1),"1/2","Sine is non-negative on the interval.",
  "Set ~u=\\sin x~. Then ~2u^2-u-1=(2u+1)(u-1)=0~.",
  "Reject ~-1/2~ on this interval. Sine one occurs at ~\\pi/2~, so the coefficient is ~1/2~.");

section("Keep the zero factor",undefined,12,[21,22,24,26],
  "For ~\\sin2x=k\\sin x~, collect terms to get ~\\sin x(2\\cos x-k)=0~. Cancelling sine would lose every solution where it vanishes. Try a similar factorisation with a cosine on the right. Check for repeated solutions.",
  ["A repeated root in the angle list","For ~\\sin2x=2\\sin x~, write ~2\\sin x(\\cos x-1)=0~. On ~0^\\circ\\le x<360^\\circ~, sine zero gives 0 and 180 degrees. Cosine one gives 0 again. List the two distinct solutions once each."]);
ask("A common sine","Solve ~\\sin2x=\\sin x~ in degrees for ~0^\\circ\\le x<360^\\circ~.",
  factors,start(4,0,1),[0,60,180,300],"Collect the terms and factorise before dividing.",
  "The equation becomes ~\\sin x(2\\cos x-1)=0~. The first factor gives 0 and 180 degrees.",
  "The second gives cosine one half, hence 60 and 300 degrees. The complete list is 0, 60, 180 and 300 degrees.");
ask("A common cosine","Solve ~\\sin2x=\\cos x~ in degrees on ~0^\\circ\\le x<360^\\circ~.",
  factors,start(6,1,1),[30,90,150,270],"Include the zeros of cosine.",
  "Write ~\\cos x(2\\sin x-1)=0~. Cosine zero gives 90 and 270 degrees.",
  "The remaining factor gives sine one half at 30 and 150 degrees. All four solve the original equation.");
ask("Count distinct roots","How many distinct solutions does ~\\sin2x=-2\\cos x~ have on ~0^\\circ\\le x<360^\\circ~?",
  factors,start(18,1,-2),2,"A solution can make both factors zero.",
  "The equation becomes ~2\\cos x(\\sin x+1)=0~. Cosine zero gives 90 and 270 degrees.",
  "Sine minus one occurs at 270 degrees, already included. The count is two.");
ask("Solve on a shorter interval","Find all x in degrees satisfying ~\\sin2x=-\\sin x~ for ~0^\\circ<x\\le180^\\circ~.",
  factors,start(8,0,-1),[120,180],"Check the excluded left endpoint.",
  "Use ~\\sin x(2\\cos x+1)=0~. Sine vanishes at 180 degrees in the given interval.",
  "The remaining condition ~\\cos x=-1/2~ gives 120 degrees here. The required angles are 120 and 180 degrees.");
ask("Find the missing angles","A solution of ~\\sin2x=-\\cos x~ was obtained by dividing both sides by ~\\cos x~. Which solutions in degrees were lost on ~0^\\circ\\le x<360^\\circ~?",
  factors,start(6,1,-1),[90,270],"Return to the inputs where the division was invalid.",
  "At ~90^\\circ~ and ~270^\\circ~, the right side is zero. These are the only zeros of cosine in the interval.",
  "The left side also vanishes at both, since it becomes sine of 180 or 540 degrees. Both angles were lost.");
ask("Divide only when permitted","Solve ~\\sin2x/\\sin x=1~ in degrees for ~0^\\circ\\le x<360^\\circ~.",
  factors,start(20,0,1),[60,300],"This time the denominator is present in the original equation.",
  "Exclude 0 and 180 degrees first. For other inputs the quotient reduces to ~2\\cos x~.",
  "Then ~\\cos x=1/2~ gives 60 and 300 degrees, each with a non-zero sine.");
ask("A single interior solution","Find the solution of ~\\sin2x=2\\cos x~ on ~0<x<\\pi~. Enter the coefficient of ~\\pi~.",
  factors,start(6,1,2),"1/2","Check whether the two conditions overlap.",
  "Factorise to ~2\\cos x(\\sin x-1)=0~. The cosine zero occurs at ~\\pi/2~.",
  "Sine one occurs at the very same angle. There is one solution, with coefficient ~1/2~.");

section("Choose and verify",undefined,7,[28,29,30],
  "Choose an identity that reduces the number of ratios. Check the sign of each coordinate, reject impossible roots, and test the original equation before listing the angles.",
  ["An angle with negative cosine","In quadrant II let ~\\sin x=8/17~. Then ~\\cos x=-15/17~. The doubled coordinates are ~\\cos2x=(225-64)/289=161/289~ and ~\\sin2x=-240/289~. Their squared sum is one."]);
ask("Exit · two coordinates","Given ~\\sin x=-4/5~ and ~\\cos x=3/5~, give ~\\cos2x~ followed by ~\\sin2x~.",
  turn,start(20,0),["-7/25","-24/25"],"Use the difference of squares, then twice the product.",
  "The horizontal coordinate is ~9/25-16/25=-7/25~.",
  "The vertical coordinate is ~2(-4/5)(3/5)=-24/25~. Both are negative.","ordered");
ask("Exit · check the quotient","For ~\\tan u=4/3~, evaluate ~\\tan2u~.",
  slope,start(4,1),"-24/7","Determine the sign of the denominator.",
  "Here ~1-\\tan^2 u=1-16/9=-7/9~ is non-zero.",
  "Divide ~8/3~ by ~-7/9~ to obtain ~-24/7~.");
ask("Exit · keep the endpoint","Solve ~\\sin2x=\\cos x~ in degrees for ~0^\\circ<x\\le90^\\circ~.",
  factors,start(2,1,1),[30,90],"Keep the endpoints in mind when checking both factors.",
  "The equation is ~\\cos x(2\\sin x-1)=0~. The first factor gives the included endpoint ~90^\\circ~.",
  "The second gives ~30^\\circ~ in the interval. Substituting both angles confirms them.");

export const p3DoubleAnglesDeck=assemble(advancedLessons.find(l=>l.id==="p3DoubleAngles")!,groups,cards,{model:turn,seed:start(5,0)},{
  hook:"A radius turns through 45 degrees. A second one turns twice as fast. Which of their heights is larger, and when do the two heights agree?",
  objective:"Derive and apply the double angle formulae, choose a single ratio and solve equations while preserving domain restrictions.",
  success:"I can evaluate a doubled angle exactly, screen polynomial roots and distinguish a zero factor from an excluded denominator.",
  codes:"9709 P3 · 3.3 Trigonometry · Double angles",
  homework:"Find both doubled coordinates for a unit radius through ~(5/13,-12/13)~. Solve ~\\cos2x=-\\sin x~ for ~0^\\circ\\le x<360^\\circ~. Compare the solutions of ~\\sin2x=-\\cos x~ and ~\\sin2x/\\cos x=-1~ on the same interval.",
  examples,notes:[
    ["Sine","Double the signed product of the two coordinates."],
    ["Cosine","Use the difference of the squares or a single-square form."],
    ["Tangent","Test the starting tangent and the denominator separately."],
    ["Range","Keep only sine and cosine values between minus one and one inclusive."],
    ["Factors","Test zeros before dividing. Respect any denominator in the original problem."]
  ]
});
