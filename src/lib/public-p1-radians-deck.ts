import {advancedLessons} from "./public-advanced-lessons";
import type {P1RadiansModel} from "./public-p1-radians-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1RadiansModel>();
const bend="p1RadianRatio",slice="p1TurnSlices",dial="p1DegreeScale",units="p1AngleUnits",ray="p1SameRay";
const start=(...v:number[])=>[...v,0];


section("Bend a radius into an arc",undefined,10,[1,2,4,5],
  "One radian is the angle at the centre of a circle subtended by an arc as long as the radius. If an arc of length s lies on a circle of radius r, its angle in radians is ~s/r~. Measure both lengths in the same units. The ratio stays fixed when a drawing is enlarged.",
  ["Mark the rim with a string","A string 15 cm long follows the rim of a disc of radius 6 cm. It covers two radius lengths and 3 cm more. That extra length is half a radius, so the angle is ~15/6=5/2~ radians. A disc twice as large with a 30 cm string gives ~30/12=5/2~ radians again."]);
ask("Make one radian","A 4 cm thread lies along the rim of a circle of radius 4 cm. Find the angle it makes at the centre, in radians.",
  bend,start(4,4,1),1,"How many radius lengths fit along this arc?",
  "The thread measures an arc, so divide its length by the radius. Both measurements are in centimetres.",
  "The ratio is ~4/4=1~. This is exactly the defining angle of one radian.");
ask("A partial radius length","A curved scale marks a 9 cm arc on a circle of radius 6 cm. Find the angle in radians.",
  bend,start(9,6,1),"3/2","Straighten the arc and compare it with a 6 cm ruler.",
  "The arc contains one complete radius length with 3 cm left over. That extra length is ~3/6=1/2~ of a radius.",
  "The angle is ~1+1/2=3/2~ radians. The two length units cancel.");
ask("Fix the units first","A metal strip follows an arc of length 80 mm on a wheel of radius 5 cm. Find its central angle in radians.",
  bend,start(8,5,1),"8/5","Convert the two measurements to the same unit before dividing.",
  "The arc length is ~80/10=8~ cm. The radius is 5 cm.",
  "The ratio is ~8/5~ radians. Using ~80/5~ would mix millimetres and centimetres.");
ask("Enlarge the whole diagram","An arc of length 7 cm on a circle of radius 3 cm is enlarged by a scale factor of 3. Enter the new arc length in cm, followed by the angle in radians.",
  bend,start(7,3,3),[21,"7/3"],"Multiply each length by 3. Then compare the two enlarged lengths.",
  "The enlarged arc is ~3(7)=21~ cm and the new radius is ~3(3)=9~ cm.",
  "The angle is ~21/9=7/3~ radians. The common scale factor disappears from the ratio.","ordered");
ask("Arc or chord?","A circle has radius 5 cm and a minor arc of length 5 cm. Select every true statement.",
  bend,start(5,5,1),"The central angle is 1 radian.|The chord is shorter than 5 cm.",
  "The arc follows the circumference. The chord is the direct segment joining its endpoints.",
  "The angle at the centre is ~5/5=1~ radian. The straight segment between the two endpoints is shorter than the curved path.",
  "The chord therefore measures less than 5 cm. An angle of 60° would be ~\\pi/3~ radians, slightly larger than 1 radian.",
  ["The central angle is 1 radian.","The central angle is exactly 60°.","The chord is shorter than 5 cm.","The chord is 5 cm long."]);

section("Count fractions of a full turn",undefined,10,[6,8,9],
  "A complete circumference is ~2\\pi r~, so one full turn measures ~2\\pi r/r=2\\pi~ radians. A half turn is ~\\pi~ radians and a quarter turn is ~\\pi/2~. In this lesson anticlockwise rotations are positive and clockwise rotations are negative.",
  ["Index a rotating plate","A plate has 12 equally spaced stops. Each step is ~2\\pi/12=\\pi/6~ radians. Five steps clockwise give ~-5\\pi/6~ radians. In degrees this is ~-5(360/12)=-150^\\circ~. The sign records the direction."]);
