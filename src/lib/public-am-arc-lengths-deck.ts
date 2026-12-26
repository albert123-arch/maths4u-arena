import {additionalLessons} from "./public-additional-lessons";
import type {AmArcLengthsModel} from "./public-am-arc-lengths-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmArcLengthsModel>();
const fraction="amRimFraction",tape="amRimTape",missing="amMissingArcData",walk="amEdgeWalk",band="amCurvedBand";
const start=(...values:number[])=>[...values,0];

section("How much of the rim?",undefined,9,[1,2,5],
  "Imagine unrolling the circumference of a circle onto a strip. A quarter turn marks a quarter of that strip. In general, an angle of ~\\theta~ radians marks the fraction ~\\theta/(2\\pi)~. Multiply this by the circumference ~2\\pi r~. What cancels? The curved length is ~s=r\\theta~. This calculation uses the angle in radians.",
  ["Two ways around a hub","A hub of radius 8 cm has two marks separated by ~\\pi/3~ rad at the centre. The shorter arc occupies one sixth of a turn, giving ~16\\pi/6=8\\pi/3~ cm. The remaining arc has angle ~5\\pi/3~ rad, so its length is ~40\\pi/3~ cm. The two lengths add to ~16\\pi~ cm."]);
ask("A quarter of a dial","A dial has radius 12 cm. Its blue arc subtends ~\\pi/2~ rad at the centre. Give the fraction of one turn, then k if its length is ~k\\pi~ cm.",fraction,start(12,90),["1/4",6],
  "Divide the angle by the angle in a full turn.","The fraction is ~(\\pi/2)/(2\\pi)=1/4~. The full rim measures ~24\\pi~ cm.",
  "A quarter of this is ~6\\pi~ cm. The coefficient k is 6.","ordered");
ask("Rebuild the rule","A circle has radius r and a marked arc of length s. Its angle at the centre is ~\\theta~ radians. Select both equations that hold for every such arc.",fraction,start(6,120),"~s/(2\\pi r)=\\theta/(2\\pi)~|~s=r\\theta~",
  "Equal fractions of the turn and the circumference describe the same arc.","Write ~s/(2\\pi r)=\\theta/(2\\pi)~ and multiply both sides by ~2\\pi r~.",
  "The factors ~2\\pi~ cancel, giving ~s=r\\theta~. A full turn then gives the whole circumference.",
  ["~s/(2\\pi r)=\\theta/(2\\pi)~","~s=r\\theta/2~","~s=r\\theta~","~s=2\\pi r\\theta~"]);
ask("A turn given in degrees","A compass draws a circular arc of radius 9 cm through ~150^\\circ~. Write its length as ~k\\pi~ cm. Enter k exactly.",fraction,start(9,150),"15/2",
  "Express the turn as a multiple of pi radians.","The angle is ~150\\pi/180=5\\pi/6~ rad.",
  "The length is ~9(5\\pi/6)=15\\pi/2~ cm. It is just under half the circumference.");
ask("A narrow gap","A 14 cm radius wheel has 24 equally spaced marks. Find the arc between consecutive marks in the form ~k\\pi~ cm. Enter k.",fraction,start(14,15),"7/6",
  "Count the gaps, including the gap from the last mark back to the first.","The 24 equal turns each have angle ~2\\pi/24=\\pi/12~ rad.",
  "One gap measures ~14\\pi/12=7\\pi/6~ cm. Multiplying by 24 gives ~28\\pi~ cm.");
ask("The longer route","Two pins lie on a circular track of radius 15 cm. The smaller central angle is ~\\pi/3~ rad. Give the coefficients of ~\\pi~ in the shorter and then the longer arc length, in cm.",fraction,start(15,300),[5,25],
  "Take the longer route through the rest of one turn.","The short arc measures ~15(\\pi/3)=5\\pi~ cm. The remaining angle is ~2\\pi-\\pi/3=5\\pi/3~ rad.",
  "The long arc measures ~15(5\\pi/3)=25\\pi~ cm. Together the two arcs measure ~30\\pi~ cm.","ordered");

