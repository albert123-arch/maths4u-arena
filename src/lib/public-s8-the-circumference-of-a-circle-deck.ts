import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-polygons-circles";

section("Measure and compare",reader,8,[1,2,4],"Wrap string once around three round objects and straighten it beside a ruler. Make a table of diameter d, circumference C and the ratio C divided by d. Compare your measurements with a wheel in the lab.",
  ["A measurement experiment","A jar lid has diameter 7.5 cm. A string around it measures 23.6 cm. The ratio ~23.6/7.5\\approx3.15~ is close to π. A slightly loose string changes the measurement. For a perfect circle the exact ratio ~C/d~ is π."]);
ask("Two sets of measurements","A spool gives ~d=8~ cm and ~C=25.2~ cm. A tray gives ~d=30~ cm and ~C=94.2~ cm. Give the measured ratios ~C/d~ for spool and tray in order.","s8RollRim",[8,0,1],[3.15,3.14],
  "Use the recorded data here. Test the effect of a small string error in the model.","For the spool ~25.2/8=3.15~.","For the tray ~94.2/30=3.14~. The small difference is consistent with measurement error.","ordered");
ask("Unroll a wheel","The diameter of a wheel is 9 cm. Give the distance covering three diameters and the distance for one full roll without slipping, in cm. Round the roll to two decimal places.","s8RollRim",[9,0,0],[27,28.27],
  "Watch where the marked point meets the ground again.","Three diameters cover ~3\\times9=27~ cm.","The circumference is ~9\\pi\\approx28.27~ cm. One complete roll passes the third tick.","ordered");
ask("Measure half a turn","A diameter is 16 m. Give the coefficient of π in the full circumference, then in the distance for half a turn. Use metres.","s8RollRim",[16,180,0],[16,8],
  "If the distance is ~k\\pi~, enter only k.","The full circumference is ~16\\pi~ m.","A half-turn travels ~8\\pi~ m. The coefficients are 16 and 8.","ordered");
ask("What changes with size?","Start with a 6 cm diameter and then double it. Give the factor by which circumference changes and the factor by which the exact ratio ~C/d~ changes.","s8RollRim",[6,360,0],[2,1],
  "Keep the reading error at zero and roll each wheel once.","The circumferences are ~6\\pi~ and ~12\\pi~ cm, so they differ by a factor of 2.","Both ratios equal π. An unchanged quantity has scale factor 1.","ordered");

section("Choose radius or diameter",reader,7,[5,7,9,10],"Use ~C=\\pi d~ when the width is known and ~C=2\\pi r~ when the radius is known. In a length such as ~17\\pi~ the coefficient is 17.",
  ["A wheel cover","A radius of 6.2 cm gives diameter 12.4 cm. Its circumference is exactly ~12.4\\pi~ cm, about 38.96 cm. Keep π until the last step."]);
ask("A circular stencil","A stencil has radius 4 cm. Give its diameter and its circumference to two decimal places in cm.","s8RollRim",[8,0,0],[8,25.13],
  "Double the radius before multiplying by π.","The diameter is 8 cm.","The circumference is ~8\\pi\\approx25.13~ cm.","ordered");
ask("A round mosaic","The diameter is 12.5 m. Give the radius in m and the circumference in m to two decimal places.","s8RollRim",[12.5,90,0],[6.25,39.27],
  "The diameter already covers the whole width.","The radius is ~12.5/2=6.25~ m.","~C=12.5\\pi\\approx39.27~ m.","ordered");
ask("A circular table","The distance from the centre to the edge is 45 cm. Give the exact coefficient of π for the perimeter in cm and its value in cm to the nearest whole centimetre.","s8RollRim",[90,180,0],[90,283],
  "Which measurement has been supplied?","The radius gives diameter 90 cm. The exact length is ~90\\pi~ cm.","~90\\pi=282.743\\ldots~, or 283 cm to the nearest centimetre.","ordered");
ask("Three turns of a reel","A reel has diameter 17 cm. How far does its centre move in one full roll and in three rolls, in cm to two decimal places? Assume no slipping.","s8RollRim",[17,0,0],[53.41,160.22],
  "Use three times the exact length for the second answer.","A full roll advances ~17\\pi\\approx53.41~ cm.","Three rolls advance ~51\\pi\\approx160.22~ cm. Multiplying the rounded first value would give 160.23.","ordered");