ask("A single division","A full turn is split into eight equal sectors. One sector has central angle ~a\\pi~ radians. Find a.",
  slice,start(1,8,0),"1/4","Divide the radian measure of the whole turn by 8.",
  "One sector has angle ~2\\pi/8=\\pi/4~ radians.",
  "The multiplier of ~\\pi~ is ~1/4~. The sector is one eighth of a turn.");
ask("Through more than half a turn","A pointer moves anticlockwise through 7 of 10 equal divisions. Enter its angle in degrees.",
  slice,start(7,10,0),252,"Each division is one tenth of 360°.",
  "One division measures ~360/10=36~ degrees. Seven divisions give ~7(36)=252~ degrees.",
  "This exceeds 180°, as expected for a move through more than half a turn.");
ask("Choose the signed rotation","A wheel turns clockwise through five of six equal divisions. Which value gives the actual rotation in radians?",
  slice,start(5,6,1),"~-5\\pi/3~","Clockwise is negative. Keep all five steps in the rotation.",
  "Each division gives ~2\\pi/6=\\pi/3~. Moving five steps clockwise gives ~-5\\pi/3~.",
  "A short anticlockwise move of ~\\pi/3~ ends on the same ray but describes a different rotation.",
  ["~5\\pi/3~","~-5\\pi/6~","~\\pi/3~","~-5\\pi/3~"]);
ask("Combine complete and partial turns","A motor makes 11 positive steps. Four steps make a complete turn. Express the total rotation as ~a\\pi~ radians. Enter a.",
  slice,start(11,4,0),"11/2","Keep the full turns. Each step is one quarter of a rotation.",
  "A step is ~2\\pi/4=\\pi/2~. The total is ~11\\pi/2~ radians.",
  "Two complete turns contribute ~4\\pi~ and three more steps contribute ~3\\pi/2~. Their sum confirms ~a=11/2~.");
ask("Reconstruct the scale","Three equal anticlockwise steps together measure ~2\\pi/5~ radians. How many such single steps make one complete turn?",
  slice,start(3,15,0),15,"First divide the total angle by 3 to obtain one step.",
  "One step measures ~(2\\pi/5)/3=2\\pi/15~ radians.",
  "The number of steps in ~2\\pi~ is ~2\\pi/(2\\pi/15)=15~. Each fifth of a turn needs three steps.");

section("Change units exactly",undefined,11,[11,12,14,16],
  "Since ~180^\\circ=\\pi~ radians, multiply a degree value by ~\\pi/180~ to get radians. Multiply a radian value by ~180/\\pi~ to get degrees. If the angle contains ~\\pi~, cancel it algebraically before using a calculator.",
  ["Two equivalent labels","Convert ~126^\\circ~ to radians. The ratio ~126/180~ reduces to ~7/10~, so the angle is ~7\\pi/10~ radians. Reverse the conversion by multiplying by ~180/\\pi~. The result is ~7(18)=126~ degrees."]);
ask("Reduce the coefficient","Write ~110^\\circ~ as ~a\\pi~ radians. Enter a as an exact fraction.",
  dial,start(11,2,0),"11/18","Use the fraction of a half turn.",
  "Multiply 110 by ~\\pi/180~ to get ~110\\pi/180~.",
  "Divide the numerator and denominator by 10. The angle is ~11\\pi/18~ radians, giving ~a=11/18~.");
ask("Preserve the sign","A directed angle is ~-135^\\circ~. Which expression gives exactly that rotation in radians?",
  dial,start(-9,3,0),"~-3\\pi/4~","Convert the size of the angle, then retain its clockwise direction.",
  "The multiplier is ~-135/180=-3/4~ after division by 45.",
  "Thus the angle is ~-3\\pi/4~ radians. Adding a full turn would change the rotation being described.",
  ["~-3\\pi/4~","~3\\pi/4~","~-3\\pi/2~","~5\\pi/4~"]);
