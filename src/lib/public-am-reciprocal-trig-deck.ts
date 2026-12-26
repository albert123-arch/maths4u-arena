import {additionalLessons} from "./public-additional-lessons";
import type {AmReciprocalTrigModel} from "./public-am-reciprocal-trig-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmReciprocalTrigModel>();
const pair="amReciprocalPairs",line="amTangentProjection",key="amInverseKeys",dial="amRadianDial",quad="amSignedQuadrants";
const start=(...v:number[])=>[...v,0];

section("Reciprocal or inverse?",undefined,8,[1,3,5],
  "Secant and cosine form a reciprocal pair. So do cosecant and sine, and cotangent and tangent, where both exist. Multiplying a pair gives 1. The inverse cosine key ~\\cos^{-1}~ returns an angle, whereas ~1/\\cos\\theta~ is a ratio.",
  ["Two operations on the same number","For an acute angle with ~\\cos\\theta=5/8~, invert the fraction to get ~\\sec\\theta=8/5~. To recover the angle, use ~\\cos^{-1}(5/8)\\approx51.32^\\circ~. Only the second result needs an angle unit."]);
ask("Keep the sign","Given ~\\cos A=-4/7~, find ~\\sec A~.",pair,start(0,-4,7),"-7/4",
  "The product of these two ratios is 1.","Substitute into ~\\sec A=1/\\cos A~ to obtain ~1/(-4/7)~.",
  "Inverting the fraction gives ~-7/4~. Check that ~(-4/7)(-7/4)=1~.");
ask("Look up the partner","Given ~\\operatorname{cosec} B=-8/3~, find ~\\sin B~.",pair,start(4,-8,3),"-3/8",
  "Cosecant is paired with sine.","Since cosecant is non-zero, ~\\sin B=1/\\operatorname{cosec} B~.",
  "Thus ~\\sin B=-3/8~. Its magnitude is less than one, as required.");
ask("Read the calculator notation","For acute C, ~\\cos C=3/5~. Which expression gives the angle C?",pair,start(0,3,5),"~\\cos^{-1}(3/5)~",
  "Choose the operation that undoes cosine on acute angles.","The reciprocal ~5/3~ is secant, so it is a ratio. The inverse cosine accepts a cosine value and returns an angle.",
  "Use ~C=\\cos^{-1}(3/5)~. The input ~5/3~ is outside the real domain of inverse cosine.",
  ["~5/3~","~\\cos^{-1}(3/5)~","~\\cos^{-1}(5/3)~","~\\sin^{-1}(3/5)~"]);
ask("A small negative cotangent","If ~\\cot D=-2/5~, find ~\\tan D~.",pair,start(5,-2,5),"-5/2",
  "Neither coordinate can be zero here.","The given non-zero cotangent is the quotient of the horizontal and vertical coordinates.",
  "Reverse that quotient to get ~\\tan D=-5/2~.");
ask("Test the range first","Which readings are possible for real angles? Select every possible reading. Each may refer to a different angle.",pair,start(3,2,3),"~\\sec A=-1~|~\\cot B=0~|~\\operatorname{cosec} D=-3/2~",
  "Cosine and sine must lie between −1 and 1. Check cotangent directly at the top of the circle.","At 180° secant is −1. At 90° cotangent is ~0/1=0~. Cosecant ~-3/2~ requires sine ~-2/3~, which is possible.",
  "Secant ~2/3~ would require cosine ~3/2~, which is impossible.",
  ["~\\sec A=-1~","~\\cot B=0~","~\\sec C=2/3~","~\\operatorname{cosec} D=-3/2~"]);

section("Use the two tangent lines",undefined,10,[6,7,9,10],
  "On the unit circle draw the line through O and ~(\\cos\\theta,\\sin\\theta)~. To reach ~x=1~ multiply both coordinates by ~1/\\cos\\theta~. To reach ~y=1~ use ~1/\\sin\\theta~. A negative multiplier sends you backwards. A zero denominator means parallel lines and no meeting point.",
  ["A signed scale factor","At 135° the point is ~(-\\sqrt2/2,\\sqrt2/2)~. Multiplication by ~-\\sqrt2~ gives ~(1,-1)~ on the vertical tangent. The secant is ~-\\sqrt2~ and the distance to the meeting point is ~\\sqrt2~."]);
