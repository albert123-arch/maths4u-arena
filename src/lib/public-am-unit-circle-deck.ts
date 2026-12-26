import {additionalLessons} from "./public-additional-lessons";
import type {AmUnitCircleModel} from "./public-am-unit-circle-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmUnitCircleModel>();
const turn="amDirectedRotation",triangle="amSpecialTriangle",sign="amQuadrantSigns",exact="amExactAngle",ray="amSixRatios";
const start=(...v:number[])=>[...v,0];

section("A turn has a direction",undefined,9,[1,3,5],
  "Start on the positive x-axis. Positive angles turn anticlockwise and negative angles clockwise. Adding or subtracting a whole turn of ~360^\\circ~ or ~2\\pi~ radians gives the same final direction. The point on the circle of radius 1 centred at the origin is ~(\\cos\\theta,\\sin\\theta)~.",
  ["An arm that turns backwards","A pointer rotates through ~-510^\\circ~. Add two turns to get ~-510^\\circ+720^\\circ=210^\\circ~. The original rotation is ~-17\\pi/6~ radians. The same final point is reached by a positive rotation of ~7\\pi/6~ radians."]);
ask("Follow the clockwise arrow","An arrow turns through ~-125^\\circ~ from the positive x-axis. Find the angle in degrees in ~0^\\circ\\leq\\theta<360^\\circ~ giving the same final direction.",turn,start(-125,0),235,
  "Add a positive whole turn.","A clockwise turn of 125° can be replaced by an anticlockwise turn of ~360^\\circ-125^\\circ~.",
  "The direction is ~235^\\circ~, in the third quadrant.");
ask("Count complete turns","A turn of ~695^\\circ~ consists of complete positive turns followed by an angle less than 360°. Enter the number of complete turns and then the remaining angle in degrees.",turn,start(695,0),[1,335],
  "One full turn is 360°. Two would use 720°.","Subtracting one turn leaves ~695^\\circ-360^\\circ=335^\\circ~.",
  "The remainder is below 360°, so there is one complete turn and a further 335°.","ordered");
ask("A negative multiple of pi","Convert ~-7\\pi/4~ radians to signed degrees, then give its direction in degrees from 0 inclusive to 360 exclusive.",turn,start(-315,1),[-315,45],
  "One half-turn is ~\\pi~ radians or 180°.","Multiplication by ~180/\\pi~ gives ~-7(180)/4=-315~ degrees.",
  "Adding 360° gives 45°. The two rotations end at the same point.","ordered");
ask("An extra revolution","Express ~480^\\circ~ as ~k\\pi~ radians. Give k, then the terminal angle in degrees in the interval ~[0,360)~.",turn,start(480,0),["8/3",120],
  "Convert the full rotation before removing any whole turns.","The full angle is ~480\\pi/180=8\\pi/3~ radians.",
  "Removing 360° leaves ~120^\\circ~. The coefficient for the original rotation is ~8/3~.","ordered");
ask("Same point, different journeys","Which rotations end at the same point as ~-60^\\circ~? Select every correct answer.",turn,start(-60,0),"~300^\\circ~|~11\\pi/3~ radians|~-420^\\circ~",
  "Compare the angles after removing whole turns.","The required direction is ~300^\\circ~. Also ~11\\pi/3~ radians is 660°, which reduces to 300°.",
  "Adding two full turns to −420° gives 300°. By contrast, ~4\\pi/3~ radians is 240°.",
  ["~300^\\circ~","~4\\pi/3~ radians","~11\\pi/3~ radians","~-420^\\circ~"]);

section("Build the exact ratios",undefined,10,[6,7,8,10],
  "Split an equilateral triangle of side 2 into two right triangles. The shorter leg is 1 and the other is ~\\sqrt3~ by Pythagoras. A square of side 1 has diagonal ~\\sqrt2~. Divide each leg by the hypotenuse to obtain unit-circle coordinates. Tangent is opposite divided by adjacent.",
  ["From a square to a point","A diagonal of a unit square forms a 45° angle with the base. The diagonal has length ~\\sqrt2~. Scaling the triangle to hypotenuse 1 gives equal legs ~1/\\sqrt2=\\sqrt2/2~. Thus the point at 45° is ~(\\sqrt2/2,\\sqrt2/2)~."]);