ask("Two circular paths","Concentric paths have radii 12 m and 15 m. Give the coefficients of π in the inner circumference and the extra distance around the outer path, in m.","s8RollRim",[24,360,0],[24,6],
  "Compare the two diameters.","The inner length is ~24\\pi~ m and the outer length is ~30\\pi~ m.","The difference is ~6\\pi~ m. Enter 24 and 6.","ordered");
ask("Diagnose the string error","The string reading is always 0.2 cm too long. Which diameter produces the larger error in the measured ratio?","s8RollRim",[5,360,2],"5 cm",
  "Compare the extra length divided by each diameter.","For 5 cm the ratio increases by ~0.2/5=0.04~.","For 20 cm it increases by ~0.01~. The 5 cm circle has the larger error.",["5 cm","20 cm","The errors are equal"]);

section("Which value of π?",reader,8,[11,12,14,16],"Distinguish an exact multiple of π from a calculator approximation. Compare errors at the same level of precision.",
  ["Different estimates","For a diameter of 28 cm, ~3.14d=87.92~ cm and ~22d/7=88~ cm. The calculator gives ~28\\pi\\approx87.9646~ cm. One estimate lies below the true length and the other lies above."]);
ask("A claim about π","Which expression is an exact circumference for a circle of diameter 14 cm?","s8PiTable",[14,0,4,0],"14π cm",
  "An approximation for π leads to an approximation for C.","~3.14\\times14=43.96~ and ~22/7\\times14=44~ are estimates.","The exact answer retains π. It is ~14\\pi~ cm.",["44 cm","43.96 cm","14π cm"]);
ask("Compare two choices","For diameter 42 cm calculate the circumference using 3.14 and then using ~22/7~. Give both values in cm.","s8PiTable",[42,2,2,0],[131.88,132],
  "Apply each approximation to the diameter.","~42\\times3.14=131.88~ cm.","~42\\times22/7=6\\times22=132~ cm.","ordered");
ask("A bicycle wheel","A tyre has radius 28 cm. Estimate the rolling distance in cm using 3 and then 3.14 for π.","s8PiTable",[56,1,2,0],[168,175.84],
  "Find the tyre diameter.","The diameter is 56 cm. The rough estimate is ~3\\times56=168~ cm.","The refined estimate is ~3.14\\times56=175.84~ cm.","ordered");
ask("Estimate the error","For diameter 70 mm compare ~22/7~ with calculator π. Give the first circumference estimate in mm and the amount by which it exceeds the calculator result, to two decimal places in mm.","s8PiTable",[70,3,3,1],[220,0.09],
  "Subtract before rounding the difference.","The fraction gives ~70\\times22/7=220~ mm.","The excess is ~220-70\\pi=0.0885\\ldots\\approx0.09~ mm.","ordered");
ask("Increase the diameter","Using 3.14 in place of π, find the amount missing from the true circumference for diameters of 100 cm and 300 cm. Give both shortfalls in cm to two decimal places.","s8PiTable",[100,2,3,1],[0.16,0.48],
  "Multiply the diameter by the error in π.","For 100 cm the shortfall is ~100(\\pi-3.14)\\approx0.16~ cm.","For 300 cm the shortfall is ~300(\\pi-3.14)\\approx0.48~ cm.","ordered");
ask("Same display, different lengths","At diameter 35 m the calculator result and the ~22/7~ estimate both round to 110 m. Which statement is correct?","s8PiTable",[35,3,0,0],"The fraction gives a larger value",
  "Increase the number of displayed decimal places.","The calculator gives ~35\\pi\\approx109.956~ m. The fraction gives 110 m.","Rounding concealed the small excess from using the fraction.",["The two values are exactly equal","The fraction gives a larger value","The fraction gives a smaller value"]);

section("Distance and units",reader,6,[17,19,21],"Each complete revolution covers one circumference without slipping. Convert units before making a decision.",
  ["Choose a unit","A wheel of diameter 40 cm rolls ten times. In metres that is ~10\\times0.4\\pi=4\\pi\\approx12.57~."]);
ask("Two and a half turns","A roller has diameter 24 cm. Find the travel in centimetres for a half-turn and for two and a half turns. Round both to two decimal places.","s8RollRim",[24,180,0],[37.7,188.5],
  "Use the exact fractions of a full roll.","A half-turn gives ~12\\pi\\approx37.70~ cm.","Two and a half turns give ~60\\pi\\approx188.50~ cm.","ordered");
