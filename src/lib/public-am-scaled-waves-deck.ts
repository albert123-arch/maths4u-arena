import {additionalLessons} from "./public-additional-lessons";
import type {AmScaledWavesModel} from "./public-am-scaled-waves-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmScaledWavesModel>();
const sketch="amWaveSketch",shift="amWaveShift",frac="amFractionWave",crop="amWaveWindow",fit="amWaveFit";
const start=(...v:number[])=>[...v,0];

section("Place five points before drawing",undefined,12,[1,2,4,5],
  "For ~y=a\\sin(bx)+c~ or ~y=a\\cos(bx)+c~ with positive a and b, draw the midline first. Mark the x-axis every quarter period. Sine starts at the middle and rises. Cosine starts at the top. Join the five landmarks smoothly with horizontal tangents at the turns.",
  ["A complete sine cycle","Sketch ~y=2\\sin(3x)-1~. The period is 120°, so mark 0°, 30°, 60°, 90°, 120°. Start at −1, rise to 1, pass through −1, fall to −3 and return to −1. Continue upwards at the right end."]);
ask("Start at the middle","Sketch ~y=2\\sin x+1~ from 0° to 360°. Enter the heights at 0°, 90° and 180° in order.",sketch,start(1,1,1,0),[1,3,1],
  "Find the midline before adding the vertical distances.","At these inputs the basic sine values are 0, 1 and 0. Multiply by 2 and add 1 to get 1, 3, 1.",
  "Finish with heights −1 and 1 at 270° and 360°. The two crossings through height 1 at 0° and 180° have opposite directions.","ordered");
ask("A cosine opening","For ~y=3\\cos x-2~, sketch one complete cycle from 0°. Which list gives its five quarter-step heights?",sketch,start(2,0,-2,0),"1, −2, −5, −2, 1",
  "The first cosine height is the midline plus the amplitude.","Scale the cosine heights 1, 0, −1, 0, 1 by 3, then subtract 2.",
  "The new heights are 1, −2, −5, −2, 1. The graph begins and ends at a maximum.",
  ["−2, 1, −2, −5, −2","1, −2, −5, −2, 1","5, 2, −1, 2, 5","1, 0, −1, 0, 1"]);
ask("Label the trough","On the first cycle of ~y=3\\sin(2x)-1~ starting at 0°, enter the x-coordinate in degrees and the height of the minimum.",sketch,start(3,3,-1,0),[135,-4],
  "The sine trough is at the third quarter step.","One step is ~90^\\circ/2=45^\\circ~. The trough occurs at ~3(45^\\circ)=135^\\circ~.",
  "At that input the height is ~-3-1=-4~.","ordered");
ask("A point on the return","Sketch ~y=4\\cos(3x)+2~ from 0° to 120°. Give the first x-coordinate after the minimum at which the graph reaches its midline, in degrees, then give that height.",sketch,start(4,3,0,0),[90,2],
  "A cosine wave rises through its midline three quarters of the way round.","Mark x every 30°. The successive heights are 6, 2, −2, 2 and 6.",
  "The minimum occurs at 60°. After this the graph reaches the midline at ~(90^\\circ,2)~.","ordered");
ask("Use radian labels","Sketch ~y=2\\cos(2x)+1~ on ~0\\le x\\le\\pi~. Give the heights at ~\\pi/4~, ~\\pi/2~ and ~3\\pi/4~ in order.",sketch,start(6,2,0,1),[1,-1,1],
  "Double each x-value inside cosine.","The inputs become ~\\pi/2~, ~\\pi~ and ~3\\pi/2~. Cosine is 0, −1 and 0 there.",
  "Multiplying by 2 and adding 1 gives 1, −1 and 1. Both ends of the sketch are at height 3.","ordered");

