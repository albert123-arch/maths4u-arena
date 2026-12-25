import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-circles-compound";

const roll="s8RollRim",precision="s8PiTable",undo="s8UndoRim",edge="s8OuterEdge",lanes="s9CircularLanes";
section("Measure a full turn",reader,10,[1,2,3],
  "The circumference C is the distance once round a circle. Its ratio to the diameter d is π. Use ~C=\\pi d=2\\pi r~ because a diameter is twice the radius. Keep π on the calculator until the end unless a particular approximation is requested.",
  ["Compare two methods","A wheel of radius 9 cm has diameter 18 cm. Either ~2\\pi\\times9~ or ~\\pi\\times18~ gives exactly ~18\\pi~ cm. To two decimal places this is 56.55 cm."]);
ask("Unroll the rim","A circular lid has diameter 16 cm. Its edge measures ~k\\pi~ cm. Find k.",roll,[16,0,0],16,
  "Roll through one whole turn.","Dividing circumference by diameter gives π.","The circumference is ~16\\pi~ cm, so k is 16.");
ask("Precision matters","A dial has diameter 100 mm. One estimate uses 3.14 for π. By how many millimetres is this below the calculator value of the circumference? Give two decimal places.",precision,[100,2,2,0],"0.16",
  "Subtract before rounding.","The estimate is 314 mm. The difference is ~100\\pi-314=0.15926\\ldots~ mm.","The estimate is low by 0.16 mm.","precision");
ask("One lap of a stadium","Two straight sections of 55 m are joined by two semicircles of radius 28 m. Find the lap distance in metres to one decimal place.",edge,[56,55,4,0],"285.9",
  "Pair the two semicircles into one full circle.","The straight sections total 110 m. The curved parts measure ~56\\pi~ m.","The distance ~110+56\\pi=285.929\\ldots~ m rounds to 285.9 m.","precision");
section("Find and reverse a circumference",reader,11,[4,5,6,7,8],
  "Read the label carefully. Double a radius to obtain a diameter. Reverse the multiplication by π to find d from C. To recover a radius, divide by ~2\\pi~ instead.",
  ["A metal ring","The ring’s circumference is 50 cm. Its diameter is ~50/\\pi=15.915\\ldots~ cm. For the radius use ~50/(2\\pi)~ before rounding, giving 7.96 cm."]);
ask("A decimal diameter","A wheel has diameter 7.4 cm. Give its circumference in cm to two decimal places.",roll,[7.4,360,0],"23.25",
  "The diameter is already given.","Use ~7.4\\pi=23.24778\\ldots~.","The circumference is 23.25 cm.","precision");
ask("An exact answer","A fountain has radius 6.5 m. What is the coefficient of π in its circumference in metres?",roll,[13,180,0],13,
  "Double the radius.","The diameter measures 13 m.","So ~C=13\\pi~ m.");
ask("Use the stated approximation","A drum has diameter 35 cm. Use ~\\pi\\approx22/7~ to estimate the circumference in cm.",precision,[35,3,2,0],110,
  "Divide 35 by 7 before multiplying by 22.","The estimate is ~5\\times22~ cm.","This gives 110 cm using the specified approximation.");
ask("Convert before rounding","A hoop of radius 18.5 cm has what circumference in metres? Give three decimal places.",precision,[37,0,3,0],"1.162",
  "Use a diameter of 37 cm.","The circumference in metres is ~37\\pi/100=1.162389\\ldots~.","The required length is 1.162 m.","precision");
ask("Fit a circular cover","A circular rim has circumference 86 cm. Find the radius in cm to two decimal places.",undo,[86,0,0],"13.69",
  "Dividing by π alone gives the diameter.","~r=86/(2\\pi)=13.6873\\ldots~ cm.","The radius is 13.69 cm.","precision");
section("Trace the external boundary",reader,17,[9,10,11,12,13,14,15],
  "Trace the outside exactly once. Mark each straight part separately and collect arcs according to the fraction of a turn they represent. Exclude internal joins.",
  ["Half a disc","A semicircle of radius 8 cm has arc length ~8\\pi~ cm. The diameter is part of the perimeter, so the whole boundary is ~16+8\\pi~ cm."]);
ask("A semicircular mat","A semicircular mat has diameter 20 cm. Give its perimeter in cm as ~a+b\\pi~. Enter a then b.",edge,[20,1,1,0],[20,10],
  "One straight diameter completes the arc.","The arc is half of ~20\\pi~ cm.","The boundary is ~20+10\\pi~ cm.","ordered");
ask("A quarter disc","A quarter circle has radius 12 m. Give the perimeter of the quarter disc in m as ~a+b\\pi~. Enter a then b.",edge,[24,1,2,0],[24,6],
  "There are two straight radii.","Together they measure 24 m. A quarter of ~24\\pi~ is ~6\\pi~.","The perimeter is ~24+6\\pi~ m.","ordered");
ask("Window arch","A rectangle 14 cm wide and 22 cm high is capped by a semicircle of diameter 14 cm. Find the outside length in cm to one decimal place.",edge,[14,22,3,0],"80.0",
  "The join between the arch and the rectangle is internal.","The straight total is ~14+44=58~ cm and the curved length is ~7\\pi~ cm.","~58+7\\pi=79.9911\\ldots~ cm rounds to 80.0 cm.","precision");
ask("A narrow track","A track has two straight parts of 32 m each and two semicircular ends of diameter 18 m. Give the perimeter in m as ~a+b\\pi~. Enter a then b.",edge,[18,32,4,0],[64,18],
  "Use the two straight pieces, then one complete turn.","Straight sections total 64 m. The arcs add to ~18\\pi~ m.","The perimeter is ~64+18\\pi~ m.","ordered");
