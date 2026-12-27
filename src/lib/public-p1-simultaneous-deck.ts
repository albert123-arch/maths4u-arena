import {advancedLessons} from "./public-advanced-lessons";
import type {P1SimultaneousModel} from "./public-p1-simultaneous-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1SimultaneousModel>();
const height="p1HeightPairs",side="p1SidePairs",round="p1RoundPairs",mixed="p1ProductPairs",count="p1CountPairs";
const start=(...v:number[])=>[...v,0];

const line=(k:number,card:number,plot=0)=>start(k,card,plot);

section("One root, one partner",undefined,10,[1,2,4,5],
  "A solution must satisfy both equations at once. Use the linear equation to replace one variable everywhere in the quadratic equation. Solve the resulting equation, then recover the missing coordinate for each root separately. In the model, compare the points in Both equations with the zeros in After substitution.",
  ["Two rows of working","For ~y=x+1~ and ~y=x^2-1~, equate the two heights. Then ~x^2-x-2=(x-2)(x+1)=0~. The line gives ~y=3~ for ~x=2~ and ~y=0~ for ~x=-1~. The solutions are ~(2,3)~ and ~(-1,0)~."]);
ask("Meet the line twice","Find both intersections of ~y=x+2~ and ~y=x^2-4~. Enter x, y for the smaller x first, then x, y for the other point.",
  height,line(2,1),[-2,0,3,5],"Equate the expressions and collect everything on the left.",
  "Set ~x^2-4=x+2~. This gives ~x^2-x-6=(x-3)(x+2)=0~, so ~x=-2~ or ~x=3~.",
  "The line gives ~y=0~ or ~y=5~, respectively. The parabola confirms the pairs ~(-2,0)~ and ~(3,5)~.","ordered");
ask("Do the partners match?","Select every solution to ~y=x-2~ and ~y=x^2-3x+1~.",
  height,line(-2,2,1),"~(1,-1)~|~(3,1)~","Two correct x-values and two correct y-values can still be paired incorrectly.",
  "Equating gives ~x^2-4x+3=0~, so ~x=1~ or ~x=3~.",
  "Substitute each into ~y=x-2~. The points are ~(1,-1)~ and ~(3,1)~. The other pairings fail the line.",
  ["~(1,1)~","~(1,-1)~","~(3,1)~","~(3,-1)~"]);
ask("Rearrange the line","Solve ~x+y=-1~ and ~y=2x^2+x-5~. Give the ordered pair with positive y.",
  height,line(-1,3),[-2,1],"Replace y by −x − 1. Check which root gives a positive height.",
  "Equating gives ~2x^2+2x-4=0~. Divide by 2 and factor as ~(x+2)(x-1)=0~.",
  "At ~x=-2~ the line gives 1. At ~x=1~ it gives −2. The requested point is ~(-2,1)~.","ordered");
ask("A missing line constant","The point ~(1,0)~ is shared by ~y=x^2+x-2~ and ~y=k-x~. Enter k, then the x- and y-coordinates of the other shared point.",
  height,line(0,4),[1,-3,4],"Use the given point to determine the line before finding its other intersection.",
  "Substitution gives ~0=k-1~, so ~k=1~. Now ~x^2+x-2=1-x~ gives ~(x-1)(x+3)=0~.",
  "Discard the known root 1. At ~x=-3~, ~y=1-(-3)=4~. The other point is ~(-3,4)~.","ordered");
ask("Keep both surd signs together","Which points satisfy ~y=2x+1~ and ~y=x^2-2x+2~? Select both.",
  height,line(1,5),"~(2-\\sqrt3,5-2\\sqrt3)~|~(2+\\sqrt3,5+2\\sqrt3)~","Complete a square, then use the same choice of sign in the line.",
  "The equation in x is ~x^2-4x+1=0~, so ~(x-2)^2=3~. Thus ~x=2\\pm\\sqrt3~.",
  "The positive gradient 2 keeps the sign of the radical. Substitution gives ~y=5\\pm2\\sqrt3~ in the same order.",
  ["~(2-\\sqrt3,5+2\\sqrt3)~","~(2-\\sqrt3,5-2\\sqrt3)~","~(2+\\sqrt3,5-2\\sqrt3)~","~(2+\\sqrt3,5+2\\sqrt3)~"]);