ask("Ribbon round a drum","A drum has diameter 31 cm. Find the ribbon needed for one wrap in cm and for four wraps in metres, to two decimal places for each.","s8RollRim",[31,360,0],[97.39,3.9],
  "Four wraps use four times the circumference. Divide centimetres by 100 for metres.","The first wrap needs ~31\\pi\\approx97.39~ cm.","The four wraps need ~124\\pi/100\\approx3.90~ m.","ordered");
ask("Mark a path","The diameter of a measuring wheel is 64 cm. Give the distance in metres after 25 turns and the smallest whole number of turns needed to travel at least 51 m. Round the distance to two decimal places.","s8RollRim",[64,0,0],[50.27,26],
  "Multiply the distance for one turn by 25. Compare with the target before rounding.","~25\\times0.64\\pi=16\\pi\\approx50.27~ m.","Twenty-five turns fall short, but ~26\\times0.64\\pi\\approx52.28~ m passes the target. The minimum is 26.","ordered");
ask("Change of wheel","A machine replaces a wheel of diameter 120 mm with one of diameter 150 mm. Give the extra distance per turn in mm to one decimal place and the percentage increase in travel per turn.","s8RollRim",[120,360,0],[94.2,25],
  "The same factor of π occurs in both distances.","The extra travel is ~30\\pi\\approx94.2~ mm.","The increase is ~30/120\\times100=25~ per cent.","ordered");
ask("Enough cord?","A ring has diameter 55 cm. Tie cord around it once and allow 6 cm for a knot. What minimum whole number of centimetres should you cut?","s8RollRim",[55,360,0],179,
  "Include the knot before rounding.","~55\\pi+6=178.787\\ldots~ cm.","A cut of 178 cm is short, so the minimum whole length is 179 cm.");

section("Work backwards",reader,11,[22,24,25,27,29,30],"Divide the circumference by π for a diameter. For a radius divide by twice π, keeping full precision until the end.",
  ["A measured tree","A circular cross-section has circumference 95 cm. Its diameter is ~95/\\pi\\approx30.24~ cm and its radius is ~95/(2\\pi)\\approx15.12~ cm. The diameter should be a little less than one third of the rim length."]);
ask("Across a badge","The circumference is 24 cm. Find the diameter in cm to two decimal places.","s8UndoRim",[24,0,0],"7.64",
  "Divide the distance around by the ratio C to d.","~d=24/\\pi=7.6394\\ldots~ cm.","This rounds to 7.64 cm.","precision");
ask("A flower bed","A circular bed has an edge 40 m long. How far is it from the centre to the edge in m, to two decimal places?","s8UndoRim",[40,0,1],"6.37",
  "Use the radius formula.","~r=40/(2\\pi)=6.3661\\ldots~ m.","The radius is 6.37 m to two decimal places.","precision");
const recover="Give the diameter and radius in that order, in the same unit, to two decimal places.";
ask("A bowl","A bowl has a circular lip 92 cm around. "+recover,"s8UndoRim",[92,0,0],[29.28,14.64],
  "Keep the diameter unrounded before halving.","~92/\\pi=29.2845\\ldots~ cm, giving 29.28 cm.","~46/\\pi\\approx14.64~ cm is the radius.","ordered");
ask("A training loop","A circular loop is 250 m long. "+recover,"s8UndoRim",[250,0,0],[79.58,39.79],
  "Both values should be close to 80 m and 40 m respectively.","~d=250/\\pi\\approx79.58~ m.","~r=125/\\pi\\approx39.79~ m.","ordered");
ask("A guide rope","For a rope forming a circle of circumference ~38\\pi~ m, calculate the exact radius in m.","s8UndoRim",[119.38,0,1],19,
  "Use the exact multiple of π in the question. The model uses a rounded length.","~2\\pi r=38\\pi~ gives ~2r=38~.","Halving gives ~r=19~ m.");
ask("Compare inverse estimates","Using a circumference of 110 cm, find the diameter using ~22/7~ and then using calculator π. Give the calculator result to two decimal places.","s8UndoRim",[110,3,0],[35,35.01],
  "Divide by the chosen approximation. A larger divisor gives a smaller result.","~110\\div(22/7)=110\\times7/22=35~ cm.","~110/\\pi=35.0140\\ldots~ cm, or 35.01 cm.","ordered");
