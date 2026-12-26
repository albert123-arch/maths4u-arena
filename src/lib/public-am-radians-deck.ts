import {additionalLessons} from "./public-additional-lessons";
import type {AmRadiansModel} from "./public-am-radians-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmRadiansModel>();
const arc="amRadianArc",turn="amTurnUnits",match="amAnglePairs",estimate="amRadianScale",split="amAnglePartition";
const start=(...values:number[])=>[...values,0];

section("Make a radian",undefined,9,[1,3,5],
  "Take a piece of string one radius long and lay it along the circumference. The angle at the centre between its ends is one radian. For an arc of length s on a circle of radius r, the central angle in radians is ~\\theta=s/r~. Use the same length unit for both. The symbol rad labels an angle measured in radians.",
  ["Measure along the rim","On a circle of radius 4 cm, an arc of 10 cm takes two full radius lengths and a further half. Its angle is ~10/4=5/2~ rad. Straightening the string keeps its length. Joining the ends with a chord would shorten the path."]);
ask("One radius on the rim","A circular dial has radius 5 cm. A marked arc is 5 cm long. Find its central angle in radians.",arc,start(5,5),1,
  "Count how many radius lengths fit along the marked arc.","Both lengths are in cm. The ratio is ~s/r=5/5~.",
  "The arc is exactly one radius long, so the central angle is 1 rad.");
ask("A whole radius and a part","A roller has radius 6 cm. An ink mark follows 9 cm of its rim. What angle in radians does the mark subtend at the centre?",arc,start(6,9),1.5,
  "Divide the curved length by the radius.","One length of 6 cm leaves 3 cm. The extra piece is half a radius.",
  "Thus ~\\theta=9/6=3/2~ rad.");
ask("Scale the drawing","A circular sign has radius 4 cm and marked arc length 6 cm. A larger copy has radius 8 cm and arc length 12 cm. Which two statements are true?",arc,start(8,12),"Both angles are ~3/2~ rad.|Both lengths have doubled.",
  "Find the angle from the ratio in each drawing.","The two ratios are ~6/4=3/2~ and ~12/8=3/2~. Doubling the numerator and denominator preserves the ratio.",
  "Both lengths have doubled while the angle has stayed the same. Changing the size of a circle alone does not change the unit radian.",
  ["Both angles are ~3/2~ rad.","The larger angle is 3 rad.","Both lengths have doubled.","The smaller angle is ~2/3~ rad."]);
ask("Almost a full turn","A wheel has radius 3 cm. An arc measures 18 cm around the rim. Which statement describes its central angle?",arc,start(3,18),"It is 6 rad, just short of one turn.",
  "The circumference is ~2\\pi r~, slightly more than six radius lengths.","The angle is ~18/3=6~ rad. The full circumference is ~6\\pi~ cm, about 18.85 cm.",
  "The marked arc is shorter than the circumference, so the angle is just under a complete turn.",
  ["It is exactly one turn.","It is 6 rad, just short of one turn.","It is 6 degrees.","It is greater than one turn."]);
ask("Arc or chord?","An arc on a circle of radius 4 cm has length 4 cm. A student claims that the straight chord joining its ends is also 4 cm. Which statement is correct?",arc,start(4,4),"The angle is 1 rad and the chord is shorter than 4 cm.",
  "Compare the straight path with the curved one joining the same two points.","The angle is ~4/4=1~ rad because the length is measured along the arc.",
  "The chord is a straight segment and is shorter than this curved path. Using its length in place of the arc would give the wrong angle.",
  ["The angle is 1 rad and the chord is shorter than 4 cm.","The angle is 1 rad and both paths have equal length.","The angle is 4 rad because the radius is 4 cm."]);

