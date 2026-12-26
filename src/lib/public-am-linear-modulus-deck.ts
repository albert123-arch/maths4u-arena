import {additionalLessons} from "./public-additional-lessons";
import type {AmLinearModulusModel} from "./public-am-linear-modulus-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmLinearModulusModel>();
const fold="amFoldLine",level="amLevelCuts",line="amLineCuts",twin="amTwinCuts";
const at=(a:number,b:number,t:number)=>[a,b,t,0];
const cut=(a:number,b:number,c:number,d:number)=>[a,b,c,d,0];

section("Fold a line at the x-axis",undefined,9,[1,2,4],
  "Start with ~U=ax+b~. Make a table of x, U and ~|U|~. For ~U\\ge0~ keep the point. For ~U<0~ reflect it in the x-axis, keeping x fixed. Plot the zero exactly and join points on each side with straight segments. A non-horizontal line becomes a V.",
  ["Which part moves?","For ~U=2x+2~, take ~x=-3,-1,1~. The signed heights are ~-4,0,4~. The heights of ~y=|2x+2|~ are ~4,0,4~. The point ~(-3,-4)~ moves to ~(-3,4)~ while ~(-1,0)~ and ~(1,4)~ stay fixed. The two arms meet at ~(-1,0)~."]);
ask("A point below the axis","At ~x=-1~, find the height on ~y=3x-5~, then the height on ~y=|3x-5|~.",fold,at(3,-5,-1),[-8,8],
  "Calculate the signed value before taking its distance from zero.","The line has height ~3(-1)-5=-8~. Keep the input at ~-1~.",
  "Reflect the point in the x-axis. The new height is ~|-8|=8~.","ordered");
ask("Place the corner accurately","Sketch ~y=|4-3x|~. Give the x-coordinate of its vertex, then its y-intercept.",fold,at(-3,4,1),["4/3",4],
  "The two arms meet where the expression inside the bars vanishes.","Solve ~4-3x=0~ to put the vertex at ~(4/3,0)~.",
  "At ~x=0~ the height is ~|4|=4~. The graph falls from ~(0,4)~ to the vertex and rises to ~(8/3,4)~.","ordered");
ask("Two gradients","For ~y=|-2x-5|~, give the gradient to the left of the vertex, then the gradient to the right.",fold,at(-2,-5,-2.5),[-2,2],
  "Find which side of the zero gives negative heights on the original line.","The zero is at ~x=-5/2~. To its left, ~-2x-5>0~, so the gradient stays at ~-2~.",
  "To its right, ~y=-(-2x-5)=2x+5~, giving gradient 2.","ordered");
ask("Read a horizontal cut","Draw ~y=|2x-3|~ using the vertex and points on both arms. Select all the inputs where the graph meets ~y=5~.",fold,at(2,-3,1.5),"-1|4",
  "A signed height of either 5 or −5 will put a point on the cut.","The vertex is ~(3/2,0)~. At ~x=-1~ the signed height is ~-5~ and at ~x=4~ it is 5.",
  "Both points have height 5 after reflection. Each arm is straight with non-zero gradient, so there are no more intersections.",["-4","-1","1","4"]);
ask("Recover the hidden line","A graph ~y=|ax+b|~ has vertex ~(-2,0)~ and passes through ~(0,6)~. Given ~a>0~, find a, then b.",fold,at(1,2,-2),[3,6],
  "Write an equation for the zero. Use the sign of a to decide the sign of b.","The vertex gives ~-2a+b=0~, so ~b=2a>0~.",
  "The intercept gives ~|b|=6~. Hence ~b=6~ and ~a=3~. Try these values in the model.","ordered");

section("Solve at a fixed height",undefined,11,[6,7,9,10],
  "Isolate the modulus. If ~h>0~, solve ~U=h~ and ~U=-h~. For ~h=0~ just solve ~U=0~. A negative height is impossible. For ~a\\ne0~, compare your roots with the two arms of ~y=|ax+b|~ and check their midpoint against the vertex.",
  ["Move the height before splitting","Solve ~2|3x+1|-5=9~. Add 5, then divide by 2 to get ~|3x+1|=7~. The two equations ~3x+1=7~ and ~3x+1=-7~ give ~x=2~ and ~x=-8/3~. Their midpoint is ~-1/3~, the x-coordinate of the vertex."]);