section("Distance swept by a point",undefined,10,[6,7,9,11],
  "Follow the tip of a rotating arm. The distance from the pivot is the radius of the path. In one radian the tip travels one radius length along its arc. Keep the radius in the unit you want for the answer. An arc measures travel along the curve. A chord joins the endpoints directly.",
  ["Two paint nozzles","Two nozzles on an arm are 5 cm and 12 cm from the pivot. As the arm turns through 1.4 rad they trace lengths ~5(1.4)=7~ cm and ~12(1.4)=16.8~ cm. The difference is ~9.8~ cm, also found from ~(12-5)(1.4)~."]);
ask("One movement of the arm","A pencil tip is 8 cm from a fixed pivot. The arm rotates through 1.3 rad. How many centimetres of curve does the pencil draw?",tape,start(8,13),10.4,
  "The angle is already in radians.","One radian gives 8 cm. A further 0.3 rad adds ~0.3(8)=2.4~ cm.",
  "This gives ~s=8(1.3)=10.4~ cm along the arc.");
ask("Read the diameter","A cutter follows part of a circle of diameter 320 mm through 0.9 rad. What length does it cut in cm?",tape,start(16,9),14.4,
  "First halve the diameter, then convert millimetres to centimetres.","The radius is ~320/2=160~ mm, or 16 cm.",
  "The cut measures ~16(0.9)=14.4~ cm. In millimetres that would be 144.");
ask("More than half a turn","A sensor moves through 4.2 rad along a track of radius 6 cm. Select the two correct statements.",tape,start(6,42),"It follows a major arc.|It travels 25.2 cm.",
  "Compare the angle with a half turn and then a full turn.","Since ~\\pi<4.2<2\\pi~, the sensor covers more than half the circumference in one sweep.",
  "Its distance is ~6(4.2)=25.2~ cm. A chord joining the endpoints cannot exceed the diameter of 12 cm.",
  ["It follows a major arc.","It travels 12.6 cm.","It travels 25.2 cm.","The chord measures 25.2 cm."]);
ask("Keep the travel fixed","A point 6 cm from a pivot sweeps through 2.4 rad. A second point on another arm must travel the same distance at radius 12 cm. Give the distance in cm and the second angle in radians, in that order.",tape,start(6,24),[14.4,1.2],
  "Start from the length of the first arc.","The first point travels ~6(2.4)=14.4~ cm. For the second, ~12\\theta=14.4~.",
  "Thus ~\\theta=14.4/12=1.2~ rad. Doubling the radius halves the required turn.","ordered");
ask("A patterned rim","A printer marks five separate arcs on a circle of radius 10 cm. Each mark spans 0.7 rad. How many centimetres of rim are marked altogether?",tape,start(10,7),35,
  "Find one marked length before combining the five.","Each arc has length ~10(0.7)=7~ cm. The marks cover ~5(0.7)=3.5~ rad, which fits within a turn.",
  "They cover ~5(7)=35~ cm in total.");
ask("Forwards and back","A tip is 9 cm from its pivot. It swings through 2 rad, then retraces 0.6 rad. Give the total distance travelled, then the arc length between its starting and finishing positions along the original sweep, both in cm.",tape,start(9,20),[23.4,12.6],
  "Retracing an arc adds to the distance travelled.","The tip moves ~9(2)=18~ cm out and ~9(0.6)=5.4~ cm back. The total journey is ~18+5.4=23.4~ cm.",
  "The final angle from the start is ~2-0.6=1.4~ rad. The tip ends ~9(1.4)=12.6~ cm along the original arc.","ordered");

section("Work back from the arc",undefined,9,[12,14,16],
  "Start with ~s=r\\theta~ and decide which factor is missing. Dividing the arc length by the radius gives the angle in radians. Dividing it by the angle in radians gives the radius. Check that an arc taken once around a circle cannot be longer than the circumference.",
  ["A partial turn","A 36 cm arc has radius 10 cm. Its angle is ~36/10=3.6~ rad. Since this exceeds ~\\pi~, the arc is the longer route between the endpoints. In a second drawing the same angle gives an arc of 18 cm. Its radius must be ~18/3.6=5~ cm."]);
