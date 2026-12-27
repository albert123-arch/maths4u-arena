import {advancedLessons} from "./public-advanced-lessons";
import type {P1InequalitiesModel} from "./public-p1-inequalities-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1InequalitiesModel>();
const zeros="p1Zeros",signs="p1SignIntervals",surds="p1Surds",touch="p1Touches",keep="p1Restrictions";
const start=(...v:number[])=>[...v,0];

const probe=(x:number,card:number,op=0,integers=0)=>start(x,card,op,integers);

section("Choose a method for the equation",undefined,10,[1,3,4,5],
  "Move every term to one side before choosing a method. Look for a common factor or a product of brackets. A completed square gives symmetry and exact distances. For ~ax^2+bx+c=0~ with ~a\\ne0~, the formula ~x=(-b\\pm\\sqrt{b^2-4ac})/(2a)~ also works. Begin with equality in the model and check both zeros.",
  ["Three routes to the same pair","For ~2x^2-8x+6=0~, divide by 2. The product ~(x-1)(x-3)=0~, the square ~(x-2)^2=1~ and the formula ~x=(4\\pm\\sqrt{16-12})/2~ all give 1 and 3."]);
ask("Split the middle term","Solve ~2x^2+5x-12=0~. Give both real roots.",
  zeros,probe(0,1),[-4,1.5],"Find two numbers with product −24 and sum 5.",
  "Split ~5x=8x-3x~. Group to get ~2x(x+4)-3(x+4)=0~, hence ~(2x-3)(x+4)=0~.",
  "Each factor can vanish. The solutions are ~x=3/2~ and ~x=-4~.");
ask("Restore the zero first","Find both solutions of ~4x^2-4x=3~.",
  zeros,probe(1,2),[-.5,1.5],"Subtract 3 before factoring the left side.",
  "Write ~4x^2-4x-3=0~. The product ~(2x-3)(2x+1)~ has the correct middle coefficient ~2-6=-4~.",
  "Hence ~2x=3~ or ~2x=-1~, giving ~x=3/2~ and ~x=-1/2~.");
ask("Two steps from the centre","Choose the exact pair of roots of ~x^2+2x-7=0~.",
  zeros,probe(-1,3),"~x=-1\\pm2\\sqrt2~","Add 1 to both sides of x² + 2x = 7.",
  "Complete the square as ~(x+1)^2=8~. The two distances from the centre are both ~\\sqrt8=2\\sqrt2~.",
  "Taking both signs gives ~x+1=\\pm2\\sqrt2~, so ~x=-1\\pm2\\sqrt2~.",
  ["~x=1\\pm2\\sqrt2~","~x=-1\\pm\\sqrt7~","~x=-1\\pm2\\sqrt2~","~x=-2\\pm\\sqrt8~"]);
ask("Keep the whole numerator","Which formula result solves ~2x^2+3x-1=0~?",
  zeros,probe(2,4),"~x=\\dfrac{-3\\pm\\sqrt{17}}4~","Divide the entire numerator by 2a.",
  "With ~a=2~, ~b=3~ and ~c=-1~, the discriminant is ~3^2-4(2)(-1)=17~.",
  "The formula gives ~x=(-3\\pm\\sqrt{17})/4~. Both terms in the numerator share the denominator.",
  ["~x=\\dfrac{-3\\pm\\sqrt{17}}4~","~x=-3\\pm\\dfrac{\\sqrt{17}}4~","~x=\\dfrac{3\\pm\\sqrt{17}}4~","~x=\\dfrac{-3\\pm\\sqrt{17}}2~"]);
ask("Do not divide out a solution","Solve ~(x+1)(x-2)=2(x+1)~. Give every real solution.",
  zeros,probe(-1,5),[-1,4],"Move the right side left and keep the common factor.",
  "Subtract ~2(x+1)~. Factor to get ~(x+1)[(x-2)-2]=0~, or ~(x+1)(x-4)=0~.",
  "The roots are −1 and 4. Dividing by ~x+1~ at the start would lose the valid root −1.");