section("When it is easier to replace x",undefined,9,[6,7,8],
  "If the line gives x directly, leave a quadratic in y. Label the horizontal axis of the new graph y. After solving for y, return to the original line and still write every point as ~(x,y)~. A vertical line can have two different y-values at the same x.",
  ["A sideways parabola","For ~x=3-y~ and ~x=y^2+1~, solve ~y^2+y-2=0~. The roots −2 and 1 give ~x=5~ and ~x=2~ respectively. Check ~(5,-2)~ and ~(2,1)~ in both equations."]);
ask("Solve in y first","For ~x=y-1~ and ~x=y^2-3~, give both values of y.",
  side,line(-1,1),[-1,2],"After substitution, collect all the y-terms on one side.",
  "Write ~y-1=y^2-3~, so ~y^2-y-2=0~. The factors are ~y-2~ and ~y+1~.",
  "Hence ~y=2~ or ~y=-1~. The pairs are ~(1,2)~ and ~(-2,-1)~.");
ask("Order by the second coordinate","Solve ~x+y=2~ and ~x=y^2+2y-2~. Enter x, y for the smaller y first, followed by x, y for the larger y.",
  side,line(2,2,1),[6,-4,1,1],"Replace x by 2 − y and use the y-values to order the pairs.",
  "Substitute to get ~2-y=y^2+2y-2~, so ~(y+4)(y-1)=0~.",
  "For ~y=-4~, ~x=6~. For ~y=1~, ~x=1~. In the requested order the points are ~(6,-4)~ and ~(1,1)~.","ordered");
ask("A root at zero","Select every solution of ~x=y-2~ and ~x=2y^2-3y-2~.",
  side,line(-2,3),"~(-2,0)~|~(0,2)~","Keep the factor y instead of dividing it out.",
  "Equating gives ~2y^2-4y=2y(y-2)=0~, with roots 0 and 2.",
  "The line gives ~x=-2~ for ~y=0~ and ~x=0~ for ~y=2~. Both pairs satisfy the original quadratic.",
  ["~(-2,0)~","~(0,-2)~","~(2,0)~","~(0,2)~"]);
ask("A vertical cut","The line ~x=0~ meets ~x=y^2-4y+1~ at two points. Find the square of the distance between them.",
  side,line(0,4),12,"The x-coordinates agree. The distance is the difference between the two y-values.",
  "Solve ~y^2-4y+1=0~, giving ~y=2\\pm\\sqrt3~.",
  "The vertical separation is ~2\\sqrt3~. Its square is ~4\\times3=12~.");
ask("A fractional partner","Solve ~x-y=2~ and ~x=2y^2-1~. Give the point with positive y in x, y order.",
  side,line(2,5),[3.5,1.5],"The equation in y has leading coefficient 2.",
  "Use ~x=y+2~. Then ~2y^2-y-3=(2y-3)(y+1)=0~.",
  "The positive root is ~y=3/2~. Add 2 to obtain ~x=7/2~. The other point is ~(1,-1)~.","ordered");

section("A straight line and a circle",undefined,12,[11,12,13,15],
  "When substituting into a squared term, square the whole bracket and keep the middle term. Sketch with equal scales. Two distinct solutions are the ends of a chord, one repeated solution means tangency and no real solution means the line misses the circle.",
  ["Check the cross term","For ~y=x-1~ and ~x^2+y^2=5~, expand ~x^2+(x-1)^2=5~. Then ~2x^2-2x-4=0~, so ~x=-1,2~. The points ~(-1,-2)~ and ~(2,1)~ both have squared distance 5 from the origin."]);
ask("A diagonal chord","Solve ~y=x+2~ and ~x^2+y^2=20~. Give both points as x, y pairs, starting with the smaller x.",
  round,line(2,1),[-4,-2,2,4],"Use x² + (x + 2)² = 20. Include the term 4x.",
  "Expand to get ~2x^2+4x-16=0~. Divide by 2 and factor as ~(x+4)(x-2)=0~.",
  "The line gives the points ~(-4,-2)~ and ~(2,4)~. The sums of squares are each 20.","ordered");
