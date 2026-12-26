import {additionalLessons} from "./public-additional-lessons";
import type {AmStraightLinesModel} from "./public-am-straight-lines-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmStraightLinesModel>();
const form="amLineForms",pair="amPointLine",tank="amTankLine",cross="amLineSystem";

section("Read the equation",undefined,9,[1,3,5],
  "For a non-vertical line, rearrange to ~y=mx+c~. The gradient m is the change in y for a unit increase in x. The y-intercept is c. Find where the line crosses an axis by setting the other coordinate to zero.",
  ["Two intercepts from one equation","Rearrange ~2x+3y=12~ to get ~y=-\\frac23x+4~. The gradient is ~-2/3~. At ~x=0~ we obtain ~(0,4)~. At ~y=0~ we obtain ~(6,0)~. From the first point to the second the change in y is −4 and the change in x is 6. Their ratio confirms the gradient."]);
ask("Divide every term","For ~3x+2y=10~, enter the gradient followed by the y-intercept.",form,[3,2,10,2,2],["-3/2",5],
  "Make y the subject. Check the sign of the x term after moving it.","Subtract ~3x~ to get ~2y=10-3x~. Divide both terms on the right by 2.",
  "Thus ~y=-\\frac32x+5~. The gradient is ~-3/2~ and the y-intercept is 5.","ordered");
ask("A negative coefficient of y","Write ~4x-3y=-6~ as ~y=mx+c~. Enter m, then c.",form,[4,-3,-6,3,6],["4/3",2],
  "Divide by the signed coefficient of y.","We have ~-3y=-4x-6~. Dividing by −3 makes both terms positive.",
  "The result is ~y=\\frac43x+2~. At ~x=3~ the point ~(3,6)~ satisfies the original equation.","ordered");
ask("Which coordinate vanishes?","The line ~2x-5y=10~ cuts the axes at ~(a,0)~ and ~(0,b)~. Find a, then b.",form,[2,-5,10,5,0],[5,-2],
  "At the x-intercept, set y equal to zero.","Putting ~y=0~ gives ~2a=10~, hence ~a=5~. Putting ~x=0~ gives ~-5b=10~.",
  "Therefore ~b=-2~. The crossings are ~(5,0)~ and ~(0,-2)~.","ordered");
ask("Test possible points","Which two points belong to ~4x+3y=5~?",form,[4,3,5,-1,3],"~(-1,3)~|~(2,-1)~",
  "Calculate the left side with the signed coordinates of each point.","For ~(-1,3)~ the value is ~-4+9=5~. For ~(2,-1)~ it is ~8-3=5~.",
  "The values for ~(1,1)~ and ~(-2,1)~ are 7 and −5. Only the first two tested points satisfy the equation.",
  ["~(1,1)~","~(-1,3)~","~(-2,1)~","~(2,-1)~"]);
ask("An equation with no y","Which description fits the line ~-3x=12~?",form,[-3,0,12,-4,3],"Vertical through ~(-4,0)~",
  "Solve for x. Decide whether y is restricted.","Division by −3 gives ~x=-4~. Every point with that x-coordinate is allowed.",
  "The line is vertical through ~(-4,0)~. Its gradient is undefined because a change in height has zero horizontal run.",
  ["Horizontal through ~(0,-4)~","Vertical through ~(4,0)~","Vertical through ~(-4,0)~","Gradient ~-3~ and y-intercept 12"]);

section("Build a line from two points",undefined,11,[6,7,9,10],
  "Measure the signed changes from the first point to the second in the same order. If the run is non-zero, ~m=(y_2-y_1)/(x_2-x_1)~. Substitute either point into ~y=mx+c~ to recover c. Two distinct points fix exactly one line.",
  ["Use the second point as a check","Through ~(-2,7)~ and ~(4,-2)~, the run is 6 and the rise is −9. Hence ~m=-3/2~. From ~7=(-3/2)(-2)+c~ we obtain ~c=4~. The equation is ~y=-\\frac32x+4~. At ~x=4~ this gives ~y=-2~, as required."]);