ask("Split the equilateral triangle","An equilateral triangle of side 2 is cut along an altitude. Enter the length of half the base and then the square of the altitude.",triangle,start(3,1),[1,3],
  "The altitude bisects the base and creates a right triangle.","Half the base is 1. With hypotenuse 2, the altitude h satisfies ~h^2+1^2=2^2~.",
  "So ~h^2=3~. The altitude itself has length ~\\sqrt3~.","ordered");
ask("The short side is opposite","In the right triangle with angles 30°, 60° and 90°, the hypotenuse is 2. Choose the pair ~\\sin30^\\circ,\\cos30^\\circ~ in order.",triangle,start(1,0),"~1/2,\\;\\sqrt3/2~",
  "The 30° angle faces the shorter leg.","The opposite leg has length 1 and the adjacent leg has length ~\\sqrt3~.",
  "Divide by 2 to obtain ~\\sin30^\\circ=1/2~ and ~\\cos30^\\circ=\\sqrt3/2~.",
  ["~\\sqrt3/2,\\;1/2~","~1/2,\\;\\sqrt3/2~","~1/2,\\;\\sqrt3~","~1/\\sqrt2,\\;1/\\sqrt2~"]);
ask("Two equal legs","Give the exact values of ~\\tan45^\\circ~ and ~\\sin^2 45^\\circ~ in that order.",triangle,start(2,1),[1,"1/2"],
  "Use two legs of length 1 and hypotenuse ~\\sqrt2~.","The tangent is ~1/1=1~. The sine is ~1/\\sqrt2~.",
  "Squaring the sine gives ~1/2~.","ordered");
ask("Compare the two acute angles","Evaluate ~\\tan60^\\circ/\\tan30^\\circ~ exactly.",triangle,start(3,0),3,
  "Swap the opposite and adjacent sides of the same triangle.","The two tangents are ~\\sqrt3/1~ and ~1/\\sqrt3~.",
  "Their quotient is ~\\sqrt3\\times\\sqrt3=3~.");
ask("A length before rounding","A ramp 14 m long makes an angle of 60° with level ground. Find its horizontal length in metres, then the square of its vertical rise in square metres.",triangle,start(3,0),[7,147],
  "The ramp is the hypotenuse. Use the exact cosine and sine.","The horizontal length is ~14\\cos60^\\circ=7~ m. The vertical rise is ~14\\sin60^\\circ=7\\sqrt3~ m.",
  "The square of the rise is ~49(3)=147~ m². Check that ~49+147=14^2~.","ordered");

section("Read the signs from the axes",undefined,10,[11,13,14,15],
  "For a point ~(x,y)~ on the unit circle, ~\\cos\\theta=x~, ~\\sin\\theta=y~ and ~\\tan\\theta=y/x~ when ~x\\ne0~. The reference angle is the acute angle to the horizontal axis for a ray off the axes. Keep its ratio magnitudes and choose the signs from the coordinates.",
  ["Reflect a direction","Reflect 35° in the y-axis. The new angle is 145°. The horizontal coordinate changes sign while the vertical one stays the same. Thus ~\\cos145^\\circ=-\\cos35^\\circ~, ~\\sin145^\\circ=\\sin35^\\circ~ and ~\\tan145^\\circ=-\\tan35^\\circ~."]);
ask("Read the horizontal gap","The terminal ray of ~155^\\circ~ lies in quadrant II. Find its reference angle in degrees.",sign,start(155),25,
  "Use the negative horizontal axis at 180°.","The ray lies ~180^\\circ-155^\\circ=25^\\circ~ above that axis.",
  "The reference angle is 25°. Measuring from the vertical would give a different angle.");
ask("Identify the quadrant","At a terminal point ~\\sin\\theta<0~ and ~\\cos\\theta>0~. Which quadrant contains it?",sign,start(325),"Quadrant IV",
  "Translate both inequalities into coordinate signs.","The x-coordinate is positive and the y-coordinate is negative.",
  "The point lies to the right and below the origin, in quadrant IV.",
  ["Quadrant I","Quadrant II","Quadrant III","Quadrant IV"]);
