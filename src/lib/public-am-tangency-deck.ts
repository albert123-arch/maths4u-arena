import {additionalLessons} from "./public-additional-lessons";
import type {AmTangencyModel} from "./public-am-tangency-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmTangencyModel>();
const meet="amMeet",parallel="amParallel",pivot="amPivot",order="ordered";
const pair=(a:number,b:number,c:number,m:number,k:number)=>[Number(a<0),b,c,m,k,Math.abs(a),0];
const slide=(a:1|-1,b:number,c:number,m:number,k:number)=>[Number(a<0),b,c,m,k,0];
const turn=(a:1|-1,b:number,c:number,m:number,p:number,q:number)=>[Number(a<0),b,c,m,p,q,0];

section("Compare two heights",undefined,9,[1,2,4],
  "At an intersection, both graphs have the same height at the same input. Subtract the line from the curve and look for zeros of the difference.",
  ["Two graphs become one","Take ~f(x)=x^2+x+1~ and ~g(x)=3x+4~. Their difference is ~x^2-2x-3=(x-3)(x+1)~. It vanishes at −1 and 3. On the original graphs these inputs give heights 1 and 13. On the difference graph both heights are zero."]);
ask("Collect the difference","For ~f(x)=x^2+2x+3~ and ~g(x)=5x+1~, write ~f(x)-g(x)=x^2+Bx+C~. Enter ~B~ then ~C~.",meet,pair(1,2,3,5,1),[-3,2],
  "Subtract both terms of the line.","Expand ~x^2+2x+3-(5x+1)~. The linear terms give ~2x-5x=-3x~.","The constant is ~3-1=2~. The difference is ~x^2-3x+2~.",order);
ask("What stays fixed?","Compare ~y=x^2-x+4~ with ~y=2x+2~. Use Show difference. Enter the two inputs that remain marked in both views, in either order.",meet,pair(1,-1,4,2,2),[1,2],
  "Find the zeros of the difference graph.","Setting the heights equal gives ~x^2-3x+2=0~, or ~(x-1)(x-2)=0~.","At inputs 1 and 2 the original heights are 4 and 6. Subtracting the line changes both heights to zero.");
ask("Subtract the whole line","Which equation tests whether ~y=2x^2-3x+1~ meets ~y=-x-2~?",meet,pair(2,-3,1,-1,-2),"~2x^2-2x+3=0~",
  "Subtracting a negative term adds its opposite.","Compute ~2x^2-3x+1-(-x-2)~. Removing the brackets gives ~2x^2-3x+1+x+2~.",
  "After collecting terms the condition is ~2x^2-2x+3=0~.",
  ["~2x^2-4x-1=0~","~2x^2-2x+3=0~","~2x^2-2x-1=0~","~2x^2-4x+3=0~"]);
ask("Recover the height","The difference between ~y=x^2+1~ and ~y=4x-3~ is ~(x-2)^2~. Enter the x-coordinate of contact and then its height on the original graphs.",meet,pair(1,0,1,4,-3),[2,5],
  "A zero of the difference gives the input. Use the line to find the height.","The repeated root is ~x=2~. The difference is zero there.","The line gives ~4(2)-3=5~ and the curve gives ~2^2+1=5~. The contact is at ~(2,5)~.",order);
ask("Which discriminant matters?","The curve ~y=x^2-2x+4~ misses the x-axis. A student says that it must miss ~y=2x~ too. Select all true statements.",meet,pair(1,-2,4,2,0),
  "The difference is a perfect square.|The line touches the curve.",
  "The x-axis and the sloping line are different comparisons.","The curve alone has discriminant ~4-16=-12~. For the sloping line we obtain ~x^2-4x+4=(x-2)^2~.",
  "The difference has a repeated zero at 2. The line touches at ~(2,4)~ even though the curve has no x-intercept.",
  ["The difference is a perfect square.","The line misses the curve.","There are two crossings.","The line touches the curve."]);

