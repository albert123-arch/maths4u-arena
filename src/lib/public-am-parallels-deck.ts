import {additionalLessons} from "./public-additional-lessons";
import type {AmParallelsModel} from "./public-am-parallels-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmParallelsModel>();
const family="amLineFamily",turn="amDirectionTurn",build="amConstructLine",bisect="amRightBisector";
const relations=["Distinct parallel lines","The same line","Perpendicular lines","An intersection at another angle"];

section("Separate direction from position",undefined,9,[1,2,4],
  "Two distinct non-vertical lines are parallel when they have equal gradients. Compare the intercepts as well. Equal gradients and equal intercepts describe the same line. Two different vertical lines are parallel even though neither has a finite gradient.",
  ["Three equations, two lines","Write ~3x-2y=4~ as ~y=\\frac32x-2~. The line ~3x-2y=8~ has the same gradient and a different intercept, −4. It is a distinct parallel. Multiplying the first equation by 2 gives ~6x-4y=8~, which describes the first line again."]);
ask("Find a distinct parallel","Which equation describes a line parallel to ~2x-3y=6~ and distinct from it?",family,[2,-3,6,4,-6,-3,0],"~4x-6y=-3~",
  "Check whether the x and y coefficients have been multiplied by the same number. Then check the constant.","The gradient of the given line is ~2/3~. Both choices beginning with ~4x-6y~ have this gradient.",
  "Doubling every term gives ~4x-6y=12~, the original line. The equation ~4x-6y=-3~ changes the intercept and gives a distinct parallel.",
  ["~4x-6y=12~","~3x+2y=6~","~4x-6y=-3~","~2x+3y=6~"]);
ask("A negative scale factor","Classify ~3x+2y=5~ and ~-6x-4y=-10~.",family,[3,2,5,-6,-4,-10,0],relations[1],
  "A negative multiplier changes every sign. Check the right side too.","Multiplying ~3x+2y=5~ throughout by −2 gives ~-6x-4y=-10~.",
  "Every solution of either equation satisfies the other. They describe the same line.",relations);
ask("Compare different forms","The lines ~y=2-\\frac35x~ and ~3x+5y=5~ are parallel. What is their common gradient?",family,[3,5,10,3,5,5,0],"-3/5",
  "Make y the subject in the second equation.","Rearrange ~5y=5-3x~ to get ~y=1-\\frac35x~.",
  "The coefficient of x in both equations is ~-3/5~. The different intercepts 2 and 1 confirm the lines are distinct.");
ask("Choose the coefficient","Find k if ~kx+2y=7~ is parallel to ~3x-2y=5~. The model starts with a trial value of k.",family,[1,2,7,3,-2,5,0],-3,
  "Read the sign of the gradient from each rearranged equation.","The first gradient is ~-k/2~, and the second is ~3/2~. Set ~-k/2=3/2~.",
  "Multiplying by 2 gives ~-k=3~, so ~k=-3~. The intercepts ~7/2~ and ~-5/2~ differ.");
ask("Compare two vertical lines","What is the relationship between ~x=-2~ and ~3x=4~?",family,[1,0,-2,3,0,4,0],relations[0],
  "Solve each equation for its fixed coordinate.","The x-coordinates are −2 and ~4/3~. Each line contains points at every possible height.",
  "The two vertical lines have no common point. They are distinct and parallel.",relations);

section("Explain a right angle",undefined,9,[6,7,8,9],
  "Represent a step by its horizontal run and vertical rise. A quarter turn anticlockwise sends a run of a and rise of b to a run of −b and rise of a. When both are non-zero the gradients are ~b/a~ and ~-a/b~. Their product is −1.",
  ["Use a step instead of a rule to memorise","A step of 5 right and 2 down has gradient ~-2/5~. A quarter turn anticlockwise gives 2 right and 5 up, so the new gradient is ~5/2~. The gradients multiply to −1. A horizontal step turns into a vertical step, which must be treated separately."]);