ask("Three laps of a wheel","A wheel travels 600 cm in three revolutions without slipping. Give its circumference in cm and diameter in cm to two decimal places.","s8UndoRim",[200,0,0],[200,63.66],
  "Find the travel in one turn first.","The circumference is ~600/3=200~ cm.","~d=200/\\pi\\approx63.66~ cm.","ordered");
ask("A tree grows","A circular trunk grows in circumference from 120 cm to 132 cm. Give the increase in diameter and the increase in radius in cm to two decimal places.","s8UndoRim",[12,0,0],[3.82,1.91],
  "The difference between the circumferences is π times the change in diameter.","The diameter grows by ~12/\\pi\\approx3.82~ cm.","The radius grows by ~6/\\pi\\approx1.91~ cm.","ordered");
ask("Which way does the error go?","A designer divides a measured circumference by 3 instead of π to find a diameter. How does this affect the result?","s8UndoRim",[54,1,0],"The diameter is too large",
  "Test a circumference of 54 cm with both divisors.","Using 3 gives 18 cm. Using π gives about 17.19 cm.","Three is the smaller divisor. The quotient is too large for every positive circumference.",["The diameter is too small","The diameter is too large","There is no effect"]);

section("Trace the boundary",reader,8,[31,32,33,34,35],"Trace the outside edge once. Record each perimeter as ~a+b\\pi~. Enter the straight total a and the coefficient b of the curved part.",
  ["A semicircular sign","The diameter is 18 cm. The arc is half of ~18\\pi~, giving ~9\\pi~ cm. The straight diameter closes the shape. The perimeter is ~18+9\\pi~ cm, so enter 18 and 9."]);
const outside="Give a and b for the perimeter ~a+b\\pi~.";
ask("Half of a disc","A semicircle has radius 7 cm. "+outside,"s8OuterEdge",[14,1,1,0],[14,7],
  "Include the diameter.","The diameter is 14 cm. The arc is half the circumference.","The perimeter is ~14+7\\pi~ cm.","ordered");
ask("A quarter of a disc","A quarter circle of radius 9 m is bounded by an arc and two radii. "+outside,"s8OuterEdge",[18,1,2,0],[18,4.5],
  "The curved length is one quarter of the full circle.","Two radii give 18 m. The arc is ~18\\pi/4=4.5\\pi~ m.","The perimeter is ~18+4.5\\pi~ m.","ordered");
ask("Window with an arch","A 12 cm wide rectangle with vertical sides of 16 cm is topped by a semicircle of diameter 12 cm. "+outside,"s8OuterEdge",[12,16,3,0],[44,6],
  "The shared diameter lies inside the window.","The bottom and two sides total ~12+2\\times16=44~ cm.","The top arc contributes ~6\\pi~ cm, giving ~44+6\\pi~ cm.","ordered");
ask("A training track","Two straight sides of 45 m are joined by semicircular ends of diameter 20 m. "+outside,"s8OuterEdge",[20,45,4,0],[90,20],
  "Bring the two curved ends together mentally.","The straight lengths total 90 m.","The semicircles make one circle of diameter 20 m. The perimeter is ~90+20\\pi~ m.","ordered");
ask("Find the mistake","An arch of diameter 10 m sits on a 10 m wide rectangle with vertical sides 6 m. A student obtains ~32+5\\pi~ m for the perimeter. How many metres too long is that answer?","s8OuterEdge",[10,6,3,3],10,
  "Check the straight lengths only.","The straight total is ~10+6+6=22~ m. The curved length is correct.","The inside join was counted. That adds an extra 10 m.");

section("Compare and design",reader,7,[36,38,39,40],"Predict what happens when you split a curve. Use the straight and curved parts to reconstruct a design.",
  ["One arch or many?","Two semicircles of diameters 6 and 10 have combined curved length ~3\\pi+5\\pi=8\\pi~. One semicircle of diameter 16 has exactly the same arc length."]);
ask("A scalloped edge","The top of a 26 cm strip is either one semicircle or two equal semicircles across the same width. Give the coefficient of π in each curved length, large arc first.","s8OuterEdge",[26,1,5,2],[13,13],
  "Each small arc uses half of the available width.","The single arc measures ~13\\pi~ cm.","Both small arcs together measure ~2\\times6.5\\pi=13\\pi~ cm.","ordered");
