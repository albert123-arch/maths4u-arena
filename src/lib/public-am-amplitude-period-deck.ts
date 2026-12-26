import {additionalLessons} from "./public-additional-lessons";
import type {AmAmplitudePeriodModel} from "./public-am-amplitude-period-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmAmplitudePeriodModel>();
const probe="amCycleProbe",height="amHeightProbe",scale="amCycleScale",tan="amTanRepeat",pair="amWavePair";
const start=(...v:number[])=>[...v,0];

section("Has the whole pattern repeated?",undefined,9,[1,3,5],
  "A period T is a positive shift that repeats the entire graph. Each point must return to the same height and the same stage of the cycle. The fundamental period is the least such shift. Here the period means this least positive value.",
  ["Match two crossings","The cosine graph crosses zero at 90° and 270°. It is falling through the first zero and rising through the second. Move the first marker to 0° and its partner to 180°. The heights are 1 and −1, so 180° fails. A shift of 360° repeats the whole curve."]);
ask("Two zeros are not enough","A student says that ~\\sin x~ repeats every 180° because the values at 0° and 180° agree. Which comparison disproves the claim?",probe,start(0,0,2,0),"90° and 270°",
  "Keep the proposed gap fixed. Look for different heights.","The angles 90° and 270° are 180° apart. Their sine values are 1 and −1.",
  "One failed pair rules out the shift. The other pairs in the list give equal heights.",
  ["0° and 180°","90° and 270°","180° and 360°","90° and 450°"]);
ask("Track the cosine maximum","The graph of ~y=\\cos x~ has a maximum at 0°. Give the next two positive x-values where a maximum occurs, in degrees and in increasing order.",probe,start(1,360,4,0),[360,720],
  "Count one complete turn for each new maximum.","Cosine reaches 1 when the point on the unit circle is on the positive horizontal axis.",
  "The next two visits are at 360° and 720°, in increasing order.","ordered");
ask("Follow the falling crossings","The sine graph passes downwards through zero at 180°. Give the next downward crossing in degrees and then the gap between the two, in degrees.",probe,start(0,180,4,0),[540,360],
  "Pass over the upward crossing before stopping.","At 360° the graph crosses upwards. It next crosses downwards at ~180^\\circ+360^\\circ=540^\\circ~.",
  "The gap is ~540^\\circ-180^\\circ=360^\\circ~.","ordered");
ask("Repeats in radians","Select every positive shift that repeats the cosine graph for every input. The shift need not be the smallest.",probe,start(1,0,4,1),"~2\\pi~|~4\\pi~",
  "How many full turns does each shift represent?","The least period of cosine is ~2\\pi~. Positive integer multiples also repeat the graph.",
  "This gives ~2\\pi~ and ~4\\pi~. Shifts of ~\\pi~ and ~3\\pi~ both move the maximum at 0 to a minimum.",
  ["~\\pi~","~2\\pi~","~3\\pi~","~4\\pi~"]);
ask("A half-turn test","Read the exact values of ~\\sin150^\\circ~ and ~\\sin330^\\circ~ in that order. Use them to test a half-turn shift.",probe,start(0,150,2,0),["1/2","-1/2"],
  "The points are on opposite sides of the centre.","Both rays make a reference angle of 30°. The point at 150° is above the horizontal, so its vertical coordinate is ~1/2~.",
  "At 330° that coordinate is ~-1/2~. The heights differ, so the half-turn fails.","ordered");

section("Measure height from the middle",undefined,10,[6,7,9,10],
  "The midline of a sine or cosine wave is halfway between its highest and lowest values. The amplitude is the distance from the midline to a peak. Subtract the lowest value from the highest and halve the result.",
  ["A wave above zero","A level rises to 11 cm and falls to 3 cm. Its midline is ~(11+3)/2=7~ cm. Its amplitude is ~(11-3)/2=4~ cm. The full distance from trough to peak is 8 cm."]);
ask("A wave that crosses zero","A sine wave has maximum 9 and minimum −1. Find the amplitude, then the y-value of the midline.",height,start(0,5,4,0),[5,4],
  "Use the difference for the distance and the sum for the centre.","The vertical span is ~9-(-1)=10~. Half the span is 5.",
  "The centre is ~(9+(-1))/2=4~. Check that 4 is five units from both ends.","ordered");
ask("Below the axis","A cosine wave ranges from −6 to −2. Give the midline value, then the amplitude.",height,start(1,2,-4,0),[-4,2],
  "Even a peak can be negative. A distance is positive.","The midline is ~(-6-2)/2=-4~.",
  "The maximum is two units above −4. The amplitude is 2.","ordered");