section("Read a sign chart",undefined,11,[6,7,8,11],
  "The zeros split the real line into intervals. A polynomial cannot change sign within an interval containing no zero. Test one value in each region or read the graph. Use open ends for strict signs and filled ends when equality is allowed. Drag x to test a claim, then change the relation.",
  ["A union of two rays","For ~(x+2)(x-5)\\ge0~, the inputs −3, 0 and 6 give positive, negative and positive results. Include the zeros because equality is allowed. The solution is ~x\\le-2~ or ~x\\ge5~."]);
ask("Between the zeros","Solve ~x^2+x-12<0~. Write the solution as ~p<x<q~ and give p, then q.",
  signs,probe(0,1,1),[-4,3],"Find the two zeros and test x = 0.",
  "The expression factors as ~(x+4)(x-3)~. Its zeros are −4 and 3. At zero the value is −12.",
  "The upward curve lies below the axis between the zeros only. The strict sign excludes the endpoints, so ~-4<x<3~.","ordered");
ask("Two pieces, both closed","Which set solves ~2x^2-5x-3\\ge0~?",
  signs,probe(-1,2,4),"~x\\le-1/2~ or ~x\\ge3~","Use (2x + 1)(x − 3). Decide what happens at each zero.",
  "The boundary values are ~-1/2~ and 3. The graph opens upwards, and at zero the value is −3.",
  "Keep the outer regions and both endpoints. Use or because one number cannot be in both regions at once.",
  ["~-1/2\\le x\\le3~","~x<-1/2~ or ~x>3~","~x\\le-1/2~ and ~x\\ge3~","~x\\le-1/2~ or ~x\\ge3~"]);
ask("The leading sign changes","Find the open interval solving ~4+3x-x^2>0~. Give its lower and upper boundaries in order.",
  signs,probe(0,3,3),[-1,4],"If multiplying by −1, reverse the inequality.",
  "The inequality becomes ~x^2-3x-4<0~, or ~(x-4)(x+1)<0~.",
  "Opposite signs occur for ~-1<x<4~. Checking zero in the original gives ~4>0~.","ordered");
ask("Compare both sides","Select every value that satisfies ~x^2-6\\le x~.",
  signs,probe(-2,4,2),"−2|0|3","First collect everything on the left, including the x term.",
  "The condition is ~x^2-x-6\\le0~, so ~(x-3)(x+2)\\le0~.",
  "This gives ~-2\\le x\\le3~. Both endpoints and the interior value 0 work, while 4 gives ~10>4~.",
  ["−2","0","3","4"]);
ask("Distance from zero","For ~9-4x^2\\le0~, what is the smallest possible value of ~|x|~?",
  signs,probe(0,5,2),1.5,"Collect the squared term on the right and keep both sides of the axis.",
  "The inequality gives ~4x^2\\ge9~, so ~x^2\\ge9/4~.",
  "This requires ~x\\le-3/2~ or ~x\\ge3/2~. The nearest points to zero have absolute value ~3/2~.");
ask("A dangerous cancellation","Which is the full solution of ~x(x+3)>2(x+3)~?",
  signs,probe(-4,6,3),"~x<-3~ or ~x>2~","The sign of x + 3 is unknown. Collect terms and factor.",
  "Subtract the right side and write ~(x-2)(x+3)>0~. For a positive product, both factors are positive or both are negative.",
  "Both are negative when ~x<-3~ and both positive when ~x>2~. Neither zero satisfies a strict inequality.",
  ["~x>2~","~x<-3~ or ~x>2~","~-3<x<2~","~x\\le-3~ or ~x\\ge2~"]);

section("Work with exact boundaries",undefined,12,[12,13,14,16],
  "Use a completed square to compare a distance with a radius. Otherwise find the zeros with the formula and place them in increasing order. A rounded decimal may change whether a nearby value belongs to the solution. Keep the surds until the final decision.",
  ["A narrow integer gap","For ~x^2-2x-1<0~, write ~(x-1)^2<2~. The exact interval is ~1-\\sqrt2<x<1+\\sqrt2~. Since ~1<\\sqrt2<2~, the integer solutions are 0, 1 and 2."]);
