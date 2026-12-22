import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import {frac,linear,type LinesModel} from "./public-lines-tools";

const {groups,cards,examples,section,ask}=lessonCards<LinesModel>();
const point="lnPoint",table="lnTable",compare="lnCompare",axis="lnAxis",step="lnStep",pair="lnPair",general="lnGeneral";
const parallel="lnParallel",normal="lnNormal",chord="lnChord",bisect="lnBisect";
const coords="coordinate-coordinates",graph="coordinate-drawing-lines",grid="coordinate-grid-gradients",slope="coordinate-coordinate-gradients";
const equation="coordinate-equations",implicit="coordinate-general-form-lines",segment="coordinate-midpoint-length";
const rule=(m:number,c:number)=>linear(String(m),String(c));
const pt=(x:number,y:number)=>"("+x+", "+y+")";
const signed=(n:number)=>n<0?"("+n+")":String(n);
const at=(m:number,c:number,x:number)=>m+" × "+signed(x)+(c<0?" − "+(-c):" + "+c)+" = "+(m*x+c);
const line=(m:number,c:number)=>"~y="+rule(m,c)+"~";
const ext="Extended. ";

section("Find a point",coords,3,[1],"Start at the origin. Use the first coordinate for horizontal movement, the second for vertical movement.",
  ["Landing at the quay","A walk 5 units left and 2 up from the origin ends at (−5, 2). To return, move 5 right and 2 down."]);
ask("Locate the buoy","On a harbour map a buoy lies 3 units west and 5 north of the origin. East is positive x and north is positive y. Enter x, then y.",point,[2,1],[-3,5],
  "West points opposite to increasing x.","Three units west gives x = −3.","Five north gives y = 5. Plot (−3, 5).","ordered");
ask("Cross the footbridge","Walk from (−6, 2) four squares right and five down. Enter the destination as x, y.",point,[-6,2],[-2,-3],
  "Add horizontal and vertical movements separately.","The new x is −6 + 4 = −2.","The new y is 2 − 5 = −3.","ordered");
ask("A fence on the axis","Select every point on the y-axis.",point,[0,-2],"(0, 6)|(0, 0)|(0, −8)",
  "The point can move vertically but never sideways.","Its x-coordinate must be zero.","The origin is on both axes. Include all three points with x = 0.",["(0, 6)","(−3, 0)","(0, 0)","(0, −8)"]);
ask("Mirror the route","A cyclist at (4, −7) is reflected in the y-axis on a map. Give the new x, then y.",point,[4,-7],[-4,-7],
  "The vertical position stays fixed.","The reflected point is four squares left of the axis.","It stays seven squares below the x-axis at (−4, −7).","ordered");
ask("Last corner","Three consecutive corners of a rectangle are (−5, −3), (2, −3) and (2, 6). Give the fourth as x, y.",point,[2,6],[-5,6],
  "The first side is horizontal and the second is vertical.","The last corner is directly above the first, so x = −5.","It is level with the third, so y = 6.","ordered");

section("From a table to a line",graph,4,[6,13],"Make a table, plot at least three points, then draw one straight line through them with a ruler. Label both axes and the line.",
  ["A check in the middle","For ~y=2x-4~, choose x = −1, 1 and 3. The points (−1, −6), (1, −2) and (3, 2) line up. The middle point checks the other two."]);
function plot(title:string,m:number,c:number,xs:number[]){
  const ys=xs.map(x=>m*x+c);
  ask(title,"Draw "+line(m,c)+" using x = "+xs.join(", ")+". Enter the three y-values in that order.",table,[m,c,xs[0]],ys,
    "Keep negative inputs in brackets. Use a single scale along each axis.",
    xs.map(x=>at(m,c,x)).join(". ")+".","Plot "+xs.map((x,i)=>pt(x,ys[i])).join(", ")+". Draw one straight line through them.","ordered");
}
plot("Climb from below",2,-1,[-2,0,3]);
plot("Down the ramp",-1,4,[-3,1,4]);
plot("Steep descent",-3,-2,[-3,-1,2]);
plot("Through the origin",4,0,[-2,1,2]);
ask("One slipped entry","For ~y=3x-2~ the table gives (−2, −8), (0, −2), (1, 2), (3, 7). Give the x-value of the error and then the corrected y.",table,[3,-2,0],[1,1],
  "Substitute each x rather than bending the line to fit.","At −2, 0, 1 and 3 the correct outputs are −8, −2, 1 and 7.","Only (1, 2) needs moving. Replace it by (1, 1).","ordered");
ask("Fractional rise","Draw ~y=\\frac12x+2~ for x = −4, 0, 6. Enter the three heights in order.",step,[2,1,2],[0,2,5],
  "Halve each input before adding two.","The halves are −2, 0 and 3.","Add 2 to get 0, 2 and 5. Check that each run of two raises the line by one.","ordered");
ask("Filling a gap","On ~y=7-2x~ a row has y = −5. Find x and check by plotting.",table,[-2,7,2],6,
  "How far does y fall from 7?","The drop is 7 − (−5) = 12.","A fall of 2 per step takes 6 steps. Check 7 − 12 = −5.");
ask("Two plotting checks","Select every point on ~y=-2x+3~.",table,[-2,3,0],"(-2, 7)|(3, -3)",
  "Test each pair against the rule.","At x = −2, 0, 2 and 3 the outputs are 7, 3, −1 and −3.","Only (−2, 7) and (3, −3) have the required heights.",["(-2, 7)","(0, -3)","(2, 1)","(3, -3)"]);
ask("Grid with even inputs",ext+"Draw ~3x+2y=6~. Find y at x = −2, 0, 4, in order.",general,[3,2,6],[6,3,-3],
  "Isolate 2y first.","Use ~2y=6-3x~ to get 12, 6 and −6.","Halving gives 6, 3 and −3. Check (4, −3) in the original rule.","ordered");

section("One grid, two lines",graph,4,[15,25],"Use the same axes and scales for both rules. Read an intersection as an ordered pair that satisfies both.",
  ["When heights agree","Draw ~y=2x+1~ and ~y=4-x~. Both give 3 when x is 1. Their intersection is (1, 3), not (3, 1)."]);
function meet(title:string,m:number,c:number,n:number,d:number){
  const x=frac(d-c,m-n),y=frac(m*d-n*c,m-n);
  ask(title,"On one grid draw "+line(m,c)+" and "+line(n,d)+". Give the intersection as x, y.",compare,[m,c,n,d],x+","+y,
    "Start with the two y-intercepts. At the crossing both rules give the same output.",
    "Equate the two heights. Collect like terms to get ~"+rule(m-n,0)+"="+(d-c)+"~, so ~x="+x+"~.",
    "Substitute into the first rule. Both heights equal ~"+y+"~, giving ~("+x+","+y+")~.","ordered");
}
meet("A rising and a falling path",1,-2,-1,4);
meet("Two rising paths",3,-4,1,2);
meet("A level platform",-2,5,0,-1);
meet("Left of the origin",1,4,-2,-2);
meet("A shared start",-3,5,2,5);
meet("Below both axes",2,1,-1,-5);
meet("Intersection on the axis",3,6,-1,-2);
ask("More than a crossing","Plot ~y=2x-4~ and ~y=2(x-2)~. How many points do they share?",compare,[2,-4,2,1],"Infinitely many",
  "Expand before comparing.","The second rule expands to y = 2x − 4.","Every point on one lies on the other.",["None","One","Two","Infinitely many"]);
