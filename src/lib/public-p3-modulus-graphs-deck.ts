import {advancedLessons} from "./public-advanced-lessons";
import type {P3ModulusGraphsModel} from "./public-p3-modulus-graphs-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3ModulusGraphsModel>();
const dist="p3ModDistance",fold="p3FoldLine",rays="p3ModBranches",range="p3ModRange",level="p3LevelCrossings";
const start=(...v:number[])=>[...v,0];


section("Measure a distance",undefined,10,[1,2,4],
  "For a real number u, ~|u|~ is its distance from zero. Thus ~|u|=u~ when ~u\\ge0~ and ~|u|=-u~ when ~u<0~. In particular ~|x-h|~ measures the distance from x to h. Inputs at equal distances on opposite sides of h give equal heights. Start by marking h on a number line.",
  ["A robot on a rail","A robot travels on a line with a charger at 3. At position ~-2~ the distance is ~|-2-3|=5~. A second position at the same distance is ~3+5=8~. The midpoint of the two positions is 3."]);
ask("A station to the left of zero","The station is at ~-2~ on a straight track. A marker is at ~-5~. Give its distance from the station and the coordinate of its reflection across the station.",
  dist,start(-5,-2,1),[3,1],"Measure the distance first, then move the same distance the other way.",
  "The displacement is ~-5-(-2)=-3~. Its modulus is 3.",
  "The marker lies left of the station. The reflected coordinate is ~-2+3=1~.","ordered");
ask("Scale the reading","A display shows ~f(x)=3|x-2|~. At ~x=-1~, give the unscaled distance from 2 and the displayed value.",
  dist,start(-1,2,3),[3,9],"Evaluate the difference inside the bars before multiplying.",
  "The distance is ~|-1-2|=|-3|=3~.",
  "The display triples the distance, so ~f(-1)=3(3)=9~.","ordered");
ask("Place the minus sign","At ~x=-4~, evaluate ~|x+1|~, ~-|x+1|~ and ~|-x-1|~, in that order.",
  dist,start(-4,-1,1),[3,-3,3],"Which minus sign remains outside the bars?",
  "Here ~x+1=-3~, so ~|x+1|=3~. Negating this output gives ~-3~.",
  "For the last expression the input to the modulus is ~4-1=3~, giving 3 again.","ordered");
ask("Recover the centre","The graph of ~y=|x-h|~ has the same height at ~x=-4~ and ~x=2~. Give h and the common height.",
  dist,start(-4,-1,1),[-1,3],"Two distinct equal-height inputs have the centre as their midpoint.",
  "The midpoint is ~h=(-4+2)/2=-1~.",
  "The distance from either input to ~-1~ is 3. Therefore the common height is 3.","ordered");
ask("The lowest point","For real x, which statements about ~f(x)=2|x+3|~ are true? Select all that apply.",
  dist,start(-3,-3,2),"The minimum value is 0|The axis of symmetry is x = −3","Locate the input at which the distance vanishes.",
  "The expression ~x+3~ vanishes at ~x=-3~. The positive factor doubles non-negative heights, so the minimum is 0.",
  "Reflection about ~x=-3~ preserves the height. At zero the output is 6, and the output can never be negative.",
  ["The minimum value is 0","The graph passes through the origin","The axis of symmetry is x = −3","Some outputs are negative"]);

section("Fold the part below the axis",undefined,11,[6,7,8,10],
  "Sketch ~y=ax+b~ first. The graph of ~y=|ax+b|~ leaves the non-negative part unchanged and reflects the negative part in the x-axis. For ~a\\ne0~, the two rays meet at ~(-b/a,0)~. The y-intercept is ~|b|~. Mark these features before drawing the rays.",
  ["A line with a fractional zero","For ~y=|4x+3|~, solve ~4x+3=0~ to get the corner ~(-3/4,0)~. The y-intercept is 3. At ~x=-1~ the original value is ~-1~, so the reflected point is ~(-1,1)~. Draw straight rays through these points."]);
ask("Reflect a point","For the line ~y=2x-3~ at ~x=-1~, give the original y-coordinate and the new y-coordinate after taking the modulus of the output.",
  fold,start(-1,3,-3),[-5,5],"Only the vertical coordinate is reflected.",
  "Substitution gives ~2(-1)-3=-5~.",
  "The height below the axis changes sign, so the new point is ~(-1,5)~.","ordered");
ask("Mark two intercepts","Sketch ~y=|2x-3|~. Give the x-coordinate of its corner and its y-intercept.",
  fold,start(0,3,-3),["3/2",3],"The expression inside the bars must vanish at the corner.",
  "Solve ~2x-3=0~ to find the corner ~(3/2,0)~.",
  "At zero the output is ~|-3|=3~. The graph rises away from the corner on both sides.","ordered");
