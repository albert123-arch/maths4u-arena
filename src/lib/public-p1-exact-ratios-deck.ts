import {advancedLessons} from "./public-advanced-lessons";
import type {P1ExactRatiosModel} from "./public-p1-exact-ratios-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1ExactRatiosModel>();
const shape="p1TriangleProof",unit="p1ExactDirection",point="p1PointRatios",inverse="p1PrincipalValue",fold="p1FoldTurns";
const start=(...v:number[])=>[...v,0];


section("Derive the exact values",undefined,9,[1,2,4],
  "Bisect an equilateral triangle of side 2. Its height is ~\\sqrt{2^2-1^2}=\\sqrt3~, so the right triangle has sides ~1,\\sqrt3,2~. The shorter leg is opposite 30° and the longer leg is opposite 60°. Cut a unit square diagonally for the 45° triangle with sides ~1,1,\\sqrt2~. These shapes give all three basic ratios without a calculator.",
  ["How a scale factor disappears","In an equilateral triangle of side 10, a perpendicular from the top vertex leaves a half base of 5 and a height of ~5\\sqrt3~. At the 60° base angle, ~\\sin60^\\circ=5\\sqrt3/10=\\sqrt3/2~ and ~\\tan60^\\circ=5\\sqrt3/5=\\sqrt3~. Enlarging the triangle does not change either ratio."]);
ask("A fold down the middle","Fold an equilateral triangle of side 8 cm along a line of symmetry. Give the length of the half base in cm and then the square of the height in cm².",
  shape,start(4,0,1),[4,48],"Use the crease as one leg of a right triangle. Identify its hypotenuse.",
  "The base is bisected, giving a length of 4 cm. The hypotenuse of each half is 8 cm.",
  "By Pythagoras the squared height is ~8^2-4^2=48~ cm². Enter 4 and 48.","ordered");
ask("Read the smaller angle","Select the exact value of ~\\tan(\\pi/6)~. Use the right triangle formed by halving an equilateral triangle.",
  shape,start(1,0,0),"~\\sqrt3/3~","The angle is 30°. Compare the leg opposite that angle with the other leg.",
  "For hypotenuse 2 the opposite side is 1 and the adjacent side is ~\\sqrt3~. The tangent is ~1/\\sqrt3~.",
  "Multiply numerator and denominator by ~\\sqrt3~ to get ~\\sqrt3/3~.",
  ["~1/2~","~\\sqrt3/2~","~\\sqrt3/3~","~\\sqrt3~"]);
ask("A diagonal through a square","A square has side 5 cm. Its diagonal forms an angle of ~\\pi/4~ with the base. Find the exact value of ~10\\cos^2(\\pi/4)~.",
  shape,start(5,1,1),5,"The diagonal length is the hypotenuse. It is enough to know its square.",
  "The squared diagonal is ~5^2+5^2=50~. Hence ~\\cos^2(\\pi/4)=25/50=1/2~.",
  "Multiplying by 10 gives 5. The side length cancels.");
ask("Exchange the acute angles","Find the exact value of ~\\sin60^\\circ\\cos30^\\circ+\\sin30^\\circ\\cos60^\\circ~ using side ratios.",
  shape,start(2,2,0),1,"Changing the acute angle interchanges opposite and adjacent. Keep both products exact.",
  "The first product is ~(\\sqrt3/2)(\\sqrt3/2)=3/4~. The second is ~(1/2)(1/2)=1/4~.",
  "Add the two fractions to get ~3/4+1/4=1~.");
ask("Check a proposed enlargement","A student doubles both legs of an isosceles right triangle. Which quantities are unchanged? Select all that apply.",
  shape,start(3,1,0),"Sine of an acute angle|Tangent of an acute angle","Compare the original triangle with its enlargement. Consider lengths, areas and ratios separately.",
  "The hypotenuse doubles with the two legs and the area becomes four times as large.",
  "Every side ratio keeps its original value. In particular the sine remains ~\\sqrt2/2~ and the tangent remains 1.",
  ["Hypotenuse length","Sine of an acute angle","Area","Tangent of an acute angle"]);