ask("Turn a step anticlockwise","A step goes 4 units right and 3 units up. Turn it 90° anticlockwise about its start. Enter the new signed run, then the new signed rise.",turn,[4,3,1],[-3,4],
  "A rightward move becomes upward. An upward move becomes leftward.","The 4 units to the right become 4 units up. The 3 units up become 3 units to the left.",
  "The signed changes are −3 and 4, giving gradient ~-4/3~.","ordered");
ask("Change both sign and size","What is the gradient of a line perpendicular to a line of gradient ~-3/5~?",turn,[5,-3,1],"5/3",
  "Take the reciprocal and change the sign. Check the product.","The reciprocal is ~-5/3~. Changing its sign gives ~5/3~.",
  "The product ~(-3/5)(5/3)=-1~ confirms the right angle.");
ask("Test two equations","Classify the lines ~3x+4y=6~ and ~4x-3y=1~.",family,[3,4,6,4,-3,1,0],relations[2],
  "Calculate both gradients with their signs before multiplying.","The gradients are ~-3/4~ and ~4/3~. Their product is ~(-3/4)(4/3)=-1~.",
  "Both gradients are finite and the product is −1, so the lines are perpendicular.",relations);
ask("When the product test cannot be used","Which line is perpendicular to ~y=7~ and passes through ~(-3,4)~?",turn,[4,0,1],"~x=-3~",
  "The given line is horizontal. Turn a horizontal step through a right angle.","A horizontal line has gradient zero. Its perpendicular is vertical and cannot be written with a finite gradient.",
  "The vertical line through ~(-3,4)~ fixes the x-coordinate at −3. Its equation is ~x=-3~.",
  ["~y=4~","~x=4~","~y=-3~","~x=-3~"]);
ask("Recover an unknown gradient","The lines ~y=kx+2~ and ~2x-3y=4~ are perpendicular. Find k.",turn,[3,2,1],"-3/2",
  "Read the gradient of the second line before writing the product equation.","From ~y=\\frac23x-\\frac43~ the gradient is ~2/3~. We need ~k(2/3)=-1~.",
  "Divide by ~2/3~ to get ~k=-3/2~. The step of 3 right and 2 up turns to 2 left and 3 up.");

section("Draw a parallel through a point",undefined,10,[11,12,14],
  "Keep the gradient and use the new point to find the intercept. For a line in the form ~Ax+By=C~, you can keep A and B and evaluate the left side at the point. Check whether your new equation is distinct from the given line.",
  ["Choose the shortest calculation","Find the parallel to ~4x-3y=2~ through ~(1,-2)~. Keep ~4x-3y~ and substitute the point. The new constant is ~4(1)-3(-2)=10~. Thus ~4x-3y=10~. The gradient remains ~4/3~ while the constant changes."]);
ask("Use an intercept","A line parallel to ~y=3x-4~ passes through ~(-2,5)~. Find its y-intercept.",build,[3,-1,4,-2,5,0],11,
  "Substitute into ~y=3x+c~. The gradient stays at 3.","Using the point gives ~5=3(-2)+c~, so ~5=-6+c~.",
  "Therefore ~c=11~. The new equation ~y=3x+11~ has the required gradient.");
ask("Keep the left side","The line ~2x+5y=k~ passes through ~(4,-3)~ and is parallel to ~2x+5y=7~. Find k.",build,[2,5,7,4,-3,0],-7,
  "Substitute both signed coordinates directly.","We have ~k=2(4)+5(-3)=8-15=-7~.",
  "Thus ~2x+5y=-7~. The constants differ, so these are distinct lines.");
ask("An impossible request","A student asks for a distinct parallel to ~y=-2x+1~ through ~(3,-5)~. Which conclusion is correct?",build,[2,1,1,3,-5,0],"The only line of that gradient is the given line.",
  "Check whether the point is already on the given line.","At ~x=3~ the given line has ~y=-6+1=-5~. It already contains the point.",
  "A line of gradient −2 through the point must have ~c=-5+6=1~. There is no distinct parallel through that point.",
  ["There are two distinct parallels.","The only line of that gradient is the given line.","A vertical parallel is possible.","The new intercept is −11."]);
