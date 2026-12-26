import {additionalLessons} from "./public-additional-lessons";
import type {AmLineSystemsModel} from "./public-am-line-systems-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmLineSystemsModel>();
const circle="amPairCircle",parabola="amPairParabola",side="amPairSideways",chord="amPairChord",mixed="amPairMixed";
const start=(...v:number[])=>[...v,0];

section("Read the points, then prove them",undefined,9,[1,2,4],
  "Each intersection represents an ordered pair ~(x,y)~ that satisfies both equations. Sketch or inspect the graphs first. Estimate how many pairs to expect and the signs of their coordinates. Replace y by the entire expression from the line. After solving for x, return to the line for its matching y. Check both equations exactly.",
  ["Through the centre","The line ~y=-x~ crosses ~x^2+y^2=32~ in the second and fourth quadrants. Substitution gives ~x^2+(-x)^2=32~, so ~x=\\pm4~. The pairs are ~(-4,4)~ and ~(4,-4)~. Each has opposite coordinates and each gives ~16+16=32~."]);
ask("Choose the correct signs","Find the intersections of ~x^2+y^2=20~ and ~y=-2x~. Enter x then y for each point, starting with the smaller x.",circle,start(20,-2,0),[-2,4,2,-4],
  "The line goes down from left to right. A negative x must give a positive y.","Replace y to get ~x^2+(-2x)^2=20~, so ~5x^2=20~ and ~x=\\pm2~.",
  "The line gives ~(-2,4)~ and ~(2,-4)~. Both satisfy ~4+16=20~.","ordered");
ask("Square a whole expression","Solve ~x^2+y^2=13~ and ~y=x+1~. Give both ordered pairs, entering x then y with the smaller x first.",circle,start(13,1,1),[-3,-2,2,3],
  "Include the middle term when you expand ~(x+1)^2~.","Substitution gives ~2x^2+2x+1=13~. Divide by 2 after rearranging to obtain ~x^2+x-6=(x+3)(x-2)=0~.",
  "For ~x=-3~, ~y=-2~. For ~x=2~, ~y=3~. Both pairs satisfy ~y-x=1~ and their squares sum to 13.","ordered");
ask("Test both equations","Select every pair satisfying both ~x+y=5~ and ~x^2+y^2=13~.",circle,start(13,-1,5),"~(2,3)~|~(3,2)~",
  "A point on just one of the graphs is insufficient.","Use ~y=5-x~. Then ~x^2+(5-x)^2=13~ simplifies to ~x^2-5x+6=0~, so ~x=2~ or 3.",
  "The matching pairs are ~(2,3)~ and ~(3,2)~. The pair ~(1,4)~ has squared sum 17. The pair ~(-2,3)~ has sum 1.",
  ["~(2,3)~","~(1,4)~","~(-2,3)~","~(3,2)~"]);
ask("Recover the exact coordinates","The line ~y=3x~ intersects ~x^2+y^2=30~. Which point lies on both graphs in the first quadrant?",circle,start(30,3,0),"~(\\sqrt{3},3\\sqrt{3})~",
  "The point must have positive coordinates and the second must be three times the first.","Substitute to get ~10x^2=30~. In the first quadrant ~x=\\sqrt{3}~.",
  "Then ~y=3\\sqrt{3}~. Check ~3+27=30~. Negating both coordinates gives the other intersection.",
  ["~(3,\\sqrt{3})~","~(\\sqrt{3},3\\sqrt{3})~","~(-\\sqrt{3},-3\\sqrt{3})~","~(\\sqrt{3},\\sqrt{27}/3)~"]);
ask("Find the midpoint from the system","The endpoints of a chord satisfy ~x^2+y^2=5~ and ~x+y=1~. Give the x- and y-coordinates of its midpoint, in order.",circle,start(5,-1,1),["1/2","1/2"],
  "Find both intersections before averaging the coordinates.","Use ~y=1-x~. We get ~2x^2-2x-4=0~, so ~x=-1~ or 2. The endpoints are ~(-1,2)~ and ~(2,-1)~.",
  "The midpoint is ~((-1+2)/2,(2-1)/2)=(1/2,1/2)~. It lies on the chord and inside the circle.","ordered");