ask("Symmetric solutions","Solve ~|3x-2|=8~. Give both exact values of x.",level,at(3,-2,8),[-2,"10/3"],
  "Which two numbers have magnitude 8?","For ~3x-2=8~, adding 2 gives ~3x=10~, so ~x=10/3~.",
  "For ~3x-2=-8~, we have ~3x=-6~, so ~x=-2~. The signed values are 8 and −8 as required.");
ask("A negative coefficient","Find the x-coordinates of the intersections of ~y=|7-4x|~ and ~y=3~.",level,at(-4,7,3),[1,"5/2"],
  "Set the signed expression equal to each of 3 and −3.","From ~7-4x=3~ we get ~-4x=-4~ and ~x=1~.",
  "From ~7-4x=-3~ we get ~-4x=-10~ and ~x=5/2~. The points are ~(1,3)~ and ~(5/2,3)~.");
ask("One meeting point","Solve ~5|2x+7|+4=4~.",level,at(2,7,0),"-7/2",
  "Subtract 4 from both sides.","Division by 5 gives ~|2x+7|=0~. The only real number with modulus zero is zero.",
  "Solve ~2x+7=0~ to get ~x=-7/2~. Both arms give this same vertex.");
ask("An impossible height","How many real solutions does ~3|x-4|+8=2~ have?",level,at(1,-4,-2),0,
  "Compare the smallest possible left side with 2.","Subtract 8 and divide by 3 to obtain ~|x-4|=-2~.",
  "No modulus is negative. The line ~y=-2~ lies below the whole V, so there are zero intersections.");
ask("A sensor on a rail","A sensor starts at position −5 cm on a straight rail and moves at 2 cm/s in the positive direction. At which times ~t\\ge0~ is it exactly 3 cm from the origin? Give both times in seconds.",level,at(2,-5,3),[1,4],
  "Its position can be negative. Its distance from the origin is the modulus of that position.","The position after t seconds is ~2t-5~ cm. Set ~|2t-5|=3~. Position ~-3~ gives ~2t=2~.",
  "Position ~3~ gives ~2t=8~. Both times, 1 s and 4 s, are possible. Read the model's horizontal axis as time.");

section("Check a moving right side",undefined,12,[11,13,14,16],
  "For ~|U|=V~, draw ~y=|U|~ and ~y=V~ on the same axes. Intersections are possible only where ~V\\ge0~. Algebraically, solve ~U=V~ and ~U=-V~. Keep only candidates that satisfy the original equation. Squaring gives the same two cases because ~U^2-V^2=(U-V)(U+V)~.",
  ["Why squaring needs a check","Solve ~|x+3|=2x~. Squaring and factoring gives ~(3-x)(3x+3)=0~. The candidates are ~3~ and ~-1~. At 3 both sides equal 6. At ~-1~ the left side is 2 and the right side is ~-2~. Only ~x=3~ works."]);
ask("Two arms, two crossings","Solve ~|2x-3|=x+1~. Check the heights on paper and enter both x-values.",line,cut(2,-3,1,1),["2/3",4],
  "Below ~x=-1~ the right side is negative. Check both cases above that boundary.","From ~2x-3=x+1~, we get ~x=4~ with height 5.",
  "From ~2x-3=-x-1~, we get ~3x=2~, giving ~x=2/3~ with height ~5/3~. Both heights are positive.");
ask("The falling line","Find both solutions to ~|3x+1|=5-x~.",line,cut(3,1,-1,5),[-3,1],
  "Negating the right side changes both terms.","From ~3x+1=5-x~ we obtain ~4x=4~, so ~x=1~. Both sides equal 4.",
  "From ~3x+1=x-5~ we obtain ~2x=-6~, so ~x=-3~. Both sides equal 8.");