ask("Reach the vertical line","At 60° extend the radius to meet ~x=1~ at T. Give the length OT and then the square of the y-coordinate of T.",line,start(60,0),[2,3],
  "The original x-coordinate is one half.","Scale ~(1/2,\\sqrt3/2)~ by 2 to obtain ~T(1,\\sqrt3)~. The initial radius has length 1.",
  "So ~OT=2~ and the square of the y-coordinate is 3. Check that ~1+3=2^2~.","ordered");
ask("Behind the centre","At 120° the line through the origin meets ~x=1~ at T. Which pair gives ~\\sec120^\\circ~ and the y-coordinate of T in order?",line,start(120,0),"~(-2,-\\sqrt3)~",
  "Start with the signs of the coordinates in quadrant II.","The unit point is ~(-1/2,\\sqrt3/2)~. Multiply its coordinates by −2 to put the first coordinate at 1.",
  "The multiplier is the secant, −2. The point T is ~(1,-\\sqrt3)~.",
  ["~(2,\\sqrt3)~","~(-2,\\sqrt3)~","~(2,-\\sqrt3)~","~(-2,-\\sqrt3)~"]);
ask("Reach the horizontal line","Use the unit point at 330° and the line ~y=1~. Give the signed multiplier to reach this line, then the square of the x-coordinate there.",line,start(330,1),[-2,3],
  "This time the multiplier is the cosecant.","The point is ~(\\sqrt3/2,-1/2)~. Multiplication by −2 gives ~(-\\sqrt3,1)~.",
  "The signed multiplier is −2 and the square is 3.","ordered");
ask("A line with no meeting point","For a rotation of ~-180^\\circ~, which functions are undefined? Select every correct answer.",line,start(180,1),"Cosecant|Cotangent",
  "Write the coordinates, then look for a denominator of zero.","The point is ~(-1,0)~. The horizontal line through it and O never meets ~y=1~. Both cosecant and cotangent require division by y.",
  "The x-coordinate is non-zero, so the secant is −1 and the tangent is zero.",
  ["Sine","Cosecant","Tangent","Cotangent","Secant"]);
ask("Read the vertical axis directly","At ~3\\pi/2~ radians find the cosecant and the cotangent in that order.",line,start(270,1),[-1,0],
  "A cotangent can exist when a tangent does not.","The unit point is ~(0,-1)~. Cosecant is ~1/(-1)=-1~.",
  "Cotangent is ~x/y=0/(-1)=0~. Using a reciprocal of an undefined tangent would fail.","ordered");

section("Choose a key in DEG mode",undefined,11,[11,12,14,15],
  "For an acute angle, first recover cosine, sine or tangent by inverting the given ratio. Use the matching inverse key in degree mode. Keep the exact fraction inside the brackets until the final rounding step.",
  ["A cotangent below one","If ~\\cot A=5/12~ then ~\\tan A=12/5~. This exceeds 1, so expect an angle above 45°. In DEG mode ~A=\\tan^{-1}(12/5)\\approx67.3801^\\circ~, giving 67.4° to one decimal place."]);
ask("A cosine hides inside secant","For acute A, ~\\sec A=5/3~. Find A in degrees to one decimal place.",key,start(0,2,1),"53.1",
  "Use cosine after reversing the fraction.","The cosine is ~3/5~. In degree mode enter ~\\cos^{-1}(3/5)~.",
  "The display is about 53.1301°. Rounding gives 53.1°.","precision");
ask("Close to a rounding boundary","For acute B, ~\\operatorname{cosec} B=7/4~. Find B in degrees to one decimal place.",key,start(1,7,0),"34.8",
  "Keep the fraction 4/7 in the calculator.","The sine is ~4/7~ and ~\\sin^{-1}(4/7)\\approx34.849905^\\circ~.",
  "The reading is below 34.85°, so the answer is 34.8°. Rounding to two decimal places first would be misleading.","precision");