section("Use a half turn as the reference",undefined,10,[6,7,9,10],
  "A full circumference is ~2\\pi r~, so a full turn measures ~2\\pi~ rad. A half turn gives ~180^\\circ=\\pi~ rad. Multiply degrees by ~\\pi/180~ to obtain radians. Multiply radians by ~180/\\pi~ to obtain degrees. If a question asks for k in ~k\\pi~, enter the coefficient only.",
  ["A fraction of a half turn","A turn of ~105^\\circ~ is ~105/180=7/12~ of a half turn. Its exact radian measure is ~7\\pi/12~. In reverse, ~7\\pi/12\\times180/\\pi=105~ degrees."]);
ask("Quarter turn","Write ~90^\\circ~ as ~k\\pi~ rad. Enter k.",turn,start(90,0),"1/2",
  "A quarter of a full turn is half of a half turn.","A half turn is ~\\pi~ rad. We need the fraction ~90/180=1/2~.",
  "The angle is ~\\pi/2~ rad, so ~k=1/2~.");
ask("Cancel common factors","A rotating arm sweeps ~150^\\circ~. Express this as ~k\\pi~ rad and enter k.",turn,start(150,0),"5/6",
  "Compare 150 with 180 and divide both by 30.","Use ~150\\times\\pi/180=150\\pi/180~.",
  "Cancelling 30 gives ~5\\pi/6~ rad. Thus ~k=5/6~.");
ask("Beyond a half turn","A handle turns through ~225^\\circ~. How many multiples of ~\\pi~ radians is this? Enter the coefficient.",turn,start(225,0),"5/4",
  "The coefficient must exceed 1 because the angle exceeds 180 degrees.","The turn is ~180^\\circ+45^\\circ~. The extra 45 degrees is one quarter of a half turn.",
  "This gives ~\\pi+\\pi/4=5\\pi/4~ rad. The coefficient is ~5/4~.");
ask("Two different fractions","A pointer turns through ~330^\\circ~. Give k in ~k\\pi~ rad, then give the fraction of a full turn.",turn,start(330,0),["11/6","11/12"],
  "Use 180 for the coefficient of pi and 360 for the fraction of a full turn.","The coefficient is ~330/180=11/6~, so the angle is ~11\\pi/6~ rad.",
  "A full turn is ~2\\pi~ rad. The fraction travelled is ~330/360=11/12~.","ordered");
ask("Convert back to degrees","A camera rotates through ~7\\pi/9~ rad. Give its angle in degrees.",turn,start(140,1),140,
  "Divide one half turn into nine equal parts.","Each ninth of ~\\pi~ rad is ~180/9=20~ degrees.",
  "Seven such parts give ~7(20)=140~ degrees.");
ask("Same direction, different travel","A mark starts on the right of a circular dial. Compare a turn of zero with a turn of ~2\\pi~ rad. Which two statements are true?",turn,start(360,1),"The final directions coincide.|The second turn covers the whole circumference.",
  "Follow the route as well as the final ray.","Zero radians leaves the mark still. A turn of ~2\\pi~ rad takes it all the way around and back to its start.",
  "The final directions agree, but the distances travelled along the rim differ by one circumference.",
  ["The final directions coincide.","The second turn covers the whole circumference.","The two angles have the same numerical measure.","The second turn is 180 degrees."]);

section("Match exact angle cards",undefined,9,[12,14,16],
  "Choose a matching angle before checking the arcs. One partner can compare with a right angle or half turn while the other simplifies the fraction. Swap units to check in the opposite direction. A diagram gives an estimate. The conversion gives the exact match.",
  ["Use the nearest landmark","The angle ~210^\\circ~ is 30 degrees past a half turn. Add ~\\pi/6~ to ~\\pi~ to get ~7\\pi/6~ rad. The fraction ~7/6~ is greater than 1 and less than ~3/2~, as expected."]);
