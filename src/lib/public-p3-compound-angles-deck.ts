import {advancedLessons} from "./public-advanced-lessons";
import type {P3CompoundAnglesModel} from "./public-p3-compound-angles-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3CompoundAnglesModel>();
const turn="p3AngleTurn",sine="p3SinePair",cosine="p3CosinePair",tangent="p3TangentPair",shift="p3AngleShift";
const start=(...v:number[])=>[...v,0];


section("Build a rotation",undefined,10,[1,3,5],
  "Rotate a unit radius at A anticlockwise through B. Its horizontal component ~\\cos A~ moves along ~(\\cos B,\\sin B)~. Its vertical component ~\\sin A~ moves along ~(-\\sin B,\\cos B)~. Adding the two contributions gives the coordinates at ~A+B~.",
  ["Derive the cosine difference","Read the horizontal coordinate after a positive turn to get ~\\cos(A+B)=\\cos A\\cos B-\\sin A\\sin B~. For a clockwise turn replace B by ~-B~. Cosine is even and sine is odd. This gives ~\\cos(A-B)=\\cos A\\cos B+\\sin A\\sin B~."]);
ask("Choose the rotated vertical direction","Which unit vector results when the upward direction ~(0,1)~ turns anticlockwise through an acute angle B?",
  turn,start(6,2,0),"(−sin B, cos B)","Locate the terminal point in quadrant II.",
  "The new direction is ~90^\\circ+B~. The horizontal component points left with magnitude ~\\sin B~.",
  "The vertical component is positive with magnitude ~\\cos B~. The vector is ~(-\\sin B,\\cos B)~.",
  ["(cos B, sin B)","(sin B, cos B)","(−sin B, cos B)","(cos B, −sin B)"]);
ask("Reverse a turn","A radius points at ~30^\\circ~ and turns clockwise through ~60^\\circ~. Find its new vertical coordinate on the unit circle.",
  turn,start(2,4,1),"-1/2","Use a negative turn.",
  "The final angle is ~30^\\circ-60^\\circ=-30^\\circ~.",
  "Its sine is ~-\\sin30^\\circ=-1/2~.");
ask("Track the horizontal component","In the expansion of ~\\cos(A+B)~, what is the numerical coefficient of ~\\sin A\\sin B~?",
  turn,start(4,2,0),-1,"Project the rotated upward direction onto the horizontal axis.",
  "The vertical contribution has horizontal component ~\\sin A(-\\sin B)~.",
  "Adding the other component gives ~\\cos A\\cos B-\\sin A\\sin B~, so the coefficient is ~-1~.");
ask("Read the other coordinate","Which expression gives the vertical coordinate of a unit radius after a turn from A through ~-B~?",
  turn,start(5,2,1),"sin A cos B − cos A sin B","Use the vertical coordinate of a sum with B replaced by its negative.",
  "The vertical components are ~\\cos A\\sin(-B)~ and ~\\sin A\\cos(-B)~.",
  "Since ~\\sin(-B)=-\\sin B~ and ~\\cos(-B)=\\cos B~, their sum is ~\\sin A\\cos B-\\cos A\\sin B~.",
  ["sin A cos B − cos A sin B","sin A cos B + cos A sin B","cos A cos B − sin A sin B","cos A cos B + sin A sin B"]);
ask("A quarter turn from a given point","The starting coordinates are ~(8/17,15/17)~. Give the coordinates after an anticlockwise quarter turn, horizontal first.",
  turn,start(4,6,0),["-15/17","8/17"],"At a right angle the two coordinate directions exchange roles with one sign change.",
  "For ~B=90^\\circ~, ~\\cos B=0~ and ~\\sin B=1~. The horizontal coordinate becomes ~-\\sin A=-15/17~.",
  "The vertical coordinate becomes ~\\cos A=8/17~. The final point is in quadrant II.","ordered");