ask("A descending starting line","Sketch ~y=|1-2x|~. Give the corner input and the heights at 0 and 2, in order.",
  fold,start(2,0,1),["1/2",1,3],"Locate the zero before reflecting the descending part.",
  "The corner is at ~1-2x=0~, giving ~x=1/2~. At zero the height is 1.",
  "At 2 the line gives ~1-4=-3~. The modulus gives 3 on the rising right ray.","ordered");
ask("Choose the reflected points","Which points lie on ~y=|x-2|~? Select every valid point.",
  fold,start(1,2,-2),"(-1, 3)|(2, 0)|(5, 3)","Substitute each x-coordinate and compare the non-negative height.",
  "At ~-1~, 2 and 5 the heights are ~|-3|=3~, ~|0|=0~ and ~|3|=3~.",
  "At 1 the height is 1. The original negative height cannot remain on this graph.",
  ["(-1, 3)","(1, −1)","(2, 0)","(5, 3)"]);
ask("Two formulae, one graph","Select every expression giving the same graph as ~|2x-3|~ for all real x.",
  fold,start(3,0,3),"The modulus of 3 − 2x|Twice the modulus of x − 1.5","Negate the whole argument or factor out a positive constant.",
  "Since ~3-2x=-(2x-3)~, its modulus is unchanged. Also ~2x-3=2(x-1.5)~.",
  "The other two suggestions have corners at different inputs. Check where each vanishes.",
  ["The modulus of 3 − 2x","The modulus of 2x + 3","Twice the modulus of x − 1.5","The modulus of x − 3"]);

section("Write both straight rays",undefined,10,[11,12,13,15],
  "For ~y=|ax+b|~ with non-zero a, the left ray has gradient ~-|a|~ and the right ray has gradient ~|a|~. To find the equations, test the sign of the argument on each side. Negating a negative expression changes every term. Either formula gives the same value at the corner.",
  ["Read from left to right","For ~y=|5-2x|~, the zero is at ~5/2~. To the left, ~5-2x~ is positive, so the ray is ~y=5-2x~. To the right use ~y=2x-5~. At ~5/2~ both give zero."]);
ask("Left branch coefficients","Write the left ray of ~y=|3x+2|~ as ~y=mx+c~. Give m and c.",
  rays,start(-2,2,2),[-3,-2],"Test a point to the left of the zero at ~-2/3~.",
  "At ~x=-2~ the argument is negative. The left ray is therefore ~y=-(3x+2)~.",
  "Expanding gives ~y=-3x-2~, hence ~m=-3~ and ~c=-2~.","ordered");
ask("Right branch of a decreasing argument","For ~y=|2-3x|~, give the gradient and constant term in the right-hand branch equation.",
  rays,start(1,3,2),[3,-2],"Use ~x=1~ to test the sign.",
  "The corner input is ~2/3~. For ~x>2/3~ the argument is negative.",
  "Negating gives ~y=-(2-3x)=3x-2~. The requested coefficients are 3 and ~-2~.","ordered");
ask("Fractional corner and gradients","For ~f(x)=|-2x-3|~, give the corner input, the gradient on the left and the gradient on the right.",
  rays,start(-2,1,-3),["-3/2",-2,2],"The gradient of the line inside the bars is negative.",
  "Solve ~-2x-3=0~ to get ~x=-3/2~. To the left the expression is positive, giving gradient ~-2~.",
  "To the right use ~2x+3~, giving gradient 2.","ordered");
ask("A change in height","For ~y=|3x-1|~, find the change in y as x increases from ~-2~ to 0, then from 0 to 2.",
  rays,start(0,2,-1),[-6,4],"Use final height minus initial height for each interval.",
  "At ~-2~, 0 and 2 the outputs are 7, 1 and 5.",
  "The changes are ~1-7=-6~ and ~5-1=4~. The second interval passes through the corner.","ordered");
ask("Find the missing constant","The graph ~y=|2x+b|~ has its corner at ~x=-3/2~. Give b and the value of the function at ~x=-4~.",
  rays,start(-4,0,3),[3,5],"The corner input makes the argument zero.",
  "Use ~2(-3/2)+b=0~ to obtain ~b=3~.",
  "Now ~|-8+3|=|-5|=5~.","ordered");