section("Use the signs of the coordinates",undefined,10,[6,7,9,10],
  "Start on the positive x-axis. Rotate anticlockwise for a positive angle and clockwise for a negative angle. A point on the unit circle has coordinates ~(\\cos\\theta,\\sin\\theta)~. Reduce the angle by full turns, find the acute angle to the x-axis, then attach the coordinate signs. On an axis read the point directly. Tangent is the slope ~y/x~ when ~x\\ne0~.",
  ["A clockwise turn","The rotation ~-5\\pi/6~ ends at ~7\\pi/6~ after adding ~2\\pi~. Both coordinates are negative and the reference angle is ~\\pi/6~. Thus ~\\cos(-5\\pi/6)=-\\sqrt3/2~, ~\\sin(-5\\pi/6)=-1/2~ and the tangent is positive, ~\\sqrt3/3~."]);
ask("A point on the upper left arc","For ~\\theta=150^\\circ~, write ~2\\cos\\theta=a\\sqrt3~ and ~2\\sin\\theta=b~. Find a, then b.",
  unit,start(7,0,1),[-1,1],"The ray makes 30° with the negative x-axis. Which coordinate is negative?",
  "The horizontal coordinate is ~-\\cos30^\\circ=-\\sqrt3/2~ and the vertical one is ~\\sin30^\\circ=1/2~.",
  "Doubling them gives ~-\\sqrt3~ and 1. The required coefficients are ~-1~ and 1.","ordered");
ask("Clockwise through three eighths of a turn","Evaluate ~\\tan(-135^\\circ)~ exactly.",
  unit,start(10,-1,1),1,"Add one full turn and compare the two coordinates of the resulting point.",
  "The angle ~-135^\\circ~ has the same endpoint as 225°. The coordinates there are both ~-\\sqrt2/2~.",
  "Divide the vertical coordinate by the horizontal one. The ratio of two equal non-zero numbers is 1.");
ask("More than one revolution","Find the exact value of ~\\sin(11\\pi/3)~.",
  unit,start(13,1,1),"~-\\sqrt3/2~","Subtract one full turn. Use the reference angle measured from the x-axis.",
  "Subtract ~2\\pi~ to get ~5\\pi/3~, which is 300°. The endpoint is below the x-axis.",
  "The reference angle is 60°, so the sine is ~-\\sin60^\\circ=-\\sqrt3/2~.",
  ["~\\sqrt3/2~","~-1/2~","~1/2~","~-\\sqrt3/2~"]);
ask("Locate the vertical rays","Choose every angle at which tangent is undefined.",
  unit,start(12,0,0),"~3\\pi/2~|~-\\pi/2~|~5\\pi/2~","Tangent divides by cosine. Find directions with horizontal coordinate zero.",
  "The vertical directions repeat every half turn starting at ~\\pi/2~. The angles ~3\\pi/2~, ~-\\pi/2~ and ~5\\pi/2~ all end on the y-axis.",
  "The remaining angle, ~2\\pi~, ends at ~(1,0)~. Its tangent is zero and is defined.",
  ["~3\\pi/2~","~2\\pi~","~-\\pi/2~","~5\\pi/2~"]);
ask("Check each sign before multiplying","Calculate ~4\\cos(5\\pi/4)\\sin(7\\pi/4)~ without decimals.",
  unit,start(10,0,1),2,"Both reference angles are 45°. Find the sign of each requested coordinate.",
  "At ~5\\pi/4~ the cosine is ~-\\sqrt2/2~. At ~7\\pi/4~ the sine is also ~-\\sqrt2/2~.",
  "Their product is ~2/4=1/2~. Multiplying by 4 gives 2.");

section("Build ratios from any point on the ray",undefined,10,[11,13,15],
  "Suppose the ray from the origin through ~P(x,y)~ makes angle ~\\theta~ with the positive x-axis. For ~P\\ne O~, its distance from the origin is ~r=\\sqrt{x^2+y^2}~. Dividing the coordinates by r gives the unit point. Hence ~\\cos\\theta=x/r~ and ~\\sin\\theta=y/r~. Dividing y by x gives tangent only if x is non-zero.",
  ["A direction without an angle measurement","A marker is at ~(-5,12)~. Its distance from the origin is 13. The corresponding unit point is ~(-5/13,12/13)~. The cosine is negative, the sine positive and the tangent is ~-12/5~. The same ratios result from ~(-10,24)~."]);
ask("An exact direction","A ray from O passes through ~(-8,6)~ and has direction angle ~\\theta~. Give ~\\cos\\theta~ and ~\\sin\\theta~, in that order.",
  point,start(-8,6,0),["-4/5","3/5"],"Use a positive length for OP. Keep the signs of the original coordinates.",
  "Calculate ~OP=\\sqrt{(-8)^2+6^2}=10~. Divide each coordinate by 10.",
  "Cosine is ~-8/10=-4/5~ and sine is ~6/10=3/5~.","ordered");