ask("A check on symmetry","For ~x+y=5~ and ~x^2+y^2=13~, select both solutions.",
  round,line(5,2),"~(2,3)~|~(3,2)~","The equations stay the same if the coordinates are exchanged.",
  "Replace y by ~5-x~. This gives ~2x^2-10x+12=0~, or ~(x-2)(x-3)=0~.",
  "The two points are ~(2,3)~ and ~(3,2)~. Each has sum 5 and sum of squares 13.",
  ["~(2,3)~","~(-2,-3)~","~(3,2)~","~(1,4)~"]);
ask("Move the centre","Find both y-values where ~x=4~ cuts ~(x-1)^2+(y+2)^2=25~.",
  round,line(4,3),[-6,2],"Keep the shift in the y-coordinate when taking both square roots.",
  "Substitute to obtain ~9+(y+2)^2=25~. Therefore ~y+2=\\pm4~.",
  "Subtract 2 from both results. The points are ~(4,-6)~ and ~(4,2)~.");
ask("Opposite ends of a diameter","The line ~y=2x~ meets ~x^2+y^2=10~. Select all correct statements.",
  round,line(0,4),"The points are opposite about the origin.|The squared distance between the points is 40.","The line passes through the centre.",
  "Substitute to get ~5x^2=10~, so ~x=\\pm\\sqrt2~. The matching y-values are ~\\pm2\\sqrt2~ with the same signs.",
  "The points are opposites. The diameter is ~2\\sqrt{10}~, whose square is 40. Neither coordinate is zero.",
  ["The points are opposite about the origin.","The x-coordinates are equal.","The squared distance between the points is 40.","One point lies on the y-axis."]);
ask("One point of contact","Find the unique intersection of ~x+y=6~ and ~x^2+y^2=18~. Enter x, then y.",
  round,line(6,5,1),[3,3],"Substitute y = 6 − x. Expect a repeated factor.",
  "Expansion gives ~2x^2-12x+18=2(x-3)^2=0~. Thus ~x=3~ is repeated.",
  "The line gives ~y=3~. The point ~(3,3)~ satisfies both equations and the line is tangent.","ordered");
ask("A line that misses","For ~y=x+4~ and ~x^2+y^2=5~, give the number of real pairs.",
  round,line(4,6),0,"Use the discriminant after substitution.",
  "Substituting gives ~2x^2+8x+11=0~. The discriminant is ~64-88=-24~.",
  "There is no real x satisfying the substituted equation. Hence there are no real pairs.");

section("Substitute through a product",undefined,12,[17,19,20,22],
  "For a term like xy, replace the whole y expression before expanding. Keep brackets around any negative terms. Avoid dividing by a variable. After substitution, the zeros belong to the new equation, so use the original line to form complete pairs.",
  ["A product becomes a square","For ~x+y=7~ and ~xy=10~, write ~x(7-x)=10~. Rearrange to ~(x-2)(x-5)=0~. The two pairs ~(2,5)~ and ~(5,2)~ give the required sum and product."]);
ask("Two equations, same two points","The line ~x+y=5~ meets ~xy=6~. Give both solutions, entering x then y for each, with the smaller x first.",
  mixed,line(5,1),[2,3,3,2],"Replace y by 5 − x inside the product.",
  "The equation ~x(5-x)=6~ becomes ~x^2-5x+6=0~, so ~x=2~ or ~3~.",
  "The matching points are ~(2,3)~ and ~(3,2)~. They also satisfy the earlier circle equation since ~x^2+y^2=(x+y)^2-2xy=13~.","ordered");
ask("Contact on a different branch","Find the point where ~y=x+4~ touches ~xy=-4~. Enter x, then y.",
  mixed,line(4,2),[-2,2],"Multiply x by the entire bracket x + 4.",
  "Substitution gives ~x^2+4x+4=0~, or ~(x+2)^2=0~.",
  "The repeated root is −2. The line gives ~y=2~, and ~(-2)(2)=-4~ checks the point.","ordered");