ask("A positive quotient","Select every true statement about ~235^\\circ~.",sign,start(235),"The reference angle is 55°.|The tangent is positive.",
  "Subtract 180° and check the signs of x and y.","We have ~235^\\circ=180^\\circ+55^\\circ~. Both coordinates are negative.",
  "Cosine and sine are negative, but their quotient ~\\sin\\theta/\\cos\\theta~ is positive.",
  ["The reference angle is 55°.","The sine is positive.","The tangent is positive.","The cosine is positive."]);
ask("Reflect in the horizontal axis","A ray at 40° is reflected in the x-axis. Give its new direction from 0 inclusive to 360 exclusive, in degrees, then its reference angle in degrees.",sign,start(40),[320,40],
  "The horizontal coordinate stays fixed.","The reflected ray is 40° below the positive x-axis. The positive turn to reach it is ~360^\\circ-40^\\circ=320^\\circ~.",
  "It is still 40° from that horizontal axis.","ordered");
ask("The denominator is zero","What happens to ~\\tan270^\\circ~ on the unit circle?",sign,start(270),"It is undefined because the x-coordinate is zero.",
  "Write down the point before taking the quotient.","The point is ~(0,-1)~. Hence sine is −1 and cosine is 0.",
  "The tangent would require ~-1/0~, which is undefined. It does not have value zero.",
  ["It is zero because the x-coordinate is zero.","It equals −1.","It is undefined because the x-coordinate is zero.","It equals 1."]);

section("Evaluate without a calculator",undefined,12,[16,17,19,21],
  "Reduce to a single turn, draw the point and take the angle to the horizontal. Use 30°, 45° or 60° for the magnitude. Decide the sign before simplifying the exact value. On an axis, read the coordinates directly.",
  ["An angle beyond one turn","For ~17\\pi/4~ radians subtract ~4\\pi~ to leave ~\\pi/4~. Both coordinates are positive and equal to ~\\sqrt2/2~. So ~\\cos(17\\pi/4)=\\sqrt2/2~ and ~\\tan(17\\pi/4)=1~."]);
ask("Half a unit above the axis","Select the exact coordinates on the unit circle at ~150^\\circ~. Put the horizontal coordinate first.",exact,start(7,0,0),"~(-\\sqrt3/2,1/2)~",
  "Measure 30° above the negative x-axis.","At 30° the point is ~(\\sqrt3/2,1/2)~. Reflection in the y-axis changes the sign of x.",
  "The point is ~(-\\sqrt3/2,1/2)~. Its squared distance from O is ~3/4+1/4=1~.",
  ["~(-1/2,\\sqrt3/2)~","~(\\sqrt3/2,-1/2)~","~(-\\sqrt3/2,1/2)~","~(-\\sqrt3/2,-1/2)~"]);
ask("Turn backwards by a third of a turn","Find ~\\cos(-120^\\circ)~ and ~\\tan^2(-120^\\circ)~ in that order.",exact,start(11,-1,0),["-1/2",3],
  "Add a whole turn and locate the point.","The ray is at 240°, with reference angle 60°. Cosine is ~-1/2~ and sine is ~-\\sqrt3/2~.",
  "Dividing gives ~\\tan(-120^\\circ)=\\sqrt3~. Its square is 3.","ordered");
ask("Two revolutions and a little more","Find the exact value of ~\\sin(25\\pi/6)~.",exact,start(1,2,1),"1/2",
  "Express two full turns in sixths of pi.","Subtract ~4\\pi=24\\pi/6~ to leave ~\\pi/6~ radians.",
  "The vertical coordinate at 30° is ~1/2~.");