ask("Two lifts","A lift starts 4 m above ground and rises 2 m each second. A second starts at 16 m and falls 1 m each second. They start together. Enter the meeting time in seconds and height in metres.",compare,[2,1,-1,7],[4,12],
  "The gap closes at the sum of their speeds.","A 12 m gap closes at 3 m/s in 4 seconds.","The height is 4 + 2 × 4 = 12 m. The second lift also reaches 16 − 4 = 12 m.","ordered");
ask("The lines miss the window","The grid shows x and y from −8 to 8. For ~y=x+6~ and ~y=2x-7~, find x at the crossing, even if you cannot see it.",compare,[1,6,2,-7],13,
  "Different gradients guarantee a crossing somewhere.","Solve x + 6 = 2x − 7 by subtracting x and adding 7.","The lines cross at (13, 19), outside the window.");
meet("Halfway between ticks",2,2,-2,4);
meet("A fractional height",-3,-1,1,1);
ask("Reverse the comparison","At x = −3, how many units higher is ~y=5-x~ than ~y=2x+3~?",compare,[-1,5,2,3],11,
  "Find the two heights first.","The heights are 5 − (−3) = 8 and −6 + 3 = −3.","Their vertical separation is 8 − (−3) = 11.");
ask("A point in common","The line ~y=3x+k~ meets ~y=6-x~ where x = 2. Find the shared y-value and then k.",compare,[3,1,-1,6],[4,-2],
  "Begin with the rule without k.","At x = 2 the second line gives y = 4.","The first rule needs 6 + k = 4. Hence k = −2.","ordered");

section("Predict before plotting","coordinate-parallel",3,[29],"Look at the change for one step right. Matching gradients keep the gap fixed. A shared intercept alone does not.",
  ["Gap or crossing?","For ~y=3x-5~ and ~y=3x+2~, subtract the outputs. The second is always 7 higher. The lines are parallel and distinct."]);
function classify(title:string,m:number,c:number,n:number,d:number){
  const opts=["One meeting point","Distinct and parallel","The same line"];
  ask(title,"Compare "+line(m,c)+" with "+line(n,d)+". Which description fits?",compare,[m,c,n,d],opts[m===n?c===d?2:1:0],
    "Compare gradients first, then intercepts.","The gradients are "+m+" and "+n+". The vertical intercepts are "+c+" and "+d+".",
    m!==n?"The rates differ, so the lines meet exactly once.":c===d?"Both gradient and intercept agree. The lines coincide.":"The gap stays at "+Math.abs(c-d)+" units vertically. They cannot meet.",opts);
}
classify("A common height",2,-4,-2,-4);
classify("Both decreasing",-3,5,-3,-6);
classify("Flat against steep",0,5,4,-7);
classify("Through zero",-2,0,3,0);
classify("Two level tracks",0,-3,0,7);
function gap(title:string,m:number,c:number,d:number){
  ask(title,"For "+line(m,c)+" and "+line(m,d)+", find the vertical gap at every x.",compare,[m,c,m,d],Math.abs(c-d),
    "Compare their heights at x = 0 and then take a step right.","Both heights change by "+m+" for each step right, so the gap stays fixed.",
    "At x = 0 the gap is ~|"+c+"-"+signed(d)+"|="+Math.abs(c-d)+"~. This is a vertical measurement.");
}
gap("Two roof profiles",1,2,-4);
gap("Ski tracks",-2,-7,-1);
gap("Rising bands",3,-6,7);
gap("Falling bands",-1,3,8);
ask("Lift the line","Translate ~y=-3x+2~ vertically up by 5 units. Enter the new gradient, then the new y-intercept.",compare,[-3,2,-3,5],[-3,7],
  "Every y-value increases by five.","The change per unit of x is still −3.","The intercept moves from 2 to 7. The rule is y = −3x + 7.","ordered");
ask("Only one descends","Which of these lines falls from left to right?",compare,[-1,4,1,-4],"y = 7 − 2x",
  "Only the coefficient of x decides whether the line falls.","The coefficients of x are 3, −2, 0 and 1.","Only −2 is negative.",["y = 3x − 6","y = 7 − 2x","y = −5","y = x − 4"]);
ask("Which climbs faster?","Over the same horizontal run of 4, how much more does ~y=3x-8~ rise than ~y=x+7~?",compare,[3,-8,1,7],8,
  "Compare changes, not starting heights.","The first height increases by 12 while the second increases by 4.","Subtract the rises to get 8 units.");
ask("Which meet on the y-axis?","Select all lines that meet ~y=-x+2~ at exactly one point on the y-axis.",compare,[-1,2,3,2],"y = 3x + 2|y = 2",
  "Use the point (0, 2) and exclude an identical line.","The y-intercept must be 2 and the gradient must differ from −1.","The lines with gradients 3 and 0 both meet these tests.",["y = 3x + 2","y = 2","y = −x + 2","y = 2x"]);
ask("Phone plans","Two plans cost 9 + 3h and 21 + h dollars for h hours. Find the first whole number of hours for which the second plan is cheaper.",compare,[3,1,1,7],7,
  "Find the break-even time before testing the next hour.","Set 9 + 3h = 21 + h. The plans cost the same at h = 6.","At 7 hours the costs are 30 and 28 dollars. The second plan now costs less.");
ask("Align the rail","The rails ~y=(k+1)x-3~ and ~y=-2x+4~ must remain parallel. Find k.",compare,[1,-3,-2,4],-3,
  "Match the changes in y per unit of x.","Set k + 1 = −2.","Subtract 1 to obtain k = −3. Their different intercepts keep them distinct.");
ask("Reflect the graph","Reflect ~y=2x-5~ in the x-axis. Enter the reflected gradient and y-intercept.",compare,[2,-5,2,5],[-2,5],
  "Each height is replaced by its opposite.","Negate the whole expression to get −(2x − 5).","The reflected rule is y = −2x + 5, so the gradient is −2 and the intercept is 5.","ordered");

section("Lines with one fixed coordinate",equation,3,[48],"A horizontal line fixes y. A vertical line fixes x. Say which coordinate stays the same at every point.",
  ["The missing variable","Every point on x = 4 has first coordinate 4. The second coordinate is free. This vertical line cannot be written as y = mx + c."]);
function fixed(title:string,v:number,k:number,t:number){
  const pts=v?[pt(k,t),pt(k,-t)]:[pt(t,k),pt(-t,k)];
  const labels=["x = "+k,"y = "+k,"x = "+t,"y = "+t];
  ask(title,"Which equation describes the line through "+pts[0]+" and "+pts[1]+"?",axis,[v,k,t],labels[v?0:1],
    "Look for the unchanged coordinate.","Both points have the same "+(v?"first":"second")+" coordinate, "+k+".",
    "The line is "+(v?"vertical":"horizontal")+". Write "+labels[v?0:1]+".",labels);
}
fixed("Vertical gate",1,-4,3);
fixed("Water level",0,6,2);
fixed("Through the poles",1,0,7);
fixed("Below ground",0,-3,4);
fixed("A line of lights",1,5,1);
fixed("Across the origin",0,0,6);
ask("A horizontal route","A path follows y = −7. What is its gradient?",axis,[0,-7,-1],0,
  "Compare two points one unit apart horizontally.","The height does not change, so the rise is zero.","The gradient is 0 ÷ 1 = 0.");