ask("Find the missing turn","An arc is 12 cm long on a circle of radius 8 cm. Find its central angle in radians.",missing,start(1,0,0),1.5,
  "How many lengths of 8 cm fit into the arc?","Write ~12=8\\theta~.",
  "Divide by 8 to get ~\\theta=12/8=1.5~ rad. The arc is slightly shorter than a quarter of the circumference.");
ask("Same tape, different circle","A length of tape of 12 cm fits an arc of angle 2.4 rad exactly. What is the radius in cm?",missing,start(2,1,0),5,
  "Keep the angle fixed when finding the radius.","Use ~12=2.4r~ and divide both sides by 2.4.",
  "The radius is ~12/2.4=5~ cm. Substitution gives ~5(2.4)=12~ cm.");
ask("An angle from mixed units","A metal strip 126 mm long lies along a circular arc of radius 9 cm. Give the swept angle in radians.",missing,start(3,0,0),1.4,
  "Use a common unit for both lengths.","The strip measures ~126/10=12.6~ cm. The angle is ~12.6/9~.",
  "This gives 1.4 rad. Using millimetres throughout gives the same ratio ~126/90~.");
ask("Which path did the bead take?","A bead follows a single arc of length 27 cm on a hoop of diameter 12 cm. Which card gives its angle and type of arc?",missing,start(4,0,0),"4.5 rad, major",
  "Use the distance from the centre to the hoop.","The radius is 6 cm, giving an angle of ~27/6=4.5~ rad.",
  "This is between ~\\pi~ and ~2\\pi~, so the bead followed the major arc.",
  ["2.25 rad, minor","4.5 rad, minor","4.5 rad, major","2.25 rad, major"]);
ask("Check a design","A curved label is 9.6 cm long and covers 0.8 rad of a jar. Find the jar radius in cm, then the length in cm required for a label subtending 1.5 rad on the same jar.",missing,start(5,1,0),[12,18],
  "The radius is common to both labels.","The jar radius is ~9.6/0.8=12~ cm.",
  "Use this radius again to get ~12(1.5)=18~ cm for the new label.","ordered");

section("Trace the sector perimeter",undefined,11,[17,18,19,20],
  "Start at the centre. Walk out along one radius, round the arc and back along the other radius. For a sector with ~0<\\theta<2\\pi~, the perimeter is ~P=2r+s=r(2+\\theta)~. A chord drawn between the endpoints is a shortcut. Even for a reflex sector the two radii are on the boundary. For a complete disc only the circumference is exposed.",
  ["Border for a fan","A fan has radius 9 cm and angle 1.6 rad. The curved trim needs ~9(1.6)=14.4~ cm. Edging the entire fan takes ~14.4+18=32.4~ cm. If the full edging and angle were given instead, ~r=32.4/(2+1.6)=9~ cm."]);
ask("The whole outline","A sector has radius 7 cm and angle 1.2 rad. Find its curved length and then its perimeter, in cm.",walk,start(7,12,0),[8.4,22.4],
  "Trace each edge once with a finger.","The arc is ~7(1.2)=8.4~ cm. There are two more edges of 7 cm.",
  "The complete perimeter is ~8.4+2(7)=22.4~ cm.","ordered");
ask("Do we need the chord?","A reflex sector of radius 6 cm has angle 4 rad. The endpoints of its arc are joined by a dotted chord on the drawing. Which two lengths make up its perimeter?",walk,start(6,40,0),"The 24 cm arc|Two radii totalling 12 cm",
  "Follow the outside of the shaded sector.","The arc is ~6(4)=24~ cm. The straight edges run to the centre and back, measuring ~2(6)=12~ cm.",
  "These add to 36 cm. The dotted chord passes across the remaining gap and contributes nothing to this perimeter.",
  ["The 24 cm arc","One radius of 6 cm","The dotted chord","Two radii totalling 12 cm"]);
ask("The radius is unknown","A sector has perimeter 31.5 cm and angle 2.5 rad. Find the radius in cm.",missing,start(9,1,1),7,
  "All three pieces depend on the same unknown radius.","The boundary gives ~31.5=r+2.5r+r=4.5r~.",
  "Thus ~r=31.5/4.5=7~ cm. Check with a 17.5 cm arc and two sides of 7 cm.");