ask("Two negative coordinates","A point is reached after a turn of ~-3\\pi/4~ radians. Select every true statement.",exact,start(10,-1,1),"The tangent is 1.|The sum of the coordinates is ~-\\sqrt2~.",
  "Add two pi and compare the two coordinates.","The ray is at ~5\\pi/4~ radians. Both coordinates are ~-\\sqrt2/2~.",
  "Their quotient is 1 and their sum is ~-\\sqrt2~. Their product is ~1/2~.",
  ["The tangent is 1.","The cosine is positive.","The sum of the coordinates is ~-\\sqrt2~.","The product of the coordinates is −1."]);
ask("Cancellation with a negative sine","Evaluate ~2\\sin330^\\circ-\\cos180^\\circ~.",exact,start(15,0,0),0,
  "Find the vertical coordinate at 330° and the horizontal one at 180°.","The ray at 330° is 30° below the x-axis, so ~\\sin330^\\circ=-1/2~.",
  "The point at 180° is ~(-1,0)~. Hence the expression is ~2(-1/2)-(-1)=0~.");
ask("A product of two surds","Find ~\\tan(5\\pi/6)\\cos(7\\pi/6)~ exactly.",exact,start(7,0,1),"1/2",
  "Both directions have a reference angle of 30°.","Tangent in quadrant II is negative, so ~\\tan(5\\pi/6)=-1/\\sqrt3~. Cosine in quadrant III is ~-\\sqrt3/2~.",
  "Multiply the two negative factors and cancel ~\\sqrt3~ to obtain ~1/2~.");

section("Six ratios on a ray",undefined,12,[22,24,26],
  "For a point ~P(x,y)~ other than the origin let ~r=OP~. Divide x and y by r to get cosine and sine. Secant is ~\\sec\\theta=r/x~, cosecant is ~\\operatorname{cosec}\\theta=r/y~, tangent is ~y/x~ and cotangent is ~\\cot\\theta=x/y~. A zero denominator makes that ratio undefined.",
  ["A ray in quadrant IV","Take ~P(12,-5)~. Then ~r=\\sqrt{144+25}=13~. Cosine is ~12/13~, sine is ~-5/13~ and tangent is ~-5/12~. Inverting these non-zero ratios gives secant ~13/12~, cosecant ~-13/5~ and cotangent ~-12/5~."]);
ask("Bring the point to radius one","The terminal ray of an angle passes through ~P(-3,4)~. Give the coordinates of its point on the unit circle, x first.",ray,start(1,2,0),["-3/5","4/5"],
  "Find the length OP before scaling.","Here ~OP=\\sqrt{(-3)^2+4^2}=5~. Divide both coordinates by 5.",
  "The point is ~(-3/5,4/5)~. The negative first coordinate gives the sign of cosine.","ordered");
ask("Changing the length","A ray through ~(5,12)~ also contains ~(15,36)~. Using the second point, give its distance from O and then the tangent of the ray angle.",ray,start(2,1,0),[39,"12/5"],
  "Compare the scale factors of the two legs.","The distance is ~\\sqrt{15^2+36^2}=39~. All lengths have tripled.",
  "The tangent is ~36/15=12/5~. Scaling both coordinates by the same positive number leaves the ratio unchanged.","ordered");
ask("Reciprocals with different signs","A ray from O passes through ~(8,-15)~. Enter its secant and then its cosecant.",ray,start(3,4,0),["17/8","-17/15"],
  "The radius is positive. Keep the signs of the two coordinates.","The radius is ~\\sqrt{64+225}=17~. Thus the cosine is ~8/17~ and the sine is ~-15/17~.",
  "The reciprocals give ~\\sec\\theta=17/8~ and ~\\operatorname{cosec}\\theta=-17/15~.","ordered");
ask("The ratio of two negative legs","A point on a terminal ray is ~(-24,-7)~. Find the cotangent, then the secant.",ray,start(4,3,1),["24/7","-25/24"],
  "Use x divided by y for cotangent.","The cotangent is ~(-24)/(-7)=24/7~. The length from O is ~\\sqrt{576+49}=25~.",
  "The secant is the length divided by x, so its value is ~-25/24~.","ordered");
