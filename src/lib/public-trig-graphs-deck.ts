import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {TrigGraphsModel} from "./public-trig-graphs-tools";

const {groups,cards,examples,section,ask}=lessonCards<TrigGraphsModel>();
const graphs="trigonometry-trig-graphs",equations="trigonometry-trig-equations",exact="trigonometry-exact-values";
const turn=" for 0° ≤ x ≤ 360°";
const func=["sin","cos","tan"];
const sine=0,cosine=1,tangent=2;

section("Read height on a sine graph",graphs,6,[1,3,5],"Trace the vertical coordinate through a complete turn. Include both ends of a closed interval.",
  ["One point, two views","At 30° the vertical coordinate of a unit point is 1/2. Reflect across the y-axis. The horizontal coordinate changes sign but the height stays 1/2. The graph y = sin x therefore reaches 1/2 at both 30° and 150°."]);
ask("Which coordinate?","The radius of a unit circle turns anticlockwise from positive x. At 120° the point has coordinates ~( -\\frac12,\\frac{\\sqrt3}{2})~. Which value should be plotted on the sine graph?",
  "tgSweep",[sine,120,0],"~\\frac{\\sqrt3}{2}~","The vertical axis gives the height.","On the unit circle the coordinates are (cos x, sin x).","Read the second coordinate. It is positive because the point is above the horizontal axis.",["~\\frac{\\sqrt3}{2}~","~{-\\frac12}~","~\\frac12~","~{-\\frac{\\sqrt3}{2}}~"]);
ask("Sine · a positive level","How many intersections are there between y = sin x and y = 0.7"+turn+"?",
  "tgCut",[sine,0.7,0],2,"Think about the rise and fall on the first half-turn.","From 0° to 90° sine rises from 0 to 1, then returns to 0 at 180°.","Each part crosses 0.7 once. The second half-turn is below the axis, giving two intersections in total.");
ask("Sine · a contact","A horizontal line at height 1 touches y = sin x"+turn+". Give the number of distinct points of contact, then the x-coordinate in degrees.",
  "tgCut",[sine,1,0],[1,90],"A turning point gives just one intersection.","The top of the unit circle is reached at 90°.","The curve touches the line once at (90°, 1).","ordered");
ask("Sine · a negative level","A horizontal line at y = −0.4 meets y = sin x"+turn+". Select every open interval containing an intersection.",
  "tgCut",[sine,-0.4,0],"180° to 270°|270° to 360°","Use the part of the circle below the horizontal axis.","Sine falls from 0 to −1 between 180° and 270°, then rises to 0 by 360°.","The level is crossed once in each of those two intervals.",["0° to 90°","90° to 180°","180° to 270°","270° to 360°"]);
ask("Sine · count the ends","How many distinct x-values satisfy sin x = 0"+turn+"?",
  "tgCut",[sine,0,0],3,"Do not merge the start and finish of the graph.","The radius is horizontal at 0°, 180° and 360°.","These are three different inputs, even though the first and last give the same point on the circle.");

section("Follow the cosine coordinate",graphs,6,[6,8,10],"Sketch cosine from its starting value. Distinguish an endpoint from an interior turning point.",
  ["Mirror below the axis","At 60° the unit point has horizontal coordinate 1/2. Its reflection at 300° has the same horizontal coordinate, so both angles solve cos x = 1/2 on one turn."]);
ask("A sketch from five points","For the cosine graph, enter the y-values at 0°, 90°, 180°, 270° and 360° in order. Use them to sketch the curve.",
  "tgSweep",[cosine,0,0],[1,0,-1,0,1],"Trace the point from right to top, left, bottom and right again.","Its horizontal coordinates begin 1, 0, −1.","The final two are 0 and 1. Join the five points with a smooth curve.","ordered");
ask("Cosine · too high","How many solutions has cos x = 1.03"+turn+"?",
  "tgCut",[cosine,1.03,0],0,"Check the greatest horizontal coordinate of the unit circle.","The radius is 1. A horizontal coordinate cannot exceed 1.","The line y = 1.03 lies above the whole curve. There are zero solutions.");
ask("Cosine · the right edge","Enter both inputs in degrees for which cos x = 1"+turn+".",
  "tgCut",[cosine,1,0],[0,360],"Look at both ends of the printed interval.","The point (1, 0) is the starting position and is reached again after one complete turn.","The distinct inputs are 0° and 360°.");