section("Keep the coordinates paired",undefined,11,[6,7,8,11],
  "When both equations give y, equate their right sides. This eliminates y. Label the two resulting x-values and substitute each into the simpler expression for y. In the model, swap the heights and inspect the misplaced points. Test each proposed pair in both original equations.",
  ["Two inputs, two different outputs","Solve ~y=x^2-3~ and ~y=x-1~. Equating gives ~x^2-x-2=(x-2)(x+1)=0~. With ~x=-1~ the line gives ~y=-2~. With ~x=2~ it gives ~y=1~. The points are ~(-1,-2)~ and ~(2,1)~. Swapping the heights would put both points off the line."]);
ask("Find both meetings","Solve ~y=x^2-2x-2~ and ~y=x+2~. Enter both pairs as x then y, smaller x first.",parabola,start(1,-2,-2,1,2,0),[-1,1,4,6],
  "Eliminate y. Keep the constant from each side when rearranging.","Equating gives ~x^2-3x-4=0~, so ~(x-4)(x+1)=0~.",
  "The line gives ~(-1,1)~ and ~(4,6)~. The curve gives ~1+2-2=1~ and ~16-8-2=6~.","ordered");
ask("Repair a swapped pair","For ~y=x^2-1~ and ~y=2-2x~, a student reports ~(-3,0)~ and ~(1,8)~. Enter the correct y-values for ~x=-3~ and ~x=1~, in that order.",parabola,start(1,0,-1,-2,2,0),[8,0],
  "Check each input in the line before examining the curve.","The equation ~x^2+2x-3=0~ factors as ~(x+3)(x-1)=0~, so the student's x-values are correct.",
  "The line gives ~2-2(-3)=8~ and ~2-2(1)=0~. The corrected points ~(-3,8)~ and ~(1,0)~ also satisfy the parabola.","ordered");
ask("Keep the fraction in both coordinates","Solve ~y=2x^2+2x-3~ and ~y-x=3~. Enter x then y for each point, smaller x first.",parabola,start(2,2,-3,1,3,0),[-2,1,"3/2","9/2"],
  "Write ~y=x+3~ before equating. Use exact arithmetic when recovering y.","We have ~2x^2+x-6=0~, or ~(2x-3)(x+2)=0~. Thus ~x=-2~ or ~x=3/2~.",
  "The pairs are ~(-2,1)~ and ~(3/2,9/2)~. For the second point, the curve gives ~2(9/4)+3-3=9/2~.","ordered");
ask("Same height, different points","For ~y=x^2-3x+2~ and ~y=0~, how many distinct ordered pairs solve the system?",parabola,start(1,-3,2,0,0,0),2,
  "Two points can share one coordinate.","The equation ~(x-1)(x-2)=0~ gives ~x=1~ and ~x=2~.",
  "The two points are ~(1,0)~ and ~(2,0)~. Swapping equal heights leaves both points unchanged.");
ask("Explain the gap","For ~y=x^2+2x+1~ and ~y=4x-3~, find the discriminant of the monic quadratic obtained by elimination and the number of real pairs, in order.",parabola,start(1,2,1,4,-3,0),[-12,0],
  "Subtract the line from the quadratic before calculating the discriminant.","Elimination gives ~x^2-2x+4=0~. Its discriminant is ~(-2)^2-4(1)(4)=-12~.",
  "There are no real solutions. The difference is ~(x-1)^2+3~, always at least 3, so the graphs never meet.","ordered");
ask("Recover one point of contact","The line ~y=2x+6~ touches ~y=x^2+4x+7~. Find the point of contact. Enter x then y.",parabola,start(1,4,7,2,6,0),[-1,4],
  "A repeated solution for x gives one ordered pair.","Eliminating y gives ~x^2+2x+1=(x+1)^2=0~, so ~x=-1~.",
  "The line gives ~y=4~. The curve gives ~1-4+7=4~ too, confirming ~(-1,4)~.","ordered");

section("Choose the simpler substitution",undefined,9,[12,13,14],
  "If the line gives x directly, replace x in the other equation and solve for y first. This can avoid awkward fractions or square roots. Use the line to find the corresponding x-values. Write every final point in the usual order ~(x,y)~, even when the first calculation gave y.",
  ["Solve for y first","Solve ~x=y^2-3~ and ~x=2y~. Then ~y^2-2y-3=(y-3)(y+1)=0~. For ~y=-1~ we obtain ~x=-2~. For ~y=3~ we obtain ~x=6~. The points are ~(-2,-1)~ and ~(6,3)~."]);