section("Count the intersections",undefined,10,[6,7,8,10],
  "For a parabola and a non-vertical straight line, two distinct real roots of the difference mean two intersections. A repeated root means tangency. No real roots means no intersection.",
  ["Use the adjusted coefficients","Comparing ~y=2x^2+3x+1~ and ~y=x+4~ gives ~2x^2+2x-3=0~. The discriminant is ~2^2-4(2)(-3)=28~. The line cuts the curve twice. The discriminant tells us the number of points without solving for either one."]);
ask("A narrow crossing","For ~y=x^2-4x+6~ and ~y=-x+4~, give the discriminant of curve minus line and then the number of distinct intersections.",meet,pair(1,-4,6,-1,4),[1,2],
  "If the two crossings look close, switch to the difference graph.","The comparison is ~x^2-3x+2=0~. Thus ~D=9-8=1~.","Since 1 is positive, the graphs meet at two distinct points.",order);
ask("A downward-opening curve","Decide how ~y=4x+6~ meets ~y=-x^2+2x+5~. If there is one contact point, enter its x-coordinate followed by its y-coordinate.",meet,pair(-1,2,5,4,6),[-1,2],
  "Factor a negative sign out of the difference.","The difference is ~-x^2-2x-1=-(x+1)^2~. It vanishes only at ~x=-1~.","There is one repeated root. The line is tangent at ~(-1,4(-1)+6)=(-1,2)~.",order);
ask("An empty intersection","Calculate the discriminant of curve minus line for ~y=2x^2-x+2~ and ~y=3x-1~.",meet,pair(2,-1,2,3,-1),-8,
  "Check the sign of the intercept of the line.","Subtract to obtain ~2x^2-4x+3=0~. The product ~4ac~ in this equation is 24.","Hence ~D=16-24=-8~. The two graphs do not meet.");
ask("Reverse just the gradient","The curve is ~y=x^2+2x-1~. Count its intersections first with ~y=2x-2~ and then with ~y=-2x-2~. Enter the counts in order.",meet,pair(1,2,-1,2,-2),[0,2],
  "Use Reverse gradient. The intercept stays fixed.","The first difference is ~x^2+1~, which is always positive.","The second is ~x^2+4x+1~ with ~D=16-4=12~. The counts are 0 and 2.",order);
ask("The leading coefficient matters","For ~y=3x^2+2x-2~ and ~y=-4x-5~, a student calculates ~6^2-4(1)(3)~. Give the correct discriminant using the original leading coefficient.",meet,pair(3,2,-2,-4,-5),0,
  "Collect the difference without dividing any of its terms.","The comparison is ~3x^2+6x+3=0~. The leading coefficient is 3.","Thus ~D=36-4(3)(3)=0~. The difference is ~3(x+1)^2~, so the line is tangent.");

section("Slide a parallel line",undefined,12,[11,12,13,14],
  "A family of parallel lines has a fixed gradient and a variable intercept. Locate contact by setting the discriminant to zero, then test both sides of that boundary.",
  ["Move the intercept","For ~y=x^2+2x+5~ and ~y=4x+k~, the difference is ~x^2-2x+5-k~. Its discriminant is ~4-4(5-k)=4k-16~. Contact occurs at ~k=4~. Higher parallel lines meet twice, while lower lines miss the curve."]);
ask("Slide to a tangent","A line ~y=2x+k~ is tangent to ~y=x^2+3~. Find ~k~ before using Move to tangency.",parallel,slide(1,0,3,2,0),2,
  "Make the discriminant of ~x^2-2x+3-k~ zero.","Tangency requires ~4-4(3-k)=0~, giving ~4k-8=0~.","Thus ~k=2~. The difference is ~(x-1)^2~.");
ask("When are there two crossings?","For which values of ~k~ does ~y=4x+k~ meet ~y=x^2-2x+7~ twice?",parallel,slide(1,-2,7,4,-2),"~k>-2~",
  "Two different intersections require a strictly positive discriminant.","The difference is ~x^2-6x+7-k~. We need ~36-4(7-k)>0~.",
  "This simplifies to ~8+4k>0~, so ~k>-2~. At −2 the two points merge.",
  ["~k<-2~","~k\\geq-2~","~k>-2~","~k>2~"]);