ask("Cosine · the left edge","At what single value of x in degrees does cos x reach −1"+turn+"?",
  "tgCut",[cosine,-1,0],180,"Find the leftmost point of the unit circle.","The leftmost point is (−1, 0).","This is a half-turn from the starting point, at 180°.");
ask("Cosine · signed halves","Select the intervals in which cos x = −0.65 has a solution for 0° ≤ x ≤ 360°.",
  "tgCut",[cosine,-0.65,0],"90° to 180°|180° to 270°","Which half of the circle has negative x-coordinates?",
  "The horizontal coordinate is negative on the left of the circle.","It passes −0.65 once on the way to −1, then once more on the way back to 0.",["0° to 90°","90° to 180°","180° to 270°","270° to 360°"]);

section("Separate the tangent branches",graphs,5,[11,14],"Draw vertical asymptotes as dashed lines and leave a gap at each. Count only points on the curve.",
  ["A large tangent","A horizontal line y = 4 lies above the sine and cosine graphs, but tangent can reach 4. It does so on each positive branch during one turn. The dashed lines at 90° and 270° are not part of the curve."]);
ask("Tangent · excluded inputs","When sketching y = tan x for one full turn, give the two x-values in degrees where the vertical asymptotes belong.",
  "tgCut",[tangent,0,0],[90,270],"Find where cos x is zero.","The quotient ~\\tan x=\\sin x/\\cos x~ has no value where its denominator is zero.","Cosine is zero at 90° and 270°. Draw dashed lines there.");
ask("Tangent · above one","Count the intersections of y = 2.5 with y = tan x"+turn+".",
  "tgCut",[tangent,2.5,0],2,"A positive tangent occurs on the first and third quadrants.","Each positive branch rises from zero to arbitrarily large positive values.","There are two crossings. A dashed vertical line is never an extra solution.");
ask("Tangent · a zero at the start","Give all inputs in degrees at which y = tan x meets the x-axis"+turn+".",
  "tgCut",[tangent,0,0],[0,180,360],"Tangent is zero when sine is zero and cosine is not.","The unit point has zero height at 0°, 180° and 360°.","The cosine values there are 1, −1 and 1. All three inputs are valid.");
ask("Tangent · a negative slope","A line of gradient −1 passes through the centre of a unit circle. Give both direction angles x in degrees for which tan x = −1"+turn+".",
  "tgCut",[tangent,-1,0],[135,315],"Find the acute reference angle and choose the two quadrants with opposite signs.",
  "The reference angle is 45°. Tangent is negative in quadrants II and IV.",
  "The directions are 180° − 45° = 135° and 360° − 45° = 315°.");
ask("Tangent · test a claim","A learner says tan 90° = 0 because the graph disappears at 90°. Select all correct statements.",
  "tgCut",[tangent,0,0],"cos 90° = 0|tan 90° has no value","Consider the denominator of the quotient.",
  "At 90°, sin x = 1 and cos x = 0.","Division by zero is impossible. A vertical asymptote indicates a missing input.",["cos 90° = 0","sin 90° = 0","tan 90° has no value","tan 90° = 1"]);

section("Predict every crossing",equations,4,[17,18],"Check the range, then use symmetry and both endpoints to find the complete set.",
  ["A reflected height","Solve ~\\sin x=\\sqrt3/2~ on one full turn. The reference angle is 60°. Sine is positive in quadrants I and II, giving 60° and 180° − 60° = 120°."]);
ask("Count before solving","In the order sine, cosine, tangent, how many solutions does each equation have when the right side is −1.4 and x lies between 0° and 360° inclusive?",
  "tgCut",[sine,-1.4,0],[0,0,2],"Switch functions while leaving the horizontal line fixed.",
  "The sine and cosine graphs never drop below −1. Neither has an intersection with y = −1.4.",
  "The tangent crosses this negative level twice, so the counts are 0, 0, 2.","ordered");
ask("A half-height below the axis","Solve ~2\\sin x+1=0~"+turn+". Give all answers in degrees.",
  "tgCut",[sine,-0.5,0],[210,330],"Isolate sine before choosing the quadrants.",
  "sin x = −1/2. Use reference angle 30° below the horizontal axis.","The solutions are 210° and 330°.");
