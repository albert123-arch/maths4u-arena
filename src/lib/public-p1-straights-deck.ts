import {advancedLessons} from "./public-advanced-lessons";
import type {P1StraightsModel} from "./public-p1-straights-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1StraightsModel>();
const two="p1TwoPoints",pivot="p1PivotLine",forms="p1ThreeForms",cuts="p1AxisCuts",cross="p1FindCross";
const start=(...v:number[])=>[...v,0];


section("Build a direction from two points",undefined,10,[1,2,4,5],
  "Plot the two points and move from A to B. The horizontal change is the run, ~x_B-x_A~, and the vertical change is the rise, ~y_B-y_A~. When the run is non-zero their ratio gives the gradient. Distinct points with equal x-coordinates determine a vertical line.",
  ["Reverse the journey","Join ~A(-3,4)~ to ~B(2,-6)~. The run is 5 and the rise is −10, so ~m=-10/5=-2~. Moving back gives run −5 and rise 10. The ratio ~10/(-5)~ is still −2."]);
ask("Signed changes","Go from ~A(-2,1)~ to ~B(4,-3)~. Give the run followed by the rise.",
  two,start(4,1,-3),[6,-4],"Subtract the starting coordinates from the finishing coordinates.",
  "The horizontal change is ~4-(-2)=6~.",
  "The vertical change is ~-3-1=-4~. The negative sign indicates a descent.","ordered");
ask("An exact gradient","Find the gradient of the line through ~(-2,1)~ and ~(4,-3)~. Use an exact fraction.",
  two,start(4,1,-3),"-2/3","Keep the same point order in both differences.",
  "The rise is −4 over a run of 6. This agrees with a line sloping down to the right.",
  "Hence ~m=-4/6=-2/3~ after cancelling a factor of 2.");
ask("Infer a missing height","The line through ~(1,-2)~ and ~(4,k)~ has gradient 2. Find k.",
  two,start(4,2,4),4,"Multiply the gradient by the run.",
  "The run is 3, so the rise must be ~2\\times3=6~.",
  "Add this to the initial height −2 to obtain ~k=-2+6=4~.");
ask("A zero run","The points ~(-2,1)~ and ~(-2,4)~ lie on a line. Select every true statement.",
  two,start(-2,1,4),"Its equation is ~x=-2~|It has no finite gradient","Examine which coordinate stays fixed.",
  "The run is zero and the rise is 3. A finite ratio of rise to run cannot be formed.",
  "Every point has the same first coordinate, so the line is vertical with equation ~x=-2~.",
  ["Its equation is ~x=-2~","Its gradient is zero","It has no finite gradient","Its equation is ~y=-2~"]);
ask("Is a line determined?","Two records both give the point ~(1,-2)~. With no other information, how many straight lines are possible through that location?",
  two,start(1,2,-2),"Infinitely many","Ask whether a direction has been specified.",
  "Both changes are zero. The expression ~0/0~ gives no direction.",
  "Every line ~y+2=m(x-1)~ for real m passes through the point. The vertical line ~x=1~ does too. Infinitely many lines fit.",
  ["None","One","Two","Infinitely many"]);

section("Anchor a line at a known point",undefined,11,[6,7,9,11],
  "For a point ~(x_1,y_1)~ and finite gradient m, an arbitrary point ~(x,y)~ on the line satisfies ~y-y_1=m(x-x_1)~. This also holds at the anchor itself. Expand to ~y=mx+c~ to read the y-intercept. Substitute the anchor back as a check.",
  ["An anchor with negative coordinates","A line through ~(-3,-1)~ has gradient 2. Write ~y+1=2(x+3)~, giving ~y=2x+5~. At ~x=-3~ this returns −1. The anchor and the intercept are different points."]);
ask("Choose the anchored form","Which equation gives the line of gradient −2 through ~(-3,1)~?",
  pivot,start(-3,-2,1),"~y-1=-2(x+3)~","Subtract each coordinate of the anchor, including its sign.",
  "Substitution in ~y-y_1=m(x-x_1)~ gives ~y-1=-2(x-(-3))~.",
  "Simplify the nested signs to obtain ~y-1=-2(x+3)~. Both sides vanish at the given point.",
  ["~y+1=-2(x-3)~","~y-1=-2(x+3)~","~y-1=2(x+3)~","~y+3=-2(x-1)~"]);