ask("Why no number?","Why is there no finite gradient for x = −2?",axis,[1,-2,3],"The horizontal change is zero",
  "Look at (−2, 0) and (−2, 3).","The rise is 3 but the run is zero.","Division by zero has no defined result.",["The vertical change is zero","The horizontal change is zero","Both coordinates are negative"]);
ask("Crossing the tracks","One track is x = 6 and the other is y = −4. Give their crossing in x, y order.",axis,[1,6,3],[6,-4],
  "Use both conditions at once.","The first track fixes the first coordinate at 6.","The second fixes the other at −4. They meet at (6, −4).","ordered");
ask("Distance to the wall","How far is (−5, 8) from the vertical wall x = 3? Use the shortest distance.",axis,[1,3,8],8,
  "The shortest route is horizontal.","The closest point on the wall is (3, 8).","The horizontal distance is 3 − (−5) = 8.");
ask("Between levels","Find the distance between the lines y = −6 and y = 5.",axis,[0,-6,2],11,
  "Use points on the same vertical.","The two heights are −6 and 5.","The separation is 5 − (−6) = 11.");
ask("Running beside an axis","A line through (−3, 7) runs parallel to the y-axis. In the form x = k, find k.",axis,[1,-3,0],-3,
  "A line parallel to the y-axis is vertical.","The x-coordinate stays at −3.","Its equation is x = −3, so k = −3.");
ask("Constant output","On y = 4, give the y-values corresponding to x = −100 and x = 100, in order.",axis,[0,4,-8],[4,4],
  "Does x appear in the rule?","Every point has second coordinate 4.","Both outputs are 4 regardless of the inputs.","ordered");
ask("Points allowed","Select all points on x = 2.",axis,[1,2,-5],"(2, -6)|(2, 0)|(2, 2)",
  "Only the first coordinate is fixed.","The y-coordinate can even be zero.","Keep each pair starting with 2.",["(2, -6)","(0, 2)","(2, 0)","(-2, 2)","(2, 2)"]);
ask("A rectangular frame","The frame lies between x = −4, x = 2, y = −1 and y = 7. Enter width and height.",axis,[0,7,2],[6,8],
  "Subtract left from right, then bottom from top.","The width is 2 − (−4) = 6.","The height is 7 − (−1) = 8.","ordered");
ask("Read a collapsed rule",ext+"Which line does ~3x+9=0~ describe?",axis,[1,-3,5],"Vertical at x = −3",
  "Solve for x without introducing a y.","Subtract 9, then divide by 3 to get x = −3.","The y-coordinate is unrestricted, so the line is vertical.",["Horizontal at y = −3","Vertical at x = −3","Vertical at x = 3"]);

section("Count a gradient triangle",grid,4,[62,75],"On the grid take a step to the right. Divide the signed rise by the run. Check the scale on each axis.",
  ["A downward step","A line goes right 6 units and down 4. Its gradient is ~-4/6=-2/3~. Reversing the journey reverses both signs and gives the same result."]);
function triangle(title:string,r:number,h:number,c:number){
  ask(title,"On the unit grid start at "+pt(0,c)+", go "+r+" right and "+(h?Math.abs(h)+(h>0?" up":" down"):"stay level")+". Find the gradient of the line joining the two points.",step,[r,h,c],frac(h,r),
    "Turn a fall into a negative rise.","The change in y is "+h+" while the change in x is "+r+".",
    "Divide rise by run. ~m=\\frac{"+h+"}{"+r+"}="+frac(h,r)+"~.");
}
triangle("A steady climb",4,6,-2);
triangle("Down the hillside",6,-4,5);
triangle("One step up",5,1,-3);
triangle("A flat stretch",3,0,4);
triangle("A sharp drop",2,-7,2);
triangle("Below the axis",7,3,-6);
triangle("A diagonal",4,-4,3);
triangle("A vertical gain",1,6,-4);
function scale(title:string,r:number,h:number,sx:number,sy:number){
  const dx=r*sx,dy=h*sy;
  ask(title,"Each square represents "+sx+" on the x-axis and "+sy+" on the y-axis. A line runs "+r+" squares right and "+Math.abs(h)+" squares "+(h>0?"up":"down")+". Calculate its gradient.",step,[r,h,0],frac(dy,dx),
    "Use the stated scales. The lab starts with unit squares.","In coordinate units the run is "+r+" × "+sx+" = "+dx+" and the rise is "+h+" × "+sy+" = "+dy+".",
    "The gradient is ~\\frac{"+dy+"}{"+dx+"}="+frac(dy,dx)+"~.");
}
scale("A stretched vertical scale",4,3,1,2);
scale("Not a slope of minus one",3,-3,2,1);
scale("Both scales differ",5,2,4,5);
scale("A shallow descent",6,-1,5,3);
scale("Equal squares, unequal steps",2,2,3,6);
ask("Undo a leftward climb","Trace a line 4 units left and 6 up. What is its gradient?",step,[4,-6,3],"-3/2",
  "A leftward run is negative.","The signed changes are −4 and 6.","Use 6 ÷ (−4) = −3/2, or go right 4 and down 6.");
ask("Choose matching triangles","Select every step giving gradient ~-\\frac34~.",step,[4,-3,1],"Right 8, down 6|Left 4, up 3|Right 12, down 9",
  "Write both changes with signs.","The gradients in order are −6/8, 3/(−4), 4/3 and −9/12.","The first, second and fourth all reduce to −3/4.",["Right 8, down 6","Left 4, up 3","Right 3, up 4","Right 12, down 9"]);
ask("Grow the triangle","For a gradient of ~5/3~, find the rise for a run of 12.",step,[3,5,-2],20,
  "How many runs of 3 fit into 12?","The scale factor is 12 ÷ 3 = 4.","Multiply 5 by 4. The rise is 20.");
ask("A longer descent","A downhill line has gradient −0.4. Find the positive run that gives a fall of 18.",step,[5,-2,3],45,
  "Write the fall as a negative rise.","Use −18 ÷ run = −0.4.","The run is −18 ÷ (−0.4) = 45.");
ask("Half a unit per step","The gradient is −1/2. Starting at height 7, move right 10 units. Find the new height.",step,[2,-1,7],2,
  "Calculate the change first.","The height changes by −10/2 = −5.","The new height is 7 − 5 = 2.");
ask("Compare steepness","Select the steepest line, ignoring the direction of travel.",step,[2,-5,5],"Rise −5, run 2",
  "Compare the absolute values of the gradients.","The magnitudes are 2, 5/2 and 7/3.","Since 5/2 is largest, the falling line with gradient −5/2 is steepest.",["Rise 6, run 3","Rise −5, run 2","Rise 7, run 3"]);
ask("Correct the ratio","A student goes 8 right and 2 down, then writes 8 ÷ (−2). Give the correct gradient.",step,[8,-2,4],"-1/4",
  "The vertical change belongs on top.","The student divided run by rise.","Divide −2 by 8 to obtain −1/4.");
ask("A journey graph","On a time graph each horizontal square is 3 seconds and each vertical square is 10 metres. A straight path climbs 6 squares over 4 squares right. Find its speed in m/s.",step,[4,6,0],5,
  "Speed is the gradient of a distance–time graph.","The distance change is 60 m and the time change is 12 s.","The speed is 60 ÷ 12 = 5 m/s.");