ask("Does raising always help?","The line ~y=-2x+k~ moves across ~y=-x^2+2x+4~. Enter the numbers of intersections when ~k=7,8,9~, in that order.",parallel,slide(-1,2,4,-2,7),[2,1,0],
  "Raise the line one step at a time. Check how the sign of D changes.","Subtracting the line gives ~-x^2+4x+4-k~ with ~D=32-4k~.","For 7, 8 and 9 the values of D are 4, 0 and −4. The counts are 2, 1 and 0.",order);
ask("Fractional contact","The line ~y=4x+k~ touches ~y=x^2+x+2~. Enter ~k~ and then the x-coordinate of contact as exact values.",parallel,slide(1,1,2,4,0),["-1/4","3/2"],
  "The difference has linear coefficient −3.","We need ~9-4(2-k)=0~, so ~1+4k=0~ and ~k=-1/4~.","Now the difference is ~x^2-3x+9/4=(x-3/2)^2~. The repeated root is ~3/2~.",order);
ask("Count the available heights","A horizontal line ~y=k~ can take any integer height from −6 to 4 inclusive. How many settings meet ~y=x^2+4x+1~ at least once?",parallel,slide(1,4,1,0,-3),8,
  "A tangent counts as meeting the curve.","The curve is ~y=(x+2)^2-3~. A horizontal line meets it exactly when ~k\\geq-3~.","The settings are −3 through 4 inclusive, giving ~4-(-3)+1=8~.");
ask("First integer above the curve","Find the smallest integer ~k~ for which the entire line ~y=3x+k~ lies strictly above ~y=-x^2+4x-2~.",parallel,slide(-1,4,-2,3,-2),-1,
  "Find the maximum of curve minus line. It must be negative.","The difference is ~-x^2+x-2-k=-(x-1/2)^2-7/4-k~.","We need ~-7/4-k<0~, giving ~k>-7/4~. The first integer is −1.");

section("Turn about a fixed point",undefined,11,[17,18,19,21],
  "A line of gradient m through a point (p, q) has equation y = m(x − p) + q. As it turns, the intercept usually changes too.",
  ["Use coordinates to fix the line","A line through ~(1,-3)~ has equation ~y=m(x-1)-3~. To touch ~y=x^2~, the difference ~x^2-mx+m+3~ must have equal roots. Hence ~m^2-4m-12=0~. The two possible gradients are −2 and 6."]);
ask("Keep the square fixed","The marked pivot is ~(2,3)~. When the gradient is −1, what is the y-intercept of the line through the pivot?",pivot,turn(1,0,0,-1,2,3),5,
  "Substitute the pivot into ~y=-x+k~.","At the pivot we have ~3=-2+k~.","Adding 2 gives ~k=5~. The line ~y=-x+5~ passes through ~(2,3)~.");
ask("Two tangents through one point","The line ~y=mx-4~ passes through ~(0,-4)~. Find both gradients for which it is tangent to ~y=x^2~. Enter them in either order.",pivot,turn(1,0,0,0,0,-4),[-4,4],
  "Find the discriminant of ~x^2-mx+4~.","Tangency requires ~m^2-16=0~.","Thus ~m=-4~ or ~m=4~. The differences are ~(x+2)^2~ and ~(x-2)^2~.");
ask("The pivot lies on the curve","For every ~m~, the line ~y=mx+1~ passes through a point of ~y=x^2-2x+1~. Which gradient makes that point the only intersection?",pivot,turn(1,-2,1,0,0,1),-2,
  "One root is always zero. Make the other root zero too.","The difference factors as ~x(x-2-m)~. The possible inputs are 0 and ~2+m~.","When ~m=-2~ these coincide at 0. The line is tangent at ~(0,1)~.");