section("Combine sine products",undefined,11,[6,7,9,10],
  "Use ~\\sin(A\\pm B)=\\sin A\\cos B\\pm\\cos A\\sin B~. Each product uses one sine and one cosine. Use exact fractions and surds until the calculation is complete.",
  ["An angle halfway between familiar ones","Write ~105^\\circ=60^\\circ+45^\\circ~. Then ~\\sin105^\\circ=(\\sqrt3/2)(\\sqrt2/2)+(1/2)(\\sqrt2/2)~. Combining the two terms gives ~(\\sqrt6+\\sqrt2)/4~."]);
ask("Keep both surds","Write ~4\\sin15^\\circ=a\\sqrt6+b\\sqrt2~ by using ~45^\\circ-30^\\circ~. Give the integers a then b.",
  sine,start(3,2,1),[1,-1],"Multiply each product by four.",
  "The difference formula gives ~\\sin15^\\circ=(\\sqrt2/2)(\\sqrt3/2)-(\\sqrt2/2)(1/2)~.",
  "Multiplying by 4 gives ~\\sqrt6-\\sqrt2~, hence ~a=1,b=-1~.","ordered");
ask("Add two acute angles","A and B are acute with ~\\sin A=3/5~ and ~\\cos B=12/13~. Evaluate ~\\sin(A+B)~.",
  sine,start(2,2,0),"56/65","Use positive square roots to find the missing ratios.",
  "From the unit circle identity ~\\cos A=4/5~ and ~\\sin B=5/13~.",
  "Thus ~\\sin(A+B)=(3/5)(12/13)+(4/5)(5/13)=(36+20)/65=56/65~.");
ask("Reverse the order","For acute A and B with ~\\sin A=3/5~ and ~\\cos B=12/13~, find ~\\sin(B-A)~.",
  sine,start(1,2,1),"-16/65","Begin with sine of B in the first product.",
  "The missing ratios are ~\\sin B=5/13~ and ~\\cos A=4/5~.",
  "Then ~\\sin(B-A)=(5/13)(4/5)-(12/13)(3/5)=-16/65~. The negative sign agrees with ~B<A~.");
ask("A quadrant changes the sign","Angle A is in quadrant II with ~\\sin A=4/5~. B is acute with ~\\sin B=8/17~. Find ~\\sin(A+B)~.",
  sine,start(9,2,0),"36/85","Choose cosine signs from the quadrants.",
  "We have ~\\cos A=-3/5~ and ~\\cos B=15/17~.",
  "The sum is ~\\sin A\\cos B+\\cos A\\sin B=(60-24)/85=36/85~.");
ask("Spot the single angle","Find ~\\sin19^\\circ\\cos11^\\circ+\\cos19^\\circ\\sin11^\\circ~ exactly.",
  sine,start(1,1,0),"1/2","Recognise the two mixed products.",
  "The expression is the expansion of ~\\sin(19^\\circ+11^\\circ)~.",
  "The combined angle is ~30^\\circ~, so the value is ~1/2~.");

section("Choose the cosine sign",undefined,10,[11,12,13,15],
  "Use ~\\cos(A\\pm B)=\\cos A\\cos B\\mp\\sin A\\sin B~. A sum gives a minus between products. A difference gives a plus. Substituting ~A=B~ in the difference gives a quick sign check.",
  ["Check with a zero angle","At ~A=B~, ~\\cos(A-B)=1~. The expanded form must be ~\\cos^2 A+\\sin^2 A~. For example at ~45^\\circ~, the two terms are each one half and add to one."]);
ask("A negative exact cosine","Express ~4\\cos105^\\circ~ as ~a\\sqrt6+b\\sqrt2~ with integers a and b. Give a then b.",
  cosine,start(4,3,0),[-1,1],"Split the angle into 60 and 45 degrees.",
  "Use ~\\cos105^\\circ=(1/2)(\\sqrt2/2)-(\\sqrt3/2)(\\sqrt2/2)~.",
  "Multiplying by 4 gives ~\\sqrt2-\\sqrt6~. The ordered coefficients are ~-1,1~.","ordered");