ask("A reflex angle","A scanner turns anticlockwise through ~315^\\circ~. Express the rotation as ~a\\pi~ radians and enter a.",
  dial,start(21,3,0),"7/4","The angle is 45° less than a full turn.",
  "A full turn is ~2\\pi~ and ~45^\\circ=\\pi/4~ radians.",
  "Subtract to get ~2\\pi-\\pi/4=7\\pi/4~. The answer exceeds ~\\pi~, as a reflex angle should.");
ask("Cancel before multiplying","Convert ~5\\pi/12~ radians to degrees.",
  dial,start(5,3,1),75,"The factor ~180/\\pi~ cancels the π in the angle.",
  "Compute ~(5\\pi/12)(180/\\pi)=5(180/12)~.",
  "Since ~180/12=15~, the result is ~5(15)=75~ degrees.");
ask("A fifth of a turn","Select every expression equal to ~72^\\circ~.",
  dial,start(4,4,0),"~2\\pi/5~ radians|~4\\pi/10~ radians|One fifth of a complete turn",
  "Reduce both the fraction of 180° and the fraction of 360°.",
  "The radian measure is ~72\\pi/180=2\\pi/5=4\\pi/10~. The fraction of a complete turn is ~72/360=1/5~.",
  "The value ~\\pi/5~ radians is only 36°, half the required angle.",
  ["~2\\pi/5~ radians","~\\pi/5~ radians","~4\\pi/10~ radians","One fifth of a complete turn"]);
ask("Near a full turn","A rotation is ~11\\pi/6~ radians. Find its degree measure.",
  dial,start(22,3,1),330,"Express the angle as a full turn minus a familiar angle.",
  "Subtract from ~2\\pi=12\\pi/6~. The missing part is ~\\pi/6=30^\\circ~.",
  "The required angle is ~360^\\circ-30^\\circ=330^\\circ~. This also equals ~11(180/6)~ degrees.");

section("Check the unit before rounding",undefined,10,[17,19,21],
  "A number alone does not tell a calculator which unit you intend. Identify the given unit first. One radian is ~180/\\pi~ degrees, between 57° and 58°. Use that estimate to detect a reversed factor. Keep the full value of π until the final rounding step.",
  ["The same digits on two displays","A setting of 2 radians gives ~2(180/\\pi)\\approx114.59^\\circ~. A setting of 2 degrees gives ~2\\pi/180=\\pi/90\\approx0.03491~ radians. Only the first rotation passes a right angle."]);
ask("Estimate one radian","A circular arc has the same length as the radius. What is the angle at the centre in degrees, to the nearest degree?",
  units,start(1,1,0),57,"Start from the definition of one radian.",
  "The central angle is 1 radian, so its degree measure is ~180/\\pi=57.2957\\ldots~.",
  "The decimal part is below 0.5, so the nearest whole degree is 57°.");
ask("A decimal rotation","Convert 2.5 radians to degrees, giving your answer to one decimal place.",
  units,start(5,2,0),143.2,"Multiply by ~180/\\pi~ and round once.",
  "The degree measure is ~2.5(180/\\pi)=450/\\pi=143.2394\\ldots~.",
  "The hundredths digit is 3. The required value is 143.2°.");
ask("Read a setting of 12°","Convert ~12^\\circ~ to radians, correct to three decimal places.",
  units,start(12,1,1),0.209,"An angle much smaller than 57° should be less than one radian.",
  "Calculate ~12\\pi/180=\\pi/15=0.209439\\ldots~ radians.",
  "The fourth decimal digit is 4, so the rounded answer is 0.209 radians.");