ask("A half-width left of centre","Solve ~2\\cos x=-1~"+turn+". Give all answers in degrees.",
  "tgCut",[cosine,-0.5,0],[120,240],"Use the horizontal coordinate −1/2.",
  "The acute reference angle is 60°. Cosine is negative in quadrants II and III.","The solutions are 180° − 60° = 120° and 180° + 60° = 240°.");
ask("Rewrite a graph question","The curves y = 4 sin x and y = 3 meet during one full turn. Enter the horizontal level to use on the ordinary sine graph, then the number of intersections.",
  "tgCut",[sine,0.2,0],[0.75,2],"First make the coefficient of sine equal to 1.",
  "At a meeting, 4 sin x = 3. Divide by 4 to get sin x = 0.75.",
  "The level 0.75 lies strictly between 0 and 1. It crosses twice, once on either side of 90°.","ordered");

section("Use a reference angle",exact,3,[21],"Reconstruct a quadrant from signs and write an exact value before using a calculator.",
  ["The signs at 150°","The point at 150° is the reflection of the point at 30° in the y-axis. Sine stays positive. Cosine changes sign, so ~\\cos150^\\circ=-\\sqrt3/2~."]);
ask("Locate the radius","An angle between 0° and 360° has positive sine and negative cosine. Give the quadrant number, using 1, 2, 3 or 4.",
  "tgSweep",[sine,142,1],2,"Positive sine is above the horizontal axis. Negative cosine is on the left.",
  "Both conditions hold above and to the left of the origin.",
  "This is quadrant II. Enter 2.");
ask("A reference angle of 37°","A unit point is in quadrant II. Its radius makes an acute angle of 37° with the negative horizontal axis. Find its direction in degrees, measured anticlockwise from positive x.",
  "tgSweep",[cosine,37,1],143,"The required angle is short of a half-turn.",
  "Measure 37° back from 180°.","180° − 37° = 143°. Its sine is positive and cosine negative.");
ask("An exact signed ratio","Choose the exact value of ~\\tan240^\\circ~.",
  "tgSweep",[tangent,240,0],"~\\sqrt3~","Subtract a half-turn to find an equivalent angle.",
  "240° − 180° = 60°. The tangent has the same value after half a turn.",
  "tan 60° = ~\\sqrt3~. Both coordinates are negative at 240°, so the quotient is positive.",["~\\sqrt3~","~{-\\sqrt3}~","~\\frac{\\sqrt3}{3}~","~{-\\frac{\\sqrt3}{3}}~"]);

section("Solve exact equations",equations,5,[23,25],"Use the correct graph for each equation and state every solution within the given interval.",
  ["Tangent and a second branch","For tan x = √3 the reference angle is 60°. Tangent is positive in I and III. Moving 180° along the graph gives the second solution 240°. There are no others in a full turn."]);
ask("A positive half","Solve ~\\sin x=0.5~"+turn+". Give both angles in degrees.",
  "tgCut",[sine,0.5,0],[30,150],"Sine is positive above the horizontal axis.",
  "sin 30° = 0.5. Reflect the radius in the vertical axis.",
  "The first angle is 30°. Its partner is 180° − 30° = 150°.");
ask("A vertical diameter","Solve ~3\\cos x=0~"+turn+". Give all angles in degrees.",
  "tgCut",[cosine,0,0],[90,270],"Look for the two vertical radii.",
  "Divide by 3 to get cos x = 0. A zero horizontal coordinate places the point on the vertical axis.",
  "The top and bottom are reached at 90° and 270°.");
ask("The diagonal line","Solve ~\\tan x=1~"+turn+". Give both angles in degrees.",
  "tgCut",[tangent,1,0],[45,225],"The horizontal and vertical coordinates must be equal and non-zero.",
  "At 45° the two components are equal. A half-turn changes both their signs.",
  "The directions are 45° and 45° + 180° = 225°.");

section("Match a second direction",graphs,5,[27,30,34],"Reflect in the appropriate axis for sine or cosine. Use a half-turn for tangent.",
  ["Keep the same projection","The sine at 212° is negative. Its partner must also lie below the horizontal axis. The reference angle is 32°, so the other angle is 360° − 32° = 328°."]);