ask("Compare two directions","For acute A and B, ~\\cos A=4/5~ and ~\\sin B=5/13~. Find ~\\cos(A-B)~.",
  cosine,start(3,2,1),"63/65","The two products have the same sign for these acute angles.",
  "Since ~\\sin A=3/5~ and ~\\cos B=12/13~, both products are positive.",
  "Use ~\\cos(A-B)=(4/5)(12/13)+(3/5)(5/13)=63/65~.");
ask("Sum with a reflex angle","Angle A lies in quadrant IV with ~\\cos A=12/13~. Angle B is acute with ~\\sin B=3/5~. Find ~\\cos(A+B)~.",
  cosine,start(22,2,0),"63/65","Write the signed sine of A before multiplying.",
  "In quadrant IV ~\\sin A=-5/13~. Also ~\\cos B=4/5~.",
  "The sum gives ~\\cos(A+B)=(48-(-15))/65=63/65~.");
ask("Reassemble a difference","Evaluate ~\\cos83^\\circ\\cos23^\\circ+\\sin83^\\circ\\sin23^\\circ~ exactly.",
  cosine,start(5,1,1),"1/2","A plus between matching products signals a difference.",
  "Recombine to get ~\\cos(83^\\circ-23^\\circ)~.",
  "The angle is ~60^\\circ~, so the result is ~1/2~.");
ask("Cancel the cosine products","Given ~\\sin A=2/3~ and ~\\sin B=3/7~, find ~\\cos(A-B)-\\cos(A+B)~.",
  cosine,start(3,2,1),"4/7","Write both expansions before subtracting.",
  "Subtracting cancels ~\\cos A\\cos B~. The remaining terms give ~2\\sin A\\sin B~.",
  "Substitution gives ~2(2/3)(3/7)=4/7~. No cosine signs are needed.");

section("Check the tangent denominator",undefined,10,[16,18,20],
  "Divide the expanded sine by the expanded cosine. Dividing both by ~\\cos A\\cos B~ gives ~\\tan(A\\pm B)=(\\tan A\\pm\\tan B)/(1\\mp\\tan A\\tan B)~. This form requires both input tangents and a non-zero denominator.",
  ["Rationalise a difference","For ~15^\\circ=45^\\circ-30^\\circ~, ~\\tan15^\\circ=(\\sqrt3-1)/(\\sqrt3+1)~. Multiply top and bottom by ~\\sqrt3-1~. The result is ~(4-2\\sqrt3)/2=2-\\sqrt3~."]);
ask("Two rational slopes","Given ~\\tan A=1/3~ and ~\\tan B=1/4~, find ~\\tan(A+B)~.",
  tangent,start(1,1,0),"7/11","Use a minus in the denominator.",
  "The numerator is ~1/3+1/4=7/12~ and the denominator is ~1-1/12=11/12~.",
  "The quotient is ~7/11~. Both input values exist and the denominator is non-zero.");
ask("Subtract a negative slope","Given ~\\tan A=2/5~ and ~\\tan B=-1/3~, find ~\\tan(A-B)~.",
  tangent,start(2,1,1),"11/13","Keep brackets around the negative value.",
  "The numerator is ~2/5-(-1/3)=11/15~. The denominator is ~1+(2/5)(-1/3)=13/15~.",
  "Divide to obtain ~11/13~.");
ask("Locate the obstruction","For acute A and B, ~\\tan A=2~ and ~\\tan B=1/2~. Which statement is correct?",
  tangent,start(4,2,0),"The sum has no tangent","Inspect the product in the denominator.",
  "The numerator is ~5/2~, but the denominator is ~1-2(1/2)=0~.",
  "The expanded cosine of the sum is zero. With both inputs acute the sum must be a right angle.",
  ["The sum has tangent 0","The sum has tangent 5/2","The sum has no tangent","An input has no tangent"]);
ask("A formula is unavailable","Find ~\\tan(90^\\circ-45^\\circ)~ even though ~\\tan90^\\circ~ does not exist.",
  tangent,start(6,3,1),1,"Evaluate the angle before attempting an expansion.",
  "The input ~90^\\circ~ prevents use of the quotient involving both input tangents.",
  "The difference itself is ~45^\\circ~, so its tangent is 1.");