section("Extended · from coordinates",slope,3,[88],"Keep the order of the points the same in both subtractions. Check for a zero horizontal difference before dividing.",
  ["Two negative changes","From (4, 6) to (−2, 3) the changes are −6 and −3. Their ratio is ~(-3)/(-6)=1/2~. The line rises as x increases."]);
function deltas(x:number,y:number,u:number,v:number){
  return "Run = "+u+" − "+signed(x)+" = "+(u-x)+". Rise = "+v+" − "+signed(y)+" = "+(v-y)+".";
}
function gradient(title:string,x:number,y:number,u:number,v:number){
  ask(title,"Calculate the gradient from "+pt(x,y)+" to "+pt(u,v)+".",pair,[x,y,u,v],frac(v-y,u-x),
    "Use second minus first for each coordinate.",deltas(x,y,u,v),
    "Divide the signed differences. ~m=\\frac{"+(v-y)+"}{"+(u-x)+"}="+frac(v-y,u-x)+"~.");
}
gradient("Rising across zero",-3,-5,1,7);
gradient("Both on the left",-7,4,-1,1);
gradient("Reverse the run",6,1,2,7);
gradient("Two negative changes",4,3,-4,-3);
gradient("Along a single level",-6,-2,7,-2);
gradient("A longer diagonal",-8,6,4,-3);
gradient("Signs on both axes",5,-7,-3,3);
gradient("A small positive slope",-4,-6,8,-4);
gradient("Crossing the y-axis",2,5,-1,-7);
gradient("A steep fall",-5,7,-3,-6);
ask("Vertical exception","A line joins (4, −6) to (4, 2). Select all correct statements.",pair,[4,-6,4,2],"The run is zero|The equation is x = 4|The gradient is not defined",
  "Compare first coordinates.","The run is 4 − 4 = 0 and the rise is 8.","The equation is x = 4. There is no defined quotient 8 ÷ 0.",["The run is zero","The equation is x = 4","The gradient is zero","The gradient is not defined"]);
ask("Check the direction","From (−4, 3) to (2, −5) a pupil obtains 4/3. Give the correct gradient.",pair,[-4,3,2,-5],"-4/3",
  "A fall as x increases must have negative gradient.","The rise is −5 − 3 = −8 and the run is 2 − (−4) = 6.","The correct result is −8/6 = −4/3. Reversing just one subtraction caused the sign error.");
ask("A missing second height","The gradient from (−2, 5) to (4, h) is −2/3. Find h.",pair,[-2,5,4,3],1,
  "Multiply the gradient by the horizontal change.","The run is 6, so the rise is −4.","Add −4 to 5 to obtain h = 1.");
ask("A missing first position","The gradient from (p, −1) to (7, 5) is 3/4. Find p.",pair,[2,-1,7,5],-1,
  "Work backwards from the rise of 6.","The run is 6 ÷ (3/4) = 8.","Solve 7 − p = 8, so p = −1.");
ask("Collinear checkpoints","The points (−3, −4), (1, 2) and (5, k) are on a single line. Find k.",pair,[-3,-4,1,2],8,
  "The two runs are equal.","Moving right 4 from the first point adds 6 to y.","Repeat that change to get k = 2 + 6 = 8.");
ask("Use decimal coordinates","Calculate the gradient between (−1.5, 2.5) and (2.5, −0.5).",step,[4,-3,2],"-3/4",
  "Subtract the decimal coordinates as given.","The rise is −0.5 − 2.5 = −3 and the run is 2.5 + 1.5 = 4.","The gradient is −3/4.");

section("Read the two parameters",equation,3,[104],"Read m and c from y = mx + c. In Extended problems isolate y before identifying either value.",
  ["Constant first","In ~y=6-5x~ the coefficient of x is −5. When x is zero, y = 6. The line crosses the y-axis at (0, 6)."]);
function read(title:string,rhs:string,m:number,c:number,run=1){
  ask(title,"Give the gradient, then the y-intercept of ~y="+rhs+"~.",step,[run,m,c],frac(m,run)+","+c,
    "Read the sign before the x-term.","Rewrite as ~y="+linear(frac(m,run),String(c))+"~. The coefficient of x is ~"+frac(m,run)+"~.",
    "At x = 0, y = "+c+". The intercept point is "+pt(0,c)+".","ordered");
}
read("Intercept written first","4-3x",-3,4);
read("Invisible coefficient","x-7",1,-7);
read("Negative unit","-x+2",-1,2);
read("Constant function","-6",0,-6);
read("No constant","5x",5,0);
read("A fractional coefficient","\\frac{3x}{5}-2",3,-2,5);
read("Descending by halves","3-\\frac{x}{2}",-1,3,2);
function gen(a:number,b:number,k:number){
  return rule(a,0)+"+"+(b===1?"":b)+"y="+k;
}
function parameters(title:string,a:number,b:number,k:number){
  const m=frac(-a,b),c=frac(k,b);
  ask(title,ext+"For ~"+gen(a,b,k)+"~, enter gradient then y-intercept.",general,[a,b,k],m+","+c,
    "Move the x-term, then divide every term by the coefficient of y.",
    "Rearrange to ~"+b+"y="+rule(-a,k)+"~. Divide by "+b+" to get ~y="+linear(m,c)+"~.",
    "The gradient is ~"+m+"~. At x = 0 the height is ~"+c+"~.","ordered");
}
parameters("Divide both terms",6,2,10);
parameters("An upward slope",-4,3,6);
parameters("Both fractions",3,4,-5);
parameters("Total zero",-5,2,0);
parameters("A common factor",8,6,12);
parameters("Negative total",1,5,-15);
ask("Undo a bracket","Extended. For ~2(y-4)=3(x+2)~, enter the gradient and intercept.",general,[-3,2,14],"3/2,7",
  "Expand before collecting the terms.","Expansion gives 2y − 8 = 3x + 6, so 2y = 3x + 14.","Divide by 2. The result is y = (3/2)x + 7.","ordered");
ask("Recover a coefficient","Extended. The line ~kx+4y=12~ has gradient 5/2. Find k.",general,[2,4,12],-10,
  "The gradient is the coefficient of x after isolating y.","From 4y = −kx + 12 the gradient is −k/4.","Set −k/4 = 5/2. Multiplication by −4 gives k = −10.");

section("Write the line",equation,3,[114],"Combine the change per step with the starting height. Give the expression after y = in the answer box.",
  ["Work back to the intercept","A gradient of −2 and a point (3, 1) give ~1=-2(3)+c~. Hence ~c=7~ and the equation is ~y=-2x+7~."]);
