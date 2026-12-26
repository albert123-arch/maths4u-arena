import {additionalLessons} from "./public-additional-lessons";
import type {AmTangentGraphsModel} from "./public-am-tangent-graphs-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmTangentGraphsModel>();
const gaps="amTanGaps",branch="amTanBranch",scale="amTanTransform",crop="amTanWindow",slice="amTanSlice";
const start=(...v:number[])=>[...v,0];

section("Label the gaps first",undefined,11,[1,2,4,6],
  "For ~y=a\\tan(bx)+c~ with positive a and b, the graph has a vertical asymptote wherever ~\\cos(bx)=0~. In degrees solve ~bx=90^\\circ+180^\\circ n~ for integer n. In radians use ~bx=\\pi/2+n\\pi~. Label each excluded x-value with a dashed line.",
  ["Where a sketch must break","For ~y=\\tan(4x)~ on ~0^\\circ\\le x\\le90^\\circ~, the input runs from 0° to 360°. Divide the forbidden inputs 90° and 270° by 4. Draw and label the two asymptotes at 22.5° and 67.5°."]);
ask("A missing point","What should a sketch of ~y=\\tan x~ show at ~x=90^\\circ~?",gaps,start(1,1,2,0),"A vertical asymptote with no plotted point on it.",
  "Write tangent as a quotient of sine and cosine.","At 90° the numerator is 1 and the denominator is 0. The quotient has no value there.",
  "The two branches approach the vertical line from different sides. Leave a gap and label the line.",
  ["A maximum at height 1.","A point on the horizontal axis.","A vertical asymptote with no plotted point on it.","A continuous vertical segment."]);
ask("Two labels in half a turn","Label the vertical asymptotes of ~y=\\tan(2x)~ on ~0^\\circ\\le x\\le180^\\circ~. Give the two x-values in degrees in increasing order.",gaps,start(2,1,2,0),[45,135],
  "List forbidden values of 2x first.","The input runs from 0° to 360°. The forbidden inputs are 90° and 270°.",
  "Divide both by 2. The labels are ~x=45^\\circ~ and ~x=135^\\circ~.","ordered");
ask("Two sides of zero","The graph ~y=\\tan(x/2)~ is drawn for ~-2\\pi\\le x\\le2\\pi~. Enter the coefficients k of the two asymptotes ~x=k\\pi~, smaller first.",gaps,start(5,0,2,1),[-1,1],
  "The input runs from negative pi to pi.","The excluded inputs are ~-\\pi/2~ and ~\\pi/2~.",
  "Double them to obtain ~x=-\\pi~ and ~x=\\pi~. The coefficients are −1 and 1.","ordered");
ask("Divide by a fraction","Find both asymptote labels for ~y=\\tan(3x/2)~ on ~0^\\circ\\le x\\le240^\\circ~. Enter x in degrees in increasing order.",gaps,start(10,1,6,0),[60,180],
  "Invert the multiplier of x when solving for x.","Set ~3x/2=90^\\circ~ and then ~3x/2=270^\\circ~.",
  "Multiplying by ~2/3~ gives 60° and 180°. These are one period apart.","ordered");
ask("Which verticals are excluded?","For ~y=\\tan(3x)~ on ~-\\pi/3\\le x\\le\\pi/3~, select every asymptote.",gaps,start(3,0,2,1),"~x=-\\pi/6~|~x=\\pi/6~",
  "A zero of the denominator is different from a zero of the numerator.","The input runs from ~-\\pi~ to ~\\pi~. Only ~-\\pi/2~ and ~\\pi/2~ make cosine vanish there.",
  "Divide by 3. At the two endpoints tangent is zero, so those points stay on the graph.",
  ["~x=-\\pi/3~","~x=-\\pi/6~","~x=\\pi/6~","~x=\\pi/3~"]);