ask("Recover a reflex angle","A sector has radius 10 cm and perimeter 56 cm. Find its angle in radians.",missing,start(6,0,1),3.6,
  "Remove the two straight pieces first.","The curved part measures ~56-2(10)=36~ cm.",
  "Its angle is ~36/10=3.6~ rad. Since this exceeds ~\\pi~, the sector is reflex.");
ask("Leave the answer exact","A sector of radius 12 cm has angle ~2\\pi/3~ rad. Its perimeter is ~(a+b\\pi)~ cm for integers a and b. Enter a, then b.",fraction,start(12,120),[24,8],
  "Calculate the straight and curved contributions separately.","The straight edges total ~2(12)=24~ cm. The arc is ~12(2\\pi/3)=8\\pi~ cm.",
  "In ~P=24+8\\pi~ the integers are ~a=24~ and ~b=8~.","ordered");

section("Two arcs on the same centre",undefined,13,[22,23,25,27],
  "Cut a smaller sector out of a larger sector with the same centre and angle. A curved band remains. Call the outer radius R and the inner radius r. Each straight end is ~R-r~ long. Both arcs belong to the boundary, so ~P=R\\theta+r\\theta+2(R-r)~. Check the units before combining the four lengths.",
  ["A curved stencil","A stencil has inner radius 4 cm, width 3 cm and angle 2 rad. The outer radius is ~4+3=7~ cm. The arcs measure 8 cm and 14 cm. The straight ends add 6 cm. Its perimeter is ~8+14+6=28~ cm. A line from the centre to the inner arc lies outside the stencil."]);
ask("Label both curves","A circular band has inner radius 5 cm, width 3 cm and angle 1.2 rad. Find the inner and outer arc lengths in cm, in that order.",band,start(5,3,12),[6,9.6],
  "Add the width to the inner radius before finding the outer arc.","Both arcs have the same angle. The inner arc measures ~5(1.2)=6~ cm.",
  "The outer radius is ~5+3=8~ cm, so the second arc measures ~8(1.2)=9.6~ cm.","ordered");
ask("Border a curved badge","A badge is a circular band between radii 6 cm and 10 cm, with central angle 2.5 rad. How many centimetres of wire fit its entire boundary?",band,start(6,4,25),48,
  "Use both arcs and the two short ends.","The arcs have total length ~(6+10)(2.5)=40~ cm. Each end is ~10-6=4~ cm.",
  "The wire must measure ~40+2(4)=48~ cm.");
ask("An almost complete ring","A band has inner radius 3 cm, outer radius 5 cm and angle 5.8 rad. Which expression gives its perimeter in cm?",band,start(3,2,58),"~8(5.8)+4~",
  "A narrow gap remains, exposing two short straight ends.","The angle is less than ~2\\pi~, so the ends still count. Each has length ~5-3=2~ cm.",
  "Add the two arcs and the ends to get ~(5+3)(5.8)+4=50.4~ cm.",
  ["~2(5.8)+4~","~8(5.8)~","~8(5.8)+4~","~8(5.8)+16~"]);
ask("Find the sweep from the border","A circular band of perimeter 35 cm has inner radius 8 cm and width 4 cm. Find its angle in radians.",band,start(8,4,13),1.35,
  "Remove both ends and use the sum of the radii. The model starts at a trial angle of 1.3 rad.","The radii are 8 cm and 12 cm. The arcs together measure ~35-2(4)=27~ cm.",
  "Solve ~20\\theta=27~ to get ~\\theta=27/20=1.35~ rad. Use the model to bracket this between 1.3 and 1.4 rad.");
ask("Deduce the width","Two concentric arcs subtend the same angle of 1.8 rad. The longer arc exceeds the shorter by 7.2 cm. What is the width of the circular band in cm?",band,start(6,2,18),4,
  "Subtract the two arc lengths using their common angle. Test a few widths in the model.","For radii R and r, the length difference is ~1.8R-1.8r=1.8(R-r)~.",
  "The width is ~R-r=7.2/1.8=4~ cm. Vary the inner radius in the model to see why its value is unnecessary.");
