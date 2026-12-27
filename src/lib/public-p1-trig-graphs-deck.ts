import {advancedLessons} from "./public-advanced-lessons";
import type {P1TrigGraphsModel} from "./public-p1-trig-graphs-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1TrigGraphsModel>();
const trace="p1CircleTrace",height="p1GraphHeight",rate="p1GraphRate",shift="p1GraphPhaseShift",gap="p1TangentGap",depth="p1DailyCycle";
const start=(...v:number[])=>[...v,0];


section("Unroll a rotation",undefined,8,[1,2,4],
  "Turn a unit radius anticlockwise through angle x. Plot its height against x to draw sine and its horizontal coordinate against x to draw cosine. Each quarter turn is ~90^\\circ~ or ~\\pi/2~ radians. Mark five points for a complete turn and join them smoothly. Continue in both directions by repeating the same shape.",
  ["From a circle to a sketch","For ~x=0,\\pi/2,\\pi,3\\pi/2,2\\pi~, the heights are 0, 1, 0, −1, 0. At the same five angles the horizontal coordinates are 1, 0, −1, 0, 1. A cosine graph therefore starts at a maximum, while a sine graph initially rises from zero."]);
ask("First crest and trough","Sketch one turn of ~y=\\sin x~ from 0° to 360°. Give the x-coordinate in degrees of the highest point, then of the lowest point.",
  trace,start(0,0,0),[90,270],"Stop the radius at the top and bottom of the circle.",
  "The sine is the vertical coordinate. It first reaches 1 after a quarter turn, at 90°.",
  "The lowest point has height ~-1~ after three quarters of a turn, at 270°. Enter 90 and 270.","ordered");
ask("Two crossings in radians","Sketch ~y=\\cos x~ from 0 to ~2\\pi~. Its zeros have the form ~k\\pi~. Give both values of k.",
  trace,start(6,1,1),["1/2","3/2"],"Where does the rotating point have zero horizontal coordinate?",
  "The top and bottom points of the unit circle both have horizontal coordinate zero.",
  "The angles are ~\\pi/2~ and ~3\\pi/2~. Their coefficients of π are ~1/2~ and ~3/2~.");
ask("Continue the graph to the left","On the graph of ~y=\\sin x~, find the height at ~x=-450^\\circ~.",
  trace,start(18,0,0),-1,"Add whole turns until the angle lies between 0° and 360°.",
  "Adding 720° gives ~-450^\\circ+720^\\circ=270^\\circ~. This leaves the height unchanged.",
  "At 270° the point is at the bottom of the circle. Its height is ~-1~.");
ask("Identify a quarter-turn shift","Which curve has the same height as ~y=\\sin(x+90^\\circ)~ at every x?",
  trace,start(6,0,0),"~y=\\cos x~","Rotating a point anticlockwise by a quarter turn sends its horizontal coordinate into the vertical position.",
  "The unit point at x is ~(\\cos x,\\sin x)~. A 90° anticlockwise rotation sends a point ~(u,v)~ to ~(-v,u)~.",
  "The new height is therefore ~\\cos x~. The two graphs agree at all inputs.",
  ["~y=-\\sin x~","~y=\\cos x~","~y=-\\cos x~","~y=\\sin x~"]);

section("Separate the midline from the amplitude",undefined,8,[5,6,8],
  "For ~y=a\\sin x+d~ or ~y=a\\cos x+d~, the midline is ~y=d~. The amplitude is ~|a|~, the distance from that midline to either extreme. A negative multiplier reflects the wave in its midline. To recover a and d from a graph, first find half the vertical span and the average of the two extreme heights.",
  ["A reflected cosine","For ~y=2-3\\cos x~, the midline is 2 and the amplitude is 3. The range runs from −1 to 5. At ~x=0~ the value is ~2-3=-1~, so the graph starts at its minimum."]);
ask("Read a negative scale factor","For ~y=-4\\sin x+3~, find the minimum value and then the maximum value.",
  height,start(-4,3,0),[-1,7],"Move four units down and four units up from the midline.",
  "Sine runs from ~-1~ to 1. Multiplication by ~-4~ interchanges the two ends, with extreme values ~-4~ and 4.",
  "Add 3 throughout. The minimum becomes ~-1~ and the maximum becomes 7.","ordered");