ask("Which key accepts this input?","For acute C, ~\\cot C=3/4~. Choose the correct calculation for C.",key,start(2,1,0),"~\\tan^{-1}(4/3)~",
  "First form the tangent, which may exceed 1.","The tangent is ~4/3~. This is a valid input for inverse tangent.",
  "Use ~\\tan^{-1}(4/3)~. Inverse sine and inverse cosine cannot accept an input above 1.",
  ["~\\tan^{-1}(3/4)~","~\\sin^{-1}(4/3)~","~\\tan^{-1}(4/3)~","~\\cos^{-1}(3/4)~"]);
ask("Steep alignment","A beam makes an acute angle to the horizontal with cotangent ~7/24~. Find this angle in degrees to one decimal place.",key,start(2,5,1),"73.7",
  "A small positive cotangent here means a large positive tangent.","The tangent is ~24/7~. In degree mode ~\\tan^{-1}(24/7)\\approx73.7398^\\circ~.",
  "The answer is 73.7°, consistent with the beam being closer to vertical than horizontal.","precision");
ask("A roof brace","A straight brace runs from the ground to a roof. Its length divided by its horizontal span is ~17/15~. Find its acute angle to level ground, in degrees to one decimal place.",key,start(0,15,2),"28.1",
  "The brace is the hypotenuse. The horizontal span is adjacent to the angle.","The given ratio is secant. The cosine of the angle is ~15/17~.",
  "In degree mode ~\\cos^{-1}(15/17)\\approx28.0725^\\circ~, giving 28.1°.","precision");

section("Check the radian display",undefined,12,[16,17,19,20],
  "Change the calculator to RAD before using an inverse key. An acute angle in radians must lie between 0 and ~\\pi/2~. Use ~180/\\pi~ to convert a radian reading to degrees. The dial estimates to hundredths. The numerical questions require a finer reading.",
  ["Test the mode","For acute A with ~\\operatorname{cosec} A=6/5~, compute ~\\sin^{-1}(5/6)~. The RAD reading is about 0.985111 and the DEG reading is about 56.4427. Multiplying the unrounded radian value by ~180/\\pi~ confirms the second reading."]);
ask("A ratio greater than one","For acute P, ~\\sec P=3/2~. Find P in radians to three decimal places.",dial,start(0,10,65),"0.841",
  "Check for RAD and enter inverse cosine with a fraction less than one.","Use ~\\cos P=2/3~ so that ~P=\\cos^{-1}(2/3)~.",
  "The reading is about 0.841069 radians. To three decimal places this is 0.841.","precision");
ask("Keep the final zero","For acute Q, ~\\operatorname{cosec} Q=17/8~. Find Q in radians to three decimal places.",dial,start(1,14,33),"0.490",
  "Find the inverse sine of the reciprocal.","In radian mode ~Q=\\sin^{-1}(8/17)\\approx0.489957~.",
  "The fourth decimal digit is 9. Round up to 0.490, keeping the final zero to show three decimal places.","precision");
ask("Check a dial estimate","For acute R, ~\\cot R=5/7~. Find R in radians to three decimal places.",dial,start(2,12,86),"0.951",
  "A dial reading of 0.95 is a useful estimate. Check the next digits.","Since ~\\tan R=7/5~, calculate ~\\tan^{-1}(7/5)~ in RAD mode.",
  "This gives about 0.950547 radians. The fourth decimal digit is 5, giving 0.951.","precision");
ask("Recover the larger acute angle","A line makes an acute angle T with the horizontal and ~\\cot T=1/2~. Give T in radians to three decimal places.",dial,start(2,11,72),"1.107",
  "The tangent should be 2. Estimate whether the angle exceeds a quarter of pi.","The angle is ~\\tan^{-1}(2)\\approx1.107149~ radians.",
  "Thus ~T\\approx1.107~ radians. It exceeds ~\\pi/4~ as expected.","precision");