ask("An exact steep slope","Write ~\\tan75^\\circ=a+b\\sqrt3~ for integers a and b. Give a then b.",
  tangent,start(3,2,0),[2,1],"Add 45 and 30 degrees and rationalise.",
  "The sum formula gives ~(1+1/\\sqrt3)/(1-1/\\sqrt3)=(\\sqrt3+1)/(\\sqrt3-1)~.",
  "Multiply by ~(\\sqrt3+1)/(\\sqrt3+1)~ to obtain ~(4+2\\sqrt3)/2=2+\\sqrt3~.","ordered");

section("Simplify and solve",undefined,12,[21,23,24,27],
  "Expand one side or recombine a pair of products. In an equation, first find the interval for the combined angle. Undo the shift for each solution, then test the original domain and endpoints.",
  ["Solve a shifted cosine equation","For ~0^\\circ\\le x<360^\\circ~, solve ~\\cos(x-30^\\circ)=0~. The shifted angle lies in ~[-30^\\circ,330^\\circ)~. Its possible values are ~90^\\circ,270^\\circ~. Adding 30 gives ~120^\\circ,300^\\circ~."]);
ask("Collect like terms","Simplify ~\\sin(x+60^\\circ)+\\sin(x-60^\\circ)~ to ~k\\sin x~. Find k.",
  shift,start(1,4,0,0),1,"Look for opposite cosine terms.",
  "The expansions have equal ~\\sin x\\cos60^\\circ~ terms and opposite ~\\cos x\\sin60^\\circ~ terms.",
  "Their sum is ~2\\sin x\\cos60^\\circ=\\sin x~, giving ~k=1~.");
ask("A coefficient in radians","Express ~\\cos(x+\\pi/3)-\\cos(x-\\pi/3)~ as ~k\\sqrt3\\sin x~. Find k.",
  shift,start(2,4,0,1),-1,"Use the opposite sign rule for cosine.",
  "The two cosine products cancel. Both remaining terms contribute ~-\\sin x\\sin(\\pi/3)~.",
  "Thus the expression equals ~-2\\sin x(\\sqrt3/2)=-\\sqrt3\\sin x~, so ~k=-1~.");
ask("Solve after a forward shift","Find all x in degrees satisfying ~\\sin(x+30^\\circ)=1/2~ on ~0^\\circ\\le x<360^\\circ~.",
  shift,start(0,2,0,0),[0,120],"Include the left endpoint of the shifted interval.",
  "The argument is in ~[30^\\circ,390^\\circ)~. Its sine is one half at ~30^\\circ~ and ~150^\\circ~ there.",
  "Subtract 30 from both to get ~0^\\circ~ and ~120^\\circ~. The point ~390^\\circ~ was excluded.");
ask("Recombine two products","Solve ~\\cos x\\cos45^\\circ+\\sin x\\sin45^\\circ=0~ in degrees for ~0^\\circ\\le x<360^\\circ~.",
  shift,start(9,3,1,1),[135,315],"A plus between matching products gives cosine of a difference.",
  "Write the left side as ~\\cos(x-45^\\circ)~. The argument lies in ~[-45^\\circ,315^\\circ)~.",
  "It must be ~90^\\circ~ or ~270^\\circ~, so x is ~135^\\circ~ or ~315^\\circ~.");
ask("Shift in radians","For ~0\\le x\\le\\pi~, solve ~\\sin(x-\\pi/6)=1~. Enter x as the coefficient of ~\\pi~.",
  shift,start(8,2,1,0),"2/3","Locate the maximum of the shifted wave.",
  "The argument lies between ~-\\pi/6~ and ~5\\pi/6~. The only allowed maximum is at ~\\pi/2~.",
  "Adding ~\\pi/6~ gives ~x=2\\pi/3~, so the coefficient is ~2/3~.");