ask("Find the constant","A straight line has gradient 3 and passes through ~(2,-1)~. In ~y=3x+c~, find c.",
  pivot,start(2,3,-1),-7,"Use the anchor to determine the unknown intercept.",
  "Substitute the point to get ~-1=3(2)+c~.",
  "Subtract 6, giving ~c=-7~. Checking, ~3(2)-7=-1~.");
ask("Travel to a different x","A line through ~(3,4)~ has gradient −1. Find the y-coordinate where ~x=-2~.",
  pivot,start(3,-1,4),9,"The move goes left, so the run is negative.",
  "The change in x is ~-2-3=-5~. Multiply by the gradient to obtain a rise of 5.",
  "Starting at 4, the new height is ~4+5=9~. The equation ~y=7-x~ confirms this.");
ask("From two points to two coefficients","The line through ~(-2,1)~ and ~(1,-2)~ is written ~y=mx+c~. Give m and c in that order.",
  two,start(1,1,-2),[-1,-1],"Find the gradient before substituting either point.",
  "The gradient is ~(-2-1)/(1+2)=-1~.",
  "Using ~(-2,1)~ gives ~1=2+c~, so ~c=-1~. At ~x=1~ the line gives −2 as required.","ordered");
ask("A horizontal reference","Find the constant b for the horizontal line ~y=b~ through ~(-4,3)~.",
  pivot,start(-4,0,3),3,"A horizontal line keeps its height at every x.",
  "Its gradient is 0, so the equation becomes ~y-3=0(x+4)~.",
  "Therefore ~y=3~ and ~b=3~. The value −4 specifies just one point on that line.");
ask("Recover a missing input","A line through ~(1,3)~ has gradient −2. Find the x-coordinate of its point at height −3.",
  pivot,start(1,-2,3),4,"Write the line in point-gradient form before inserting the new height.",
  "Use ~y-3=-2(x-1)~. At height −3 this is ~-6=-2(x-1)~.",
  "Divide by −2 to obtain ~x-1=3~, so ~x=4~.");

section("Recognise the same line in different forms",undefined,10,[12,13,15],
  "The form ~ax+by+c=0~ describes a line if a and b are not both zero. When ~b\\ne0~, rearranging gives ~y=-(a/b)x-c/b~. Non-zero multiples of an equation have the same solutions. If ~b=0~, read the constant x-coordinate directly.",
  ["Remove fractions","The line ~y-2=\\tfrac34(x+4)~ becomes ~4y-8=3x+12~. Collecting terms gives ~3x-4y+20=0~. The vertical intercept is 5, which also follows by putting ~x=0~ in the first equation."]);
ask("Extract the gradient and intercept","For ~2x-3y+6=0~, enter the gradient followed by the y-intercept.",
  forms,start(0,1,3),["2/3",2],"Move the y-term to the other side first.",
  "Write ~3y=2x+6~ and divide every term by 3.",
  "This gives ~y=(2/3)x+2~. Thus the gradient is ~2/3~ and the intercept is 2.","ordered");
ask("Spot equivalent forms","Select every equation of the same line as ~3x+2y-6=0~.",
  forms,start(2,2,3),"~y=3-3x/2~|~6x+4y=12~|~y-3=-3x/2~","Compare both coefficients and constants after rearranging.",
  "Isolate y to obtain ~y=3-3x/2~, which is also ~y-3=-3x/2~.",
  "Multiplying by 2 gives ~6x+4y=12~. Changing the constant alone changes the line.",
  ["~y=3-3x/2~","~6x+4y=12~","~3x+2y=12~","~y-3=-3x/2~"]);
ask("Clear the denominator","The line ~y-1=(x-3)/2~ is written ~x+by+c=0~. Give b followed by c.",
  forms,start(3,3,1),[-2,-1],"Multiply through by 2 before collecting terms.",
  "The equation becomes ~2y-2=x-3~.",
  "Subtract the left side from the right to get ~x-2y-1=0~. The coefficients are −2 and −1.","ordered");
ask("Which points pass?","Select all points on the line ~2x-3y+6=0~.",
  forms,start(3,1,2),"~(-3,0)~|~(0,2)~|~(3,4)~","A point is on the line exactly when substitution gives zero.",
  "At ~(-3,0)~, ~(0,2)~ and ~(3,4)~ the expressions are ~-6+6~, ~-6+6~ and ~6-12+6~, all zero.",
  "At ~(3,2)~ the expression is ~6-6+6=6~, so that point does not belong.",
  ["~(-3,0)~","~(0,2)~","~(3,2)~","~(3,4)~"]);