ask("Keep the mixed term","Find all possible x-values when ~y-x=2~ and ~x^2+xy=12~.",
  mixed,line(2,3),[-3,2],"In xy, replace y with x + 2 before combining the squared terms.",
  "This gives ~x^2+x(x+2)=12~, so ~2x^2+2x-12=0~.",
  "After division by 2 the factors are ~x+3~ and ~x-2~. The pairs are ~(-3,-1)~ and ~(2,4)~.");
ask("Distribute a negative factor","Solve ~3x^2=8+2xy~ and ~y-x=1~. Give the x, y pairs starting with the smaller x.",
  mixed,line(1,4),[-2,-1,4,5],"Collect 3x² − 2x(x + 1) − 8. Both terms of the product are subtracted.",
  "Substituting ~y=x+1~ gives ~x^2-2x-8=(x-4)(x+2)=0~.",
  "The roots −2 and 4 give ~(-2,-1)~ and ~(4,5)~. Their squared terms give ~3x^2=12~ and 48, equal to ~8+2xy~ respectively.","ordered");
ask("Select the admissible point","For ~x+y=4~ and ~x^2-xy=6~, give the point where both coordinates are positive.",
  mixed,line(4,5),[3,1],"Keep the sign when expanding −x(4 − x).",
  "The substitution gives ~2x^2-4x-6=0~, or ~(x-3)(x+1)=0~.",
  "The possible points are ~(3,1)~ and ~(-1,5)~. Only the first meets the positivity condition.","ordered");
ask("One horizontal line, three terms","For ~y=1~ and ~x^2+xy+y^2=7~, give both real values of x.",
  mixed,line(1,6),[-3,2],"Replace y in the product and the square.",
  "The equation becomes ~x^2+x+1=7~, so ~x^2+x-6=0~.",
  "The factors give ~x=-3~ or ~x=2~. The complete pairs are ~(-3,1)~ and ~(2,1)~.");

section("Move the line and predict the count",undefined,10,[23,24,25],
  "Keep the linear equation in terms of k. After substitution find the discriminant in the remaining variable. A repeated solution of this quadratic gives one common point. Slide k past that position, predict the new number of pairs and justify the result algebraically.",
  ["Moving a horizontal line","For ~y=k~ and ~y=x^2+4x+1~, the difference gives ~(x+2)^2=k+3~. There are two pairs if ~k>-3~, one at ~k=-3~ and none below it. The point of contact is ~(-2,-3)~."]);
ask("Find the merging value","The line ~y=2x+k~ meets ~y=x^2-2x+3~ at one point. Give k, then the point's x- and y-coordinates.",
  count,line(1,1),[-1,2,3],"Write the reduced equation as a square equal to an expression in k.",
  "Collect ~x^2-4x+3-k=0~, giving ~(x-2)^2=k+1~. A single solution requires ~k=-1~.",
  "The repeated root is ~x=2~, so ~y=2(2)-1=3~. The point is ~(2,3)~.","ordered");
ask("Parallel tangents","Find both values of k for which ~y=x+k~ touches ~x^2+y^2=8~.",
  count,line(0,2),[-4,4],"Find the discriminant in x and set it to zero.",
  "Substituting gives ~2x^2+2kx+k^2-8=0~. The discriminant is ~4k^2-8(k^2-8)=64-4k^2~.",
  "A tangent requires ~k^2=16~, so ~k=4~ or ~-4~. The respective contact points are ~(-2,2)~ and ~(2,-2)~.");
ask("Two pairs on a product curve","When do ~x+y=k~ and ~xy=4~ have two distinct real solution pairs?",
  count,line(3,3,1),"~k<-4~ or ~k>4~","Use x(k − x) = 4 and test the discriminant of the result.",
  "Rearrange to ~x^2-kx+4=0~. Two distinct real roots require ~k^2-16>0~.",
  "This holds outside the closed interval from −4 to 4. At either endpoint the roots coincide.",
  ["~-4<k<4~","~k>4~","~k<-4~ or ~k>4~","~k\\le-4~ or ~k\\ge4~"]);