ask("A wide interval","For ~y=\\tan(x/4)~ find the first two positive asymptotes. Enter the coefficients of ~\\pi~ in their x-values, in increasing order.",gaps,start(7,1,2,1),[2,6],
  "The first two positive forbidden inputs are half pi and three halves of pi.","Set ~x/4=\\pi/2~ or ~x/4=3\\pi/2~.",
  "This gives ~x=2\\pi~ and ~x=6\\pi~. The gap of ~4\\pi~ equals the period.","ordered");

section("Construct one rising branch",undefined,10,[7,9,11],
  "Between the asymptotes nearest zero, mark where the input bx is −45°, 0° and 45°. The corresponding tangent values are −1, 0 and 1. Plot the heights ~c-a~, c and ~c+a~. Sketch a smooth increasing branch approaching the dashed lines.",
  ["Scale before shifting","For ~y=4\\tan(3x)+1~ the nearest asymptotes are at −30° and 30°. The three central points are ~(-15^\\circ,-3)~, ~(0^\\circ,1)~ and ~(15^\\circ,5)~. Repeat this branch every 60°."]);
ask("Set three heights","Sketch the central branch of ~y=2\\tan x+1~. Give the heights at −45°, 0° and 45°, in order.",branch,start(1,1,0,0),[-1,1,3],
  "Start with tangent values −1, 0, 1.","Multiply these values by 2 to get −2, 0 and 2. Then add 1 to each.",
  "The three heights are −1, 1 and 3. The curve rises through all three points.","ordered");
ask("A point left of the centre","On the central branch of ~y=3\\tan(2x)-1~, find the point for which the tangent input is −45°. Give x in degrees, then y.",branch,start(2,-1,-1,0),[-22.5,-4],
  "The input is 2x. The output is three times the tangent minus one.","Solve ~2x=-45^\\circ~ to obtain ~x=-22.5^\\circ~.",
  "The tangent is −1, so ~y=3(-1)-1=-4~.","ordered");
ask("A point in radians","For ~y=\\tan(x/2)+2~ on the central branch, find the point where the tangent value is 1. Give the coefficient k in ~x=k\\pi~ and then y.",branch,start(3,1,2,1),["1/2",3],
  "Use the basic input of one quarter of pi.","Solving ~x/2=\\pi/4~ gives ~x=\\pi/2~.",
  "The coefficient is ~1/2~. The height is ~1+2=3~.","ordered");
ask("Check the left landmark","At the left landmark of the central branch of ~y=3\\tan(3x/4)+1~, the tangent value is −1. Give x in degrees and the height.",branch,start(6,-1,0,0),[-60,-2],
  "For the central branch the required input is −45°.","Solve ~3x/4=-45^\\circ~ to get ~x=-60^\\circ~.",
  "Now ~y=3(-1)+1=-2~. The left asymptote is further away at −120°.","ordered");
ask("Two intercepts","For the central branch of ~y=2\\tan(3x/2)-2~, give the x-coordinate of the horizontal-axis crossing in degrees, then the y-intercept.",branch,start(4,1,-2,0),[30,-2],
  "Set the output to zero for the first part and the input to zero for the second.","At height 0, ~\\tan(3x/2)=1~. On this branch ~3x/2=45^\\circ~, so ~x=30^\\circ~.",
  "Substitute ~x=0~ to get ~y=2(0)-2=-2~.","ordered");

section("Separate the three controls",undefined,11,[12,13,15,16],
  "Changing b moves the asymptotes and changes the period. Changing a stretches the heights relative to the centre of each branch. Changing c shifts the curve vertically. The first positive asymptote is half a period from zero.",
  ["A branch shifted down","For ~y=3\\tan(x/2)-4~, the period is 360° and the first positive asymptote is at 180°. The central point is ~(0^\\circ,-4)~. At 90° the height is ~3(1)-4=-1~."]);
ask("Read two different features","For ~y=4\\tan(x/3)-3~, give the y-intercept and then the first positive asymptote in degrees.",scale,start(4,6,-3,0),[-3,270],
  "The outside shift sets the height at zero. The inner factor locates the gaps.","At zero, ~y=4(0)-3=-3~.",
  "The first gap satisfies ~x/3=90^\\circ~, giving ~x=270^\\circ~.","ordered");