function partner(title:string,fn:number,x:number,other:number,reason:string){
  const tip=["Reflect across the vertical axis.","Reflect across the horizontal axis.","Move through exactly 180°."][fn];
  ask(title,"One direction is "+x+"°. Find the other angle in degrees with the same "+["sine","cosine","tangent"][fn]+" in the interval 0° ≤ x ≤ 360°.",
    "tgSweep",[fn,x,1],other,tip,reason,"The matching direction is "+other+"°. Substitute both angles in "+func[fn]+" x to check.");
}
partner("Same height in the first half",sine,51,129,"The two upper angles sum to 180°. Subtract 51° from 180°.");
partner("Same height from quadrant II",sine,164,16,"The point is 16° short of the negative horizontal axis. Use that acute angle on the right.");
partner("Same height below the axis",sine,238,302,"The reference angle is 238° − 180° = 58°. Subtract 58° from 360°.");
partner("Same height from quadrant IV",sine,349,191,"The reference angle is 11°. Move 11° past 180° to keep the height negative.");
partner("Same width to the right",cosine,72,288,"The two directions above and below the positive horizontal axis add to 360°. Subtract 72°.");
partner("Same width to the left",cosine,109,251,"The reflection goes from quadrant II to III. Use 360° − 109°.");
partner("Reverse a left-hand reflection",cosine,207,153,"The given angle is 27° past 180°. Its reflection is 27° short of 180°.");
partner("Same positive gradient",tangent,68,248,"Move from quadrant I to quadrant III by adding 180°.");
partner("Same negative gradient",tangent,153,333,"Both the horizontal and the vertical coordinates must reverse sign. Add 180°.");
partner("Retrace a steep gradient",tangent,264,84,"Subtract 180° to return to the first quadrant.");

section("Choose the right branches",equations,6,[36,38],"Use the acute reference angle without rounding it. Give the final solutions to the requested precision.",
  ["A negative cosine","For cos x = −0.2 use the acute angle ~a=\\cos^{-1}(0.2)~. The required angles are 180° − a and 180° + a. They round to 101.5° and 258.5°."]);
function solve(title:string,fn:number,level:number,formula:string,step:string,key:[number,number]){
  const positive=level>0;
  const rule=fn===sine?(positive?"I and II, so use a and 180° − a":"III and IV, so use 180° + a and 360° − a"):
    fn===cosine?(positive?"I and IV, so use a and 360° − a":"II and III, so use 180° − a and 180° + a"):
    positive?"I and III, so use a and 180° + a":"II and IV, so use 180° − a and 360° − a";
  ask(title,"Solve ~"+formula+"~"+turn+". Enter both solutions in degrees, each rounded to 1 decimal place.",
    "tgCut",[fn,level,0],key,"Isolate "+func[fn]+" x. Find the reference angle using the positive magnitude.",
    step+" Use ~a=\\"+func[fn]+"^{-1}("+Math.abs(level)+")~ in degree mode.",
    "The solutions are in quadrants "+rule+". They are "+key[0].toFixed(1)+"° and "+key[1].toFixed(1)+"° to 1 decimal place.");
}
solve("A horizontal level of 0.6",sine,0.6,"5\\sin x=3","Divide by 5 to get sin x = 0.6.",[36.9,143.1]);
ask("Count and locate a turning point","For ~2\\sin x+2=0~"+turn+", enter the number of distinct solutions followed by the angle in degrees.",
  "tgCut",[sine,-1,0],[1,270],"Find where sine attains its minimum value.",
  "Subtract 2 and divide by 2 to get sin x = −1.","The curve touches this level once, at 270°. Enter 1 followed by 270.","ordered");
solve("A negative offset",cosine,-0.35,"20\\cos x+7=0","Rearrange to get cos x = −7/20 = −0.35.",[110.5,249.5]);
solve("A steep positive tangent",tangent,2,"3\\tan x=6","The required tangent is 2.",[63.4,243.4]);

section("Check signs and ranges",equations,7,[41,43,45],"Use signs to avoid a false solution. The inverse key on a calculator normally returns only one angle.",
  ["What a calculator omits","When tan x = −0.5 the calculator may show −26.565…°. Add 180° and then another 180° to give 153.4° and 333.4° to 1 decimal place in a complete turn."]);