ask("Match an obtuse angle","Which card is equal to ~135^\\circ~?",match,start(1,0,0),"~3\\pi/4~ rad",
  "135 degrees is halfway between 90 and 180 degrees.","Calculate ~135/180=3/4~. This is three quarters of a half turn.",
  "The matching angle is ~3\\pi/4~ rad.",
  ["~\\pi/4~ rad","~2\\pi/3~ rad","~3\\pi/4~ rad","~5\\pi/4~ rad"]);
ask("One fifth of a turn","Radii to the five vertices of an inscribed regular pentagon divide a circle into five equal sectors. Each central angle is ~2\\pi/5~ rad. Find one angle in degrees.",match,start(2,0,1),72,
  "A full turn contains all five sectors.","The five angles sum to ~2\\pi~ rad, or 360 degrees.",
  "Each angle is ~360/5=72~ degrees. Equivalently ~2\\pi/5\\times180/\\pi=72~.");
ask("Spot the reflex angle","A dial turns anticlockwise by ~315^\\circ~. Which card describes the angle actually swept?",match,start(3,0,0),"~7\\pi/4~ rad",
  "The unused part of the circle is only 45 degrees.","A complete turn is ~2\\pi~ and 45 degrees is ~\\pi/4~.",
  "Subtract to get ~2\\pi-\\pi/4=7\\pi/4~ rad. The short remaining angle is different from the swept angle.",
  ["~5\\pi/4~ rad","~3\\pi/2~ rad","~\\pi/4~ rad","~7\\pi/4~ rad"]);
ask("A less familiar conversion","The gap between two spokes is ~35^\\circ~. Write it as ~k\\pi~ rad. Enter k exactly.",match,start(4,0,0),"7/36",
  "Use the fraction of a half turn and reduce it by 5.","The measure is ~35\\pi/180~ rad.",
  "Simplifying gives ~7\\pi/36~ rad. An early decimal approximation would lose the exact value.");
ask("Two correct descriptions","The central angle of a sector is ~2\\pi/3~ rad. Choose both equivalent descriptions.",match,start(5,0,1),"~120^\\circ~|One third of a full turn",
  "Compare with both pi and twice pi.","Multiplying by ~180/\\pi~ gives ~2(180)/3=120~ degrees.",
  "The fraction of a full turn is ~(2\\pi/3)/(2\\pi)=1/3~.",
  ["~120^\\circ~","~240^\\circ~","One third of a full turn","Two thirds of a full turn"]);

section("Estimate and check",undefined,10,[17,18,19,21],
  "One radian is between 45 and 60 degrees. Use ~180/\\pi~ degrees per radian and keep the full value of ~\\pi~ in calculations. Write a degree symbol only for degrees. The angle 2 rad is very different from ~2^\\circ~. Compare each estimate with a nearby familiar angle.",
  ["A turn of 1.5 radians","A right angle is ~\\pi/2\\approx1.571~ rad, so 1.5 rad should be a little less than 90 degrees. Calculate ~1.5(180/\\pi)\\approx85.944~ degrees. This rounds to 86 degrees."]);
ask("How large is one radian?","Convert 1 rad to degrees, to the nearest whole degree.",estimate,start(10,60),57,
  "Divide the degrees in a half turn by its radian measure.","The conversion is ~180/\\pi\\approx57.2958~ degrees.",
  "The nearest whole number is 57. The turn is slightly smaller than 60 degrees.");
ask("Round at the end","A lever moves through 2.4 rad. Find the nearest whole number of degrees.",estimate,start(24,135),138,
  "Keep the full conversion factor. The answer is close to a rounding boundary.","Compute ~2.4(180/\\pi)=432/\\pi\\approx137.5099~.",
  "This rounds to 138 degrees. Using only 57 degrees per radian gives 136.8 and an incorrect rounded result.");