ask("Substitute for x","Solve ~x=y^2-2~ and ~x-y=4~. Write each pair as x then y, starting with the smaller y.",side,start(1,0,-2,1,4,0),[2,-2,7,3],
  "Use ~x=y+4~. Avoid taking a square root of the first equation.","We get ~y^2-y-6=(y-3)(y+2)=0~. Thus ~y=-2~ or 3.",
  "The corresponding x-values are 2 and 7, so the points are ~(2,-2)~ and ~(7,3)~. Their differences ~x-y~ both equal 4.","ordered");
ask("Find the point below the axis","The equations ~x=y^2+y-4~ and ~x+2y=0~ have two solutions. Give x then y for the one below the x-axis.",side,start(1,1,-4,-2,0,0),[8,-4],
  "Below the x-axis means y is negative.","Use ~x=-2y~ to obtain ~y^2+3y-4=(y+4)(y-1)=0~. The possible y-values are ~-4~ and 1.",
  "The line yields ~(8,-4)~ and ~(-2,1)~. Only ~(8,-4)~ lies below the x-axis.","ordered");
ask("Pick the positive solution","For ~x=2y^2-5~ and ~x=3y~, give the point with positive y. Enter x then y.",side,start(2,0,-5,3,0,0),["15/2","5/2"],
  "Factor the quadratic in y before returning to x.","We have ~2y^2-3y-5=(2y-5)(y+1)=0~. Thus ~y=5/2~ or ~-1~.",
  "The positive value gives ~x=3(5/2)=15/2~. The point is ~(15/2,5/2)~. The other solution is ~(-3,-1)~.","ordered");
ask("A vertical tangent","Find the only point common to ~x=y^2+2y+2~ and ~x=1~. Enter x then y.",side,start(1,2,2,0,1,0),[1,-1],
  "Complete the square in y and compare the minimum x-value with 1.","Substitute 1 for x. Then ~y^2+2y+1=(y+1)^2=0~.",
  "The single pair is ~(1,-1)~. Since ~x=(y+1)^2+1~, the vertical line touches at the smallest possible x.","ordered");
ask("Decide before solving","For ~x=y^2-6y+7~ and ~x=-4~, give the smallest possible x on the curve, then the number of real solutions of the system.",side,start(1,-6,7,0,-4,0),[-2,0],
  "Complete the square in y. Compare the given vertical line with the vertex.","The curve satisfies ~x=(y-3)^2-2~, giving a minimum x of ~-2~.",
  "The line ~x=-4~ lies to the left of the entire curve. Substitution would require ~(y-3)^2=-2~, so there are zero real pairs.","ordered");

section("Move from a chord to a tangent",undefined,12,[17,18,20,22],
  "A line cutting a circle twice gives the endpoints of a chord. Substitution gives a quadratic with positive discriminant. Slide the line away from the centre. The two points merge at a tangent, where the discriminant is zero. Beyond that point it is negative. For a vertical line replace x by its fixed value.",
  ["A horizontal cut","For ~(x-2)^2+(y+1)^2=25~ and ~y=3~, substitute to get ~(x-2)^2+16=25~. Then ~x=2\\pm3~, so the endpoints are ~(-1,3)~ and ~(5,3)~. They share a height. The chord has length ~5-(-1)=6~. Raising the line to ~y=4~ gives just ~(2,4)~."]);
ask("Measure the chord","The line ~y=3~ cuts ~x^2+y^2=25~ in two points. What is the length of the segment between them?",chord,start(0,0,25,0,3,0),8,
  "The y-coordinates agree. Use the difference of the x-coordinates.","We have ~x^2+9=25~, so ~x=\\pm4~. The points are ~(-4,3)~ and ~(4,3)~.",
  "The length is ~4-(-4)=8~. The distance 4 is only half of the chord.");
ask("Touch a translated circle","The line ~y=3~ touches ~(x-1)^2+(y+2)^2=25~. Give the point of contact as x then y.",chord,start(1,-2,25,0,3,0),[1,3],
  "Measure the line's height from the centre, which has y-coordinate ~-2~.","Substitution gives ~(x-1)^2+(3+2)^2=25~, so ~(x-1)^2=0~.",
  "The single pair is ~(1,3)~. The vertical radius from ~(1,-2)~ is perpendicular to the line.","ordered");
ask("How far apart?","For ~(x-1)^2+(y+2)^2=25~ and ~y=4~, enter the number of common points, then the shortest distance from the circle to the line.",chord,start(1,-2,25,0,4,0),[0,1],
  "Compare the centre's distance from the horizontal line with the radius.","Substituting gives ~(x-1)^2=25-36=-11~, impossible over the reals. There are zero common points.",
  "The centre is 6 units below the line. The highest point of the circle lies 5 units above the centre, leaving a gap of ~6-5=1~.","ordered");