ask("Reconstruct the vertical scale","A sine curve has a maximum of 6 and a minimum of −2. Find the height of its midline and then its amplitude.",
  height,start(2,1,0),[2,4],"The midline is halfway between the extremes. Amplitude is half the total vertical span.",
  "The midline has height ~(6+(-2))/2=2~.",
  "The amplitude is ~(6-(-2))/2=4~. Check that ~2-4=-2~ and ~2+4=6~.","ordered");
ask("Which end is at zero?","A graph ~y=a\\cos x-2~ has amplitude 3 and starts at its minimum when ~x=0~. Find a.",
  height,start(3,-2,1),-3,"At zero, cosine is positive. Decide whether the curve should start above or below the midline.",
  "The lowest height is ~-2-3=-5~. At zero the formula gives ~a-2~.",
  "Solve ~a-2=-5~ to get ~a=-3~. The negative sign places a trough at the start.");
ask("Flatten the graph","Set a to zero in ~y=a\\sin x+2~. Choose every true statement about the resulting graph.",
  height,start(0,2,0),"Every output is 2.|The amplitude is 0.|There is no least positive period.","Try sliding the horizontal line left or right. How small can a positive shift be?",
  "The expression is always 2. The vertical distance from the midline is zero, so the amplitude is zero.",
  "Every positive horizontal shift leaves the graph unchanged. Any proposed positive period can be halved, so there is no least one.",
  ["Every output is 2.","The amplitude is 0.","The least positive period is 360°.","There is no least positive period."]);

section("Measure a period",undefined,9,[9,10,12],
  "A period T shifts the whole graph onto itself. For a non-constant sine or cosine curve with inside angle ~bx+c~, one cycle needs a change of ~2\\pi~ in the angle. Thus ~T=2\\pi/|b|~, or ~360^\\circ/|b|~ in degrees. For tangent use ~\\pi/|b|~ or ~180^\\circ/|b|~. Two equal heights alone need not mark a complete cycle.",
  ["Same height, different direction","The curve ~y=\\sin(3x)~ has zeros at 0° and 60°. It rises at 0° and falls at 60°, so the two crossings do not mark one cycle. At 120° it crosses upwards again. The period is ~360^\\circ/3=120^\\circ~."]);
ask("Compress a cosine","How many degrees are in one complete cycle of ~y=2\\cos(4x)-1~?",
  rate,start(6,1,0),90,"Track the change in the angle inside cosine. Vertical changes leave the horizontal spacing alone.",
  "A change T in x makes a change ~4T~ inside cosine. For one cycle this must be 360°.",
  "Solve ~4T=360^\\circ~ to obtain ~T=90^\\circ~.");
ask("A slow sine","For ~y=\\sin(x/2)~, write the least positive period in radians as ~k\\pi~. Find k.",
  rate,start(1,0,1),4,"The input to sine moves at half the speed of x.",
  "One cycle requires ~T/2=2\\pi~. The graph therefore completes only half a cycle while x increases by ~2\\pi~.",
  "Multiplying by 2 gives ~T=4\\pi~, so ~k=4~.");
ask("Count full cycles","How many complete cycles does ~y=\\cos(3x/2)~ trace as x goes from ~-2\\pi~ to ~2\\pi~?",
  rate,start(3,1,1),3,"Divide the total interval length by the period.",
  "The length is ~4\\pi~. Each cycle has length ~2\\pi/(3/2)=4\\pi/3~.",
  "The number of cycles is ~4\\pi/(4\\pi/3)=3~.");
ask("Compare the same multiplier","For ~y=\\sin(2x)~ and ~y=\\tan(2x)~, give the two least positive periods in degrees in that order.",
  rate,start(4,2,0),[180,90],"The parent curves already have different periods.",
  "The sine curve repeats when ~2x~ increases by 360°. This requires an increase of 180° in x.",
  "Tangent repeats when ~2x~ increases by 180°, so its period is 90°. Enter 180 and 90.","ordered");

section("Track a horizontal shift",undefined,9,[13,14,16],
  "To transform a graph of ~y=f(bx)~ into ~y=f(bx+c)~, follow a feature of the original curve. The input zero now occurs at ~x=-c/b~. In particular ~bx+c=b(x+c/b)~. After placing the starting point of a sine or cosine cycle, advance by a quarter of the new period to mark successive key points.",
  ["Mark a displaced maximum","For ~y=\\cos(2x-60^\\circ)~, write the angle as ~2(x-30^\\circ)~. A maximum moves from 0° to 30°. The period is 180°, so the next zero, minimum, zero and maximum are at 75°, 120°, 165° and 210°."]);