ask("Which side of a straight angle?","An arc subtends 3.2 rad. Select two correct statements.",estimate,start(32,180),"The angle is reflex.|The nearest whole degree is 183.",
  "Compare 3.2 with pi before converting.","We have ~\\pi<3.2<2\\pi~. This places the angle beyond a straight angle and below a full turn.",
  "Converting gives ~3.2(180/\\pi)\\approx183.3465~ degrees, which rounds to 183 degrees.",
  ["The angle is acute.","The angle is reflex.","The nearest whole degree is 183.","The angle is below 180 degrees."]);
ask("A decimal radian measure","A rotor moves through 4.8 rad. Convert the angle to degrees, correct to two decimal places.",estimate,start(48,270),275.02,
  "The angle is just above ~3\\pi/2~ rad.","Multiplying by ~180/\\pi~ gives ~864/\\pi\\approx275.01974~ degrees.",
  "The third decimal digit is 9, so the answer is 275.02 degrees.");
ask("Are rounded angles identical?","Two instruments read 2 rad and ~115^\\circ~. Treat the readings as exact. Which angle is larger?",estimate,start(20,115),"The 115 degree angle is larger.",
  "Do not round to a whole degree before comparing.","The radian reading is ~360/\\pi\\approx114.5916~ degrees.",
  "The 115 degree angle is larger by about 0.4084 degrees. The two readings agree only after rounding to whole degrees.",
  ["The 2 radian angle is larger.","The 115 degree angle is larger.","They are exactly equal."]);

section("Share a complete turn",undefined,14,[22,23,25,27],
  "Angles around the centre total ~2\\pi~ rad. Convert to a common unit, subtract any known angle, then divide the remainder by the number of equal parts. A major sector occupies more than half a turn. Keep exact multiples of ~\\pi~ when the given angles allow it.",
  ["Four equal openings","A blocked sector has angle ~60^\\circ=\\pi/3~ rad. The rest is shared equally by four openings. Each occupies ~(2\\pi-\\pi/3)/4=5\\pi/12~ rad, or 75 degrees. Check ~60+4(75)=360~."]);
ask("Three equal displays","A circular screen reserves ~120^\\circ~ for a logo. The rest is shared equally by three displays. Give the angle of one display in degrees, then k if that angle is ~k\\pi~ rad.",split,start(120,3),[80,"4/9"],
  "Share the angle left after removing the logo.","There are ~360-120=240~ degrees left. One display occupies ~240/3=80~ degrees.",
  "The radian measure is ~80\\pi/180=4\\pi/9~, so ~k=4/9~.","ordered");
ask("The larger sector","Two radii form a minor angle of ~75^\\circ~. The major sector has angle ~k\\pi~ rad. Find k.",split,start(75,1),"19/12",
  "The two angles together make one complete turn.","The major angle is ~360-75=285~ degrees.",
  "This is ~285\\pi/180=19\\pi/12~ rad, so ~k=19/12~. The coefficient exceeds 1, as a major angle requires.");
ask("Five equal sectors","A mechanism leaves a sector of angle ~\\pi/2~ rad clear. The rest is divided into five equal sectors. Give one of their angles in degrees and then its coefficient of ~\\pi~ in radians.",split,start(90,5),[54,"3/10"],
  "Remove a quarter turn, then divide by five.","The remaining angle is ~2\\pi-\\pi/2=3\\pi/2~. Each equal angle is ~3\\pi/10~.",
  "This is ~3(180)/10=54~ degrees. Enter 54 first and ~3/10~ second.","ordered");
ask("Recover the reserved angle","A circular panel has four equal sectors of angle ~\\pi/3~ rad each and one reserved sector. Give the reserved angle in degrees and then its coefficient of ~\\pi~ in radians.",split,start(90,4),[120,"2/3"],
  "Try adjusting the reserved sector until each equal angle is one third of a half turn.","Together the four sectors occupy ~4\\pi/3~. The remaining angle is ~2\\pi-4\\pi/3=2\\pi/3~.",
  "That is ~2(180)/3=120~ degrees. The required coefficient is ~2/3~.","ordered");