ask("Tape round a track","Two straight edges of 32 m meet semicircular ends of diameter 14 m. Give the exact straight length total and the overall perimeter in m to one decimal place.","s8OuterEdge",[14,32,4,0],[64,108],
  "Trace both straight edges first.","Together the straights give 64 m.","~64+14\\pi=107.982\\ldots\\approx108.0~ m.","ordered");
ask("Find the missing wall","An arched panel has a semicircle on a rectangle. Its perimeter is ~46+8\\pi~ cm, with the curved part given exactly by ~8\\pi~ cm. Give the width and the length of one vertical side in cm.","s8OuterEdge",[16,15,3,0],[16,15],
  "For a semicircle the coefficient of π is its radius.","The width is twice 8, or 16 cm.","Remove 16 from the 46 cm straight total. The two equal walls share the remaining 30 cm, giving 15 cm each.","ordered");
ask("Build to a perimeter","A track with equal straight sides and two semicircular ends has straight length total 82 m and combined arc length ~18\\pi~ m. Give the length of one straight and the radius of each end in m.","s8OuterEdge",[18,41,4,0],[41,9],
  "The end arcs form one circle.","One straight is ~82/2=41~ m.","The circular part has diameter 18 m, so its radius is 9 m.","ordered");
ask("Border for four panels","Four separate quarter-disc panels each have radius 6 cm. Give the total straight border length and the total curved border length in cm, rounding the curved length to two decimal places.","s8OuterEdge",[12,2,2,0],[48,37.7],
  "Every separate panel needs both its radii edged.","The eight radii total ~8\\times6=48~ cm.","Four arcs make one circumference, ~12\\pi\\approx37.70~ cm.","ordered");

section("Exit · measure, invert and trace",reader,5,[41,42,43],"Connect a physical measurement to π, recover a radius and find a complete perimeter.");
ask("Exit · measured ratio","A circle has measured circumference 62.9 cm and diameter 20 cm. Give the measured ratio ~C/d~ without further rounding.","s8RollRim",[20,360,1],3.145,
  "Divide the measured values in the given order.","~62.9/20=629/200~.","The ratio is 3.145. It has no units.");
ask("Exit · recover the radius","A circular hoop measures 120 cm around. Find the radius in cm to two decimal places.","s8UndoRim",[120,0,0],"19.10",
  "Use twice π as the divisor.","~120/(2\\pi)=19.0985\\ldots~ cm.","To two decimal places this is 19.10 cm.","precision");
ask("Exit · the entire track","Two straight sides each measure 18 m. Two semicircular ends of radius 5 m join them. Find the perimeter in m to two decimal places.","s8OuterEdge",[10,18,4,0],"67.42",
  "The two curved parts make a full circle.","The exact perimeter is ~36+10\\pi~ m.","This gives ~67.4159\\ldots~ m, or 67.42 m.","precision");

export const unrollCircle8Deck=assemble(lowerLessons[125],groups,cards,{model:"s8RollRim",seed:[10,0,0]},{
  hook:"Roll a marked wheel until its mark touches the ground again. Does the distance change when you double the wheel diameter? What about the number of diameters travelled?",
  objective:"Understand π as the constant ratio of circumference to diameter. Calculate lengths in both directions and trace compound perimeters.",
  success:"I can compare measured and exact ratios, choose the right formula and explain which curved and straight pieces form an outside edge.",
  codes:"8Gg.02",
  homework:"Measure three circular objects with string and a ruler. Tabulate diameter, circumference, ratio and the difference from calculator π. Repeat one measurement to reduce error. Design two different arched panels with the same perimeter and prove they match.",
  examples,notes:[
    ["Ratio","~\\pi=C/d~ for a circle. Use the same length unit for C and d."],
    ["Forward","~d=2r~, so ~C=\\pi d=2\\pi r~. One complete roll covers C without slipping."],
    ["Reverse","~d=C/\\pi~ and ~r=C/(2\\pi)~."],
    ["Precision","Keep π in the calculation until the end. Values such as 3.14 and ~22/7~ are approximations."],
    ["Perimeter","Count outside edges once, omit interior joins and add any exposed straight edges to the arc lengths."]
  ]
});