ask("A wider sign","A curved sign has inner radius 7 cm and angle 1.5 rad. Its outer edge is moved 2 cm farther from the centre. The inner edge and angle stay fixed. How much does the perimeter increase in cm?",band,start(7,2,15),7,
  "Track which edges become longer. Try widths of 2 cm and 4 cm.","The outer arc gains ~2(1.5)=3~ cm. The inner arc is unchanged.",
  "Each straight end gains 2 cm, giving a total increase of ~3+2(2)=7~ cm.");

section("Exit check",undefined,8,[28,29,30],
  "Before using any formula, sketch the route, identify the radius and express the angle in radians. If a perimeter is given, separate its straight pieces from its arcs. Check the magnitude using part of a circumference.",
  ["An extra piece of trim","A 3 cm straight tab is added to a curved trim of radius 6 cm and angle ~5\\pi/4~ rad. Only the curved edge and the tab are covered. The length is ~6(5\\pi/4)+3=15\\pi/2+3~ cm. Adding both radii would cover edges the question did not ask for."]);
ask("Exit · major arc","A ring has radius 9 cm. Two marks give a smaller central angle of ~75^\\circ~. The longer arc measures ~k\\pi~ cm. Enter k exactly.",fraction,start(9,285),"57/4",
  "Convert the remaining part of a full turn.","The larger angle is ~360-75=285~ degrees, or ~19\\pi/12~ rad.",
  "The length is ~9(19\\pi/12)=57\\pi/4~ cm. Its coefficient lies between 9 and 18, as required for a major arc.");
ask("Exit · a sector from its edging","A sector with angle 1.5 rad has perimeter 49 cm. Give its radius and then its arc length in cm.",missing,start(10,1,1),[14,21],
  "The whole perimeter is a multiple of the radius.","The equation is ~49=(2+1.5)r~. Hence ~r=49/3.5=14~ cm.",
  "The arc is ~14(1.5)=21~ cm. Check that ~21+28=49~.","ordered");
ask("Exit · the missing outer radius","A circular band of angle 2 rad has inner radius 5 cm and perimeter 36 cm. Find the outer radius in cm, then the length of one straight end in cm.",band,start(5,2,20),[9,4],
  "Let R be the unknown outer radius. The inner arc measures 10 cm. Adjust the trial width to check your result.","The full boundary is ~10+2R+2(R-5)=36~. The constant terms cancel, leaving ~4R=36~.",
  "Hence ~R=9~ cm and each end is ~9-5=4~ cm. The check is ~10+18+8=36~ cm.","ordered");

export const amArcLengthsDeck=assemble(additionalLessons[51],groups,cards,{model:fraction,seed:start(8,60)},{
  hook:"A fan maker has enough ribbon for the curved edge. How much more is needed to trim the entire fan?",
  objective:"Derive the arc formula from a fraction of a turn and solve direct and inverse problems involving arcs and sector perimeters.",
  success:"I can identify the exposed edges of a sector or band, calculate their lengths and recover a missing radius or angle.",
  codes:"0606 · 9.1 · Arc length and perimeter",
  homework:"A 20 cm diameter wheel turns through ~7\\pi/6~ rad. Find the exact distance travelled by a mark on its rim. A sector has perimeter 54 cm and angle 2.5 rad. Find its radius and its arc length. A circular band has radii 4 cm and 9 cm and angle 1.6 rad. Find its perimeter, then work out the angle needed for a perimeter of 36 cm.",
  examples,notes:[
    ["Fraction of a turn","~s/(2\\pi r)=\\theta/(2\\pi)~."],
    ["Arc length","~s=r\\theta~ for an angle in radians."],
    ["Inverse","~r=s/\\theta~ and ~\\theta=s/r~."],
    ["Sector","~P=r(2+\\theta)~ for a sector smaller than a full turn."],
    ["Circular band","For radii ~R>r~, count ~R\\theta+r\\theta+2(R-r)~ around the edge of a partial ring."]
  ]
});