ask("Move a rising crossing","For ~y=\\sin(3x+60^\\circ)~, find the signed value of x in degrees at which the inside angle is zero.",
  shift,start(4,3,0),-20,"Look for the marked point. Solve the equation for its input.",
  "Set ~3x+60^\\circ=0~. Hence ~3x=-60^\\circ~.",
  "Divide by 3. The marked rising crossing is at ~-20^\\circ~.");
ask("Separate translation and compression","Relative to ~y=\\cos(2x)~, which horizontal translation gives ~y=\\cos(2x+90^\\circ)~?",
  shift,start(6,2,1),"45° left","Factor 2 out of the entire angle.",
  "Write ~2x+90^\\circ=2(x+45^\\circ)~. The input now equals zero when ~x=-45^\\circ~.",
  "The peak originally at zero has moved 45° left. The period is unchanged.",
  ["90° right","45° right","45° left","90° left"]);
ask("Shift in radians","A graph ~y=\\sin(3x-\\pi/2)~ is a translation to the right of ~y=\\sin(3x)~. Find k for the smallest positive translation ~k\\pi~.",
  shift,start(-6,3,0),"1/6","The model shows an equivalent shift in degrees. Factor out the 3 in the radian formula.",
  "Write ~3x-\\pi/2=3(x-\\pi/6)~. The horizontal move is ~\\pi/6~ to the right.",
  "This is positive and less than one period ~2\\pi/3~, so the smallest positive choice has ~k=1/6~.");
ask("Two landmarks from one sketch","Sketch ~y=\\sin(2x-30^\\circ)~. Find the first maximum and the next minimum for positive x. Give their x-coordinates in degrees in that order.",
  shift,start(-2,2,0),[60,150],"Find the rising zero first and count in quarter periods.",
  "The rising crossing with zero input is at 15°. The period is ~360^\\circ/2=180^\\circ~, so each quarter takes 45°.",
  "The first positive maximum is at ~15+45=60~ degrees. The next minimum is half a period later, at ~60+90=150~ degrees.","ordered");

section("Leave the gaps in a tangent sketch",undefined,9,[17,19,21],
  "Tangent is the ratio of sine to cosine. When the cosine of the inside angle is zero, tangent is undefined. Mark the corresponding vertical asymptotes first. Draw the branches separately, passing through a zero halfway between consecutive asymptotes for a graph with no vertical shift. Tangent has no amplitude because its values are unbounded.",
  ["Two breaks in one turn","On ~0^\\circ\\le x\\le360^\\circ~, the graph ~y=\\tan(x+45^\\circ)~ has gaps where the inside angle is 90° or 270°. Thus ~x=45^\\circ~ and ~225^\\circ~ are vertical asymptotes. Its zero between the gaps occurs at ~x=135^\\circ~."]);
ask("Two breaks near the origin","Give the x-coordinates in degrees of the vertical asymptotes of ~y=\\tan(2x)~ strictly between −90° and 90°.",
  gap,start(3,2,0),[-45,45],"Double the interval before finding the angles where cosine is zero.",
  "The inside angle lies between −180° and 180°. Cosine is zero at −90° and 90° in that interval.",
  "Divide both by 2. The asymptotes are at ~x=-45^\\circ~ and ~x=45^\\circ~.");
ask("A point on a translated branch","Find the value of ~\\tan(2x-45^\\circ)~ at ~x=45^\\circ~.",
  gap,start(3,2,2),1,"Substitute the input before checking for an asymptote.",
  "The inside angle is ~2(45^\\circ)-45^\\circ=45^\\circ~.",
  "The sine and cosine are equal and non-zero there. Their ratio is 1.");
ask("Count the gaps","How many vertical asymptotes of ~y=\\tan(3x)~ lie strictly between ~-\\pi~ and ~\\pi~?",
  gap,start(2,3,0),6,"Find the odd multiples of ~\\pi/2~ in the inside-angle interval.",
  "The inside angle satisfies ~-3\\pi<3x<3\\pi~. Its cosine vanishes at ~\\pm\\pi/2~, ~\\pm3\\pi/2~ and ~\\pm5\\pi/2~.",
  "Each of these six angles gives a distinct asymptote when divided by 3. None lies at an endpoint.");