ask("Compare both displays","For acute U, ~\\sec U=8/3~. Give U first in radians to three decimal places, then in degrees to one decimal place.",dial,start(0,11,108),["1.186","68.0"],
  "Use the same exact cosine in each mode.","The input is ~3/8~. The RAD reading of ~\\cos^{-1}(3/8)~ is about 1.186400. The DEG reading is about 67.975687°.",
  "The two requested values are 1.186 and 68.0. Round each from the original calculation.","precision");

section("Restore the direction",undefined,12,[21,23,25],
  "Find an acute reference angle ~\\alpha~ from the magnitude. Check the sign using the coordinates. For one positive turn the directions in quadrants I to IV are ~\\alpha~, ~\\pi-\\alpha~, ~\\pi+\\alpha~ and ~2\\pi-\\alpha~ respectively. In degrees replace pi by 180°.",
  ["A negative secant below the horizontal","Let ~\\sec A=-5/3~ with the ray in quadrant III. Then ~\\cos A=-3/5~. Find ~\\alpha=\\cos^{-1}(3/5)~ in DEG mode and add 180°. This gives ~A\\approx233.1301^\\circ~. Negative x and negative y confirm the quadrant."]);
ask("Above the negative x-axis","The ray for A is in quadrant II and ~\\sec A=-13/12~. Find A in degrees between 0° and 360° to one decimal place.",quad,start(0,3,1,2),"157.4",
  "Use a positive cosine for the reference angle.","The reference angle is ~\\cos^{-1}(12/13)\\approx22.6199^\\circ~. A negative secant agrees with quadrant II.",
  "Subtract the unrounded value from 180°. The result is about 157.3801°, giving 157.4°.","precision");
ask("A downward ray in radians","Given ~\\operatorname{cosec} B=-5/3~ and ~3\\pi/2<B<2\\pi~, find B in radians to three decimal places.",quad,start(1,2,1,4),"5.640",
  "The sine is negative. Use the acute angle below the positive x-axis.","Use ~\\alpha=\\sin^{-1}(3/5)\\approx0.643501~ radians. The interval requires quadrant IV.",
  "Then ~B=2\\pi-\\alpha\\approx5.639684~ radians. Write 5.640.","precision");
ask("Two negative coordinates","The angle C lies between 180° and 270° and ~\\cot C=15/8~. Give C in degrees to one decimal place.",quad,start(2,8,0,3),"208.1",
  "The tangent is positive in quadrant III.","Use ~\\tan C=8/15~. The reference angle is ~\\tan^{-1}(8/15)\\approx28.0725^\\circ~.",
  "Add 180° to the unrounded angle, giving 208.1° to one decimal place.","precision");
ask("Is the sign enough?","An instrument gives ~\\sec D=7/4~. With no other information, which quadrants are possible? Select all that apply.",quad,start(0,7,0,4),"Quadrant I|Quadrant IV",
  "Which coordinate does the reading fix?","Here ~\\cos D=4/7~. The horizontal coordinate is positive and strictly less than one.",
  "The vertical coordinate can be positive or negative. The ray can lie in quadrant I or IV.",
  ["Quadrant I","Quadrant II","Quadrant III","Quadrant IV"]);
ask("An obtuse angle in RAD mode","For ~\\pi/2<E<\\pi~ the cotangent of E is ~-8/15~. Find E in radians to three decimal places.",quad,start(2,7,1,2),"2.061",
  "Take the magnitude of the tangent to find the reference angle.","The tangent is ~-15/8~. In radian mode ~\\alpha=\\tan^{-1}(15/8)\\approx1.080839~.",
  "In quadrant II use ~E=\\pi-\\alpha\\approx2.060754~ radians. This rounds to 2.061.","precision");
ask("Prevent a sign error","A ray in quadrant III has secant ~-11/8~. Find its direction in radians from 0 to ~2\\pi~, to three decimal places.",quad,start(0,9,1,3),"3.898",
  "Using inverse cosine on a negative input alone gives a quadrant II angle.","Use the magnitude to get ~\\alpha=\\cos^{-1}(8/11)\\approx0.756456~ radians.",
  "Add pi because the ray is below the negative x-axis. The direction is about 3.898049 radians, giving 3.898.","precision");