ask("Join two neighbouring sectors","One sector occupies ~135^\\circ~. The other three sectors are equal. The angle of two of those equal sectors together is ~k\\pi~ rad. Find k.",split,start(135,3),"5/6",
  "Work out one equal angle before combining two.","The remaining 225 degrees give ~225/3=75~ degrees each.",
  "Two equal sectors occupy 150 degrees, which is ~5\\pi/6~ rad.");
ask("Count the spaces","A quarter turn is reserved for a control panel. Every remaining sector has angle ~\\pi/4~ rad. How many such sectors fit exactly?",split,start(90,3),6,
  "Use the same angular unit for the available space and one sector.","The available angle is ~2\\pi-\\pi/2=3\\pi/2~.",
  "Divide by ~\\pi/4~ to get ~(3\\pi/2)/(\\pi/4)=6~ sectors. Check ~90+6(45)=360~.");

section("Exit check",undefined,8,[28,29,30],
  "Identify the given unit and the required unit first. Keep exact fractions until a rounded value is requested. Check the size of every angle against a half turn or a full turn.",
  ["An extra quarter of a half turn","An angle of ~5\\pi/4~ rad consists of a half turn and ~\\pi/4~ more. Its degree measure is ~180+45=225~. Reversing the conversion gives ~225/180=5/4~ as the coefficient."]);
ask("Exit · a curved mark","A circle of radius 7 cm has a marked arc of length 14 cm. Give the angle at the centre in radians, then in degrees to the nearest whole degree.",arc,start(7,14),[2,115],
  "Find the number of radius lengths, then convert.","The angle is ~14/7=2~ rad.",
  "It equals ~2(180/\\pi)\\approx114.59~ degrees, which rounds to 115 degrees.","ordered");
ask("Exit · just past a half turn","Find the degree measure of ~13\\pi/12~ rad.",match,start(9,0,1),195,
  "There are 12 equal steps in a half turn of this size.","One step of ~\\pi/12~ rad is ~180/12=15~ degrees.",
  "The angle is ~13(15)=195~ degrees. This is 15 degrees past a half turn.");
ask("Exit · share a turn","A wheel has a shaded sector of ~105^\\circ~ and five identical unshaded sectors. Give one unshaded angle in degrees, then k for its measure ~k\\pi~ rad.",split,start(105,5),[51,"17/60"],
  "Subtract the shaded angle first.","The five sectors share ~360-105=255~ degrees, so each angle is ~255/5=51~ degrees.",
  "The radian measure is ~51\\pi/180=17\\pi/60~. Check that ~105+5(51)=360~.","ordered");

export const amRadiansDeck=assemble(additionalLessons[50],groups,cards,{model:arc,seed:start(4,10)},{
  hook:"If a length of string equal to the radius is wrapped along the rim of a circle, how large is the turn at the centre?",
  objective:"Measure an angle in radians, convert exactly between radians and degrees and solve problems involving a complete turn.",
  success:"I can match angles in two units, estimate a turn before converting and recognise the difference between an arc and a chord.",
  codes:"0606 · 9.1 · Radian measure",
  homework:"An arc is 15 cm long on a circle of radius 6 cm. Find the central angle in radians and to the nearest degree. Convert ~285^\\circ~ to radians exactly and ~11\\pi/15~ rad to degrees. A dial reserves ~2\\pi/5~ rad for its label and splits the rest into eight equal spaces. Find one space in both units.",
  examples,notes:[
    ["One radian","An arc equal in length to the radius subtends 1 rad at the centre."],
    ["Measure","~\\theta=s/r~ in radians, using the same length unit for arc and radius."],
    ["Reference turn","~180^\\circ=\\pi~ rad and ~360^\\circ=2\\pi~ rad."],
    ["Convert","Multiply degrees by ~\\pi/180~ and radians by ~180/\\pi~."],
    ["Full turn","Convert to a common unit before adding or subtracting angles."]
  ]
});