ask("A vertical cut","The line ~x=1~ cuts ~(x+2)^2+(y-1)^2=25~. Enter the lower y-value, the upper y-value and the chord length, in order.",chord,start(-2,1,25,0,1,1),[-3,5,8],
  "Substitute x directly. Use the two signs when taking the square root.","We get ~9+(y-1)^2=25~, giving ~y=1\\pm4~.",
  "The points are ~(1,-3)~ and ~(1,5)~. The vertical length is ~5-(-3)=8~.","ordered");
ask("Pair the signs in a diameter","Select both endpoints of the diameter on ~y=x+1~ of the circle ~(x-1)^2+(y-2)^2=10~.",chord,start(1,2,10,1,1,0),"~(1-\\sqrt{5},2-\\sqrt{5})~|~(1+\\sqrt{5},2+\\sqrt{5})~",
  "The line passes through the centre. The two displacements from the centre must be equal in each pair.","Since ~y-2=x-1~, we have ~2(x-1)^2=10~ and ~x=1\\pm\\sqrt{5}~.",
  "Use the same sign in ~y=2\\pm\\sqrt{5}~ so that ~y-x=1~. The distance between the endpoints is ~\\sqrt{20+20}=2\\sqrt{10}~, twice the radius.",
  ["~(1-\\sqrt{5},2+\\sqrt{5})~","~(1-\\sqrt{5},2-\\sqrt{5})~","~(1+\\sqrt{5},2+\\sqrt{5})~","~(1+\\sqrt{5},2-\\sqrt{5})~"]);
ask("Check a sloping tangent","Find the point where ~x+y=6~ touches ~x^2+y^2=18~. Enter x then y.",chord,start(0,0,18,-1,6,0),[3,3],
  "Use the linear equation to write y in terms of x. Look for a repeated root.","We get ~x^2+(6-x)^2=18~, so ~2x^2-12x+18=2(x-3)^2=0~.",
  "The only possibility is ~x=3~ and ~y=6-3=3~. Check ~9+9=18~. This single point confirms contact.","ordered");

section("Replace y in every term",undefined,12,[23,24,25,27],
  "When a product xy appears, substitute for y in that product as well as in the square. Write the product and the square separately before collecting terms. Keep the sign in front of each bracket. Use the line to pair coordinates and then check the mixed term in the original equation.",
  ["Track the minus sign","Solve ~x^2-xy+y^2=13~ and ~y=x+1~. Substitution gives ~x^2-x(x+1)+(x+1)^2=13~, so ~x^2+x-12=0~. Factor as ~(x+4)(x-3)=0~. The pairs are ~(-4,-3)~ and ~(3,4)~. Both give ~xy=12~ and ~x^2+y^2=25~."]);
ask("Include the product","Solve ~x^2+xy+y^2=7~ and ~y=x+1~. Enter x then y for each pair, smaller x first.",mixed,start(1,7,1,1),[-2,-1,1,2],
  "Expand ~x(x+1)~ separately from ~(x+1)^2~.","Substitution gives ~3x^2+3x-6=0~. Divide by 3 and factor to get ~(x+2)(x-1)=0~.",
  "The points are ~(-2,-1)~ and ~(1,2)~. Both have product 2 and squared sum 5, giving 7.","ordered");
ask("Audit the coefficients","Replace y by ~x-2~ in ~x^2-xy+y^2=7~. Collect terms on the left as ~Ax^2+Bx+C=0~ without scaling. Enter A, B and C in order.",mixed,start(-1,7,1,-2),[1,-2,-3],
  "The minus sign multiplies both terms in the product.","The left side after subtracting 7 is ~x^2-x(x-2)+(x-2)^2-7~.",
  "Collect ~x^2-x^2+x^2~, then ~2x-4x~, then ~4-7~. The result is ~x^2-2x-3=0~, with coefficients ~1,-2,-3~.","ordered");
ask("Check negative products","Solve ~x^2+xy+y^2=7~ and ~2x+y=1~. Enter x then y for each point, smaller x first.",mixed,start(1,7,-2,1),[-1,3,2,-3],
  "Put ~y=1-2x~. Remember the middle term in the square.","Substitution gives ~x^2+x(1-2x)+(1-2x)^2=7~, so ~3x^2-3x-6=3(x+1)(x-2)=0~.",
  "The points are ~(-1,3)~ and ~(2,-3)~. Direct checks give ~1-3+9=7~ and ~4-6+9=7~.","ordered");