ask("Audit a squared equation","Solving ~|x-1|=2x-5~ by squaring produces candidates 2 and 4. Which value solves the original equation?",line,cut(1,-1,2,-5),4,
  "Compare the signs of the original right-hand values.","The right side requires ~x\\ge5/2~. Substituting 2 would give ~1=-1~, so reject it.",
  "At ~x=4~, both sides are 3. The graph has just one intersection, at ~(4,3)~.");
ask("Parallel to one arm","Find the number of solutions of ~|x+2|=x-1~.",line,cut(1,2,1,-1),0,
  "If the equation holds then ~x\\ge1~. Which arm applies throughout this region?","For ~x\\ge1~, the expression ~x+2~ is positive, so the equation becomes ~x+2=x-1~, a contradiction.",
  "The other case would give ~x=-1/2~, where ~x-1=-3/2~. There are no solutions.");
ask("Count the vertex once","Solve ~|3x-6|=x-2~. Give each distinct solution once.",line,cut(3,-6,1,-2),2,
  "Try factoring out 3 from the expression inside the bars.","The right side forces ~x\\ge2~. Here ~|3x-6|=3(x-2)~, so ~2(x-2)=0~.",
  "The solution ~x=2~ gives zero on both sides. The second sign case leads to the same point.");
ask("Read then refine","Plot ~y=|4x+3|~ and ~y=4-2x~. Read the two x-coordinates to one decimal place on paper, then enter their exact values.",line,cut(4,3,-2,4),["-7/2","1/6"],
  "Use the vertex at ~x=-3/4~ and the intercepts of the dashed line. Write a linear equation on each arm.","The graph suggests ~-3.5~ and ~0.2~. On the left, ~-4x-3=4-2x~ gives ~x=-7/2~ at height 11.",
  "On the right, ~4x+3=4-2x~ gives ~x=1/6~ at height ~11/3~. Both points lie on the correct arms.");

section("Compare two moduli",undefined,10,[17,18,20,21],
  "For ~|U|=|V|~, the signed values may be equal or opposite. Solve ~U=V~ and ~U=-V~. Both sides are non-negative, so squaring is reversible. On a graph, compare two reflected lines. A shared vertex counts once.",
  ["When both signs are negative","For ~|3x-5|=|2x-4|~, equal values give ~x=1~, where both signed values are ~-2~. Opposite values give ~3x-5=-2x+4~, so ~x=9/5~. Here the signed values are ~2/5~ and ~-2/5~. Both inputs work."]);
ask("Equal or opposite","Solve ~|2x-1|=|x+4|~.",twin,cut(2,-1,1,4),[-1,5],
  "Start with the signed expressions equal. Then negate everything in the second expression.","From ~2x-1=x+4~ we get ~x=5~, where the common magnitude is 9.",
  "From ~2x-1=-x-4~ we get ~3x=-3~, so ~x=-1~, where the common magnitude is 3.");
ask("A meeting place","Two markers are at −6 and 4 on a number line. Find the coordinate x of a point equally far from both markers. Use a modulus equation.",twin,cut(1,6,1,-4),-1,
  "The distance from x to a marker at p is ~|x-p|~.","Solve ~|x+6|=|x-4|~. The equation ~x+6=x-4~ is impossible.",
  "The other case is ~x+6=-x+4~, giving ~x=-1~. Both distances are 5, as expected at the midpoint.");
ask("A factorisation check","Select every equation that is equivalent to ~|3x+2|=|x-4|~ for real x.",twin,cut(3,2,1,-4),"~(3x+2)^2=(x-4)^2~|~(2x+6)(4x-2)=0~",
  "Squaring is reversible here. Use the difference of squares to see all the roots.","Both magnitudes are non-negative, so equality of their squares is sufficient and necessary.",
  "The difference of the signed expressions is ~2x+6~ and their sum is ~4x-2~. Their product is zero. Either single factor alone misses one root.",
  ["~(3x+2)^2=(x-4)^2~","~2x+6=0~","~(2x+6)(4x-2)=0~","~4x-2=0~"]);