ask("An impossible tangent","Which statement is true for every real gradient ~m~ when ~y=mx+3~ is compared with ~y=x^2~?",pivot,turn(1,0,0,1,0,3),"There are always two distinct intersections.",
  "Can a real square plus 12 ever be zero?","The comparison ~x^2-mx-3=0~ gives ~D=m^2+12~.",
  "Every real square is non-negative. The discriminant is always positive, so no line in this family is a tangent.",
  ["There is exactly one tangent.","There are two possible tangent gradients.","The line always misses the curve.","There are always two distinct intersections."]);
ask("Between two tangent gradients","Choose the values of ~m~ for which the line through ~(1,0)~ with gradient ~m~ misses ~y=x^2~.",pivot,turn(1,0,0,2,1,0),"~0<m<4~",
  "The intercept is ~-m~. Look for a negative discriminant.","The comparison is ~x^2-mx+m=0~. We need ~m^2-4m=m(m-4)<0~.",
  "The factors have opposite signs precisely when ~0<m<4~. The boundary gradients give tangents.",
  ["~m<0~ or ~m>4~","~0\\leq m\\leq4~","~0<m<4~","~m>4~"]);
ask("A pivot above a downward curve","The curve ~y=4-x^2~ lies below the point ~(0,5)~. Find the two gradients of tangents through that point, in either order.",pivot,turn(-1,0,4,0,0,5),[-2,2],
  "Write the line as ~y=mx+5~ and subtract it from the curve.","The difference is ~-x^2-mx-1~. A repeated root needs ~m^2-4=0~.","The gradients are −2 and 2. The contact inputs are 1 and −1 respectively.");

section("Check the geometry",undefined,10,[23,24,26],
  "Use a repeated factor to reconstruct a tangent, distinguish horizontal separation from distance and test whether a point lies in the permitted domain.",
  ["Reconstruct from a double root","A tangent to ~y=x^2+4~ at ~x=2~ leaves the difference ~(x-2)^2~. Subtract that square from the curve to recover the line. The result is ~y=x^2+4-(x-2)^2=4x~. Check that both heights at 2 equal 8."]);
ask("Build the missing line","A tangent to ~y=x^2+3x+2~ touches at ~x=-1~. Write it as ~y=mx+k~. Enter ~m~ and then ~k~. The model starts with a trial line.",meet,pair(1,3,2,2,0),[1,1],
  "The difference must be a monic quadratic with a repeated root at −1.","The required difference is ~(x+1)^2~. Subtract it from ~x^2+3x+2~ to obtain ~x+1~.","The tangent has gradient 1 and intercept 1. Both graphs pass through ~(-1,0)~.",order);
ask("A steeper parabola","A line of gradient −4 touches ~y=2x^2+4x+1~. Find its intercept and then the input at contact. Adjust the trial line to check.",meet,pair(2,4,1,-4,0),[-7,-2],
  "The difference retains its leading coefficient of 2.","For ~y=-4x+k~ the condition is ~8^2-4(2)(1-k)=0~. This gives ~56+8k=0~ and ~k=-7~.","The difference is ~2x^2+8x+8=2(x+2)^2~. The contact input is −2.",order);
ask("Horizontal separation","A straight beam follows ~y=2x+3~ between its intersections with ~y=x^2~. Find the horizontal separation of the ends, measured in x-axis units.",meet,pair(1,0,0,2,3),4,
  "Use the difference in x-coordinates. The sloping beam itself would be longer.","The difference factors as ~x^2-2x-3=(x-3)(x+1)~. The inputs are −1 and 3.","Subtracting gives a horizontal separation of ~3-(-1)=4~ units.");
ask("Leave a vertical gap","A straight rail ~y=2x+k~ must stay at least 3 m vertically above the arch ~y=-x^2+4x+1~ for ~0\\leq x\\leq4~. Both axes use metres. Find the smallest possible ~k~.",parallel,slide(-1,4,1,2,2),5,
  "First find the tangent with gradient 2, then lift the rail.","Rail minus arch is ~x^2-2x+k-1=(x-1)^2+k-2~. Its minimum occurs at the allowed input 1.","The least vertical gap must satisfy ~k-2\\geq3~. The smallest intercept is 5 m.");