section("Move the corner and read the range",undefined,10,[16,17,19],
  "In ~f(x)=a|x-h|+k~, the corner is ~(h,k)~. With real inputs, ~a>0~ gives the minimum k and range ~y\\ge k~. If ~a<0~ the graph opens downwards and the range is ~y\\le k~. If inputs are restricted, compare the heights at both endpoints and at the corner if it is included.",
  ["A downward graph","For ~f(x)=6-3|x+2|~, the corner is ~(-2,6)~. Subtracting a non-negative term leaves ~f(x)\\le6~. Every height below 6 occurs, since the distance from ~-2~ can grow without bound."]);
ask("Turn the graph over","For ~f(x)=3-2|x-1|~ on the real line, give the input giving the maximum, the maximum value and the y-intercept.",
  range,start(0,0,3),[1,3,1],"Make the subtracted distance as small as possible.",
  "At ~x=1~ the distance is zero. Elsewhere a positive quantity is subtracted, so the maximum is 3.",
  "The y-intercept is ~f(0)=3-2(1)=1~.","ordered");
ask("Which heights occur?","Select every possible value of ~2|x-1|-2~ when x can be any real number.",
  range,start(1,3,-2),"−2|0|7","Find the lower endpoint and decide whether it is included.",
  "The smallest distance is zero and multiplying by two preserves non-negativity. The range is ~y\\ge-2~.",
  "The heights ~-2~, 0 and 7 correspond to distances 0, 1 and ~9/2~. A height of ~-3~ is below the minimum.",
  ["−3","−2","0","7"]);
ask("Find the vertical shift","The function ~f(x)=-|x-1|+k~ satisfies ~f(4)=-1~. Give k and the y-intercept.",
  range,start(4,1,2),[2,1],"The distance from 4 to 1 is 3.",
  "Substitution gives ~-3+k=-1~, hence ~k=2~.",
  "At zero ~f(0)=-1+2=1~.","ordered");
ask("An interval containing the corner","For ~f(x)=2|x-1|-3~ with ~-2\\le x\\le3~, find the minimum and maximum values in order.",
  range,start(-2,3,-3),[-3,3],"Compare the corner and the two endpoints.",
  "The corner at ~x=1~ is included, giving the minimum ~-3~.",
  "The endpoint values are ~2(3)-3=3~ and ~2(2)-3=1~. The longer distance gives the maximum 3.","ordered");
ask("An interval on a single ray","Find the minimum and maximum of ~f(x)=2-|x-1|~ for ~2\\le x\\le5~.",
  range,start(5,1,2),[-2,1],"The corner is outside this interval.",
  "On this interval the function is ~2-(x-1)=3-x~, which decreases.",
  "The minimum is ~f(5)=-2~ and the maximum is ~f(2)=1~.","ordered");

section("Use level lines and reconstruct a graph",undefined,12,[21,22,24,26],
  "Slide a horizontal line ~y=L~ through the graph. For ~a\\ne0~, intersections satisfy ~|x-h|=(L-k)/a~. A positive distance gives two points, zero gives the corner and a negative distance gives none. Two distinct equal-height inputs are symmetric about the corner. Their midpoint locates the axis.",
  ["Rebuild from a corner and a point","A modulus graph with corner ~(2,-3)~ passes through ~(5,3)~. Write ~y=a|x-2|-3~. Substitution gives ~3=3a-3~, so ~a=2~. At height 3 the second input is ~2-3=-1~."]);
ask("Sweep through the x-axis","The graph is ~y=2|x+1|-2~. Find both x-intercepts, smaller first.",
  level,start(0,3,0),[-2,0],"At height zero the distance from ~-1~ must be 1.",
  "From ~2|x+1|-2=0~ obtain ~|x+1|=1~.",
  "Move one unit either side of ~-1~ to reach ~-2~ and 0.","ordered");
ask("Three levels of a maximum","For ~f(x)=2-|x-1|~, give the number of intersections with each line ~y=1~, ~y=2~ and ~y=3~, in order.",
  level,start(2,1,1),[2,1,0],"Compare each level with the height of the corner.",
  "The maximum 2 occurs at ~x=1~. Level 1 gives distance 1 on both sides, hence two intersections.",
  "Level 2 touches at the corner only. Level 3 is above the maximum, giving no intersection.","ordered");
ask("Read a pair of crossings","The intersections of ~y=|x-h|+k~ with ~y=1~ occur at ~x=-4~ and ~x=2~. Give h and k.",
  level,start(1,2,0),[-1,-2],"The midpoint gives h and the half-width gives the distance to each crossing.",
  "The midpoint of the two inputs is ~(-4+2)/2=-1~.",
  "Each input lies three units from the centre. The level condition ~3+k=1~ gives ~k=-2~.","ordered");