const rhs=" Enter only the expression after y =.";
function build(title:string,r:number,h:number,c:number){
  const m=frac(h,r),result=linear(m,String(c));
  ask(title,"A straight line crosses the y-axis at "+pt(0,c)+". It goes "+r+" right and "+Math.abs(h)+(h<0?" down":" up")+". Write its equation."+rhs,step,[r,h,c],result,
    "Divide vertical by horizontal change. Use the given crossing for c.","The gradient is ~"+h+"/"+r+"="+m+"~. The intercept is "+c+".",
    "Use ~y="+result+"~. Check that a run of "+r+" changes y by "+h+".","expression");
}
build("Draw the handrail",1,3,-4);
build("A steady descent",2,-6,5);
build("A direct connection",4,4,0);
build("One down per square",3,-3,-6);
build("Climb by halves",2,1,4);
build("A negative fraction",5,-2,1);
build("Reduce first",6,4,-2);
build("A steep diagonal",3,-5,0);
function intercept(x:number,y:number,n:number,r:number){
  return "Use ~c=y-mx="+y+"-("+frac(n,r)+")("+x+")="+frac(y*r-n*x,r)+"~.";
}
function fromPoint(title:string,n:number,r:number,x:number,y:number){
  const m=frac(n,r),c=frac(y*r-x*n,r),result=linear(m,c);
  ask(title,"A line of gradient ~"+m+"~ passes through "+pt(x,y)+". Find its equation."+rhs,parallel,[r,n,x,y],result,
    "Use the known point in y = mx + c.",intercept(x,y,n,r),
    "Therefore ~y="+result+"~. Putting x = "+x+" back into this rule gives "+y+".","expression");
}
fromPoint("The lost constant",2,1,3,-1);
fromPoint("Starting left of zero",-3,1,-2,5);
fromPoint("Right of the origin",1,1,5,1);
fromPoint("A descending diagonal",-1,1,3,-5);
fromPoint("Half a step",1,2,-4,3);
fromPoint("Two down for three right",-2,3,6,-1);
fromPoint("Fractional intercept",3,2,1,4);
ask("Printing costs","A printer charges a fixed setup fee and 2 dollars per poster. Seven posters cost 23 dollars. Give total cost y for x posters."+rhs,table,[2,1,3],"2x+9",
  "Split the price into a variable charge and a fixed fee.","Seven posters use 7 × 2 = 14 dollars of the price. The setup fee is 23 − 14 = 9 dollars.","For x posters add 9 to twice x. The rule y = 2x + 9 gives 23 for seven.","expression");
ask("Cooling sample","A sample at 18 °C cools by 3 °C per minute for five minutes. Write the temperature y after x minutes for ~0\\le x\\le5~."+rhs,table,[-3,6,1],"-3x+18",
  "Use a negative change for cooling.","Start at 18 and subtract 3 for each minute.","The rule is y = 18 − 3x. It predicts 3 °C at minute 5.","expression");
ask("Choose a rule","Which equation gives a line through (−2, 7) with gradient −2?",parallel,[1,-2,-2,7],"y = −2x + 3",
  "Use both pieces of information.","First require the coefficient −2. Then solve 7 = 4 + c.","This needs c = 3, so the rule is y = −2x + 3.",["y = 2x + 11","y = −2x + 7","y = −2x + 3","y = −2x − 3"]);

section("Extended · two points fix a line",slope,4,[140],"Calculate the gradient. Use either point to recover the constant, then test the other.",
  ["A second test","For (−2, 8) and (4, −1) the gradient is ~-9/6=-3/2~. The first point gives c = 8 − 3 = 5. At x = 4 the line ~y=-3x/2+5~ gives −1."]);
function join(title:string,x:number,y:number,u:number,v:number){
  const m=frac(v-y,u-x),c=frac(y*u-v*x,u-x),result=linear(m,c);
  ask(title,"Find the equation of the straight line through "+pt(x,y)+" and "+pt(u,v)+"."+rhs,pair,[x,y,u,v],result,
    "Compare the coordinate changes. Then use c = y − mx.",deltas(x,y,u,v)+" Hence ~m="+m+"~.",
    intercept(x,y,v-y,u-x)+" So ~y="+result+"~. Check that x = "+u+" gives y = "+v+".","expression");
}
join("Bridge cable",-2,-5,3,5);
join("A falling cable",-3,7,1,-5);
join("Symmetric inputs",-4,1,4,5);
join("Both heights negative",1,-2,7,-6);
join("On either side",-5,-5,1,3);
join("Start on the right",4,7,-2,-2);
join("A zero at three",3,0,-1,6);
join("Negative inputs only",-6,4,-2,-1);
join("Two halves",1,2,5,4);
join("Through the centre",-3,2,6,-4);
ask("A straight water gauge","At 2 minutes a vessel holds 46 litres. At 8 minutes it holds 28 litres. The rate is constant. Find litres y after x minutes during draining."+rhs,pair,[2,7,8,1],"-3x+52",
  "Use litres per minute for the gradient.","The change is −18 litres in 6 minutes, so the rate is −3. At 2 minutes, 46 = −6 + c.","This gives c = 52 and y = 52 − 3x. At 8 minutes the amount is 28 litres.","expression");
ask("Intermediate reading","The graph of a line goes through (−6, 11) and (6, −7). Find the y-value when x = 2.",step,[2,-3,2],-1,
  "Use the gradient to make an eight-unit step from the first point.","The gradient is −18/12 = −3/2. An increase of 8 in x changes y by −12.","Add this to 11 to get y = −1.");
ask("Undo the graph","The points (−1, 3) and (3, 11) lie on a line. Find x where y = 27.",step,[1,2,5],11,
  "First determine the gradient and intercept.","The gradient is 8/4 = 2. Using −1 and 3 gives c = 5.","Solve 27 = 2x + 5 to obtain x = 11.");
ask("A bad witness","Which point is off the straight line joining (−2, 0) and (2, 8)?",pair,[-2,0,2,8],"(4, 10)",
  "Use the two fixed points to write a rule.","The gradient is 8/4 = 2 and c = 4. Check y = 2x + 4.","At 4 the rule gives 12, not 10. The other coordinates all fit.",["(-1, 2)","(0, 4)","(1, 6)","(4, 10)"]);
ask("Equal first coordinates","For a line through (−5, 2) and (−5, 8), write the value k in x = k.",pair,[-5,2,-5,8],-5,
  "Check the run before dividing.","Both first coordinates are −5, so the run is zero.","The vertical line is x = −5.");
ask("Whole line or one point?","Two observations both give (2, 3). How many straight lines could contain both observations?",pair,[2,3,2,3],"Infinitely many",
  "Are the points distinct?","There is only one fixed point. Its run and rise to itself both vanish.","Every direction through the point gives a possible line.",["None","One","Two","Infinitely many"]);
ask("Recover a line in another form","A line through (−4, 1) and (2, 5) has equation ~ax+3y=b~. Find a, then b.",pair,[-4,1,2,5],[-2,11],
  "Form one equation for each point, leaving a and b unknown.","Use −4a + 3 = b and 2a + 15 = b. Hence −6a = 12 and a = −2.","Substitute to get b = 8 + 3 = 11. The second point gives −4 + 15 = 11 too.","ordered");

section("Carry the same direction","coordinate-parallel",3,[151],"For parallel lines keep the gradient and use the specified point to fix the intercept. Check that the new line is distinct.",
  ["From a parallel guide","A parallel to ~y=3x-8~ through (−1, 2) also has gradient 3. Since 2 = −3 + c, its equation is ~y=3x+5~."]);