ask("Check the length of the segment","The full line ~y=4x-4~ touches ~y=x^2~. A drawing shows only the line segment with ~-1\\leq x\\leq1~. How many points of this segment are on the curve?",meet,pair(1,0,0,4,-4),0,
  "The model shows the full line. Check the contact input against the given interval.","The difference is ~(x-2)^2~, so the only contact occurs at ~x=2~.","That input lies outside the segment. The restricted segment has no point on the curve.");

section("Exit check",undefined,8,[28,29,30],
  "Write the difference, classify its roots and interpret them on the original graphs. Make a prediction before opening the lab.",
  ["Interpret a zero","For ~y=x^2+5~ and ~y=2x+4~, the difference is ~(x-1)^2~. It reaches zero once, so the line touches the curve. The contact point on the original graphs is ~(1,6)~."]);
ask("Exit · Classify the pair","For ~y=2x^2+x+3~ and ~y=5x+2~, enter the discriminant of curve minus line, then the number of intersections.",meet,pair(2,1,3,5,2),[8,2],
  "Collect the linear and constant terms separately.","The comparison gives ~2x^2-4x+1=0~, so ~D=16-8=8~.","The positive discriminant guarantees two distinct intersections.",order);
ask("Exit · Find the point too","The line ~y=-2x+k~ is tangent to ~y=x^2-4x+6~. Give ~k~, followed by the x-coordinate and y-coordinate of contact.",parallel,slide(1,-4,6,-2,4),[5,1,3],
  "The constant in the difference is ~6-k~.","We need ~4-4(6-k)=0~, giving ~k=5~. The difference becomes ~(x-1)^2~.","At ~x=1~ the height is ~-2(1)+5=3~. The contact is at ~(1,3)~.",order);
ask("Exit · Seven possible lines","For integer ~m~ from −3 to 3 inclusive, compare ~y=mx+2~ with ~y=x^2+3~. Enter the number of lines that cross twice, the number that are tangent, then the number that miss.",pivot,turn(1,0,3,0,0,2),[2,2,3],
  "Compute the discriminant as a function of m. Check that your counts add to seven.","The difference is ~x^2-mx+1~, giving ~D=m^2-4~. Only −3 and 3 give two crossings. The values −2 and 2 give tangency.","The remaining values −1, 0 and 1 give no intersection. The counts are 2, 2 and 3.",order);

export const amTangencyDeck=assemble(additionalLessons[3],groups,cards,{model:parallel,seed:slide(1,0,3,2,0)},{
  hook:"Can a line touch a parabola even when the parabola has no real zeros? Slide the dashed line to test your prediction.",
  objective:"Use the discriminant of the difference to decide whether a straight line crosses a parabola twice, touches it or misses it.",
  success:"I can find a tangent in a family of lines and explain precisely which gradients or intercepts give each type of intersection.",
  codes:"0606 · 2.3 · Lines and parabolas",
  homework:"Choose an upward parabola and a non-zero gradient. Construct three parallel lines giving two, one and zero intersections. Justify your choices using exact discriminants.",
  examples,notes:[
    ["One comparison","For ~y=ax^2+bx+c~ and ~y=mx+k~, form ~ax^2+(b-m)x+(c-k)=0~."],
    ["Discriminant","Use ~D=(b-m)^2-4a(c-k)~. The signs positive, zero and negative correspond to two crossings, tangency and no intersection."],
    ["Point of contact","When ~D=0~, the repeated input is ~x=(m-b)/(2a)~. Find its height using the original line."],
    ["Line through a pivot","A line through ~(p,q)~ with gradient ~m~ has intercept ~q-mp~."],
    ["Restrictions","The discriminant counts solutions for the full graphs. Check any restrictions on x before reporting the number of permitted points."]
  ]
});