ask("Preserve every gap","Which changes to ~y=\\tan(2x)~ preserve all its asymptote positions? Select every correct change.",scale,start(3,2,1,0),"Multiply all heights by 3.|Move the graph up 1 unit.",
  "Track the zeros of the cosine denominator.","Multiplying heights by 3 and adding 1 are changes outside the tangent. Neither alters the denominator zeros.",
  "Changing the input to x or ~4x~ moves the first positive gap from 45° to 90° or 22.5°.",
  ["Multiply all heights by 3.","Use x as the input.","Move the graph up 1 unit.","Use ~4x~ as the input."]);
ask("A narrow branch","For ~y=3\\tan(4x)+2~, give the height at 11.25° and the first positive asymptote in degrees.",scale,start(3,4,2,0),[5,22.5],
  "Work with 4x before reading the tangent.","At ~x=11.25^\\circ~, the input is 45°. Thus ~y=3(1)+2=5~.",
  "The first positive forbidden input is 90°, so the asymptote is at 22.5°.","ordered");
ask("Recover the controls","A graph ~y=a\\tan(bx)+c~ with positive factors has nearest asymptotes at −45° and 45°. It passes through ~(0^\\circ,-2)~ and ~(22.5^\\circ,1)~. Give a, b and c.",scale,start(3,2,-2,0),[3,2,-2],
  "Find b from the spacing and c from the intercept.","The spacing is 90°, giving ~b=180/90=2~. At zero the height is −2, so ~c=-2~.",
  "At 22.5° the tangent is 1. Therefore ~a-2=1~ and ~a=3~.","ordered");
ask("A fractional input in degrees","For ~y=2\\tan(5x/6)+1~, give the period in degrees and the height at 54°.",scale,start(2,14,1,0),[216,3],
  "One period takes the input through 180°.","Solve ~5T/6=180^\\circ~ to get ~T=216^\\circ~.",
  "At 54°, the input is ~5(54^\\circ)/6=45^\\circ~. The height is ~2(1)+1=3~.","ordered");

section("Stop at the stated boundaries",undefined,12,[17,18,20,22],
  "List every asymptote in the drawing window, including any at its boundaries. Each interior asymptote separates two pieces of curve. A boundary asymptote leaves the endpoint empty. If the function is defined at an included endpoint, plot its actual height.",
  ["An excluded left boundary","Sketch ~y=\\tan x~ from −90° to 135°. The left boundary at −90° is an asymptote. Another lies inside at 90°, splitting the graph into two pieces. The right endpoint is ~(135^\\circ,-1)~."]);
ask("Two gaps, one piece","Draw ~y=\\tan x~ over the window from −90° to 90°. Give the number of asymptote labels required and then the number of separate pieces of curve.",crop,start(10,-2,2,0),[2,1],
  "Distinguish a boundary from a gap strictly inside.","The two asymptotes lie exactly at the two boundaries.",
  "No asymptote lies between them, so the drawing contains one continuous branch.","ordered");
ask("Two interior gaps","Draw ~y=3\\tan(2x)-1~ from −135° to 135°. Give the number of asymptotes in the window including the ends, then the number of curve pieces.",crop,start(2,-6,6,0),[4,3],
  "Begin with the two asymptotes nearest zero, then step by the period.","The labels are −135°, −45°, 45° and 135°. Only the middle two lie strictly inside.",
  "They divide the curve into three pieces. The other two labels mark the ends of the window.","ordered");
ask("A repeated endpoint height","For ~y=\\tan(x/2)+2~ on the window from −90° to 270°, give the asymptote in degrees and the common endpoint height.",crop,start(3,-1,3,0),[180,1],
  "Halve the boundaries to get the interval of tangent inputs.","The input runs from −45° to 135°, with one forbidden value at 90°. Hence ~x=180^\\circ~ is the gap.",
  "The tangent is −1 at both end inputs. Both endpoints therefore have height 1.","ordered");