function companion(title:string,turn:boolean,r:number,h:number,k:number,x:number,y:number){
  const num=turn?-r:h,den=turn?h:r;
  const old=frac(h,r),m=frac(num,den),c=frac(y*den-num*x,den),result=linear(m,c);
  ask(title,"Find the line through "+pt(x,y)+(turn?" perpendicular":" parallel")+" to ~y="+linear(old,String(k))+"~."+rhs,turn?normal:parallel,[r,h,x,y],result,
    "The dashed guide shows the original direction through the origin. Use the marked point for the new line.",
    turn?"The original gradient is ~"+old+"~. Its negative reciprocal is ~"+m+"~, since their product is −1.":"Keep gradient ~"+old+"~ and use the new point to find c.",
    intercept(x,y,num,den)+" The requested equation is ~y="+result+"~.","expression");
}
companion("Beside a road",false,1,2,5,3,2);
companion("A falling guide",false,1,-3,2,-2,-3);
companion("A diagonal border",false,1,-1,-3,4,1);
companion("Half the rise",false,2,1,-2,6,4);
companion("A negative guide",false,3,-2,3,-3,2);
companion("Cross at the origin",false,2,5,1,0,0);
companion("At height zero",false,4,-3,-5,2,0);
companion("One coordinate negative",false,3,4,-1,-2,3);
ask("Parallel or identical?","A line with gradient 4 passes through (2, 5). How does it compare with ~y=4x-3~?",parallel,[1,4,2,5],"They coincide",
  "Test whether the point already belongs to the given line.","At x = 2 the height is 8 − 3 = 5. The given line passes through the point.","The gradients also agree, so this is one line written two ways.",["They meet once","They coincide","Distinct parallel lines"]);
ask("Vertical passage","Through (−2, 6) draw a line parallel to x = 5. Give the constant in its equation x = k.",axis,[1,5,6],-2,
  "The new line is vertical too.","The x-coordinate stays fixed.","The line through the point is x = −2.");
ask("Level passage","Through (−5, −3) draw a line parallel to y = 7. Give its constant height.",axis,[0,7,-5],-3,
  "Both lines stay horizontal.","Every point must be level with (−5, −3).","The new equation is y = −3.");
ask("Read past the sign",ext+"Select all distinct parallels to ~y=2x+3~.",parallel,[1,2,0,1],"4x − 2y = 8|y − 2x = 7",
  "Rearrange the options into y = mx + c.","In order they give 2x − 4, −2x + 1, 2x + 3 and 2x + 7 as outputs.","Require gradient 2 with an intercept other than 3. Keep the first and fourth.",["4x − 2y = 8","y = 1 − 2x","2y = 4x + 6","y − 2x = 7"]);
ask("Masked gradient",ext+"Find p if ~px+6y=1~ is parallel to ~y=-4x+8~.",general,[3,6,1],24,
  "Make y the subject in the first equation.","Its gradient is −p/6, so −p/6 = −4.","Multiply by −6 to get p = 24.");
ask("Shift via the intercept","A line parallel to ~y=-2x+1~ crosses the x-axis at x = 5. Find its y-intercept.",parallel,[1,-2,5,0],10,
  "An x-intercept of 5 gives the point (5, 0).","Use 0 = −2 × 5 + c.","The new intercept is c = 10.");
ask("Through a crossing","Find a parallel to ~y=x-4~ through the intersection of ~y=3x+1~ and ~y=7-x~."+rhs,compare,[3,1,-1,7],"x+4",
  "Find the intersection before writing the parallel.","From 3x + 1 = 7 − x we get x = 3/2 and y = 11/2.","Use gradient 1. The intercept is 11/2 − 3/2 = 4, so y = x + 4.","expression");

section("Extended · turn through 90°","coordinate-perpendicular",4,[166,175],"For non-zero finite gradients take the negative reciprocal. A quarter turn also swaps horizontal and vertical lines.",
  ["A direction turned","A run of 3 and rise of −2 turn to a run of 2 and rise of 3. The gradients are ~-2/3~ and ~3/2~. Their product is −1."]);
function turnSlope(title:string,r:number,h:number,k:number){
  const m=frac(h,r),p=frac(-r,h);
  ask(title,"Give the gradient of a line perpendicular to ~y="+linear(m,String(k))+"~.",normal,[r,h,0,0],p,
    "Ignore the intercept. Swap numerator and denominator and change the sign.",
    "The line has gradient ~"+m+"~. Turn the step ("+r+", "+h+") into ("+(-h)+", "+r+").",
    "The required gradient is ~"+p+"~. Check ~("+m+")("+p+")=-1~.");
}
turnSlope("Turn a steep slope",1,5,3);
turnSlope("Turn a negative slope",1,-4,-2);
turnSlope("A unit gradient",1,1,4);
turnSlope("Turn a fraction",5,-3,6);
turnSlope("Less than one",7,2,-1);
turnSlope("Swap a reduced ratio",6,-8,1);
companion("Normal through the origin",true,1,2,-5,0,0);
companion("Through a specified point",true,1,-3,-1,3,2);
companion("A right turn",true,3,2,3,-2,1);
companion("Perpendicular to a descent",true,4,-1,6,1,2);
companion("Use a negative input",true,2,-5,0,-5,-4);
companion("A new y-intercept",true,3,4,1,2,5);
ask("An upright wall","A perpendicular to x = 7 goes through (2, −6). Select its equation.",axis,[1,7,-6],"y = −6",
  "A line perpendicular to a vertical line is horizontal.","A horizontal line keeps the y-coordinate of its given point.","The equation is y = −6.",["x = 2","y = 2","x = −6","y = −6"]);
ask("Through a horizontal road","Write the value of k for the line x = k through (−4, 8) perpendicular to y = 3.",axis,[0,3,-4],-4,
  "A quarter turn makes the road vertical.","The first coordinate remains fixed at −4.","This gives x = −4.");
ask("A right angle in general form","Find p if ~3x-2y=9~ is perpendicular to ~px+6y=12~.",normal,[2,3,2,1],4,
  "Find each gradient before using their product.","The first gradient is 3/2. The second must be −2/3.","Equate −p/6 to −2/3 and solve for p = 4.");
ask("Foot of the perpendicular","From (1, 7) drop a perpendicular to ~y=x+2~. Enter the point where they meet as x, y.",normal,[1,1,1,7],[3,5],
  "The perpendicular has gradient −1.","Its rule is y = −x + 8. Solve x + 2 = −x + 8, giving x = 3.","The shared height is 5. Both lines pass through (3, 5).","ordered");

section("Find both axis crossings",equation,3,[181],"At the x-axis y is zero. At the y-axis x is zero. Mark both points before sketching.",
  ["Two useful zeros","For ~y=8-2x~, setting y = 0 gives x = 4. Setting x = 0 gives y = 8. Join (4, 0) and (0, 8)."]);
function crosses(title:string,m:number,c:number){
  const x=frac(-c,m);
  ask(title,"Sketch "+line(m,c)+". Enter the x-intercept first and the y-intercept second.",general,[-m,1,c],x+","+c,
    "At a crossing, set the other coordinate to zero.",
    "Solve ~0="+rule(m,c)+"~. This gives ~x="+x+"~ at the horizontal axis.",
    "Set x = 0 to find y = "+c+". Mark ~("+x+",0)~ and ~(0,"+c+")~.","ordered");
}
crosses("A positive pair",-2,6);
crosses("Cross left of zero",3,6);
crosses("A crossing below",2,-7);
crosses("Two negative crossings",-3,-6);
crosses("Non-integral crossing",4,5);
crosses("On a unit slope",-1,7);
function implicitCross(title:string,a:number,b:number,k:number){
  const x=frac(k,a),y=frac(k,b);
  ask(title,ext+"Sketch ~"+gen(a,b,k)+"~ by its axis crossings. Give x at y = 0 and then y at x = 0.",general,[a,b,k],x+","+y,
    "Set one variable to zero before doing any division.",
    "With y = 0, ~"+rule(a,0)+"="+k+"~, so ~x="+x+"~.",
    "With x = 0, ~"+b+"y="+k+"~, so ~y="+y+"~. Join the two points.","ordered");
}
implicitCross("A triangular sign",3,4,24);
implicitCross("Intercepts of opposite signs",-2,5,10);
implicitCross("Two negative intercepts",4,3,-12);
implicitCross("Reduce two fractions",6,8,20);
implicitCross("A rising boundary",-7,2,-14);
ask("Only one mark","Why is finding both intercepts of ~y=-3x~ insufficient to draw the line?",general,[3,1,0],"Both crossings are the origin",
  "Find x at y = 0 and y at x = 0.","Both calculations give zero. You have only one point.","Choose a second point such as (1, −3).",["There is no crossing","Both crossings are the origin","There are infinitely many y-intercepts"]);