ask("Keep the direction consistent","Calculate the gradient from ~(-4,6)~ to ~(2,-3)~.",pair,[-4,6,2,-3,0],"-3/2",
  "Subtract the first coordinate from the second for both changes.","The run is ~2-(-4)=6~. The rise is ~-3-6=-9~.",
  "Divide rise by run to get ~m=-9/6=-3/2~. The line falls as x increases.");
ask("Recover a fractional intercept","A line through ~(-5,-4)~ and ~(3,8)~ has equation ~y=mx+c~. Find m, then c.",pair,[-5,-4,3,8,0],["3/2","7/2"],
  "Use the gradient first. Then substitute one complete point.","We have ~m=(8+4)/(3+5)=12/8=3/2~. Using ~(3,8)~ gives ~8=9/2+c~.",
  "Thus ~c=7/2~. At ~x=-5~ we get ~-15/2+7/2=-4~, confirming the other point.","ordered");
ask("Reverse the order","Travel from ~(1,7)~ to ~(-3,1)~. Enter the signed horizontal change followed by the signed vertical change.",pair,[-3,1,1,7,1],[-4,-6],
  "A move left or down has a negative change.","The changes are ~-3-1=-4~ and ~1-7=-6~.",
  "The ratio is ~(-6)/(-4)=3/2~. Reversing the journey changes both signs and preserves the gradient.","ordered");
ask("Avoid division by zero","Which equation gives the line through ~(-2,5)~ and ~(-2,-4)~?",pair,[-2,5,-2,-4,0],"~x=-2~",
  "Compare the two x-coordinates before using the gradient formula.","The run is zero and the rise is −9. The two points are distinct and have the same x-coordinate.",
  "Every point on their line satisfies ~x=-2~. The line has no finite gradient.",
  ["~y=-2~","~x=2~","~x=-2~","~y=-9x-2~"]);
ask("Find a crossing between grid marks","The line through ~(-6,5)~ and ~(2,-1)~ meets the x-axis. Find the exact x-coordinate of the crossing.",pair,[-6,5,2,-1,0],"2/3",
  "Calculate the gradient and intercept, then put y equal to zero.","The gradient is ~(-1-5)/(2+6)=-3/4~. Using ~(2,-1)~ gives ~-1=-3/2+c~, so ~c=1/2~.",
  "Set ~0=-3x/4+1/2~. Multiply by 4 to obtain ~3x=2~, hence ~x=2/3~.");

section("Use a point and a gradient",undefined,8,[11,12,14],
  "A line of gradient m through ~(p,q)~ satisfies ~y-q=m(x-p)~. This compares the change in height with the change in position from a known point. Use the same rule to test whether a third point lies on the line.",
  ["Start from a negative coordinate","Through ~(-4,3)~ with gradient ~-1/2~, write ~y-3=-\\frac12(x+4)~. Expanding gives ~y=-\\frac12x+1~. Substituting ~x=-4~ gives 3. Clearing the fraction also gives ~x+2y=2~."]);
ask("Move the line through a point","A line has gradient −2 and passes through ~(4,-3)~. Find its y-intercept.",form,[2,1,5,4,-3],5,
  "The given height is at x equal to 4. The intercept is at x equal to zero.","The equation is ~y+3=-2(x-4)~. Expanding gives ~y+3=-2x+8~.",
  "Subtract 3 to get ~y=-2x+5~. The y-intercept is 5.");
ask("Choose the integer form","A line through ~(-3,2)~ has gradient ~2/3~. Choose its equation.",form,[2,-3,-12,-3,2],"~2x-3y=-12~",
  "Use ~x-(-3)=x+3~ before clearing fractions.","We have ~y-2=\\frac23(x+3)~. Multiply by 3 to get ~3y-6=2x+6~.",
  "Rearranging gives ~2x-3y=-12~. Substitution gives ~-6-6=-12~.",
  ["~2x-3y=0~","~2x+3y=0~","~2x-3y=-12~","~3x-2y=-13~"]);