ask("Spot the exceptional form","For the equation ~4x-8=0~, how many real y-values are possible when ~x=2~?",
  forms,start(2,4,3),"All real values","Check whether the equation contains a y-term.",
  "Dividing by 4 gives ~x=2~. This is a vertical line.",
  "At that x the equation reads ~0=0~ regardless of y. Every real y-value is possible.",
  ["None","Only zero","Exactly two","All real values"]);

section("Use the axes as test lines",undefined,11,[17,20,22],
  "On the x-axis the y-coordinate is zero. On the y-axis the x-coordinate is zero. Substitute the relevant zero and solve. The two intercepts may coincide at the origin. If the line is parallel to an axis, check whether it misses the axis or coincides with it.",
  ["A triangular region","The line ~2x+5y=20~ cuts the axes at ~(10,0)~ and ~(0,4)~. The axes meet at right angles, so these intercepts enclose a triangle of area ~\\tfrac12(10)(4)=20~ square units. Negative intercepts would still give positive lengths."]);
ask("Two crossings","For ~2x+3y=6~, give the x-intercept first and the y-intercept second, as numbers.",
  cuts,start(-6,2,3),[3,2],"Substitute a different zero for each crossing.",
  "With ~y=0~ the equation gives ~2x=6~, hence ~x=3~.",
  "With ~x=0~ it gives ~3y=6~, hence ~y=2~. The intercept points are ~(3,0)~ and ~(0,2)~.","ordered");
ask("A crossing on the negative axis","The equation is ~3x-2y=6~. Find the y-intercept as a signed number.",
  cuts,start(-6,3,-2),-3,"At the y-axis set x to zero.",
  "This leaves ~-2y=6~.",
  "Divide by −2 to give ~y=-3~. The crossing is below the origin.");
ask("The same point twice","For ~2x-y=0~, how many distinct points belong both to the line and to at least one coordinate axis?",
  cuts,start(0,2,-1),1,"Compare the coordinates of the two intercepts.",
  "At ~x=0~ the equation gives ~y=0~. At ~y=0~ it gives ~x=0~.",
  "Both calculations give the origin. Counting distinct points gives just one.");
ask("Use the intercepts to find an area","The line ~x-2y=6~ and the two coordinate axes enclose a triangle. Find its area in square units.",
  cuts,start(-6,1,-2),9,"Use distances along the axes, which are positive.",
  "The intercepts are ~(6,0)~ and ~(0,-3)~. Their distances from the origin are 6 and 3.",
  "The perpendicular sides give area ~\\tfrac12\\times6\\times3=9~.");
ask("Missing crossing","Which description fits ~y=-3~?",
  cuts,start(3,0,1),"No x-intercept and y-intercept −3","Does the line reach height zero?",
  "Every point has y-coordinate −3, so no point lies on the x-axis.",
  "The line contains ~(0,-3)~, giving the single y-intercept −3.",
  ["No x-intercept and y-intercept −3","x-intercept −3 and no y-intercept","Both intercepts are −3","Neither axis is met"]);
ask("Rebuild from intercepts","A line passes through ~(3,0)~ and ~(0,-2)~. Choose its general equation.",
  cuts,start(-6,2,-3),"~2x-3y-6=0~","Calculate the rise over the run from the y-intercept.",
  "Going right by 3 raises the height by 2, so ~m=2/3~. The y-intercept is −2.",
  "From ~y=2x/3-2~, multiply by 3 and collect terms to obtain ~2x-3y-6=0~.",
  ["~2x+3y-6=0~","~3x-2y-6=0~","~2x-3y-6=0~","~2x-3y+6=0~"]);

section("Solve for a common point",undefined,11,[23,24,25,27],
  "An intersection satisfies both equations at once. Equate two expressions for the same coordinate, or eliminate a variable by addition or subtraction. A contradiction gives no common point. An identity after valid elimination means the two straight lines coincide.",
  ["An exact intersection","Solve ~y=3x-4~ and ~2x+y=7~. Substitute to get ~5x-4=7~, so ~x=11/5~ and ~y=13/5~. The check is ~2(11/5)+13/5=7~. The graph is a guide, so keep the exact values."]);
ask("Set the heights equal","Find the intersection of ~y=2x-1~ and ~y=-x+2~.",
  cross,start(2,1,-1),[1,1],"There is only one height at the common x-coordinate.",
  "Set ~2x-1=-x+2~, giving ~3x=3~ and ~x=1~.",
  "Both expressions give ~y=1~ at that x, so the point is ~(1,1)~.","ordered");