ask("Check a cancelled factor","For ~\\cos x\\ne0~, simplify ~[\\sin(x+30^\\circ)-\\sin(x-30^\\circ)]/\\cos x~. What constant remains?",
  shift,start(4,2,1,0),1,"Combine the numerator before dividing.",
  "The sine products cancel. The numerator becomes ~2\\cos x\\sin30^\\circ=\\cos x~.",
  "Division is allowed on the stated domain, so the quotient is 1. Excluded inputs stay excluded.");
ask("Solve the original tangent equation","Find the solutions in degrees of ~\\tan(x+45^\\circ)=-1~ for ~0^\\circ\\le x<360^\\circ~.",
  tangent,start(6,3,0),[90,270],"Work with the combined angle to avoid losing inputs where tangent of x is missing.",
  "The argument is in ~[45^\\circ,405^\\circ)~. Tangent is ~-1~ at ~135^\\circ~ and ~315^\\circ~ in that interval.",
  "Subtract 45 to obtain ~90^\\circ~ and ~270^\\circ~. The original tangent exists at both shifted angles.");

section("Check signs and admissible angles",undefined,7,[28,29,30],
  "Check the sign between the products, identify any divisions and compare the result with a direct evaluation at an easy angle.",
  ["A quick sign check","For ~A=60^\\circ,B=30^\\circ~, ~\\cos(A+B)=0~. Both products ~\\cos A\\cos B~ and ~\\sin A\\sin B~ are ~\\sqrt3/4~, so subtracting gives the expected zero."]);
ask("Exit · assemble the sine","Find ~\\sin72^\\circ\\cos42^\\circ-\\cos72^\\circ\\sin42^\\circ~.",
  sine,start(5,3,1),"1/2","Read off the first and second angle.",
  "These products give ~\\sin(72^\\circ-42^\\circ)=\\sin30^\\circ~.",
  "The exact value is ~1/2~.");
ask("Exit · a difference quotient","Suppose ~\\tan A=3/2~ and ~\\tan B=1/2~. Find ~\\tan(A-B)~.",
  tangent,start(4,2,1),"4/7","The denominator for a difference uses a plus.",
  "The numerator is ~3/2-1/2=1~. The denominator is ~1+(3/2)(1/2)=7/4~.",
  "The denominator is non-zero, so dividing gives ~4/7~.");
ask("Exit · restore the input","Solve ~\\cos(x+60^\\circ)=1/2~ in degrees on ~0^\\circ\\le x<360^\\circ~.",
  shift,start(16,4,0,1),[0,240],"Check both ends of the shifted interval.",
  "The argument must lie in ~[60^\\circ,420^\\circ)~. Cosine is one half at ~60^\\circ~ and ~300^\\circ~ there.",
  "Subtract ~60^\\circ~ to obtain ~0^\\circ~ and ~240^\\circ~. The excluded upper endpoint adds no further solution.");

export const p3CompoundAnglesDeck=assemble(advancedLessons.find(l=>l.id==="p3CompoundAngles")!,groups,cards,{model:turn,seed:start(3,2,0)},{
  hook:"Two turns can put a radius on the vertical axis. Which products must cancel in the horizontal coordinate?",
  objective:"Derive a compound angle formula, use the six expansions with the right signs and solve shifted equations without losing valid inputs.",
  success:"I can evaluate angles exactly, combine products and check the domain of the tangent formula.",
  codes:"9709 P3 · 3.3 Trigonometry · Compound angles",
  homework:"Express ~\\cos75^\\circ~ as a surd. With ~\\tan A=2/3~ and ~\\tan B=1/5~, find ~\\tan(A+B)~. Solve ~\\sin(x-45^\\circ)=1/2~ on ~0^\\circ\\le x<360^\\circ~.",
  examples,notes:[
    ["Rotation","Read cosine on the horizontal axis and sine on the vertical axis."],
    ["Sine","Keep the chosen sign between the mixed products."],
    ["Cosine","Use the opposite sign between matching products."],
    ["Tangent","Check both input tangents and the denominator before using the expansion."],
    ["Equations","Shift the interval, solve for the combined angle, then restore the original input."]
  ]
});