ask("Just beyond a right angle","Classify a positive rotation of 1.6 radians.",
  units,start(16,4,0),"Obtuse","Compare 1.6 with ~\\pi/2~ and ~\\pi~.",
  "A right angle measures ~\\pi/2=1.5707\\ldots~ radians and a straight angle measures ~\\pi=3.1415\\ldots~ radians.",
  "Since ~\\pi/2<1.6<\\pi~, the angle is obtuse. The value 1.6° would describe a very small acute angle.",
  ["Acute","Right","Obtuse","Reflex"]);
ask("Spot the wrong unit","A robot is meant to turn ~3~ radians. A display instead shows a 3° rotation. Which statement describes the intended turn?",
  units,start(3,1,0),"It is between 170° and 180°.","Three radians is just short of π radians.",
  "Convert using ~3(180/\\pi)=540/\\pi\\approx171.89^\\circ~.",
  "The intended turn is between 170° and 180°. A 3° turn would measure ~\\pi/60~ radians.",
  ["It is between 0° and 5°.","It is between 80° and 90°.","It is between 170° and 180°.","It is exactly 180°."]);

section("Separate the rotation from the final ray",undefined,12,[22,23,25,27],
  "Adding an integer number of full turns changes the rotation but leaves the final direction unchanged. Angles on the same ray differ by ~2n\\pi~ radians for an integer n. A specified interval selects one representative. Check which endpoint belongs to that interval.",
  ["Choose the requested representative","Starting at ~-13\\pi/6~, add ~2\\pi=12\\pi/6~ to get ~-\\pi/6~. This is in ~(-\\pi,\\pi]~. Add one more full turn for ~11\\pi/6~ in ~[0,2\\pi)~. The three angles end on the same ray."]);
ask("Remove a complete turn","Find the angle ~a\\pi~ in ~[0,2\\pi)~ on the same final ray as ~13\\pi/6~. Enter a.",
  ray,start(13,6,0),"1/6","Subtract ~2\\pi~ using denominator 6.",
  "One full turn is ~12\\pi/6~. Subtract it from ~13\\pi/6~ to leave ~\\pi/6~.",
  "This is already in the required interval. The multiplier a is ~1/6~.");
ask("Start clockwise","Express the direction of ~-7\\pi/4~ as an angle in ~[0,2\\pi)~. Give this angle in degrees.",
  ray,start(-7,4,0),45,"Add one full turn before converting units.",
  "Adding ~8\\pi/4~ to ~-7\\pi/4~ gives ~\\pi/4~.",
  "Convert to degrees using ~(\\pi/4)(180/\\pi)=45~. The original clockwise rotation ends on this same ray.");
ask("A signed interval","The final ray of ~5\\pi/3~ is also reached by ~a\\pi~ with ~-\\pi<a\\pi\\le\\pi~. Find a.",
  ray,start(5,3,1),"-1/3","The original angle exceeds the upper end of the specified interval.",
  "Subtract ~2\\pi=6\\pi/3~ from ~5\\pi/3~. This gives ~-\\pi/3~.",
  "This negative angle lies in the interval and has coefficient ~-1/3~.");
ask("A boundary direction","Which angle in ~(-\\pi,\\pi]~ lies on the same final ray as ~-3\\pi~?",
  ray,start(-6,2,1),"~\\pi~","Look closely at the round and square brackets of the interval.",
  "Adding ~2\\pi~ gives ~-\\pi~, which is excluded from the interval.",
  "Add ~2\\pi~ again to obtain ~\\pi~. This upper endpoint is included, so it is the unique valid representative.",
  ["~-\\pi~","~0~","~\\pi~","~2\\pi~"]);
ask("Read the entire motion","A pointer rotates through ~17\\pi/4~ radians anticlockwise. Enter the number of complete turns, followed by the remaining angle in degrees.",
  ray,start(17,4,0),[2,45],"Count how many groups of eight quarters of π are present.",
  "Write ~17\\pi/4=16\\pi/4+\\pi/4=4\\pi+\\pi/4~.",
  "The term ~4\\pi~ gives two full turns. The remainder ~\\pi/4~ is 45°.","ordered");