ask("Slope below the origin","A ray runs from the origin through ~(-3,-4)~. Find the exact tangent of its direction angle.",
  point,start(-3,-4,1),"4/3","A slope uses vertical change divided by horizontal change.",
  "The change in y is ~-4~ and the change in x is ~-3~. Both have the same sign.",
  "The tangent is ~(-4)/(-3)=4/3~. The distance from the origin cancels.");
ask("A point directly below O","A ray passes through ~(0,-5)~. Choose all true statements about its direction angle.",
  point,start(0,-5,0),"The sine is −1.|The cosine is 0.|The tangent is undefined.","Find the unit point before deciding whether a ratio is defined.",
  "Divide the coordinates by 5 to get ~(0,-1)~. This gives cosine 0 and sine ~-1~.",
  "The tangent would require division by zero. The point is distinct from O, so the ray itself is well defined.",
  ["The sine is −1.","The cosine is 0.","The tangent is undefined.","The ray has no direction."]);
ask("A sign from a quadrant","The sine of an angle is ~-5/13~ and its ray lies in quadrant IV. Find the cosine exactly.",
  point,start(12,-5,1),"12/13","Choose a distance of 13 and a vertical coordinate of ~-5~. Which side of the y-axis contains quadrant IV?",
  "The horizontal distance is ~\\sqrt{13^2-5^2}=12~. In quadrant IV the horizontal coordinate is positive.",
  "Divide 12 by 13 to obtain ~\\cos\\theta=12/13~.");
ask("Reverse the ray","One ray passes through ~(4,-3)~. A second ray points in exactly the opposite direction. Give the sine and then the tangent for the second ray.",
  point,start(4,-3,0),["3/5","-3/4"],"Negate both coordinates. Check which ratios change sign.",
  "The opposite ray passes through ~(-4,3)~ at a distance of 5 from the origin.",
  "Its sine is ~3/5~. Its tangent is ~3/(-4)=-3/4~, the same slope as before.","ordered");

section("Choose one principal angle",undefined,11,[16,17,19,20],
  "An inverse needs one output for each allowed input. Inverse sine returns an angle in ~[-\\pi/2,\\pi/2]~ and inverse cosine in ~[0,\\pi]~. Both require an input between ~-1~ and 1 inclusive. Inverse tangent accepts every real number and returns an angle in ~(-\\pi/2,\\pi/2)~. In this notation ~\\sin^{-1}t~ means the principal angle whose sine is t. A reciprocal would be written ~1/\\sin t~.",
  ["Same input, different branches","For input ~-\\sqrt2/2~, inverse sine returns ~-\\pi/4~ because the allowed angles lie on the right semicircle. Inverse cosine returns ~3\\pi/4~ because its allowed angles lie on the upper semicircle. The input is a coordinate in both cases. The output is an angle."]);
ask("Return a negative angle","Find ~\\sin^{-1}(-1/2)~ in degrees.",
  inverse,start(-1,0,0),-30,"Use the right semicircle. A negative sine requires a point below the x-axis.",
  "The reference angle for a sine of magnitude ~1/2~ is 30°.",
  "The principal sine interval is from ~-90^\\circ~ to 90° inclusive. The angle is ~-30^\\circ~.");
ask("Read the upper branch","Write ~\\cos^{-1}(-\\sqrt3/2)=k\\pi~ radians for the principal value. Find k.",
  inverse,start(-4,1,1),"5/6","Inverse cosine uses the upper semicircle. Locate the negative horizontal coordinate.",
  "The reference angle is ~\\pi/6~ because ~\\cos(\\pi/6)=\\sqrt3/2~.",
  "On the upper semicircle this gives ~\\pi-\\pi/6=5\\pi/6~. The coefficient is ~5/6~.");
ask("Use the slope input","What is the principal value of ~\\tan^{-1}(-\\sqrt3)~ in degrees?",
  inverse,start(-6,2,0),-60,"A tangent can have magnitude greater than 1. Check the output interval.",
  "An angle of 60° has tangent ~\\sqrt3~. The angle ~-60^\\circ~ has tangent ~-\\sqrt3~.",
  "It lies strictly between ~-90^\\circ~ and 90°, so the inverse tangent returns ~-60^\\circ~.");