ask("Detect a repeated pair","The line ~x+y=2~ meets ~x^2-xy+y^2=1~ at only one point. Find it. Enter x then y.",mixed,start(-1,1,-1,2),[1,1],
  "Collect the terms in ~x^2-x(2-x)+(2-x)^2~.","After subtracting 1 the equation is ~3x^2-6x+3=3(x-1)^2=0~.",
  "The repeated root gives ~x=1~ and ~y=1~. The check is ~1-1+1=1~. Count the point once.","ordered");
ask("Check a difference constraint","Find the pairs satisfying ~x-y=3~ and ~x^2+xy+y^2=3~. Give x then y for each, smaller x first.",mixed,start(1,3,1,-3),[1,-2,2,-1],
  "A positive difference allows a negative y. Rearrange for y first.","Use ~y=x-3~. Then ~3x^2-9x+6=0~, which reduces to ~(x-1)(x-2)=0~.",
  "The pairs are ~(1,-2)~ and ~(2,-1)~. Both have difference 3, squared sum 5 and product ~-2~.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Choose the expression that keeps the substitution short. Solve without losing a zero root. Reconstruct each point and check it in the original system. Compare the number of verified points with the graph.",
  ["Keep the intercept","For ~y=x+2~ and ~x^2+y^2=4~, elimination gives ~2x^2+4x=2x(x+2)=0~. Dividing through by x would lose ~x=0~. Both ~(-2,0)~ and ~(0,2)~ satisfy the two equations."]);
ask("Keep a point on the axis","Solve ~x^2+y^2=25~ and ~2x+y=5~. Enter x then y for both points, smaller x first.",circle,start(25,-2,5),[0,5,4,-3],
  "Factor out x. Consider both factors before dividing by anything.","Use ~y=5-2x~. Then ~x^2+(5-2x)^2=25~, so ~5x(x-4)=0~.",
  "The points are ~(0,5)~ and ~(4,-3)~. Both lie on the line and have squared sum 25.","ordered");
ask("Choose y as your starting variable","Solve ~x=y^2-3y+1~ and ~x+y=4~. Write x then y for both points, starting with the smaller y.",side,start(1,-3,1,-1,4,0),[5,-1,1,3],
  "Use ~x=4-y~. Sort by y but write the coordinates in the usual order.","We get ~y^2-2y-3=(y+1)(y-3)=0~. Thus ~y=-1~ or 3.",
  "The line gives ~(5,-1)~ and ~(1,3)~. Checking the curve gives ~1+3+1=5~ and ~9-9+1=1~.","ordered");
ask("Prove both points satisfy the system","Solve ~x^2-xy+y^2=19~ and ~2x-y=1~. Enter x then y for each point, smaller x first.",mixed,start(-1,19,2,-1),[-2,-5,3,5],
  "Substitute ~y=2x-1~ in the product and in the square.","Expand ~x^2-x(2x-1)+(2x-1)^2=19~. This gives ~3x^2-3x-18=3(x+2)(x-3)=0~.",
  "The line gives ~(-2,-5)~ and ~(3,5)~. The checks are ~4-10+25=19~ and ~9-15+25=19~.","ordered");

export const amLineSystemsDeck=assemble(additionalLessons[32],groups,cards,{model:circle,seed:start(32,-1,0)},{
  hook:"Two x-values and two y-values make four possible pairs. How do the graphs tell you which two to keep?",
  objective:"Solve simultaneous equations by eliminating one variable, matching the coordinates and checking each point in both equations.",
  success:"I can choose the simpler substitution, find all real pairs, distinguish a chord from contact and preserve the signs in a product.",
  codes:"0606 · 5.1 · One linear and one non-linear equation",
  homework:"Sketch ~x^2+y^2=10~ and ~y=2x-1~. Estimate the intersections, then find the exact coordinates and chord length. Separately solve ~x^2+xy+y^2=13~ and ~x+y=1~. Check each pair in both equations.",
  examples,notes:[
    ["Predict","Sketch both graphs. Each intersection is one pair ~(x,y)~."],
    ["Eliminate","Replace every occurrence of one variable, including in products and squares."],
    ["Count","For the resulting quadratic use ~D=B^2-4AC~. Positive, zero and negative give two, one and zero real pairs here."],
    ["Rebuild","Return each root to the line. Write x first even if you solved for y first."],
    ["Check","Test both original equations. A chord joins two points. A tangent has one point of contact."]
  ]
});