section("Move every point vertically",undefined,8,[6,8,10],
  "Changing c adds the same amount to every height. The peaks stay above the same x-values. To see whether a graph crosses the horizontal axis, compare zero with its lowest and highest values on the stated domain.",
  ["Touching the axis","The curve ~y=3\\sin x+3~ has range from 0 to 6 on a full turn. Its trough just touches the axis at 270°. Moving the curve any higher removes this contact."]);
ask("Translate a marked point","The point ~(180^\\circ,-4)~ on ~y=4\\cos x~ moves with the curve when the equation becomes ~y=4\\cos x+3~. Give its new coordinates, with x in degrees.",shift,start(1,4,3,0),[180,-1],
  "Only the output changes.","The input stays at 180°. Its height changes by ~+3~.",
  "The new height is ~-4+3=-1~. The translated trough is ~(180^\\circ,-1)~.","ordered");
ask("Trace the midline crossings","On ~0^\\circ\\le x\\le360^\\circ~ the curve ~y=5\\cos x-3~ meets its midline twice. Give these x-values in degrees in increasing order.",shift,start(1,5,-3,0),[90,270],
  "The midline is at height −3.","At height −3, ~5\\cos x=0~. The cosine graph reaches zero after one quarter of a cycle and again after three quarters.",
  "The two values are 90° and 270°. Translating the wave also translated its midline.","ordered");
ask("Count contacts","On one complete turn, which descriptions of ~y=2\\sin x+2~ are true? Select all that apply.",shift,start(0,2,2,0),"Its minimum is zero.|It touches the x-axis once.|Its midline is ~y=2~.",
  "Consider the range from 0° to 360° including both endpoints.","The lowest height is ~2-2=0~ and the highest is ~2+2=4~. The centre is at height 2.",
  "Only the trough at 270° reaches zero. It turns there without passing through the axis.",
  ["Its minimum is zero.","It touches the x-axis once.","It crosses the x-axis twice.","Its midline is ~y=2~."]);
ask("A clearance check","The height of a rotating light is modelled by ~h=4+3\\sin x~ metres over one turn. Give the least height and the greatest height in metres.",shift,start(0,3,4,0),[1,7],
  "Mark the centre of the rotation and move down and up by its radius.","The centre is at height 4 m and the variation on either side is 3 m.",
  "So the least height is 1 m and the greatest is 7 m. Both are positive.","ordered");
ask("Set the highest point","Choose c so that the maximum of ~y=4\\cos x+c~ over a whole period is 1. Give c, then the minimum.",shift,start(1,4,-3,0),[-3,-7],
  "Place the maximum four units above the midline.","At a peak, ~4+c=1~, giving ~c=-3~.",
  "The minimum is four units below −3, so it is −7.","ordered");

section("Stretch the input by a fraction",undefined,14,[11,12,14,15,17],
  "Work backwards from each familiar input. For the first quarter step solve ~bx=90^\\circ~ or ~bx=\\pi/2~. Divide by the whole fraction b. Use the resulting spacing for the other landmarks.",
  ["A fraction larger than one","For ~y=2\\cos(3x/2)+1~ solve ~3x/2=90^\\circ~. The step is 60°. Mark 0°, 60°, 120°, 180°, 240° with heights 3, 1, −1, 1, 3. The same step in radians is ~\\pi/3~."]);
ask("Extend the first quarter","Sketch ~y=2\\sin(x/2)+1~ for one cycle starting at 0°. Give the coordinates of its first peak, with x in degrees.",frac,start(1,1,0),[180,3],
  "The input x divided by two must reach 90°.","Solve ~x/2=90^\\circ~, giving 180°. The graph reaches its highest value at that point.",
  "The height is ~2(1)+1=3~. The remaining marks are at 360°, 540° and 720°.","ordered");
ask("A slow cosine in radians","For ~y=3\\cos(x/3)-1~ find its first minimum for ~x>0~. Write ~x=k\\pi~ and give k followed by the height.",frac,start(2,2,1),[3,-4],
  "Set the input of cosine equal to pi.","The first minimum occurs when ~x/3=\\pi~, so ~x=3\\pi~.",
  "Here ~k=3~ and the height is ~-3-1=-4~.","ordered");