ask("Test the domains","Select every expression that gives a real principal angle.",
  inverse,start(6,0,0),"~\\cos^{-1}(-1)~|~\\tan^{-1}(4)~|~\\sin^{-1}(1)~","Test each input against the range of the corresponding original function.",
  "Sine and cosine allow both endpoints 1 and ~-1~. The value ~\\sqrt3~ exceeds 1, so it cannot be a sine.",
  "Tangent takes every real value, including 4. Thus the inverse cosine at ~-1~, inverse tangent at 4 and inverse sine at 1 are all real.",
  ["~\\cos^{-1}(-1)~","~\\sin^{-1}(\\sqrt3)~","~\\tan^{-1}(4)~","~\\sin^{-1}(1)~"]);
ask("A camera tilted below level","A camera looks towards a point 3 m below it and 4 m away horizontally. Taking angles above the horizontal as positive, find its signed tilt in degrees to 2 decimal places.",
  point,start(4,-3,0),"-36.87","Use vertical change over horizontal distance, then inverse tangent in degree mode.",
  "The viewing ray points to ~(4,-3)~ relative to the camera. Its slope is ~-3/4~.",
  "The required angle lies between ~-90^\\circ~ and 0°. It is ~\\tan^{-1}(-3/4)=-36.869897\\ldots^\\circ~, giving ~-36.87^\\circ~.","precision");

section("Test when an inverse returns the starting angle",undefined,14,[21,23,25,27],
  "For ~\\sin^{-1}(\\sin x)~, find the height on the unit circle and then pick the angle on the principal branch with that height. The answer equals x only when x is in the principal interval. Use the horizontal coordinate for cosine or the slope for tangent. Always check that the inner expression exists before applying the inverse.",
  ["Follow two different paths","For ~x=120^\\circ~, the sine is ~\\sqrt3/2~. The principal angle with that sine is 60°, so ~\\sin^{-1}(\\sin120^\\circ)=60^\\circ~. For the same x, ~\\cos^{-1}(\\cos120^\\circ)=120^\\circ~ because 120° is already on the principal cosine branch."]);
ask("Return to the right semicircle","Evaluate ~\\sin^{-1}(\\sin150^\\circ)~ in degrees.",
  fold,start(5,0,0),30,"Look for the other point with the same height.",
  "The sine of 150° is ~1/2~. Its reference angle is 30°.",
  "The angle 150° lies outside the inverse sine range. The principal angle with sine ~1/2~ is 30°.");
ask("Reverse a clockwise rotation","Find ~\\cos^{-1}(\\cos(-135^\\circ))~ in degrees.",
  fold,start(-3,1,1),135,"Reflection across the horizontal axis preserves the cosine.",
  "The horizontal coordinate is ~-\\sqrt2/2~. The original direction is below the x-axis.",
  "On the upper semicircle the matching horizontal coordinate occurs at 135°. This is in the principal range.");
ask("Fold a tangent angle","Write ~\\tan^{-1}(\\tan(5\\pi/6))=k\\pi~. Find k.",
  fold,start(5,2,0),"-1/6","Two opposite rays have the same slope. Move through half a turn.",
  "Subtract ~\\pi~ from ~5\\pi/6~ to obtain ~-\\pi/6~. The tangent is unchanged.",
  "This angle lies strictly between ~-\\pi/2~ and ~\\pi/2~, so the principal coefficient is ~-1/6~.");
ask("A missing inner value","Which statement is correct about ~\\tan^{-1}(\\tan270^\\circ)~?",
  fold,start(9,2,0),"The inner tangent is undefined.","Check the original direction before using the inverse function.",
  "At 270° the point is ~(0,-1)~. The slope would be ~-1/0~, which is undefined.",
  "There is no real input for the inverse tangent here. Neither endpoint of its output interval is a possible answer.",
  ["The answer is 270°.","The answer is −90°.","The answer is 90°.","The inner tangent is undefined."]);
ask("Compare two inverse operations","At ~x=7\\pi/4~, the principal values of ~\\sin^{-1}(\\sin x)~ and ~\\cos^{-1}(\\cos x)~ are ~a\\pi~ and ~b\\pi~. Give a, then b.",
  fold,start(7,0,1),["-1/4","1/4"],"The original point lies in quadrant IV. Decide whether to keep its height or horizontal coordinate.",
  "The height is ~-\\sqrt2/2~. The right semicircle gives ~-\\pi/4~ as the principal sine angle.",
  "The horizontal coordinate is ~\\sqrt2/2~. The upper semicircle gives ~\\pi/4~ as the principal cosine angle. Thus ~a=-1/4~ and ~b=1/4~.","ordered");