solve("Negative sine",sine,-0.75,"4\\sin x=-3","The right side after division is −0.75.",[228.6,311.4]);
solve("Positive cosine",cosine,0.4,"5\\cos x-2=0","Move 2 across and divide by 5. This gives cos x = 0.4.",[66.4,293.6]);
solve("Negative tangent",tangent,-1.5,"2\\tan x+3=0","The gradient is −3/2 = −1.5.",[123.7,303.7]);
solve("Sine on a shifted line",sine,0.25,"8\\sin x+3=5","Subtract 3, then divide by 8. The level is 0.25.",[14.5,165.5]);
solve("Cosine below the midpoint",cosine,-0.8,"1-5\\cos x=5","Subtract 1 to obtain −5 cos x = 4. The level is −0.8.",[143.1,216.9]);
solve("A shallow negative tangent",tangent,-0.3,"10\\tan x=-3","Divide by 10. The level is −0.3.",[163.3,343.3]);

section("Recognise a complete repeat",graphs,7,[46,48,51],"A period repeats every value in the same order. Distinguish a repeated height from a repeated curve.",
  ["Same height, different motion","Both sin 30° and sin 150° are 1/2, but the graph rises at 30° and falls at 150°. The difference 120° is not a period. A period must work at every input."]);
ask("One sine cycle","What is the smallest positive period of y = sin x in degrees?",
  "tgPeriod",[sine,1,0,0],360,"Start where the graph is zero and rising. Look for the same behaviour again.",
  "The graph passes through zero at 180° but is falling there.",
  "At 360° it returns to zero in the original direction. The period is 360°.");
ask("Follow a cosine maximum","The graph y = cos x has a maximum at x = 0°. At what next positive angle in degrees does it return to that maximum?",
  "tgPeriod",[cosine,1,0,0],360,"A maximum occurs at the rightmost unit-circle point.",
  "After 180° the point lies on the far left and cosine is −1.",
  "The first return to 1 is at 360°, one full cycle later.");
ask("A shorter period","Give the least positive period of y = tan x in degrees and then the number of such periods in a complete turn.",
  "tgPeriod",[tangent,1,34,0],[180,2],"Compare the branches on either side of the centre of the graph.",
  "A half-turn changes the signs of both sine and cosine. Their quotient stays the same wherever defined.",
  "The least period is 180°. A turn of 360° contains exactly two of them.","ordered");
ask("A false period for cosine","A student thinks the period of cosine is 180°. Give the cosine values at 0° and 180° in that order to test this.",
  "tgPeriod",[cosine,1,180,0],[1,-1],"If a shift is a period it preserves every y-value.",
  "cos 0° = 1, but cos 180° = −1.",
  "The distinct outputs 1 and −1 disprove the proposed period.","ordered");
ask("From minimum to maximum","The minimum of y = cos x on a full turn occurs at 180°. How many degrees further on does the graph reach its next maximum?",
  "tgPeriod",[cosine,1,180,0],180,"Find the next peak before taking the difference.",
  "The next maximum is at 360°.","The change in input is 360° − 180° = 180°. This is half the period.");
ask("One value or a whole pattern?","Select all statements that hold whenever the expressions on both sides are defined.",
  "tgPeriod",[tangent,1,42,0],"tan(x + 180°) = tan x|sin(x + 360°) = sin x","Try a non-zero input. Check whether the sign is preserved.",
  "A half-turn changes the sign of both projections, but their quotient stays fixed.",
  "Tangent repeats every 180°. Sine repeats every 360°. The other two claims fail for general x.",["tan(x + 180°) = tan x","sin(x + 180°) = sin x","cos(x + 180°) = cos x","sin(x + 360°) = sin x"]);
ask("Optional enrichment · doubled input","Give the least positive period of y = sin(2x) in degrees.",
  "tgPeriod",[sine,2,24,0],180,"How far must x move to advance the input 2x through 360°?",
  "A full sine cycle requires 2x to increase by 360°.","Divide 360° by 2 to get a period of 180°.");
ask("Optional enrichment · three cycles","How many complete cycles of y = cos(3x) fit into 0° ≤ x ≤ 360°?",
  "tgPeriod",[cosine,3,0,0],3,"Compare the range of 3x with the usual cosine period.",
  "As x runs from 0° to 360°, the input 3x runs from 0° to 1080°.","1080° ÷ 360° = 3 full cycles, each covering 120° of x.");