ask("Area between axes","The straight line ~y=6-2x~ and the axes enclose a triangle. Find its area in square units.",general,[2,1,6],9,
  "Find the perpendicular side lengths from the intercepts.","The line meets the axes at (3, 0) and (0, 6).","Use half the product of the perpendicular lengths, 3 × 6 ÷ 2 = 9.");
ask("A triangle on the left",ext+"Find the area enclosed by ~-2x+3y=12~ and the axes, in square units.",general,[-2,3,12],12,
  "An intercept can be negative. A length cannot.","At y = 0 we get x = −6. At x = 0 we get y = 4.","The perpendicular lengths are 6 and 4, so the area is 12.");

section("Extended · recover a constant",implicit,3,[199],"A point on a line makes its equation true. Substitute both coordinates, solve for the missing value and check the result.",
  ["Which total?","If (−3, 2) belongs to ~4x+5y=k~, substitute both coordinates. The total is −12 + 10 = −2. This gives ~4x+5y=-2~."]);
function total(title:string,a:number,b:number,x:number,y:number){
  const k=a*x+b*y;
  ask(title,"The point "+pt(x,y)+" lies on ~"+gen(a,b,0).replace(/=0$/,"=k")+"~. Find k.",general,[a,b,0],k,
    "Use the coordinates in the given order.","The x-term is "+a+" × "+signed(x)+" = "+(a*x)+". The y-term is "+b+" × "+signed(y)+" = "+(b*y)+".",
    "Add these to get k = "+k+". Check that ~"+gen(a,b,k)+"~ contains the point.");
}
total("Three units across",2,5,3,4);
total("A point below the axis",4,3,-2,-1);
total("A cancellation",-3,2,4,6);
total("A double negative",-5,4,-2,3);
function missingA(title:string,b:number,k:number,x:number,y:number){
  const a=frac(k-b*y,x);
  ask(title,"The line ~ax+"+b+"y="+k+"~ goes through "+pt(x,y)+". Find a.",general,[1,b,k],a,
    "Substitute x and y before moving the known term.","The y-term is "+(b*y)+", so ~"+rule(x,0).replace("x","a")+"="+(k-b*y)+"~.",
    "Divide by "+signed(x)+" to obtain ~a="+a+"~. Check by substitution.");
}
missingA("Isolate the multiplier",2,21,3,6);
missingA("Use a negative divisor",3,17,-2,1);
missingA("Keep an exact fraction",4,-3,6,-2);
missingA("On the x-axis",5,7,-4,0);
ask("Given both intercepts","The line ~ax+by=24~ crosses the axes at (−4, 0) and (0, 6). Find a, then b.",general,[2,3,24],[-6,4],
  "Use the point with y = 0 to isolate a.","From −4a = 24, get a = −6.","From 6b = 24, get b = 4. The equation is −6x + 4y = 24.","ordered");
ask("A fixed meeting place","The line ~2x+3y=k~ meets ~y=3x/2-1~ at x = 4. Find k, then verify the lines are perpendicular.",general,[2,3,7],23,
  "Use x = 4 in the second equation first.","The meeting height is 6 − 1 = 5. Substitute into 2x + 3y to obtain 8 + 15 = 23.","The gradients are −2/3 and 3/2. Their product is −1 for any k.");
ask("A parameter twice","For the line ~kx+2y=k+10~ to contain (3, 1), find k.",general,[2,2,12],4,
  "Remember the k on the right.","Substitution gives 3k + 2 = k + 10, so 2k = 8.","Hence k = 4. Check 12 + 2 = 4 + 10.");
ask("Information missing","A line ~ax+2y=8~ passes through (0, 4). What can we conclude about a?",general,[2,2,8],"Any real number works",
  "Look at the factor multiplying a.","Substitute to get 0a + 8 = 8.","This equality holds for every real a, so another point is needed.",["Only a = 0","Only a = 4","Any real number works","No value works"]);

section("Extended · measure a segment",segment,3,[205],"Make a right triangle with the segment as hypotenuse. A squared length is useful even when the length is irrational.",
  ["A short diagonal","From (−1, 2) to (2, 6) the changes are 3 and 4. The distance is ~\\sqrt{3^2+4^2}=5~ units."]);
function lengthCheck(title:string,x:number,y:number,u:number,v:number,squared=false){
  const sq=(u-x)**2+(v-y)**2;
  ask(title,"A is "+pt(x,y)+" and B is "+pt(u,v)+". "+(squared?"Find ~AB^2~.":"Calculate the length AB."),chord,[x,y,u,v],squared?sq:Math.sqrt(sq),
    "Use the two coordinate changes as perpendicular sides.",deltas(x,y,u,v)+" So ~AB^2="+signed(u-x)+"^2+"+signed(v-y)+"^2="+sq+"~.",
    squared?"The question asks for the squared length. Stop at "+sq+".":"Take the positive square root. ~AB=\\sqrt{"+sq+"}="+Math.sqrt(sq)+"~.");
}
lengthCheck("A park shortcut",-4,-2,2,6);
lengthCheck("A tall triangle",-2,7,3,-5);
lengthCheck("Across the harbour",7,4,-5,-5);
lengthCheck("Up a wall",2,-6,2,7);
lengthCheck("Horizontal cable",6,3,-5,3);
lengthCheck("Squared separation",-3,5,4,3,true);
lengthCheck("Do not round",1,-5,6,2,true);
ask("A square at a tilt","The endpoints of one side of a square are (−3, 2) and (1, 5). What is the area of the square?",chord,[-3,2,1,5],25,
  "The area is the square of the side length.","The side has horizontal and vertical changes of 4 and 3.","Its squared length is 16 + 9 = 25. The area is 25 square units.");
ask("Compare two routes","A is (0, 0), B is (3, 5) and C is (−4, 4). Which segment is shorter?",chord,[0,0,3,5],"AC",
  "Compare squared lengths.","AB² = 9 + 25 = 34. AC² = 16 + 16 = 32.","Since 32 is smaller than 34, AC is shorter.",["AB","AC","Both are equal"]);
ask("Two possible heights","The distance from (−1, 3) to (3, k) is 5. Give the smaller then the larger possible k.",chord,[-1,3,3,5],[0,6],
  "The vertical change could have either sign.","Use ~16+(k-3)^2=25~. This gives ~k-3=\\pm3~.","Adding 3 yields 0 or 6. Both points are five units away.","ordered");

section("Extended · find the middle",segment,3,[217],"Average the two x-values, then average the y-values. To recover an endpoint, double the midpoint and subtract the known endpoint.",
  ["Reverse a midpoint","If the midpoint is (3, −1) and one end is (2, 5), double to get (6, −2). Subtract (2, 5) coordinate by coordinate to find (4, −7)."]);