ask("Find the outside multiplier","A graph ~y=a|x-1|+2~ passes through ~(3,-2)~. Give a and the x-coordinate of the other point at height ~-2~.",
  level,start(-2,0,1),[-2,-1],"Use the known point to determine the change per unit distance.",
  "Substitute ~-2=2a+2~ to obtain ~a=-2~.",
  "The known input is two units right of 1, so its reflection is ~1-2=-1~.","ordered");
ask("A fractional crossing","For ~y=2|x-2|-1~, find the inputs where the graph meets the x-axis, in ascending order.",
  level,start(0,3,3),["3/2","5/2"],"Set the output equal to zero and isolate the distance.",
  "The required distance is ~|x-2|=1/2~.",
  "The inputs are ~2-1/2=3/2~ and ~2+1/2=5/2~.","ordered");
ask("Area between a level and two rays","The line ~y=4~ and the graph ~y=2|x|~ enclose a triangle. Give the base length along the line and the area.",
  level,start(4,3,2),[4,8],"Find the two horizontal intersections and the perpendicular height from the corner.",
  "At height 4 the inputs are ~-2~ and 2. The length of the horizontal side is ~2-(-2)=4~.",
  "The corner is the origin, four units below that side. The area is ~\\tfrac12(4)(4)=8~.","ordered");
ask("Reconstruct both parameters","The graph ~y=a|x-h|+1~ meets ~y=3~ at ~x=-3~ and ~x=-1~. Give h and a.",
  level,start(3,3,4),[-2,2],"Locate the corner input by averaging the two intersection inputs.",
  "The axis is ~x=(-3-1)/2=-2~, giving ~h=-2~.",
  "Both points are one unit from the axis and two above the corner. Hence ~3=a(1)+1~ gives ~a=2~.","ordered");

section("Check a sketch independently",undefined,7,[28,29,30],
  "Label the corner and an intercept. Test one input on each side. Check the sign of the outside multiplier, then use equal horizontal distances to verify matching heights.",
  ["Check a reflected point","For ~y=|2x+1|~, the corner input is ~-1/2~. The inputs ~-2~ and 1 share that midpoint. Their heights are ~|-3|=3~ and ~|3|=3~, so the two points are consistent."]);
ask("Exit · fractional turn","For ~y=|3-2x|~, give the corner input, the y-intercept and the gradient of the left ray.",
  rays,start(0,1,3),["3/2",3,-2],"Near zero the expression inside the bars is positive.",
  "Set ~3-2x=0~ to obtain ~x=3/2~. At zero the height is ~|3|=3~.",
  "To the left of the corner the ray is ~y=3-2x~, giving gradient ~-2~.","ordered");
ask("Exit · a restricted range","For ~f(x)=3-2|x-1|~ with ~-1\\le x\\le4~, give its minimum and maximum.",
  range,start(4,0,3),[-3,3],"Locate the farthest permitted point from 1.",
  "The farthest input is 4, at distance 3, giving the minimum ~3-2(3)=-3~.",
  "The interval includes 1, so the maximum is the corner height 3.","ordered");
ask("Exit · a triangular gap","For ~y=2-2|x-1|~, find the distance between the x-intercepts and the area enclosed with the x-axis.",
  level,start(0,0,1),[2,2],"The corner is above the x-axis and the two rays have equal steepness.",
  "At height zero ~|x-1|=1~. The intercepts are 0 and 2, so their separation is 2.",
  "The perpendicular height is 2. The triangle has area ~\\tfrac12(2)(2)=2~.","ordered");

export const p3ModulusGraphsDeck=assemble(advancedLessons.find(l=>l.id==="p3ModulusGraphs")!,groups,cards,{model:fold,seed:start(-2,3,-3)},{
  hook:"A sensor reports a distance and loses the sign. Which two positions can produce the same reading, and where on the graph do they meet?",
  objective:"Sketch the modulus of a linear expression, justify both rays and recover the range, intercepts and symmetry from a graph.",
  success:"I can label a corner, test which expression gives each branch and use the graph to count or find level crossings.",
  codes:"9709 P3 · 3.1 Algebra · Modulus graphs",
  homework:"Sketch ~y=|3x-2|~. Label the corner and y-intercept. For ~f(x)=5-2|x+1|~ find the range on ~-3\\le x\\le2~. Find the area enclosed by ~y=|x-2|~ and ~y=3~.",
  examples,notes:[
    ["Distance","Equal readings lie equally far from the centre."],
    ["Folding","Reflect points below the horizontal axis and retain their x-coordinates."],
    ["Rays","The sign of the entire argument decides the local formula."],
    ["Range","Check the outside multiplier and any domain restriction."],
    ["Intersections","Compare a level with the corner height. Two crossings are symmetric about the corner input."]
  ]
});