ask("Zero or undefined","A ray points straight up. Select every correct statement.",ray,start(5,1,1),"The cotangent is zero.|The secant is undefined.|The cosecant is 1.",
  "Use the point (0, 1) and form each quotient directly.","Here ~x=0~, ~y=1~ and ~r=1~. Cotangent is ~0/1=0~ and cosecant is ~1/1=1~.",
  "Secant and tangent both require division by zero, so both are undefined.",
  ["The tangent is zero.","The cotangent is zero.","The secant is undefined.","The cosecant is 1."]);
ask("Recover the missing coordinate","An angle in quadrant II has ~\\sin\\theta=7/25~. Give the cosine and then the cotangent.",ray,start(4,2,1),["-24/25","-24/7"],
  "Choose a radius of 25 and a vertical coordinate of 7.","Then ~x^2=25^2-7^2=576~. In quadrant II, x is negative, so ~x=-24~.",
  "Divide by the radius for ~\\cos\\theta=-24/25~ and by y for ~\\cot\\theta=-24/7~.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Sketch the final ray before opening the model. Use a sign check, a radius check or a reciprocal pair to test each answer.",
  ["Check a sensor reading","A sensor records ~\\sin\\theta=-\\sqrt3/2~ and ~\\cos\\theta=1/2~. The coordinates have squared length ~1/4+3/4=1~. They put the ray in quadrant IV with reference angle 60°, giving ~300^\\circ~ or ~-\\pi/3~ radians."]);
ask("Exit · a long reverse turn","An arm rotates through ~-615^\\circ~. Give its final direction in degrees between 0 inclusive and 360 exclusive, then its reference angle in degrees.",turn,start(-615,0),[105,75],
  "Add 720° to get a positive angle.","The final direction is ~-615^\\circ+720^\\circ=105^\\circ~. This places the ray in quadrant II.",
  "Its reference angle is ~180^\\circ-105^\\circ=75^\\circ~.","ordered");
ask("Exit · read a radian angle","For ~\\theta=11\\pi/4~ give ~\\tan\\theta~ and ~2\\sin^2\\theta~ in that order.",exact,start(6,1,1),[-1,1],
  "Remove one revolution and check the quadrant.","Removing ~2\\pi~ gives ~3\\pi/4~. The coordinates are ~(-\\sqrt2/2,\\sqrt2/2)~, so the tangent is −1.",
  "Squaring the vertical coordinate gives ~1/2~. Twice this is 1.","ordered");
ask("Exit · three readings from one ray","A ray passes through ~(-15,-8)~. Give the sine, secant and cotangent of its angle in that order.",ray,start(3,3,1),["-8/17","-17/15","15/8"],
  "Write down x, y and the distance from O. Keep the radius positive.","The radius is ~\\sqrt{225+64}=17~. Sine is ~y/r=-8/17~ and secant is ~r/x=-17/15~.",
  "Cotangent is ~x/y=15/8~. A positive cotangent agrees with quadrant III.","ordered");

export const amUnitCircleDeck=assemble(additionalLessons[61],groups,cards,{model:turn,seed:start(-510,0)},{
  hook:"Two dancers start facing east. One turns through −510° and the other through 210°. Will they finish facing the same way?",
  objective:"Use directed angles and unit-circle coordinates to find exact values of the six trigonometric functions.",
  success:"I can reduce a rotation, use an exact triangle, choose the signs and tell a zero ratio from an undefined one.",
  codes:"0606 · 10.1a · The unit circle and exact values",
  homework:"Express ~-19\\pi/6~ as a positive direction below ~2\\pi~ and give its coordinates. Evaluate ~\\sin225^\\circ\\cos315^\\circ~. For a ray through ~(-12,5)~, find all six ratios and check the reciprocal pairs.",
  examples,notes:[
    ["Direction","Whole turns of ~360^\\circ~ or ~2\\pi~ radians leave the endpoint unchanged."],
    ["Coordinates","On the unit circle use ~(\\cos\\theta,\\sin\\theta)~ in that order."],
    ["Magnitude","Use a square or an equilateral triangle, then measure from the horizontal."],
    ["Signs","Use the signs of x and y. The sign of the quotient depends on both."],
    ["On an axis","Check each denominator. At 90° the cotangent is zero and the tangent is undefined."]
  ]
});