ask("Double scallop","Two semicircles sit side by side with diameters on the same straight line, each of length 9 cm. Find the total curved length in cm to two decimal places.",edge,[18,1,5,2],"28.27",
  "Only the two arcs are requested.","The arcs form the length of one complete rim of diameter 9 cm.","~9\\pi=28.2743\\ldots~ cm, giving 28.27 cm.","precision");
ask("Change the design","Replace one semicircular arc of diameter 18 cm by two semicircular arcs, each of diameter 9 cm. The baseline stays fixed. What is the change in perimeter in cm?",edge,[18,1,5,3],0,
  "Compare the sums of the diameters.","The original arc is ~9\\pi~ cm. The replacement gives ~2\\times4.5\\pi~ cm.","The straight and curved totals both stay the same, so the change is zero.");
ask("Critique an arch calculation","A rectangle 10 cm wide and 18 cm high has a semicircle on top. A pupil writes ~56+5\\pi~ cm for its perimeter. Which correction is required?",edge,[10,18,3,0],"Remove the 10 cm internal join.",
  "Trace only edges you can touch from outside.","The arc is correct, but the top edge of the rectangle is now hidden inside.","The perimeter is ~46+5\\pi~ cm.",["Remove the 10 cm internal join.","Count a complete circle.","Remove both vertical sides."]);

section("Wheels and parallel paths",reader,16,[16,17,18,19],
  "Without slipping, one revolution covers one circumference. For equal turns of two circular paths subtract the exact expressions before rounding. Use a consistent length unit.",
  ["Two laps","Circular lanes of radii 14 m and 16 m differ by ~2\\pi(16-14)=4\\pi~ m per turn. Over two turns the extra distance is ~8\\pi~ m."]);
ask("A trolley wheel","A trolley wheel has diameter 40 cm. It turns 75 times without slipping. Find the distance travelled in metres to two decimal places.",roll,[40,360,0],"94.25",
  "Multiply the circumference in metres by 75.","The distance is ~75\\times0.4\\pi=30\\pi~ m.","This is approximately 94.25 m.","precision");
ask("Completed turns","A wheel of diameter 65 cm rolls 1200 m without slipping. How many whole turns are completed?",roll,[65,360,0],587,
  "Use 0.65 m for the diameter and count only full turns.","The number of turns is ~1200/(0.65\\pi)=587.649\\ldots~.","There are 587 complete turns and a fraction of another.");
ask("Equal angles","Two circular lanes have radii 22 m and 23.5 m. Each runner completes three full turns. Find the extra distance in metres on the outer path to one decimal place.",lanes,[22,1.5,3,0,0],"28.3",
  "Subtract the radii before multiplying.","The extra distance is ~3\\times2\\pi\\times1.5=9\\pi~ m.","The outer runner covers 28.3 m more to one decimal place.","precision");
ask("An invariant gap","Two circular paths have radii r and ~r+2~ metres. Which expression gives the difference between their lengths for one half-turn?",lanes,[12,2,0,180,0],"~2\\pi~ m",
  "The length for a half-turn is π times the radius.","Subtract ~\\pi r~ from ~\\pi(r+2)~.","The difference is ~2\\pi~ m, independent of r.",["~\\pi~ m","~2\\pi~ m","~4\\pi~ m","It depends on r."]);
section("Exit check",reader,6,[20,21,22],"Identify the diameter, keep π until the end and include exactly the exposed edges.");
ask("Exit · Exact diameter","A circumference is ~32\\pi~ cm. Find the radius in cm.",undo,[100.53,0,0],16,
  "Use the exact expression rather than the rounded measurement in the model.","Divide by π to obtain diameter 32 cm.","Half of 32 cm is 16 cm.");
ask("Exit · Quarter boundary","A quarter disc has radius 5 cm. Find its perimeter in cm to two decimal places.",edge,[10,1,2,0],"17.85",
  "Include two radii.","The arc is ~2.5\\pi~ cm. The total is ~10+2.5\\pi~ cm.","This rounds to 17.85 cm.","precision");
ask("Exit · An extra lap length","Two circular routes differ in radius by 3 m. Find the coefficient of π in the extra distance, in metres, over four full laps.",lanes,[18,3,4,0,0],24,
  "Take the difference before multiplying by four.","One lap differs by ~2\\pi\\times3=6\\pi~ m.","The four-lap difference is ~24\\pi~ m.");
export const circumference9Deck=assemble(lowerLessons[180],groups,cards,{model:lanes,seed:[10,2,1,0,0]},{
  hook:"If two runners stay side by side on different circular lanes, how much farther does the outside runner have to travel?",
  objective:"Use circumference in either direction, trace mixed boundaries and compare rolling and circular routes.",
  success:"I can explain the factor of two, challenge an incorrect boundary and avoid rounding too early.",
  codes:"9Gg.01 · TWM.07 · TWM.08",
  homework:"Design a track with two straight sections of equal length and two semicircular ends. Choose its dimensions to make a lap close to 200 m. Give an exact perimeter, check the difference from 200 m and improve one dimension.",
  examples,notes:[
    ["Circumference","~C=\\pi d=2\\pi r~."],
    ["Work backwards","~d=C/\\pi~ and ~r=C/(2\\pi)~."],
    ["Perimeter","Add exposed arcs and straight edges once each."],
    ["Revolutions","For a rolling wheel without slipping, turns equal distance divided by circumference."],
    ["Critique","Use calculator π and round only the final result unless instructed otherwise."]
  ]
});