ask("Combine two constructions","A is ~(-4,-1)~ and B is ~(2,2)~. The parallel to AB through ~(4,-3)~ crosses the x-axis at C. Find the x-coordinate of C.",build,[1,-2,-2,4,-3,0],10,
  "Find the gradient of AB and use the point on the new line. At C the height is zero.","The gradient is ~3/6=1/2~. The new equation is ~y+3=\\frac12(x-4)~, giving ~y=x/2-5~.",
  "Put ~y=0~ to obtain ~x/2=5~, so ~C=(10,0)~.");
ask("Preserve a vertical direction","Find the equation of the parallel to ~x=3~ through ~(-5,3)~.",build,[1,0,3,-5,3,0],"~x=-5~",
  "The given line has constant x, regardless of the y-coordinate.","Every vertical line has an equation of the form ~x=k~.",
  "The point fixes ~k=-5~, so ~x=-5~. Its horizontal separation from the original line is 8.",
  ["~x=3~","~y=3~","~x=-5~","~y=-5~"]);

section("Draw a perpendicular through a point",undefined,10,[16,17,18,20],
  "First find the required direction. Then use the specified point to fix the line. For non-zero gradient m the perpendicular gradient is ~-1/m~. A horizontal line and a vertical line form a right angle without a gradient product.",
  ["A point outside the line","Find the perpendicular to ~y=\\frac23x-1~ through ~(2,5)~. The new gradient is ~-3/2~. Use ~y-5=-\\frac32(x-2)~ to obtain ~y=-\\frac32x+8~. The gradient product is −1 and substituting 2 gives 5."]);
ask("Find both parameters","The line ~y=mx+c~ is perpendicular to ~y=-4x+5~ and passes through ~(4,-2)~. Enter m, then c.",build,[4,1,5,4,-2,1],["1/4",-3],
  "The perpendicular gradient is positive. Use the given point to find the intercept.","The new gradient is ~m=-1/(-4)=1/4~. Substitution gives ~-2=(1/4)(4)+c~.",
  "Hence ~c=-3~. The line ~y=x/4-3~ satisfies both conditions.","ordered");
ask("Find a new constant","The perpendicular to ~3x+2y=9~ through ~(-1,4)~ is written as ~2x-3y=k~. Find k.",build,[3,2,9,-1,4,1],-14,
  "Check the gradient first, then use the coordinates in the new equation.","The gradients are ~-3/2~ and ~2/3~, with product −1. The new direction is correct.",
  "Substitute to obtain ~k=2(-1)-3(4)=-14~. The equation is ~2x-3y=-14~.");
ask("Drop a line to a horizontal road","On a map, a road lies on ~y=-3~. A path runs from ~(5,2)~ to the road at a right angle. Enter the x and y coordinates of the meeting point.",build,[0,1,-3,5,2,1],[5,-3],
  "Which coordinate stays fixed along the path?","The path must be vertical, so its equation is ~x=5~.",
  "The road fixes ~y=-3~. Their intersection is ~(5,-3)~.","ordered");
ask("A vertical boundary","Which line passes through ~(-2,3)~ and meets ~x=4~ at a right angle?",build,[1,0,4,-2,3,1],"~y=3~",
  "The required line is horizontal. Its y-coordinate stays fixed.","The line ~x=4~ is vertical. A perpendicular is horizontal, so ~y~ must equal the height of the point.",
  "The required equation is ~y=3~. It meets the boundary at ~(4,3)~.",
  ["~x=-2~","~y=-2~","~x=3~","~y=3~"]);
ask("Find the foot of a perpendicular","The perpendicular from ~P=(4,0)~ meets ~2x-y=1~ at F. Find the exact coordinates of F, x first.",build,[2,-1,1,4,0,1],["6/5","7/5"],
  "F is where the perpendicular meets the given line. Find an equation for each line.","The given gradient is 2, so the perpendicular has equation ~y=-(x-4)/2~. Set ~2x-1=-x/2+2~.",
  "Then ~5x=6~, giving ~x=6/5~. Substitution into ~y=2x-1~ gives ~y=7/5~. Both lines contain this point.","ordered");