ask("Keep an exact intersection","Find the common point of ~y=2x-1~ and ~y=-2x+2~.",
  cross,start(2,1,-2),[0.75,0.5],"Collect the x-terms on one side.",
  "From ~2x-1=-2x+2~ we get ~4x=3~, so ~x=3/4~.",
  "Then ~y=2(3/4)-1=1/2~. The second rule also gives ~-2(3/4)+2=1/2~.","ordered");
ask("Count solutions without dividing","How many common points do ~x+y=2~ and ~y=-x-3~ have?",
  cross,start(-3,2,-1),0,"Write both equations with the same left side.",
  "The second equation becomes ~x+y=-3~, while the first requires ~x+y=2~.",
  "The sum cannot equal both values. The lines are distinct and parallel, so there are zero solutions.");
ask("A hidden coincidence","What is the solution set of ~2x+2y=4~ and ~y=2-x~?",
  cross,start(2,2,-1),"Every point on ~x+y=2~","Reduce the first equation by a common factor.",
  "Divide by 2 to obtain ~x+y=2~. Rearrange the second equation to obtain the same equality.",
  "The lines coincide. Infinitely many points satisfy both, but only those on ~x+y=2~.",
  ["Only (0, 2)","No points","Every point on ~x+y=2~","Every point in the plane"]);
ask("A vertical line in a system","Find the intersection of ~x=1~ and ~y=-2x+4~.",
  cross,start(4,3,-2),[1,2],"The vertical line already gives the first coordinate.",
  "Use ~x=1~ directly. The second equation gives ~y=-2(1)+4=2~.",
  "The point ~(1,2)~ satisfies both equations. No gradient for the vertical line is needed.","ordered");

section("Exit check · select a useful form",undefined,7,[28,29,30],
  "Choose the representation that uses the given information directly. For a direction and one point use the point-gradient form. For axis crossings substitute zero. For an intersection test the proposed coordinates in both equations.",
  ["Test a proposed line","A line is supposed to pass through ~(2,5)~ with gradient 3. The proposal ~3x-y+1=0~ has the right gradient but gives ~6-5+1=2~ at the point. The required constant is −1, giving ~3x-y-1=0~."]);
ask("Exit · fit two points","Find the y-intercept of the line through ~(-2,1)~ and ~(2,3)~.",
  two,start(2,1,3),2,"Find the gradient and use either point.",
  "The gradient is ~(3-1)/(2-(-2))=1/2~.",
  "Using ~(2,3)~, the equation ~3=(1/2)(2)+c~ gives ~c=2~.");
ask("Exit · a fractional crossing","Find the x-coordinate where ~2x+3y-5=0~ meets the x-axis.",
  cuts,start(-5,2,3),2.5,"The vertical coordinate is zero there.",
  "Set ~y=0~ to get ~2x-5=0~.",
  "It follows that ~x=5/2~. Substituting gives ~2(5/2)-5=0~.");
ask("Exit · intersect two forms","Find the point where ~2x+y=4~ meets ~y=x-2~.",
  cross,start(-2,5,1),[2,0],"Replace y in the first equation using the second.",
  "Substitute to obtain ~2x+x-2=4~. Thus ~3x=6~, giving ~x=2~.",
  "Now ~y=2-2=0~. The common point ~(2,0)~ lies on the x-axis and satisfies both lines.","ordered");

export const p1StraightsDeck=assemble(advancedLessons.find(l=>l.id==="p1Straights")!,groups,cards,{model:two,seed:start(4,1,-3)},{
  hook:"Two survey marks usually determine a unique straight path. What happens when the marks share an x-coordinate, or when they coincide?",
  objective:"Determine a straight line from sufficient information, use three equation forms and locate intercepts and intersections.",
  success:"I can justify my choice of equation, handle vertical lines and check an exact solution against the original conditions.",
  codes:"9709 P1 · 1.3 Coordinate geometry · Straight lines",
  homework:"Find a general equation through ~(-3,2)~ and ~(5,6)~. Find the triangle area enclosed by ~3x-4y=12~ and the axes. Determine k if ~y=2x+k~ meets ~x+y=7~ at a point with ~x=3~.",
  examples,notes:[
    ["Direction","Subtract coordinates in the same order and check for a zero run."],
    ["Anchor","For a finite gradient, multiply the change in x by the gradient to recover the change in y."],
    ["Form","An equation with no y-term and non-zero x coefficient gives a vertical line."],
    ["Intercepts","Set the other coordinate to zero. Count the origin only once."],
    ["Intersection","A common point must satisfy both equations. Coincident lines have infinitely many such points."]
  ]
});