ask("An unequal window","Sketch ~y=4\\tan(3x)~ from −90° to 60°. Select every vertical asymptote in this window.",crop,start(5,-6,4,0),"~x=-90^\\circ~|~x=-30^\\circ~|~x=30^\\circ~",
  "Mark the gaps closest to zero and add or subtract one period.","The closest gaps are at −30° and 30°. The period is 60°, so the next pair is at −90° and 90°.",
  "Include −90° as a boundary label. The gap at 90° is outside the window. At 60° tangent is zero.",
  ["~x=-90^\\circ~","~x=-30^\\circ~","~x=30^\\circ~","~x=60^\\circ~","~x=90^\\circ~"]);
ask("Two radian boundaries","The window for ~y=2\\tan(2x/3)-1~ is ~-3\\pi/4\\le x\\le3\\pi/4~. How many endpoints have a defined height? Give this count and then the y-intercept.",crop,start(8,-2,2,1),[0,-1],
  "Substitute the two boundaries into the tangent input.","The endpoint inputs are ~-\\pi/2~ and ~\\pi/2~. Both give asymptotes, so neither endpoint has a height.",
  "The point at zero is defined and has height ~2(0)-1=-1~.","ordered");
ask("A window with no gap","Find the least and greatest heights of ~y=3\\tan(x/8)+2~ on ~-360^\\circ\\le x\\le360^\\circ~, in order.",crop,start(11,-1,1,0),[-1,5],
  "The limited interval can give finite extreme heights.","The input ranges from −45° to 45°. The whole arc lies within the central increasing branch.",
  "The least height is ~3(-1)+2=-1~ and the greatest is ~3(1)+2=5~.","ordered");

section("Read a horizontal line",undefined,9,[23,25,27],
  "Draw the line at the requested height. Count only points on the actual curve. If the level is c, the tangent input is a multiple of 180°. At levels ~c+a~ and ~c-a~, use tangent values 1 and −1. Repeat by the period within the window.",
  ["A horizontal level above the centre","Draw ~y=3\\tan x-1~ and ~y=2~ over one full turn from 0°. The tangent value at a meeting is 1. The meetings occur at 45° and 225°. The two dashed verticals give no further solutions."]);
ask("Take one step up","Where does ~y=2\\tan x+1~ meet the line ~y=3~ between 0° and 360°? Give both x-values in increasing order in degrees.",slice,start(1,1,1,0),[45,225],
  "The level is one vertical factor above the central height.","The required tangent value is ~(3-1)/2=1~. The first point is at 45°.",
  "Add the period of 180° to obtain 225°. The next would lie outside the window.","ordered");
ask("Count the boundary meetings","How many times does ~y=3\\tan(2x)-1~ meet ~y=-1~ on ~-90^\\circ\\le x\\le90^\\circ~?",slice,start(2,0,0,0),3,
  "The central level requires tangent to be zero.","The tangent inputs are −180°, 0° and 180°, giving x-values −90°, 0° and 90°.",
  "All three are defined. Count both endpoints to obtain 3.");
ask("Below the centre in radians","For ~y=4\\tan(4x)-3~ and ~0\\le x\\le\\pi/2~, find the points at height −7. Give the coefficients of ~\\pi~ in their x-values, smaller first.",slice,start(7,1,-1,1),["3/16","7/16"],
  "Undo the vertical changes, then inspect one full turn of the input 4x.","The tangent must be ~(-7+3)/4=-1~. The inputs in this turn are ~3\\pi/4~ and ~7\\pi/4~.",
  "Divide by 4. The two x-values are ~3\\pi/16~ and ~7\\pi/16~.","ordered");
ask("A negative and a positive crossing","For ~y=2\\tan(3x/2)-2~ on ~-120^\\circ\\le x\\le120^\\circ~, give the two x-intercepts in degrees, in increasing order.",slice,start(4,0,1,0),[-90,30],
  "Identify the crossing on the central branch and step left by a period.","Tangent must be 1. The central crossing satisfies ~3x/2=45^\\circ~, so ~x=30^\\circ~.",
  "The period is 120°. Subtract it to find −90°. Both are within the interval.","ordered");