ask("An unknown horizontal position","The gradient from ~(-2,5)~ to ~(a,-3)~ is −2. Find a. The model starts with a trial position.",pair,[-2,5,1,-3,0],2,
  "The second x-coordinate in the model is a trial value. Compare the rise with −2 times the run.","The rise is ~-3-5=-8~ and the run is ~a+2~. So ~-8=-2(a+2)~.",
  "Divide by −2 to get ~a+2=4~, hence ~a=2~. The run is non-zero.");
ask("Test for collinearity","The points ~(-4,-2)~, ~(2,1)~ and ~(8,h)~ lie on one straight line. Find h. Move the test point vertically to check your prediction.",form,[1,-2,0,8,1],4,
  "The horizontal steps are equal. Compare the corresponding rises.","From the first point to the second the run is 6 and the rise is 3, giving gradient ~1/2~.",
  "From x equal to 2 to x equal to 8 the run is again 6. Add 3 to the height 1 to obtain ~h=4~.");
ask("Reconstruct two coefficients","The line ~ax+by=12~ meets the axes at ~(-3,0)~ and ~(0,4)~. Find a, then b.",pair,[-3,0,0,4,0],[-4,3],
  "Each intercept makes one term vanish.","Substitute ~(-3,0)~ to get ~-3a=12~, giving ~a=-4~. Then substitute ~(0,4)~ to get ~4b=12~.",
  "Hence ~b=3~ and the original equation is ~-4x+3y=12~.","ordered");

section("Read the units and the limits",undefined,12,[16,17,19,20],
  "Model the volume V in litres after t minutes at a constant rate. The vertical intercept is the starting volume. The gradient is a signed rate in litres per minute. In these experiments the pump runs for up to 12 minutes and stops sooner if the tank empties. There is room for all added water.",
  ["From readings to a rule","A tank holds 40 litres at 2 minutes and 28 litres at 6 minutes. Its rate is ~(28-40)/(6-2)=-3~ litres per minute. Write ~V=-3t+c~. Using ~40=-6+c~ gives ~V=46-3t~. At 12 minutes, 10 litres remain. The predicted emptying time ~46/3~ minutes is beyond this run."]);
ask("Explain a negative gradient","During a run the volume is ~V=42-3t~. Which two statements correctly interpret the coefficients?",tank,[42,-3,2,24],"It starts with 42 litres.|It loses 3 litres each minute.",
  "Set t equal to zero and then compare two times one minute apart.","At ~t=0~, ~V=42~ litres. One minute later the reading is 39 litres.",
  "The change in every minute is −3 litres. The number 42 describes an amount while −3 describes the rate.",
  ["It starts with 42 litres.","It fills at 3 litres per minute.","It loses 3 litres each minute.","The pump runs for 42 minutes."]);
ask("Infer a filling rule","A tank holds 27 litres after 2 minutes and 57 litres after 8 minutes. The rule is ~V=a+bt~. Find a, then b.",tank,[17,5,2,57],[17,5],
  "The first observation is two minutes after the start. Work back to time zero.","The rate is ~b=(57-27)/(8-2)=30/6=5~ litres per minute. At 2 minutes, ~27=a+10~.",
  "So ~a=17~ litres. The rule ~V=17+5t~ also gives 57 litres at 8 minutes.","ordered");
ask("A target level","For ~V=17+5t~, when does the volume reach 52 litres? Enter the time in minutes.",tank,[17,5,3,52],7,
  "The target is a volume. Use it for V on the vertical axis.","Set ~17+5t=52~. The required increase is ~52-17=35~ litres.",
  "At 5 litres per minute this takes ~t=35/5=7~ minutes, within the run.");
ask("Find the last valid time","A tank drains according to ~V=45-6t~. The pump stops when the tank is empty or after 12 minutes, whichever comes first. Find the last valid time in minutes.",tank,[45,-6,9,0],"15/2",
  "Find the horizontal intercept. A negative volume cannot describe this tank.","Setting ~V=0~ gives ~6t=45~, so ~t=45/6=15/2~.",
  "The tank empties at 7.5 minutes, before the 12-minute limit. The model ends there.");