ask("Same direction, different journeys","Select every angle ending on the same ray as ~-\\pi/3~ when measured from the same starting ray.",
  ray,start(-1,3,0),"~5\\pi/3~|~-7\\pi/3~|~11\\pi/3~","Subtract the given angle from each option and check for whole multiples of ~2\\pi~.",
  "The differences for ~5\\pi/3~, ~-7\\pi/3~ and ~11\\pi/3~ are ~2\\pi~, ~-2\\pi~ and ~4\\pi~ respectively.",
  "The difference for ~2\\pi/3~ is only ~\\pi~, half a turn. It ends on the opposite ray.",
  ["~5\\pi/3~","~2\\pi/3~","~-7\\pi/3~","~11\\pi/3~"]);

section("Exit check",undefined,7,[28,29,30],
  "Decide whether you need the full directed rotation, an angle in a specified interval or an arc-to-radius ratio. Convert lengths to the same unit and keep exact fractions of π where possible.",
  ["Read the wording","A platform rotates clockwise through one and a quarter turns. The directed angle is ~-(5/4)(2\\pi)=-5\\pi/2~ radians. To describe the final direction in ~[0,2\\pi)~, add two full turns to obtain ~3\\pi/2~."]);
ask("An angle from mixed lengths","An arc of length 1.8 m lies on a circle of radius 80 cm. Find the angle in radians.",
  bend,start(9,4,2),"9/4","Convert the arc to centimetres. The model uses a one-tenth scale drawing.",
  "The arc length is 180 cm. The central angle is ~180/80=9/4~ radians.",
  "The 18 cm arc and 8 cm radius in the model give the same ratio, so the scale drawing preserves the angle.");
ask("Restore the rotation","A turn through ~390^\\circ~ is written as ~a\\pi~ radians. Give a for the full rotation.",
  slice,start(13,12,0),"13/6","Keep the complete turn in the measurement.",
  "Multiply 390 by ~\\pi/180~. Dividing numerator and denominator by 30 gives ~13\\pi/6~.",
  "Thus ~a=13/6~. Removing the full turn would give only the final direction.");
ask("A clockwise finish","A shaft rotates through ~-11\\pi/6~ radians. Write its final direction as ~a\\pi~ in ~[0,2\\pi)~. Find a.",
  ray,start(-11,6,0),"1/6","Add just enough full turns to reach the required interval.",
  "Add ~2\\pi=12\\pi/6~. The new angle is ~(-11+12)\\pi/6=\\pi/6~.",
  "This lies between zero and one full turn, so ~a=1/6~. The final direction is 30° anticlockwise from the start.");

export const p1RadiansDeck=assemble(advancedLessons.find(l=>l.id==="p1Radians")!,groups,cards,{model:bend,seed:start(4,4,1)},{
  hook:"A thread as long as a radius is bent around a rim. Why does it mark the same angle on a small wheel and a giant one?",
  objective:"Define a radian from an arc, convert exactly between radians and degrees and distinguish total rotation from final direction.",
  success:"I can explain why one full turn is 2π radians, choose the correct conversion factor and handle negative angles and repeated turns.",
  codes:"9709 P1 · 1.4 Circular measure · Radians and degrees",
  homework:"A thread 32 cm long lies along a circle of radius 200 mm. Find the angle in radians. Convert ~-225^\\circ~ to radians exactly. A turn through ~29\\pi/6~ radians ends in which direction in ~[0,2\\pi)~? Give the number of complete turns as well.",
  examples,notes:[
    ["Definition","One radian is the central angle for an arc equal in length to the radius."],
    ["Scale","Divide arc length by radius in matching units. Enlarging both lengths preserves their ratio."],
    ["Half turn","Use ~180^\\circ=\\pi~ radians to choose the conversion factor."],
    ["Check","One radian is about 57.3°. Keep π until the last calculation."],
    ["Direction","Two angles have the same final ray when their difference is an integer multiple of ~2\\pi~."]
  ]
});