ask("Optional enrichment · compressed tangent","List all angles in degrees where ~\\tan(2x)~ has no value"+turn+".",
  "tgPeriod",[tangent,2,45,0],[45,135,225,315],"The input 2x covers two complete turns.",
  "The excluded inputs are 2x = 90°, 270°, 450°, 630°.",
  "Divide each by two. The four asymptotes are at 45°, 135°, 225° and 315°.");
ask("Optional enrichment · two cosine levels","Solve ~(2\\cos x-1)(\\cos x+1)=0~"+turn+". Give all answers in degrees.",
  "tgPair",[cosine,0.5,-1,0],[60,180,300],"Each bracket may equal zero.",
  "cos x = 1/2 gives 60° and 300°. The other level, cos x = −1, gives 180°.",
  "Combining the sets gives 60°, 180° and 300°.");
ask("Optional enrichment · a squared gradient","Solve ~\\tan^2 x=1~"+turn+". Give all answers in degrees.",
  "tgPair",[tangent,-1,1,0],[45,135,225,315],"Both signs must be considered after taking a square root.",
  "tan x = 1 gives 45° and 225°. tan x = −1 gives 135° and 315°.",
  "The four solutions in order are 45°, 135°, 225° and 315°. The asymptotes are excluded.");
ask("Optional enrichment · keep the zero factor","Solve ~2\\sin^2 x-\\sin x=0~"+turn+". Give all answers in degrees.",
  "tgPair",[sine,0,0.5,0],[0,30,150,180,360],"Factor out sin x. Dividing by it could lose solutions.",
  "The factors give sin x = 0 or sin x = 1/2. The first gives 0°, 180°, 360° and the second gives 30°, 150°.",
  "Retain both endpoints. The solution set contains 0°, 30°, 150°, 180° and 360°.");

section("Independent check",equations,6,[58,59,60],"Use a signed exact value, a reflected solution and a repeated branch.");
ask("Exit · a signed cosine","Give the exact value of cos 120° as a fraction in lowest terms.",
  "tgSweep",[cosine,120,0],"-1/2","Use the reference angle to the negative horizontal axis.",
  "120° = 180° − 60°. Cosine changes sign on reflection across the vertical axis.",
  "cos 120° = −cos 60° = −1/2.","simplest");
ask("Exit · the other sine","One solution of ~\\sin x=\\sin 73^\\circ~ in the interval 0° ≤ x ≤ 360° is 73°. Give the other solution in degrees.",
  "tgSweep",[sine,73,0],107,"Keep the same height above the horizontal axis.",
  "The reflected point is in quadrant II.","Subtract 73° from 180° to obtain 107°.");
ask("Exit · match a tangent","Give both angles in degrees that solve ~\\tan x=\\tan 104^\\circ~"+turn+".",
  "tgPeriod",[tangent,1,104,0],[104,284],"A half-turn leaves a defined tangent unchanged.",
  "Add 180° to 104° to obtain 284°.","Both 104° and 284° lie inside the interval. Another half-turn in either direction would be outside it.");

export const trigGraphsDeck=assemble(course[87],groups,cards,{model:"tgSweep",seed:[sine,30,1]},{
  hook:"Why can a horizontal line meet the graph in three places even though one full turn ends where it began?",
  objective:"Sketch sine, cosine and tangent in degrees over one turn, interpret repeated values and find every solution.",
  success:"I can justify signs, recognise an asymptote, use the correct period and check both ends of the interval.",
  codes:"Extended · E6.4 · E6.3",
  homework:"Sketch all three graphs for 0° ≤ x ≤ 360°. On each draw y = −0.3 and estimate the solutions. Check them with inverse functions and explain which two graphs have a restricted range.",
  examples,notes:[
    ["Unit circle","Measure anticlockwise from positive x. The unit point is (cos x, sin x). The tangent is the quotient sin x / cos x where cos x is non-zero."],
    ["Sketch","Sine starts at 0 and rises. Cosine starts at 1. Each has period 360°. Both have values from −1 to 1 inclusive."],
    ["Tangent","All real heights are possible. Draw separate increasing branches with vertical asymptotes at 90° and 270°. The period is 180°."],
    ["Solutions","Use degree mode, keep unrounded angles, and check the original equation. On the closed interval count 0° and 360° separately if both work."],
    ["Optional enrichment","Questions 52–57 in the full route explore a changed input or two levels after factorisation."]
  ]
});