ask("Check the time window","The rule ~V=14+4t~ is used for a 12-minute run. Does the tank reach 70 litres during the run?",tank,[14,4,12,70],"No. The calculation gives 14 minutes.",
  "Find the algebraic solution and compare it with the stopping time.","Solving ~14+4t=70~ gives ~t=56/4=14~. This is later than the end of the run.",
  "The greatest volume reached is ~14+4(12)=62~ litres. The target is outside this experiment.",
  ["Yes, after 12 minutes.","Yes, after 14 minutes.","No. The calculation gives 14 minutes.","No. The volume decreases."]);
ask("Predict a later reading","The readings are 39 litres after 3 minutes and 19 litres after 7 minutes. At the same constant rate, how many litres are in the tank at 9 minutes?",tank,[54,-5,7,0],9,
  "Calculate the change per minute and continue for two more minutes.","The gradient is ~(19-39)/(7-3)=-5~ litres per minute. Starting from the 7-minute reading we have ~V=19-5(t-7)~.",
  "At 9 minutes this gives ~19-5(2)=9~ litres. This is positive and the pump is still running.");

section("Find a common point",undefined,13,[22,23,24,27],
  "At the intersection, the same pair of coordinates satisfies both equations. Equate two expressions for y, substitute a known coordinate or eliminate a variable. A graph helps you judge the signs. Substitute into both original equations to check the exact result.",
  ["Eliminate one coordinate","Find the intersection of ~2x+3y=9~ and ~x-3y=3~. Add the equations to get ~3x=12~, hence ~x=4~. Then ~4-3y=3~ gives ~y=1/3~. The point ~(4,1/3)~ gives ~8+1=9~ and ~4-1=3~."]);
ask("Equate two heights","Find the intersection of ~y=2x-1~ and ~y=8-x~. Enter x, then y.",cross,[2,-1,1,1,1,8],[3,5],
  "At the crossing both expressions have the same value of y.","Set ~2x-1=8-x~. Then ~3x=9~, giving ~x=3~.",
  "Substitute to get ~y=2(3)-1=5~. The other equation gives ~8-3=5~, so the point is ~(3,5)~.","ordered");
ask("Cancel by addition","Solve ~3x+2y=12~ and ~x-2y=-4~ simultaneously. Enter x, then y.",cross,[3,2,12,1,-2,-4],[2,3],
  "The coefficients of y are opposites. Add the complete equations.","Adding gives ~4x=8~, so ~x=2~. The second equation now reads ~2-2y=-4~.",
  "Hence ~-2y=-6~ and ~y=3~. The first equation gives ~6+6=12~.","ordered");
ask("A crossing off the integer grid","Find the exact coordinates where ~x+y=1~ and ~3x-y=-7~ meet. Enter x, then y.",cross,[1,1,1,3,-1,-7],["-3/2","5/2"],
  "Keep the fraction when you find x. Avoid rounding a point read from the graph.","Adding gives ~4x=-6~, hence ~x=-3/2~. From the first equation, ~y=1-(-3/2)=5/2~.",
  "The check is ~3(-3/2)-5/2=-14/2=-7~. The intersection is ~(-3/2,5/2)~.","ordered");
ask("One line is vertical","Find the common point of ~x=-3~ and ~2x-3y=6~. Enter x, then y.",cross,[1,0,-3,2,-3,6],[-3,-4],
  "The vertical line fixes x directly. Substitute its value.","Putting ~x=-3~ into the second equation gives ~-6-3y=6~.",
  "Hence ~-3y=12~, so ~y=-4~. The point ~(-3,-4)~ lies on both lines.","ordered");
ask("Make the coefficients match","Find the intersection of ~2x-y=-5~ and ~x+3y=-1~. Give exact values of x, then y.",cross,[2,-1,-5,1,3,-1],["-16/7","3/7"],
  "Triple the entire first equation to obtain a term in −3y.","Add ~6x-3y=-15~ to ~x+3y=-1~. The result is ~7x=-16~, giving ~x=-16/7~.",
  "From ~y=2x+5~, obtain ~y=-32/7+35/7=3/7~. Check ~x+3y=(-16+9)/7=-1~.","ordered");