ask("Mark the downward crossing","For ~y=4\\sin(x/4)-2~, find the first downward crossing of the midline to the right of 0°. Give its x-value in degrees and its height.",frac,start(3,2,0),[720,-2],
  "Basic sine returns to zero while falling at 180°.","Set ~x/4=180^\\circ~ to obtain 720°.",
  "The output there is ~4(0)-2=-2~. It is a midline crossing, not an axis crossing.","ordered");
ask("Divide by one sixth","For ~y=2\\cos(x/6)+2~, give the quarter step and full period in radians as coefficients of ~\\pi~, in that order.",frac,start(4,1,1),[3,12],
  "Start with a cosine input of half pi for the first step.","Solve ~x/6=\\pi/2~ to get ~x=3\\pi~.",
  "One full period contains four steps, so it is ~12\\pi~. The coefficients are 3 and 12.","ordered");
ask("A large horizontal scale","A drawing of ~y=3\\sin(x/8)~ starts at 0°. Give the x-values of the first peak and the next trough, in degrees.",frac,start(5,3,0),[720,2160],
  "The first peak and trough use inputs of 90° and 270°.","Multiply those inputs by 8 to get x.",
  "The first peak is at 720°. The following trough is at 2160°, three steps from the start.","ordered");
ask("A multiplier of two thirds","For ~y=3\\sin(2x/3)+1~, give the first positive x-value where the curve returns to its midline, in degrees, then the full period in degrees.",frac,start(7,2,0),[270,540],
  "The return to the midline is at the half-cycle mark.","Solve ~2x/3=180^\\circ~ to get 270°.",
  "The full cycle is twice as wide, giving 540°.","ordered");
ask("A trough with a fractional label","Find the first minimum of ~y=3\\cos(3x/8)-2~ for ~x>0~. Give the coefficient k in ~x=k\\pi~, then the minimum value.",frac,start(10,2,1),["8/3",-5],
  "Use the first input where cosine is −1.","Solving ~3x/8=\\pi~ gives ~x=8\\pi/3~.",
  "The height is ~3(-1)-2=-5~. Thus the required entries are ~8/3~ and −5.","ordered");

section("Trim the sketch to its domain",undefined,10,[18,20,22],
  "Mark both endpoints before sketching. Include only the turning points inside the stated interval. Compare all the surviving heights. A restricted graph need not reach the two extremes of a full cycle.",
  ["One descending arc","For ~y=5\\cos x+1~ on ~0^\\circ\\le x\\le60^\\circ~, the graph falls from 6 to ~5/2+1=7/2~. Its full trough would occur at 180°, outside the interval. The least height on this arc is ~7/2~."]);
ask("Stop after a quarter turn","Find the minimum and maximum of ~y=2\\sin x+1~ for ~0^\\circ\\le x\\le90^\\circ~, in that order.",crop,start(1,0,2,0),[1,3],
  "Does this part of sine ever go below zero?","On this interval sine rises from 0 to 1. The curve starts at its midline.",
  "The least height is 1 and the greatest is 3. The full-cycle minimum of −1 lies outside the sketch.","ordered");
ask("Start at a negative input","Sketch ~y=3\\sin(2x)-1~ from −45° to 45° inclusive. Enter the left endpoint height, the height at 0° and the right endpoint height.",crop,start(3,-2,2,0),[-4,-1,2],
  "Double all three input angles, including the negative one.","The inputs of sine are −90°, 0° and 90°, giving −1, 0, 1.",
  "Multiply each by 3 and subtract 1. The graph rises through −4, −1 and 2.","ordered");