ask("Compare the units after reflection","For ~90^\\circ<F<180^\\circ~, ~\\operatorname{cosec} F=9/5~. Give F in degrees to one decimal place, then in radians to three decimal places.",quad,start(1,8,0,2),["146.3","2.553"],
  "Work from the same unrounded angle in each mode.","The sine is ~5/9~. In degree mode ~180^\\circ-\\sin^{-1}(5/9)\\approx146.2510^\\circ~.",
  "In radian mode ~\\pi-\\sin^{-1}(5/9)\\approx2.552562~. The answers are 146.3 and 2.553.","precision");

section("Exit check",undefined,7,[28,29,30],
  "Check the range of the given value. Recover the partner, use the matching inverse key, restore the quadrant and check the original ratio before rounding.",
  ["Check by substitution","If ~\\cot G=-7/24~ in quadrant IV, then ~G=2\\pi-\\tan^{-1}(24/7)\\approx4.996183~ radians in one positive turn. The ray has positive x and negative y. Substituting the unrounded angle gives ~\\cos G/\\sin G=-7/24~."]);
ask("Exit · reject an impossible value","A display claims ~\\operatorname{cosec} H=-2/3~. Which conclusion is correct?",pair,start(4,-2,3),"No real angle has this cosecant.",
  "Write the sine that the display would require.","The required sine would be ~1/(-2/3)=-3/2~.",
  "Every real sine has magnitude at most one. No angle can produce this reading.",
  ["H is in quadrant III.","H is in quadrant IV.","No real angle has this cosecant.","The sine is zero."]);
ask("Exit · an acute reading","An acute angle K has ~\\cot K=4/9~. Give K in radians to three decimal places.",dial,start(2,16,125),"1.153",
  "Recover the tangent and check the calculator mode.","The tangent is ~9/4~. In RAD mode ~\\tan^{-1}(9/4)\\approx1.152572~.",
  "The fourth decimal digit is 5. The angle is 1.153 radians to three decimal places.","precision");
ask("Exit · a direction in two units","A ray below the negative x-axis has ~\\sec L=-17/8~ and ~\\pi<L<3\\pi/2~. Give L in degrees to one decimal place, then in radians to three decimal places.",quad,start(0,14,1,3),["241.9","4.222"],
  "Use the magnitude of the cosine, then add half a turn.","The cosine is ~-8/17~. The acute reference angle ~\\cos^{-1}(8/17)~ is about 61.9275° or 1.080839 radians.",
  "The ray is in quadrant III. Adding 180° or pi to the unrounded reference angle gives 241.9° and 4.222 radians.","precision");

export const amReciprocalTrigDeck=assemble(additionalLessons[62],groups,cards,{model:pair,seed:start(0,5,8)},{
  hook:"Two people start with a cosine of 0.625. One gets 1.6 and the other gets about 51.32°. What did each person ask the calculator to find?",
  objective:"Use reciprocal trigonometric functions, recognise excluded angles and recover a direction in degrees or radians.",
  success:"I can explain why a reciprocal may be undefined, select an inverse key, justify a quadrant and round only at the end.",
  codes:"0606 · 10.1b · Reciprocal trigonometric functions",
  homework:"Recover cosecant from a sine of ~-7/9~. Explain why cotangent exists at 270° but fails at 360°. For ~\\cot T=-24/7~ and ~3\\pi/2<T<2\\pi~, find T in degrees to one decimal place and radians to three decimal places.",
  examples,notes:[
    ["Pair","Use secant with cosine, cosecant with sine and cotangent with tangent when both exist."],
    ["Axis","If sine is zero, cosecant and cotangent fail. If cosine is zero, secant and tangent fail."],
    ["Inverse key","For an acute angle, invert the given reciprocal ratio before using the inverse key."],
    ["Mode","A half-turn is 180° in DEG or ~\\pi~ in RAD."],
    ["Direction","Take the reference angle from the horizontal. Use the given sign and interval before rounding."]
  ]
});