ask("Translate a wave","The graph of ~y=3\\sin x~ moves up 4 units. Select every quantity that stays unchanged.",height,start(0,3,4,0),"Amplitude|Period",
  "Compare the distance from the middle with the position of the middle.","The peak and trough rise together from 3 and −3 to 7 and 1. The midline rises to 4 and the amplitude stays 3.",
  "The spacing between corresponding peaks stays the same, so the period also stays the same.",
  ["Maximum","Amplitude","Midline value","Period"]);
ask("Reconstruct two levels","The total rise from a trough to a peak is 12 units. The midline is ~y=-1~. Enter the minimum followed by the maximum.",height,start(1,6,-1,0),[-7,5],
  "Split the full rise equally above and below the midline.","The amplitude is ~12/2=6~. The minimum is ~-1-6=-7~.",
  "The maximum is ~-1+6=5~. Their difference is 12.","ordered");
ask("A sensor is recalibrated","A sensor records ~y=4\\cos x+2~. A technician subtracts 5 from every reading. Find the new maximum, then the amplitude.",height,start(1,4,-3,0),[1,4],
  "The correction applies to every reading equally.","The corrected wave is ~y=4\\cos x-3~. Its maximum is ~4-3=1~ and its minimum is ~-4-3=-7~.",
  "The new amplitude is ~(1-(-7))/2=4~.","ordered");

section("Time one cycle in two units",undefined,12,[11,12,13,16],
  "For sine and cosine with input ~bx~ and ~b>0~, one full cycle requires the input to advance by 360° or ~2\\pi~ radians. So the period T satisfies ~bT=360^\\circ~ in degrees or ~bT=2\\pi~ in radians.",
  ["Stretch the horizontal scale","For ~y=\\cos(x/2)~, the input changes half as fast as x. Solve ~T/2=360^\\circ~ to obtain ~T=720^\\circ~. In radians ~T/2=2\\pi~ gives ~T=4\\pi~."]);
ask("Triple the input","Find the period of ~y=\\sin(3x)~ in degrees.",scale,start(0,5,0),120,
  "How far must x move for 3x to increase by 360°?","Write ~3T=360^\\circ~.",
  "Division by 3 gives ~T=120^\\circ~. Three cycles now fit in one turn of x.");
ask("A fractional multiplier","For ~y=\\cos(3x/2)~ give the period in degrees, then the coefficient k when this period is written as ~k\\pi~ radians.",scale,start(1,3,1),[240,"4/3"],
  "Multiply the usual period by the reciprocal of 3/2.","In degrees ~T=360\\times2/3=240~. In radians ~T=2\\pi\\times2/3~.",
  "The radian period is ~4\\pi/3~, so ~k=4/3~.","ordered");
ask("Count slow cycles","For ~y=\\sin(x/2)~, give its period in degrees and then the number of complete cycles from 0° to 2160°.",scale,start(0,1,0),[720,3],
  "The argument changes more slowly than x.","Solve ~T/2=360^\\circ~ to get a period of 720°.",
  "There are ~2160/720=3~ complete cycles.","ordered");
ask("Neighbouring peaks","A cosine wave ~y=\\cos(bx)~ with positive b has consecutive maxima at 180° and 360°. Find b.",scale,start(1,4,0),2,
  "First subtract the x-values. Consecutive peaks are exactly one cycle apart.","The period is ~360^\\circ-180^\\circ=180^\\circ~.",
  "So ~b=360/180=2~. The inputs at the peaks are 360° and 720°.");
ask("Work backwards from radians","The least period of ~y=\\sin(bx)~ is ~\\pi/2~ radians with ~b>0~. Find b.",scale,start(0,6,1),4,
  "Multiply the period by b to obtain two pi.","The equation is ~b\\pi/2=2\\pi~.",
  "Divide by ~\\pi/2~ to get ~b=4~.");
ask("Across a longer window","How many complete cycles of ~y=\\cos(3x)~ lie between ~x=-\\pi~ and ~x=3\\pi~?",scale,start(1,5,1),6,
  "Measure the length of the window before dividing by the period.","The interval has length ~3\\pi-(-\\pi)=4\\pi~. The period is ~2\\pi/3~.",
  "The number of cycles is ~4\\pi/(2\\pi/3)=6~. The endpoints are both troughs.");