ask("Only one branch","For ~y=\\tan(x/2)+2~ with ~-\\pi<x<\\pi~, give the number of points at height 1, then the coefficient k of the smallest such ~x=k\\pi~.",slice,start(3,2,-1,1),[1,"-1/2"],
  "Both boundaries are asymptotes. Between them there is one rising branch.","The tangent must be −1, which occurs once on the central branch, at input ~-\\pi/4~.",
  "Therefore ~x=-\\pi/2~. There is one point and its coefficient is ~-1/2~.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Label every asymptote, keep each branch separate and check at least one actual point on the graph.",
  ["A quick consistency check","The graph ~y=2\\tan(2x)+3~ has asymptotes at 45° and 135°. Between them it passes through ~(90^\\circ,3)~, because the input is 180°. This point lies midway between the gaps."]);
ask("Exit · a multiplier of three eighths","For ~y=\\tan(3x/8)~, give the first positive asymptote and then the period, both as coefficients of ~\\pi~ radians.",gaps,start(13,1,2,1),["4/3","8/3"],
  "The first gap is half a period from the origin.","For the first positive gap solve ~3x/8=\\pi/2~, giving ~x=4\\pi/3~.",
  "The period is ~\\pi/(3/8)=8\\pi/3~. The two coefficients are ~4/3~ and ~8/3~.","ordered");
ask("Exit · one boundary and one interior gap","For ~y=3\\tan(3x/4)+1~ on the window from −180° to 120°, give the interior asymptote in degrees and then the number of curve pieces.",crop,start(6,-3,2,0),[-120,2],
  "Check which of the nearest asymptotes is strictly inside the window.","The two nearest asymptotes satisfy ~3x/4=\\pm90^\\circ~, giving −120° and 120°.",
  "Only −120° is interior. It divides the graph into two pieces. The positive gap marks the right boundary.","ordered");
ask("Exit · identify the graph","A graph ~y=a\\tan(bx)+c~ with positive factors has consecutive asymptotes at −270° and 270°. It passes through ~(0^\\circ,-2)~ and ~(135^\\circ,2)~. Give a, b and c.",scale,start(4,6,-2,0),[4,"1/3",-2],
  "Recover the period from the gap and the shift from the intercept.","The period is 540°, so ~b=180/540=1/3~. The y-intercept gives ~c=-2~.",
  "At 135° the input is 45°, hence ~a-2=2~. Thus ~a=4~.","ordered");

export const amTangentGraphsDeck=assemble(additionalLessons[65],groups,cards,{model:gaps,seed:start(2,1,2,0)},{
  hook:"A plotting program joins two readings with a steep line through a gap. How could that single line create a false solution?",
  objective:"Sketch a transformed tangent graph on a stated interval, label every vertical asymptote and read intersections from the real branches.",
  success:"I can find the forbidden inputs, place three points on a branch and decide whether the ends of a window count.",
  codes:"0606 · 10.3b · Sketching tangent graphs",
  homework:"Sketch ~y=2\\tan(3x)-1~ from −60° to 120° and label each gap. On ~0\\le x\\le4\\pi~ mark the asymptotes of ~y=\\tan(x/2)~ and all points at height −1. Find the rule with consecutive gaps at −60° and 60° through ~(0^\\circ,2)~ and ~(30^\\circ,5)~ using positive factors.",
  examples,notes:[
    ["Asymptote","In radians solve ~bx=\\pi/2+n\\pi~ with integer n."],
    ["Period","Adjacent gaps are ~180^\\circ/b~ or ~\\pi/b~ apart for positive b."],
    ["Branch","At central inputs −45°, 0° and 45°, the heights are ~c-a~, c and ~c+a~."],
    ["Boundary","Label gaps at the edges. Draw no point at an excluded x-value."],
    ["Read the graph","Count only actual curve intersections. Include any permitted endpoints."]
  ]
});