ask("An exact closed interval","Which interval solves ~x^2-4x+1\\le0~?",
  surds,probe(1,1,2),"~2-\\sqrt3\\le x\\le2+\\sqrt3~","Complete the square about x = 2.",
  "Rearrange to ~(x-2)^2\\le3~. This is equivalent to ~-\\sqrt3\\le x-2\\le\\sqrt3~.",
  "Add 2 throughout and keep equality. Both exact endpoints make the original expression zero.",
  ["~2-\\sqrt3<x<2+\\sqrt3~","~2-\\sqrt3\\le x\\le2+\\sqrt3~","~-2-\\sqrt3\\le x\\le-2+\\sqrt3~","~1\\le x\\le3~"]);
ask("Count without rounding","How many integers satisfy ~x^2+2x<4~?",
  surds,probe(-3,2,1),5,"After completing the square, compare 5 with the neighbouring squares 4 and 9.",
  "Write ~(x+1)^2<5~. Since x is an integer, ~|x+1|~ can be 0, 1 or 2.",
  "The permitted inputs are −3, −2, −1, 0 and 1. There are five.");
ask("A formula boundary","Choose the solution of ~3x^2-2x-2>0~.",
  surds,probe(0,3,3),"~x<\\frac{1-\\sqrt7}3~ or ~x>\\frac{1+\\sqrt7}3~","Simplify the roots before deciding which regions to keep.",
  "The discriminant is ~4+24=28~. The two roots are ~(2\\pm\\sqrt{28})/6=(1\\pm\\sqrt7)/3~.",
  "The leading coefficient is positive, so take both outside regions. The zeros themselves are excluded.",
  ["~\\frac{1-\\sqrt7}3<x<\\frac{1+\\sqrt7}3~","~x<\\frac{1-\\sqrt7}3~ or ~x>\\frac{1+\\sqrt7}3~","~x\\le\\frac{1-\\sqrt7}3~ or ~x\\ge\\frac{1+\\sqrt7}3~","~x<1-\\sqrt7~ or ~x>1+\\sqrt7~"]);
ask("Order two surds","For ~4-x-2x^2\\ge0~, write the interval as ~(-1-\\sqrt n)/d\\le x\\le(-1+\\sqrt n)/d~. Give positive integers n and d, in order.",
  surds,probe(1,4,4),[33,4],"Use a positive leading coefficient by reversing the sign of the inequality.",
  "The condition is ~2x^2+x-4\\le0~. Its boundary equation has discriminant ~1+32=33~ and denominator ~2a=4~.",
  "The upward curve is non-positive between its two zeros, including both ends. Thus ~n=33~ and ~d=4~.","ordered");
ask("Width of a solution interval","The solution to ~3(x-1)^2<21~ is one interval. Find the square of its length.",
  surds,probe(-2,5,1),28,"The distance between the two ends is twice the radius.",
  "Divide by 3 to obtain ~(x-1)^2<7~. The endpoints are ~1-\\sqrt7~ and ~1+\\sqrt7~.",
  "Subtract to obtain length ~2\\sqrt7~. Its square is ~4\\times7=28~.");

section("What if the sign never changes?",undefined,8,[17,18,20],
  "At a double root the graph reaches the axis and turns back. The sign is the same on both sides. A graph with no zeros stays on one side for every real input. Compare strict and inclusive signs before deciding whether the answer is empty, one point, every real number or all but one.",
  ["A single missing input","For ~-(x-4)^2<0~, the value is negative whenever the square is positive. The only excluded value is 4. Changing the sign to ~\\le~ includes the point at 4 as well, so every real input works."]);
ask("A solution with no length","Find the only real input satisfying ~4x^2-12x+9\\le0~.",
  touch,probe(1,1,2),1.5,"Can the square of a real number be negative?",
  "Recognise ~(2x-3)^2\\le0~. A real square cannot fall below zero.",
  "Equality is the only possibility, so ~2x-3=0~, giving ~x=3/2~.");