ask("A misleading vertical stroke","A calculator draws a steep stroke through ~x=90^\\circ~ while plotting tangent. Which statement describes the actual graph?",
  gap,start(6,1,0),"The branches are separate and there is no point at 90°.","Think about the denominator at exactly 90° and its signs on the two sides.",
  "At 90° cosine is zero. Just below 90° the tangent is large and positive. Just above 90° it is large and negative.",
  "The two branches approach the vertical asymptote from opposite sides. Joining them would put spurious points on the graph.",
  ["There is a zero at 90°.","The stroke belongs to the graph.","The branches are separate and there is no point at 90°.","Tangent has a maximum at 90°."]);
ask("Restore the middle of a branch","A tangent curve ~y=\\tan(bx+c)~ with ~b>0~ has consecutive asymptotes at 15° and 75°. Give b and then the x-coordinate of the zero between them, in degrees.",
  gap,start(3,3,1),[3,45],"The width of a branch is a period. Its central point has height zero.",
  "The period is ~75^\\circ-15^\\circ=60^\\circ~. Since ~180^\\circ/b=60^\\circ~, we have ~b=3~.",
  "The zero is halfway between the two asymptotes, at ~(15+75)/2=45~ degrees. One possible inside angle is ~3x+45^\\circ~.","ordered");

section("Build a model from measurements",undefined,11,[22,24,27],
  "A repeating measurement can be modelled by a sine or cosine curve. Read the highest and lowest values in the correct units. Use two consecutive matching peaks to measure the period T. With an input t in hours, a radian formula uses the multiplier ~2\\pi/T~. A cosine with a negative multiplier is convenient when the measurement starts at a minimum.",
  ["A platform on a wheel","A platform moves between 2 m and 10 m above the ground, starting at its lowest point. One revolution takes 16 seconds. The midline is 6 m and the amplitude 4 m. A suitable height is ~h=6-4\\cos(\\pi t/8)~. After 8 seconds the inside angle is π and the height is 10 m."]);
ask("Fill and drain","Water depth rises from a minimum of 4 m at time zero to 10 m, then falls to 4 m again. Give the midline depth and amplitude in metres in that order.",
  depth,start(0,3,2),[7,3],"Take the average depth and half the total change.",
  "The midpoint is ~(4+10)/2=7~ m. The total vertical change is 6 m.",
  "The amplitude is ~6/2=3~ m. These values reconstruct both ends, ~7-3=4~ and ~7+3=10~.","ordered");
ask("Read the period from repeated peaks","The first three peaks in a depth record are at 4, 12 and 20 hours. How many complete cycles occur in one day?",
  depth,start(4,2,3),3,"The interval from one peak to the next is the period.",
  "The two gaps are both 8 hours. The model therefore repeats every 8 hours.",
  "In 24 hours the number of cycles is ~24/8=3~.");
ask("Determine the frequency multiplier","A tank completes four identical cycles in 24 hours. Its model includes ~\\cos(k\\pi t)~ for time t in hours and ~k>0~. Find k.",
  depth,start(6,4,4),"1/3","One cycle changes the inside angle by ~2\\pi~ radians.",
  "The period is ~24/4=6~ hours. A change of 6 hours must give ~6k\\pi=2\\pi~.",
  "Divide by ~6\\pi~ to get ~k=1/3~.");
ask("At the first high point","A depth model is ~h=7-5\\cos(\\pi t/6)~ metres. Give the first positive time in hours at which the depth is greatest, then that depth in metres.",
  depth,start(0,5,2),[6,12],"The cosine has a negative multiplier. The greatest depth occurs when cosine is −1.",
  "The first positive angle giving ~-1~ is π, so ~\\pi t/6=\\pi~ gives ~t=6~ hours.",
  "The corresponding depth is ~7-5(-1)=12~ m. The negative multiplier puts the maximum half a cycle after the start.","ordered");
ask("Check the quarter-cycle prediction","The height in metres is ~h=7-4\\cos(\\pi t/4)~. Find the height at ~t=2~ hours.",
  depth,start(2,4,3),7,"Calculate the inside angle. Compare the point with the midline.",
  "At 2 hours the angle is ~\\pi(2)/4=\\pi/2~. Its cosine is 0.",
  "The height is ~7-4(0)=7~ m. This is the midline after a quarter cycle.");