ask("Endpoint or turning point?","What is the exact minimum of ~y=3\\cos x-2~ on ~-\\pi/4\\le x\\le\\pi/4~?",crop,start(2,-1,1,1),"~3\\sqrt2/2-2~",
  "Compare the turn at the centre with both ends.","At the centre cosine is 1, so this point has height 1. At both ends cosine equals ~\\sqrt2/2~.",
  "The curve rises to the centre and then falls. The minimum is the common endpoint height ~3\\sqrt2/2-2~.",
  ["~-5~","~-2~","~3\\sqrt2/2-2~","~1~"]);
ask("Count included endpoints","On ~-90^\\circ\\le x\\le90^\\circ~, how many points of ~y=2\\cos(2x)+1~ attain its minimum? Give the count, then the minimum height.",crop,start(6,-4,4,0),[2,-1],
  "Both endpoints belong to the graph even if their heights agree.","The input runs from −180° to 180°. Cosine reaches −1 at both ends and nowhere between them.",
  "There are two different minimum points, each at height ~2(-1)+1=-1~.","ordered");
ask("The highest point is inside","For ~y=2\\sin(x/2)-3~ on ~0^\\circ\\le x\\le270^\\circ~, find the x-coordinate in degrees of the highest point and the least height on the interval.",crop,start(5,0,3,0),[180,-3],
  "Consider the basic sine curve from 0° to 135°.","The peak occurs at input 90°, so ~x=180^\\circ~. The sine then falls but remains positive at the right endpoint.",
  "The smallest sine value is 0 at the start. The least height is −3.","ordered");

section("Recover the rule from the sketch",undefined,9,[23,25,27],
  "With positive a and b, a maximum at zero suggests cosine. A rising midline crossing at zero suggests sine. Use the extreme heights to find a and c, then use the spacing of the same feature to recover b.",
  ["A graph with two consecutive peaks","A curve starts at a maximum of 5, falls to −3 and returns to 5 at 90°. Its half-height is 4 and its centre is 1. A full cycle takes 90°, so ~b=360/90=4~ and ~y=4\\cos(4x)+1~."]);
ask("Three settings from two levels and a gap","A curve ~y=a\\sin(bx)+c~ has maximum 2, minimum −4 and period 180°. The factors a and b are positive. Enter a, b and c in order.",fit,start(3,2,2,0,0),[3,2,-1],
  "Work vertically for a and c. Work horizontally for b.","The half-height is ~(2+4)/2=3~ and the midline value is ~(2-4)/2=-1~.",
  "The period gives ~b=360/180=2~. The result is ~y=3\\sin(2x)-1~.","ordered");
ask("Spot the starting point","A wave starts at its highest point of 6 when ~x=0~. Its first minimum is −2 at 60°. Which rule fits?",fit,start(4,4,4,2,0),"~y=4\\cos(3x)+2~",
  "The time from a maximum to the next minimum is half a period.","The vertical factor is 4 and the midline is at 2. The maximum at zero selects cosine.",
  "The period is 120°, so ~b=360/120=3~.",
  ["~y=4\\sin(3x)+2~","~y=4\\cos(6x)+2~","~y=4\\cos(3x)+2~","~y=2\\cos(3x)+4~"]);
ask("A wave entirely below zero","A wave starts at a rising midline crossing at zero. Consecutive troughs are 720° apart. The maximum is −1 and the minimum is −5. Give a, b and c in ~y=a\\sin(bx)+c~ with positive factors.",fit,start(5,1,2,-1,0),[2,"1/2",-3],
  "The midline is negative even though the amplitude is positive.","Use ~a=(-1+5)/2=2~ and ~c=(-1-5)/2=-3~.",
  "Since ~b=360/720=1/2~, the rule is ~y=2\\sin(x/2)-3~.","ordered");
ask("Recover a fractional multiplier","A graph ~y=a\\sin(bx)-2~ with positive factors has its first peak to the right of zero at ~(\\pi/3,2)~. Give a and b.",fit,start(7,4,2,-2,1),[4,"3/2"],
  "Use the vertical distance to the midline and the first quarter step.","The height above the midline is ~2-(-2)=4~.",
  "At the peak ~b\\pi/3=\\pi/2~, so ~b=3/2~.","ordered");