section("What changes for tangent?",undefined,10,[17,19,21],
  "Tangent is the quotient of sine and cosine. After half a turn both signs reverse and the quotient repeats wherever it exists. Its period for input ~bx~ is ~180^\\circ/b~ or ~\\pi/b~. The graph has no greatest or least value, so it has no amplitude.",
  ["Two adjacent gaps","For ~y=\\tan(2x)~ the first positive asymptotes are at 45° and 135°. They are 90° apart. The zeros at 0° and 90° give the same spacing. The branches continue beyond any fixed vertical scale."]);
ask("One half-turn","Give the period of ~y=\\tan x~ in degrees, then the number of complete periods in 720°.",tan,start(1,2,0),[180,4],
  "A half-turn leaves the quotient unchanged.","Tangent repeats every 180°.",
  "The interval contains ~720/180=4~ periods.","ordered");
ask("An unbounded graph","Why is 5 not the amplitude of ~y=5\\tan x~?",tan,start(5,2,0),"The branches have no upper or lower bound.",
  "Zooming in or out changes the edge of the window.","As x approaches 90° from below, the values grow beyond every positive bound.",
  "The graph has no finite peak or trough. The number 5 scales its heights, but there is no amplitude.",
  ["The amplitude equals 10.","Its period is 5°.","The branches have no upper or lower bound.","Every tangent graph has amplitude 1."]);
ask("The radian gap","For ~y=3\\tan(3x)~ give the period as a coefficient of ~\\pi~ radians, then the same period in degrees.",tan,start(3,5,1),["1/3",60],
  "Only the inner factor changes the x-spacing.","Solve ~3T=\\pi~. The period is ~\\pi/3~ radians, with coefficient ~1/3~.",
  "In degrees it is ~180/3=60~.","ordered");
ask("Two consecutive asymptotes","A graph ~y=\\tan(bx)~ has consecutive asymptotes at 60° and 180°. Find the period in degrees and then the positive value of b.",tan,start(1,3,0),[120,"3/2"],
  "One branch lies between neighbours.","The gap is ~180^\\circ-60^\\circ=120^\\circ~.",
  "Now ~b=180/120=3/2~. Check the two inputs are 90° and 270°.","ordered");
ask("Match the periods","Which functions have the same least period as ~y=\\tan x~? Select all that apply.",tan,start(1,2,1),"~\\sin(2x)~|~4\\cos(2x)~|~3\\tan x~",
  "Compare the horizontal multipliers and the basic periods.","The target period is ~\\pi~. Both sine and cosine with input ~2x~ have period ~2\\pi/2=\\pi~.",
  "The outer 3 leaves the period of tangent unchanged. In contrast, ~\\tan(2x)~ has period ~\\pi/2~.",
  ["~\\sin(2x)~","~4\\cos(2x)~","~\\tan(2x)~","~3\\tan x~"]);

section("Compare two related graphs",undefined,12,[22,23,25,27],
  "For a positive vertical factor a, multiplying the output by a changes the amplitude by that factor. Multiplying the input by b divides the period by b. To compare two graphs, choose a feature such as the first positive peak and track both coordinates.",
  ["Follow a peak","On ~y=\\sin x~ the first peak is at ~(90^\\circ,1)~. On ~y=3\\sin(2x)~ the input reaches 90° when x is 45°. The peak moves to ~(45^\\circ,3)~. Its height triples while the period falls from 360° to 180°."]);
ask("Two scales","Compare ~y=5\\cos(3x)~ with ~y=\\cos x~. Give the amplitude of the new curve, then its period in degrees.",pair,start(1,5,5,0),[5,120],
  "Read the outer factor and the inner factor separately.","The outer 5 changes the amplitude from 1 to 5.",
  "The multiplier of x is 3, so the period is ~360^\\circ/3=120^\\circ~.","ordered");
ask("A wider sine wave","Find the x-coordinate in degrees and the y-coordinate of the first maximum of ~y=4\\sin(x/2)~ for ~x>0~.",pair,start(0,4,1,0),[180,4],
  "Sine first reaches its maximum when its input reaches 90°.","Set ~x/2=90^\\circ~, giving ~x=180^\\circ~.",
  "At this input the output is ~4\\times1=4~.","ordered");
ask("The same spacing","Select every change from ~y=\\cos x~ that preserves its least period.",pair,start(1,6,2,1),"Multiply every y-value by 6.|Replace cosine by sine.",
  "Compare horizontal spacing. A different starting height need not change the spacing.","Scaling the outputs by 6 keeps each peak at the same x-value. Sine and cosine both repeat after ~2\\pi~.",
  "Replacing x by ~2x~ halves the period. Replacing x by ~x/2~ doubles it.",
  ["Multiply every y-value by 6.","Replace x by ~2x~.","Replace cosine by sine.","Replace x by ~x/2~."]);