ask("The second slope is negative","Find both x-coordinates where ~y=|3x-7|~ meets ~y=|2-2x|~.",twin,cut(3,-7,-2,2),["9/5",5],
  "The opposite of ~2-2x~ is ~2x-2~.","The equal case gives ~3x-7=2-2x~, so ~x=9/5~. Both signed heights are ~-8/5~.",
  "The opposite case gives ~3x-7=2x-2~, so ~x=5~. The heights before reflection are 8 and −8.");
ask("Replace one line by a V","First solve ~|x-1|=2x-5~. Now put bars around the right side as well. Which extra solution does ~|x-1|=|2x-5|~ have?",twin,cut(1,-1,2,-5),2,
  "Decide which candidate was previously rejected for its negative right side.","The equations ~x-1=2x-5~ and ~x-1=-2x+5~ give 4 and 2. Only 4 worked before.",
  "At 2 the signed right side is ~-1~. Reflection changes its height to 1, exactly ~|2-1|~. This adds ~x=2~.");

section("Count points and shared arms",undefined,11,[22,24,27],
  "A case may simplify to an identity such as ~0=0~ or a contradiction such as ~0=5~. If ~U=V~ holds everywhere, ~|U|=V~ still needs ~V\\ge0~. In contrast, if one signed expression is always the negative of the other, their moduli agree everywhere.",
  ["A shared arm","For ~|3x+6|=3x+6~, the right side is non-negative when ~x\\ge-2~. Throughout that region the bars leave it unchanged. Below ~-2~ the right side is negative. The whole right arm, including its endpoint, gives solutions."]);
ask("Find the whole set","Which set solves ~|2x-4|=2x-4~?",line,cut(2,-4,2,-4),"~x\\ge2~",
  "A number equals its magnitude precisely when it is non-negative.","The right side must satisfy ~2x-4\\ge0~, giving ~x\\ge2~.",
  "Every such x works since the bars leave the value unchanged. At ~x=2~ both sides are zero.",["~x=2~","~x>2~","~x\\ge2~","Every real x"]);
ask("An arm to the left","Give the solution set of ~|2x+6|=-2x-6~.",line,cut(2,6,-2,-6),"~x\\le-3~",
  "The right side is the negative of the signed expression. When is it non-negative?","Solve ~-2x-6\\ge0~. Dividing by −2 reverses the inequality, giving ~x\\le-3~.",
  "For all these x, ~2x+6\\le0~, so the modulus takes the opposite sign. Equality holds on the entire left arm.",["~x\\ge-3~","~x<-3~","~x\\le-3~","~x=-3~"]);
ask("Two identical graphs","For which x is ~|3x+2|=|-3x-2|~ true?",twin,cut(3,2,-3,-2),"Every real x",
  "Factor −1 out of the entire second expression.","Since ~-3x-2=-(3x+2)~, the two expressions always have opposite values or are both zero.",
  "For every real number u, ~|-u|=|u|~. The two graphs coincide for every real x.",["Only ~x=-2/3~","~x\\ge-2/3~","Every real x","No real x"]);
ask("Fix the gap","A horizontal line ~y=h~ cuts ~y=|2x-6|~ at two points 7 units apart. Find h.",level,at(2,-6,4),7,
  "The horizontal distance from the vertex to each point is half the gap.","The vertex is at ~x=3~. The intersections have x-coordinates ~3-h/2~ and ~3+h/2~.",
  "The gap is ~(3+h/2)-(3-h/2)=h~. Hence ~h=7~. The points lie at ~x=-1/2~ and ~x=13/2~.");
ask("Move the line through the corner","The line ~y=x+k~ passes through the vertex of ~y=|2x+4|~. Find k, then the number of distinct intersections.",line,cut(2,4,1,0),[2,1],
  "Substitute the vertex in the equation of the line, then test each arm.","The vertex is ~(-2,0)~, so ~0=-2+k~ gives ~k=2~.",
  "The line becomes ~y=x+2~. Both ~2(x+2)=x+2~ and ~-2(x+2)=x+2~ give ~x=-2~. There is one intersection.","ordered");