ask("Read an incomplete record","A cosine model starts at its maximum 6 at 0°. Its next midline crossing is at 180°, with height 1. Determine a, b and c in ~y=a\\cos(bx)+c~ for positive a and b.",fit,start(8,2,1,1,0),[5,"1/2",1],
  "The first crossing after a maximum is one quarter of a cycle away.","Here ~c=1~ and ~a=6-1=5~.",
  "The period is ~4(180^\\circ)=720^\\circ~. It follows that ~b=1/2~.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Check one landmark by substitution, inspect the allowed endpoints and use the starting height to test a recovered equation.",
  ["A check at the third mark","For ~y=2\\sin(3x/4)+1~ one quarter step is 120°. The third point when counting the origin first is at 240°. The input is 180°, so the graph is falling through height 1."]);
ask("Exit · locate the first low point","On the first cycle of ~y=4\\cos(3x)+2~ from 0°, give the x-value of the minimum in degrees and the minimum height.",sketch,start(4,2,1,0),[60,-2],
  "A cosine minimum needs an input of 180°.","Solve ~3x=180^\\circ~, so the trough is at 60°.",
  "The height is ~4(-1)+2=-2~.","ordered");
ask("Exit · include a negative turn","On ~-120^\\circ\\le x\\le60^\\circ~, sketch ~y=4\\sin(3x/2)-2~. Give the x-coordinate of the minimum and then that of the maximum, in degrees.",crop,start(7,-4,2,0),[-60,60],
  "The input runs from −180° to 90°. Include the right endpoint.","The minimum occurs when ~3x/2=-90^\\circ~, giving ~x=-60^\\circ~.",
  "The maximum is at ~3x/2=90^\\circ~, giving ~x=60^\\circ~. Their heights are −6 and 2.","ordered");
ask("Exit · fit the cycle","A wave starts at a maximum of 3 at ~x=0~, reaches its minimum of −1 and returns to its next maximum at ~x=\\pi~. Give a, b and c for ~y=a\\cos(bx)+c~ with positive a and b.",fit,start(6,3,2,1,1),[2,2,1],
  "One full repeat takes pi radians.","The two levels give ~a=(3+1)/2=2~ and ~c=(3-1)/2=1~.",
  "Since ~2\\pi/b=\\pi~, the input multiplier is 2. The check at ~x=\\pi/2~ gives ~2(-1)+1=-1~.","ordered");

export const amScaledWavesDeck=assemble(additionalLessons[64],groups,cards,{model:sketch,seed:start(3,1,0,0)},{
  hook:"You have five pins and a smooth strip of wire. Where would you place the pins to draw one complete wave?",
  objective:"Sketch scaled and shifted sine and cosine curves, read a restricted range and reconstruct a rule from the graph.",
  success:"I can label quarter steps in either unit, compare endpoints with turns and check a recovered equation by substitution.",
  codes:"0606 · 10.3a · Sketching sine and cosine graphs",
  homework:"Sketch ~y=3\\cos(3x/4)-1~ over a full cycle from 0°, labelling all five points. Find the range of ~y=4\\sin(2x)+1~ on ~-\\pi/4\\le x\\le0~. Recover a positive-factor sine rule that rises through its midline at zero, has extreme heights 7 and −3 and has period ~6\\pi~.",
  examples,notes:[
    ["Spacing","One quarter step is ~90^\\circ/b~ or ~\\pi/(2b)~."],
    ["Start","For positive factors, sine rises from the midline at zero. Cosine starts at a peak."],
    ["Full cycle","The range is ~c-a\\le y\\le c+a~."],
    ["Restricted interval","Test included endpoints as well as any turning points."],
    ["Check","Substitute a landmark and verify the direction of travel."]
  ]
});