ask("A punctured real line","Solve ~-x^2-6x-9<0~.",
  touch,probe(-3,2,1),"All real x except −3","A negative square is strictly negative unless the bracket is zero.",
  "Write the left side as ~-(x+3)^2~. It is zero at −3 and negative everywhere else.",
  "The strict inequality therefore gives ~x<-3~ or ~x>-3~. Only −3 is missing.",
  ["All real x","Only x = −3","All real x except −3","No real x"]);
ask("Always positive","For ~2x^2+4x+5>0~, select every valid statement.",
  touch,probe(-1,3,3),"The minimum value is 3.|Every real x works.","Complete the square and locate the lowest point.",
  "Write ~2x^2+4x+5=2(x+1)^2+3~. The square vanishes at −1, where the value is 3.",
  "The minimum is positive, so there is no real zero and the strict inequality holds for every real x.",
  ["There are two real zeros.","The minimum value is 3.","The value at x = −1 is zero.","Every real x works."]);
ask("No admissible value","How many real numbers satisfy ~-x^2+4x-9\\ge0~?",
  touch,probe(2,4,4),0,"Find the greatest possible value of the expression.",
  "The expression equals ~-(x-2)^2-5~. Its maximum is −5 at ~x=2~.",
  "Even the maximum is negative, so the solution set is empty. Its size is zero.");
ask("Why an inclusive sign matters","Which set solves ~x^2+4x+4\\ge0~?",
  touch,probe(-2,5,4),"Every real x","Check the double root as well as the two sides.",
  "The expression is ~(x+2)^2~ and is positive whenever ~x\\ne-2~.",
  "At −2 the value is zero, which is also allowed. The solution is every real x.",
  ["Every real x","Only x = −2","All real x except −2","No real x"]);

section("Filter the solution",undefined,12,[22,23,24],
  "Solve the inequality in the real numbers first. Intersect it with the stated domain, including any physical conditions. If integers are required, list them or count from the least to the greatest in each piece. The model shows a finite integer window. Check that the question does not ask for values outside it.",
  ["An integer window","On ~-2\\le x\\le5~, solve ~(x-1)(x-4)>0~ for integer x. The real solution is ~x<1~ or ~x>4~. The window leaves −2, −1, 0 and 5. The strict inequality excludes 1 and 4."]);
ask("Count and add","For integer x satisfying ~x^2-5x-6<0~, give the number of solutions and then their sum.",
  keep,probe(0,1,1,1),[6,15],"List the integers between the two zeros, excluding both zeros.",
  "The inequality is ~(x-6)(x+1)<0~, giving ~-1<x<6~.",
  "The integers 0, 1, 2, 3, 4 and 5 give six solutions. Their sum is 15.","ordered");
ask("Cut two infinite rays","How many integers in ~-4\\le x\\le4~ satisfy ~2x^2+3x-5\\ge0~?",
  keep,probe(-2,2,4),6,"Keep the outer regions and intersect each with the window.",
  "Factor to get ~(2x+5)(x-1)\\ge0~. Hence ~x\\le-5/2~ or ~x\\ge1~.",
  "The left group is −4 and −3. The right group is 1, 2, 3 and 4. There are six values altogether.");
ask("Discard negative time","For ~0\\le x\\le6~ seconds a sensor reads ~15+2x-x^2~. When is its reading strictly above 7?",
  keep,probe(4,3,3),"~0\\le x<4~","Solve the inequality, then keep only times in the recorded interval.",
  "After subtracting 7, solve ~8+2x-x^2>0~. Equivalently ~(x+2)(x-4)<0~, giving ~-2<x<4~.",
  "Time starts at zero. The initial reading is 15, so keep zero. At 4 seconds the reading is exactly 7 and is excluded.",
  ["~-2<x<4~","~0<x<4~","~0\\le x\\le4~","~0\\le x<4~"]);
ask("Meet a design requirement","A rectangular frame has perimeter 16 m. If its area must be at least 12 square metres, give the least and greatest possible values of one side x in metres.",
  keep,probe(3,4,4),[2,6],"The other side measures 8 − x. Both dimensions must be positive.",
  "Solve ~x(8-x)\\ge12~, equivalent to ~(x-2)(x-6)\\le0~.",
  "The interval ~2\\le x\\le6~ has positive dimensions throughout. The two endpoints both give area 12.","ordered");