ask("A third line through the crossing","The line ~3x-2y=k~ passes through the intersection of ~2x+y=5~ and ~x-y=4~. Find k.",cross,[2,1,5,1,-1,4],11,
  "Find the point common to the two known lines first.","Adding the two known equations gives ~3x=9~, so ~x=3~. Then ~3-y=4~ gives ~y=-1~.",
  "Substitute into the third equation to get ~k=3(3)-2(-1)=11~.");

section("Exit check",undefined,7,[28,29,30],
  "Decide whether you need an equation, a time or a pair of coordinates. Use exact values where possible, and check signs, units and restrictions.",
  ["Check a claimed answer","A student proposes ~(2,-1)~ for the intersection of ~x-y=3~ and ~2x+y=6~. The first equation gives ~2-(-1)=3~, but the second gives ~4-1=3~. One successful check is insufficient. Adding the equations gives ~3x=9~, so the true crossing is ~(3,0)~."]);
ask("Exit · recover the line","The line through ~(-2,2)~ and ~(4,-1)~ has equation ~y=mx+c~. Enter m, then c.",pair,[-2,2,4,-1,0],["-1/2",1],
  "Keep the signed rise and run in the same order.","The gradient is ~(-1-2)/(4+2)=-3/6=-1/2~. From ~-1=(-1/2)(4)+c~ we obtain ~c=1~.",
  "The rule ~y=-x/2+1~ also gives 2 at ~x=-2~.","ordered");
ask("Exit · a fractional minute","A tank contains 60 litres and drains at 8 litres per minute. How many minutes pass before 18 litres remain?",tank,[60,-8,4,18],"21/4",
  "Calculate the amount lost before dividing by the drainage rate.","The rule is ~V=60-8t~. Setting ~V=18~ gives ~8t=42~.",
  "So ~t=42/8=21/4~ minutes. This is 5.25 minutes, before the tank empties at 7.5 minutes.");
ask("Exit · check both lines","The lines ~3x-2y=-7~ and ~2x+y=0~ intersect. Find x, then y.",cross,[3,-2,-7,2,1,0],[-1,2],
  "Express y in terms of x using the second equation.","Since ~y=-2x~, the first equation becomes ~3x-2(-2x)=-7~. Hence ~7x=-7~ and ~x=-1~.",
  "Then ~y=2~. The checks are ~-3-4=-7~ and ~-2+2=0~.","ordered");

export const amStraightLinesDeck=assemble(additionalLessons[12],groups,cards,{model:form,seed:[2,3,12,3,2]},{
  hook:"Two readings tell you how quickly a tank is draining. How can the same line predict the emptying time and tell you when its predictions stop making sense?",
  objective:"Find and use equations of straight lines, interpret gradients and intercepts in context, and calculate the exact intersection of two lines.",
  success:"I can construct a line, explain the units of its gradient and intercept, and verify both coordinates at a crossing.",
  codes:"0606 · 7.1 · Straight-line equations",
  homework:"Design a tank that empties between 8 and 12 minutes. Give two readings that determine its rule. Create a second tank that starts lower and fills so that both volumes agree at 5 minutes. Check both equations.",
  examples,notes:[
    ["Gradient","Use ~m=(y_2-y_1)/(x_2-x_1)~ when ~x_2\\ne x_1~. Reverse both differences together."],
    ["Equation","For a non-vertical line through ~(p,q)~, write ~y-q=m(x-p)~ or ~y=mx+c~ with ~c=q-mp~. A vertical line through the point has equation ~x=p~."],
    ["Axes","Set ~x=0~ to find a y-intercept and ~y=0~ for an x-intercept. A line may miss an axis or coincide with it."],
    ["In context","The gradient has output units per input unit. The vertical intercept gives the model output at zero. State the interval where the rule applies."],
    ["Intersection","Solve both equations simultaneously. Substitute the coordinates into each original equation."]
  ]
});