ask("The first trough","For ~y=2\\cos(4x)~, give the first positive x-value at a minimum in degrees and the minimum value itself.",pair,start(1,2,6,0),[45,-2],
  "A cosine minimum occurs halfway through a cycle.","The period is ~360^\\circ/4=90^\\circ~. Starting at a maximum, move half a period to 45°.",
  "Here ~4x=180^\\circ~ and ~2\\cos180^\\circ=-2~.","ordered");
ask("Compare cycle counts","The functions ~f(x)=\\sin x~ and ~g(x)=3\\sin(3x/2)~ are plotted from 0 to ~4\\pi~. Give the number of cycles of f followed by that of g.",pair,start(0,3,3,1),[2,3],
  "Use the full window length for both graphs.","The period of f is ~2\\pi~, so it completes two cycles. The period of g is ~2\\pi/(3/2)=4\\pi/3~.",
  "The second graph completes ~4\\pi/(4\\pi/3)=3~ cycles. The outer 3 only sets the peak height.","ordered");
ask("Identify both multipliers","For ~y=a\\sin(bx)~ with positive a and b, the first peak to the right of the origin is ~(30^\\circ,6)~. Give a and then b.",pair,start(0,6,5,0),[6,3],
  "The first peak is one quarter of a period from the origin.","The height gives ~a=6~. The period is ~4\\times30^\\circ=120^\\circ~.",
  "Hence ~b=360/120=3~. Check that ~3\\times30^\\circ=90^\\circ~.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Use one vertical measure and one horizontal measure. Check that the horizontal points you chose are at the same stage of the cycle.",
  ["Separate the two readings","A wave reaches a maximum of 7 and a minimum of −3. Consecutive peaks occur at 60° and 300°. The amplitude is ~(7-(-3))/2=5~ and the period is ~300^\\circ-60^\\circ=240^\\circ~."]);
ask("Exit · do not measure from zero","A wave with midline ~y=-2~ has maximum 3. Give its amplitude, then its minimum.",height,start(0,5,-2,0),[5,-7],
  "Measure from the midline to the maximum first.","The amplitude is ~3-(-2)=5~.",
  "Move the same distance below the midline to reach ~-2-5=-7~.","ordered");
ask("Exit · a tangent repeat","Find the period of ~y=2\\tan(x/2)~ in degrees and then as a coefficient of ~\\pi~ radians.",tan,start(2,1,1),[360,2],
  "The argument needs to change by half a turn.","Solve ~T/2=180^\\circ~, giving ~T=360^\\circ~.",
  "This is ~2\\pi~ radians, with coefficient 2. The outer factor does not affect the period.","ordered");
ask("Exit · recover the wave","A wave ~y=a\\cos(bx)~ with positive factors has vertical span 8. Its first minimum to the right of the origin occurs at ~x=\\pi/3~ radians. Give a, b and the period in degrees, in that order.",pair,start(1,4,5,1),[4,3,120],
  "A cosine wave starts at a maximum. The next minimum is half a cycle away.","The amplitude is ~8/2=4~. Since the half-period is ~\\pi/3~, the period is ~2\\pi/3~ and ~b=3~.",
  "Convert ~2\\pi/3~ to 120°. Check that ~4\\cos(3\\times60^\\circ)=-4~.","ordered");

export const amAmplitudePeriodDeck=assemble(additionalLessons[63],groups,cards,{model:probe,seed:start(0,0,2,0)},{
  hook:"A trace returns to zero after half a turn. If you slide a copy by that much, will the two traces lie on top of each other?",
  objective:"Measure amplitude and period and predict how related sine, cosine and tangent graphs change in degrees and radians.",
  success:"I can test a repeat, separate the two scale factors and explain why tangent has a period and no amplitude.",
  codes:"0606 · 10.2 · Amplitude and period",
  homework:"A wave ranges from −9 to 5 with adjacent peaks at 35° and 215°. Find the midline, amplitude and period. Compare ~y=\\sin x~ with ~y=2\\sin(3x/2)~ over ~0\\le x\\le4\\pi~. Find two consecutive positive asymptotes of ~y=\\tan(4x)~ in radians and check their separation.",
  examples,notes:[
    ["Repeat","A period must work at every starting point. Check the direction through a crossing."],
    ["Height","Amplitude is half the full vertical span."],
    ["Sine and cosine","For input ~bx~ with positive b, the least period is ~2\\pi/b~."],
    ["Tangent","Use ~\\pi/b~ for positive b. There is no amplitude."],
    ["Units","In degrees use 360° for a full turn and 180° for half a turn."]
  ]
});