ask("Read the tangent pair","The line ~y=2x+5~ meets ~x^2+y^2=5~. Give the x- and y-coordinates of its contact point.",
  count,line(5,4),[-2,1],"Simplify after expanding the square of the line expression.",
  "The equation ~x^2+(2x+5)^2=5~ simplifies to ~5(x+2)^2=0~.",
  "The repeated root is ~x=-2~, so ~y=2(-2)+5=1~. Its squared distance is ~4+1=5~.","ordered");
ask("Filter after solving","For ~y=-2x+4~ and ~y=x^2-2x~, give the only solution with ~x>0~, in x, y order.",
  count,line(4,5),[2,0],"The two linear x-terms cancel. A zero y-coordinate is allowed.",
  "Equate the expressions to get ~x^2=4~, so ~x=2~ or ~x=-2~.",
  "The points are ~(2,0)~ and ~(-2,8)~. The condition applies to x only and selects ~(2,0)~.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Choose the simplest substitution without using the graph first. Check every proposed pair in both equations and apply any restrictions last. Compare with the exact pairs in the model.",
  ["Catch an incorrect pairing","For ~x+y=1~ and ~y=x^2-1~, the equation ~x^2+x-2=0~ gives ~x=1,-2~. The points are ~(1,0)~ and ~(-2,3)~. Pairing 1 with 3 would already fail the line."]);
ask("Choose the right variable","For ~x+y=4~ and ~x=y^2-3y+1~, enter the two x, y pairs, starting with the smaller y.",
  side,line(4,6),[5,-1,1,3],"Substitute x = 4 − y and solve for y first.",
  "Equating gives ~y^2-2y-3=0~, or ~(y+1)(y-3)=0~. Thus ~y=-1~ or 3.",
  "The corresponding x-values are 5 and 1. The two ordered pairs are ~(5,-1)~ and ~(1,3)~.","ordered");
ask("A positive length condition","Two positive lengths x and y satisfy ~x+y=4~ and ~2x^2+xy=12~. Give x followed by y.",
  mixed,line(4,7),[2,2],"Use y = 4 − x and check the signs only after solving.",
  "Substitution gives ~2x^2+x(4-x)=12~, so ~x^2+4x-12=(x+6)(x-2)=0~.",
  "The points are ~(-6,10)~ and ~(2,2)~. A length cannot be negative, so the valid pair is ~(2,2)~.","ordered");
ask("Last integer before the line misses","For ~y=x+k~ and ~x^2+y^2=10~, find the largest positive integer k giving two intersections. Enter k, then the x- and y-coordinates of the intersection with the smaller x.",
  count,line(5,6),[4,-3,1],"Use a strict discriminant condition before choosing an integer.",
  "The quadratic is ~2x^2+2kx+k^2-10=0~. For two roots, ~80-4k^2>0~, so ~k^2<20~. The largest positive integer is 4.",
  "At ~k=4~ the equation simplifies to ~(x+3)(x+1)=0~. The points are ~(-3,1)~ and ~(-1,3)~. Choose ~(-3,1)~.","ordered");

export const p1SimultaneousDeck=assemble(advancedLessons.find(l=>l.id==="p1Simultaneous")!,groups,cards,{model:height,seed:line(2,1)},{
  hook:"A quadratic gives two possible x-values and a line gives two heights. Why can we usually form only two valid points from these four numbers?",
  objective:"Solve a linear and a quadratic equation together by substitution and interpret the resulting pairs.",
  success:"I can choose which variable to replace, expand squared and mixed terms, check each pair and use the discriminant to count intersections.",
  codes:"9709 P1 · 1.1 Quadratics · Simultaneous equations",
  homework:"Solve ~y=3-x~ with ~y=x^2-3~. Find both points where ~y=x+1~ cuts ~x^2+y^2=13~. Then determine all k for which ~y=k-x~ touches ~xy=9~ and give both contact points.",
  examples,notes:[
    ["Substitute","Replace every occurrence of one variable using the linear equation."],
    ["Square carefully","For ~y=mx+k~, expand ~y^2=m^2x^2+2mkx+k^2~."],
    ["Keep partners","Recover the missing coordinate for each root in a separate row."],
    ["Count","Use D for the quadratic after substitution. A repeated root represents one common point."],
    ["Check","Test each pair in both original equations, then apply the given restrictions."]
  ]
});