section("Bisect a segment and connect the ideas",undefined,15,[21,22,24,26],
  "A perpendicular bisector crosses a segment at its midpoint at a right angle. It is the set of points equally far from the two endpoints. In the experiment, F is the crossing on AB and P moves along the perpendicular. Compare the squared distances to avoid rounding.",
  ["Build a perpendicular bisector","Let A be ~(-3,1)~ and B be ~(5,5)~. Averaging the coordinates gives the midpoint ~(1,3)~. The gradient of AB is ~4/8=1/2~, so the perpendicular gradient is −2. Through the midpoint the equation is ~y-3=-2(x-1)~, or ~y=-2x+5~. Each point on this line is equally far from A and B."]);
ask("Choose the crossing point","A is ~(-2,-1)~ and B is ~(6,3)~. Where must the perpendicular bisector cross AB? Enter x, then y.",bisect,[-2,-1,6,3,1,2],[2,1],
  "The model starts a quarter of the way along AB. Find the point halfway along it.","Average the x-coordinates to get ~(-2+6)/2=2~. Average the y-coordinates to get ~(-1+3)/2=1~.",
  "The crossing must be the midpoint ~(2,1)~. The changes from A to this point and from this point to B are both 4 right and 2 up.","ordered");
ask("Use both conditions","The perpendicular bisector of the segment joining ~(-2,-1)~ and ~(6,3)~ is ~y=mx+c~. Enter m, then c.",bisect,[-2,-1,6,3,2,1],[-2,5],
  "Average the coordinates for a point and use the negative reciprocal for the direction.","The midpoint is ~(2,1)~. The segment has gradient ~4/8=1/2~, giving ~m=-2~ for the bisector.",
  "The equation is ~y-1=-2(x-2)~, so ~y=-2x+5~. The intercept is 5.","ordered");
ask("Bisect a horizontal segment","Which line bisects the segment joining ~(-4,2)~ and ~(2,2)~ at right angles?",bisect,[-4,2,2,2,2,-2],"~x=-1~",
  "Locate the midpoint before choosing the vertical line.","The common height 2 makes the segment horizontal. Its midpoint is ~((-4+2)/2,2)=(-1,2)~.",
  "A perpendicular is vertical, so the required equation is ~x=-1~.",
  ["~y=2~","~x=1~","~x=-1~","~y=-1~"]);
ask("Is the right angle enough?","A is ~(-3,-1)~ and B is ~(5,3)~. A student claims that ~y=-2x-2~ is their perpendicular bisector. Which conclusion is correct?",bisect,[-3,-1,5,3,1,1],"It is perpendicular but misses the midpoint.",
  "Check the angle and the midpoint separately. Try sliding F to the midpoint.","The gradient of AB is ~4/8=1/2~. Its product with −2 is −1. The midpoint of AB is ~(1,1)~.",
  "At ~x=1~ the proposed line gives ~y=-4~, which differs from 1. It is perpendicular but misses the midpoint.",
  ["It is the perpendicular bisector.","It is parallel to AB.","It is perpendicular but misses the midpoint.","It passes through the midpoint at another angle."]);
ask("Locate a point on the y-axis","A point on the y-axis is equally far from ~(-2,2)~ and ~(4,-2)~. Find its y-coordinate.",bisect,[-2,2,4,-2,2,-1],"-3/2",
  "The point is on the perpendicular bisector. Find where this line meets the y-axis.","The midpoint is ~(1,0)~ and the segment gradient is ~-4/6=-2/3~. The bisector is ~y=\\frac32(x-1)~.",
  "Putting ~x=0~ gives ~y=-3/2~. The squared distances are ~4+49/4=65/4~ and ~16+1/4=65/4~.");
ask("Place a signal mast","Two receivers are at ~(-4,-2)~ and ~(0,6)~. A mast must stand on ~y=x-2~ at equal distances from the receivers. Find the mast coordinates, x first.",bisect,[-4,-2,0,6,2,-2],[2,0],
  "Equal distances give one line. The permitted locations give another. Find the intersection.","The joining segment has midpoint ~(-2,2)~ and gradient 2. Its perpendicular bisector is ~y-2=-(x+2)/2~, so ~y=1-x/2~.",
  "Set ~x-2=1-x/2~. This gives ~x=2~ and ~y=0~. Both squared distances are 40.","ordered");