ask("Predict before sliding","For which real values of k does ~|2x|=x+k~ have two distinct real roots?",line,cut(2,0,1,1),"~k>0~",
  "Solve separately for ~x\\ge0~ and ~x\\le0~. Each formula needs to lie on its own arm.","On the right ~2x=x+k~ gives ~x=k~, valid for ~k\\ge0~. On the left ~-2x=x+k~ gives ~x=-k/3~, also requiring ~k\\ge0~.",
  "At ~k=0~ the roots merge. Only ~k>0~ gives two distinct intersections. Move the model's constant d to test k.",["~k<0~","~k\\ge0~","~k>0~","All real k"]);

section("Exit check",undefined,7,[28,29,30],
  "Choose the right sign cases, give exact values and justify any exclusions. Use the graph for a final check. Record the common height at each solution.",
  ["Choose a method","To solve ~|2x+1|+3=4-x~, isolate ~|2x+1|=1-x~. The right side requires ~x\\le1~. The two cases give ~2x+1=1-x~ or ~2x+1=x-1~, hence ~x=0~ or ~x=-2~. The original sides agree at 4 and 6 respectively."]);
ask("Exit · isolate the magnitude","Solve ~7-3|2x-1|=-8~.",level,at(2,-1,5),[-2,3],
  "Subtract 7 before dividing by −3.","We get ~-3|2x-1|=-15~, hence ~|2x-1|=5~.",
  "Solve ~2x-1=-5~ and ~2x-1=5~ to obtain ~x=-2~ and ~x=3~. Both give ~7-3(5)=-8~.");
ask("Exit · reject a candidate","Solve ~|3x-2|=4-5x~.",line,cut(3,-2,-5,4),"3/4",
  "The right side is non-negative only for ~x\\le4/5~.","The equal case gives ~8x=6~, or ~x=3/4~. The opposite case gives ~3x-2=5x-4~, or ~x=1~.",
  "At 1 the right side is ~-1~, so reject it. At ~3/4~ both sides are ~1/4~.");
ask("Exit · two moving points","At time t seconds two points have positions ~4t-7~ and ~2-t~ metres on a straight track. During ~0\\le t\\le4~, when are they equally far from the origin? Give both exact times in seconds.",twin,cut(4,-7,-1,2),["5/3","9/5"],
  "Equal distances allow the points to coincide or to be on opposite sides of zero.","Solve ~|4t-7|=|2-t|~. Equal positions give ~5t=9~, so ~t=9/5~. Both points are then at ~1/5~ m.",
  "Opposite positions give ~4t-7=t-2~, hence ~t=5/3~. The positions are ~-1/3~ and ~1/3~ m. Both times are in the given interval.");

export const amLinearModulusDeck=assemble(additionalLessons[19],groups,cards,{model:fold,seed:at(2,2,-1)},{
  hook:"A moving point passes through the origin. Its position keeps increasing, yet its distance first falls and then rises. What will its graph look like?",
  objective:"Sketch a linear modulus graph, solve equations with a fixed height, a line or a second modulus and check the solutions in the original equation.",
  success:"I can place the vertex accurately, explain both sign cases and decide whether the answer consists of points, a shared arm, every input or no input.",
  codes:"0606 · 4.1 · Linear modulus equations",
  homework:"Sketch ~y=|3x-6|~. Solve ~|3x-6|=x-4~ and ~|3x-6|=|x-4|~. Mark the points on your sketch and explain exactly how the second pair of bars changes the answer.",
  examples,notes:[
    ["Reflect","For ~y=|ax+b|~ with ~a\\ne0~, the vertex is ~(-b/a,0)~. Reflect only points below the x-axis."],
    ["Fixed height","For ~h>0~, solve ~U=h~ and ~U=-h~. At height zero solve only ~U=0~. No negative height is possible."],
    ["Sloping line","For ~|U|=V~, require ~V\\ge0~ and solve ~U=V~ or ~U=-V~. Substitute into the original equation."],
    ["Two moduli","For ~|U|=|V|~, either sign of V is allowed. Solve ~(U-V)(U+V)=0~."],
    ["Count carefully","Count a common vertex once. For a shared arm, include the endpoint and give the complete interval of solutions."]
  ]
});