ask("Test a proposed formula","A depth starts at 5 m, rises to 9 m after 6 hours and returns to 5 m at 12 hours. Choose a model with least positive period 12 hours.",
  depth,start(6,2,2),"~h=7-2\\cos(\\pi t/6)~","Use the range, the value at zero and the time for one full cycle.",
  "The average of 5 and 9 is 7. The amplitude is 2. A negative cosine multiplier starts the model at its minimum.",
  "The multiplier is ~2\\pi/12=\\pi/6~. Thus ~h=7-2\\cos(\\pi t/6)~, which gives 9 m at 6 hours.",
  ["~h=7+2\\cos(\\pi t/6)~","~h=7-2\\cos(\\pi t/6)~","~h=7-2\\cos(\\pi t/12)~","~h=5-4\\sin(\\pi t/6)~"]);

section("Exit check",undefined,6,[28,29,30],
  "For a bounded wave, identify the midline, amplitude, period and a reliable first point. For tangent, find the breaks and the centre of each branch. State the horizontal unit whenever you give an angle.",
  ["Sketch in radians","For ~y=1-2\\sin(2x)~, the range is from −1 to 3 and the period is π. Mark heights 1, −1, 1, 3, 1 at the five quarter-period points ~0,\\pi/4,\\pi/2,3\\pi/4,\\pi~."]);
ask("Recover two constants","A curve ~y=a\\cos(bx)~ has a minimum of −3 at zero and repeats every 120° with no shorter period. Given ~b>0~, find a, then b.",
  rate,start(5,1,0),[-3,3],"Use the starting height and the period independently.",
  "At zero, cosine equals 1, so ~a=-3~. The minus sign accounts for the starting trough.",
  "The period equation is ~360^\\circ/b=120^\\circ~, giving ~b=3~.","ordered");
ask("Move the first peak","Give the least positive x in degrees for which ~y=\\cos(3x-90^\\circ)~ attains its maximum.",
  shift,start(-6,3,1),30,"Find the peak where the inside angle is zero. Check the preceding peak.",
  "Set ~3x-90^\\circ=0~. This gives ~x=30^\\circ~ and the maximum height 1.",
  "The period is 120°. The previous peak is at −90°, so 30° is the first positive one.");
ask("One tangent branch in radians","The branch of ~y=\\tan(3x)~ containing the origin has asymptotes at ~x=a\\pi~ and ~x=b\\pi~, with ~a<b~. Give a, then b.",
  gap,start(0,3,0),["-1/6","1/6"],"Take the nearest angles on either side of zero with cosine equal to zero.",
  "The inside angles at these gaps are ~-\\pi/2~ and ~\\pi/2~. Thus ~3x=\\pm\\pi/2~.",
  "Divide by 3. The asymptotes lie at ~-\\pi/6~ and ~\\pi/6~, with coefficients ~-1/6~ and ~1/6~.","ordered");

export const p1TrigGraphsDeck=assemble(advancedLessons.find(l=>l.id==="p1TrigGraphs")!,groups,cards,{model:trace,seed:start(4,0,0)},{
  hook:"A point travels round a circle at constant speed. What curve records its height, and what changes if you record the horizontal coordinate instead?",
  objective:"Sketch and interpret sine, cosine and tangent graphs in degrees and radians, including changes of scale and translations.",
  success:"I can place key points, calculate a period, locate vertical asymptotes and use measurements to build a periodic model.",
  codes:"9709 P1 · 1.5 Trigonometry · Graphs and transformations",
  homework:"Sketch ~y=3-2\\cos(4x)~ for ~0\\le x\\le\\pi~ and mark all extrema. Find every asymptote of ~y=\\tan(2x+45^\\circ)~ from 0° to 180°. Model a wheel seat that starts at 1 m, rises to 13 m and returns to its lowest point every 20 seconds.",
  examples,notes:[
    ["Coordinates","Cosine gives the horizontal coordinate. Sine gives the vertical coordinate."],
    ["Heights","For a sine or cosine wave use the midline plus or minus the amplitude."],
    ["Period","With non-zero multipliers, sine and cosine repeat after ~2\\pi/|b|~. Tangent repeats after ~\\pi/|b|~."],
    ["Shift","For inside angle ~bx+c~, locate the point where ~x=-c/b~."],
    ["Asymptotes","Leave a gap wherever the cosine of the tangent input is zero."]
  ]
});