ask("Continue a square","A square has consecutive vertices ~A=(-3,-2)~, ~B=(1,0)~ and C. At B the path turns 90° anticlockwise. Find the coordinates of C, x first.",turn,[4,2,1],[-1,4],
  "A square needs a right angle and equal side lengths. Turn the entire step AB, then start that step from B.","From A to B the signed step is ~(4,2)~. A quarter turn anticlockwise gives ~(-2,4)~ without changing its length.",
  "Starting at B gives ~C=(1-2,0+4)=(-1,4)~. Both squared side lengths are 20.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "First decide whether the gradient stays the same or changes to its negative reciprocal. Then identify a point that the required line must contain. For a perpendicular bisector, use the midpoint.",
  ["Test a proposed equation","Does ~y=-3x+7~ pass through ~(2,1)~ perpendicular to ~y=x/3+4~? Substitution gives ~-3(2)+7=1~ and the gradients multiply to ~(-3)(1/3)=-1~. Both checks pass."]);
ask("Exit · choose the parameter","The lines ~kx-3y=1~ and ~2x-y=3~ are parallel. Find k. The first coefficient in the experiment is a trial value.",family,[2,-3,1,2,-1,3,0],6,
  "Compare the coefficients of x after making y the subject.","The first line has gradient ~k/3~ and the second has gradient 2. Equate these to obtain ~k/3=2~.",
  "Therefore ~k=6~. The intercepts are ~-1/3~ and −3, so the lines are distinct.");
ask("Exit · perpendicular intercept","A line passes through ~(-3,4)~ and is perpendicular to ~y=3x+2~. Find its y-intercept.",build,[3,-1,-2,-3,4,1],3,
  "The perpendicular gradient is ~-1/3~. Substitute the point into the new line.","Write ~y=-x/3+c~. At the given point, ~4=-(-3)/3+c=1+c~.",
  "Thus ~c=3~. The equation ~y=-x/3+3~ has the required direction and position.");
ask("Exit · cross the x-axis","The perpendicular bisector of the segment from ~(-5,2)~ to ~(1,6)~ crosses the x-axis. Find the exact x-coordinate of this crossing.",bisect,[-5,2,1,6,2,-1],"2/3",
  "Use the midpoint and the perpendicular gradient. Set y equal to zero only after finding the line.","The midpoint is ~(-2,4)~. The segment has gradient ~4/6=2/3~, so the bisector satisfies ~y-4=-\\frac32(x+2)~.",
  "Rearrange to ~y=-3x/2+1~. Setting ~y=0~ gives ~3x/2=1~, hence ~x=2/3~.");

export const amParallelsDeck=assemble(additionalLessons[13],groups,cards,{model:family,seed:[3,-2,4,3,-2,8,0]},{
  hook:"A mast must stand on a straight track and be equally far from two receivers. Which second line will locate it?",
  objective:"Recognise and construct parallel and perpendicular lines, including vertical cases, and use a perpendicular bisector to solve a location problem.",
  success:"I can explain a right angle using a turned step, check a line through a point and combine direction with a midpoint.",
  codes:"0606 · 7.2 · Parallel and perpendicular lines",
  homework:"Choose two points with different x and y coordinates. Construct their perpendicular bisector and find a point on it away from the midpoint. Verify equal squared distances. Then draw a parallel to the bisector through the first endpoint.",
  examples,notes:[
    ["Parallel lines","Distinct non-vertical parallels have equal gradients and different intercepts. Two vertical lines with different fixed x-coordinates are parallel."],
    ["Right angles","For finite non-zero gradients, ~m_1m_2=-1~ means the lines are perpendicular. Horizontal and vertical lines are perpendicular to each other."],
    ["Quarter turn","A signed step ~(a,b)~ becomes ~(-b,a)~ after a quarter turn anticlockwise. Its length is unchanged."],
    ["Through a point","With finite gradient m, use ~y-q=m(x-p)~ through ~(p,q)~. For a vertical line use ~x=p~."],
    ["Perpendicular bisector","Use the midpoint of a non-zero segment and the perpendicular direction. A point P on the bisector satisfies ~PA^2=PB^2~."]
  ]
});