function midway(title:string,x:number,y:number,u:number,v:number,reverse=false){
  const a=(x+u)/2,b=(y+v)/2;
  ask(title,(reverse?"One end is "+pt(x,y)+" and the midpoint is "+pt(a,b)+". Find the other end.":"Find the midpoint of "+pt(x,y)+" and "+pt(u,v)+".")+" Enter x, then y.",chord,[x,y,reverse?0:u,reverse?0:v],reverse?[u,v]:[a,b],
    reverse?"Double each centre coordinate and subtract the known end.":"Average like coordinates in pairs.",
    reverse?"Double the midpoint to get "+pt(a*2,b*2)+". Subtract "+pt(x,y)+" coordinate by coordinate.":"The coordinate sums are "+(x+u)+" and "+(y+v)+". Divide each by two.",
    reverse?"The other end is "+pt(u,v)+". Averaging with "+pt(x,y)+" gives "+pt(a,b)+".":"The midpoint is "+pt(a,b)+". From either end the step to it has half the length of the segment.","ordered");
}
midway("A central stop",-6,4,8,-2);
midway("One negative average",-7,2,3,6);
midway("Between squares",3,-5,-2,2);
midway("Left and below",-7,-4,-4,-7);
midway("Central symmetry",-5,8,5,-8);
midway("A vertical segment",3,-6,3,1);
midway("Replace a missing pin",4,-3,-6,7,true);
midway("Half coordinates",-2,7,5,2,true);
midway("Find the far end",-8,-6,4,-2,true);
midway("Opposite a corner",5,1,-3,-7,true);
ask("A parallelogram","In parallelogram ABCD, A = (−4, 1), B = (0, 5) and C = (7, 3). Find D as x, y.",chord,[-4,1,7,3],[3,-1],
  "The diagonals bisect each other.","The sum of A and C coordinate by coordinate is (3, 4). This also equals the sum of B and D.","Subtract B to obtain D = (3, −1). Both diagonals have midpoint (1.5, 2).","ordered");
ask("Bisected by the x-axis","A is (−3, 6) and B is (5, k). The midpoint lies on the x-axis. Find k.",chord,[-3,6,5,-2],-6,
  "The midpoint must have y-coordinate zero.","This gives (6 + k)/2 = 0.","Solve 6 + k = 0, so k = −6.");

section("Extended · perpendicular bisectors","coordinate-perpendicular-bisectors",3,[229],"A perpendicular bisector passes through the midpoint and meets the segment at right angles. Every point on it is equidistant from the endpoints.",
  ["Two tests","For ends (0, 0) and (4, 2) the midpoint is (2, 1) and the gradient is 1/2. Use gradient −2 through (2, 1) to get ~y=-2x+5~."]);
function centreLine(title:string,x:number,y:number,u:number,v:number){
  const a=(x+u)/2,b=(y+v)/2,m=frac(v-y,u-x),p=frac(x-u,v-y),result=linear(p,frac(u*u+v*v-x*x-y*y,2*(v-y)));
  ask(title,"Find the perpendicular bisector of the segment from "+pt(x,y)+" to "+pt(u,v)+"."+rhs,bisect,[x,y,u,v],result,
    "Use the midpoint, not an endpoint.","The midpoint is "+pt(a,b)+". The segment gradient is ~"+m+"~, so use ~"+p+"~.",
    intercept(a,b,x-u,v-y)+" Hence ~y="+result+"~.","expression");
}
centreLine("Two radio masts",-3,1,3,3);
centreLine("Equal walking distances",-4,6,2,-2);
centreLine("Meet at right angles",1,-4,5,4);
centreLine("Centre on a half square",-3,-1,2,4);
ask("Across a level path","Find k if x = k bisects the segment from (−7, 2) to (3, 2) at right angles.",bisect,[-7,2,3,2],-2,
  "The perpendicular bisector is vertical.","Its fixed coordinate is the mean of −7 and 3.","Compute (−7 + 3)/2 = −2. The equation is x = −2.");
ask("A point on the boundary","A point (k, 0) is equally distant from (−2, 1) and (4, 5). Find k.",bisect,[-2,1,4,5],3,
  "Equate the two squared distances.","Use ~(k+2)^2+1=(k-4)^2+25~. The squared terms cancel, leaving 12k = 36.","Hence k = 3. The two squared distances are both 26.");

section("Exit check",equation,4,[233,234,235],"Use one rule, one direction check and one independent measurement. Explain each sign.");
ask("Exit · read the graph","A line runs 4 units right and 2 units down from (0, 3). Give its gradient and then its y-intercept.",step,[4,-2,3],"-1/2,3",
  "A downward step has negative sign.","The gradient is −2/4 = −1/2.","The starting point is on the y-axis at height 3.","ordered");
ask("Exit · parallel guide","Give the equation of a line parallel to ~y=-2x+9~ passing through (−2, 7)."+rhs,parallel,[1,-2,-2,7],"-2x+3",
  "Use the same slope.","Substitution gives 7 = 4 + c, so c = 3.","The requested line is y = −2x + 3. It has a different intercept from the guide.","expression");
ask("Exit · diagonal",ext+"A segment runs from (−4, 5) to (4, −1). Enter its midpoint x, midpoint y and length, in that order.",chord,[-4,5,4,-1],[0,2,10],
  "Average coordinates for the midpoint and use differences for length.","The averages are (−4 + 4)/2 = 0 and (5 − 1)/2 = 2.","The changes are 8 and −6, so the length is ~\\sqrt{64+36}=10~.","ordered");

export const linesDeck=assemble(course[51],groups,cards,{model:compare,seed:[1,-1,-2,5]},{
  hook:"A harbour chart shows two routes. How can you tell whether they meet, even when their crossing lies beyond the edge of the map?",
  objective:"Plot straight lines, read a signed gradient, build an equation and check a geometric construction using coordinates.",
  success:"I can sketch a line from its rule and test another point. I can recognise parallel directions. At Extended level I can also calculate a perpendicular bisector.",
  codes:"C3.1–3.3 / E3.1–3.3 · C3.5–3.6 / E3.5–3.6 · E3.4 · E3.7",
  homework:"Draw two distinct parallel lines and a third line crossing them. Give three points on each. Check the two crossings by substitution. Extended challenge: construct the perpendicular bisector of the segment joining the crossings and verify equal distances.",
  examples,
  notes:[
    ["Read the axes","Use x across and y up. Check each axis scale. A crossing of two lines satisfies both equations."],
    ["Use a grid","Gradient is signed rise divided by run. On ~y=mx+c~, m is the gradient and c is the y-intercept. Use y = 0 for the x-intercept."],
    ["Special cases","A horizontal line y = k has gradient zero. A vertical line x = k has no defined gradient. Distinct parallel lines have equal gradients or are both vertical."],
    ["Extended · coordinates","From A to B use ~m=(y_B-y_A)/(x_B-x_A)~ for unequal x-values. Find ~c=y_A-mx_A~. Isolate y in a general equation before reading the gradient."],
    ["Extended · midpoint and length","Average the x-coordinates and then the y-coordinates. Use ~AB=\\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}~."],
    ["Extended · a right angle","For two perpendicular lines with finite gradients, ~m_1m_2=-1~. A perpendicular bisector must also contain the midpoint. Horizontal and vertical lines are perpendicular."]
  ]
});