ask("Positive whole numbers only","List all positive integers solving ~x^2-x-6<0~.",
  keep,probe(-1,5,1,1),[1,2],"Positive means greater than zero.",
  "The product ~(x-3)(x+2)~ is negative only when ~-2<x<3~.",
  "The integers there are −1, 0, 1 and 2. Keeping only positive values leaves 1 and 2.");
ask("Watch the upper boundary","How many integers satisfy ~x^2+2x-3\\ge0~ and ~-5\\le x<3~ together?",
  keep,probe(3,6,4,1),5,"The inequality allows equality, but the domain excludes its upper end.",
  "The polynomial factors as ~(x+3)(x-1)~. Keep ~x\\le-3~ or ~x\\ge1~.",
  "Within the domain the choices are −5, −4, −3, 1 and 2. The integer 3 lies outside the given window.");

section("Exit check",undefined,7,[28,29,30],
  "Choose an efficient method for the boundaries. For a proposed interval check a point inside, a point outside and the endpoints. Make the same checks for any second interval. Justify exceptional cases by a completed square.",
  ["An endpoint audit","For ~x(5-x)\\ge0~, 2 works and −1 and 6 fail. At both 0 and 5 the expression vanishes. These checks agree with the downward parabola and the interval ~0\\le x\\le5~."]);
ask("Reverse and factor","Solve ~-2x^2-x+6\\ge0~. Give the lower and upper endpoints in increasing order.",
  signs,probe(2,7,4),[-2,1.5],"Make the leading term positive and reverse the sign.",
  "The inequality becomes ~2x^2+x-6\\le0~, or ~(2x-3)(x+2)\\le0~.",
  "The upward product is non-positive between its zeros, inclusive. Thus ~-2\\le x\\le3/2~.","ordered");
ask("Only the integer points","Give all integer solutions of ~x^2-6x+7<0~.",
  surds,probe(3,6,1),[2,3,4],"Write a square centred at 3 and bound its integer values.",
  "The inequality is ~(x-3)^2<2~, so ~3-\\sqrt2<x<3+\\sqrt2~.",
  "For integer x the distance from 3 can be 0 or 1 only. Hence the solutions are 2, 3 and 4.");
ask("Make exactly one input work","Find c so that ~x^2+2x+c\\le0~ has exactly one real solution. Give c and then that solution.",
  touch,probe(-1,6,2),[1,-1],"A single admissible point requires the minimum to be exactly zero. Compare the last three curves.",
  "Write ~(x+1)^2\\le1-c~. A positive right side allows a whole interval, while a negative one allows nothing.",
  "Exactly one input works when ~1-c=0~, giving ~c=1~. The equality ~(x+1)^2=0~ then forces ~x=-1~.","ordered");

export const p1InequalitiesDeck=assemble(advancedLessons.find(l=>l.id==="p1Inequalities")!,groups,cards,{model:signs,seed:probe(0,2,0)},{
  hook:"A student solves an inequality and writes down two numbers. Are they the whole answer, the ends of an interval or the only points to leave out?",
  objective:"Solve quadratic equations and inequalities by factorising, completing a square and using the formula, keeping exact endpoints.",
  success:"I can justify the signs on a number line, recognise a repeated boundary and restrict my answer to the permitted values.",
  codes:"9709 P1 · 1.1 Quadratics · Equations and inequalities",
  homework:"Solve ~2x^2-7x+3\\le0~ by factors and ~x^2+4x-2>0~ by a square. Use the formula for ~3x^2+5x-1<0~ and then list the integer solutions.",
  examples,notes:[
    ["Equation","First make one side zero. Keep both signs in a square root step."],
    ["Signs","Check one point per interval. At a double root the sign does not change."],
    ["Endpoints","Strict inequalities exclude zeros. Inclusive signs allow them."],
    ["Exact values","Compare with surds before rounding. A sketch alone gives estimates."],
    ["Restrictions","Intersect with the domain and count integers only when required."]
  ]
});