ask("Start with an inverse instead","Calculate ~\\cos(\\sin^{-1}(-3/5))~ exactly.",
  point,start(4,-3,1),"4/5","Choose the correct sign using the range of inverse sine.",
  "Let ~u=\\sin^{-1}(-3/5)~. Then ~\\sin u=-3/5~ and u lies on the right semicircle, below the x-axis.",
  "For hypotenuse 5 and vertical change ~-3~, the horizontal coordinate is ~\\sqrt{25-9}=4~. Hence ~\\cos u=4/5~.");
ask("Principal angle or another solution?","A student writes ~\\sin^{-1}(\\sin x)=x~. For which of these degree values of x is the statement true? Select all that apply.",
  fold,start(-2,0,1),"−90°|45°|90°","Use the full principal interval, including its two endpoints.",
  "The principal interval is ~[-90^\\circ,90^\\circ]~. It contains ~-90^\\circ~, 45° and 90°.",
  "Although 135° and 45° have the same sine, the inverse returns 45° for both. Hence 135° fails the statement.",
  ["−90°","45°","90°","135°"]);

section("Exit check",undefined,6,[28,29,30],
  "Identify whether the question asks for a ratio or for an angle. Check the sign, angle unit and allowed branch. Keep a surd exact until a decimal answer is requested.",
  ["One last branch check","A ray through ~(-3,3)~ has slope ~-1~. Its direction in the first full anticlockwise turn is 135°. The principal value of ~\\tan^{-1}(-1)~ is instead ~-45^\\circ~. Both rays lie on the same straight line."]);
ask("A rotation beyond 360°","Evaluate ~2\\sin(13\\pi/6)-2\\cos(13\\pi/6)\\tan(13\\pi/6)~ exactly.",
  unit,start(1,1,1),0,"Reduce by one turn. Work with exact ratios for 30°.",
  "The terminal angle is ~\\pi/6~. Its sine is ~1/2~, its cosine ~\\sqrt3/2~ and its tangent ~\\sqrt3/3~.",
  "Substitution gives ~1-2(\\sqrt3/2)(\\sqrt3/3)=1-1=0~. Cosine is non-zero here.");
ask("A negative coordinate, a positive angle","The terminal point of a ray on the unit circle has horizontal coordinate ~-1/2~. Find the principal inverse cosine of that coordinate in degrees.",
  inverse,start(-1,1,0),120,"Choose the point on the upper semicircle.",
  "The reference angle is 60°. A negative horizontal coordinate on the upper semicircle requires quadrant II.",
  "Subtract from 180° to get the principal angle ~180^\\circ-60^\\circ=120^\\circ~.");
ask("A signed result after two operations","Find the exact value of ~\\sin(\\tan^{-1}(-5/12))~.",
  point,start(12,-5,0),"-5/13","The principal tangent angle has positive horizontal component here. Use a ray with slope ~-5/12~.",
  "The ray through ~(12,-5)~ is on the right semicircle after normalisation. Its slope is ~-5/12~, and the original point is ~\\sqrt{144+25}=13~ units from O.",
  "The vertical coordinate on the unit circle is ~-5/13~. This is the required sine.");

export const p1ExactRatiosDeck=assemble(advancedLessons.find(l=>l.id==="p1ExactRatios")!,groups,cards,{model:fold,seed:start(4,0,0)},{
  hook:"A calculator takes the sine of 120°, then applies inverse sine. Why does it show 60°? Follow the two rays and see what the first operation kept.",
  objective:"Derive exact ratios, use the signs of unit-circle coordinates and interpret the principal values of inverse sine, cosine and tangent.",
  success:"I can work exactly with angles in any quadrant and explain why applying an inverse may return a different angle.",
  codes:"9709 P1 · 1.5 Trigonometry · Exact and inverse values",
  homework:"Find the exact sine, cosine and tangent of −300°. A ray passes through (5, −12). Find its three ratios. Evaluate the principal angles returned by inverse sine, inverse cosine and inverse tangent after applying the matching function to 225°.",
  examples,notes:[
    ["Special triangles","Use sides ~1,\\sqrt3,2~ for 30° and 60°, and ~1,1,\\sqrt2~ for 45°."],
    ["Coordinates","At unit distance ~x=\\cos\\theta~ and ~y=\\sin\\theta~. Tangent is ~y/x~ provided ~x\\ne0~."],
    ["Inverse sine","Input ~[-1,1]~, output ~[-\\pi/2,\\pi/2]~."],
    ["Inverse cosine","Input ~[-1,1]~, output ~[0,\\pi]~."],
    ["Inverse tangent","Any real input, output ~(-\\pi/2,\\pi/2)~."]
  ]
});
